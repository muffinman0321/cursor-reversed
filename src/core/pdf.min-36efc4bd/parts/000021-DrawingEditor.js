class DrawingEditor extends AnnotationEditor {
  #Po = null;
  #Io;
  _colorPicker = null;
  _drawId = null;
  static _currentDrawId = -1;
  static _currentParent = null;
  static #Fo = null;
  static #Ro = null;
  static #Lo = null;
  static #Bo = NaN;
  static #Oo = null;
  static #No = null;
  static #Uo = NaN;
  static _INNER_MARGIN = 3;
  constructor(t) {
    super(t);
    this.#Io = t.mustBeCommitted || !1;
    this._addOutlines(t);
  }
  onUpdatedColor() {
    this._colorPicker?.update(this.color);
    super.onUpdatedColor();
  }
  _addOutlines(t) {
    if (t.drawOutlines) {
      this.#Ho(t);
      this.#bo();
    }
  }
  #Ho({
    drawOutlines: t,
    drawId: e,
    drawingOptions: i
  }) {
    this.#Po = t;
    this._drawingOptions ||= i;
    this.annotationElementId || this._uiManager.a11yAlert(`pdfjs-editor-${this.editorType}-added-alert`);
    if (e >= 0) {
      this._drawId = e;
      this.parent.drawLayer.finalizeDraw(e, t.defaultProperties);
    } else this._drawId = this.#zo(t, this.parent);
    this.#Go(t.box);
  }
  #zo(t, e) {
    const {
      id: i
    } = e.drawLayer.draw(DrawingEditor._mergeSVGProperties(this._drawingOptions.toSVGProperties(), t.defaultSVGProperties), !1, !1);
    return i;
  }
  static _mergeSVGProperties(t, e) {
    const i = new Set(Object.keys(t));
    for (const [s, n] of Object.entries(e)) i.has(s) ? Object.assign(t[s], n) : t[s] = n;
    return t;
  }
  static getDefaultDrawingOptions(t) {
    unreachable("Not implemented");
  }
  static get typesMap() {
    unreachable("Not implemented");
  }
  static get isDrawer() {
    return !0;
  }
  static get supportMultipleDrawings() {
    return !1;
  }
  static updateDefaultParams(t, e) {
    const i = this.typesMap.get(t);
    i && this._defaultDrawingOptions.updateProperty(i, e);
    if (this._currentParent) {
      DrawingEditor.#Fo.updateProperty(i, e);
      this._currentParent.drawLayer.updateProperties(this._currentDrawId, this._defaultDrawingOptions.toSVGProperties());
    }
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
      setter = i => {
        s.updateProperty(e, i);
        const n = this.#Po.updateProperty(e, i);
        n && this.#Go(n);
        this.parent?.drawLayer.updateProperties(this._drawId, s.toSVGProperties());
        t === this.colorType && this.onUpdatedColor();
      };
    this.addCommands({
      cmd: setter.bind(this, i),
      undo: setter.bind(this, n),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: t,
      overwriteIfSameType: !0,
      keepUndo: !0
    });
  }
  _onResizing() {
    this.parent?.drawLayer.updateProperties(this._drawId, DrawingEditor._mergeSVGProperties(this.#Po.getPathResizingSVGProperties(this.#Wo()), {
      bbox: this.#Vo()
    }));
  }
  _onResized() {
    this.parent?.drawLayer.updateProperties(this._drawId, DrawingEditor._mergeSVGProperties(this.#Po.getPathResizedSVGProperties(this.#Wo()), {
      bbox: this.#Vo()
    }));
  }
  _onTranslating(t, e) {
    this.parent?.drawLayer.updateProperties(this._drawId, {
      bbox: this.#Vo()
    });
  }
  _onTranslated() {
    this.parent?.drawLayer.updateProperties(this._drawId, DrawingEditor._mergeSVGProperties(this.#Po.getPathTranslatedSVGProperties(this.#Wo(), this.parentDimensions), {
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
    super.commit();
    this.disableEditMode();
    this.disableEditing();
  }
  disableEditing() {
    super.disableEditing();
    this.div.classList.toggle("disabled", !0);
  }
  enableEditing() {
    super.enableEditing();
    this.div.classList.toggle("disabled", !1);
  }
  getBaseTranslation() {
    return [0, 0];
  }
  get isResizable() {
    return !0;
  }
  onceAdded(t) {
    this.annotationElementId || this.parent.addUndoableEditor(this);
    this._isDraggable = !0;
    if (this.#Io) {
      this.#Io = !1;
      this.commit();
      this.parent.setSelected(this);
      t && this.isOnScreen && this.div.focus();
    }
  }
  remove() {
    this.#Eo();
    super.remove();
  }
  rebuild() {
    if (this.parent) {
      super.rebuild();
      if (null !== this.div) {
        this.#bo();
        this.#Go(this.#Po.box);
        this.isAttachedToDOM || this.parent.add(this);
      }
    }
  }
  setParent(t) {
    let e = !1;
    if (this.parent && !t) {
      this._uiManager.removeShouldRescale(this);
      this.#Eo();
    } else if (t) {
      this._uiManager.addShouldRescale(this);
      this.#bo(t);
      e = !this.parent && this.div?.classList.contains("selectedEditor");
    }
    super.setParent(t);
    e && this.select();
  }
  #Eo() {
    if (null !== this._drawId && this.parent) {
      this.parent.drawLayer.remove(this._drawId);
      this._drawId = null;
      this._drawingOptions.reset();
    }
  }
  #bo(t = this.parent) {
    if (null === this._drawId || this.parent !== t) if (null === this._drawId) {
      this._drawingOptions.updateAll();
      this._drawId = this.#zo(this.#Po, t);
    } else this.parent.drawLayer.updateParent(this._drawId, t.drawLayer);
  }
  #$o([t, e, i, s]) {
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
  #Wo() {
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
  #Go(t) {
    [this.x, this.y, this.width, this.height] = this.#$o(t);
    if (this.div) {
      this.fixAndSetPosition();
      this.setDims();
    }
    this._onResized();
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
    this.parent && this.parent.drawLayer.updateProperties(this._drawId, DrawingEditor._mergeSVGProperties({
      bbox: this.#Vo()
    }, this.#Po.updateRotation((this.parentRotation - this.rotation + 360) % 360)));
  }
  onScaleChanging() {
    this.parent && this.#Go(this.#Po.updateParentDimensions(this.parentDimensions, this.parent.scale));
  }
  static onScaleChangingWhenDrawing() {}
  render() {
    if (this.div) return this.div;
    let t, e;
    if (this._isCopy) {
      t = this.x;
      e = this.y;
    }
    const i = super.render();
    i.classList.add("draw");
    const s = document.createElement("div");
    i.append(s);
    s.setAttribute("aria-hidden", "true");
    s.className = "internal";
    this.setDims();
    this._uiManager.addShouldRescale(this);
    this.disableEditing();
    this._isCopy && this._moveAfterPaste(t, e);
    return i;
  }
  static createDrawerInstance(t, e, i, s, n) {
    unreachable("Not implemented");
  }
  static startDrawing(t, e, i, s) {
    const {
      target: n,
      offsetX: r,
      offsetY: a,
      pointerId: o,
      pointerType: l
    } = s;
    if (DrawingEditor.#Oo && DrawingEditor.#Oo !== l) return;
    const {
        viewport: {
          rotation: h
        }
      } = t,
      {
        width: d,
        height: c
      } = n.getBoundingClientRect(),
      u = DrawingEditor.#Ro = new AbortController(),
      p = t.combinedSignal(u);
    DrawingEditor.#Bo ||= o;
    DrawingEditor.#Oo ??= l;
    window.addEventListener("pointerup", t => {
      DrawingEditor.#Bo === t.pointerId ? this._endDraw(t) : DrawingEditor.#No?.delete(t.pointerId);
    }, {
      signal: p
    });
    window.addEventListener("pointercancel", t => {
      DrawingEditor.#Bo === t.pointerId ? this._currentParent.endDrawingSession() : DrawingEditor.#No?.delete(t.pointerId);
    }, {
      signal: p
    });
    window.addEventListener("pointerdown", t => {
      if (DrawingEditor.#Oo === t.pointerType) {
        (DrawingEditor.#No ||= new Set()).add(t.pointerId);
        if (DrawingEditor.#Fo.isCancellable()) {
          DrawingEditor.#Fo.removeLastElement();
          DrawingEditor.#Fo.isEmpty() ? this._currentParent.endDrawingSession(!0) : this._endDraw(null);
        }
      }
    }, {
      capture: !0,
      passive: !1,
      signal: p
    });
    window.addEventListener("contextmenu", noContextMenu, {
      signal: p
    });
    n.addEventListener("pointermove", this._drawMove.bind(this), {
      signal: p
    });
    n.addEventListener("touchmove", t => {
      t.timeStamp === DrawingEditor.#Uo && stopEvent(t);
    }, {
      signal: p
    });
    t.toggleDrawing();
    e._editorUndoBar?.hide();
    if (DrawingEditor.#Fo) t.drawLayer.updateProperties(this._currentDrawId, DrawingEditor.#Fo.startNew(r, a, d, c, h));else {
      e.updateUIForDefaultProperties(this);
      DrawingEditor.#Fo = this.createDrawerInstance(r, a, d, c, h);
      DrawingEditor.#Lo = this.getDefaultDrawingOptions();
      this._currentParent = t;
      ({
        id: this._currentDrawId
      } = t.drawLayer.draw(this._mergeSVGProperties(DrawingEditor.#Lo.toSVGProperties(), DrawingEditor.#Fo.defaultSVGProperties), !0, !1));
    }
  }
  static _drawMove(t) {
    DrawingEditor.#Uo = -1;
    if (!DrawingEditor.#Fo) return;
    const {
      offsetX: e,
      offsetY: i,
      pointerId: s
    } = t;
    if (DrawingEditor.#Bo === s) if (DrawingEditor.#No?.size >= 1) this._endDraw(t);else {
      this._currentParent.drawLayer.updateProperties(this._currentDrawId, DrawingEditor.#Fo.add(e, i));
      DrawingEditor.#Uo = t.timeStamp;
      stopEvent(t);
    }
  }
  static _cleanup(t) {
    if (t) {
      this._currentDrawId = -1;
      this._currentParent = null;
      DrawingEditor.#Fo = null;
      DrawingEditor.#Lo = null;
      DrawingEditor.#Oo = null;
      DrawingEditor.#Uo = NaN;
    }
    if (DrawingEditor.#Ro) {
      DrawingEditor.#Ro.abort();
      DrawingEditor.#Ro = null;
      DrawingEditor.#Bo = NaN;
      DrawingEditor.#No = null;
    }
  }
  static _endDraw(t) {
    const e = this._currentParent;
    if (e) {
      e.toggleDrawing(!0);
      this._cleanup(!1);
      t?.target === e.div && e.drawLayer.updateProperties(this._currentDrawId, DrawingEditor.#Fo.end(t.offsetX, t.offsetY));
      if (this.supportMultipleDrawings) {
        const t = DrawingEditor.#Fo,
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
          type: g.DRAW_STEP
        });
        return;
      }
      this.endDrawing(!1);
    }
  }
  static endDrawing(t) {
    const e = this._currentParent;
    if (!e) return null;
    e.toggleDrawing(!0);
    e.cleanUndoStack(g.DRAW_STEP);
    if (!DrawingEditor.#Fo.isEmpty()) {
      const {
          pageDimensions: [i, s],
          scale: n
        } = e,
        r = e.createAndAddNewEditor({
          offsetX: 0,
          offsetY: 0
        }, !1, {
          drawId: this._currentDrawId,
          drawOutlines: DrawingEditor.#Fo.getOutlines(i * n, s * n, n, this._INNER_MARGIN),
          drawingOptions: DrawingEditor.#Lo,
          mustBeCommitted: !t
        });
      this._cleanup(!0);
      return r;
    }
    e.drawLayer.remove(this._currentDrawId);
    this._cleanup(!0);
    return null;
  }
  createDrawingOptions(t) {}
  static deserializeDraw(t, e, i, s, n, r) {
    unreachable("Not implemented");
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
    l.createDrawingOptions(t);
    l.#Ho({
      drawOutlines: o
    });
    l.#bo();
    l.onScaleChanging();
    l.rotate();
    return l;
  }
  serializeDraw(t) {
    const [e, i] = this.pageTranslation,
      [s, n] = this.pageDimensions;
    return this.#Po.serialize([e, i, s, n], t);
  }
  renderAnnotationElement(t) {
    t.updateEdited({
      rect: this.getPDFRect()
    });
    return null;
  }
  static canCreateNewEmptyEditor() {
    return !1;
  }
}
class InkDrawOutliner {
  #Ta = new Float64Array(6);
  #Kr;
  #jo;
  #sn;
  #Fa;
  #Ra;
  #qo = "";
  #Xo = 0;
  #so = new InkDrawOutline();
  #Ko;
  #Yo;
  constructor(t, e, i, s, n, r) {
    this.#Ko = i;
    this.#Yo = s;
    this.#sn = n;
    this.#Fa = r;
    [t, e] = this.#Qo(t, e);
    const a = this.#Kr = [NaN, NaN, NaN, NaN, t, e];
    this.#Ra = [t, e];
    this.#jo = [{
      line: a,
      points: this.#Ra
    }];
    this.#Ta.set(a, 0);
  }
  updateProperty(t, e) {
    "stroke-width" === t && (this.#Fa = e);
  }
  #Qo(t, e) {
    return Outline._normalizePoint(t, e, this.#Ko, this.#Yo, this.#sn);
  }
  isEmpty() {
    return !this.#jo || 0 === this.#jo.length;
  }
  isCancellable() {
    return this.#Ra.length <= 10;
  }
  add(t, e) {
    [t, e] = this.#Qo(t, e);
    const [i, s, n, r] = this.#Ta.subarray(2, 6),
      a = t - n,
      o = e - r;
    if (Math.hypot(this.#Ko * a, this.#Yo * o) <= 2) return null;
    this.#Ra.push(t, e);
    if (isNaN(i)) {
      this.#Ta.set([n, r, t, e], 2);
      this.#Kr.push(NaN, NaN, NaN, NaN, t, e);
      return {
        path: {
          d: this.toSVGPath()
        }
      };
    }
    isNaN(this.#Ta[0]) && this.#Kr.splice(6, 6);
    this.#Ta.set([i, s, n, r, t, e], 0);
    this.#Kr.push(...Outline.createBezierPoints(i, s, n, r, t, e));
    return {
      path: {
        d: this.toSVGPath()
      }
    };
  }
  end(t, e) {
    const i = this.add(t, e);
    return i || (2 === this.#Ra.length ? {
      path: {
        d: this.toSVGPath()
      }
    } : null);
  }
  startNew(t, e, i, s, n) {
    this.#Ko = i;
    this.#Yo = s;
    this.#sn = n;
    [t, e] = this.#Qo(t, e);
    const r = this.#Kr = [NaN, NaN, NaN, NaN, t, e];
    this.#Ra = [t, e];
    const a = this.#jo.at(-1);
    if (a) {
      a.line = new Float32Array(a.line);
      a.points = new Float32Array(a.points);
    }
    this.#jo.push({
      line: r,
      points: this.#Ra
    });
    this.#Ta.set(r, 0);
    this.#Xo = 0;
    this.toSVGPath();
    return null;
  }
  getLastElement() {
    return this.#jo.at(-1);
  }
  setLastElement(t) {
    if (!this.#jo) return this.#so.setLastElement(t);
    this.#jo.push(t);
    this.#Kr = t.line;
    this.#Ra = t.points;
    this.#Xo = 0;
    return {
      path: {
        d: this.toSVGPath()
      }
    };
  }
  removeLastElement() {
    if (!this.#jo) return this.#so.removeLastElement();
    this.#jo.pop();
    this.#qo = "";
    for (let t = 0, e = this.#jo.length; t < e; t++) {
      const {
        line: e,
        points: i
      } = this.#jo[t];
      this.#Kr = e;
      this.#Ra = i;
      this.#Xo = 0;
      this.toSVGPath();
    }
    return {
      path: {
        d: this.#qo
      }
    };
  }
  toSVGPath() {
    const t = Outline.svgRound(this.#Kr[4]),
      e = Outline.svgRound(this.#Kr[5]);
    if (2 === this.#Ra.length) {
      this.#qo = `${this.#qo} M ${t} ${e} Z`;
      return this.#qo;
    }
    if (this.#Ra.length <= 6) {
      const i = this.#qo.lastIndexOf("M");
      this.#qo = `${this.#qo.slice(0, i)} M ${t} ${e}`;
      this.#Xo = 6;
    }
    if (4 === this.#Ra.length) {
      const t = Outline.svgRound(this.#Kr[10]),
        e = Outline.svgRound(this.#Kr[11]);
      this.#qo = `${this.#qo} L ${t} ${e}`;
      this.#Xo = 12;
      return this.#qo;
    }
    const i = [];
    if (0 === this.#Xo) {
      i.push(`M ${t} ${e}`);
      this.#Xo = 6;
    }
    for (let t = this.#Xo, e = this.#Kr.length; t < e; t += 6) {
      const [e, s, n, r, a, o] = this.#Kr.slice(t, t + 6).map(Outline.svgRound);
      i.push(`C${e} ${s} ${n} ${r} ${a} ${o}`);
    }
    this.#qo += i.join(" ");
    this.#Xo = this.#Kr.length;
    return this.#qo;
  }
  getOutlines(t, e, i, s) {
    const n = this.#jo.at(-1);
    n.line = new Float32Array(n.line);
    n.points = new Float32Array(n.points);
    this.#so.build(this.#jo, t, e, i, this.#sn, this.#Fa, s);
    this.#Ta = null;
    this.#Kr = null;
    this.#jo = null;
    this.#qo = null;
    return this.#so;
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
class InkDrawOutline extends Outline {
  #$a;
  #Jo = 0;
  #Ca;
  #jo;
  #Ko;
  #Yo;
  #Zo;
  #sn;
  #Fa;
  build(t, e, i, s, n, r, a) {
    this.#Ko = e;
    this.#Yo = i;
    this.#Zo = s;
    this.#sn = n;
    this.#Fa = r;
    this.#Ca = a ?? 0;
    this.#jo = t;
    this.#tl();
  }
  get thickness() {
    return this.#Fa;
  }
  setLastElement(t) {
    this.#jo.push(t);
    return {
      path: {
        d: this.toSVGPath()
      }
    };
  }
  removeLastElement() {
    this.#jo.pop();
    return {
      path: {
        d: this.toSVGPath()
      }
    };
  }
  toSVGPath() {
    const t = [];
    for (const {
      line: e
    } of this.#jo) {
      t.push(`M${Outline.svgRound(e[4])} ${Outline.svgRound(e[5])}`);
      if (6 !== e.length) {
        if (12 === e.length && isNaN(e[6])) t.push(`L${Outline.svgRound(e[10])} ${Outline.svgRound(e[11])}`);else for (let i = 6, s = e.length; i < s; i += 6) {
          const [s, n, r, a, o, l] = e.subarray(i, i + 6).map(Outline.svgRound);
          t.push(`C${s} ${n} ${r} ${a} ${o} ${l}`);
        }
      } else t.push("Z");
    }
    return t.join("");
  }
  serialize([t, e, i, s], n) {
    const r = [],
      a = [],
      [o, l, h, d] = this.#el();
    let c, u, p, g, m, f, b, w, y;
    switch (this.#sn) {
      case 0:
        y = Outline._rescale;
        c = t;
        u = e + s;
        p = i;
        g = -s;
        m = t + o * i;
        f = e + (1 - l - d) * s;
        b = t + (o + h) * i;
        w = e + (1 - l) * s;
        break;
      case 90:
        y = Outline._rescaleAndSwap;
        c = t;
        u = e;
        p = i;
        g = s;
        m = t + l * i;
        f = e + o * s;
        b = t + (l + d) * i;
        w = e + (o + h) * s;
        break;
      case 180:
        y = Outline._rescale;
        c = t + i;
        u = e;
        p = -i;
        g = s;
        m = t + (1 - o - h) * i;
        f = e + l * s;
        b = t + (1 - o) * i;
        w = e + (l + d) * s;
        break;
      case 270:
        y = Outline._rescaleAndSwap;
        c = t + i;
        u = e + s;
        p = -i;
        g = -s;
        m = t + (1 - l - d) * i;
        f = e + (1 - o - h) * s;
        b = t + (1 - l) * i;
        w = e + (1 - o) * s;
    }
    for (const {
      line: t,
      points: e
    } of this.#jo) {
      r.push(y(t, c, u, p, g, n ? new Array(t.length) : null));
      a.push(y(e, c, u, p, g, n ? new Array(e.length) : null));
    }
    return {
      lines: r,
      points: a,
      rect: [m, f, b, w]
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
    let d, c, u, p, g;
    switch (o) {
      case 0:
        g = Outline._rescale;
        d = -t / i;
        c = e / s + 1;
        u = 1 / i;
        p = -1 / s;
        break;
      case 90:
        g = Outline._rescaleAndSwap;
        d = -e / s;
        c = -t / i;
        u = 1 / s;
        p = 1 / i;
        break;
      case 180:
        g = Outline._rescale;
        d = t / i + 1;
        c = -e / s;
        u = -1 / i;
        p = 1 / s;
        break;
      case 270:
        g = Outline._rescaleAndSwap;
        d = e / s + 1;
        c = t / i + 1;
        u = -1 / s;
        p = -1 / i;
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
          i.set(Outline.createBezierPoints(s, n, a, o, e, l), 3 * (r - 2));
          [s, n, a, o] = [a, o, e, l];
        }
      }
    }
    for (let t = 0, e = r.length; t < e; t++) h.push({
      line: g(r[t].map(t => t ?? NaN), d, c, u, p),
      points: g(a[t].map(t => t ?? NaN), d, c, u, p)
    });
    const m = new this.prototype.constructor();
    m.build(h, i, s, 1, o, l, n);
    return m;
  }
  #il(t = this.#Fa) {
    const e = this.#Ca + t / 2 * this.#Zo;
    return this.#sn % 180 == 0 ? [e / this.#Ko, e / this.#Yo] : [e / this.#Yo, e / this.#Ko];
  }
  #el() {
    const [t, e, i, s] = this.#$a,
      [n, r] = this.#il(0);
    return [t + n, e + r, i - 2 * n, s - 2 * r];
  }
  #tl() {
    const t = this.#$a = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
    for (const {
      line: e
    } of this.#jo) {
      if (e.length <= 12) {
        for (let i = 4, s = e.length; i < s; i += 6) Util.pointBoundingBox(e[i], e[i + 1], t);
        continue;
      }
      let i = e[4],
        s = e[5];
      for (let n = 6, r = e.length; n < r; n += 6) {
        const [r, a, o, l, h, d] = e.subarray(n, n + 6);
        Util.bezierBoundingBox(i, s, r, a, o, l, h, d, t);
        i = h;
        s = d;
      }
    }
    const [e, i] = this.#il();
    t[0] = MathClamp(t[0] - e, 0, 1);
    t[1] = MathClamp(t[1] - i, 0, 1);
    t[2] = MathClamp(t[2] + e, 0, 1);
    t[3] = MathClamp(t[3] + i, 0, 1);
    t[2] -= t[0];
    t[3] -= t[1];
  }
  get box() {
    return this.#$a;
  }
  updateProperty(t, e) {
    return "stroke-width" === t ? this.#Ao(e) : null;
  }
  #Ao(t) {
    const [e, i] = this.#il();
    this.#Fa = t;
    const [s, n] = this.#il(),
      [r, a] = [s - e, n - i],
      o = this.#$a;
    o[0] -= r;
    o[1] -= a;
    o[2] += 2 * r;
    o[3] += 2 * a;
    return o;
  }
  updateParentDimensions([t, e], i) {
    const [s, n] = this.#il();
    this.#Ko = t;
    this.#Yo = e;
    this.#Zo = i;
    const [r, a] = this.#il(),
      o = r - s,
      l = a - n,
      h = this.#$a;
    h[0] -= o;
    h[1] -= l;
    h[2] += 2 * o;
    h[3] += 2 * l;
    return h;
  }
  updateRotation(t) {
    this.#Jo = t;
    return {
      path: {
        transform: this.rotationTransform
      }
    };
  }
  get viewBox() {
    return this.#$a.map(Outline.svgRound).join(" ");
  }
  get defaultProperties() {
    const [t, e] = this.#$a;
    return {
      root: {
        viewBox: this.viewBox
      },
      path: {
        "transform-origin": `${Outline.svgRound(t)} ${Outline.svgRound(e)}`
      }
    };
  }
  get rotationTransform() {
    const [,, t, e] = this.#$a;
    let i = 0,
      s = 0,
      n = 0,
      r = 0,
      a = 0,
      o = 0;
    switch (this.#Jo) {
      case 90:
        s = e / t;
        n = -t / e;
        a = t;
        break;
      case 180:
        i = -1;
        r = -1;
        a = t;
        o = e;
        break;
      case 270:
        s = -e / t;
        n = t / e;
        o = e;
        break;
      default:
        return "";
    }
    return `matrix(${i} ${s} ${n} ${r} ${Outline.svgRound(a)} ${Outline.svgRound(o)})`;
  }
  getPathResizingSVGProperties([t, e, i, s]) {
    const [n, r] = this.#il(),
      [a, o, l, h] = this.#$a;
    if (Math.abs(l - n) <= Outline.PRECISION || Math.abs(h - r) <= Outline.PRECISION) {
      const n = t + i / 2 - (a + l / 2),
        r = e + s / 2 - (o + h / 2);
      return {
        path: {
          "transform-origin": `${Outline.svgRound(t)} ${Outline.svgRound(e)}`,
          transform: `${this.rotationTransform} translate(${n} ${r})`
        }
      };
    }
    const d = (i - 2 * n) / (l - 2 * n),
      c = (s - 2 * r) / (h - 2 * r),
      u = l / i,
      p = h / s;
    return {
      path: {
        "transform-origin": `${Outline.svgRound(a)} ${Outline.svgRound(o)}`,
        transform: `${this.rotationTransform} scale(${u} ${p}) translate(${Outline.svgRound(n)} ${Outline.svgRound(r)}) scale(${d} ${c}) translate(${Outline.svgRound(-n)} ${Outline.svgRound(-r)})`
      }
    };
  }
  getPathResizedSVGProperties([t, e, i, s]) {
    const [n, r] = this.#il(),
      a = this.#$a,
      [o, l, h, d] = a;
    a[0] = t;
    a[1] = e;
    a[2] = i;
    a[3] = s;
    if (Math.abs(h - n) <= Outline.PRECISION || Math.abs(d - r) <= Outline.PRECISION) {
      const n = t + i / 2 - (o + h / 2),
        r = e + s / 2 - (l + d / 2);
      for (const {
        line: t,
        points: e
      } of this.#jo) {
        Outline._translate(t, n, r, t);
        Outline._translate(e, n, r, e);
      }
      return {
        root: {
          viewBox: this.viewBox
        },
        path: {
          "transform-origin": `${Outline.svgRound(t)} ${Outline.svgRound(e)}`,
          transform: this.rotationTransform || null,
          d: this.toSVGPath()
        }
      };
    }
    const c = (i - 2 * n) / (h - 2 * n),
      u = (s - 2 * r) / (d - 2 * r),
      p = -c * (o + n) + t + n,
      g = -u * (l + r) + e + r;
    if (1 !== c || 1 !== u || 0 !== p || 0 !== g) for (const {
      line: t,
      points: e
    } of this.#jo) {
      Outline._rescale(t, p, g, c, u, t);
      Outline._rescale(e, p, g, c, u, e);
    }
    return {
      root: {
        viewBox: this.viewBox
      },
      path: {
        "transform-origin": `${Outline.svgRound(t)} ${Outline.svgRound(e)}`,
        transform: this.rotationTransform || null,
        d: this.toSVGPath()
      }
    };
  }
  getPathTranslatedSVGProperties([t, e], i) {
    const [s, n] = i,
      r = this.#$a,
      a = t - r[0],
      o = e - r[1];
    if (this.#Ko === s && this.#Yo === n) for (const {
      line: t,
      points: e
    } of this.#jo) {
      Outline._translate(t, a, o, t);
      Outline._translate(e, a, o, e);
    } else {
      const t = this.#Ko / s,
        e = this.#Yo / n;
      this.#Ko = s;
      this.#Yo = n;
      for (const {
        line: i,
        points: s
      } of this.#jo) {
        Outline._rescale(i, a, o, t, e, i);
        Outline._rescale(s, a, o, t, e, s);
      }
      r[2] *= t;
      r[3] *= e;
    }
    r[0] = t;
    r[1] = e;
    return {
      root: {
        viewBox: this.viewBox
      },
      path: {
        d: this.toSVGPath(),
        "transform-origin": `${Outline.svgRound(t)} ${Outline.svgRound(e)}`
      }
    };
  }
  get defaultSVGProperties() {
    const t = this.#$a;
    return {
      root: {
        viewBox: this.viewBox
      },
      rootClass: {
        draw: !0
      },
      path: {
        d: this.toSVGPath(),
        "transform-origin": `${Outline.svgRound(t[0])} ${Outline.svgRound(t[1])}`,
        transform: this.rotationTransform || null
      },
      bbox: t
    };
  }
}
class InkDrawingOptions extends DrawingOptions {
  constructor(t) {
    super();
    this._viewParameters = t;
    super.updateProperties({
      fill: "none",
      stroke: AnnotationEditor._defaultLineColor,
      "stroke-opacity": 1,
      "stroke-width": 1,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-miterlimit": 10
    });
  }
  updateSVGProperty(t, e) {
    if ("stroke-width" === t) {
      e ??= this["stroke-width"];
      e *= this._viewParameters.realScale;
    }
    super.updateSVGProperty(t, e);
  }
  clone() {
    const t = new InkDrawingOptions(this._viewParameters);
    t.updateAll(this);
    return t;
  }
}
class InkEditor extends DrawingEditor {
  static _type = "ink";
  static _editorType = p.INK;
  static _defaultDrawingOptions = null;
  constructor(t) {
    super({
      ...t,
      name: "inkEditor"
    });
    this._willKeepAspectRatio = !0;
    this.defaultL10nId = "pdfjs-editor-ink-editor";
  }
  static initialize(t, e) {
    AnnotationEditor.initialize(t, e);
    this._defaultDrawingOptions = new InkDrawingOptions(e.viewParameters);
  }
  static getDefaultDrawingOptions(t) {
    const e = this._defaultDrawingOptions.clone();
    e.updateProperties(t);
    return e;
  }
  static get supportMultipleDrawings() {
    return !0;
  }
  static get typesMap() {
    return shadow(this, "typesMap", new Map([[g.INK_THICKNESS, "stroke-width"], [g.INK_COLOR, "stroke"], [g.INK_OPACITY, "stroke-opacity"]]));
  }
  static createDrawerInstance(t, e, i, s, n) {
    return new InkDrawOutliner(t, e, i, s, n, this._defaultDrawingOptions["stroke-width"]);
  }
  static deserializeDraw(t, e, i, s, n, r) {
    return InkDrawOutline.deserialize(t, e, i, s, n, r);
  }
  static async deserialize(t, e, i) {
    let s = null;
    if (t instanceof InkAnnotationElement) {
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
          richText: d,
          contentsObj: c,
          creationDate: u,
          modificationDate: g
        },
        parent: {
          page: {
            pageNumber: m
          }
        }
      } = t;
      s = t = {
        annotationType: p.INK,
        color: Array.from(a),
        thickness: l,
        opacity: o,
        paths: {
          points: e
        },
        boxes: null,
        pageIndex: m - 1,
        rect: i.slice(0),
        rotation: n,
        annotationElementId: r,
        id: r,
        deleted: !1,
        popupRef: h,
        richText: d,
        comment: c?.str || null,
        creationDate: u,
        modificationDate: g
      };
    }
    const n = await super.deserialize(t, e, i);
    n._initialData = s;
    t.comment && n.setCommentData(t);
    return n;
  }
  get toolbarButtons() {
    this._colorPicker ||= new BasicColorPicker(this);
    return [["colorPicker", this._colorPicker]];
  }
  get colorType() {
    return g.INK_COLOR;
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
    e.updateSVGProperty("stroke-width");
    i.drawLayer.updateProperties(t, e.toSVGProperties());
  }
  static onScaleChangingWhenDrawing() {
    const t = this._currentParent;
    if (t) {
      super.onScaleChangingWhenDrawing();
      this._defaultDrawingOptions.updateSVGProperty("stroke-width");
      t.drawLayer.updateProperties(this._currentDrawId, this._defaultDrawingOptions.toSVGProperties());
    }
  }
  createDrawingOptions({
    color: t,
    thickness: e,
    opacity: i
  }) {
    this._drawingOptions = InkEditor.getDefaultDrawingOptions({
      stroke: Util.makeHexColor(...t),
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
        color: AnnotationEditor._colorManager.convert(s),
        opacity: n,
        thickness: r,
        paths: {
          lines: e,
          points: i
        }
      });
    this.addComment(a);
    if (t) {
      a.isCopy = !0;
      return a;
    }
    if (this.annotationElementId && !this.#va(a)) return null;
    a.id = this.annotationElementId;
    return a;
  }
  #va(t) {
    const {
      color: e,
      thickness: i,
      opacity: s,
      pageIndex: n
    } = this._initialData;
    return this.hasEditedComment || this._hasBeenMoved || this._hasBeenResized || t.color.some((t, i) => t !== e[i]) || t.thickness !== i || t.opacity !== s || t.pageIndex !== n;
  }
  renderAnnotationElement(t) {
    if (this.deleted) {
      t.hide();
      return null;
    }
    const {
      points: e,
      rect: i
    } = this.serializeDraw(!1);
    t.updateEdited({
      rect: i,
      thickness: this._drawingOptions["stroke-width"],
      points: e,
      popup: this.comment
    });
    return null;
  }
}
class ContourDrawOutline extends InkDrawOutline {
  toSVGPath() {
    let t = super.toSVGPath();
    t.endsWith("Z") || (t += "Z");
    return t;
  }
}