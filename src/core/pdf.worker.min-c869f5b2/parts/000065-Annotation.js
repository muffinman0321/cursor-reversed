class Annotation {
  constructor(e) {
    const {
        dict: t,
        xref: a,
        annotationGlobals: r,
        ref: i,
        orphanFields: n
      } = e,
      s = n?.get(i);
    s && t.set("Parent", s);
    this.setTitle(t.get("T"));
    this.setContents(t.get("Contents"));
    this.setModificationDate(t.get("M"));
    this.setFlags(t.get("F"));
    this.setRectangle(t.getArray("Rect"));
    this.setColor(t.getArray("C"));
    this.setBorderStyle(t);
    this.setAppearance(t);
    this.setOptionalContent(t);
    const o = t.get("MK");
    this.setBorderAndBackgroundColors(o);
    this.setRotation(o, t);
    this.ref = e.ref instanceof Ref ? e.ref : null;
    this._streams = [];
    this.appearance && this._streams.push(this.appearance);
    const c = !!(this.flags & L),
      l = !!(this.flags & _);
    this.data = {
      annotationFlags: this.flags,
      borderStyle: this.borderStyle,
      color: this.color,
      backgroundColor: this.backgroundColor,
      borderColor: this.borderColor,
      rotation: this.rotation,
      contentsObj: this._contents,
      hasAppearance: !!this.appearance,
      id: e.id,
      modificationDate: this.modificationDate,
      rect: this.rectangle,
      subtype: e.subtype,
      hasOwnCanvas: !1,
      noRotate: !!(this.flags & N),
      noHTML: c && l,
      isEditable: !1,
      structParent: -1
    };
    if (r.structTreeRoot) {
      let a = t.get("StructParent");
      this.data.structParent = a = Number.isInteger(a) && a >= 0 ? a : -1;
      r.structTreeRoot.addAnnotationIdToPage(e.pageRef, a);
    }
    if (e.collectFields) {
      const r = t.get("Kids");
      if (Array.isArray(r)) {
        const e = [];
        for (const t of r) t instanceof Ref && e.push(t.toString());
        0 !== e.length && (this.data.kidIds = e);
      }
      this.data.actions = collectActions(a, t, te);
      this.data.fieldName = this._constructFieldName(t);
      this.data.pageIndex = e.pageIndex;
    }
    const h = t.get("IT");
    h instanceof Name && (this.data.it = h.name);
    this._isOffscreenCanvasSupported = e.evaluatorOptions.isOffscreenCanvasSupported;
    this._fallbackFontDict = null;
    this._needAppearances = !1;
  }
  _hasFlag(e, t) {
    return !!(e & t);
  }
  _buildFlags(e, t) {
    let {
      flags: a
    } = this;
    if (void 0 === e) {
      if (void 0 === t) return;
      return t ? a & ~R : a & ~D | R;
    }
    if (e) {
      a |= R;
      return t ? a & ~E | D : a & ~D | E;
    }
    a &= ~(D | E);
    return t ? a & ~R : a | R;
  }
  _isViewable(e) {
    return !this._hasFlag(e, M) && !this._hasFlag(e, E);
  }
  _isPrintable(e) {
    return this._hasFlag(e, R) && !this._hasFlag(e, D) && !this._hasFlag(e, M);
  }
  mustBeViewed(e, t) {
    const a = e?.get(this.data.id)?.noView;
    return void 0 !== a ? !a : this.viewable && !this._hasFlag(this.flags, D);
  }
  mustBePrinted(e) {
    const t = e?.get(this.data.id)?.noPrint;
    return void 0 !== t ? !t : this.printable;
  }
  mustBeViewedWhenEditing(e, t = null) {
    return e ? !this.data.isEditable : !t?.has(this.data.id);
  }
  get viewable() {
    return null !== this.data.quadPoints && (0 === this.flags || this._isViewable(this.flags));
  }
  get printable() {
    return null !== this.data.quadPoints && 0 !== this.flags && this._isPrintable(this.flags);
  }
  _parseStringHelper(e) {
    const t = "string" == typeof e ? stringToPDFString(e) : "";
    return {
      str: t,
      dir: t && "rtl" === bidi(t).dir ? "rtl" : "ltr"
    };
  }
  setDefaultAppearance(e) {
    const {
        dict: t,
        annotationGlobals: a
      } = e,
      r = getInheritableProperty({
        dict: t,
        key: "DA"
      }) || a.acroForm.get("DA");
    this._defaultAppearance = "string" == typeof r ? r : "";
    this.data.defaultAppearanceData = parseDefaultAppearance(this._defaultAppearance);
  }
  setTitle(e) {
    this._title = this._parseStringHelper(e);
  }
  setContents(e) {
    this._contents = this._parseStringHelper(e);
  }
  setModificationDate(e) {
    this.modificationDate = "string" == typeof e ? e : null;
  }
  setFlags(e) {
    this.flags = Number.isInteger(e) && e > 0 ? e : 0;
    this.flags & M && "Annotation" !== this.constructor.name && (this.flags ^= M);
  }
  hasFlag(e) {
    return this._hasFlag(this.flags, e);
  }
  setRectangle(e) {
    this.rectangle = lookupNormalRect(e, [0, 0, 0, 0]);
  }
  setColor(e) {
    this.color = getRgbColor(e);
  }
  setLineEndings(e) {
    this.lineEndings = ["None", "None"];
    if (Array.isArray(e) && 2 === e.length) for (let t = 0; t < 2; t++) {
      const a = e[t];
      if (a instanceof Name) switch (a.name) {
        case "None":
          continue;
        case "Square":
        case "Circle":
        case "Diamond":
        case "OpenArrow":
        case "ClosedArrow":
        case "Butt":
        case "ROpenArrow":
        case "RClosedArrow":
        case "Slash":
          this.lineEndings[t] = a.name;
          continue;
      }
      warn(`Ignoring invalid lineEnding: ${a}`);
    }
  }
  setRotation(e, t) {
    this.rotation = 0;
    let a = e instanceof Dict ? e.get("R") || 0 : t.get("Rotate") || 0;
    if (Number.isInteger(a) && 0 !== a) {
      a %= 360;
      a < 0 && (a += 360);
      a % 90 == 0 && (this.rotation = a);
    }
  }
  setBorderAndBackgroundColors(e) {
    if (e instanceof Dict) {
      this.borderColor = getRgbColor(e.getArray("BC"), null);
      this.backgroundColor = getRgbColor(e.getArray("BG"), null);
    } else this.borderColor = this.backgroundColor = null;
  }
  setBorderStyle(e) {
    this.borderStyle = new AnnotationBorderStyle();
    if (e instanceof Dict) if (e.has("BS")) {
      const t = e.get("BS");
      if (t instanceof Dict) {
        const e = t.get("Type");
        if (!e || isName(e, "Border")) {
          this.borderStyle.setWidth(t.get("W"), this.rectangle);
          this.borderStyle.setStyle(t.get("S"));
          this.borderStyle.setDashArray(t.getArray("D"));
        }
      }
    } else if (e.has("Border")) {
      const t = e.getArray("Border");
      if (Array.isArray(t) && t.length >= 3) {
        this.borderStyle.setHorizontalCornerRadius(t[0]);
        this.borderStyle.setVerticalCornerRadius(t[1]);
        this.borderStyle.setWidth(t[2], this.rectangle);
        4 === t.length && this.borderStyle.setDashArray(t[3], !0);
      }
    } else this.borderStyle.setWidth(0);
  }
  setAppearance(e) {
    this.appearance = null;
    const t = e.get("AP");
    if (!(t instanceof Dict)) return;
    const a = t.get("N");
    if (a instanceof BaseStream) {
      this.appearance = a;
      return;
    }
    if (!(a instanceof Dict)) return;
    const r = e.get("AS");
    if (!(r instanceof Name && a.has(r.name))) return;
    const i = a.get(r.name);
    i instanceof BaseStream && (this.appearance = i);
  }
  setOptionalContent(e) {
    this.oc = null;
    const t = e.get("OC");
    t instanceof Name ? warn("setOptionalContent: Support for /Name-entry is not implemented.") : t instanceof Dict && (this.oc = t);
  }
  async loadResources(e, t) {
    const a = await t.dict.getAsync("Resources");
    a && (await ObjectLoader.load(a, e, a.xref));
    return a;
  }
  async getOperatorList(e, t, a, r) {
    const {
      hasOwnCanvas: i,
      id: n,
      rect: o
    } = this.data;
    let c = this.appearance;
    const l = !!(i && a & s);
    if (l && (0 === this.width || 0 === this.height)) {
      this.data.hasOwnCanvas = !1;
      return {
        opList: new OperatorList(),
        separateForm: !1,
        separateCanvas: !1
      };
    }
    if (!c) {
      if (!l) return {
        opList: new OperatorList(),
        separateForm: !1,
        separateCanvas: !1
      };
      c = new StringStream("");
      c.dict = new Dict();
    }
    const h = c.dict,
      u = await this.loadResources(ha, c),
      d = lookupRect(h.getArray("BBox"), [0, 0, 1, 1]),
      f = lookupMatrix(h.getArray("Matrix"), la),
      g = getTransformMatrix(o, d, f),
      p = new OperatorList();
    let m;
    this.oc && (m = await e.parseMarkedContentProps(this.oc, null));
    void 0 !== m && p.addOp(St, ["OC", m]);
    p.addOp(Ot, [n, o, g, f, l]);
    await e.getOperatorList({
      stream: c,
      task: t,
      resources: u,
      operatorList: p,
      fallbackFontDict: this._fallbackFontDict
    });
    p.addOp(Mt, []);
    void 0 !== m && p.addOp(At, []);
    this.reset();
    return {
      opList: p,
      separateForm: !1,
      separateCanvas: l
    };
  }
  async save(e, t, a, r) {
    return null;
  }
  get overlaysTextContent() {
    return !1;
  }
  get hasTextContent() {
    return !1;
  }
  async extractTextContent(e, t, a) {
    if (!this.appearance) return;
    const r = await this.loadResources(ua, this.appearance),
      i = [],
      n = [];
    let s = null;
    const o = {
      desiredSize: Math.Infinity,
      ready: !0,
      enqueue(e, t) {
        for (const t of e.items) if (void 0 !== t.str) {
          s ||= t.transform.slice(-2);
          n.push(t.str);
          if (t.hasEOL) {
            i.push(n.join("").trimEnd());
            n.length = 0;
          }
        }
      }
    };
    await e.getTextContent({
      stream: this.appearance,
      task: t,
      resources: r,
      includeMarkedContent: !0,
      keepWhiteSpace: !0,
      sink: o,
      viewBox: a
    });
    this.reset();
    n.length && i.push(n.join("").trimEnd());
    if (i.length > 1 || i[0]) {
      const e = this.appearance.dict,
        t = lookupRect(e.getArray("BBox"), null),
        a = lookupMatrix(e.getArray("Matrix"), null);
      this.data.textPosition = this._transformPoint(s, t, a);
      this.data.textContent = i;
    }
  }
  _transformPoint(e, t, a) {
    const {
      rect: r
    } = this.data;
    t ||= [0, 0, 1, 1];
    a ||= [1, 0, 0, 1, 0, 0];
    const i = getTransformMatrix(r, t, a);
    i[4] -= r[0];
    i[5] -= r[1];
    const n = e.slice();
    Util.applyTransform(n, i);
    Util.applyTransform(n, a);
    return n;
  }
  getFieldObject() {
    return this.data.kidIds ? {
      id: this.data.id,
      actions: this.data.actions,
      name: this.data.fieldName,
      strokeColor: this.data.borderColor,
      fillColor: this.data.backgroundColor,
      type: "",
      kidIds: this.data.kidIds,
      page: this.data.pageIndex,
      rotation: this.rotation
    } : null;
  }
  reset() {
    for (const e of this._streams) e.reset();
  }
  _constructFieldName(e) {
    if (!e.has("T") && !e.has("Parent")) {
      warn("Unknown field name, falling back to empty field name.");
      return "";
    }
    if (!e.has("Parent")) return stringToPDFString(e.get("T"));
    const t = [];
    e.has("T") && t.unshift(stringToPDFString(e.get("T")));
    let a = e;
    const r = new RefSet();
    e.objId && r.put(e.objId);
    for (; a.has("Parent");) {
      a = a.get("Parent");
      if (!(a instanceof Dict) || a.objId && r.has(a.objId)) break;
      a.objId && r.put(a.objId);
      a.has("T") && t.unshift(stringToPDFString(a.get("T")));
    }
    return t.join(".");
  }
  get width() {
    return this.data.rect[2] - this.data.rect[0];
  }
  get height() {
    return this.data.rect[3] - this.data.rect[1];
  }
}
class AnnotationBorderStyle {
  constructor() {
    this.width = 1;
    this.rawWidth = 1;
    this.style = J;
    this.dashArray = [3];
    this.horizontalCornerRadius = 0;
    this.verticalCornerRadius = 0;
  }
  setWidth(e, t = [0, 0, 0, 0]) {
    if (e instanceof Name) this.width = 0;else if ("number" == typeof e) {
      if (e > 0) {
        this.rawWidth = e;
        const a = (t[2] - t[0]) / 2,
          r = (t[3] - t[1]) / 2;
        if (a > 0 && r > 0 && (e > a || e > r)) {
          warn(`AnnotationBorderStyle.setWidth - ignoring width: ${e}`);
          e = 1;
        }
      }
      this.width = e;
    }
  }
  setStyle(e) {
    if (e instanceof Name) switch (e.name) {
      case "S":
        this.style = J;
        break;
      case "D":
        this.style = Y;
        break;
      case "B":
        this.style = Z;
        break;
      case "I":
        this.style = Q;
        break;
      case "U":
        this.style = ee;
    }
  }
  setDashArray(e, t = !1) {
    if (Array.isArray(e)) {
      let a = !0,
        r = !0;
      for (const t of e) {
        if (!(+t >= 0)) {
          a = !1;
          break;
        }
        t > 0 && (r = !1);
      }
      if (0 === e.length || a && !r) {
        this.dashArray = e;
        t && this.setStyle(Name.get("D"));
      } else this.width = 0;
    } else e && (this.width = 0);
  }
  setHorizontalCornerRadius(e) {
    Number.isInteger(e) && (this.horizontalCornerRadius = e);
  }
  setVerticalCornerRadius(e) {
    Number.isInteger(e) && (this.verticalCornerRadius = e);
  }
}
class MarkupAnnotation extends Annotation {
  constructor(e) {
    super(e);
    const {
      dict: t
    } = e;
    if (t.has("IRT")) {
      const e = t.getRaw("IRT");
      this.data.inReplyTo = e instanceof Ref ? e.toString() : null;
      const a = t.get("RT");
      this.data.replyType = a instanceof Name ? a.name : O;
    }
    let a = null;
    if (this.data.replyType === T) {
      const e = t.get("IRT");
      this.setTitle(e.get("T"));
      this.data.titleObj = this._title;
      this.setContents(e.get("Contents"));
      this.data.contentsObj = this._contents;
      if (e.has("CreationDate")) {
        this.setCreationDate(e.get("CreationDate"));
        this.data.creationDate = this.creationDate;
      } else this.data.creationDate = null;
      if (e.has("M")) {
        this.setModificationDate(e.get("M"));
        this.data.modificationDate = this.modificationDate;
      } else this.data.modificationDate = null;
      a = e.getRaw("Popup");
      if (e.has("C")) {
        this.setColor(e.getArray("C"));
        this.data.color = this.color;
      } else this.data.color = null;
    } else {
      this.data.titleObj = this._title;
      this.setCreationDate(t.get("CreationDate"));
      this.data.creationDate = this.creationDate;
      a = t.getRaw("Popup");
      t.has("C") || (this.data.color = null);
    }
    this.data.popupRef = a instanceof Ref ? a.toString() : null;
    t.has("RC") && (this.data.richText = XFAFactory.getRichTextAsHtml(t.get("RC")));
  }
  setCreationDate(e) {
    this.creationDate = "string" == typeof e ? e : null;
  }
  _setDefaultAppearance({
    xref: e,
    extra: t,
    strokeColor: a,
    fillColor: r,
    blendMode: i,
    strokeAlpha: n,
    fillAlpha: s,
    pointsCallback: o
  }) {
    const c = this.data.rect = [1 / 0, 1 / 0, -1 / 0, -1 / 0],
      l = ["q"];
    t && l.push(t);
    a && l.push(`${a[0]} ${a[1]} ${a[2]} RG`);
    r && l.push(`${r[0]} ${r[1]} ${r[2]} rg`);
    const h = this.data.quadPoints || Float32Array.from([this.rectangle[0], this.rectangle[3], this.rectangle[2], this.rectangle[3], this.rectangle[0], this.rectangle[1], this.rectangle[2], this.rectangle[1]]);
    for (let e = 0, t = h.length; e < t; e += 8) {
      const t = o(l, h.subarray(e, e + 8));
      Util.rectBoundingBox(...t, c);
    }
    l.push("Q");
    const u = new Dict(e),
      d = new Dict(e);
    d.setIfName("Subtype", "Form");
    const f = new StringStream(l.join(" "));
    f.dict = d;
    u.set("Fm0", f);
    const g = new Dict(e);
    i && g.setIfName("BM", i);
    g.setIfNumber("CA", n);
    g.setIfNumber("ca", s);
    const p = new Dict(e);
    p.set("GS0", g);
    const m = new Dict(e);
    m.set("ExtGState", p);
    m.set("XObject", u);
    const b = new Dict(e);
    b.set("Resources", m);
    b.set("BBox", c);
    this.appearance = new StringStream("/GS0 gs /Fm0 Do");
    this.appearance.dict = b;
    this._streams.push(this.appearance, f);
  }
  static async createNewAnnotation(e, t, a, r) {
    const i = t.ref ||= e.getNewTemporaryRef(),
      n = await this.createNewAppearanceStream(t, e, r);
    let s;
    if (n) {
      const r = e.getNewTemporaryRef();
      s = this.createNewDict(t, e, {
        apRef: r
      });
      a.put(r, {
        data: n
      });
    } else s = this.createNewDict(t, e, {});
    Number.isInteger(t.parentTreeId) && s.set("StructParent", t.parentTreeId);
    a.put(i, {
      data: s
    });
    const o = {
        ref: i
      },
      {
        popup: c
      } = t;
    if (c) {
      if (c.deleted) {
        s.delete("Popup");
        s.delete("Contents");
        s.delete("RC");
        return o;
      }
      const t = c.ref ||= e.getNewTemporaryRef();
      c.parent = i;
      const r = PopupAnnotation.createNewDict(c, e);
      a.put(t, {
        data: r
      });
      s.setIfDefined("Contents", stringToAsciiOrUTF16BE(c.contents));
      s.set("Popup", t);
      return [o, {
        ref: t
      }];
    }
    return o;
  }
  static async createNewPrintAnnotation(e, t, a, r) {
    const i = await this.createNewAppearanceStream(a, t, r),
      n = this.createNewDict(a, t, i ? {
        ap: i
      } : {}),
      s = new this.prototype.constructor({
        dict: n,
        xref: t,
        annotationGlobals: e,
        evaluatorOptions: r.evaluatorOptions
      });
    a.ref && (s.ref = s.refToReplace = a.ref);
    return s;
  }
}
class WidgetAnnotation extends Annotation {
  constructor(e) {
    super(e);
    const {
        dict: t,
        xref: a,
        annotationGlobals: r
      } = e,
      i = this.data;
    this._needAppearances = e.needAppearances;
    i.annotationType = F.WIDGET;
    void 0 === i.fieldName && (i.fieldName = this._constructFieldName(t));
    void 0 === i.actions && (i.actions = collectActions(a, t, te));
    let n = getInheritableProperty({
      dict: t,
      key: "V",
      getArray: !0
    });
    i.fieldValue = this._decodeFormValue(n);
    const s = getInheritableProperty({
      dict: t,
      key: "DV",
      getArray: !0
    });
    i.defaultFieldValue = this._decodeFormValue(s);
    if (void 0 === n && r.xfaDatasets) {
      const e = this._title.str;
      if (e) {
        this._hasValueFromXFA = !0;
        i.fieldValue = n = r.xfaDatasets.getValue(e);
      }
    }
    void 0 === n && null !== i.defaultFieldValue && (i.fieldValue = i.defaultFieldValue);
    i.alternativeText = stringToPDFString(t.get("TU") || "");
    this.setDefaultAppearance(e);
    i.hasAppearance ||= this._needAppearances && void 0 !== i.fieldValue && null !== i.fieldValue;
    const o = getInheritableProperty({
      dict: t,
      key: "FT"
    });
    i.fieldType = o instanceof Name ? o.name : null;
    const c = getInheritableProperty({
        dict: t,
        key: "DR"
      }),
      l = r.acroForm.get("DR"),
      h = this.appearance?.dict.get("Resources");
    this._fieldResources = {
      localResources: c,
      acroFormResources: l,
      appearanceResources: h,
      mergedResources: Dict.merge({
        xref: a,
        dictArray: [c, h, l],
        mergeSubDicts: !0
      })
    };
    i.fieldFlags = getInheritableProperty({
      dict: t,
      key: "Ff"
    });
    (!Number.isInteger(i.fieldFlags) || i.fieldFlags < 0) && (i.fieldFlags = 0);
    i.password = this.hasFieldFlag(q);
    i.readOnly = this.hasFieldFlag(j);
    i.required = this.hasFieldFlag(U);
    i.hidden = this._hasFlag(i.annotationFlags, D) || this._hasFlag(i.annotationFlags, E);
  }
  _decodeFormValue(e) {
    return Array.isArray(e) ? e.filter(e => "string" == typeof e).map(e => stringToPDFString(e)) : e instanceof Name ? stringToPDFString(e.name) : "string" == typeof e ? stringToPDFString(e) : null;
  }
  hasFieldFlag(e) {
    return !!(this.data.fieldFlags & e);
  }
  _isViewable(e) {
    return !0;
  }
  mustBeViewed(e, t) {
    return t ? this.viewable : super.mustBeViewed(e, t) && !this._hasFlag(this.flags, E);
  }
  getRotationMatrix(e) {
    let t = e?.get(this.data.id)?.rotation;
    void 0 === t && (t = this.rotation);
    return 0 === t ? la : getRotationMatrix(t, this.width, this.height);
  }
  getBorderAndBackgroundAppearances(e) {
    let t = e?.get(this.data.id)?.rotation;
    void 0 === t && (t = this.rotation);
    if (!this.backgroundColor && !this.borderColor) return "";
    const a = 0 === t || 180 === t ? `0 0 ${this.width} ${this.height} re` : `0 0 ${this.height} ${this.width} re`;
    let r = "";
    this.backgroundColor && (r = `${getPdfColor(this.backgroundColor, !0)} ${a} f `);
    if (this.borderColor) {
      r += `${this.borderStyle.width || 1} w ${getPdfColor(this.borderColor, !1)} ${a} S `;
    }
    return r;
  }
  async getOperatorList(e, t, a, r) {
    if (a & l && !(this instanceof SignatureWidgetAnnotation) && !this.data.noHTML && !this.data.hasOwnCanvas) return {
      opList: new OperatorList(),
      separateForm: !0,
      separateCanvas: !1
    };
    if (!this._hasText) return super.getOperatorList(e, t, a, r);
    const i = await this._getAppearance(e, t, a, r);
    if (this.appearance && null === i) return super.getOperatorList(e, t, a, r);
    const n = new OperatorList();
    if (!this._defaultAppearance || null === i) return {
      opList: n,
      separateForm: !1,
      separateCanvas: !1
    };
    const o = !!(this.data.hasOwnCanvas && a & s),
      c = [0, 0, this.width, this.height],
      h = getTransformMatrix(this.data.rect, c, [1, 0, 0, 1, 0, 0]);
    let u;
    this.oc && (u = await e.parseMarkedContentProps(this.oc, null));
    void 0 !== u && n.addOp(St, ["OC", u]);
    n.addOp(Ot, [this.data.id, this.data.rect, h, this.getRotationMatrix(r), o]);
    const d = new StringStream(i);
    await e.getOperatorList({
      stream: d,
      task: t,
      resources: this._fieldResources.mergedResources,
      operatorList: n
    });
    n.addOp(Mt, []);
    void 0 !== u && n.addOp(At, []);
    return {
      opList: n,
      separateForm: !1,
      separateCanvas: o
    };
  }
  _getMKDict(e) {
    const t = new Dict(null);
    e && t.set("R", e);
    t.setIfArray("BC", getPdfColorArray(this.borderColor));
    t.setIfArray("BG", getPdfColorArray(this.backgroundColor));
    return t.size > 0 ? t : null;
  }
  amendSavedDict(e, t) {}
  setValue(e, t, a, r) {
    const {
      dict: i,
      ref: n
    } = function getParentToUpdate(e, t, a) {
      const r = new RefSet(),
        i = e,
        n = {
          dict: null,
          ref: null
        };
      for (; e instanceof Dict && !r.has(t);) {
        r.put(t);
        if (e.has("T")) break;
        if (!((t = e.getRaw("Parent")) instanceof Ref)) return n;
        e = a.fetch(t);
      }
      if (e instanceof Dict && e !== i) {
        n.dict = e;
        n.ref = t;
      }
      return n;
    }(e, this.ref, a);
    if (i) {
      if (!r.has(n)) {
        const e = i.clone();
        e.set("V", t);
        r.put(n, {
          data: e
        });
        return e;
      }
    } else e.set("V", t);
    return null;
  }
  async save(e, t, a, r) {
    const i = a?.get(this.data.id),
      n = this._buildFlags(i?.noView, i?.noPrint);
    let s = i?.value,
      o = i?.rotation;
    if (s === this.data.fieldValue || void 0 === s) {
      if (!this._hasValueFromXFA && void 0 === o && void 0 === n) return;
      s ||= this.data.fieldValue;
    }
    if (void 0 === o && !this._hasValueFromXFA && Array.isArray(s) && Array.isArray(this.data.fieldValue) && isArrayEqual(s, this.data.fieldValue) && void 0 === n) return;
    void 0 === o && (o = this.rotation);
    let l = null;
    if (!this._needAppearances) {
      l = await this._getAppearance(e, t, c, a);
      if (null === l && void 0 === n) return;
    }
    let h = !1;
    if (l?.needAppearances) {
      h = !0;
      l = null;
    }
    const {
        xref: u
      } = e,
      d = u.fetchIfRef(this.ref);
    if (!(d instanceof Dict)) return;
    const f = new Dict(u);
    for (const e of d.getKeys()) "AP" !== e && f.set(e, d.getRaw(e));
    if (void 0 !== n) {
      f.set("F", n);
      if (null === l && !h) {
        const e = d.getRaw("AP");
        e && f.set("AP", e);
      }
    }
    const g = {
        path: this.data.fieldName,
        value: s
      },
      p = this.setValue(f, Array.isArray(s) ? s.map(stringToAsciiOrUTF16BE) : stringToAsciiOrUTF16BE(s), u, r);
    this.amendSavedDict(a, p || f);
    const m = this._getMKDict(o);
    m && f.set("MK", m);
    r.put(this.ref, {
      data: f,
      xfa: g,
      needAppearances: h
    });
    if (null !== l) {
      const e = u.getNewTemporaryRef(),
        t = new Dict(u);
      f.set("AP", t);
      t.set("N", e);
      const i = this._getSaveFieldResources(u),
        n = new StringStream(l),
        s = n.dict = new Dict(u);
      s.setIfName("Subtype", "Form");
      s.set("Resources", i);
      const c = o % 180 == 0 ? [0, 0, this.width, this.height] : [0, 0, this.height, this.width];
      s.set("BBox", c);
      const h = this.getRotationMatrix(a);
      h !== la && s.set("Matrix", h);
      r.put(e, {
        data: n,
        xfa: null,
        needAppearances: !1
      });
    }
    f.set("M", `D:${getModificationDate()}`);
  }
  async _getAppearance(e, t, a, r) {
    if (this.data.password) return null;
    const n = r?.get(this.data.id);
    let s, o;
    if (n) {
      s = n.formattedValue || n.value;
      o = n.rotation;
    }
    if (void 0 === o && void 0 === s && !this._needAppearances && (!this._hasValueFromXFA || this.appearance)) return null;
    const l = this.getBorderAndBackgroundAppearances(r);
    if (void 0 === s) {
      s = this.data.fieldValue;
      if (!s) return `/Tx BMC q ${l}Q EMC`;
    }
    Array.isArray(s) && 1 === s.length && (s = s[0]);
    assert("string" == typeof s, "Expected `value` to be a string.");
    s = s.trimEnd();
    if (this.data.combo) {
      const e = this.data.options.find(({
        exportValue: e
      }) => s === e);
      s = e?.displayValue || s;
    }
    if ("" === s) return `/Tx BMC q ${l}Q EMC`;
    void 0 === o && (o = this.rotation);
    let h,
      u = -1;
    if (this.data.multiLine) {
      h = s.split(/\r\n?|\n/).map(e => e.normalize("NFC"));
      u = h.length;
    } else h = [s.replace(/\r\n?|\n/, "").normalize("NFC")];
    let {
      width: d,
      height: f
    } = this;
    90 !== o && 270 !== o || ([d, f] = [f, d]);
    this._defaultAppearance || (this.data.defaultAppearanceData = parseDefaultAppearance(this._defaultAppearance = "/Helvetica 0 Tf 0 g"));
    let g,
      p,
      m,
      b = await WidgetAnnotation._getFontData(e, t, this.data.defaultAppearanceData, this._fieldResources.mergedResources);
    const y = [];
    let w = !1;
    for (const e of h) {
      const t = b.encodeString(e);
      t.length > 1 && (w = !0);
      y.push(t.join(""));
    }
    if (w && a & c) return {
      needAppearances: !0
    };
    if (w && this._isOffscreenCanvasSupported) {
      const a = this.data.comb ? "monospace" : "sans-serif",
        r = new FakeUnicodeFont(e.xref, a),
        i = r.createFontResources(h.join("")),
        n = i.getRaw("Font");
      if (this._fieldResources.mergedResources.has("Font")) {
        const e = this._fieldResources.mergedResources.get("Font");
        for (const t of n.getKeys()) e.set(t, n.getRaw(t));
      } else this._fieldResources.mergedResources.set("Font", n);
      const o = r.fontName.name;
      b = await WidgetAnnotation._getFontData(e, t, {
        fontName: o,
        fontSize: 0
      }, i);
      for (let e = 0, t = y.length; e < t; e++) y[e] = stringToUTF16String(h[e]);
      const c = Object.assign(Object.create(null), this.data.defaultAppearanceData);
      this.data.defaultAppearanceData.fontSize = 0;
      this.data.defaultAppearanceData.fontName = o;
      [g, p, m] = this._computeFontSize(f - 2, d - 4, s, b, u);
      this.data.defaultAppearanceData = c;
    } else {
      this._isOffscreenCanvasSupported || warn("_getAppearance: OffscreenCanvas is not supported, annotation may not render correctly.");
      [g, p, m] = this._computeFontSize(f - 2, d - 4, s, b, u);
    }
    let x = b.descent;
    x = isNaN(x) ? i * m : Math.max(i * m, Math.abs(x) * p);
    const S = Math.min(Math.floor((f - p) / 2), 1),
      k = this.data.textAlignment;
    if (this.data.multiLine) return this._getMultilineAppearance(g, y, b, p, d, f, k, 2, S, x, m, r);
    if (this.data.comb) return this._getCombAppearance(g, b, y[0], p, d, f, 2, S, x, m, r);
    const C = S + x;
    if (0 === k || k > 2) return `/Tx BMC q ${l}BT ` + g + ` 1 0 0 1 ${numberToString(2)} ${numberToString(C)} Tm (${escapeString(y[0])}) Tj ET Q EMC`;
    return `/Tx BMC q ${l}BT ` + g + ` 1 0 0 1 0 0 Tm ${this._renderText(y[0], b, p, d, k, {
      shift: 0
    }, 2, C)} ET Q EMC`;
  }
  static async _getFontData(e, t, a, r) {
    const i = new OperatorList(),
      n = {
        font: null,
        clone() {
          return this;
        }
      },
      {
        fontName: s,
        fontSize: o
      } = a;
    await e.handleSetFont(r, [s && Name.get(s), o], null, i, t, n, null);
    return n.font;
  }
  _getTextWidth(e, t) {
    return Math.sumPrecise(t.charsToGlyphs(e).map(e => e.width)) / 1e3;
  }
  _computeFontSize(e, t, r, i, n) {
    let {
        fontSize: s
      } = this.data.defaultAppearanceData,
      o = (s || 12) * a,
      c = Math.round(e / o);
    if (!s) {
      const roundWithTwoDigits = e => Math.floor(100 * e) / 100;
      if (-1 === n) {
        const n = this._getTextWidth(r, i);
        s = roundWithTwoDigits(Math.min(e / a, t / n));
        c = 1;
      } else {
        const l = r.split(/\r\n?|\n/),
          h = [];
        for (const e of l) {
          const t = i.encodeString(e).join(""),
            a = i.charsToGlyphs(t),
            r = i.getCharPositions(t);
          h.push({
            line: t,
            glyphs: a,
            positions: r
          });
        }
        const isTooBig = a => {
          let r = 0;
          for (const n of h) {
            r += this._splitLine(null, i, a, t, n).length * a;
            if (r > e) return !0;
          }
          return !1;
        };
        c = Math.max(c, n);
        for (;;) {
          o = e / c;
          s = roundWithTwoDigits(o / a);
          if (!isTooBig(s)) break;
          c++;
        }
      }
      const {
        fontName: l,
        fontColor: h
      } = this.data.defaultAppearanceData;
      this._defaultAppearance = function createDefaultAppearance({
        fontSize: e,
        fontName: t,
        fontColor: a
      }) {
        return `/${escapePDFName(t)} ${e} Tf ${getPdfColor(a, !0)}`;
      }({
        fontSize: s,
        fontName: l,
        fontColor: h
      });
    }
    return [this._defaultAppearance, s, e / c];
  }
  _renderText(e, t, a, r, i, n, s, o) {
    let c;
    if (1 === i) {
      c = (r - this._getTextWidth(e, t) * a) / 2;
    } else if (2 === i) {
      c = r - this._getTextWidth(e, t) * a - s;
    } else c = s;
    const l = numberToString(c - n.shift);
    n.shift = c;
    return `${l} ${o = numberToString(o)} Td (${escapeString(e)}) Tj`;
  }
  _getSaveFieldResources(e) {
    const {
        localResources: t,
        appearanceResources: a,
        acroFormResources: r
      } = this._fieldResources,
      i = this.data.defaultAppearanceData?.fontName;
    if (!i) return t || Dict.empty;
    for (const e of [t, a]) if (e instanceof Dict) {
      const t = e.get("Font");
      if (t instanceof Dict && t.has(i)) return e;
    }
    if (r instanceof Dict) {
      const a = r.get("Font");
      if (a instanceof Dict && a.has(i)) {
        const r = new Dict(e);
        r.set(i, a.getRaw(i));
        const n = new Dict(e);
        n.set("Font", r);
        return Dict.merge({
          xref: e,
          dictArray: [n, t],
          mergeSubDicts: !0
        });
      }
    }
    return t || Dict.empty;
  }
  getFieldObject() {
    return null;
  }
}