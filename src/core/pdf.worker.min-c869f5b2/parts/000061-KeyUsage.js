class KeyUsage extends XFAObject {
  constructor(e) {
    super(Mo, "keyUsage");
    const t = ["", "yes", "no"];
    this.crlSign = getStringOption(e.crlSign, t);
    this.dataEncipherment = getStringOption(e.dataEncipherment, t);
    this.decipherOnly = getStringOption(e.decipherOnly, t);
    this.digitalSignature = getStringOption(e.digitalSignature, t);
    this.encipherOnly = getStringOption(e.encipherOnly, t);
    this.id = e.id || "";
    this.keyAgreement = getStringOption(e.keyAgreement, t);
    this.keyCertSign = getStringOption(e.keyCertSign, t);
    this.keyEncipherment = getStringOption(e.keyEncipherment, t);
    this.nonRepudiation = getStringOption(e.nonRepudiation, t);
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Line extends XFAObject {
  constructor(e) {
    super(Mo, "line", !0);
    this.hand = getStringOption(e.hand, ["even", "left", "right"]);
    this.id = e.id || "";
    this.slope = getStringOption(e.slope, ["\\", "/"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.edge = null;
  }
  [zs]() {
    const e = this[cs]()[cs](),
      t = this.edge || new Edge({}),
      a = t[Gs](),
      r = Object.create(null),
      i = "visible" === t.presence ? t.thickness : 0;
    r.strokeWidth = measureToString(i);
    r.stroke = a.color;
    let n,
      s,
      o,
      c,
      l = "100%",
      h = "100%";
    if (e.w <= i) {
      [n, s, o, c] = ["50%", 0, "50%", "100%"];
      l = r.strokeWidth;
    } else if (e.h <= i) {
      [n, s, o, c] = [0, "50%", "100%", "50%"];
      h = r.strokeWidth;
    } else "\\" === this.slope ? [n, s, o, c] = [0, 0, "100%", "100%"] : [n, s, o, c] = [0, "100%", "100%", 0];
    const u = {
      name: "svg",
      children: [{
        name: "line",
        attributes: {
          xmlns: Do,
          x1: n,
          y1: s,
          x2: o,
          y2: c,
          style: r
        }
      }],
      attributes: {
        xmlns: Do,
        width: l,
        height: h,
        style: {
          overflow: "visible"
        }
      }
    };
    if (hasMargin(e)) return HTMLResult.success({
      name: "div",
      attributes: {
        style: {
          display: "inline",
          width: "100%",
          height: "100%"
        }
      },
      children: [u]
    });
    u.attributes.style.position = "absolute";
    return HTMLResult.success(u);
  }
}
class Linear extends XFAObject {
  constructor(e) {
    super(Mo, "linear", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["toRight", "toBottom", "toLeft", "toTop"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.color = null;
    this.extras = null;
  }
  [Gs](e) {
    e = e ? e[Gs]() : "#FFFFFF";
    return `linear-gradient(${this.type.replace(/([RBLT])/, " $1").toLowerCase()}, ${e}, ${this.color ? this.color[Gs]() : "#000000"})`;
  }
}
class LockDocument extends ContentObject {
  constructor(e) {
    super(Mo, "lockDocument");
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [Gn]() {
    this[Hn] = getStringOption(this[Hn], ["auto", "0", "1"]);
  }
}
class Manifest extends XFAObject {
  constructor(e) {
    super(Mo, "manifest", !0);
    this.action = getStringOption(e.action, ["include", "all", "exclude"]);
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.ref = new XFAObjectArray();
  }
}
class Margin extends XFAObject {
  constructor(e) {
    super(Mo, "margin", !0);
    this.bottomInset = getMeasurement(e.bottomInset, "0");
    this.id = e.id || "";
    this.leftInset = getMeasurement(e.leftInset, "0");
    this.rightInset = getMeasurement(e.rightInset, "0");
    this.topInset = getMeasurement(e.topInset, "0");
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
  }
  [Gs]() {
    return {
      margin: measureToString(this.topInset) + " " + measureToString(this.rightInset) + " " + measureToString(this.bottomInset) + " " + measureToString(this.leftInset)
    };
  }
}
class Mdp extends XFAObject {
  constructor(e) {
    super(Mo, "mdp");
    this.id = e.id || "";
    this.permissions = getInteger({
      data: e.permissions,
      defaultValue: 2,
      validate: e => 1 === e || 3 === e
    });
    this.signatureType = getStringOption(e.signatureType, ["filler", "author"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Medium extends XFAObject {
  constructor(e) {
    super(Mo, "medium");
    this.id = e.id || "";
    this.imagingBBox = function getBBox(e) {
      const t = -1;
      if (!e) return {
        x: t,
        y: t,
        width: t,
        height: t
      };
      const a = e.split(",", 4).map(e => getMeasurement(e.trim(), "-1"));
      if (a.length < 4 || a[2] < 0 || a[3] < 0) return {
        x: t,
        y: t,
        width: t,
        height: t
      };
      const [r, i, n, s] = a;
      return {
        x: r,
        y: i,
        width: n,
        height: s
      };
    }(e.imagingBBox);
    this.long = getMeasurement(e.long);
    this.orientation = getStringOption(e.orientation, ["portrait", "landscape"]);
    this.short = getMeasurement(e.short);
    this.stock = e.stock || "";
    this.trayIn = getStringOption(e.trayIn, ["auto", "delegate", "pageFront"]);
    this.trayOut = getStringOption(e.trayOut, ["auto", "delegate"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Message extends XFAObject {
  constructor(e) {
    super(Mo, "message", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.text = new XFAObjectArray();
  }
}
class NumericEdit extends XFAObject {
  constructor(e) {
    super(Mo, "numericEdit", !0);
    this.hScrollPolicy = getStringOption(e.hScrollPolicy, ["auto", "off", "on"]);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.border = null;
    this.comb = null;
    this.extras = null;
    this.margin = null;
  }
  [zs](e) {
    const t = toStyle(this, "border", "font", "margin"),
      a = this[cs]()[cs](),
      r = {
        name: "input",
        attributes: {
          type: "text",
          fieldId: a[Vs],
          dataId: a[Wn]?.[Vs] || a[Vs],
          class: ["xfaTextfield"],
          style: t,
          "aria-label": ariaLabel(a),
          "aria-required": !1
        }
      };
    if (isRequired(a)) {
      r.attributes["aria-required"] = !0;
      r.attributes.required = !0;
    }
    return HTMLResult.success({
      name: "label",
      attributes: {
        class: ["xfaLabel"]
      },
      children: [r]
    });
  }
}
class Occur extends XFAObject {
  constructor(e) {
    super(Mo, "occur", !0);
    this.id = e.id || "";
    this.initial = "" !== e.initial ? getInteger({
      data: e.initial,
      defaultValue: "",
      validate: e => !0
    }) : "";
    this.max = "" !== e.max ? getInteger({
      data: e.max,
      defaultValue: 1,
      validate: e => !0
    }) : "";
    this.min = "" !== e.min ? getInteger({
      data: e.min,
      defaultValue: 1,
      validate: e => !0
    }) : "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
  }
  [_n]() {
    const e = this[cs](),
      t = this.min;
    "" === this.min && (this.min = e instanceof PageArea || e instanceof PageSet ? 0 : 1);
    "" === this.max && (this.max = "" === t ? e instanceof PageArea || e instanceof PageSet ? -1 : 1 : this.min);
    -1 !== this.max && this.max < this.min && (this.max = this.min);
    "" === this.initial && (this.initial = e instanceof Template ? 1 : this.min);
  }
}
class Oid extends StringObject {
  constructor(e) {
    super(Mo, "oid");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Oids extends XFAObject {
  constructor(e) {
    super(Mo, "oids", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.oid = new XFAObjectArray();
  }
}
class Overflow extends XFAObject {
  constructor(e) {
    super(Mo, "overflow");
    this.id = e.id || "";
    this.leader = e.leader || "";
    this.target = e.target || "";
    this.trailer = e.trailer || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [as]() {
    if (!this[$n]) {
      const e = this[cs](),
        t = this[ls](),
        a = t[_s](this.target, e),
        r = t[_s](this.leader, e),
        i = t[_s](this.trailer, e);
      this[$n] = {
        target: a?.[0] || null,
        leader: r?.[0] || null,
        trailer: i?.[0] || null,
        addLeader: !1,
        addTrailer: !1
      };
    }
    return this[$n];
  }
}
class PageArea extends XFAObject {
  constructor(e) {
    super(Mo, "pageArea", !0);
    this.blankOrNotBlank = getStringOption(e.blankOrNotBlank, ["any", "blank", "notBlank"]);
    this.id = e.id || "";
    this.initialNumber = getInteger({
      data: e.initialNumber,
      defaultValue: 1,
      validate: e => !0
    });
    this.name = e.name || "";
    this.numbered = getInteger({
      data: e.numbered,
      defaultValue: 1,
      validate: e => !0
    });
    this.oddOrEven = getStringOption(e.oddOrEven, ["any", "even", "odd"]);
    this.pagePosition = getStringOption(e.pagePosition, ["any", "first", "last", "only", "rest"]);
    this.relevant = getRelevant(e.relevant);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.desc = null;
    this.extras = null;
    this.medium = null;
    this.occur = null;
    this.area = new XFAObjectArray();
    this.contentArea = new XFAObjectArray();
    this.draw = new XFAObjectArray();
    this.exclGroup = new XFAObjectArray();
    this.field = new XFAObjectArray();
    this.subform = new XFAObjectArray();
  }
  [ks]() {
    if (!this[$n]) {
      this[$n] = {
        numberOfUse: 0
      };
      return !0;
    }
    return !this.occur || -1 === this.occur.max || this[$n].numberOfUse < this.occur.max;
  }
  [jn]() {
    delete this[$n];
  }
  [ss]() {
    this[$n] ||= {
      numberOfUse: 0
    };
    const e = this[cs]();
    if ("orderedOccurrence" === e.relation && this[ks]()) {
      this[$n].numberOfUse += 1;
      return this;
    }
    return e[ss]();
  }
  [Yn]() {
    return this[$n].space || {
      width: 0,
      height: 0
    };
  }
  [zs]() {
    this[$n] ||= {
      numberOfUse: 1
    };
    const e = [];
    this[$n].children = e;
    const t = Object.create(null);
    if (this.medium && this.medium.short && this.medium.long) {
      t.width = measureToString(this.medium.short);
      t.height = measureToString(this.medium.long);
      this[$n].space = {
        width: this.medium.short,
        height: this.medium.long
      };
      if ("landscape" === this.medium.orientation) {
        const e = t.width;
        t.width = t.height;
        t.height = e;
        this[$n].space = {
          width: this.medium.long,
          height: this.medium.short
        };
      }
    } else warn("XFA - No medium specified in pageArea: please file a bug.");
    this[Ln]({
      filter: new Set(["area", "draw", "field", "subform"]),
      include: !0
    });
    this[Ln]({
      filter: new Set(["contentArea"]),
      include: !0
    });
    return HTMLResult.success({
      name: "div",
      children: e,
      attributes: {
        class: ["xfaPage"],
        id: this[Vs],
        style: t,
        xfaName: this.name
      }
    });
  }
}
class PageSet extends XFAObject {
  constructor(e) {
    super(Mo, "pageSet", !0);
    this.duplexImposition = getStringOption(e.duplexImposition, ["longEdge", "shortEdge"]);
    this.id = e.id || "";
    this.name = e.name || "";
    this.relation = getStringOption(e.relation, ["orderedOccurrence", "duplexPaginated", "simplexPaginated"]);
    this.relevant = getRelevant(e.relevant);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.occur = null;
    this.pageArea = new XFAObjectArray();
    this.pageSet = new XFAObjectArray();
  }
  [jn]() {
    for (const e of this.pageArea.children) e[jn]();
    for (const e of this.pageSet.children) e[jn]();
  }
  [ks]() {
    return !this.occur || -1 === this.occur.max || this[$n].numberOfUse < this.occur.max;
  }
  [ss]() {
    this[$n] ||= {
      numberOfUse: 1,
      pageIndex: -1,
      pageSetIndex: -1
    };
    if ("orderedOccurrence" === this.relation) {
      if (this[$n].pageIndex + 1 < this.pageArea.children.length) {
        this[$n].pageIndex += 1;
        return this.pageArea.children[this[$n].pageIndex][ss]();
      }
      if (this[$n].pageSetIndex + 1 < this.pageSet.children.length) {
        this[$n].pageSetIndex += 1;
        return this.pageSet.children[this[$n].pageSetIndex][ss]();
      }
      if (this[ks]()) {
        this[$n].numberOfUse += 1;
        this[$n].pageIndex = -1;
        this[$n].pageSetIndex = -1;
        return this[ss]();
      }
      const e = this[cs]();
      if (e instanceof PageSet) return e[ss]();
      this[jn]();
      return this[ss]();
    }
    const e = this[ls]()[$n].pageNumber,
      t = e % 2 == 0 ? "even" : "odd",
      a = 0 === e ? "first" : "rest";
    let r = this.pageArea.children.find(e => e.oddOrEven === t && e.pagePosition === a);
    if (r) return r;
    r = this.pageArea.children.find(e => "any" === e.oddOrEven && e.pagePosition === a);
    if (r) return r;
    r = this.pageArea.children.find(e => "any" === e.oddOrEven && "any" === e.pagePosition);
    return r || this.pageArea.children[0];
  }
}
class Para extends XFAObject {
  constructor(e) {
    super(Mo, "para", !0);
    this.hAlign = getStringOption(e.hAlign, ["left", "center", "justify", "justifyAll", "radix", "right"]);
    this.id = e.id || "";
    this.lineHeight = e.lineHeight ? getMeasurement(e.lineHeight, "0pt") : "";
    this.marginLeft = e.marginLeft ? getMeasurement(e.marginLeft, "0pt") : "";
    this.marginRight = e.marginRight ? getMeasurement(e.marginRight, "0pt") : "";
    this.orphans = getInteger({
      data: e.orphans,
      defaultValue: 0,
      validate: e => e >= 0
    });
    this.preserve = e.preserve || "";
    this.radixOffset = e.radixOffset ? getMeasurement(e.radixOffset, "0pt") : "";
    this.spaceAbove = e.spaceAbove ? getMeasurement(e.spaceAbove, "0pt") : "";
    this.spaceBelow = e.spaceBelow ? getMeasurement(e.spaceBelow, "0pt") : "";
    this.tabDefault = e.tabDefault ? getMeasurement(this.tabDefault) : "";
    this.tabStops = (e.tabStops || "").trim().split(/\s+/).map((e, t) => t % 2 == 1 ? getMeasurement(e) : e);
    this.textIndent = e.textIndent ? getMeasurement(e.textIndent, "0pt") : "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.vAlign = getStringOption(e.vAlign, ["top", "bottom", "middle"]);
    this.widows = getInteger({
      data: e.widows,
      defaultValue: 0,
      validate: e => e >= 0
    });
    this.hyphenation = null;
  }
  [Gs]() {
    const e = toStyle(this, "hAlign");
    "" !== this.marginLeft && (e.paddingLeft = measureToString(this.marginLeft));
    "" !== this.marginRight && (e.paddingRight = measureToString(this.marginRight));
    "" !== this.spaceAbove && (e.paddingTop = measureToString(this.spaceAbove));
    "" !== this.spaceBelow && (e.paddingBottom = measureToString(this.spaceBelow));
    if ("" !== this.textIndent) {
      e.textIndent = measureToString(this.textIndent);
      fixTextIndent(e);
    }
    this.lineHeight > 0 && (e.lineHeight = measureToString(this.lineHeight));
    "" !== this.tabDefault && (e.tabSize = measureToString(this.tabDefault));
    this.tabStops.length;
    this.hyphenatation && Object.assign(e, this.hyphenatation[Gs]());
    return e;
  }
}
class PasswordEdit extends XFAObject {
  constructor(e) {
    super(Mo, "passwordEdit", !0);
    this.hScrollPolicy = getStringOption(e.hScrollPolicy, ["auto", "off", "on"]);
    this.id = e.id || "";
    this.passwordChar = e.passwordChar || "*";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.border = null;
    this.extras = null;
    this.margin = null;
  }
}
class template_Pattern extends XFAObject {
  constructor(e) {
    super(Mo, "pattern", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["crossHatch", "crossDiagonal", "diagonalLeft", "diagonalRight", "horizontal", "vertical"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.color = null;
    this.extras = null;
  }
  [Gs](e) {
    e = e ? e[Gs]() : "#FFFFFF";
    const t = this.color ? this.color[Gs]() : "#000000",
      a = "repeating-linear-gradient",
      r = `${e},${e} 5px,${t} 5px,${t} 10px`;
    switch (this.type) {
      case "crossHatch":
        return `${a}(to top,${r}) ${a}(to right,${r})`;
      case "crossDiagonal":
        return `${a}(45deg,${r}) ${a}(-45deg,${r})`;
      case "diagonalLeft":
        return `${a}(45deg,${r})`;
      case "diagonalRight":
        return `${a}(-45deg,${r})`;
      case "horizontal":
        return `${a}(to top,${r})`;
      case "vertical":
        return `${a}(to right,${r})`;
    }
    return "";
  }
}
class Picture extends StringObject {
  constructor(e) {
    super(Mo, "picture");
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Proto extends XFAObject {
  constructor(e) {
    super(Mo, "proto", !0);
    this.appearanceFilter = new XFAObjectArray();
    this.arc = new XFAObjectArray();
    this.area = new XFAObjectArray();
    this.assist = new XFAObjectArray();
    this.barcode = new XFAObjectArray();
    this.bindItems = new XFAObjectArray();
    this.bookend = new XFAObjectArray();
    this.boolean = new XFAObjectArray();
    this.border = new XFAObjectArray();
    this.break = new XFAObjectArray();
    this.breakAfter = new XFAObjectArray();
    this.breakBefore = new XFAObjectArray();
    this.button = new XFAObjectArray();
    this.calculate = new XFAObjectArray();
    this.caption = new XFAObjectArray();
    this.certificate = new XFAObjectArray();
    this.certificates = new XFAObjectArray();
    this.checkButton = new XFAObjectArray();
    this.choiceList = new XFAObjectArray();
    this.color = new XFAObjectArray();
    this.comb = new XFAObjectArray();
    this.connect = new XFAObjectArray();
    this.contentArea = new XFAObjectArray();
    this.corner = new XFAObjectArray();
    this.date = new XFAObjectArray();
    this.dateTime = new XFAObjectArray();
    this.dateTimeEdit = new XFAObjectArray();
    this.decimal = new XFAObjectArray();
    this.defaultUi = new XFAObjectArray();
    this.desc = new XFAObjectArray();
    this.digestMethod = new XFAObjectArray();
    this.digestMethods = new XFAObjectArray();
    this.draw = new XFAObjectArray();
    this.edge = new XFAObjectArray();
    this.encoding = new XFAObjectArray();
    this.encodings = new XFAObjectArray();
    this.encrypt = new XFAObjectArray();
    this.encryptData = new XFAObjectArray();
    this.encryption = new XFAObjectArray();
    this.encryptionMethod = new XFAObjectArray();
    this.encryptionMethods = new XFAObjectArray();
    this.event = new XFAObjectArray();
    this.exData = new XFAObjectArray();
    this.exObject = new XFAObjectArray();
    this.exclGroup = new XFAObjectArray();
    this.execute = new XFAObjectArray();
    this.extras = new XFAObjectArray();
    this.field = new XFAObjectArray();
    this.fill = new XFAObjectArray();
    this.filter = new XFAObjectArray();
    this.float = new XFAObjectArray();
    this.font = new XFAObjectArray();
    this.format = new XFAObjectArray();
    this.handler = new XFAObjectArray();
    this.hyphenation = new XFAObjectArray();
    this.image = new XFAObjectArray();
    this.imageEdit = new XFAObjectArray();
    this.integer = new XFAObjectArray();
    this.issuers = new XFAObjectArray();
    this.items = new XFAObjectArray();
    this.keep = new XFAObjectArray();
    this.keyUsage = new XFAObjectArray();
    this.line = new XFAObjectArray();
    this.linear = new XFAObjectArray();
    this.lockDocument = new XFAObjectArray();
    this.manifest = new XFAObjectArray();
    this.margin = new XFAObjectArray();
    this.mdp = new XFAObjectArray();
    this.medium = new XFAObjectArray();
    this.message = new XFAObjectArray();
    this.numericEdit = new XFAObjectArray();
    this.occur = new XFAObjectArray();
    this.oid = new XFAObjectArray();
    this.oids = new XFAObjectArray();
    this.overflow = new XFAObjectArray();
    this.pageArea = new XFAObjectArray();
    this.pageSet = new XFAObjectArray();
    this.para = new XFAObjectArray();
    this.passwordEdit = new XFAObjectArray();
    this.pattern = new XFAObjectArray();
    this.picture = new XFAObjectArray();
    this.radial = new XFAObjectArray();
    this.reason = new XFAObjectArray();
    this.reasons = new XFAObjectArray();
    this.rectangle = new XFAObjectArray();
    this.ref = new XFAObjectArray();
    this.script = new XFAObjectArray();
    this.setProperty = new XFAObjectArray();
    this.signData = new XFAObjectArray();
    this.signature = new XFAObjectArray();
    this.signing = new XFAObjectArray();
    this.solid = new XFAObjectArray();
    this.speak = new XFAObjectArray();
    this.stipple = new XFAObjectArray();
    this.subform = new XFAObjectArray();
    this.subformSet = new XFAObjectArray();
    this.subjectDN = new XFAObjectArray();
    this.subjectDNs = new XFAObjectArray();
    this.submit = new XFAObjectArray();
    this.text = new XFAObjectArray();
    this.textEdit = new XFAObjectArray();
    this.time = new XFAObjectArray();
    this.timeStamp = new XFAObjectArray();
    this.toolTip = new XFAObjectArray();
    this.traversal = new XFAObjectArray();
    this.traverse = new XFAObjectArray();
    this.ui = new XFAObjectArray();
    this.validate = new XFAObjectArray();
    this.value = new XFAObjectArray();
    this.variables = new XFAObjectArray();
  }
}
class Radial extends XFAObject {
  constructor(e) {
    super(Mo, "radial", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["toEdge", "toCenter"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.color = null;
    this.extras = null;
  }
  [Gs](e) {
    e = e ? e[Gs]() : "#FFFFFF";
    const t = this.color ? this.color[Gs]() : "#000000";
    return `radial-gradient(circle at center, ${"toEdge" === this.type ? `${e},${t}` : `${t},${e}`})`;
  }
}
class Reason extends StringObject {
  constructor(e) {
    super(Mo, "reason");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Reasons extends XFAObject {
  constructor(e) {
    super(Mo, "reasons", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.reason = new XFAObjectArray();
  }
}
class Rectangle extends XFAObject {
  constructor(e) {
    super(Mo, "rectangle", !0);
    this.hand = getStringOption(e.hand, ["even", "left", "right"]);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.corner = new XFAObjectArray(4);
    this.edge = new XFAObjectArray(4);
    this.fill = null;
  }
  [zs]() {
    const e = this.edge.children.length ? this.edge.children[0] : new Edge({}),
      t = e[Gs](),
      a = Object.create(null);
    "visible" === this.fill?.presence ? Object.assign(a, this.fill[Gs]()) : a.fill = "transparent";
    a.strokeWidth = measureToString("visible" === e.presence ? e.thickness : 0);
    a.stroke = t.color;
    const r = (this.corner.children.length ? this.corner.children[0] : new Corner({}))[Gs](),
      i = {
        name: "svg",
        children: [{
          name: "rect",
          attributes: {
            xmlns: Do,
            width: "100%",
            height: "100%",
            x: 0,
            y: 0,
            rx: r.radius,
            ry: r.radius,
            style: a
          }
        }],
        attributes: {
          xmlns: Do,
          style: {
            overflow: "visible"
          },
          width: "100%",
          height: "100%"
        }
      };
    if (hasMargin(this[cs]()[cs]())) return HTMLResult.success({
      name: "div",
      attributes: {
        style: {
          display: "inline",
          width: "100%",
          height: "100%"
        }
      },
      children: [i]
    });
    i.attributes.style.position = "absolute";
    return HTMLResult.success(i);
  }
}
class RefElement extends StringObject {
  constructor(e) {
    super(Mo, "ref");
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Script extends StringObject {
  constructor(e) {
    super(Mo, "script");
    this.binding = e.binding || "";
    this.contentType = e.contentType || "";
    this.id = e.id || "";
    this.name = e.name || "";
    this.runAt = getStringOption(e.runAt, ["client", "both", "server"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class SetProperty extends XFAObject {
  constructor(e) {
    super(Mo, "setProperty");
    this.connection = e.connection || "";
    this.ref = e.ref || "";
    this.target = e.target || "";
  }
}
class SignData extends XFAObject {
  constructor(e) {
    super(Mo, "signData", !0);
    this.id = e.id || "";
    this.operation = getStringOption(e.operation, ["sign", "clear", "verify"]);
    this.ref = e.ref || "";
    this.target = e.target || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.filter = null;
    this.manifest = null;
  }
}
class Signature extends XFAObject {
  constructor(e) {
    super(Mo, "signature", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["PDF1.3", "PDF1.6"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.border = null;
    this.extras = null;
    this.filter = null;
    this.manifest = null;
    this.margin = null;
  }
}
class Signing extends XFAObject {
  constructor(e) {
    super(Mo, "signing", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.certificate = new XFAObjectArray();
  }
}
class Solid extends XFAObject {
  constructor(e) {
    super(Mo, "solid", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
  }
  [Gs](e) {
    return e ? e[Gs]() : "#FFFFFF";
  }
}
class Speak extends StringObject {
  constructor(e) {
    super(Mo, "speak");
    this.disable = getInteger({
      data: e.disable,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.id = e.id || "";
    this.priority = getStringOption(e.priority, ["custom", "caption", "name", "toolTip"]);
    this.rid = e.rid || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Stipple extends XFAObject {
  constructor(e) {
    super(Mo, "stipple", !0);
    this.id = e.id || "";
    this.rate = getInteger({
      data: e.rate,
      defaultValue: 50,
      validate: e => e >= 0 && e <= 100
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.color = null;
    this.extras = null;
  }
  [Gs](e) {
    const t = this.rate / 100;
    return Util.makeHexColor(Math.round(e.value.r * (1 - t) + this.value.r * t), Math.round(e.value.g * (1 - t) + this.value.g * t), Math.round(e.value.b * (1 - t) + this.value.b * t));
  }
}
class Subform extends XFAObject {
  constructor(e) {
    super(Mo, "subform", !0);
    this.access = getStringOption(e.access, ["open", "nonInteractive", "protected", "readOnly"]);
    this.allowMacro = getInteger({
      data: e.allowMacro,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.anchorType = getStringOption(e.anchorType, ["topLeft", "bottomCenter", "bottomLeft", "bottomRight", "middleCenter", "middleLeft", "middleRight", "topCenter", "topRight"]);
    this.colSpan = getInteger({
      data: e.colSpan,
      defaultValue: 1,
      validate: e => e >= 1 || -1 === e
    });
    this.columnWidths = (e.columnWidths || "").trim().split(/\s+/).map(e => "-1" === e ? -1 : getMeasurement(e));
    this.h = e.h ? getMeasurement(e.h) : "";
    this.hAlign = getStringOption(e.hAlign, ["left", "center", "justify", "justifyAll", "radix", "right"]);
    this.id = e.id || "";
    this.layout = getStringOption(e.layout, ["position", "lr-tb", "rl-row", "rl-tb", "row", "table", "tb"]);
    this.locale = e.locale || "";
    this.maxH = getMeasurement(e.maxH, "0pt");
    this.maxW = getMeasurement(e.maxW, "0pt");
    this.mergeMode = getStringOption(e.mergeMode, ["consumeData", "matchTemplate"]);
    this.minH = getMeasurement(e.minH, "0pt");
    this.minW = getMeasurement(e.minW, "0pt");
    this.name = e.name || "";
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.relevant = getRelevant(e.relevant);
    this.restoreState = getStringOption(e.restoreState, ["manual", "auto"]);
    this.scope = getStringOption(e.scope, ["name", "none"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.w = e.w ? getMeasurement(e.w) : "";
    this.x = getMeasurement(e.x, "0pt");
    this.y = getMeasurement(e.y, "0pt");
    this.assist = null;
    this.bind = null;
    this.bookend = null;
    this.border = null;
    this.break = null;
    this.calculate = null;
    this.desc = null;
    this.extras = null;
    this.keep = null;
    this.margin = null;
    this.occur = null;
    this.overflow = null;
    this.pageSet = null;
    this.para = null;
    this.traversal = null;
    this.validate = null;
    this.variables = null;
    this.area = new XFAObjectArray();
    this.breakAfter = new XFAObjectArray();
    this.breakBefore = new XFAObjectArray();
    this.connect = new XFAObjectArray();
    this.draw = new XFAObjectArray();
    this.event = new XFAObjectArray();
    this.exObject = new XFAObjectArray();
    this.exclGroup = new XFAObjectArray();
    this.field = new XFAObjectArray();
    this.proto = new XFAObjectArray();
    this.setProperty = new XFAObjectArray();
    this.subform = new XFAObjectArray();
    this.subformSet = new XFAObjectArray();
  }
  [os]() {
    const e = this[cs]();
    return e instanceof SubformSet ? e[os]() : e;
  }
  [ms]() {
    return !0;
  }
  [Ss]() {
    return this.layout.endsWith("-tb") && 0 === this[$n].attempt && this[$n].numberInLine > 0 || this[cs]()[Ss]();
  }
  *[ns]() {
    yield* getContainedChildren(this);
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
  [xs]() {
    const e = this[os]();
    if (!e[xs]()) return !1;
    if (void 0 !== this[$n]._isSplittable) return this[$n]._isSplittable;
    if ("position" === this.layout || this.layout.includes("row")) {
      this[$n]._isSplittable = !1;
      return !1;
    }
    if (this.keep && "none" !== this.keep.intact) {
      this[$n]._isSplittable = !1;
      return !1;
    }
    if (e.layout?.endsWith("-tb") && 0 !== e[$n].numberInLine) return !1;
    this[$n]._isSplittable = !0;
    return !0;
  }
  [zs](e) {
    setTabIndex(this);
    if (this.break) {
      if ("auto" !== this.break.after || "" !== this.break.afterTarget) {
        const e = new BreakAfter({
          targetType: this.break.after,
          target: this.break.afterTarget,
          startNew: this.break.startNew.toString()
        });
        e[hs] = this[hs];
        this[Pn](e);
        this.breakAfter.push(e);
      }
      if ("auto" !== this.break.before || "" !== this.break.beforeTarget) {
        const e = new BreakBefore({
          targetType: this.break.before,
          target: this.break.beforeTarget,
          startNew: this.break.startNew.toString()
        });
        e[hs] = this[hs];
        this[Pn](e);
        this.breakBefore.push(e);
      }
      if ("" !== this.break.overflowTarget) {
        const e = new Overflow({
          target: this.break.overflowTarget,
          leader: this.break.overflowLeader,
          trailer: this.break.overflowTrailer
        });
        e[hs] = this[hs];
        this[Pn](e);
        this.overflow.push(e);
      }
      this[Ns](this.break);
      this.break = null;
    }
    if ("hidden" === this.presence || "inactive" === this.presence) return HTMLResult.EMPTY;
    (this.breakBefore.children.length > 1 || this.breakAfter.children.length > 1) && warn("XFA - Several breakBefore or breakAfter in subforms: please file a bug.");
    if (this.breakBefore.children.length >= 1) {
      const e = this.breakBefore.children[0];
      if (handleBreak(e)) return HTMLResult.breakNode(e);
    }
    if (this[$n]?.afterBreakAfter) return HTMLResult.EMPTY;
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
      line: null,
      attributes: a,
      attempt: 0,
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
    const r = this[ls](),
      i = r[$n].noLayoutFailure,
      n = this[xs]();
    n || setFirstUnsplittable(this);
    if (!checkDimensions(this, e)) return HTMLResult.FAILURE;
    const s = new Set(["area", "draw", "exclGroup", "field", "subform", "subformSet"]);
    if (this.layout.includes("row")) {
      const e = this[os]().columnWidths;
      if (Array.isArray(e) && e.length > 0) {
        this[$n].columnWidths = e;
        this[$n].currentColumn = 0;
      }
    }
    const o = toStyle(this, "anchorType", "dimensions", "position", "presence", "border", "margin", "hAlign"),
      c = ["xfaSubform"],
      l = layoutClass(this);
    l && c.push(l);
    a.style = o;
    a.class = c;
    this.name && (a.xfaName = this.name);
    if (this.overflow) {
      const t = this.overflow[as]();
      if (t.addLeader) {
        t.addLeader = !1;
        handleOverflow(this, t.leader, e);
      }
    }
    this[Rs]();
    const h = "lr-tb" === this.layout || "rl-tb" === this.layout,
      u = h ? 2 : 1;
    for (; this[$n].attempt < u; this[$n].attempt++) {
      h && 1 === this[$n].attempt && (this[$n].numberInLine = 0);
      const e = this[Ln]({
        filter: s,
        include: !0
      });
      if (e.success) break;
      if (e.isBreak()) {
        this[Bs]();
        return e;
      }
      if (h && 0 === this[$n].attempt && 0 === this[$n].numberInLine && !r[$n].noLayoutFailure) {
        this[$n].attempt = u;
        break;
      }
    }
    this[Bs]();
    n || unsetFirstUnsplittable(this);
    r[$n].noLayoutFailure = i;
    if (this[$n].attempt === u) {
      this.overflow && (this[ls]()[$n].overflowNode = this.overflow);
      n || delete this[$n];
      return HTMLResult.FAILURE;
    }
    if (this.overflow) {
      const t = this.overflow[as]();
      if (t.addTrailer) {
        t.addTrailer = !1;
        handleOverflow(this, t.trailer, e);
      }
    }
    let d = 0,
      f = 0;
    if (this.margin) {
      d = this.margin.leftInset + this.margin.rightInset;
      f = this.margin.topInset + this.margin.bottomInset;
    }
    const g = Math.max(this[$n].width + d, this.w || 0),
      p = Math.max(this[$n].height + f, this.h || 0),
      m = [this.x, this.y, g, p];
    "" === this.w && (o.width = measureToString(g));
    "" === this.h && (o.height = measureToString(p));
    if (("0px" === o.width || "0px" === o.height) && 0 === t.length) return HTMLResult.EMPTY;
    const b = {
      name: "div",
      attributes: a,
      children: t
    };
    applyAssist(this, a);
    const y = HTMLResult.success(createWrapper(this, b), m);
    if (this.breakAfter.children.length >= 1) {
      const e = this.breakAfter.children[0];
      if (handleBreak(e)) {
        this[$n].afterBreakAfter = y;
        return HTMLResult.breakNode(e);
      }
    }
    delete this[$n];
    return y;
  }
}