class Desc extends XFAObject {
  constructor(e) {
    super(Mo, "desc", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.boolean = new XFAObjectArray();
    this.date = new XFAObjectArray();
    this.dateTime = new XFAObjectArray();
    this.decimal = new XFAObjectArray();
    this.exData = new XFAObjectArray();
    this.float = new XFAObjectArray();
    this.image = new XFAObjectArray();
    this.integer = new XFAObjectArray();
    this.text = new XFAObjectArray();
    this.time = new XFAObjectArray();
  }
}
class DigestMethod extends OptionObject {
  constructor(e) {
    super(Mo, "digestMethod", ["", "SHA1", "SHA256", "SHA512", "RIPEMD160"]);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class DigestMethods extends XFAObject {
  constructor(e) {
    super(Mo, "digestMethods", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.digestMethod = new XFAObjectArray();
  }
}
class Draw extends XFAObject {
  constructor(e) {
    super(Mo, "draw", !0);
    this.anchorType = getStringOption(e.anchorType, ["topLeft", "bottomCenter", "bottomLeft", "bottomRight", "middleCenter", "middleLeft", "middleRight", "topCenter", "topRight"]);
    this.colSpan = getInteger({
      data: e.colSpan,
      defaultValue: 1,
      validate: e => e >= 1 || -1 === e
    });
    this.h = e.h ? getMeasurement(e.h) : "";
    this.hAlign = getStringOption(e.hAlign, ["left", "center", "justify", "justifyAll", "radix", "right"]);
    this.id = e.id || "";
    this.locale = e.locale || "";
    this.maxH = getMeasurement(e.maxH, "0pt");
    this.maxW = getMeasurement(e.maxW, "0pt");
    this.minH = getMeasurement(e.minH, "0pt");
    this.minW = getMeasurement(e.minW, "0pt");
    this.name = e.name || "";
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.relevant = getRelevant(e.relevant);
    this.rotate = getInteger({
      data: e.rotate,
      defaultValue: 0,
      validate: e => e % 90 == 0
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.w = e.w ? getMeasurement(e.w) : "";
    this.x = getMeasurement(e.x, "0pt");
    this.y = getMeasurement(e.y, "0pt");
    this.assist = null;
    this.border = null;
    this.caption = null;
    this.desc = null;
    this.extras = null;
    this.font = null;
    this.keep = null;
    this.margin = null;
    this.para = null;
    this.traversal = null;
    this.ui = null;
    this.value = null;
    this.setProperty = new XFAObjectArray();
  }
  [Xs](e) {
    _setValue(this, e);
  }
  [zs](e) {
    setTabIndex(this);
    if ("hidden" === this.presence || "inactive" === this.presence) return HTMLResult.EMPTY;
    fixDimensions(this);
    this[Rs]();
    const t = this.w,
      a = this.h,
      {
        w: r,
        h: i,
        isBroken: n
      } = layoutNode(this, e);
    if (r && "" === this.w) {
      if (n && this[os]()[Ss]()) {
        this[Bs]();
        return HTMLResult.FAILURE;
      }
      this.w = r;
    }
    i && "" === this.h && (this.h = i);
    setFirstUnsplittable(this);
    if (!checkDimensions(this, e)) {
      this.w = t;
      this.h = a;
      this[Bs]();
      return HTMLResult.FAILURE;
    }
    unsetFirstUnsplittable(this);
    const s = toStyle(this, "font", "hAlign", "dimensions", "position", "presence", "rotate", "anchorType", "border", "margin");
    setMinMaxDimensions(this, s);
    if (s.margin) {
      s.padding = s.margin;
      delete s.margin;
    }
    const o = ["xfaDraw"];
    this.font && o.push("xfaFont");
    isPrintOnly(this) && o.push("xfaPrintOnly");
    const c = {
      style: s,
      id: this[Vs],
      class: o
    };
    this.name && (c.xfaName = this.name);
    const l = {
      name: "div",
      attributes: c,
      children: []
    };
    applyAssist(this, c);
    const h = computeBbox(this, l, e),
      u = this.value ? this.value[zs](e).html : null;
    if (null === u) {
      this.w = t;
      this.h = a;
      this[Bs]();
      return HTMLResult.success(createWrapper(this, l), h);
    }
    l.children.push(u);
    setPara(this, s, u);
    this.w = t;
    this.h = a;
    this[Bs]();
    return HTMLResult.success(createWrapper(this, l), h);
  }
}
class Edge extends XFAObject {
  constructor(e) {
    super(Mo, "edge", !0);
    this.cap = getStringOption(e.cap, ["square", "butt", "round"]);
    this.id = e.id || "";
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.stroke = getStringOption(e.stroke, ["solid", "dashDot", "dashDotDot", "dashed", "dotted", "embossed", "etched", "lowered", "raised"]);
    this.thickness = getMeasurement(e.thickness, "0.5pt");
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.color = null;
    this.extras = null;
  }
  [Gs]() {
    const e = toStyle(this, "visibility");
    Object.assign(e, {
      linecap: this.cap,
      width: measureToString(this.thickness),
      color: this.color ? this.color[Gs]() : "#000000",
      style: ""
    });
    if ("visible" !== this.presence) e.style = "none";else switch (this.stroke) {
      case "solid":
        e.style = "solid";
        break;
      case "dashDot":
      case "dashDotDot":
      case "dashed":
        e.style = "dashed";
        break;
      case "dotted":
        e.style = "dotted";
        break;
      case "embossed":
        e.style = "ridge";
        break;
      case "etched":
        e.style = "groove";
        break;
      case "lowered":
        e.style = "inset";
        break;
      case "raised":
        e.style = "outset";
    }
    return e;
  }
}
class Encoding extends OptionObject {
  constructor(e) {
    super(Mo, "encoding", ["adbe.x509.rsa_sha1", "adbe.pkcs7.detached", "adbe.pkcs7.sha1"]);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Encodings extends XFAObject {
  constructor(e) {
    super(Mo, "encodings", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.encoding = new XFAObjectArray();
  }
}
class Encrypt extends XFAObject {
  constructor(e) {
    super(Mo, "encrypt", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.certificate = null;
  }
}
class EncryptData extends XFAObject {
  constructor(e) {
    super(Mo, "encryptData", !0);
    this.id = e.id || "";
    this.operation = getStringOption(e.operation, ["encrypt", "decrypt"]);
    this.target = e.target || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.filter = null;
    this.manifest = null;
  }
}
class Encryption extends XFAObject {
  constructor(e) {
    super(Mo, "encryption", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.certificate = new XFAObjectArray();
  }
}
class EncryptionMethod extends OptionObject {
  constructor(e) {
    super(Mo, "encryptionMethod", ["", "AES256-CBC", "TRIPLEDES-CBC", "AES128-CBC", "AES192-CBC"]);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class EncryptionMethods extends XFAObject {
  constructor(e) {
    super(Mo, "encryptionMethods", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.encryptionMethod = new XFAObjectArray();
  }
}
class Event extends XFAObject {
  constructor(e) {
    super(Mo, "event", !0);
    this.activity = getStringOption(e.activity, ["click", "change", "docClose", "docReady", "enter", "exit", "full", "indexChange", "initialize", "mouseDown", "mouseEnter", "mouseExit", "mouseUp", "postExecute", "postOpen", "postPrint", "postSave", "postSign", "postSubmit", "preExecute", "preOpen", "prePrint", "preSave", "preSign", "preSubmit", "ready", "validationState"]);
    this.id = e.id || "";
    this.listen = getStringOption(e.listen, ["refOnly", "refAndDescendents"]);
    this.name = e.name || "";
    this.ref = e.ref || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.encryptData = null;
    this.execute = null;
    this.script = null;
    this.signData = null;
    this.submit = null;
  }
}
class ExData extends ContentObject {
  constructor(e) {
    super(Mo, "exData");
    this.contentType = e.contentType || "";
    this.href = e.href || "";
    this.id = e.id || "";
    this.maxLength = getInteger({
      data: e.maxLength,
      defaultValue: -1,
      validate: e => e >= -1
    });
    this.name = e.name || "";
    this.rid = e.rid || "";
    this.transferEncoding = getStringOption(e.transferEncoding, ["none", "base64", "package"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [ps]() {
    return "text/html" === this.contentType;
  }
  [Ts](e) {
    if ("text/html" === this.contentType && e[vs] === Js.xhtml.id) {
      this[Hn] = e;
      return !0;
    }
    if ("text/xml" === this.contentType) {
      this[Hn] = e;
      return !0;
    }
    return !1;
  }
  [zs](e) {
    return "text/html" === this.contentType && this[Hn] ? this[Hn][zs](e) : HTMLResult.EMPTY;
  }
}
class ExObject extends XFAObject {
  constructor(e) {
    super(Mo, "exObject", !0);
    this.archive = e.archive || "";
    this.classId = e.classId || "";
    this.codeBase = e.codeBase || "";
    this.codeType = e.codeType || "";
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.boolean = new XFAObjectArray();
    this.date = new XFAObjectArray();
    this.dateTime = new XFAObjectArray();
    this.decimal = new XFAObjectArray();
    this.exData = new XFAObjectArray();
    this.exObject = new XFAObjectArray();
    this.float = new XFAObjectArray();
    this.image = new XFAObjectArray();
    this.integer = new XFAObjectArray();
    this.text = new XFAObjectArray();
    this.time = new XFAObjectArray();
  }
}
class ExclGroup extends XFAObject {
  constructor(e) {
    super(Mo, "exclGroup", !0);
    this.access = getStringOption(e.access, ["open", "nonInteractive", "protected", "readOnly"]);
    this.accessKey = e.accessKey || "";
    this.anchorType = getStringOption(e.anchorType, ["topLeft", "bottomCenter", "bottomLeft", "bottomRight", "middleCenter", "middleLeft", "middleRight", "topCenter", "topRight"]);
    this.colSpan = getInteger({
      data: e.colSpan,
      defaultValue: 1,
      validate: e => e >= 1 || -1 === e
    });
    this.h = e.h ? getMeasurement(e.h) : "";
    this.hAlign = getStringOption(e.hAlign, ["left", "center", "justify", "justifyAll", "radix", "right"]);
    this.id = e.id || "";
    this.layout = getStringOption(e.layout, ["position", "lr-tb", "rl-row", "rl-tb", "row", "table", "tb"]);
    this.maxH = getMeasurement(e.maxH, "0pt");
    this.maxW = getMeasurement(e.maxW, "0pt");
    this.minH = getMeasurement(e.minH, "0pt");
    this.minW = getMeasurement(e.minW, "0pt");
    this.name = e.name || "";
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.relevant = getRelevant(e.relevant);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.w = e.w ? getMeasurement(e.w) : "";
    this.x = getMeasurement(e.x, "0pt");
    this.y = getMeasurement(e.y, "0pt");
    this.assist = null;
    this.bind = null;
    this.border = null;
    this.calculate = null;
    this.caption = null;
    this.desc = null;
    this.extras = null;
    this.margin = null;
    this.para = null;
    this.traversal = null;
    this.validate = null;
    this.connect = new XFAObjectArray();
    this.event = new XFAObjectArray();
    this.field = new XFAObjectArray();
    this.setProperty = new XFAObjectArray();
  }
  [ms]() {
    return !0;
  }
  [us]() {
    return !0;
  }
  [Xs](e) {
    for (const t of this.field.children) {
      if (!t.value) {
        const e = new Value({});
        t[Pn](e);
        t.value = e;
      }
      t.value[Xs](e);
    }
  }
  [Ss]() {
    return this.layout.endsWith("-tb") && 0 === this[$n].attempt && this[$n].numberInLine > 0 || this[cs]()[Ss]();
  }
  [xs]() {
    const e = this[os]();
    if (!e[xs]()) return !1;
    if (void 0 !== this[$n]._isSplittable) return this[$n]._isSplittable;
    if ("position" === this.layout || this.layout.includes("row")) {
      this[$n]._isSplittable = !1;
      return !1;
    }
    if (e.layout?.endsWith("-tb") && 0 !== e[$n].numberInLine) return !1;
    this[$n]._isSplittable = !0;
    return !0;
  }
  [Vn]() {
    return flushHTML(this);
  }
  [En](e, t) {
    addHTML(this, e, t);
  }
  [Yn]() {
    return getAvailableSpace(this);
  }
  [zs](e) {
    setTabIndex(this);
    if ("hidden" === this.presence || "inactive" === this.presence || 0 === this.h || 0 === this.w) return HTMLResult.EMPTY;
    fixDimensions(this);
    const t = [],
      a = {
        id: this[Vs],
        class: []
      };
    setAccess(this, a.class);
    this[$n] ||= Object.create(null);
    Object.assign(this[$n], {
      children: t,
      attributes: a,
      attempt: 0,
      line: null,
      numberInLine: 0,
      availableSpace: {
        width: Math.min(this.w || 1 / 0, e.width),
        height: Math.min(this.h || 1 / 0, e.height)
      },
      width: 0,
      height: 0,
      prevHeight: 0,
      currentWidth: 0
    });
    const r = this[xs]();
    r || setFirstUnsplittable(this);
    if (!checkDimensions(this, e)) return HTMLResult.FAILURE;
    const i = new Set(["field"]);
    if (this.layout.includes("row")) {
      const e = this[os]().columnWidths;
      if (Array.isArray(e) && e.length > 0) {
        this[$n].columnWidths = e;
        this[$n].currentColumn = 0;
      }
    }
    const n = toStyle(this, "anchorType", "dimensions", "position", "presence", "border", "margin", "hAlign"),
      s = ["xfaExclgroup"],
      o = layoutClass(this);
    o && s.push(o);
    isPrintOnly(this) && s.push("xfaPrintOnly");
    a.style = n;
    a.class = s;
    this.name && (a.xfaName = this.name);
    this[Rs]();
    const c = "lr-tb" === this.layout || "rl-tb" === this.layout,
      l = c ? 2 : 1;
    for (; this[$n].attempt < l; this[$n].attempt++) {
      c && 1 === this[$n].attempt && (this[$n].numberInLine = 0);
      const e = this[Ln]({
        filter: i,
        include: !0
      });
      if (e.success) break;
      if (e.isBreak()) {
        this[Bs]();
        return e;
      }
      if (c && 0 === this[$n].attempt && 0 === this[$n].numberInLine && !this[ls]()[$n].noLayoutFailure) {
        this[$n].attempt = l;
        break;
      }
    }
    this[Bs]();
    r || unsetFirstUnsplittable(this);
    if (this[$n].attempt === l) {
      r || delete this[$n];
      return HTMLResult.FAILURE;
    }
    let h = 0,
      u = 0;
    if (this.margin) {
      h = this.margin.leftInset + this.margin.rightInset;
      u = this.margin.topInset + this.margin.bottomInset;
    }
    const d = Math.max(this[$n].width + h, this.w || 0),
      f = Math.max(this[$n].height + u, this.h || 0),
      g = [this.x, this.y, d, f];
    "" === this.w && (n.width = measureToString(d));
    "" === this.h && (n.height = measureToString(f));
    const p = {
      name: "div",
      attributes: a,
      children: t
    };
    applyAssist(this, a);
    delete this[$n];
    return HTMLResult.success(createWrapper(this, p), g);
  }
}
class Execute extends XFAObject {
  constructor(e) {
    super(Mo, "execute");
    this.connection = e.connection || "";
    this.executeType = getStringOption(e.executeType, ["import", "remerge"]);
    this.id = e.id || "";
    this.runAt = getStringOption(e.runAt, ["client", "both", "server"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Extras extends XFAObject {
  constructor(e) {
    super(Mo, "extras", !0);
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.boolean = new XFAObjectArray();
    this.date = new XFAObjectArray();
    this.dateTime = new XFAObjectArray();
    this.decimal = new XFAObjectArray();
    this.exData = new XFAObjectArray();
    this.extras = new XFAObjectArray();
    this.float = new XFAObjectArray();
    this.image = new XFAObjectArray();
    this.integer = new XFAObjectArray();
    this.text = new XFAObjectArray();
    this.time = new XFAObjectArray();
  }
}
class Field extends XFAObject {
  constructor(e) {
    super(Mo, "field", !0);
    this.access = getStringOption(e.access, ["open", "nonInteractive", "protected", "readOnly"]);
    this.accessKey = e.accessKey || "";
    this.anchorType = getStringOption(e.anchorType, ["topLeft", "bottomCenter", "bottomLeft", "bottomRight", "middleCenter", "middleLeft", "middleRight", "topCenter", "topRight"]);
    this.colSpan = getInteger({
      data: e.colSpan,
      defaultValue: 1,
      validate: e => e >= 1 || -1 === e
    });
    this.h = e.h ? getMeasurement(e.h) : "";
    this.hAlign = getStringOption(e.hAlign, ["left", "center", "justify", "justifyAll", "radix", "right"]);
    this.id = e.id || "";
    this.locale = e.locale || "";
    this.maxH = getMeasurement(e.maxH, "0pt");
    this.maxW = getMeasurement(e.maxW, "0pt");
    this.minH = getMeasurement(e.minH, "0pt");
    this.minW = getMeasurement(e.minW, "0pt");
    this.name = e.name || "";
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.relevant = getRelevant(e.relevant);
    this.rotate = getInteger({
      data: e.rotate,
      defaultValue: 0,
      validate: e => e % 90 == 0
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.w = e.w ? getMeasurement(e.w) : "";
    this.x = getMeasurement(e.x, "0pt");
    this.y = getMeasurement(e.y, "0pt");
    this.assist = null;
    this.bind = null;
    this.border = null;
    this.calculate = null;
    this.caption = null;
    this.desc = null;
    this.extras = null;
    this.font = null;
    this.format = null;
    this.items = new XFAObjectArray(2);
    this.keep = null;
    this.margin = null;
    this.para = null;
    this.traversal = null;
    this.ui = null;
    this.validate = null;
    this.value = null;
    this.bindItems = new XFAObjectArray();
    this.connect = new XFAObjectArray();
    this.event = new XFAObjectArray();
    this.setProperty = new XFAObjectArray();
  }
  [ms]() {
    return !0;
  }
  [Xs](e) {
    _setValue(this, e);
  }
  [zs](e) {
    setTabIndex(this);
    if (!this.ui) {
      this.ui = new Ui({});
      this.ui[hs] = this[hs];
      this[Pn](this.ui);
      let e;
      switch (this.items.children.length) {
        case 0:
          e = new TextEdit({});
          this.ui.textEdit = e;
          break;
        case 1:
          e = new CheckButton({});
          this.ui.checkButton = e;
          break;
        case 2:
          e = new ChoiceList({});
          this.ui.choiceList = e;
      }
      this.ui[Pn](e);
    }
    if (!this.ui || "hidden" === this.presence || "inactive" === this.presence || 0 === this.h || 0 === this.w) return HTMLResult.EMPTY;
    this.caption && delete this.caption[$n];
    this[Rs]();
    const t = this.caption ? this.caption[zs](e).html : null,
      a = this.w,
      r = this.h;
    let i = 0,
      n = 0;
    if (this.margin) {
      i = this.margin.leftInset + this.margin.rightInset;
      n = this.margin.topInset + this.margin.bottomInset;
    }
    let s = null;
    if ("" === this.w || "" === this.h) {
      let t = null,
        a = null,
        r = 0,
        o = 0;
      if (this.ui.checkButton) r = o = this.ui.checkButton.size;else {
        const {
          w: t,
          h: a
        } = layoutNode(this, e);
        if (null !== t) {
          r = t;
          o = a;
        } else o = function fonts_getMetrics(e, t = !1) {
          let a = null;
          if (e) {
            const t = stripQuotes(e.typeface),
              r = e[hs].fontFinder.find(t);
            a = selectFont(e, r);
          }
          if (!a) return {
            lineHeight: 12,
            lineGap: 2,
            lineNoGap: 10
          };
          const r = e.size || 10,
            i = a.lineHeight ? Math.max(t ? 0 : 1.2, a.lineHeight) : 1.2,
            n = void 0 === a.lineGap ? .2 : a.lineGap;
          return {
            lineHeight: i * r,
            lineGap: n * r,
            lineNoGap: Math.max(1, i - n) * r
          };
        }(this.font, !0).lineNoGap;
      }
      s = getBorderDims(this.ui[as]());
      r += s.w;
      o += s.h;
      if (this.caption) {
        const {
          w: i,
          h: n,
          isBroken: s
        } = this.caption[as](e);
        if (s && this[os]()[Ss]()) {
          this[Bs]();
          return HTMLResult.FAILURE;
        }
        t = i;
        a = n;
        switch (this.caption.placement) {
          case "left":
          case "right":
          case "inline":
            t += r;
            break;
          case "top":
          case "bottom":
            a += o;
        }
      } else {
        t = r;
        a = o;
      }
      if (t && "" === this.w) {
        t += i;
        this.w = Math.min(this.maxW <= 0 ? 1 / 0 : this.maxW, this.minW + 1 < t ? t : this.minW);
      }
      if (a && "" === this.h) {
        a += n;
        this.h = Math.min(this.maxH <= 0 ? 1 / 0 : this.maxH, this.minH + 1 < a ? a : this.minH);
      }
    }
    this[Bs]();
    fixDimensions(this);
    setFirstUnsplittable(this);
    if (!checkDimensions(this, e)) {
      this.w = a;
      this.h = r;
      this[Bs]();
      return HTMLResult.FAILURE;
    }
    unsetFirstUnsplittable(this);
    const o = toStyle(this, "font", "dimensions", "position", "rotate", "anchorType", "presence", "margin", "hAlign");
    setMinMaxDimensions(this, o);
    const c = ["xfaField"];
    this.font && c.push("xfaFont");
    isPrintOnly(this) && c.push("xfaPrintOnly");
    const l = {
      style: o,
      id: this[Vs],
      class: c
    };
    if (o.margin) {
      o.padding = o.margin;
      delete o.margin;
    }
    setAccess(this, c);
    this.name && (l.xfaName = this.name);
    const h = [],
      u = {
        name: "div",
        attributes: l,
        children: h
      };
    applyAssist(this, l);
    const d = this.border ? this.border[Gs]() : null,
      f = computeBbox(this, u, e),
      g = this.ui[zs]().html;
    if (!g) {
      Object.assign(o, d);
      return HTMLResult.success(createWrapper(this, u), f);
    }
    this[qs] && (g.children?.[0] ? g.children[0].attributes.tabindex = this[qs] : g.attributes.tabindex = this[qs]);
    g.attributes.style ||= Object.create(null);
    let p = null;
    if (this.ui.button) {
      1 === g.children.length && ([p] = g.children.splice(0, 1));
      Object.assign(g.attributes.style, d);
    } else Object.assign(o, d);
    h.push(g);
    if (this.value) if (this.ui.imageEdit) g.children.push(this.value[zs]().html);else if (!this.ui.button) {
      let e = "";
      if (this.value.exData) e = this.value.exData[Hs]();else if (this.value.text) e = this.value.text[as]();else {
        const t = this.value[zs]().html;
        null !== t && (e = t.children[0].value);
      }
      this.ui.textEdit && this.value.text?.maxChars && (g.children[0].attributes.maxLength = this.value.text.maxChars);
      if (e) {
        if (this.ui.numericEdit) {
          e = parseFloat(e);
          e = isNaN(e) ? "" : e.toString();
        }
        "textarea" === g.children[0].name ? g.children[0].attributes.textContent = e : g.children[0].attributes.value = e;
      }
    }
    if (!this.ui.imageEdit && g.children?.[0] && this.h) {
      s = s || getBorderDims(this.ui[as]());
      let t = 0;
      if (this.caption && ["top", "bottom"].includes(this.caption.placement)) {
        t = this.caption.reserve;
        t <= 0 && (t = this.caption[as](e).h);
        const a = this.h - t - n - s.h;
        g.children[0].attributes.style.height = measureToString(a);
      } else g.children[0].attributes.style.height = "100%";
    }
    p && g.children.push(p);
    if (!t) {
      g.attributes.class && g.attributes.class.push("xfaLeft");
      this.w = a;
      this.h = r;
      return HTMLResult.success(createWrapper(this, u), f);
    }
    if (this.ui.button) {
      o.padding && delete o.padding;
      "div" === t.name && (t.name = "span");
      g.children.push(t);
      return HTMLResult.success(u, f);
    }
    this.ui.checkButton && (t.attributes.class[0] = "xfaCaptionForCheckButton");
    g.attributes.class ||= [];
    g.children.splice(0, 0, t);
    switch (this.caption.placement) {
      case "left":
      case "inline":
        g.attributes.class.push("xfaLeft");
        break;
      case "right":
        g.attributes.class.push("xfaRight");
        break;
      case "top":
        g.attributes.class.push("xfaTop");
        break;
      case "bottom":
        g.attributes.class.push("xfaBottom");
    }
    this.w = a;
    this.h = r;
    return HTMLResult.success(createWrapper(this, u), f);
  }
}
class Fill extends XFAObject {
  constructor(e) {
    super(Mo, "fill", !0);
    this.id = e.id || "";
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.color = null;
    this.extras = null;
    this.linear = null;
    this.pattern = null;
    this.radial = null;
    this.solid = null;
    this.stipple = null;
  }
  [Gs]() {
    const e = this[cs](),
      t = e[cs]()[cs](),
      a = Object.create(null);
    let r = "color",
      i = r;
    if (e instanceof Border) {
      r = "background-color";
      i = "background";
      t instanceof Ui && (a.backgroundColor = "white");
    }
    if (e instanceof Rectangle || e instanceof Arc) {
      r = i = "fill";
      a.fill = "white";
    }
    for (const e of Object.getOwnPropertyNames(this)) {
      if ("extras" === e || "color" === e) continue;
      const t = this[e];
      if (!(t instanceof XFAObject)) continue;
      const n = t[Gs](this.color);
      n && (a[n.startsWith("#") ? r : i] = n);
      return a;
    }
    if (this.color?.value) {
      const e = this.color[Gs]();
      a[e.startsWith("#") ? r : i] = e;
    }
    return a;
  }
}
class Filter extends XFAObject {
  constructor(e) {
    super(Mo, "filter", !0);
    this.addRevocationInfo = getStringOption(e.addRevocationInfo, ["", "required", "optional", "none"]);
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.version = getInteger({
      data: this.version,
      defaultValue: 5,
      validate: e => e >= 1 && e <= 5
    });
    this.appearanceFilter = null;
    this.certificates = null;
    this.digestMethods = null;
    this.encodings = null;
    this.encryptionMethods = null;
    this.handler = null;
    this.lockDocument = null;
    this.mdp = null;
    this.reasons = null;
    this.timeStamp = null;
  }
}
class Float extends ContentObject {
  constructor(e) {
    super(Mo, "float");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [Gn]() {
    const e = parseFloat(this[Hn].trim());
    this[Hn] = isNaN(e) ? null : e;
  }
  [zs](e) {
    return valueToHtml(null !== this[Hn] ? this[Hn].toString() : "");
  }
}
class template_Font extends XFAObject {
  constructor(e) {
    super(Mo, "font", !0);
    this.baselineShift = getMeasurement(e.baselineShift);
    this.fontHorizontalScale = getFloat({
      data: e.fontHorizontalScale,
      defaultValue: 100,
      validate: e => e >= 0
    });
    this.fontVerticalScale = getFloat({
      data: e.fontVerticalScale,
      defaultValue: 100,
      validate: e => e >= 0
    });
    this.id = e.id || "";
    this.kerningMode = getStringOption(e.kerningMode, ["none", "pair"]);
    this.letterSpacing = getMeasurement(e.letterSpacing, "0");
    this.lineThrough = getInteger({
      data: e.lineThrough,
      defaultValue: 0,
      validate: e => 1 === e || 2 === e
    });
    this.lineThroughPeriod = getStringOption(e.lineThroughPeriod, ["all", "word"]);
    this.overline = getInteger({
      data: e.overline,
      defaultValue: 0,
      validate: e => 1 === e || 2 === e
    });
    this.overlinePeriod = getStringOption(e.overlinePeriod, ["all", "word"]);
    this.posture = getStringOption(e.posture, ["normal", "italic"]);
    this.size = getMeasurement(e.size, "10pt");
    this.typeface = e.typeface || "Courier";
    this.underline = getInteger({
      data: e.underline,
      defaultValue: 0,
      validate: e => 1 === e || 2 === e
    });
    this.underlinePeriod = getStringOption(e.underlinePeriod, ["all", "word"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.weight = getStringOption(e.weight, ["normal", "bold"]);
    this.extras = null;
    this.fill = null;
  }
  [_n](e) {
    super[_n](e);
    this[hs].usedTypefaces.add(this.typeface);
  }
  [Gs]() {
    const e = toStyle(this, "fill"),
      t = e.color;
    if (t) if ("#000000" === t) delete e.color;else if (!t.startsWith("#")) {
      e.background = t;
      e.backgroundClip = "text";
      e.color = "transparent";
    }
    this.baselineShift && (e.verticalAlign = measureToString(this.baselineShift));
    e.fontKerning = "none" === this.kerningMode ? "none" : "normal";
    e.letterSpacing = measureToString(this.letterSpacing);
    if (0 !== this.lineThrough) {
      e.textDecoration = "line-through";
      2 === this.lineThrough && (e.textDecorationStyle = "double");
    }
    if (0 !== this.overline) {
      e.textDecoration = "overline";
      2 === this.overline && (e.textDecorationStyle = "double");
    }
    e.fontStyle = this.posture;
    e.fontSize = measureToString(.99 * this.size);
    setFontFamily(this, this, this[hs].fontFinder, e);
    if (0 !== this.underline) {
      e.textDecoration = "underline";
      2 === this.underline && (e.textDecorationStyle = "double");
    }
    e.fontWeight = this.weight;
    return e;
  }
}
class Format extends XFAObject {
  constructor(e) {
    super(Mo, "format", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.picture = null;
  }
}
class Handler extends StringObject {
  constructor(e) {
    super(Mo, "handler");
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Hyphenation extends XFAObject {
  constructor(e) {
    super(Mo, "hyphenation");
    this.excludeAllCaps = getInteger({
      data: e.excludeAllCaps,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.excludeInitialCap = getInteger({
      data: e.excludeInitialCap,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.hyphenate = getInteger({
      data: e.hyphenate,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.id = e.id || "";
    this.pushCharacterCount = getInteger({
      data: e.pushCharacterCount,
      defaultValue: 3,
      validate: e => e >= 0
    });
    this.remainCharacterCount = getInteger({
      data: e.remainCharacterCount,
      defaultValue: 3,
      validate: e => e >= 0
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.wordCharacterCount = getInteger({
      data: e.wordCharacterCount,
      defaultValue: 7,
      validate: e => e >= 0
    });
  }
}
class Image extends StringObject {
  constructor(e) {
    super(Mo, "image");
    this.aspect = getStringOption(e.aspect, ["fit", "actual", "height", "none", "width"]);
    this.contentType = e.contentType || "";
    this.href = e.href || "";
    this.id = e.id || "";
    this.name = e.name || "";
    this.transferEncoding = getStringOption(e.transferEncoding, ["base64", "none", "package"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [zs]() {
    if (this.contentType && !Ro.has(this.contentType.toLowerCase())) return HTMLResult.EMPTY;
    let e = this[hs].images?.get(this.href);
    if (!e && (this.href || !this[Hn])) return HTMLResult.EMPTY;
    e || "base64" !== this.transferEncoding || (e = function fromBase64Util(e) {
      return Uint8Array.fromBase64 ? Uint8Array.fromBase64(e) : stringToBytes(atob(e));
    }(this[Hn]));
    if (!e) return HTMLResult.EMPTY;
    if (!this.contentType) {
      for (const [t, a] of No) if (e.length > t.length && t.every((t, a) => t === e[a])) {
        this.contentType = a;
        break;
      }
      if (!this.contentType) return HTMLResult.EMPTY;
    }
    const t = new Blob([e], {
      type: this.contentType
    });
    let a;
    switch (this.aspect) {
      case "fit":
      case "actual":
        break;
      case "height":
        a = {
          height: "100%",
          objectFit: "fill"
        };
        break;
      case "none":
        a = {
          width: "100%",
          height: "100%",
          objectFit: "fill"
        };
        break;
      case "width":
        a = {
          width: "100%",
          objectFit: "fill"
        };
    }
    const r = this[cs]();
    return HTMLResult.success({
      name: "img",
      attributes: {
        class: ["xfaImage"],
        style: a,
        src: URL.createObjectURL(t),
        alt: r ? ariaLabel(r[cs]()) : null
      }
    });
  }
}
class ImageEdit extends XFAObject {
  constructor(e) {
    super(Mo, "imageEdit", !0);
    this.data = getStringOption(e.data, ["link", "embed"]);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.border = null;
    this.extras = null;
    this.margin = null;
  }
  [zs](e) {
    return "embed" === this.data ? HTMLResult.success({
      name: "div",
      children: [],
      attributes: {}
    }) : HTMLResult.EMPTY;
  }
}
class Integer extends ContentObject {
  constructor(e) {
    super(Mo, "integer");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [Gn]() {
    const e = parseInt(this[Hn].trim(), 10);
    this[Hn] = isNaN(e) ? null : e;
  }
  [zs](e) {
    return valueToHtml(null !== this[Hn] ? this[Hn].toString() : "");
  }
}
class Issuers extends XFAObject {
  constructor(e) {
    super(Mo, "issuers", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.certificate = new XFAObjectArray();
  }
}
class Items extends XFAObject {
  constructor(e) {
    super(Mo, "items", !0);
    this.id = e.id || "";
    this.name = e.name || "";
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.ref = e.ref || "";
    this.save = getInteger({
      data: e.save,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.boolean = new XFAObjectArray();
    this.date = new XFAObjectArray();
    this.dateTime = new XFAObjectArray();
    this.decimal = new XFAObjectArray();
    this.exData = new XFAObjectArray();
    this.float = new XFAObjectArray();
    this.image = new XFAObjectArray();
    this.integer = new XFAObjectArray();
    this.text = new XFAObjectArray();
    this.time = new XFAObjectArray();
  }
  [zs]() {
    const e = [];
    for (const t of this[is]()) e.push(t[Hs]());
    return HTMLResult.success(e);
  }
}
class Keep extends XFAObject {
  constructor(e) {
    super(Mo, "keep", !0);
    this.id = e.id || "";
    const t = ["none", "contentArea", "pageArea"];
    this.intact = getStringOption(e.intact, t);
    this.next = getStringOption(e.next, t);
    this.previous = getStringOption(e.previous, t);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
  }
}