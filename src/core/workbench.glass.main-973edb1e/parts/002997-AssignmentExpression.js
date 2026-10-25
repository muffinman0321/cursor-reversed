gwc = class h0 extends u9 {
        #e = null;
        #t;
        _colorPicker = null;
        _drawId = null;
        static _currentDrawId = -1;
        static _currentParent = null;
        static #i = null;
        static #n = null;
        static #r = null;
        static #s = NaN;
        static #o = null;
        static #a = null;
        static #c = NaN;
        static _INNER_MARGIN = 3;
        constructor(e) {
          super(e), this.#t = e.mustBeCommitted || !1, this._addOutlines(e);
        }
        onUpdatedColor() {
          this._colorPicker?.update(this.color), super.onUpdatedColor();
        }
        _addOutlines(e) {
          e.drawOutlines && (this.#l(e), this.#p());
        }
        #l({
          drawOutlines: e,
          drawId: n,
          drawingOptions: i
        }) {
          this.#e = e, this._drawingOptions ||= i, this.annotationElementId || this._uiManager.a11yAlert(`pdfjs-editor-${this.editorType}-added-alert`), n >= 0 ? (this._drawId = n, this.parent.drawLayer.finalizeDraw(n, e.defaultProperties)) : this._drawId = this.#h(e, this.parent), this.#u(e.box);
        }
        #h(e, n) {
          const {
            id: i
          } = n.drawLayer.draw(h0._mergeSVGProperties(this._drawingOptions.toSVGProperties(), e.defaultSVGProperties), !1, !1);
          return i;
        }
        static _mergeSVGProperties(e, n) {
          const i = new Set(Object.keys(e));
          for (const [r, s] of Object.entries(n)) i.has(r) ? Object.assign(e[r], s) : e[r] = s;
          return e;
        }
        static getDefaultDrawingOptions(e) {
          E5("Not implemented");
        }
        static get typesMap() {
          E5("Not implemented");
        }
        static get isDrawer() {
          return !0;
        }
        static get supportMultipleDrawings() {
          return !1;
        }
        static updateDefaultParams(e, n) {
          const i = this.typesMap.get(e);
          i && this._defaultDrawingOptions.updateProperty(i, n), this._currentParent && (h0.#i.updateProperty(i, n), this._currentParent.drawLayer.updateProperties(this._currentDrawId, this._defaultDrawingOptions.toSVGProperties()));
        }
        updateParams(e, n) {
          const i = this.constructor.typesMap.get(e);
          i && this._updateProperty(e, i, n);
        }
        static get defaultPropertiesToUpdate() {
          const e = [],
            n = this._defaultDrawingOptions;
          for (const [i, r] of this.typesMap) e.push([i, n[r]]);
          return e;
        }
        get propertiesToUpdate() {
          const e = [],
            {
              _drawingOptions: n
            } = this;
          for (const [i, r] of this.constructor.typesMap) e.push([i, n[r]]);
          return e;
        }
        _updateProperty(e, n, i) {
          const r = this._drawingOptions,
            s = r[n],
            o = a => {
              r.updateProperty(n, a);
              const l = this.#e.updateProperty(n, a);
              l && this.#u(l), this.parent?.drawLayer.updateProperties(this._drawId, r.toSVGProperties()), e === this.colorType && this.onUpdatedColor();
            };
          this.addCommands({
            cmd: o.bind(this, i),
            undo: o.bind(this, s),
            post: this._uiManager.updateUI.bind(this._uiManager, this),
            mustExec: !0,
            type: e,
            overwriteIfSameType: !0,
            keepUndo: !0
          });
        }
        _onResizing() {
          this.parent?.drawLayer.updateProperties(this._drawId, h0._mergeSVGProperties(this.#e.getPathResizingSVGProperties(this.#m()), {
            bbox: this.#f()
          }));
        }
        _onResized() {
          this.parent?.drawLayer.updateProperties(this._drawId, h0._mergeSVGProperties(this.#e.getPathResizedSVGProperties(this.#m()), {
            bbox: this.#f()
          }));
        }
        _onTranslating(e, n) {
          this.parent?.drawLayer.updateProperties(this._drawId, {
            bbox: this.#f()
          });
        }
        _onTranslated() {
          this.parent?.drawLayer.updateProperties(this._drawId, h0._mergeSVGProperties(this.#e.getPathTranslatedSVGProperties(this.#m(), this.parentDimensions), {
            bbox: this.#f()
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
        onceAdded(e) {
          this.annotationElementId || this.parent.addUndoableEditor(this), this._isDraggable = !0, this.#t && (this.#t = !1, this.commit(), this.parent.setSelected(this), e && this.isOnScreen && this.div.focus());
        }
        remove() {
          this.#d(), super.remove();
        }
        rebuild() {
          this.parent && (super.rebuild(), this.div !== null && (this.#p(), this.#u(this.#e.box), this.isAttachedToDOM || this.parent.add(this)));
        }
        setParent(e) {
          let n = !1;
          this.parent && !e ? (this._uiManager.removeShouldRescale(this), this.#d()) : e && (this._uiManager.addShouldRescale(this), this.#p(e), n = !this.parent && this.div?.classList.contains("selectedEditor")), super.setParent(e), n && this.select();
        }
        #d() {
          this._drawId !== null && this.parent && (this.parent.drawLayer.remove(this._drawId), this._drawId = null, this._drawingOptions.reset());
        }
        #p(e = this.parent) {
          (this._drawId === null || this.parent !== e) && (this._drawId === null ? (this._drawingOptions.updateAll(), this._drawId = this.#h(this.#e, e)) : this.parent.drawLayer.updateParent(this._drawId, e.drawLayer));
        }
        #g([e, n, i, r]) {
          const {
            parentDimensions: [s, o],
            rotation: a
          } = this;
          switch (a) {
            case 90:
              return [n, 1 - e, i * (o / s), r * (s / o)];
            case 180:
              return [1 - e, 1 - n, i, r];
            case 270:
              return [1 - n, e, i * (o / s), r * (s / o)];
            default:
              return [e, n, i, r];
          }
        }
        #m() {
          const {
            x: e,
            y: n,
            width: i,
            height: r,
            parentDimensions: [s, o],
            rotation: a
          } = this;
          switch (a) {
            case 90:
              return [1 - n, e, i * (s / o), r * (o / s)];
            case 180:
              return [1 - e, 1 - n, i, r];
            case 270:
              return [n, 1 - e, i * (s / o), r * (o / s)];
            default:
              return [e, n, i, r];
          }
        }
        #u(e) {
          [this.x, this.y, this.width, this.height] = this.#g(e), this.div && (this.fixAndSetPosition(), this.setDims()), this._onResized();
        }
        #f() {
          const {
            x: e,
            y: n,
            width: i,
            height: r,
            rotation: s,
            parentRotation: o,
            parentDimensions: [a, l]
          } = this;
          switch ((4 * s + o) / 90) {
            case 1:
              return [1 - n - r, e, r, i];
            case 2:
              return [1 - e - i, 1 - n - r, i, r];
            case 3:
              return [n, 1 - e - i, r, i];
            case 4:
              return [e, n - i * (a / l), r * (l / a), i * (a / l)];
            case 5:
              return [1 - n, e, i * (a / l), r * (l / a)];
            case 6:
              return [1 - e - r * (l / a), 1 - n, r * (l / a), i * (a / l)];
            case 7:
              return [n - i * (a / l), 1 - e - r * (l / a), i * (a / l), r * (l / a)];
            case 8:
              return [e - i, n - r, i, r];
            case 9:
              return [1 - n, e - i, r, i];
            case 10:
              return [1 - e, 1 - n, i, r];
            case 11:
              return [n - r, 1 - e, r, i];
            case 12:
              return [e - r * (l / a), n, r * (l / a), i * (a / l)];
            case 13:
              return [1 - n - i * (a / l), e - r * (l / a), i * (a / l), r * (l / a)];
            case 14:
              return [1 - e, 1 - n - i * (a / l), r * (l / a), i * (a / l)];
            case 15:
              return [n, 1 - e, i * (a / l), r * (l / a)];
            default:
              return [e, n, i, r];
          }
        }
        rotate() {
          this.parent && this.parent.drawLayer.updateProperties(this._drawId, h0._mergeSVGProperties({
            bbox: this.#f()
          }, this.#e.updateRotation((this.parentRotation - this.rotation + 360) % 360)));
        }
        onScaleChanging() {
          this.parent && this.#u(this.#e.updateParentDimensions(this.parentDimensions, this.parent.scale));
        }
        static onScaleChangingWhenDrawing() {}
        render() {
          if (this.div) return this.div;
          let e, n;
          this._isCopy && (e = this.x, n = this.y);
          const i = super.render();
          i.classList.add("draw");
          const r = document.createElement("div");
          return i.append(r), r.setAttribute("aria-hidden", "true"), r.className = "internal", this.setDims(), this._uiManager.addShouldRescale(this), this.disableEditing(), this._isCopy && this._moveAfterPaste(e, n), i;
        }
        static createDrawerInstance(e, n, i, r, s) {
          E5("Not implemented");
        }
        static startDrawing(e, n, i, r) {
          const {
            target: s,
            offsetX: o,
            offsetY: a,
            pointerId: l,
            pointerType: c
          } = r;
          if (h0.#o && h0.#o !== c) return;
          const {
              viewport: {
                rotation: u
              }
            } = e,
            {
              width: d,
              height: h
            } = s.getBoundingClientRect(),
            p = h0.#n = new AbortController(),
            f = e.combinedSignal(p);
          h0.#s ||= l, h0.#o ??= c, window.addEventListener("pointerup", g => {
            h0.#s === g.pointerId ? this._endDraw(g) : h0.#a?.delete(g.pointerId);
          }, {
            signal: f
          }), window.addEventListener("pointercancel", g => {
            h0.#s === g.pointerId ? this._currentParent.endDrawingSession() : h0.#a?.delete(g.pointerId);
          }, {
            signal: f
          }), window.addEventListener("pointerdown", g => {
            h0.#o === g.pointerType && ((h0.#a ||= new Set()).add(g.pointerId), h0.#i.isCancellable() && (h0.#i.removeLastElement(), h0.#i.isEmpty() ? this._currentParent.endDrawingSession(!0) : this._endDraw(null)));
          }, {
            capture: !0,
            passive: !1,
            signal: f
          }), window.addEventListener("contextmenu", AEe, {
            signal: f
          }), s.addEventListener("pointermove", this._drawMove.bind(this), {
            signal: f
          }), s.addEventListener("touchmove", g => {
            g.timeStamp === h0.#c && RU(g);
          }, {
            signal: f
          }), e.toggleDrawing(), n._editorUndoBar?.hide(), h0.#i ? e.drawLayer.updateProperties(this._currentDrawId, h0.#i.startNew(o, a, d, h, u)) : (n.updateUIForDefaultProperties(this), h0.#i = this.createDrawerInstance(o, a, d, h, u), h0.#r = this.getDefaultDrawingOptions(), this._currentParent = e, {
            id: this._currentDrawId
          } = e.drawLayer.draw(this._mergeSVGProperties(h0.#r.toSVGProperties(), h0.#i.defaultSVGProperties), !0, !1));
        }
        static _drawMove(e) {
          if (h0.#c = -1, !h0.#i) return;
          const {
            offsetX: n,
            offsetY: i,
            pointerId: r
          } = e;
          h0.#s === r && (h0.#a?.size >= 1 ? this._endDraw(e) : (this._currentParent.drawLayer.updateProperties(this._currentDrawId, h0.#i.add(n, i)), h0.#c = e.timeStamp, RU(e)));
        }
        static _cleanup(e) {
          e && (this._currentDrawId = -1, this._currentParent = null, h0.#i = null, h0.#r = null, h0.#o = null, h0.#c = NaN), h0.#n && (h0.#n.abort(), h0.#n = null, h0.#s = NaN, h0.#a = null);
        }
        static _endDraw(e) {
          const n = this._currentParent;
          if (n) {
            if (n.toggleDrawing(!0), this._cleanup(!1), e?.target === n.div && n.drawLayer.updateProperties(this._currentDrawId, h0.#i.end(e.offsetX, e.offsetY)), this.supportMultipleDrawings) {
              const i = h0.#i,
                r = this._currentDrawId,
                s = i.getLastElement();
              n.addCommands({
                cmd: () => {
                  n.drawLayer.updateProperties(r, i.setLastElement(s));
                },
                undo: () => {
                  n.drawLayer.updateProperties(r, i.removeLastElement());
                },
                mustExec: !1,
                type: Jx.DRAW_STEP
              });
              return;
            }
            this.endDrawing(!1);
          }
        }
        static endDrawing(e) {
          const n = this._currentParent;
          if (!n) return null;
          if (n.toggleDrawing(!0), n.cleanUndoStack(Jx.DRAW_STEP), !h0.#i.isEmpty()) {
            const {
                pageDimensions: [i, r],
                scale: s
              } = n,
              o = n.createAndAddNewEditor({
                offsetX: 0,
                offsetY: 0
              }, !1, {
                drawId: this._currentDrawId,
                drawOutlines: h0.#i.getOutlines(i * s, r * s, s, this._INNER_MARGIN),
                drawingOptions: h0.#r,
                mustBeCommitted: !e
              });
            return this._cleanup(!0), o;
          }
          return n.drawLayer.remove(this._currentDrawId), this._cleanup(!0), null;
        }
        createDrawingOptions(e) {}
        static deserializeDraw(e, n, i, r, s, o) {
          E5("Not implemented");
        }
        static async deserialize(e, n, i) {
          const {
              rawDims: {
                pageWidth: r,
                pageHeight: s,
                pageX: o,
                pageY: a
              }
            } = n.viewport,
            l = this.deserializeDraw(o, a, r, s, this._INNER_MARGIN, e),
            c = await super.deserialize(e, n, i);
          return c.createDrawingOptions(e), c.#l({
            drawOutlines: l
          }), c.#p(), c.onScaleChanging(), c.rotate(), c;
        }
        serializeDraw(e) {
          const [n, i] = this.pageTranslation,
            [r, s] = this.pageDimensions;
          return this.#e.serialize([n, i, r, s], e);
        }
        renderAnnotationElement(e) {
          return e.updateEdited({
            rect: this.getPDFRect()
          }), null;
        }
        static canCreateNewEmptyEditor() {
          return !1;
        }
      }, h0_ = class {
        #e = new Float64Array(6);
        #t;
        #i;
        #n;
        #r;
        #s;
        #o = "";
        #a = 0;
        #c = new D9n();
        #l;
        #h;
        constructor(t, e, n, i, r, s) {
          this.#l = n, this.#h = i, this.#n = r, this.#r = s, [t, e] = this.#d(t, e);
          const o = this.#t = [NaN, NaN, NaN, NaN, t, e];
          this.#s = [t, e], this.#i = [{
            line: o,
            points: this.#s
          }], this.#e.set(o, 0);
        }
        updateProperty(t, e) {
          t === "stroke-width" && (this.#r = e);
        }
        #d(t, e) {
          return d_._normalizePoint(t, e, this.#l, this.#h, this.#n);
        }
        isEmpty() {
          return !this.#i || this.#i.length === 0;
        }
        isCancellable() {
          return this.#s.length <= 10;
        }
        add(t, e) {
          [t, e] = this.#d(t, e);
          const [n, i, r, s] = this.#e.subarray(2, 6),
            o = t - r,
            a = e - s;
          return Math.hypot(this.#l * o, this.#h * a) <= 2 ? null : (this.#s.push(t, e), isNaN(n) ? (this.#e.set([r, s, t, e], 2), this.#t.push(NaN, NaN, NaN, NaN, t, e), {
            path: {
              d: this.toSVGPath()
            }
          }) : (isNaN(this.#e[0]) && this.#t.splice(6, 6), this.#e.set([n, i, r, s, t, e], 0), this.#t.push(...d_.createBezierPoints(n, i, r, s, t, e)), {
            path: {
              d: this.toSVGPath()
            }
          }));
        }
        end(t, e) {
          return this.add(t, e) || (this.#s.length === 2 ? {
            path: {
              d: this.toSVGPath()
            }
          } : null);
        }
        startNew(t, e, n, i, r) {
          this.#l = n, this.#h = i, this.#n = r, [t, e] = this.#d(t, e);
          const s = this.#t = [NaN, NaN, NaN, NaN, t, e];
          this.#s = [t, e];
          const o = this.#i.at(-1);
          return o && (o.line = new Float32Array(o.line), o.points = new Float32Array(o.points)), this.#i.push({
            line: s,
            points: this.#s
          }), this.#e.set(s, 0), this.#a = 0, this.toSVGPath(), null;
        }
        getLastElement() {
          return this.#i.at(-1);
        }
        setLastElement(t) {
          return this.#i ? (this.#i.push(t), this.#t = t.line, this.#s = t.points, this.#a = 0, {
            path: {
              d: this.toSVGPath()
            }
          }) : this.#c.setLastElement(t);
        }
        removeLastElement() {
          if (!this.#i) return this.#c.removeLastElement();
          this.#i.pop(), this.#o = "";
          for (let t = 0, e = this.#i.length; t < e; t++) {
            const {
              line: n,
              points: i
            } = this.#i[t];
            this.#t = n, this.#s = i, this.#a = 0, this.toSVGPath();
          }
          return {
            path: {
              d: this.#o
            }
          };
        }
        toSVGPath() {
          const t = d_.svgRound(this.#t[4]),
            e = d_.svgRound(this.#t[5]);
          if (this.#s.length === 2) return this.#o = `${this.#o} M ${t} ${e} Z`, this.#o;
          if (this.#s.length <= 6) {
            const i = this.#o.lastIndexOf("M");
            this.#o = `${this.#o.slice(0, i)} M ${t} ${e}`, this.#a = 6;
          }
          if (this.#s.length === 4) {
            const i = d_.svgRound(this.#t[10]),
              r = d_.svgRound(this.#t[11]);
            return this.#o = `${this.#o} L ${i} ${r}`, this.#a = 12, this.#o;
          }
          const n = [];
          this.#a === 0 && (n.push(`M ${t} ${e}`), this.#a = 6);
          for (let i = this.#a, r = this.#t.length; i < r; i += 6) {
            const [s, o, a, l, c, u] = this.#t.slice(i, i + 6).map(d_.svgRound);
            n.push(`C${s} ${o} ${a} ${l} ${c} ${u}`);
          }
          return this.#o += n.join(" "), this.#a = this.#t.length, this.#o;
        }
        getOutlines(t, e, n, i) {
          const r = this.#i.at(-1);
          return r.line = new Float32Array(r.line), r.points = new Float32Array(r.points), this.#c.build(this.#i, t, e, n, this.#n, this.#r, i), this.#e = null, this.#t = null, this.#i = null, this.#o = null, this.#c;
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
      }, D9n = class extends d_ {
        #e;
        #t = 0;
        #i;
        #n;
        #r;
        #s;
        #o;
        #a;
        #c;
        build(t, e, n, i, r, s, o) {
          this.#r = e, this.#s = n, this.#o = i, this.#a = r, this.#c = s, this.#i = o ?? 0, this.#n = t, this.#d();
        }
        get thickness() {
          return this.#c;
        }
        setLastElement(t) {
          return this.#n.push(t), {
            path: {
              d: this.toSVGPath()
            }
          };
        }
        removeLastElement() {
          return this.#n.pop(), {
            path: {
              d: this.toSVGPath()
            }
          };
        }
        toSVGPath() {
          const t = [];
          for (const {
            line: e
          } of this.#n) if (t.push(`M${d_.svgRound(e[4])} ${d_.svgRound(e[5])}`), e.length !== 6) {
            if (e.length === 12 && isNaN(e[6])) t.push(`L${d_.svgRound(e[10])} ${d_.svgRound(e[11])}`);else for (let n = 6, i = e.length; n < i; n += 6) {
              const [r, s, o, a, l, c] = e.subarray(n, n + 6).map(d_.svgRound);
              t.push(`C${r} ${s} ${o} ${a} ${l} ${c}`);
            }
          } else t.push("Z");
          return t.join("");
        }
        serialize([t, e, n, i], r) {
          const s = [],
            o = [],
            [a, l, c, u] = this.#h();
          let d, h, p, f, g, _, b, y, S;
          switch (this.#a) {
            case 0:
              S = d_._rescale, d = t, h = e + i, p = n, f = -i, g = t + a * n, _ = e + (1 - l - u) * i, b = t + (a + c) * n, y = e + (1 - l) * i;
              break;
            case 90:
              S = d_._rescaleAndSwap, d = t, h = e, p = n, f = i, g = t + l * n, _ = e + a * i, b = t + (l + u) * n, y = e + (a + c) * i;
              break;
            case 180:
              S = d_._rescale, d = t + n, h = e, p = -n, f = i, g = t + (1 - a - c) * n, _ = e + l * i, b = t + (1 - a) * n, y = e + (l + u) * i;
              break;
            case 270:
              S = d_._rescaleAndSwap, d = t + n, h = e + i, p = -n, f = -i, g = t + (1 - l - u) * n, _ = e + (1 - a - c) * i, b = t + (1 - l) * n, y = e + (1 - a) * i;
          }
          for (const {
            line: k,
            points: w
          } of this.#n) s.push(S(k, d, h, p, f, r ? new Array(k.length) : null)), o.push(S(w, d, h, p, f, r ? new Array(w.length) : null));
          return {
            lines: s,
            points: o,
            rect: [g, _, b, y]
          };
        }
        static deserialize(t, e, n, i, r, {
          paths: {
            lines: s,
            points: o
          },
          rotation: a,
          thickness: l
        }) {
          const c = [];
          let u, d, h, p, f;
          switch (a) {
            case 0:
              f = d_._rescale, u = -t / n, d = e / i + 1, h = 1 / n, p = -1 / i;
              break;
            case 90:
              f = d_._rescaleAndSwap, u = -e / i, d = -t / n, h = 1 / i, p = 1 / n;
              break;
            case 180:
              f = d_._rescale, u = t / n + 1, d = -e / i, h = -1 / n, p = 1 / i;
              break;
            case 270:
              f = d_._rescaleAndSwap, u = e / i + 1, d = t / n + 1, h = -1 / i, p = -1 / n;
          }
          if (!s) {
            s = [];
            for (const _ of o) {
              const b = _.length;
              if (b === 2) {
                s.push(new Float32Array([NaN, NaN, NaN, NaN, _[0], _[1]]));
                continue;
              }
              if (b === 4) {
                s.push(new Float32Array([NaN, NaN, NaN, NaN, _[0], _[1], NaN, NaN, NaN, NaN, _[2], _[3]]));
                continue;
              }
              const y = new Float32Array(3 * (b - 2));
              s.push(y);
              let [S, k, w, T] = _.subarray(0, 4);
              y.set([NaN, NaN, NaN, NaN, S, k], 0);
              for (let I = 4; I < b; I += 2) {
                const A = _[I],
                  P = _[I + 1];
                y.set(d_.createBezierPoints(S, k, w, T, A, P), 3 * (I - 2)), [S, k, w, T] = [w, T, A, P];
              }
            }
          }
          for (let _ = 0, b = s.length; _ < b; _++) c.push({
            line: f(s[_].map(y => y ?? NaN), u, d, h, p),
            points: f(o[_].map(y => y ?? NaN), u, d, h, p)
          });
          const g = new this.prototype.constructor();
          return g.build(c, n, i, 1, a, l, r), g;
        }
        #l(t = this.#c) {
          const e = this.#i + t / 2 * this.#o;
          return this.#a % 180 == 0 ? [e / this.#r, e / this.#s] : [e / this.#s, e / this.#r];
        }
        #h() {
          const [t, e, n, i] = this.#e,
            [r, s] = this.#l(0);
          return [t + r, e + s, n - 2 * r, i - 2 * s];
        }
        #d() {
          const t = this.#e = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
          for (const {
            line: i
          } of this.#n) {
            if (i.length <= 12) {
              for (let o = 4, a = i.length; o < a; o += 6) u_.pointBoundingBox(i[o], i[o + 1], t);
              continue;
            }
            let r = i[4],
              s = i[5];
            for (let o = 6, a = i.length; o < a; o += 6) {
              const [l, c, u, d, h, p] = i.subarray(o, o + 6);
              u_.bezierBoundingBox(r, s, l, c, u, d, h, p, t), r = h, s = p;
            }
          }
          const [e, n] = this.#l();
          t[0] = Uce(t[0] - e, 0, 1), t[1] = Uce(t[1] - n, 0, 1), t[2] = Uce(t[2] + e, 0, 1), t[3] = Uce(t[3] + n, 0, 1), t[2] -= t[0], t[3] -= t[1];
        }
        get box() {
          return this.#e;
        }
        updateProperty(t, e) {
          return t === "stroke-width" ? this.#p(e) : null;
        }
        #p(t) {
          const [e, n] = this.#l();
          this.#c = t;
          const [i, r] = this.#l(),
            [s, o] = [i - e, r - n],
            a = this.#e;
          return a[0] -= s, a[1] -= o, a[2] += 2 * s, a[3] += 2 * o, a;
        }
        updateParentDimensions([t, e], n) {
          const [i, r] = this.#l();
          this.#r = t, this.#s = e, this.#o = n;
          const [s, o] = this.#l(),
            a = s - i,
            l = o - r,
            c = this.#e;
          return c[0] -= a, c[1] -= l, c[2] += 2 * a, c[3] += 2 * l, c;
        }
        updateRotation(t) {
          return this.#t = t, {
            path: {
              transform: this.rotationTransform
            }
          };
        }
        get viewBox() {
          return this.#e.map(d_.svgRound).join(" ");
        }
        get defaultProperties() {
          const [t, e] = this.#e;
          return {
            root: {
              viewBox: this.viewBox
            },
            path: {
              "transform-origin": `${d_.svgRound(t)} ${d_.svgRound(e)}`
            }
          };
        }
        get rotationTransform() {
          const [,, t, e] = this.#e;
          let n = 0,
            i = 0,
            r = 0,
            s = 0,
            o = 0,
            a = 0;
          switch (this.#t) {
            case 90:
              i = e / t, r = -t / e, o = t;
              break;
            case 180:
              n = -1, s = -1, o = t, a = e;
              break;
            case 270:
              i = -e / t, r = t / e, a = e;
              break;
            default:
              return "";
          }
          return `matrix(${n} ${i} ${r} ${s} ${d_.svgRound(o)} ${d_.svgRound(a)})`;
        }
        getPathResizingSVGProperties([t, e, n, i]) {
          const [r, s] = this.#l(),
            [o, a, l, c] = this.#e;
          if (Math.abs(l - r) <= d_.PRECISION || Math.abs(c - s) <= d_.PRECISION) {
            const f = t + n / 2 - (o + l / 2),
              g = e + i / 2 - (a + c / 2);
            return {
              path: {
                "transform-origin": `${d_.svgRound(t)} ${d_.svgRound(e)}`,
                transform: `${this.rotationTransform} translate(${f} ${g})`
              }
            };
          }
          const u = (n - 2 * r) / (l - 2 * r),
            d = (i - 2 * s) / (c - 2 * s),
            h = l / n,
            p = c / i;
          return {
            path: {
              "transform-origin": `${d_.svgRound(o)} ${d_.svgRound(a)}`,
              transform: `${this.rotationTransform} scale(${h} ${p}) translate(${d_.svgRound(r)} ${d_.svgRound(s)}) scale(${u} ${d}) translate(${d_.svgRound(-r)} ${d_.svgRound(-s)})`
            }
          };
        }
        getPathResizedSVGProperties([t, e, n, i]) {
          const [r, s] = this.#l(),
            o = this.#e,
            [a, l, c, u] = o;
          if (o[0] = t, o[1] = e, o[2] = n, o[3] = i, Math.abs(c - r) <= d_.PRECISION || Math.abs(u - s) <= d_.PRECISION) {
            const g = t + n / 2 - (a + c / 2),
              _ = e + i / 2 - (l + u / 2);
            for (const {
              line: b,
              points: y
            } of this.#n) d_._translate(b, g, _, b), d_._translate(y, g, _, y);
            return {
              root: {
                viewBox: this.viewBox
              },
              path: {
                "transform-origin": `${d_.svgRound(t)} ${d_.svgRound(e)}`,
                transform: this.rotationTransform || null,
                d: this.toSVGPath()
              }
            };
          }
          const d = (n - 2 * r) / (c - 2 * r),
            h = (i - 2 * s) / (u - 2 * s),
            p = -d * (a + r) + t + r,
            f = -h * (l + s) + e + s;
          if (d !== 1 || h !== 1 || p !== 0 || f !== 0) for (const {
            line: g,
            points: _
          } of this.#n) d_._rescale(g, p, f, d, h, g), d_._rescale(_, p, f, d, h, _);
          return {
            root: {
              viewBox: this.viewBox
            },
            path: {
              "transform-origin": `${d_.svgRound(t)} ${d_.svgRound(e)}`,
              transform: this.rotationTransform || null,
              d: this.toSVGPath()
            }
          };
        }
        getPathTranslatedSVGProperties([t, e], n) {
          const [i, r] = n,
            s = this.#e,
            o = t - s[0],
            a = e - s[1];
          if (this.#r === i && this.#s === r) for (const {
            line: l,
            points: c
          } of this.#n) d_._translate(l, o, a, l), d_._translate(c, o, a, c);else {
            const l = this.#r / i,
              c = this.#s / r;
            this.#r = i, this.#s = r;
            for (const {
              line: u,
              points: d
            } of this.#n) d_._rescale(u, o, a, l, c, u), d_._rescale(d, o, a, l, c, d);
            s[2] *= l, s[3] *= c;
          }
          return s[0] = t, s[1] = e, {
            root: {
              viewBox: this.viewBox
            },
            path: {
              d: this.toSVGPath(),
              "transform-origin": `${d_.svgRound(t)} ${d_.svgRound(e)}`
            }
          };
        }
        get defaultSVGProperties() {
          const t = this.#e;
          return {
            root: {
              viewBox: this.viewBox
            },
            rootClass: {
              draw: !0
            },
            path: {
              d: this.toSVGPath(),
              "transform-origin": `${d_.svgRound(t[0])} ${d_.svgRound(t[1])}`,
              transform: this.rotationTransform || null
            },
            bbox: t
          };
        }
      }, vwc = class upy extends fwc {
        constructor(e) {
          super(), this._viewParameters = e, super.updateProperties({
            fill: "none",
            stroke: u9._defaultLineColor,
            "stroke-opacity": 1,
            "stroke-width": 1,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-miterlimit": 10
          });
        }
        updateSVGProperty(e, n) {
          e === "stroke-width" && (n ??= this["stroke-width"], n *= this._viewParameters.realScale), super.updateSVGProperty(e, n);
        }
        clone() {
          const e = new upy(this._viewParameters);
          return e.updateAll(this), e;
        }
      }