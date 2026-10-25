function createLine(e, t) {
  return {
    name: "div",
    attributes: {
      class: ["lr-tb" === e.layout ? "xfaLr" : "xfaRl"]
    },
    children: t
  };
}
function flushHTML(e) {
  if (!e[$n]) return null;
  const t = {
    name: "div",
    attributes: e[$n].attributes,
    children: e[$n].children
  };
  if (e[$n].failingNode) {
    const a = e[$n].failingNode[Vn]();
    a && (e.layout.endsWith("-tb") ? t.children.push(createLine(e, [a])) : t.children.push(a));
  }
  return 0 === t.children.length ? null : t;
}
function addHTML(e, t, a) {
  const r = e[$n],
    i = r.availableSpace,
    [n, s, o, c] = a;
  switch (e.layout) {
    case "position":
      r.width = Math.max(r.width, n + o);
      r.height = Math.max(r.height, s + c);
      r.children.push(t);
      break;
    case "lr-tb":
    case "rl-tb":
      if (!r.line || 1 === r.attempt) {
        r.line = createLine(e, []);
        r.children.push(r.line);
        r.numberInLine = 0;
      }
      r.numberInLine += 1;
      r.line.children.push(t);
      if (0 === r.attempt) {
        r.currentWidth += o;
        r.height = Math.max(r.height, r.prevHeight + c);
      } else {
        r.currentWidth = o;
        r.prevHeight = r.height;
        r.height += c;
        r.attempt = 0;
      }
      r.width = Math.max(r.width, r.currentWidth);
      break;
    case "rl-row":
    case "row":
      {
        r.children.push(t);
        r.width += o;
        r.height = Math.max(r.height, c);
        const e = measureToString(r.height);
        for (const t of r.children) t.attributes.style.height = e;
        break;
      }
    case "table":
    case "tb":
      r.width = MathClamp(o, r.width, i.width);
      r.height += c;
      r.children.push(t);
  }
}
function getAvailableSpace(e) {
  const t = e[$n].availableSpace,
    a = e.margin ? e.margin.topInset + e.margin.bottomInset : 0,
    r = e.margin ? e.margin.leftInset + e.margin.rightInset : 0;
  switch (e.layout) {
    case "lr-tb":
    case "rl-tb":
      return 0 === e[$n].attempt ? {
        width: t.width - r - e[$n].currentWidth,
        height: t.height - a - e[$n].prevHeight
      } : {
        width: t.width - r,
        height: t.height - a - e[$n].height
      };
    case "rl-row":
    case "row":
      return {
        width: Math.sumPrecise(e[$n].columnWidths.slice(e[$n].currentColumn)),
        height: t.height - r
      };
    case "table":
    case "tb":
      return {
        width: t.width - r,
        height: t.height - a - e[$n].height
      };
    default:
      return t;
  }
}
function checkDimensions(e, t) {
  if (null === e[ls]()[$n].firstUnsplittable) return !0;
  if (0 === e.w || 0 === e.h) return !0;
  const a = e[os](),
    r = a[$n]?.attempt || 0,
    [, i, n, s] = function getTransformedBBox(e) {
      let t,
        a,
        r = "" === e.w ? NaN : e.w,
        i = "" === e.h ? NaN : e.h,
        [n, s] = [0, 0];
      switch (e.anchorType || "") {
        case "bottomCenter":
          [n, s] = [r / 2, i];
          break;
        case "bottomLeft":
          [n, s] = [0, i];
          break;
        case "bottomRight":
          [n, s] = [r, i];
          break;
        case "middleCenter":
          [n, s] = [r / 2, i / 2];
          break;
        case "middleLeft":
          [n, s] = [0, i / 2];
          break;
        case "middleRight":
          [n, s] = [r, i / 2];
          break;
        case "topCenter":
          [n, s] = [r / 2, 0];
          break;
        case "topRight":
          [n, s] = [r, 0];
      }
      switch (e.rotate || 0) {
        case 0:
          [t, a] = [-n, -s];
          break;
        case 90:
          [t, a] = [-s, n];
          [r, i] = [i, -r];
          break;
        case 180:
          [t, a] = [n, s];
          [r, i] = [-r, -i];
          break;
        case 270:
          [t, a] = [s, -n];
          [r, i] = [-i, r];
      }
      return [e.x + t + Math.min(0, r), e.y + a + Math.min(0, i), Math.abs(r), Math.abs(i)];
    }(e);
  switch (a.layout) {
    case "lr-tb":
    case "rl-tb":
      return 0 === r ? e[ls]()[$n].noLayoutFailure ? "" !== e.w ? Math.round(n - t.width) <= 2 : t.width > 2 : !("" !== e.h && Math.round(s - t.height) > 2) && ("" !== e.w ? Math.round(n - t.width) <= 2 || 0 === a[$n].numberInLine && t.height > 2 : t.width > 2) : !!e[ls]()[$n].noLayoutFailure || !("" !== e.h && Math.round(s - t.height) > 2) && ("" === e.w || Math.round(n - t.width) <= 2 || !a[Ss]()) && t.height > 2;
    case "table":
    case "tb":
      return !!e[ls]()[$n].noLayoutFailure || ("" === e.h || e[xs]() ? ("" === e.w || Math.round(n - t.width) <= 2 || !a[Ss]()) && t.height > 2 : Math.round(s - t.height) <= 2);
    case "position":
      if (e[ls]()[$n].noLayoutFailure) return !0;
      if ("" === e.h || Math.round(s + i - t.height) <= 2) return !0;
      return s + i > e[ls]()[$n].currentContentArea.h;
    case "rl-row":
    case "row":
      return !!e[ls]()[$n].noLayoutFailure || "" === e.h || Math.round(s - t.height) <= 2;
    default:
      return !0;
  }
}
const Mo = Js.template.id,
  Do = "http://www.w3.org/2000/svg",
  Bo = /^H(\d+)$/,
  Ro = new Set(["image/gif", "image/jpeg", "image/jpg", "image/pjpeg", "image/png", "image/apng", "image/x-png", "image/bmp", "image/x-ms-bmp", "image/tiff", "image/tif", "application/octet-stream"]),
  No = [[[66, 77], "image/bmp"], [[255, 216, 255], "image/jpeg"], [[73, 73, 42, 0], "image/tiff"], [[77, 77, 0, 42], "image/tiff"], [[71, 73, 70, 56, 57, 97], "image/gif"], [[137, 80, 78, 71, 13, 10, 26, 10], "image/png"]];
