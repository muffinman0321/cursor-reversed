class TextWidgetAnnotation extends WidgetAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t
    } = e;
    if (t.has("PMD")) {
      this.flags |= D;
      this.data.hidden = !0;
      warn("Barcodes are not supported");
    }
    this.data.hasOwnCanvas = this.data.readOnly && !this.data.noHTML;
    this._hasText = !0;
    "string" != typeof this.data.fieldValue && (this.data.fieldValue = "");
    let a = getInheritableProperty({
      dict: t,
      key: "Q"
    });
    (!Number.isInteger(a) || a < 0 || a > 2) && (a = null);
    this.data.textAlignment = a;
    let r = getInheritableProperty({
      dict: t,
      key: "MaxLen"
    });
    (!Number.isInteger(r) || r < 0) && (r = 0);
    this.data.maxLen = r;
    this.data.multiLine = this.hasFieldFlag(X);
    this.data.comb = this.hasFieldFlag(K) && !this.data.multiLine && !this.data.password && !this.hasFieldFlag($) && 0 !== this.data.maxLen;
    this.data.doNotScroll = this.hasFieldFlag(V);
    const {
      data: {
        actions: i
      }
    } = this;
    if (!i) return;
    const n = /^AF(Date|Time)_(?:Keystroke|Format)(?:Ex)?\(['"]?([^'"]+)['"]?\);$/;
    let s = !1;
    (1 === i.Format?.length && 1 === i.Keystroke?.length && n.test(i.Format[0]) && n.test(i.Keystroke[0]) || 0 === i.Format?.length && 1 === i.Keystroke?.length && n.test(i.Keystroke[0]) || 0 === i.Keystroke?.length && 1 === i.Format?.length && n.test(i.Format[0])) && (s = !0);
    const o = [];
    i.Format && o.push(...i.Format);
    i.Keystroke && o.push(...i.Keystroke);
    if (s) {
      delete i.Keystroke;
      i.Format = o;
    }
    for (const e of o) {
      const t = e.match(n);
      if (!t) continue;
      const a = "Date" === t[1];
      let r = t[2];
      const i = parseInt(r, 10);
      isNaN(i) || Math.floor(Math.log10(i)) + 1 !== t[2].length || (r = (a ? wn : xn)[i] ?? r);
      this.data.datetimeFormat = r;
      if (!s) break;
      if (a) {
        if (/HH|MM|ss|h/.test(r)) {
          this.data.datetimeType = "datetime-local";
          this.data.timeStep = /ss/.test(r) ? 1 : 60;
        } else this.data.datetimeType = "date";
        break;
      }
      this.data.datetimeType = "time";
      this.data.timeStep = /ss/.test(r) ? 1 : 60;
      break;
    }
  }
  get hasTextContent() {
    return !!this.appearance && !this._needAppearances;
  }
  _getCombAppearance(e, t, a, r, i, n, s, o, c, l, h) {
    const u = i / this.data.maxLen,
      d = this.getBorderAndBackgroundAppearances(h),
      f = [],
      g = t.getCharPositions(a);
    for (const [e, t] of g) f.push(`(${escapeString(a.substring(e, t))}) Tj`);
    const p = f.join(` ${numberToString(u)} 0 Td `);
    return `/Tx BMC q ${d}BT ` + e + ` 1 0 0 1 ${numberToString(s)} ${numberToString(o + c)} Tm ${p} ET Q EMC`;
  }
  _getMultilineAppearance(e, t, a, r, i, n, s, o, c, l, h, u) {
    const d = [],
      f = i - 2 * o,
      g = {
        shift: 0
      };
    for (let e = 0, n = t.length; e < n; e++) {
      const n = t[e],
        u = this._splitLine(n, a, r, f);
      for (let t = 0, n = u.length; t < n; t++) {
        const n = u[t],
          f = 0 === e && 0 === t ? -c - (h - l) : -h;
        d.push(this._renderText(n, a, r, i, s, g, o, f));
      }
    }
    const p = this.getBorderAndBackgroundAppearances(u),
      m = d.join("\n");
    return `/Tx BMC q ${p}BT ` + e + ` 1 0 0 1 0 ${numberToString(n)} Tm ${m} ET Q EMC`;
  }
  _splitLine(e, t, a, r, i = {}) {
    e = i.line || e;
    const n = i.glyphs || t.charsToGlyphs(e);
    if (n.length <= 1) return [e];
    const s = i.positions || t.getCharPositions(e),
      o = a / 1e3,
      c = [];
    let l = -1,
      h = -1,
      u = -1,
      d = 0,
      f = 0;
    for (let t = 0, a = n.length; t < a; t++) {
      const [a, i] = s[t],
        g = n[t],
        p = g.width * o;
      if (" " === g.unicode) {
        if (f + p > r) {
          c.push(e.substring(d, a));
          d = a;
          f = p;
          l = -1;
          u = -1;
        } else {
          f += p;
          l = a;
          h = i;
          u = t;
        }
      } else if (f + p > r) {
        if (-1 !== l) {
          c.push(e.substring(d, h));
          d = h;
          t = u + 1;
          l = -1;
          f = 0;
        } else {
          c.push(e.substring(d, a));
          d = a;
          f = p;
        }
      } else f += p;
    }
    d < e.length && c.push(e.substring(d, e.length));
    return c;
  }
  async extractTextContent(e, t, a) {
    await super.extractTextContent(e, t, a);
    const r = this.data.textContent;
    if (!r) return;
    const i = r.join("\n");
    if (i === this.data.fieldValue) return;
    const n = i.replaceAll(/([.*+?^${}()|[\]\\])|(\s+)/g, (e, t) => t ? `\\${t}` : "\\s+");
    new RegExp(`^\\s*${n}\\s*$`).test(this.data.fieldValue) && (this.data.textContent = this.data.fieldValue.split("\n"));
  }
  getFieldObject() {
    return {
      id: this.data.id,
      value: this.data.fieldValue,
      defaultValue: this.data.defaultFieldValue || "",
      multiline: this.data.multiLine,
      password: this.data.password,
      charLimit: this.data.maxLen,
      comb: this.data.comb,
      editable: !this.data.readOnly,
      hidden: this.data.hidden,
      name: this.data.fieldName,
      rect: this.data.rect,
      actions: this.data.actions,
      page: this.data.pageIndex,
      strokeColor: this.data.borderColor,
      fillColor: this.data.backgroundColor,
      rotation: this.rotation,
      datetimeFormat: this.data.datetimeFormat,
      hasDatetimeHTML: !!this.data.datetimeType,
      type: "text"
    };
  }
}
class ButtonWidgetAnnotation extends WidgetAnnotation {
  constructor(e) {
    super(e);
    this.checkedAppearance = null;
    this.uncheckedAppearance = null;
    const t = this.hasFieldFlag(H),
      a = this.hasFieldFlag(W);
    this.data.checkBox = !t && !a;
    this.data.radioButton = t && !a;
    this.data.pushButton = a;
    this.data.isTooltipOnly = !1;
    if (this.data.checkBox) this._processCheckBox(e);else if (this.data.radioButton) this._processRadioButton(e);else if (this.data.pushButton) {
      this.data.hasOwnCanvas = !0;
      this.data.noHTML = !1;
      this._processPushButton(e);
    } else warn("Invalid field flags for button widget annotation");
  }
  async getOperatorList(e, t, a, r) {
    if (this.data.pushButton) return super.getOperatorList(e, t, a, !1, r);
    let i = null,
      n = null;
    if (r) {
      const e = r.get(this.data.id);
      i = e ? e.value : null;
      n = e ? e.rotation : null;
    }
    if (null === i && this.appearance) return super.getOperatorList(e, t, a, r);
    null == i && (i = this.data.checkBox ? this.data.fieldValue === this.data.exportValue : this.data.fieldValue === this.data.buttonValue);
    const s = i ? this.checkedAppearance : this.uncheckedAppearance;
    if (s) {
      const i = this.appearance,
        o = lookupMatrix(s.dict.getArray("Matrix"), la);
      n && s.dict.set("Matrix", this.getRotationMatrix(r));
      this.appearance = s;
      const c = super.getOperatorList(e, t, a, r);
      this.appearance = i;
      s.dict.set("Matrix", o);
      return c;
    }
    return {
      opList: new OperatorList(),
      separateForm: !1,
      separateCanvas: !1
    };
  }
  async save(e, t, a, r) {
    this.data.checkBox ? this._saveCheckbox(e, t, a, r) : this.data.radioButton && this._saveRadioButton(e, t, a, r);
  }
  async _saveCheckbox(e, t, a, r) {
    if (!a) return;
    const i = a.get(this.data.id),
      n = this._buildFlags(i?.noView, i?.noPrint);
    let s = i?.rotation,
      o = i?.value;
    if (void 0 === s && void 0 === n) {
      if (void 0 === o) return;
      if (this.data.fieldValue === this.data.exportValue === o) return;
    }
    let c = e.xref.fetchIfRef(this.ref);
    if (!(c instanceof Dict)) return;
    c = c.clone();
    void 0 === s && (s = this.rotation);
    void 0 === o && (o = this.data.fieldValue === this.data.exportValue);
    const l = {
        path: this.data.fieldName,
        value: o ? this.data.exportValue : ""
      },
      h = Name.get(o ? this.data.exportValue : "Off");
    this.setValue(c, h, e.xref, r);
    c.set("AS", h);
    c.set("M", `D:${getModificationDate()}`);
    void 0 !== n && c.set("F", n);
    const u = this._getMKDict(s);
    u && c.set("MK", u);
    r.put(this.ref, {
      data: c,
      xfa: l,
      needAppearances: !1
    });
  }
  async _saveRadioButton(e, t, a, r) {
    if (!a) return;
    const i = a.get(this.data.id),
      n = this._buildFlags(i?.noView, i?.noPrint);
    let s = i?.rotation,
      o = i?.value;
    if (void 0 === s && void 0 === n) {
      if (void 0 === o) return;
      if (this.data.fieldValue === this.data.buttonValue === o) return;
    }
    let c = e.xref.fetchIfRef(this.ref);
    if (!(c instanceof Dict)) return;
    c = c.clone();
    void 0 === o && (o = this.data.fieldValue === this.data.buttonValue);
    void 0 === s && (s = this.rotation);
    const l = {
        path: this.data.fieldName,
        value: o ? this.data.buttonValue : ""
      },
      h = Name.get(o ? this.data.buttonValue : "Off");
    o && this.setValue(c, h, e.xref, r);
    c.set("AS", h);
    c.set("M", `D:${getModificationDate()}`);
    void 0 !== n && c.set("F", n);
    const u = this._getMKDict(s);
    u && c.set("MK", u);
    r.put(this.ref, {
      data: c,
      xfa: l,
      needAppearances: !1
    });
  }
  _getDefaultCheckedAppearance(e, t) {
    const {
        width: a,
        height: r
      } = this,
      i = [0, 0, a, r],
      n = .8 * Math.min(a, r);
    let s, o;
    if ("check" === t) {
      s = {
        width: .755 * n,
        height: .705 * n
      };
      o = "3";
    } else if ("disc" === t) {
      s = {
        width: .791 * n,
        height: .705 * n
      };
      o = "l";
    } else unreachable(`_getDefaultCheckedAppearance - unsupported type: ${t}`);
    const c = `q BT /PdfJsZaDb ${n} Tf 0 g ${numberToString((a - s.width) / 2)} ${numberToString((r - s.height) / 2)} Td (${o}) Tj ET Q`,
      l = new Dict(e.xref);
    l.set("FormType", 1);
    l.setIfName("Subtype", "Form");
    l.setIfName("Type", "XObject");
    l.set("BBox", i);
    l.set("Matrix", [1, 0, 0, 1, 0, 0]);
    l.set("Length", c.length);
    const h = new Dict(e.xref),
      u = new Dict(e.xref);
    u.set("PdfJsZaDb", this.fallbackFontDict);
    h.set("Font", u);
    l.set("Resources", h);
    this.checkedAppearance = new StringStream(c);
    this.checkedAppearance.dict = l;
    this._streams.push(this.checkedAppearance);
  }
  _processCheckBox(e) {
    const t = e.dict.get("AP");
    if (!(t instanceof Dict)) return;
    const a = t.get("N");
    if (!(a instanceof Dict)) return;
    const r = this._decodeFormValue(e.dict.get("AS"));
    "string" == typeof r && (this.data.fieldValue = r);
    const i = null !== this.data.fieldValue && "Off" !== this.data.fieldValue ? this.data.fieldValue : "Yes",
      n = this._decodeFormValue(a.getKeys());
    if (0 === n.length) n.push("Off", i);else if (1 === n.length) "Off" === n[0] ? n.push(i) : n.unshift("Off");else if (n.includes(i)) {
      n.length = 0;
      n.push("Off", i);
    } else {
      const e = n.find(e => "Off" !== e);
      n.length = 0;
      n.push("Off", e);
    }
    n.includes(this.data.fieldValue) || (this.data.fieldValue = "Off");
    this.data.exportValue = n[1];
    const s = a.get(this.data.exportValue);
    this.checkedAppearance = s instanceof BaseStream ? s : null;
    const o = a.get("Off");
    this.uncheckedAppearance = o instanceof BaseStream ? o : null;
    this.checkedAppearance ? this._streams.push(this.checkedAppearance) : this._getDefaultCheckedAppearance(e, "check");
    this.uncheckedAppearance && this._streams.push(this.uncheckedAppearance);
    this._fallbackFontDict = this.fallbackFontDict;
    null === this.data.defaultFieldValue && (this.data.defaultFieldValue = "Off");
  }
  _processRadioButton(e) {
    this.data.buttonValue = null;
    const t = e.dict.get("Parent");
    if (t instanceof Dict) {
      this.parent = e.dict.getRaw("Parent");
      const a = t.get("V");
      a instanceof Name && (this.data.fieldValue = this._decodeFormValue(a));
    }
    const a = e.dict.get("AP");
    if (!(a instanceof Dict)) return;
    const r = a.get("N");
    if (!(r instanceof Dict)) return;
    for (const e of r.getKeys()) if ("Off" !== e) {
      this.data.buttonValue = this._decodeFormValue(e);
      break;
    }
    const i = r.get(this.data.buttonValue);
    this.checkedAppearance = i instanceof BaseStream ? i : null;
    const n = r.get("Off");
    this.uncheckedAppearance = n instanceof BaseStream ? n : null;
    this.checkedAppearance ? this._streams.push(this.checkedAppearance) : this._getDefaultCheckedAppearance(e, "disc");
    this.uncheckedAppearance && this._streams.push(this.uncheckedAppearance);
    this._fallbackFontDict = this.fallbackFontDict;
    null === this.data.defaultFieldValue && (this.data.defaultFieldValue = "Off");
  }
  _processPushButton(e) {
    const {
      dict: t,
      annotationGlobals: a
    } = e;
    if (t.has("A") || t.has("AA") || this.data.alternativeText) {
      this.data.isTooltipOnly = !t.has("A") && !t.has("AA");
      Catalog.parseDestDictionary({
        destDict: t,
        resultObj: this.data,
        docBaseUrl: a.baseUrl,
        docAttachments: a.attachments
      });
    } else warn("Push buttons without action dictionaries are not supported");
  }
  getFieldObject() {
    let e,
      t = "button";
    if (this.data.checkBox) {
      t = "checkbox";
      e = this.data.exportValue;
    } else if (this.data.radioButton) {
      t = "radiobutton";
      e = this.data.buttonValue;
    }
    return {
      id: this.data.id,
      value: this.data.fieldValue || "Off",
      defaultValue: this.data.defaultFieldValue,
      exportValues: e,
      editable: !this.data.readOnly,
      name: this.data.fieldName,
      rect: this.data.rect,
      hidden: this.data.hidden,
      actions: this.data.actions,
      page: this.data.pageIndex,
      strokeColor: this.data.borderColor,
      fillColor: this.data.backgroundColor,
      rotation: this.rotation,
      type: t
    };
  }
  get fallbackFontDict() {
    const e = new Dict();
    e.setIfName("BaseFont", "ZapfDingbats");
    e.setIfName("Type", "FallbackType");
    e.setIfName("Subtype", "FallbackType");
    e.setIfName("Encoding", "ZapfDingbatsEncoding");
    return shadow(this, "fallbackFontDict", e);
  }
}
class ChoiceWidgetAnnotation extends WidgetAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.indices = t.getArray("I");
    this.hasIndices = Array.isArray(this.indices) && this.indices.length > 0;
    this.data.options = [];
    const r = getInheritableProperty({
      dict: t,
      key: "Opt"
    });
    if (Array.isArray(r)) for (let e = 0, t = r.length; e < t; e++) {
      const t = a.fetchIfRef(r[e]),
        i = Array.isArray(t);
      this.data.options[e] = {
        exportValue: this._decodeFormValue(i ? a.fetchIfRef(t[0]) : t),
        displayValue: this._decodeFormValue(i ? a.fetchIfRef(t[1]) : t)
      };
    }
    if (this.hasIndices) {
      this.data.fieldValue = [];
      const e = this.data.options.length;
      for (const t of this.indices) Number.isInteger(t) && t >= 0 && t < e && this.data.fieldValue.push(this.data.options[t].exportValue);
    } else "string" == typeof this.data.fieldValue ? this.data.fieldValue = [this.data.fieldValue] : this.data.fieldValue ||= [];
    0 === this.data.options.length && this.data.fieldValue.length > 0 && (this.data.options = this.data.fieldValue.map(e => ({
      exportValue: e,
      displayValue: e
    })));
    this.data.combo = this.hasFieldFlag(z);
    this.data.multiSelect = this.hasFieldFlag(G);
    this._hasText = !0;
  }
  getFieldObject() {
    const e = this.data.combo ? "combobox" : "listbox",
      t = this.data.fieldValue.length > 0 ? this.data.fieldValue[0] : null;
    return {
      id: this.data.id,
      value: t,
      defaultValue: this.data.defaultFieldValue,
      editable: !this.data.readOnly,
      name: this.data.fieldName,
      rect: this.data.rect,
      numItems: this.data.fieldValue.length,
      multipleSelection: this.data.multiSelect,
      hidden: this.data.hidden,
      actions: this.data.actions,
      items: this.data.options,
      page: this.data.pageIndex,
      strokeColor: this.data.borderColor,
      fillColor: this.data.backgroundColor,
      rotation: this.rotation,
      type: e
    };
  }
  amendSavedDict(e, t) {
    if (!this.hasIndices) return;
    let a = e?.get(this.data.id)?.value;
    Array.isArray(a) || (a = [a]);
    const r = [],
      {
        options: i
      } = this.data;
    for (let e = 0, t = 0, n = i.length; e < n; e++) if (i[e].exportValue === a[t]) {
      r.push(e);
      t += 1;
    }
    t.set("I", r);
  }
  async _getAppearance(e, t, r, i) {
    if (this.data.combo) return super._getAppearance(e, t, r, i);
    let n, s;
    const o = i?.get(this.data.id);
    if (o) {
      s = o.rotation;
      n = o.value;
    }
    if (void 0 === s && void 0 === n && !this._needAppearances) return null;
    void 0 === n ? n = this.data.fieldValue : Array.isArray(n) || (n = [n]);
    let {
      width: c,
      height: l
    } = this;
    90 !== s && 270 !== s || ([c, l] = [l, c]);
    const h = this.data.options.length,
      u = [];
    for (let e = 0; e < h; e++) {
      const {
        exportValue: t
      } = this.data.options[e];
      n.includes(t) && u.push(e);
    }
    this._defaultAppearance || (this.data.defaultAppearanceData = parseDefaultAppearance(this._defaultAppearance = "/Helvetica 0 Tf 0 g"));
    const d = await WidgetAnnotation._getFontData(e, t, this.data.defaultAppearanceData, this._fieldResources.mergedResources);
    let f,
      {
        fontSize: g
      } = this.data.defaultAppearanceData;
    if (g) f = this._defaultAppearance;else {
      const e = (l - 1) / h;
      let t,
        a = -1;
      for (const {
        displayValue: e
      } of this.data.options) {
        const r = this._getTextWidth(e, d);
        if (r > a) {
          a = r;
          t = e;
        }
      }
      [f, g] = this._computeFontSize(e, c - 4, t, d, -1);
    }
    const p = g * a,
      m = (p - g) / 2,
      b = Math.floor(l / p);
    let y = 0;
    if (u.length > 0) {
      const e = Math.min(...u),
        t = Math.max(...u);
      y = Math.max(0, t - b + 1);
      y > e && (y = e);
    }
    const w = Math.min(y + b + 1, h),
      x = ["/Tx BMC q", `1 1 ${c} ${l} re W n`];
    if (u.length) {
      x.push("0.600006 0.756866 0.854904 rg");
      for (const e of u) y <= e && e < w && x.push(`1 ${l - (e - y + 1) * p} ${c} ${p} re f`);
    }
    x.push("BT", f, `1 0 0 1 0 ${l} Tm`);
    const S = {
      shift: 0
    };
    for (let e = y; e < w; e++) {
      const {
          displayValue: t
        } = this.data.options[e],
        a = e === y ? m : 0;
      x.push(this._renderText(t, d, g, c, 0, S, 2, -p + a));
    }
    x.push("ET Q EMC");
    return x.join("\n");
  }
}
class SignatureWidgetAnnotation extends WidgetAnnotation {
  constructor(e) {
    super(e);
    this.data.fieldValue = null;
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.noHTML = !this.data.hasOwnCanvas;
  }
  getFieldObject() {
    return {
      id: this.data.id,
      value: null,
      page: this.data.pageIndex,
      type: "signature"
    };
  }
}
class TextAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    this.data.noRotate = !0;
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.noHTML = !1;
    const {
      dict: t
    } = e;
    this.data.annotationType = F.TEXT;
    if (this.data.hasAppearance) this.data.name = "NoIcon";else {
      this.data.rect[1] = this.data.rect[3] - 22;
      this.data.rect[2] = this.data.rect[0] + 22;
      this.data.name = t.has("Name") ? t.get("Name").name : "Note";
    }
    if (t.has("State")) {
      this.data.state = t.get("State") || null;
      this.data.stateModel = t.get("StateModel") || null;
    } else {
      this.data.state = null;
      this.data.stateModel = null;
    }
  }
}
class LinkAnnotation extends Annotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      annotationGlobals: a
    } = e;
    this.data.annotationType = F.LINK;
    this.data.noHTML = !1;
    const r = getQuadPoints(t, this.rectangle);
    r && (this.data.quadPoints = r);
    this.data.borderColor ||= this.data.color;
    Catalog.parseDestDictionary({
      destDict: t,
      resultObj: this.data,
      docBaseUrl: a.baseUrl,
      docAttachments: a.attachments
    });
  }
  get overlaysTextContent() {
    return !0;
  }
}
class PopupAnnotation extends Annotation {
  constructor(e) {
    super(e);
    const {
      dict: t
    } = e;
    this.data.annotationType = F.POPUP;
    this.data.noHTML = !1;
    0 !== this.width && 0 !== this.height || (this.data.rect = null);
    let a = t.get("Parent");
    if (!a) {
      warn("Popup annotation has a missing or invalid parent annotation.");
      return;
    }
    this.data.parentRect = lookupNormalRect(a.getArray("Rect"), null);
    this.data.creationDate = a.get("CreationDate") || "";
    isName(a.get("RT"), T) && (a = a.get("IRT"));
    if (a.has("M")) {
      this.setModificationDate(a.get("M"));
      this.data.modificationDate = this.modificationDate;
    } else this.data.modificationDate = null;
    if (a.has("C")) {
      this.setColor(a.getArray("C"));
      this.data.color = this.color;
    } else this.data.color = null;
    if (!this.viewable) {
      const e = a.get("F");
      this._isViewable(e) && this.setFlags(e);
    }
    this.setTitle(a.get("T"));
    this.data.titleObj = this._title;
    this.setContents(a.get("Contents"));
    this.data.contentsObj = this._contents;
    a.has("RC") && (this.data.richText = XFAFactory.getRichTextAsHtml(a.get("RC")));
    this.data.open = !!t.get("Open");
  }
  static createNewDict(e, t, a) {
    const {
        oldAnnotation: r,
        rect: i,
        parent: n
      } = e,
      s = r || new Dict(t);
    s.setIfNotExists("Type", Name.get("Annot"));
    s.setIfNotExists("Subtype", Name.get("Popup"));
    s.setIfNotExists("Open", !1);
    s.setIfArray("Rect", i);
    s.set("Parent", n);
    return s;
  }
  static async createNewAppearanceStream(e, t, a) {
    return null;
  }
}
class FreeTextAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.isEditable = !this.data.noHTML;
    this.data.noHTML = !1;
    const {
      annotationGlobals: t,
      evaluatorOptions: a,
      xref: r
    } = e;
    this.data.annotationType = F.FREETEXT;
    this.setDefaultAppearance(e);
    this._hasAppearance = !!this.appearance;
    if (this._hasAppearance) {
      const {
        fontColor: e,
        fontSize: i
      } = function parseAppearanceStream(e, t, a, r) {
        return new AppearanceStreamEvaluator(e, t, a, r).parse();
      }(this.appearance, a, r, t.globalColorSpaceCache);
      this.data.defaultAppearanceData.fontColor = e;
      this.data.defaultAppearanceData.fontSize = i || 10;
    } else {
      this.data.defaultAppearanceData.fontSize ||= 10;
      const {
        fontColor: t,
        fontSize: a
      } = this.data.defaultAppearanceData;
      if (this._contents.str) {
        this.data.textContent = this._contents.str.split(/\r\n?|\n/).map(e => e.trimEnd());
        const {
          coords: e,
          bbox: t,
          matrix: r
        } = FakeUnicodeFont.getFirstPositionInfo(this.rectangle, this.rotation, a);
        this.data.textPosition = this._transformPoint(e, t, r);
      }
      if (this._isOffscreenCanvasSupported) {
        const i = e.dict.get("CA"),
          n = new FakeUnicodeFont(r, "sans-serif");
        this.appearance = n.createAppearance(this._contents.str, this.rectangle, this.rotation, a, t, i);
        this._streams.push(this.appearance);
      } else warn("FreeTextAnnotation: OffscreenCanvas is not supported, annotation may not render correctly.");
    }
  }
  get hasTextContent() {
    return this._hasAppearance;
  }
  static createNewDict(e, t, {
    apRef: a,
    ap: r
  }) {
    const {
        color: i,
        date: n,
        fontSize: s,
        oldAnnotation: o,
        rect: c,
        rotation: l,
        user: h,
        value: u
      } = e,
      d = o || new Dict(t);
    d.setIfNotExists("Type", Name.get("Annot"));
    d.setIfNotExists("Subtype", Name.get("FreeText"));
    d.set(o ? "M" : "CreationDate", `D:${getModificationDate(n)}`);
    o && d.delete("RC");
    d.setIfArray("Rect", c);
    const f = `/Helv ${s} Tf ${getPdfColor(i, !0)}`;
    d.set("DA", f);
    d.setIfDefined("Contents", stringToAsciiOrUTF16BE(u));
    d.setIfNotExists("F", 4);
    d.setIfNotExists("Border", [0, 0, 0]);
    d.setIfNumber("Rotate", l);
    d.setIfDefined("T", stringToAsciiOrUTF16BE(h));
    if (a || r) {
      const e = new Dict(t);
      d.set("AP", e);
      e.set("N", a || r);
    }
    return d;
  }
  static async createNewAppearanceStream(e, t, r) {
    const {
        baseFontRef: i,
        evaluator: n,
        task: s
      } = r,
      {
        color: o,
        fontSize: c,
        rect: l,
        rotation: h,
        value: u
      } = e;
    if (!o) return null;
    const d = new Dict(t),
      f = new Dict(t);
    if (i) f.set("Helv", i);else {
      const e = new Dict(t);
      e.setIfName("BaseFont", "Helvetica");
      e.setIfName("Type", "Font");
      e.setIfName("Subtype", "Type1");
      e.setIfName("Encoding", "WinAnsiEncoding");
      f.set("Helv", e);
    }
    d.set("Font", f);
    const g = await WidgetAnnotation._getFontData(n, s, {
        fontName: "Helv",
        fontSize: c
      }, d),
      [p, m, b, y] = l;
    let w = b - p,
      x = y - m;
    h % 180 != 0 && ([w, x] = [x, w]);
    const S = u.split("\n"),
      k = c / 1e3;
    let C = -1 / 0;
    const v = [];
    for (let e of S) {
      const t = g.encodeString(e);
      if (t.length > 1) return null;
      e = t.join("");
      v.push(e);
      let a = 0;
      const r = g.charsToGlyphs(e);
      for (const e of r) a += e.width * k;
      C = Math.max(C, a);
    }
    let F = 1;
    C > w && (F = w / C);
    let T = 1;
    const O = a * c,
      M = 1 * c,
      D = O * S.length;
    D > x && (T = x / D);
    const R = c * Math.min(F, T);
    let N, E, L;
    switch (h) {
      case 0:
        L = [1, 0, 0, 1];
        E = [l[0], l[1], w, x];
        N = [l[0], l[3] - M];
        break;
      case 90:
        L = [0, 1, -1, 0];
        E = [l[1], -l[2], w, x];
        N = [l[1], -l[0] - M];
        break;
      case 180:
        L = [-1, 0, 0, -1];
        E = [-l[2], -l[3], w, x];
        N = [-l[2], -l[1] - M];
        break;
      case 270:
        L = [0, -1, 1, 0];
        E = [-l[3], l[0], w, x];
        N = [-l[3], l[2] - M];
    }
    const _ = ["q", `${L.join(" ")} 0 0 cm`, `${E.join(" ")} re W n`, "BT", `${getPdfColor(o, !0)}`, `0 Tc /Helv ${numberToString(R)} Tf`];
    _.push(`${N.join(" ")} Td (${escapeString(v[0])}) Tj`);
    const j = numberToString(O);
    for (let e = 1, t = v.length; e < t; e++) {
      const t = v[e];
      _.push(`0 -${j} Td (${escapeString(t)}) Tj`);
    }
    _.push("ET", "Q");
    const U = _.join("\n"),
      X = new Dict(t);
    X.set("FormType", 1);
    X.setIfName("Subtype", "Form");
    X.setIfName("Type", "XObject");
    X.set("BBox", l);
    X.set("Resources", d);
    X.set("Matrix", [1, 0, 0, 1, -l[0], -l[1]]);
    const q = new StringStream(U);
    q.dict = X;
    return q;
  }
}
class LineAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.LINE;
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.noHTML = !1;
    const r = lookupRect(t.getArray("L"), [0, 0, 0, 0]);
    this.data.lineCoordinates = Util.normalizeRect(r);
    this.setLineEndings(t.getArray("LE"));
    this.data.lineEndings = this.lineEndings;
    if (!this.appearance) {
      const e = getPdfColorArray(this.color, [0, 0, 0]),
        i = t.get("CA"),
        n = getPdfColorArray(getRgbColor(t.getArray("IC"), null)),
        s = n ? i : null,
        o = this.borderStyle.width || 1,
        c = 2 * o,
        l = [this.data.lineCoordinates[0] - c, this.data.lineCoordinates[1] - c, this.data.lineCoordinates[2] + c, this.data.lineCoordinates[3] + c];
      Util.intersect(this.rectangle, l) || (this.rectangle = l);
      this._setDefaultAppearance({
        xref: a,
        extra: `${o} w`,
        strokeColor: e,
        fillColor: n,
        strokeAlpha: i,
        fillAlpha: s,
        pointsCallback: (e, t) => {
          e.push(`${r[0]} ${r[1]} m`, `${r[2]} ${r[3]} l`, "S");
          return [t[0] - o, t[7] - o, t[2] + o, t[3] + o];
        }
      });
    }
  }
}
class SquareAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.SQUARE;
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.noHTML = !1;
    if (!this.appearance) {
      const e = getPdfColorArray(this.color, [0, 0, 0]),
        r = t.get("CA"),
        i = getPdfColorArray(getRgbColor(t.getArray("IC"), null)),
        n = i ? r : null;
      if (0 === this.borderStyle.width && !i) return;
      this._setDefaultAppearance({
        xref: a,
        extra: `${this.borderStyle.width} w`,
        strokeColor: e,
        fillColor: i,
        strokeAlpha: r,
        fillAlpha: n,
        pointsCallback: (e, t) => {
          const a = t[4] + this.borderStyle.width / 2,
            r = t[5] + this.borderStyle.width / 2,
            n = t[6] - t[4] - this.borderStyle.width,
            s = t[3] - t[7] - this.borderStyle.width;
          e.push(`${a} ${r} ${n} ${s} re`);
          i ? e.push("B") : e.push("S");
          return [t[0], t[7], t[2], t[3]];
        }
      });
    }
  }
}
class CircleAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.CIRCLE;
    if (!this.appearance) {
      const e = getPdfColorArray(this.color, [0, 0, 0]),
        r = t.get("CA"),
        i = getPdfColorArray(getRgbColor(t.getArray("IC"), null)),
        n = i ? r : null;
      if (0 === this.borderStyle.width && !i) return;
      const s = 4 / 3 * Math.tan(Math.PI / 8);
      this._setDefaultAppearance({
        xref: a,
        extra: `${this.borderStyle.width} w`,
        strokeColor: e,
        fillColor: i,
        strokeAlpha: r,
        fillAlpha: n,
        pointsCallback: (e, t) => {
          const a = t[0] + this.borderStyle.width / 2,
            r = t[1] - this.borderStyle.width / 2,
            n = t[6] - this.borderStyle.width / 2,
            o = t[7] + this.borderStyle.width / 2,
            c = a + (n - a) / 2,
            l = r + (o - r) / 2,
            h = (n - a) / 2 * s,
            u = (o - r) / 2 * s;
          e.push(`${c} ${o} m`, `${c + h} ${o} ${n} ${l + u} ${n} ${l} c`, `${n} ${l - u} ${c + h} ${r} ${c} ${r} c`, `${c - h} ${r} ${a} ${l - u} ${a} ${l} c`, `${a} ${l + u} ${c - h} ${o} ${c} ${o} c`, "h");
          i ? e.push("B") : e.push("S");
          return [t[0], t[7], t[2], t[3]];
        }
      });
    }
  }
}
class PolylineAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.POLYLINE;
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.noHTML = !1;
    this.data.vertices = null;
    if (!(this instanceof PolygonAnnotation)) {
      this.setLineEndings(t.getArray("LE"));
      this.data.lineEndings = this.lineEndings;
    }
    const r = t.getArray("Vertices");
    if (!isNumberArray(r, null)) return;
    const i = this.data.vertices = Float32Array.from(r);
    if (!this.appearance) {
      const e = getPdfColorArray(this.color, [0, 0, 0]),
        r = t.get("CA");
      let n,
        s = getRgbColor(t.getArray("IC"), null);
      s && (s = getPdfColorArray(s));
      n = s ? this.color ? s.every((t, a) => t === e[a]) ? "f" : "B" : "f" : "S";
      const o = this.borderStyle.width || 1,
        c = 2 * o,
        l = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
      for (let e = 0, t = i.length; e < t; e += 2) Util.rectBoundingBox(i[e] - c, i[e + 1] - c, i[e] + c, i[e + 1] + c, l);
      Util.intersect(this.rectangle, l) || (this.rectangle = l);
      this._setDefaultAppearance({
        xref: a,
        extra: `${o} w`,
        strokeColor: e,
        strokeAlpha: r,
        fillColor: s,
        fillAlpha: s ? r : null,
        pointsCallback: (e, t) => {
          for (let t = 0, a = i.length; t < a; t += 2) e.push(`${i[t]} ${i[t + 1]} ${0 === t ? "m" : "l"}`);
          e.push(n);
          return [t[0], t[7], t[2], t[3]];
        }
      });
    }
  }
}
class PolygonAnnotation extends PolylineAnnotation {
  constructor(e) {
    super(e);
    this.data.annotationType = F.POLYGON;
  }
}
class CaretAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    this.data.annotationType = F.CARET;
  }
}