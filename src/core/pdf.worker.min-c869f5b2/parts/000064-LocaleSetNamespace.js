class LocaleSetNamespace {
  static [Ks](e, t) {
    if (LocaleSetNamespace.hasOwnProperty(e)) return LocaleSetNamespace[e](t);
  }
  static calendarSymbols(e) {
    return new CalendarSymbols(e);
  }
  static currencySymbol(e) {
    return new CurrencySymbol(e);
  }
  static currencySymbols(e) {
    return new CurrencySymbols(e);
  }
  static datePattern(e) {
    return new DatePattern(e);
  }
  static datePatterns(e) {
    return new DatePatterns(e);
  }
  static dateTimeSymbols(e) {
    return new DateTimeSymbols(e);
  }
  static day(e) {
    return new Day(e);
  }
  static dayNames(e) {
    return new DayNames(e);
  }
  static era(e) {
    return new Era(e);
  }
  static eraNames(e) {
    return new EraNames(e);
  }
  static locale(e) {
    return new locale_set_Locale(e);
  }
  static localeSet(e) {
    return new locale_set_LocaleSet(e);
  }
  static meridiem(e) {
    return new Meridiem(e);
  }
  static meridiemNames(e) {
    return new MeridiemNames(e);
  }
  static month(e) {
    return new Month(e);
  }
  static monthNames(e) {
    return new MonthNames(e);
  }
  static numberPattern(e) {
    return new NumberPattern(e);
  }
  static numberPatterns(e) {
    return new NumberPatterns(e);
  }
  static numberSymbol(e) {
    return new NumberSymbol(e);
  }
  static numberSymbols(e) {
    return new NumberSymbols(e);
  }
  static timePattern(e) {
    return new TimePattern(e);
  }
  static timePatterns(e) {
    return new TimePatterns(e);
  }
  static typeFace(e) {
    return new TypeFace(e);
  }
  static typeFaces(e) {
    return new TypeFaces(e);
  }
}
const Uo = Js.signature.id;
class signature_Signature extends XFAObject {
  constructor(e) {
    super(Uo, "signature", !0);
  }
}
class SignatureNamespace {
  static [Ks](e, t) {
    if (SignatureNamespace.hasOwnProperty(e)) return SignatureNamespace[e](t);
  }
  static signature(e) {
    return new signature_Signature(e);
  }
}
const Xo = Js.stylesheet.id;
class Stylesheet extends XFAObject {
  constructor(e) {
    super(Xo, "stylesheet", !0);
  }
}
class StylesheetNamespace {
  static [Ks](e, t) {
    if (StylesheetNamespace.hasOwnProperty(e)) return StylesheetNamespace[e](t);
  }
  static stylesheet(e) {
    return new Stylesheet(e);
  }
}
const qo = Js.xdp.id;
class xdp_Xdp extends XFAObject {
  constructor(e) {
    super(qo, "xdp", !0);
    this.uuid = e.uuid || "";
    this.timeStamp = e.timeStamp || "";
    this.config = null;
    this.connectionSet = null;
    this.datasets = null;
    this.localeSet = null;
    this.stylesheet = new XFAObjectArray();
    this.template = null;
  }
  [Os](e) {
    const t = Js[e[Fs]];
    return t && e[vs] === t.id;
  }
}
class XdpNamespace {
  static [Ks](e, t) {
    if (XdpNamespace.hasOwnProperty(e)) return XdpNamespace[e](t);
  }
  static xdp(e) {
    return new xdp_Xdp(e);
  }
}
const Ho = Js.xhtml.id,
  Wo = Symbol(),
  zo = new Set(["color", "font", "font-family", "font-size", "font-stretch", "font-style", "font-weight", "margin", "margin-bottom", "margin-left", "margin-right", "margin-top", "letter-spacing", "line-height", "orphans", "page-break-after", "page-break-before", "page-break-inside", "tab-interval", "tab-stop", "text-align", "text-decoration", "text-indent", "vertical-align", "widows", "kerning-mode", "xfa-font-horizontal-scale", "xfa-font-vertical-scale", "xfa-spacerun", "xfa-tab-stops"]),
  $o = new Map([["page-break-after", "breakAfter"], ["page-break-before", "breakBefore"], ["page-break-inside", "breakInside"], ["kerning-mode", e => "none" === e ? "none" : "normal"], ["xfa-font-horizontal-scale", e => `scaleX(${Math.max(0, parseInt(e) / 100).toFixed(2)})`], ["xfa-font-vertical-scale", e => `scaleY(${Math.max(0, parseInt(e) / 100).toFixed(2)})`], ["xfa-spacerun", ""], ["xfa-tab-stops", ""], ["font-size", (e, t) => measureToString(.99 * (e = t.fontSize = Math.abs(getMeasurement(e))))], ["letter-spacing", e => measureToString(getMeasurement(e))], ["line-height", e => measureToString(getMeasurement(e))], ["margin", e => measureToString(getMeasurement(e))], ["margin-bottom", e => measureToString(getMeasurement(e))], ["margin-left", e => measureToString(getMeasurement(e))], ["margin-right", e => measureToString(getMeasurement(e))], ["margin-top", e => measureToString(getMeasurement(e))], ["text-indent", e => measureToString(getMeasurement(e))], ["font-family", e => e], ["vertical-align", e => measureToString(getMeasurement(e))]]),
  Go = /\s+/g,
  Vo = /[\r\n]+/g,
  Ko = /\r\n?/g;