function getBorderDims(e) {
  if (!e || !e.border) return {
    w: 0,
    h: 0
  };
  const t = e.border[as]();
  return t ? {
    w: t.widths[0] + t.widths[2] + t.insets[0] + t.insets[2],
    h: t.widths[1] + t.widths[3] + t.insets[1] + t.insets[3]
  } : {
    w: 0,
    h: 0
  };
}
function hasMargin(e) {
  return e.margin && (e.margin.topInset || e.margin.rightInset || e.margin.bottomInset || e.margin.leftInset);
}
function _setValue(e, t) {
  if (!e.value) {
    const t = new Value({});
    e[Pn](t);
    e.value = t;
  }
  e.value[Xs](t);
}
function* getContainedChildren(e) {
  for (const t of e[is]()) t instanceof SubformSet ? yield* t[ns]() : yield t;
}
function isRequired(e) {
  return "error" === e.validate?.nullTest;
}
function setTabIndex(e) {
  for (; e;) {
    if (!e.traversal) {
      e[qs] = e[cs]()[qs];
      return;
    }
    if (e[qs]) return;
    let t = null;
    for (const a of e.traversal[is]()) if ("next" === a.operation) {
      t = a;
      break;
    }
    if (!t || !t.ref) {
      e[qs] = e[cs]()[qs];
      return;
    }
    const a = e[ls]();
    e[qs] = ++a[qs];
    const r = a[_s](t.ref, e);
    if (!r) return;
    e = r[0];
  }
}
function applyAssist(e, t) {
  const a = e.assist;
  if (a) {
    const e = a[zs]();
    e && (t.title = e);
    const r = a.role.match(Bo);
    if (r) {
      const e = "heading",
        a = r[1];
      t.role = e;
      t["aria-level"] = a;
    }
  }
  if ("table" === e.layout) t.role = "table";else if ("row" === e.layout) t.role = "row";else {
    const a = e[cs]();
    "row" === a.layout && (t.role = "TH" === a.assist?.role ? "columnheader" : "cell");
  }
}
function ariaLabel(e) {
  if (!e.assist) return null;
  const t = e.assist;
  return t.speak && "" !== t.speak[Hn] ? t.speak[Hn] : t.toolTip ? t.toolTip[Hn] : null;
}
function valueToHtml(e) {
  return HTMLResult.success({
    name: "div",
    attributes: {
      class: ["xfaRich"],
      style: Object.create(null)
    },
    children: [{
      name: "span",
      attributes: {
        style: Object.create(null)
      },
      value: e
    }]
  });
}
function setFirstUnsplittable(e) {
  const t = e[ls]();
  if (null === t[$n].firstUnsplittable) {
    t[$n].firstUnsplittable = e;
    t[$n].noLayoutFailure = !0;
  }
}
function unsetFirstUnsplittable(e) {
  const t = e[ls]();
  t[$n].firstUnsplittable === e && (t[$n].noLayoutFailure = !1);
}
function handleBreak(e) {
  if (e[$n]) return !1;
  e[$n] = Object.create(null);
  if ("auto" === e.targetType) return !1;
  const t = e[ls]();
  let a = null;
  if (e.target) {
    a = t[_s](e.target, e[cs]());
    if (!a) return !1;
    a = a[0];
  }
  const {
    currentPageArea: r,
    currentContentArea: i
  } = t[$n];
  if ("pageArea" === e.targetType) {
    a instanceof PageArea || (a = null);
    if (e.startNew) {
      e[$n].target = a || r;
      return !0;
    }
    if (a && a !== r) {
      e[$n].target = a;
      return !0;
    }
    return !1;
  }
  a instanceof ContentArea || (a = null);
  const n = a && a[cs]();
  let s,
    o = n;
  if (e.startNew) {
    if (a) {
      const e = n.contentArea.children,
        t = e.indexOf(i),
        r = e.indexOf(a);
      -1 !== t && t < r && (o = null);
      s = r - 1;
    } else s = r.contentArea.children.indexOf(i);
  } else {
    if (!a || a === i) return !1;
    s = n.contentArea.children.indexOf(a) - 1;
    o = n === r ? null : n;
  }
  e[$n].target = o;
  e[$n].index = s;
  return !0;
}
function handleOverflow(e, t, a) {
  const r = e[ls](),
    i = r[$n].noLayoutFailure,
    n = t[os];
  t[os] = () => e;
  r[$n].noLayoutFailure = !0;
  const s = t[zs](a);
  e[En](s.html, s.bbox);
  r[$n].noLayoutFailure = i;
  t[os] = n;
}
class AppearanceFilter extends StringObject {
  constructor(e) {
    super(Mo, "appearanceFilter");
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Arc extends XFAObject {
  constructor(e) {
    super(Mo, "arc", !0);
    this.circular = getInteger({
      data: e.circular,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.hand = getStringOption(e.hand, ["even", "left", "right"]);
    this.id = e.id || "";
    this.startAngle = getFloat({
      data: e.startAngle,
      defaultValue: 0,
      validate: e => !0
    });
    this.sweepAngle = getFloat({
      data: e.sweepAngle,
      defaultValue: 360,
      validate: e => !0
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.edge = null;
    this.fill = null;
  }
  [zs]() {
    const e = this.edge || new Edge({}),
      t = e[Gs](),
      a = Object.create(null);
    "visible" === this.fill?.presence ? Object.assign(a, this.fill[Gs]()) : a.fill = "transparent";
    a.strokeWidth = measureToString("visible" === e.presence ? e.thickness : 0);
    a.stroke = t.color;
    let r;
    const i = {
      xmlns: Do,
      style: {
        width: "100%",
        height: "100%",
        overflow: "visible"
      }
    };
    if (360 === this.sweepAngle) r = {
      name: "ellipse",
      attributes: {
        xmlns: Do,
        cx: "50%",
        cy: "50%",
        rx: "50%",
        ry: "50%",
        style: a
      }
    };else {
      const e = this.startAngle * Math.PI / 180,
        t = this.sweepAngle * Math.PI / 180,
        n = this.sweepAngle > 180 ? 1 : 0,
        [s, o, c, l] = [50 * (1 + Math.cos(e)), 50 * (1 - Math.sin(e)), 50 * (1 + Math.cos(e + t)), 50 * (1 - Math.sin(e + t))];
      r = {
        name: "path",
        attributes: {
          xmlns: Do,
          d: `M ${s} ${o} A 50 50 0 ${n} 0 ${c} ${l}`,
          vectorEffect: "non-scaling-stroke",
          style: a
        }
      };
      Object.assign(i, {
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none"
      });
    }
    const n = {
      name: "svg",
      children: [r],
      attributes: i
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
      children: [n]
    });
    n.attributes.style.position = "absolute";
    return HTMLResult.success(n);
  }
}
class Area extends XFAObject {
  constructor(e) {
    super(Mo, "area", !0);
    this.colSpan = getInteger({
      data: e.colSpan,
      defaultValue: 1,
      validate: e => e >= 1 || -1 === e
    });
    this.id = e.id || "";
    this.name = e.name || "";
    this.relevant = getRelevant(e.relevant);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.x = getMeasurement(e.x, "0pt");
    this.y = getMeasurement(e.y, "0pt");
    this.desc = null;
    this.extras = null;
    this.area = new XFAObjectArray();
    this.draw = new XFAObjectArray();
    this.exObject = new XFAObjectArray();
    this.exclGroup = new XFAObjectArray();
    this.field = new XFAObjectArray();
    this.subform = new XFAObjectArray();
    this.subformSet = new XFAObjectArray();
  }
  *[ns]() {
    yield* getContainedChildren(this);
  }
  [As]() {
    return !0;
  }
  [ms]() {
    return !0;
  }
  [En](e, t) {
    const [a, r, i, n] = t;
    this[$n].width = Math.max(this[$n].width, a + i);
    this[$n].height = Math.max(this[$n].height, r + n);
    this[$n].children.push(e);
  }
  [Yn]() {
    return this[$n].availableSpace;
  }
  [zs](e) {
    const t = toStyle(this, "position"),
      a = {
        style: t,
        id: this[Vs],
        class: ["xfaArea"]
      };
    isPrintOnly(this) && a.class.push("xfaPrintOnly");
    this.name && (a.xfaName = this.name);
    const r = [];
    this[$n] = {
      children: r,
      width: 0,
      height: 0,
      availableSpace: e
    };
    const i = this[Ln]({
      filter: new Set(["area", "draw", "field", "exclGroup", "subform", "subformSet"]),
      include: !0
    });
    if (!i.success) {
      if (i.isBreak()) return i;
      delete this[$n];
      return HTMLResult.FAILURE;
    }
    t.width = measureToString(this[$n].width);
    t.height = measureToString(this[$n].height);
    const n = {
        name: "div",
        attributes: a,
        children: r
      },
      s = [this.x, this.y, this[$n].width, this[$n].height];
    delete this[$n];
    return HTMLResult.success(n, s);
  }
}
class Assist extends XFAObject {
  constructor(e) {
    super(Mo, "assist", !0);
    this.id = e.id || "";
    this.role = e.role || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.speak = null;
    this.toolTip = null;
  }
  [zs]() {
    return this.toolTip?.[Hn] || null;
  }
}
class Barcode extends XFAObject {
  constructor(e) {
    super(Mo, "barcode", !0);
    this.charEncoding = getKeyword({
      data: e.charEncoding ? e.charEncoding.toLowerCase() : "",
      defaultValue: "",
      validate: e => ["utf-8", "big-five", "fontspecific", "gbk", "gb-18030", "gb-2312", "ksc-5601", "none", "shift-jis", "ucs-2", "utf-16"].includes(e) || e.match(/iso-8859-\d{2}/)
    });
    this.checksum = getStringOption(e.checksum, ["none", "1mod10", "1mod10_1mod11", "2mod10", "auto"]);
    this.dataColumnCount = getInteger({
      data: e.dataColumnCount,
      defaultValue: -1,
      validate: e => e >= 0
    });
    this.dataLength = getInteger({
      data: e.dataLength,
      defaultValue: -1,
      validate: e => e >= 0
    });
    this.dataPrep = getStringOption(e.dataPrep, ["none", "flateCompress"]);
    this.dataRowCount = getInteger({
      data: e.dataRowCount,
      defaultValue: -1,
      validate: e => e >= 0
    });
    this.endChar = e.endChar || "";
    this.errorCorrectionLevel = getInteger({
      data: e.errorCorrectionLevel,
      defaultValue: -1,
      validate: e => e >= 0 && e <= 8
    });
    this.id = e.id || "";
    this.moduleHeight = getMeasurement(e.moduleHeight, "5mm");
    this.moduleWidth = getMeasurement(e.moduleWidth, "0.25mm");
    this.printCheckDigit = getInteger({
      data: e.printCheckDigit,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.rowColumnRatio = getRatio(e.rowColumnRatio);
    this.startChar = e.startChar || "";
    this.textLocation = getStringOption(e.textLocation, ["below", "above", "aboveEmbedded", "belowEmbedded", "none"]);
    this.truncate = getInteger({
      data: e.truncate,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.type = getStringOption(e.type ? e.type.toLowerCase() : "", ["aztec", "codabar", "code2of5industrial", "code2of5interleaved", "code2of5matrix", "code2of5standard", "code3of9", "code3of9extended", "code11", "code49", "code93", "code128", "code128a", "code128b", "code128c", "code128sscc", "datamatrix", "ean8", "ean8add2", "ean8add5", "ean13", "ean13add2", "ean13add5", "ean13pwcd", "fim", "logmars", "maxicode", "msi", "pdf417", "pdf417macro", "plessey", "postauscust2", "postauscust3", "postausreplypaid", "postausstandard", "postukrm4scc", "postusdpbc", "postusimb", "postusstandard", "postus5zip", "qrcode", "rfid", "rss14", "rss14expanded", "rss14limited", "rss14stacked", "rss14stackedomni", "rss14truncated", "telepen", "ucc128", "ucc128random", "ucc128sscc", "upca", "upcaadd2", "upcaadd5", "upcapwcd", "upce", "upceadd2", "upceadd5", "upcean2", "upcean5", "upsmaxicode"]);
    this.upsMode = getStringOption(e.upsMode, ["usCarrier", "internationalCarrier", "secureSymbol", "standardSymbol"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.wideNarrowRatio = getRatio(e.wideNarrowRatio);
    this.encrypt = null;
    this.extras = null;
  }
}
class Bind extends XFAObject {
  constructor(e) {
    super(Mo, "bind", !0);
    this.match = getStringOption(e.match, ["once", "dataRef", "global", "none"]);
    this.ref = e.ref || "";
    this.picture = null;
  }
}
class BindItems extends XFAObject {
  constructor(e) {
    super(Mo, "bindItems");
    this.connection = e.connection || "";
    this.labelRef = e.labelRef || "";
    this.ref = e.ref || "";
    this.valueRef = e.valueRef || "";
  }
}
class Bookend extends XFAObject {
  constructor(e) {
    super(Mo, "bookend");
    this.id = e.id || "";
    this.leader = e.leader || "";
    this.trailer = e.trailer || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class BooleanElement extends Option01 {
  constructor(e) {
    super(Mo, "boolean");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [zs](e) {
    return valueToHtml(1 === this[Hn] ? "1" : "0");
  }
}
class Border extends XFAObject {
  constructor(e) {
    super(Mo, "border", !0);
    this.break = getStringOption(e.break, ["close", "open"]);
    this.hand = getStringOption(e.hand, ["even", "left", "right"]);
    this.id = e.id || "";
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.relevant = getRelevant(e.relevant);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.corner = new XFAObjectArray(4);
    this.edge = new XFAObjectArray(4);
    this.extras = null;
    this.fill = null;
    this.margin = null;
  }
  [as]() {
    if (!this[$n]) {
      const e = this.edge.children.slice();
      if (e.length < 4) {
        const t = e.at(-1) || new Edge({});
        for (let a = e.length; a < 4; a++) e.push(t);
      }
      const t = e.map(e => e.thickness),
        a = [0, 0, 0, 0];
      if (this.margin) {
        a[0] = this.margin.topInset;
        a[1] = this.margin.rightInset;
        a[2] = this.margin.bottomInset;
        a[3] = this.margin.leftInset;
      }
      this[$n] = {
        widths: t,
        insets: a,
        edges: e
      };
    }
    return this[$n];
  }
  [Gs]() {
    const {
        edges: e
      } = this[as](),
      t = e.map(e => {
        const t = e[Gs]();
        t.color ||= "#000000";
        return t;
      }),
      a = Object.create(null);
    this.margin && Object.assign(a, this.margin[Gs]());
    "visible" === this.fill?.presence && Object.assign(a, this.fill[Gs]());
    if (this.corner.children.some(e => 0 !== e.radius)) {
      const e = this.corner.children.map(e => e[Gs]());
      if (2 === e.length || 3 === e.length) {
        const t = e.at(-1);
        for (let a = e.length; a < 4; a++) e.push(t);
      }
      a.borderRadius = e.map(e => e.radius).join(" ");
    }
    switch (this.presence) {
      case "invisible":
      case "hidden":
        a.borderStyle = "";
        break;
      case "inactive":
        a.borderStyle = "none";
        break;
      default:
        a.borderStyle = t.map(e => e.style).join(" ");
    }
    a.borderWidth = t.map(e => e.width).join(" ");
    a.borderColor = t.map(e => e.color).join(" ");
    return a;
  }
}
class Break extends XFAObject {
  constructor(e) {
    super(Mo, "break", !0);
    this.after = getStringOption(e.after, ["auto", "contentArea", "pageArea", "pageEven", "pageOdd"]);
    this.afterTarget = e.afterTarget || "";
    this.before = getStringOption(e.before, ["auto", "contentArea", "pageArea", "pageEven", "pageOdd"]);
    this.beforeTarget = e.beforeTarget || "";
    this.bookendLeader = e.bookendLeader || "";
    this.bookendTrailer = e.bookendTrailer || "";
    this.id = e.id || "";
    this.overflowLeader = e.overflowLeader || "";
    this.overflowTarget = e.overflowTarget || "";
    this.overflowTrailer = e.overflowTrailer || "";
    this.startNew = getInteger({
      data: e.startNew,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
  }
}
class BreakAfter extends XFAObject {
  constructor(e) {
    super(Mo, "breakAfter", !0);
    this.id = e.id || "";
    this.leader = e.leader || "";
    this.startNew = getInteger({
      data: e.startNew,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.target = e.target || "";
    this.targetType = getStringOption(e.targetType, ["auto", "contentArea", "pageArea"]);
    this.trailer = e.trailer || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.script = null;
  }
}
class BreakBefore extends XFAObject {
  constructor(e) {
    super(Mo, "breakBefore", !0);
    this.id = e.id || "";
    this.leader = e.leader || "";
    this.startNew = getInteger({
      data: e.startNew,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.target = e.target || "";
    this.targetType = getStringOption(e.targetType, ["auto", "contentArea", "pageArea"]);
    this.trailer = e.trailer || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.script = null;
  }
  [zs](e) {
    this[$n] = {};
    return HTMLResult.FAILURE;
  }
}
class Button extends XFAObject {
  constructor(e) {
    super(Mo, "button", !0);
    this.highlight = getStringOption(e.highlight, ["inverted", "none", "outline", "push"]);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
  }
  [zs](e) {
    const t = this[cs]()[cs](),
      a = {
        name: "button",
        attributes: {
          id: this[Vs],
          class: ["xfaButton"],
          style: {}
        },
        children: []
      };
    for (const e of t.event.children) {
      if ("click" !== e.activity || !e.script) continue;
      const t = recoverJsURL(e.script[Hn]);
      if (!t) continue;
      const r = fixURL(t.url);
      r && a.children.push({
        name: "a",
        attributes: {
          id: "link" + this[Vs],
          href: r,
          newWindow: t.newWindow,
          class: ["xfaLink"],
          style: {}
        },
        children: []
      });
    }
    return HTMLResult.success(a);
  }
}
class Calculate extends XFAObject {
  constructor(e) {
    super(Mo, "calculate", !0);
    this.id = e.id || "";
    this.override = getStringOption(e.override, ["disabled", "error", "ignore", "warning"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.message = null;
    this.script = null;
  }
}
class Caption extends XFAObject {
  constructor(e) {
    super(Mo, "caption", !0);
    this.id = e.id || "";
    this.placement = getStringOption(e.placement, ["left", "bottom", "inline", "right", "top"]);
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.reserve = Math.ceil(getMeasurement(e.reserve));
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.font = null;
    this.margin = null;
    this.para = null;
    this.value = null;
  }
  [Xs](e) {
    _setValue(this, e);
  }
  [as](e) {
    if (!this[$n]) {
      let {
        width: t,
        height: a
      } = e;
      switch (this.placement) {
        case "left":
        case "right":
        case "inline":
          t = this.reserve <= 0 ? t : this.reserve;
          break;
        case "top":
        case "bottom":
          a = this.reserve <= 0 ? a : this.reserve;
      }
      this[$n] = layoutNode(this, {
        width: t,
        height: a
      });
    }
    return this[$n];
  }
  [zs](e) {
    if (!this.value) return HTMLResult.EMPTY;
    this[Rs]();
    const t = this.value[zs](e).html;
    if (!t) {
      this[Bs]();
      return HTMLResult.EMPTY;
    }
    const a = this.reserve;
    if (this.reserve <= 0) {
      const {
        w: t,
        h: a
      } = this[as](e);
      switch (this.placement) {
        case "left":
        case "right":
        case "inline":
          this.reserve = t;
          break;
        case "top":
        case "bottom":
          this.reserve = a;
      }
    }
    const r = [];
    "string" == typeof t ? r.push({
      name: "#text",
      value: t
    }) : r.push(t);
    const i = toStyle(this, "font", "margin", "visibility");
    switch (this.placement) {
      case "left":
      case "right":
        this.reserve > 0 && (i.width = measureToString(this.reserve));
        break;
      case "top":
      case "bottom":
        this.reserve > 0 && (i.height = measureToString(this.reserve));
    }
    setPara(this, null, t);
    this[Bs]();
    this.reserve = a;
    return HTMLResult.success({
      name: "div",
      attributes: {
        style: i,
        class: ["xfaCaption"]
      },
      children: r
    });
  }
}
class Certificate extends StringObject {
  constructor(e) {
    super(Mo, "certificate");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Certificates extends XFAObject {
  constructor(e) {
    super(Mo, "certificates", !0);
    this.credentialServerPolicy = getStringOption(e.credentialServerPolicy, ["optional", "required"]);
    this.id = e.id || "";
    this.url = e.url || "";
    this.urlPolicy = e.urlPolicy || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.encryption = null;
    this.issuers = null;
    this.keyUsage = null;
    this.oids = null;
    this.signing = null;
    this.subjectDNs = null;
  }
}
class CheckButton extends XFAObject {
  constructor(e) {
    super(Mo, "checkButton", !0);
    this.id = e.id || "";
    this.mark = getStringOption(e.mark, ["default", "check", "circle", "cross", "diamond", "square", "star"]);
    this.shape = getStringOption(e.shape, ["square", "round"]);
    this.size = getMeasurement(e.size, "10pt");
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.border = null;
    this.extras = null;
    this.margin = null;
  }
  [zs](e) {
    const t = toStyle(this, "margin"),
      a = measureToString(this.size);
    t.width = t.height = a;
    let r, i, n;
    const s = this[cs]()[cs](),
      o = s.items.children.length && s.items.children[0][zs]().html || [],
      c = {
        on: (void 0 !== o[0] ? o[0] : "on").toString(),
        off: (void 0 !== o[1] ? o[1] : "off").toString()
      },
      l = (s.value?.[Hs]() || "off") === c.on || void 0,
      h = s[os](),
      u = s[Vs];
    let d;
    if (h instanceof ExclGroup) {
      n = h[Vs];
      r = "radio";
      i = "xfaRadio";
      d = h[Wn]?.[Vs] || h[Vs];
    } else {
      r = "checkbox";
      i = "xfaCheckbox";
      d = s[Wn]?.[Vs] || s[Vs];
    }
    const f = {
      name: "input",
      attributes: {
        class: [i],
        style: t,
        fieldId: u,
        dataId: d,
        type: r,
        checked: l,
        xfaOn: c.on,
        xfaOff: c.off,
        "aria-label": ariaLabel(s),
        "aria-required": !1
      }
    };
    n && (f.attributes.name = n);
    if (isRequired(s)) {
      f.attributes["aria-required"] = !0;
      f.attributes.required = !0;
    }
    return HTMLResult.success({
      name: "label",
      attributes: {
        class: ["xfaLabel"]
      },
      children: [f]
    });
  }
}
class ChoiceList extends XFAObject {
  constructor(e) {
    super(Mo, "choiceList", !0);
    this.commitOn = getStringOption(e.commitOn, ["select", "exit"]);
    this.id = e.id || "";
    this.open = getStringOption(e.open, ["userControl", "always", "multiSelect", "onEntry"]);
    this.textEntry = getInteger({
      data: e.textEntry,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.border = null;
    this.extras = null;
    this.margin = null;
  }
  [zs](e) {
    const t = toStyle(this, "border", "margin"),
      a = this[cs]()[cs](),
      r = {
        fontSize: `calc(${a.font?.size || 10}px * var(--total-scale-factor))`
      },
      i = [];
    if (a.items.children.length > 0) {
      const e = a.items;
      let t = 0,
        n = 0;
      if (2 === e.children.length) {
        t = e.children[0].save;
        n = 1 - t;
      }
      const s = e.children[t][zs]().html,
        o = e.children[n][zs]().html;
      let c = !1;
      const l = a.value?.[Hs]() || "";
      for (let e = 0, t = s.length; e < t; e++) {
        const t = {
          name: "option",
          attributes: {
            value: o[e] || s[e],
            style: r
          },
          value: s[e]
        };
        o[e] === l && (t.attributes.selected = c = !0);
        i.push(t);
      }
      c || i.splice(0, 0, {
        name: "option",
        attributes: {
          hidden: !0,
          selected: !0
        },
        value: " "
      });
    }
    const n = {
      class: ["xfaSelect"],
      fieldId: a[Vs],
      dataId: a[Wn]?.[Vs] || a[Vs],
      style: t,
      "aria-label": ariaLabel(a),
      "aria-required": !1
    };
    if (isRequired(a)) {
      n["aria-required"] = !0;
      n.required = !0;
    }
    "multiSelect" === this.open && (n.multiple = !0);
    return HTMLResult.success({
      name: "label",
      attributes: {
        class: ["xfaLabel"]
      },
      children: [{
        name: "select",
        children: i,
        attributes: n
      }]
    });
  }
}
class Color extends XFAObject {
  constructor(e) {
    super(Mo, "color", !0);
    this.cSpace = getStringOption(e.cSpace, ["SRGB"]);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.value = e.value ? function getColor(e, t = [0, 0, 0]) {
      let [a, r, i] = t;
      if (!e) return {
        r: a,
        g: r,
        b: i
      };
      const n = e.split(",", 3).map(e => MathClamp(parseInt(e.trim(), 10), 0, 255)).map(e => isNaN(e) ? 0 : e);
      if (n.length < 3) return {
        r: a,
        g: r,
        b: i
      };
      [a, r, i] = n;
      return {
        r: a,
        g: r,
        b: i
      };
    }(e.value) : "";
    this.extras = null;
  }
  [us]() {
    return !1;
  }
  [Gs]() {
    return this.value ? Util.makeHexColor(this.value.r, this.value.g, this.value.b) : null;
  }
}
class Comb extends XFAObject {
  constructor(e) {
    super(Mo, "comb");
    this.id = e.id || "";
    this.numberOfCells = getInteger({
      data: e.numberOfCells,
      defaultValue: 0,
      validate: e => e >= 0
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Connect extends XFAObject {
  constructor(e) {
    super(Mo, "connect", !0);
    this.connection = e.connection || "";
    this.id = e.id || "";
    this.ref = e.ref || "";
    this.usage = getStringOption(e.usage, ["exportAndImport", "exportOnly", "importOnly"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.picture = null;
  }
}
class ContentArea extends XFAObject {
  constructor(e) {
    super(Mo, "contentArea", !0);
    this.h = getMeasurement(e.h);
    this.id = e.id || "";
    this.name = e.name || "";
    this.relevant = getRelevant(e.relevant);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.w = getMeasurement(e.w);
    this.x = getMeasurement(e.x, "0pt");
    this.y = getMeasurement(e.y, "0pt");
    this.desc = null;
    this.extras = null;
  }
  [zs](e) {
    const t = {
        left: measureToString(this.x),
        top: measureToString(this.y),
        width: measureToString(this.w),
        height: measureToString(this.h)
      },
      a = ["xfaContentarea"];
    isPrintOnly(this) && a.push("xfaPrintOnly");
    return HTMLResult.success({
      name: "div",
      children: [],
      attributes: {
        style: t,
        class: a,
        id: this[Vs]
      }
    });
  }
}
class Corner extends XFAObject {
  constructor(e) {
    super(Mo, "corner", !0);
    this.id = e.id || "";
    this.inverted = getInteger({
      data: e.inverted,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.join = getStringOption(e.join, ["square", "round"]);
    this.presence = getStringOption(e.presence, ["visible", "hidden", "inactive", "invisible"]);
    this.radius = getMeasurement(e.radius);
    this.stroke = getStringOption(e.stroke, ["solid", "dashDot", "dashDotDot", "dashed", "dotted", "embossed", "etched", "lowered", "raised"]);
    this.thickness = getMeasurement(e.thickness, "0.5pt");
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.color = null;
    this.extras = null;
  }
  [Gs]() {
    const e = toStyle(this, "visibility");
    e.radius = measureToString("square" === this.join ? 0 : this.radius);
    return e;
  }
}
class DateElement extends ContentObject {
  constructor(e) {
    super(Mo, "date");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [Gn]() {
    const e = this[Hn].trim();
    this[Hn] = e ? new Date(e) : null;
  }
  [zs](e) {
    return valueToHtml(this[Hn] ? this[Hn].toString() : "");
  }
}
class DateTime extends ContentObject {
  constructor(e) {
    super(Mo, "dateTime");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [Gn]() {
    const e = this[Hn].trim();
    this[Hn] = e ? new Date(e) : null;
  }
  [zs](e) {
    return valueToHtml(this[Hn] ? this[Hn].toString() : "");
  }
}
class DateTimeEdit extends XFAObject {
  constructor(e) {
    super(Mo, "dateTimeEdit", !0);
    this.hScrollPolicy = getStringOption(e.hScrollPolicy, ["auto", "off", "on"]);
    this.id = e.id || "";
    this.picker = getStringOption(e.picker, ["host", "none"]);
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
class Decimal extends ContentObject {
  constructor(e) {
    super(Mo, "decimal");
    this.fracDigits = getInteger({
      data: e.fracDigits,
      defaultValue: 2,
      validate: e => !0
    });
    this.id = e.id || "";
    this.leadDigits = getInteger({
      data: e.leadDigits,
      defaultValue: -1,
      validate: e => !0
    });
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
class DefaultUi extends XFAObject {
  constructor(e) {
    super(Mo, "defaultUi", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
  }
}