function mapStyle(e, t, a) {
  const r = Object.create(null);
  if (!e) return r;
  const i = Object.create(null);
  for (const [t, a] of e.split(";").map(e => e.split(":", 2))) {
    const e = $o.get(t);
    if ("" === e) continue;
    let n = a;
    e && (n = "string" == typeof e ? e : e(a, i));
    t.endsWith("scale") ? r.transform = r.transform ? `${r[t]} ${n}` : n : r[t.replaceAll(/-([a-zA-Z])/g, (e, t) => t.toUpperCase())] = n;
  }
  r.fontFamily && setFontFamily({
    typeface: r.fontFamily,
    weight: r.fontWeight || "normal",
    posture: r.fontStyle || "normal",
    size: i.fontSize || 0
  }, t, t[hs].fontFinder, r);
  if (a && r.verticalAlign && "0px" !== r.verticalAlign && r.fontSize) {
    const e = .583,
      t = .333,
      a = getMeasurement(r.fontSize);
    r.fontSize = measureToString(a * e);
    r.verticalAlign = measureToString(Math.sign(getMeasurement(r.verticalAlign)) * a * t);
  }
  a && r.fontSize && (r.fontSize = `calc(${r.fontSize} * var(--total-scale-factor))`);
  fixTextIndent(r);
  return r;
}
const Jo = new Set(["body", "html"]);
class XhtmlObject extends XmlObject {
  constructor(e, t) {
    super(Ho, t);
    this[Wo] = !1;
    this.style = e.style || "";
  }
  [_n](e) {
    super[_n](e);
    this.style = function checkStyle(e) {
      return e.style ? e.style.split(";").filter(e => !!e.trim()).map(e => e.split(":", 2).map(e => e.trim())).filter(([t, a]) => {
        "font-family" === t && e[hs].usedTypefaces.add(a);
        return zo.has(t);
      }).map(e => e.join(":")).join(";") : "";
    }(this);
  }
  [Nn]() {
    return !Jo.has(this[Fs]);
  }
  [Ms](e, t = !1) {
    if (t) this[Wo] = !0;else {
      e = e.replaceAll(Vo, "");
      this.style.includes("xfa-spacerun:yes") || (e = e.replaceAll(Go, " "));
    }
    e && (this[Hn] += e);
  }
  [Ds](e, t = !0) {
    const a = Object.create(null),
      r = {
        top: NaN,
        bottom: NaN,
        left: NaN,
        right: NaN
      };
    let i = null;
    for (const [e, t] of this.style.split(";").map(e => e.split(":", 2))) switch (e) {
      case "font-family":
        a.typeface = stripQuotes(t);
        break;
      case "font-size":
        a.size = getMeasurement(t);
        break;
      case "font-weight":
        a.weight = t;
        break;
      case "font-style":
        a.posture = t;
        break;
      case "letter-spacing":
        a.letterSpacing = getMeasurement(t);
        break;
      case "margin":
        const e = t.split(/ \t/).map(e => getMeasurement(e));
        switch (e.length) {
          case 1:
            r.top = r.bottom = r.left = r.right = e[0];
            break;
          case 2:
            r.top = r.bottom = e[0];
            r.left = r.right = e[1];
            break;
          case 3:
            r.top = e[0];
            r.bottom = e[2];
            r.left = r.right = e[1];
            break;
          case 4:
            r.top = e[0];
            r.left = e[1];
            r.bottom = e[2];
            r.right = e[3];
        }
        break;
      case "margin-top":
        r.top = getMeasurement(t);
        break;
      case "margin-bottom":
        r.bottom = getMeasurement(t);
        break;
      case "margin-left":
        r.left = getMeasurement(t);
        break;
      case "margin-right":
        r.right = getMeasurement(t);
        break;
      case "line-height":
        i = getMeasurement(t);
    }
    e.pushData(a, r, i);
    if (this[Hn]) e.addString(this[Hn]);else for (const t of this[is]()) "#text" !== t[Fs] ? t[Ds](e) : e.addString(t[Hn]);
    t && e.popFont();
  }
  [zs](e) {
    const t = [];
    this[$n] = {
      children: t
    };
    this[Ln]({});
    if (0 === t.length && !this[Hn]) return HTMLResult.EMPTY;
    let a;
    a = this[Wo] ? this[Hn] ? this[Hn].replaceAll(Ko, "\n") : void 0 : this[Hn] || void 0;
    return HTMLResult.success({
      name: this[Fs],
      attributes: {
        href: this.href,
        style: mapStyle(this.style, this, this[Wo])
      },
      children: t,
      value: a
    });
  }
}
class A extends XhtmlObject {
  constructor(e) {
    super(e, "a");
    this.href = fixURL(e.href) || "";
  }
}
class B extends XhtmlObject {
  constructor(e) {
    super(e, "b");
  }
  [Ds](e) {
    e.pushFont({
      weight: "bold"
    });
    super[Ds](e);
    e.popFont();
  }
}
class Body extends XhtmlObject {
  constructor(e) {
    super(e, "body");
  }
  [zs](e) {
    const t = super[zs](e),
      {
        html: a
      } = t;
    if (!a) return HTMLResult.EMPTY;
    a.name = "div";
    a.attributes.class = ["xfaRich"];
    return t;
  }
}
class Br extends XhtmlObject {
  constructor(e) {
    super(e, "br");
  }
  [Hs]() {
    return "\n";
  }
  [Ds](e) {
    e.addString("\n");
  }
  [zs](e) {
    return HTMLResult.success({
      name: "br"
    });
  }
}
class Html extends XhtmlObject {
  constructor(e) {
    super(e, "html");
  }
  [zs](e) {
    const t = [];
    this[$n] = {
      children: t
    };
    this[Ln]({});
    if (0 === t.length) return HTMLResult.success({
      name: "div",
      attributes: {
        class: ["xfaRich"],
        style: {}
      },
      value: this[Hn] || ""
    });
    if (1 === t.length) {
      const e = t[0];
      if (e.attributes?.class.includes("xfaRich")) return HTMLResult.success(e);
    }
    return HTMLResult.success({
      name: "div",
      attributes: {
        class: ["xfaRich"],
        style: {}
      },
      children: t
    });
  }
}
class I extends XhtmlObject {
  constructor(e) {
    super(e, "i");
  }
  [Ds](e) {
    e.pushFont({
      posture: "italic"
    });
    super[Ds](e);
    e.popFont();
  }
}
class Li extends XhtmlObject {
  constructor(e) {
    super(e, "li");
  }
}
class Ol extends XhtmlObject {
  constructor(e) {
    super(e, "ol");
  }
}
class P extends XhtmlObject {
  constructor(e) {
    super(e, "p");
  }
  [Ds](e) {
    super[Ds](e, !1);
    e.addString("\n");
    e.addPara();
    e.popFont();
  }
  [Hs]() {
    return this[cs]()[is]().at(-1) === this ? super[Hs]() : super[Hs]() + "\n";
  }
}
class Span extends XhtmlObject {
  constructor(e) {
    super(e, "span");
  }
}
class Sub extends XhtmlObject {
  constructor(e) {
    super(e, "sub");
  }
}
class Sup extends XhtmlObject {
  constructor(e) {
    super(e, "sup");
  }
}
class Ul extends XhtmlObject {
  constructor(e) {
    super(e, "ul");
  }
}
class XhtmlNamespace {
  static [Ks](e, t) {
    if (XhtmlNamespace.hasOwnProperty(e)) return XhtmlNamespace[e](t);
  }
  static a(e) {
    return new A(e);
  }
  static b(e) {
    return new B(e);
  }
  static body(e) {
    return new Body(e);
  }
  static br(e) {
    return new Br(e);
  }
  static html(e) {
    return new Html(e);
  }
  static i(e) {
    return new I(e);
  }
  static li(e) {
    return new Li(e);
  }
  static ol(e) {
    return new Ol(e);
  }
  static p(e) {
    return new P(e);
  }
  static span(e) {
    return new Span(e);
  }
  static sub(e) {
    return new Sub(e);
  }
  static sup(e) {
    return new Sup(e);
  }
  static ul(e) {
    return new Ul(e);
  }
}
const Yo = {
  config: ConfigNamespace,
  connection: ConnectionSetNamespace,
  datasets: DatasetsNamespace,
  localeSet: LocaleSetNamespace,
  signature: SignatureNamespace,
  stylesheet: StylesheetNamespace,
  template: TemplateNamespace,
  xdp: XdpNamespace,
  xhtml: XhtmlNamespace
};
class UnknownNamespace {
  constructor(e) {
    this.namespaceId = e;
  }
  [Ks](e, t) {
    return new XmlObject(this.namespaceId, e, t);
  }
}
class Root extends XFAObject {
  constructor(e) {
    super(-1, "root", Object.create(null));
    this.element = null;
    this[ds] = e;
  }
  [Ts](e) {
    this.element = e;
    return !0;
  }
  [Gn]() {
    super[Gn]();
    if (this.element.template instanceof Template) {
      this[ds].set(Es, this.element);
      this.element.template[Ls](this[ds]);
      this.element.template[ds] = this[ds];
    }
  }
}
class Empty extends XFAObject {
  constructor() {
    super(-1, "", Object.create(null));
  }
  [Ts](e) {
    return !1;
  }
}
class Builder {
  constructor(e = null) {
    this._namespaceStack = [];
    this._nsAgnosticLevel = 0;
    this._namespacePrefixes = new Map();
    this._namespaces = new Map();
    this._nextNsId = Math.max(...Object.values(Js).map(({
      id: e
    }) => e));
    this._currentNamespace = e || new UnknownNamespace(++this._nextNsId);
  }
  buildRoot(e) {
    return new Root(e);
  }
  build({
    nsPrefix: e,
    name: t,
    attributes: a,
    namespace: r,
    prefixes: i
  }) {
    const n = null !== r;
    if (n) {
      this._namespaceStack.push(this._currentNamespace);
      this._currentNamespace = this._searchNamespace(r);
    }
    i && this._addNamespacePrefix(i);
    if (a.hasOwnProperty(Is)) {
      const e = Yo.datasets,
        t = a[Is];
      let r = null;
      for (const [a, i] of Object.entries(t)) {
        if (this._getNamespaceToUse(a) === e) {
          r = {
            xfa: i
          };
          break;
        }
      }
      r ? a[Is] = r : delete a[Is];
    }
    const s = this._getNamespaceToUse(e),
      o = s?.[Ks](t, a) || new Empty();
    o[ws]() && this._nsAgnosticLevel++;
    (n || i || o[ws]()) && (o[Un] = {
      hasNamespace: n,
      prefixes: i,
      nsAgnostic: o[ws]()
    });
    return o;
  }
  isNsAgnostic() {
    return this._nsAgnosticLevel > 0;
  }
  _searchNamespace(e) {
    let t = this._namespaces.get(e);
    if (t) return t;
    for (const [a, {
      check: r
    }] of Object.entries(Js)) if (r(e)) {
      t = Yo[a];
      if (t) {
        this._namespaces.set(e, t);
        return t;
      }
      break;
    }
    t = new UnknownNamespace(++this._nextNsId);
    this._namespaces.set(e, t);
    return t;
  }
  _addNamespacePrefix(e) {
    for (const {
      prefix: t,
      value: a
    } of e) {
      const e = this._searchNamespace(a);
      let r = this._namespacePrefixes.get(t);
      if (!r) {
        r = [];
        this._namespacePrefixes.set(t, r);
      }
      r.push(e);
    }
  }
  _getNamespaceToUse(e) {
    if (!e) return this._currentNamespace;
    const t = this._namespacePrefixes.get(e);
    if (t?.length > 0) return t.at(-1);
    warn(`Unknown namespace prefix: ${e}.`);
    return null;
  }
  clean(e) {
    const {
      hasNamespace: t,
      prefixes: a,
      nsAgnostic: r
    } = e;
    t && (this._currentNamespace = this._namespaceStack.pop());
    a && a.forEach(({
      prefix: e
    }) => {
      this._namespacePrefixes.get(e).pop();
    });
    r && this._nsAgnosticLevel--;
  }
}
class XFAParser extends XMLParserBase {
  constructor(e = null, t = !1) {
    super();
    this._builder = new Builder(e);
    this._stack = [];
    this._globalData = {
      usedTypefaces: new Set()
    };
    this._ids = new Map();
    this._current = this._builder.buildRoot(this._ids);
    this._errorCode = Sn;
    this._whiteRegex = /^\s+$/;
    this._nbsps = /\xa0+/g;
    this._richText = t;
  }
  parse(e) {
    this.parseXml(e);
    if (this._errorCode === Sn) {
      this._current[Gn]();
      return this._current.element;
    }
  }
  onText(e) {
    e = e.replace(this._nbsps, e => e.slice(1) + " ");
    this._richText || this._current[Nn]() ? this._current[Ms](e, this._richText) : this._whiteRegex.test(e) || this._current[Ms](e.trim());
  }
  onCdata(e) {
    this._current[Ms](e);
  }
  _mkAttributes(e, t) {
    let a = null,
      r = null;
    const i = Object.create({});
    for (const {
      name: n,
      value: s
    } of e) if ("xmlns" === n) a ? warn(`XFA - multiple namespace definition in <${t}>`) : a = s;else if (n.startsWith("xmlns:")) {
      const e = n.substring(6);
      r ??= [];
      r.push({
        prefix: e,
        value: s
      });
    } else {
      const e = n.indexOf(":");
      if (-1 === e) i[n] = s;else {
        const t = i[Is] ??= Object.create(null),
          [a, r] = [n.slice(0, e), n.slice(e + 1)];
        (t[a] ||= Object.create(null))[r] = s;
      }
    }
    return [a, r, i];
  }
  _getNameAndPrefix(e, t) {
    const a = e.indexOf(":");
    return -1 === a ? [e, null] : [e.substring(a + 1), t ? "" : e.substring(0, a)];
  }
  onBeginElement(e, t, a) {
    const [r, i, n] = this._mkAttributes(t, e),
      [s, o] = this._getNameAndPrefix(e, this._builder.isNsAgnostic()),
      c = this._builder.build({
        nsPrefix: o,
        name: s,
        attributes: n,
        namespace: r,
        prefixes: i
      });
    c[hs] = this._globalData;
    if (a) {
      c[Gn]();
      this._current[Ts](c) && c[js](this._ids);
      c[_n](this._builder);
    } else {
      this._stack.push(this._current);
      this._current = c;
    }
  }
  onEndElement(e) {
    const t = this._current;
    if (t[ps]() && "string" == typeof t[Hn]) {
      const e = new XFAParser();
      e._globalData = this._globalData;
      const a = e.parse(t[Hn]);
      t[Hn] = null;
      t[Ts](a);
    }
    t[Gn]();
    this._current = this._stack.pop();
    this._current[Ts](t) && t[js](this._ids);
    t[_n](this._builder);
  }
  onError(e) {
    this._errorCode = e;
  }
}
class XFAFactory {
  constructor(e) {
    try {
      this.root = new XFAParser().parse(XFAFactory._createDocument(e));
      const t = new Binder(this.root);
      this.form = t.bind();
      this.dataHandler = new DataHandler(this.root, t.getData());
      this.form[hs].template = this.form;
    } catch (e) {
      warn(`XFA - an error occurred during parsing and binding: ${e}`);
    }
  }
  isValid() {
    return !(!this.root || !this.form);
  }
  _createPagesHelper() {
    const e = this.form[Ws]();
    return new Promise((t, a) => {
      const nextIteration = () => {
        try {
          const a = e.next();
          a.done ? t(a.value) : setTimeout(nextIteration, 0);
        } catch (e) {
          a(e);
        }
      };
      setTimeout(nextIteration, 0);
    });
  }
  async _createPages() {
    try {
      this.pages = await this._createPagesHelper();
      this.dims = this.pages.children.map(e => {
        const {
          width: t,
          height: a
        } = e.attributes.style;
        return [0, 0, parseInt(t), parseInt(a)];
      });
    } catch (e) {
      warn(`XFA - an error occurred during layout: ${e}`);
    }
  }
  getBoundingBox(e) {
    return this.dims[e];
  }
  async getNumPages() {
    this.pages || (await this._createPages());
    return this.dims.length;
  }
  setImages(e) {
    this.form[hs].images = e;
  }
  setFonts(e) {
    this.form[hs].fontFinder = new FontFinder(e);
    const t = [];
    for (let e of this.form[hs].usedTypefaces) {
      e = stripQuotes(e);
      this.form[hs].fontFinder.find(e) || t.push(e);
    }
    return t.length > 0 ? t : null;
  }
  appendFonts(e, t) {
    this.form[hs].fontFinder.add(e, t);
  }
  async getPages() {
    this.pages || (await this._createPages());
    const e = this.pages;
    this.pages = null;
    return e;
  }
  serializeData(e) {
    return this.dataHandler.serialize(e);
  }
  static _createDocument(e) {
    return e["/xdp:xdp"] ? Object.values(e).join("") : e["xdp:xdp"];
  }
  static getRichTextAsHtml(e) {
    if (!e || "string" != typeof e) return null;
    try {
      let t = new XFAParser(XhtmlNamespace, !0).parse(e);
      if (!["body", "xhtml"].includes(t[Fs])) {
        const e = XhtmlNamespace.body({});
        e[Pn](t);
        t = e;
      }
      const a = t[zs]();
      if (!a.success) return null;
      const {
          html: r
        } = a,
        {
          attributes: i
        } = r;
      if (i) {
        i.class && (i.class = i.class.filter(e => !e.startsWith("xfa")));
        i.dir = "auto";
      }
      return {
        html: r,
        str: t[Hs]()
      };
    } catch (e) {
      warn(`XFA - an error occurred during parsing of rich text: ${e}`);
    }
    return null;
  }
}
class AnnotationFactory {
  static createGlobals(e) {
    return Promise.all([e.ensureCatalog("acroForm"), e.ensureDoc("xfaDatasets"), e.ensureCatalog("structTreeRoot"), e.ensureCatalog("baseUrl"), e.ensureCatalog("attachments"), e.ensureCatalog("globalColorSpaceCache")]).then(([t, a, r, i, n, s]) => ({
      pdfManager: e,
      acroForm: t instanceof Dict ? t : Dict.empty,
      xfaDatasets: a,
      structTreeRoot: r,
      baseUrl: i,
      attachments: n,
      globalColorSpaceCache: s
    }), e => {
      warn(`createGlobals: "${e}".`);
      return null;
    });
  }
  static async create(e, t, a, r, i, n, s, o) {
    const c = i ? await this._getPageIndex(e, t, a.pdfManager) : null;
    return a.pdfManager.ensure(this, "_create", [e, t, a, r, i, n, s, c, o]);
  }
  static _create(e, t, a, r, i = !1, n = null, s = null, o = null, c = null) {
    const l = e.fetchIfRef(t);
    if (!(l instanceof Dict)) return;
    let h = l.get("Subtype");
    h = h instanceof Name ? h.name : null;
    if (s && !s.has(F[h.toUpperCase()])) return null;
    const {
        acroForm: u,
        pdfManager: d
      } = a,
      f = t instanceof Ref ? t.toString() : `annot_${r.createObjId()}`,
      g = {
        xref: e,
        ref: t,
        dict: l,
        subtype: h,
        id: f,
        annotationGlobals: a,
        collectFields: i,
        orphanFields: n,
        needAppearances: !i && !0 === u.get("NeedAppearances"),
        pageIndex: o,
        evaluatorOptions: d.evaluatorOptions,
        pageRef: c
      };
    switch (h) {
      case "Link":
        return new LinkAnnotation(g);
      case "Text":
        return new TextAnnotation(g);
      case "Widget":
        let e = getInheritableProperty({
          dict: l,
          key: "FT"
        });
        e = e instanceof Name ? e.name : null;
        switch (e) {
          case "Tx":
            return new TextWidgetAnnotation(g);
          case "Btn":
            return new ButtonWidgetAnnotation(g);
          case "Ch":
            return new ChoiceWidgetAnnotation(g);
          case "Sig":
            return new SignatureWidgetAnnotation(g);
        }
        warn(`Unimplemented widget field type "${e}", falling back to base field type.`);
        return new WidgetAnnotation(g);
      case "Popup":
        return new PopupAnnotation(g);
      case "FreeText":
        return new FreeTextAnnotation(g);
      case "Line":
        return new LineAnnotation(g);
      case "Square":
        return new SquareAnnotation(g);
      case "Circle":
        return new CircleAnnotation(g);
      case "PolyLine":
        return new PolylineAnnotation(g);
      case "Polygon":
        return new PolygonAnnotation(g);
      case "Caret":
        return new CaretAnnotation(g);
      case "Ink":
        return new InkAnnotation(g);
      case "Highlight":
        return new HighlightAnnotation(g);
      case "Underline":
        return new UnderlineAnnotation(g);
      case "Squiggly":
        return new SquigglyAnnotation(g);
      case "StrikeOut":
        return new StrikeOutAnnotation(g);
      case "Stamp":
        return new StampAnnotation(g);
      case "FileAttachment":
        return new FileAttachmentAnnotation(g);
      default:
        i || warn(h ? `Unimplemented annotation type "${h}", falling back to base annotation.` : "Annotation is missing the required /Subtype.");
        return new Annotation(g);
    }
  }
  static async _getPageIndex(e, t, a) {
    try {
      const r = await e.fetchIfRefAsync(t);
      if (!(r instanceof Dict)) return -1;
      const i = r.getRaw("P");
      if (i instanceof Ref) try {
        return await a.ensureCatalog("getPageIndex", [i]);
      } catch (e) {
        info(`_getPageIndex -- not a valid page reference: "${e}".`);
      }
      if (r.has("Kids")) return -1;
      const n = await a.ensureDoc("numPages");
      for (let e = 0; e < n; e++) {
        const r = await a.getPage(e),
          i = await a.ensure(r, "annotations");
        for (const a of i) if (a instanceof Ref && isRefsEqual(a, t)) return e;
      }
    } catch (e) {
      warn(`_getPageIndex: "${e}".`);
    }
    return -1;
  }
  static generateImages(e, t, a) {
    if (!a) {
      warn("generateImages: OffscreenCanvas is not supported, cannot save or print some annotations with images.");
      return null;
    }
    let r;
    for (const {
      bitmapId: a,
      bitmap: i
    } of e) if (i) {
      r ||= new Map();
      r.set(a, StampAnnotation.createImage(i, t));
    }
    return r;
  }
  static async saveNewAnnotations(e, t, a, r, i) {
    const n = e.xref;
    let s;
    const o = [],
      {
        isOffscreenCanvasSupported: c
      } = e.options;
    for (const l of a) if (!l.deleted) switch (l.annotationType) {
      case g:
        if (!s) {
          const e = new Dict(n);
          e.setIfName("BaseFont", "Helvetica");
          e.setIfName("Type", "Font");
          e.setIfName("Subtype", "Type1");
          e.setIfName("Encoding", "WinAnsiEncoding");
          s = n.getNewTemporaryRef();
          i.put(s, {
            data: e
          });
        }
        o.push(FreeTextAnnotation.createNewAnnotation(n, l, i, {
          evaluator: e,
          task: t,
          baseFontRef: s
        }));
        break;
      case p:
        l.quadPoints ? o.push(HighlightAnnotation.createNewAnnotation(n, l, i)) : o.push(InkAnnotation.createNewAnnotation(n, l, i));
        break;
      case b:
        o.push(InkAnnotation.createNewAnnotation(n, l, i));
        break;
      case m:
        const a = c ? await r?.get(l.bitmapId) : null;
        if (a?.imageStream) {
          const {
            imageStream: e,
            smaskStream: t
          } = a;
          if (t) {
            const a = n.getNewTemporaryRef();
            i.put(a, {
              data: t
            });
            e.dict.set("SMask", a);
          }
          const r = a.imageRef = n.getNewTemporaryRef();
          i.put(r, {
            data: e
          });
          a.imageStream = a.smaskStream = null;
        }
        o.push(StampAnnotation.createNewAnnotation(n, l, i, {
          image: a
        }));
        break;
      case y:
        o.push(StampAnnotation.createNewAnnotation(n, l, i, {}));
    }
    return {
      annotations: (await Promise.all(o)).flat()
    };
  }
  static async printNewAnnotations(e, t, a, r, i) {
    if (!r) return null;
    const {
        options: n,
        xref: s
      } = t,
      o = [];
    for (const c of r) if (!c.deleted) switch (c.annotationType) {
      case g:
        o.push(FreeTextAnnotation.createNewPrintAnnotation(e, s, c, {
          evaluator: t,
          task: a,
          evaluatorOptions: n
        }));
        break;
      case p:
        c.quadPoints ? o.push(HighlightAnnotation.createNewPrintAnnotation(e, s, c, {
          evaluatorOptions: n
        })) : o.push(InkAnnotation.createNewPrintAnnotation(e, s, c, {
          evaluatorOptions: n
        }));
        break;
      case b:
        o.push(InkAnnotation.createNewPrintAnnotation(e, s, c, {
          evaluatorOptions: n
        }));
        break;
      case m:
        const r = n.isOffscreenCanvasSupported ? await i?.get(c.bitmapId) : null;
        if (r?.imageStream) {
          const {
            imageStream: e,
            smaskStream: t
          } = r;
          t && e.dict.set("SMask", t);
          r.imageRef = new JpegStream(e, e.length);
          r.imageStream = r.smaskStream = null;
        }
        o.push(StampAnnotation.createNewPrintAnnotation(e, s, c, {
          image: r,
          evaluatorOptions: n
        }));
        break;
      case y:
        o.push(StampAnnotation.createNewPrintAnnotation(e, s, c, {
          evaluatorOptions: n
        }));
    }
    return Promise.all(o);
  }
}
function getRgbColor(e, t = new Uint8ClampedArray(3)) {
  if (!Array.isArray(e)) return t;
  const a = t || new Uint8ClampedArray(3);
  switch (e.length) {
    case 0:
      return null;
    case 1:
      ColorSpaceUtils.gray.getRgbItem(e, 0, a, 0);
      return a;
    case 3:
      ColorSpaceUtils.rgb.getRgbItem(e, 0, a, 0);
      return a;
    case 4:
      ColorSpaceUtils.cmyk.getRgbItem(e, 0, a, 0);
      return a;
    default:
      return t;
  }
}
function getPdfColorArray(e, t = null) {
  return e && Array.from(e, e => e / 255) || t;
}
function getQuadPoints(e, t) {
  const a = e.getArray("QuadPoints");
  if (!isNumberArray(a, null) || 0 === a.length || a.length % 8 > 0) return null;
  const r = new Float32Array(a.length);
  for (let e = 0, i = a.length; e < i; e += 8) {
    const [i, n, s, o, c, l, h, u] = a.slice(e, e + 8),
      d = Math.min(i, s, c, h),
      f = Math.max(i, s, c, h),
      g = Math.min(n, o, l, u),
      p = Math.max(n, o, l, u);
    if (null !== t && (d < t[0] || f > t[2] || g < t[1] || p > t[3])) return null;
    r.set([d, p, f, p, d, g, f, g], e);
  }
  return r;
}
function getTransformMatrix(e, t, a) {
  const r = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
  Util.axialAlignedBoundingBox(t, a, r);
  const [i, n, s, o] = r;
  if (i === s || n === o) return [1, 0, 0, 1, e[0], e[1]];
  const c = (e[2] - e[0]) / (s - i),
    l = (e[3] - e[1]) / (o - n);
  return [c, 0, 0, l, e[0] - i * c, e[1] - n * l];
}