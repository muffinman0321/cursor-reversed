class PDFDocument {
  #Ze = new Map();
  #Qe = null;
  constructor(e, t) {
    if (t.length <= 0) throw new InvalidPDFException("The PDF file is empty, i.e. its size is zero bytes.");
    this.pdfManager = e;
    this.stream = t;
    this.xref = new XRef(t, e);
    const a = {
      font: 0
    };
    this._globalIdFactory = class {
      static getDocId() {
        return `g_${e.docId}`;
      }
      static createFontId() {
        return "f" + ++a.font;
      }
      static createObjId() {
        unreachable("Abstract method `createObjId` called.");
      }
      static getPageObjId() {
        unreachable("Abstract method `getPageObjId` called.");
      }
    };
  }
  parse(e) {
    this.xref.parse(e);
    this.catalog = new Catalog(this.pdfManager, this.xref);
  }
  get linearization() {
    let e = null;
    try {
      e = Linearization.create(this.stream);
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      info(e);
    }
    return shadow(this, "linearization", e);
  }
  get startXRef() {
    const e = this.stream;
    let t = 0;
    if (this.linearization) {
      e.reset();
      if (find(e, ic)) {
        e.skip(6);
        let a = e.peekByte();
        for (; isWhiteSpace(a);) {
          e.pos++;
          a = e.peekByte();
        }
        t = e.pos - e.start;
      }
    } else {
      const a = 1024,
        r = rc.length;
      let i = !1,
        n = e.end;
      for (; !i && n > 0;) {
        n -= a - r;
        n < 0 && (n = 0);
        e.pos = n;
        i = find(e, rc, a, !0);
      }
      if (i) {
        e.skip(9);
        let a;
        do {
          a = e.getByte();
        } while (isWhiteSpace(a));
        let r = "";
        for (; a >= 32 && a <= 57;) {
          r += String.fromCharCode(a);
          a = e.getByte();
        }
        t = parseInt(r, 10);
        isNaN(t) && (t = 0);
      }
    }
    return shadow(this, "startXRef", t);
  }
  checkHeader() {
    const e = this.stream;
    e.reset();
    if (!find(e, ac)) return;
    e.moveStart();
    e.skip(ac.length);
    let t,
      a = "";
    for (; (t = e.getByte()) > 32 && a.length < 7;) a += String.fromCharCode(t);
    oa.test(a) ? this.#Qe = a : warn(`Invalid PDF header version: ${a}`);
  }
  parseStartXRef() {
    this.xref.setStartXRef(this.startXRef);
  }
  get numPages() {
    let e = 0;
    e = this.catalog.hasActualNumPages ? this.catalog.numPages : this.xfaFactory ? this.xfaFactory.getNumPages() : this.linearization ? this.linearization.numPages : this.catalog.numPages;
    return shadow(this, "numPages", e);
  }
  #et(e, t = 0) {
    return !!Array.isArray(e) && e.every(e => {
      if (!((e = this.xref.fetchIfRef(e)) instanceof Dict)) return !1;
      if (e.has("Kids")) {
        if (++t > 10) {
          warn("#hasOnlyDocumentSignatures: maximum recursion depth reached");
          return !1;
        }
        return this.#et(e.get("Kids"), t);
      }
      const a = isName(e.get("FT"), "Sig"),
        r = e.get("Rect"),
        i = Array.isArray(r) && r.every(e => 0 === e);
      return a && i;
    });
  }
  #tt(e, t, a = new RefSet()) {
    if (Array.isArray(e)) for (let r of e) {
      if (r instanceof Ref) {
        if (a.has(r)) continue;
        a.put(r);
      }
      r = this.xref.fetchIfRef(r);
      if (!(r instanceof Dict)) continue;
      if (r.has("Kids")) {
        this.#tt(r.get("Kids"), t, a);
        continue;
      }
      if (!isName(r.get("FT"), "Sig")) continue;
      const e = r.get("V");
      if (!(e instanceof Dict)) continue;
      const i = e.get("SubFilter");
      i instanceof Name && t.add(i.name);
    }
  }
  get _xfaStreams() {
    const {
      acroForm: e
    } = this.catalog;
    if (!e) return null;
    const t = e.get("XFA"),
      a = new Map(["xdp:xdp", "template", "datasets", "config", "connectionSet", "localeSet", "stylesheet", "/xdp:xdp"].map(e => [e, null]));
    if (t instanceof BaseStream && !t.isEmpty) {
      a.set("xdp:xdp", t);
      return a;
    }
    if (!Array.isArray(t) || 0 === t.length) return null;
    for (let e = 0, r = t.length; e < r; e += 2) {
      let i;
      i = 0 === e ? "xdp:xdp" : e === r - 2 ? "/xdp:xdp" : t[e];
      if (!a.has(i)) continue;
      const n = this.xref.fetchIfRef(t[e + 1]);
      n instanceof BaseStream && !n.isEmpty && a.set(i, n);
    }
    return a;
  }
  get xfaDatasets() {
    const e = this._xfaStreams;
    if (!e) return shadow(this, "xfaDatasets", null);
    for (const t of ["datasets", "xdp:xdp"]) {
      const a = e.get(t);
      if (a) try {
        const e = stringToUTF8String(a.getString());
        return shadow(this, "xfaDatasets", new DatasetReader({
          [t]: e
        }));
      } catch {
        warn("XFA - Invalid utf-8 string.");
        break;
      }
    }
    return shadow(this, "xfaDatasets", null);
  }
  get xfaData() {
    const e = this._xfaStreams;
    if (!e) return null;
    const t = Object.create(null);
    for (const [a, r] of e) if (r) try {
      t[a] = stringToUTF8String(r.getString());
    } catch {
      warn("XFA - Invalid utf-8 string.");
      return null;
    }
    return t;
  }
  get xfaFactory() {
    let e;
    this.pdfManager.enableXfa && this.catalog.needsRendering && this.formInfo.hasXfa && !this.formInfo.hasAcroForm && (e = this.xfaData);
    return shadow(this, "xfaFactory", e ? new XFAFactory(e) : null);
  }
  get isPureXfa() {
    return !!this.xfaFactory && this.xfaFactory.isValid();
  }
  get htmlForXfa() {
    return this.xfaFactory ? this.xfaFactory.getPages() : null;
  }
  async #at() {
    const e = await this.pdfManager.ensureCatalog("xfaImages");
    e && this.xfaFactory.setImages(e);
  }
  async #rt(e, t) {
    const a = await this.pdfManager.ensureCatalog("acroForm");
    if (!a) return;
    const r = await a.getAsync("DR");
    if (!(r instanceof Dict)) return;
    await ObjectLoader.load(r, ["Font"], this.xref);
    const i = r.get("Font");
    if (!(i instanceof Dict)) return;
    const n = Object.assign(Object.create(null), this.pdfManager.evaluatorOptions, {
        useSystemFonts: !1
      }),
      {
        builtInCMapCache: s,
        fontCache: o,
        standardFontDataCache: c
      } = this.catalog,
      l = new PartialEvaluator({
        xref: this.xref,
        handler: e,
        pageIndex: -1,
        idFactory: this._globalIdFactory,
        fontCache: o,
        builtInCMapCache: s,
        standardFontDataCache: c,
        options: n
      }),
      h = new OperatorList(),
      u = [],
      d = {
        get font() {
          return u.at(-1);
        },
        set font(e) {
          u.push(e);
        },
        clone() {
          return this;
        }
      },
      parseFont = (e, a, i) => l.handleSetFont(r, [Name.get(e), 1], null, h, t, d, a, i).catch(e => {
        warn(`loadXfaFonts: "${e}".`);
        return null;
      }),
      f = [];
    for (const [e, t] of i) {
      const a = t.get("FontDescriptor");
      if (!(a instanceof Dict)) continue;
      let r = a.get("FontFamily");
      r = r.replaceAll(/[ ]+(\d)/g, "$1");
      const i = {
        fontFamily: r,
        fontWeight: a.get("FontWeight"),
        italicAngle: -a.get("ItalicAngle")
      };
      validateCSSFont(i) && f.push(parseFont(e, null, i));
    }
    await Promise.all(f);
    const g = this.xfaFactory.setFonts(u);
    if (!g) return;
    n.ignoreErrors = !0;
    f.length = 0;
    u.length = 0;
    const p = new Set();
    for (const e of g) getXfaFontName(`${e}-Regular`) || p.add(e);
    p.size && g.push("PdfJS-Fallback");
    for (const e of g) if (!p.has(e)) for (const t of [{
      name: "Regular",
      fontWeight: 400,
      italicAngle: 0
    }, {
      name: "Bold",
      fontWeight: 700,
      italicAngle: 0
    }, {
      name: "Italic",
      fontWeight: 400,
      italicAngle: 12
    }, {
      name: "BoldItalic",
      fontWeight: 700,
      italicAngle: 12
    }]) {
      const a = `${e}-${t.name}`;
      f.push(parseFont(a, getXfaFontDict(a), {
        fontFamily: e,
        fontWeight: t.fontWeight,
        italicAngle: t.italicAngle
      }));
    }
    await Promise.all(f);
    this.xfaFactory.appendFonts(u, p);
  }
  loadXfaResources(e, t) {
    return Promise.all([this.#rt(e, t).catch(() => {}), this.#at()]);
  }
  serializeXfaData(e) {
    return this.xfaFactory ? this.xfaFactory.serializeData(e) : null;
  }
  get version() {
    return this.catalog.version || this.#Qe;
  }
  get formInfo() {
    const e = {
        hasFields: !1,
        hasAcroForm: !1,
        hasXfa: !1,
        hasSignatures: !1
      },
      {
        acroForm: t
      } = this.catalog;
    if (!t) return shadow(this, "formInfo", e);
    try {
      const a = t.get("Fields"),
        r = Array.isArray(a) && a.length > 0;
      e.hasFields = r;
      const i = t.get("XFA");
      e.hasXfa = Array.isArray(i) && i.length > 0 || i instanceof BaseStream && !i.isEmpty;
      const n = !!(1 & t.get("SigFlags")),
        s = n && this.#et(a);
      e.hasAcroForm = r && !s;
      e.hasSignatures = n;
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn(`Cannot fetch form information: "${e}".`);
    }
    return shadow(this, "formInfo", e);
  }
  get documentInfo() {
    const {
        catalog: e,
        formInfo: t,
        xref: a
      } = this,
      r = {
        PDFFormatVersion: this.version,
        Language: e.lang,
        EncryptFilterName: a.encrypt?.filterName ?? null,
        IsLinearized: !!this.linearization,
        IsAcroFormPresent: t.hasAcroForm,
        IsXFAPresent: t.hasXfa,
        IsCollectionPresent: !!e.collection,
        IsSignaturesPresent: t.hasSignatures
      };
    let i;
    try {
      i = a.trailer.get("Info");
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      info("The document information dictionary is invalid.");
    }
    if (!(i instanceof Dict)) return shadow(this, "documentInfo", r);
    for (const [e, t] of i) {
      switch (e) {
        case "Title":
        case "Author":
        case "Subject":
        case "Keywords":
        case "Creator":
        case "Producer":
        case "CreationDate":
        case "ModDate":
          if ("string" == typeof t) {
            r[e] = stringToPDFString(t);
            continue;
          }
          break;
        case "Trapped":
          if (t instanceof Name) {
            r[e] = t;
            continue;
          }
          break;
        default:
          let a;
          switch (typeof t) {
            case "string":
              a = stringToPDFString(t);
              break;
            case "number":
            case "boolean":
              a = t;
              break;
            default:
              t instanceof Name && (a = t);
          }
          if (void 0 === a) {
            warn(`Bad value, for custom key "${e}", in Info: ${t}.`);
            continue;
          }
          r.Custom ??= Object.create(null);
          r.Custom[e] = a;
          continue;
      }
      warn(`Bad value, for key "${e}", in Info: ${t}.`);
    }
    return shadow(this, "documentInfo", r);
  }
  get fingerprints() {
    const e = "\0".repeat(16);
    function validate(t) {
      return "string" == typeof t && 16 === t.length && t !== e;
    }
    const t = this.xref.trailer.get("ID");
    let a, r;
    if (Array.isArray(t) && validate(t[0])) {
      a = stringToBytes(t[0]);
      t[1] !== t[0] && validate(t[1]) && (r = stringToBytes(t[1]));
    } else a = calculateMD5(this.stream.getByteRange(0, 1024), 0, 1024);
    return shadow(this, "fingerprints", [toHexUtil(a), r ? toHexUtil(r) : null]);
  }
  async #it(e) {
    const {
        catalog: t,
        linearization: a,
        xref: r
      } = this,
      i = Ref.get(a.objectNumberFirst, 0);
    try {
      const e = await r.fetchAsync(i);
      if (e instanceof Dict) {
        let a = e.getRaw("Type");
        a instanceof Ref && (a = await r.fetchAsync(a));
        if (isName(a, "Page") || !e.has("Type") && !e.has("Kids") && e.has("Contents")) {
          t.pageKidsCountCache.has(i) || t.pageKidsCountCache.put(i, 1);
          t.pageIndexCache.has(i) || t.pageIndexCache.put(i, 0);
          return [e, i];
        }
      }
      throw new FormatError("The Linearization dictionary doesn't point to a valid Page dictionary.");
    } catch (a) {
      warn(`_getLinearizationPage: "${a.message}".`);
      return t.getPageDict(e);
    }
  }
  getPage(e) {
    const t = this.#Ze.get(e);
    if (t) return t;
    const {
      catalog: a,
      linearization: r,
      xfaFactory: i
    } = this;
    let n;
    n = i ? Promise.resolve([Dict.empty, null]) : r?.pageFirst === e ? this.#it(e) : a.getPageDict(e);
    n = n.then(([t, r]) => new Page({
      pdfManager: this.pdfManager,
      xref: this.xref,
      pageIndex: e,
      pageDict: t,
      ref: r,
      globalIdFactory: this._globalIdFactory,
      fontCache: a.fontCache,
      builtInCMapCache: a.builtInCMapCache,
      standardFontDataCache: a.standardFontDataCache,
      globalColorSpaceCache: a.globalColorSpaceCache,
      globalImageCache: a.globalImageCache,
      systemFontCache: a.systemFontCache,
      nonBlendModesSet: a.nonBlendModesSet,
      xfaFactory: i
    }));
    this.#Ze.set(e, n);
    return n;
  }
  async checkFirstPage(e = !1) {
    if (!e) try {
      await this.getPage(0);
    } catch (e) {
      if (e instanceof XRefEntryException) {
        this.#Ze.delete(0);
        await this.cleanup();
        throw new XRefParseException();
      }
    }
  }
  async checkLastPage(e = !1) {
    const {
      catalog: t,
      pdfManager: a
    } = this;
    t.setActualNumPages();
    let r;
    try {
      await Promise.all([a.ensureDoc("xfaFactory"), a.ensureDoc("linearization"), a.ensureCatalog("numPages")]);
      if (this.xfaFactory) return;
      r = this.linearization ? this.linearization.numPages : t.numPages;
      if (!Number.isInteger(r)) throw new FormatError("Page count is not an integer.");
      if (r <= 1) return;
      await this.getPage(r - 1);
    } catch (i) {
      this.#Ze.delete(r - 1);
      await this.cleanup();
      if (i instanceof XRefEntryException && !e) throw new XRefParseException();
      warn(`checkLastPage - invalid /Pages tree /Count: ${r}.`);
      let n;
      try {
        n = await t.getAllPageDicts(e);
      } catch (a) {
        if (a instanceof XRefEntryException && !e) throw new XRefParseException();
        t.setActualNumPages(1);
        return;
      }
      for (const [e, [r, i]] of n) {
        let n;
        if (r instanceof Error) {
          n = Promise.reject(r);
          n.catch(() => {});
        } else n = Promise.resolve(new Page({
          pdfManager: a,
          xref: this.xref,
          pageIndex: e,
          pageDict: r,
          ref: i,
          globalIdFactory: this._globalIdFactory,
          fontCache: t.fontCache,
          builtInCMapCache: t.builtInCMapCache,
          standardFontDataCache: t.standardFontDataCache,
          globalColorSpaceCache: this.globalColorSpaceCache,
          globalImageCache: t.globalImageCache,
          systemFontCache: t.systemFontCache,
          nonBlendModesSet: t.nonBlendModesSet,
          xfaFactory: null
        }));
        this.#Ze.set(e, n);
      }
      t.setActualNumPages(n.size);
    }
  }
  async fontFallback(e, t) {
    const {
      catalog: a,
      pdfManager: r
    } = this;
    for (const i of await Promise.all(a.fontCache)) if (i.loadedName === e) {
      i.fallback(t, r.evaluatorOptions);
      return;
    }
  }
  async cleanup(e = !1) {
    return this.catalog ? this.catalog.cleanup(e) : clearGlobalCaches();
  }
  async #nt(e, t, a, r, i, n, s) {
    const {
      xref: o
    } = this;
    if (!(a instanceof Ref) || n.has(a)) return;
    n.put(a);
    const c = await o.fetchAsync(a);
    if (!(c instanceof Dict)) return;
    let l = await c.getAsync("Subtype");
    l = l instanceof Name ? l.name : null;
    if ("Link" === l) return;
    if (c.has("T")) {
      const t = stringToPDFString(await c.getAsync("T"));
      e = "" === e ? t : `${e}.${t}`;
    } else {
      let a = c;
      for (;;) {
        a = a.getRaw("Parent") || t;
        if (a instanceof Ref) {
          if (n.has(a)) break;
          a = await o.fetchAsync(a);
        }
        if (!(a instanceof Dict)) break;
        if (a.has("T")) {
          const t = stringToPDFString(await a.getAsync("T"));
          e = "" === e ? t : `${e}.${t}`;
          break;
        }
      }
    }
    t && !c.has("Parent") && isName(c.get("Subtype"), "Widget") && s.put(a, t);
    r.has(e) || r.set(e, []);
    r.get(e).push(AnnotationFactory.create(o, a, i, null, !0, s, null, null).then(e => e?.getFieldObject()).catch(function (e) {
      warn(`#collectFieldObjects: "${e}".`);
      return null;
    }));
    if (!c.has("Kids")) return;
    const h = await c.getAsync("Kids");
    if (Array.isArray(h)) for (const t of h) await this.#nt(e, a, t, r, i, n, s);
  }
  get fieldObjects() {
    return shadow(this, "fieldObjects", this.pdfManager.ensureDoc("formInfo").then(async e => {
      if (!e.hasFields) return null;
      const t = await this.annotationGlobals;
      if (!t) return null;
      const {
          acroForm: a
        } = t,
        r = new RefSet(),
        i = Object.create(null),
        n = new Map(),
        s = new RefSetCache();
      for (const e of a.get("Fields")) await this.#nt("", null, e, n, t, r, s);
      const o = [];
      for (const [e, t] of n) o.push(Promise.all(t).then(t => {
        (t = t.filter(e => !!e)).length > 0 && (i[e] = t);
      }));
      await Promise.all(o);
      return {
        allFields: objectSize(i) > 0 ? i : null,
        orphanFields: s
      };
    }));
  }
  get hasJSActions() {
    return shadow(this, "hasJSActions", this.pdfManager.ensureDoc("_parseHasJSActions"));
  }
  async _parseHasJSActions() {
    const [e, t] = await Promise.all([this.pdfManager.ensureCatalog("jsActions"), this.pdfManager.ensureDoc("fieldObjects")]);
    return !!e || !!t?.allFields && Object.values(t.allFields).some(e => e.some(e => null !== e.actions));
  }
  get calculationOrderIds() {
    const e = this.catalog.acroForm?.get("CO");
    if (!Array.isArray(e) || 0 === e.length) return shadow(this, "calculationOrderIds", null);
    const t = [];
    for (const a of e) a instanceof Ref && t.push(a.toString());
    return shadow(this, "calculationOrderIds", t.length ? t : null);
  }
  get annotationGlobals() {
    return shadow(this, "annotationGlobals", AnnotationFactory.createGlobals(this.pdfManager));
  }
}
class BasePdfManager {
  constructor({
    docBaseUrl: e,
    docId: t,
    enableXfa: a,
    evaluatorOptions: r,
    handler: i,
    password: n
  }) {
    this._docBaseUrl = function parseDocBaseUrl(e) {
      if (e) {
        const t = createValidAbsoluteUrl(e);
        if (t) return t.href;
        warn(`Invalid absolute docBaseUrl: "${e}".`);
      }
      return null;
    }(e);
    this._docId = t;
    this._password = n;
    this.enableXfa = a;
    r.isOffscreenCanvasSupported &&= FeatureTest.isOffscreenCanvasSupported;
    r.isImageDecoderSupported &&= FeatureTest.isImageDecoderSupported;
    this.evaluatorOptions = Object.freeze(r);
    ImageResizer.setOptions(r);
    JpegStream.setOptions(r);
    OperatorList.setOptions(r);
    const s = {
      ...r,
      handler: i
    };
    JpxImage.setOptions(s);
    IccColorSpace.setOptions(s);
    CmykICCBasedCS.setOptions(s);
  }
  get docId() {
    return this._docId;
  }
  get password() {
    return this._password;
  }
  get docBaseUrl() {
    return this._docBaseUrl;
  }
  ensureDoc(e, t) {
    return this.ensure(this.pdfDocument, e, t);
  }
  ensureXRef(e, t) {
    return this.ensure(this.pdfDocument.xref, e, t);
  }
  ensureCatalog(e, t) {
    return this.ensure(this.pdfDocument.catalog, e, t);
  }
  getPage(e) {
    return this.pdfDocument.getPage(e);
  }
  fontFallback(e, t) {
    return this.pdfDocument.fontFallback(e, t);
  }
  cleanup(e = !1) {
    return this.pdfDocument.cleanup(e);
  }
  async ensure(e, t, a) {
    unreachable("Abstract method `ensure` called");
  }
  requestRange(e, t) {
    unreachable("Abstract method `requestRange` called");
  }
  requestLoadedStream(e = !1) {
    unreachable("Abstract method `requestLoadedStream` called");
  }
  sendProgressiveData(e) {
    unreachable("Abstract method `sendProgressiveData` called");
  }
  updatePassword(e) {
    this._password = e;
  }
  terminate(e) {
    unreachable("Abstract method `terminate` called");
  }
}
class LocalPdfManager extends BasePdfManager {
  constructor(e) {
    super(e);
    const t = new Stream(e.source);
    this.pdfDocument = new PDFDocument(this, t);
    this._loadedStreamPromise = Promise.resolve(t);
  }
  async ensure(e, t, a) {
    const r = e[t];
    return "function" == typeof r ? r.apply(e, a) : r;
  }
  requestRange(e, t) {
    return Promise.resolve();
  }
  requestLoadedStream(e = !1) {
    return this._loadedStreamPromise;
  }
  terminate(e) {}
}
class NetworkPdfManager extends BasePdfManager {
  constructor(e) {
    super(e);
    this.streamManager = new ChunkedStreamManager(e.source, {
      msgHandler: e.handler,
      length: e.length,
      disableAutoFetch: e.disableAutoFetch,
      rangeChunkSize: e.rangeChunkSize
    });
    this.pdfDocument = new PDFDocument(this, this.streamManager.getStream());
  }
  async ensure(e, t, a) {
    try {
      const r = e[t];
      return "function" == typeof r ? r.apply(e, a) : r;
    } catch (r) {
      if (!(r instanceof MissingDataException)) throw r;
      await this.requestRange(r.begin, r.end);
      return this.ensure(e, t, a);
    }
  }
  requestRange(e, t) {
    return this.streamManager.requestRange(e, t);
  }
  requestLoadedStream(e = !1) {
    return this.streamManager.requestAllChunks(e);
  }
  sendProgressiveData(e) {
    this.streamManager.onReceiveData({
      chunk: e
    });
  }
  terminate(e) {
    this.streamManager.abort(e);
  }
}
const nc = 1,
  sc = 2,
  oc = 1,
  cc = 2,
  lc = 3,
  hc = 4,
  uc = 5,
  dc = 6,
  fc = 7,
  gc = 8;
function onFn() {}
function wrapReason(e) {
  if (e instanceof AbortException || e instanceof InvalidPDFException || e instanceof PasswordException || e instanceof ResponseException || e instanceof UnknownErrorException) return e;
  e instanceof Error || "object" == typeof e && null !== e || unreachable('wrapReason: Expected "reason" to be a (possibly cloned) Error.');
  switch (e.name) {
    case "AbortException":
      return new AbortException(e.message);
    case "InvalidPDFException":
      return new InvalidPDFException(e.message);
    case "PasswordException":
      return new PasswordException(e.message, e.code);
    case "ResponseException":
      return new ResponseException(e.message, e.status, e.missing);
    case "UnknownErrorException":
      return new UnknownErrorException(e.message, e.details);
  }
  return new UnknownErrorException(e.message, e.toString());
}
class MessageHandler {
  #st = new AbortController();
  constructor(e, t, a) {
    this.sourceName = e;
    this.targetName = t;
    this.comObj = a;
    this.callbackId = 1;
    this.streamId = 1;
    this.streamSinks = Object.create(null);
    this.streamControllers = Object.create(null);
    this.callbackCapabilities = Object.create(null);
    this.actionHandler = Object.create(null);
    a.addEventListener("message", this.#ot.bind(this), {
      signal: this.#st.signal
    });
  }
  #ot({
    data: e
  }) {
    if (e.targetName !== this.sourceName) return;
    if (e.stream) {
      this.#ct(e);
      return;
    }
    if (e.callback) {
      const t = e.callbackId,
        a = this.callbackCapabilities[t];
      if (!a) throw new Error(`Cannot resolve callback ${t}`);
      delete this.callbackCapabilities[t];
      if (e.callback === nc) a.resolve(e.data);else {
        if (e.callback !== sc) throw new Error("Unexpected callback case");
        a.reject(wrapReason(e.reason));
      }
      return;
    }
    const t = this.actionHandler[e.action];
    if (!t) throw new Error(`Unknown action from worker: ${e.action}`);
    if (e.callbackId) {
      const a = this.sourceName,
        r = e.sourceName,
        i = this.comObj;
      Promise.try(t, e.data).then(function (t) {
        i.postMessage({
          sourceName: a,
          targetName: r,
          callback: nc,
          callbackId: e.callbackId,
          data: t
        });
      }, function (t) {
        i.postMessage({
          sourceName: a,
          targetName: r,
          callback: sc,
          callbackId: e.callbackId,
          reason: wrapReason(t)
        });
      });
      return;
    }
    e.streamId ? this.#lt(e) : t(e.data);
  }
  on(e, t) {
    const a = this.actionHandler;
    if (a[e]) throw new Error(`There is already an actionName called "${e}"`);
    a[e] = t;
  }
  send(e, t, a) {
    this.comObj.postMessage({
      sourceName: this.sourceName,
      targetName: this.targetName,
      action: e,
      data: t
    }, a);
  }
  sendWithPromise(e, t, a) {
    const r = this.callbackId++,
      i = Promise.withResolvers();
    this.callbackCapabilities[r] = i;
    try {
      this.comObj.postMessage({
        sourceName: this.sourceName,
        targetName: this.targetName,
        action: e,
        callbackId: r,
        data: t
      }, a);
    } catch (e) {
      i.reject(e);
    }
    return i.promise;
  }
  sendWithStream(e, t, a, r) {
    const i = this.streamId++,
      n = this.sourceName,
      s = this.targetName,
      o = this.comObj;
    return new ReadableStream({
      start: a => {
        const c = Promise.withResolvers();
        this.streamControllers[i] = {
          controller: a,
          startCall: c,
          pullCall: null,
          cancelCall: null,
          isClosed: !1
        };
        o.postMessage({
          sourceName: n,
          targetName: s,
          action: e,
          streamId: i,
          data: t,
          desiredSize: a.desiredSize
        }, r);
        return c.promise;
      },
      pull: e => {
        const t = Promise.withResolvers();
        this.streamControllers[i].pullCall = t;
        o.postMessage({
          sourceName: n,
          targetName: s,
          stream: dc,
          streamId: i,
          desiredSize: e.desiredSize
        });
        return t.promise;
      },
      cancel: e => {
        assert(e instanceof Error, "cancel must have a valid reason");
        const t = Promise.withResolvers();
        this.streamControllers[i].cancelCall = t;
        this.streamControllers[i].isClosed = !0;
        o.postMessage({
          sourceName: n,
          targetName: s,
          stream: oc,
          streamId: i,
          reason: wrapReason(e)
        });
        return t.promise;
      }
    }, a);
  }
  #lt(e) {
    const t = e.streamId,
      a = this.sourceName,
      r = e.sourceName,
      i = this.comObj,
      n = this,
      s = this.actionHandler[e.action],
      o = {
        enqueue(e, n = 1, s) {
          if (this.isCancelled) return;
          const o = this.desiredSize;
          this.desiredSize -= n;
          if (o > 0 && this.desiredSize <= 0) {
            this.sinkCapability = Promise.withResolvers();
            this.ready = this.sinkCapability.promise;
          }
          i.postMessage({
            sourceName: a,
            targetName: r,
            stream: hc,
            streamId: t,
            chunk: e
          }, s);
        },
        close() {
          if (!this.isCancelled) {
            this.isCancelled = !0;
            i.postMessage({
              sourceName: a,
              targetName: r,
              stream: lc,
              streamId: t
            });
            delete n.streamSinks[t];
          }
        },
        error(e) {
          assert(e instanceof Error, "error must have a valid reason");
          if (!this.isCancelled) {
            this.isCancelled = !0;
            i.postMessage({
              sourceName: a,
              targetName: r,
              stream: uc,
              streamId: t,
              reason: wrapReason(e)
            });
          }
        },
        sinkCapability: Promise.withResolvers(),
        onPull: null,
        onCancel: null,
        isCancelled: !1,
        desiredSize: e.desiredSize,
        ready: null
      };
    o.sinkCapability.resolve();
    o.ready = o.sinkCapability.promise;
    this.streamSinks[t] = o;
    Promise.try(s, e.data, o).then(function () {
      i.postMessage({
        sourceName: a,
        targetName: r,
        stream: gc,
        streamId: t,
        success: !0
      });
    }, function (e) {
      i.postMessage({
        sourceName: a,
        targetName: r,
        stream: gc,
        streamId: t,
        reason: wrapReason(e)
      });
    });
  }
  #ct(e) {
    const t = e.streamId,
      a = this.sourceName,
      r = e.sourceName,
      i = this.comObj,
      n = this.streamControllers[t],
      s = this.streamSinks[t];
    switch (e.stream) {
      case gc:
        e.success ? n.startCall.resolve() : n.startCall.reject(wrapReason(e.reason));
        break;
      case fc:
        e.success ? n.pullCall.resolve() : n.pullCall.reject(wrapReason(e.reason));
        break;
      case dc:
        if (!s) {
          i.postMessage({
            sourceName: a,
            targetName: r,
            stream: fc,
            streamId: t,
            success: !0
          });
          break;
        }
        s.desiredSize <= 0 && e.desiredSize > 0 && s.sinkCapability.resolve();
        s.desiredSize = e.desiredSize;
        Promise.try(s.onPull || onFn).then(function () {
          i.postMessage({
            sourceName: a,
            targetName: r,
            stream: fc,
            streamId: t,
            success: !0
          });
        }, function (e) {
          i.postMessage({
            sourceName: a,
            targetName: r,
            stream: fc,
            streamId: t,
            reason: wrapReason(e)
          });
        });
        break;
      case hc:
        assert(n, "enqueue should have stream controller");
        if (n.isClosed) break;
        n.controller.enqueue(e.chunk);
        break;
      case lc:
        assert(n, "close should have stream controller");
        if (n.isClosed) break;
        n.isClosed = !0;
        n.controller.close();
        this.#ht(n, t);
        break;
      case uc:
        assert(n, "error should have stream controller");
        n.controller.error(wrapReason(e.reason));
        this.#ht(n, t);
        break;
      case cc:
        e.success ? n.cancelCall.resolve() : n.cancelCall.reject(wrapReason(e.reason));
        this.#ht(n, t);
        break;
      case oc:
        if (!s) break;
        const o = wrapReason(e.reason);
        Promise.try(s.onCancel || onFn, o).then(function () {
          i.postMessage({
            sourceName: a,
            targetName: r,
            stream: cc,
            streamId: t,
            success: !0
          });
        }, function (e) {
          i.postMessage({
            sourceName: a,
            targetName: r,
            stream: cc,
            streamId: t,
            reason: wrapReason(e)
          });
        });
        s.sinkCapability.reject(o);
        s.isCancelled = !0;
        delete this.streamSinks[t];
        break;
      default:
        throw new Error("Unexpected stream case");
    }
  }
  async #ht(e, t) {
    await Promise.allSettled([e.startCall?.promise, e.pullCall?.promise, e.cancelCall?.promise]);
    delete this.streamControllers[t];
  }
  destroy() {
    this.#st?.abort();
    this.#st = null;
  }
}
async function writeObject(e, t, a, {
  encrypt: r = null
}) {
  const i = r?.createCipherTransform(e.num, e.gen);
  a.push(`${e.num} ${e.gen} obj\n`);
  t instanceof Dict ? await writeDict(t, a, i) : t instanceof BaseStream ? await writeStream(t, a, i) : (Array.isArray(t) || ArrayBuffer.isView(t)) && (await writeArray(t, a, i));
  a.push("\nendobj\n");
}
async function writeDict(e, t, a) {
  t.push("<<");
  for (const r of e.getKeys()) {
    t.push(` /${escapePDFName(r)} `);
    await writeValue(e.getRaw(r), t, a);
  }
  t.push(">>");
}
async function writeStream(e, t, a) {
  let r = e.getBytes();
  const {
      dict: i
    } = e,
    [n, s] = await Promise.all([i.getAsync("Filter"), i.getAsync("DecodeParms")]),
    o = isName(Array.isArray(n) ? await i.xref.fetchIfRefAsync(n[0]) : n, "FlateDecode");
  if (r.length >= 256 || o) try {
    const e = new CompressionStream("deflate"),
      t = e.writable.getWriter();
    await t.ready;
    t.write(r).then(async () => {
      await t.ready;
      await t.close();
    }).catch(() => {});
    const a = await new Response(e.readable).arrayBuffer();
    r = new Uint8Array(a);
    let c, l;
    if (n) {
      if (!o) {
        c = Array.isArray(n) ? [Name.get("FlateDecode"), ...n] : [Name.get("FlateDecode"), n];
        s && (l = Array.isArray(s) ? [null, ...s] : [null, s]);
      }
    } else c = Name.get("FlateDecode");
    c && i.set("Filter", c);
    l && i.set("DecodeParms", l);
  } catch (e) {
    info(`writeStream - cannot compress data: "${e}".`);
  }
  let c = bytesToString(r);
  a && (c = a.encryptString(c));
  i.set("Length", c.length);
  await writeDict(i, t, a);
  t.push(" stream\n", c, "\nendstream");
}
async function writeArray(e, t, a) {
  t.push("[");
  let r = !0;
  for (const i of e) {
    r ? r = !1 : t.push(" ");
    await writeValue(i, t, a);
  }
  t.push("]");
}
async function writeValue(e, t, a) {
  if (e instanceof Name) t.push(`/${escapePDFName(e.name)}`);else if (e instanceof Ref) t.push(`${e.num} ${e.gen} R`);else if (Array.isArray(e) || ArrayBuffer.isView(e)) await writeArray(e, t, a);else if ("string" == typeof e) {
    a && (e = a.encryptString(e));
    t.push(`(${escapeString(e)})`);
  } else "number" == typeof e ? t.push(numberToString(e)) : "boolean" == typeof e ? t.push(e.toString()) : e instanceof Dict ? await writeDict(e, t, a) : e instanceof BaseStream ? await writeStream(e, t, a) : null === e ? t.push("null") : warn(`Unhandled value in writer: ${typeof e}, please file a bug.`);
}
function writeInt(e, t, a, r) {
  for (let i = t + a - 1; i > a - 1; i--) {
    r[i] = 255 & e;
    e >>= 8;
  }
  return a + t;
}
function writeString(e, t, a) {
  const r = e.length;
  for (let i = 0; i < r; i++) a[t + i] = 255 & e.charCodeAt(i);
  return t + r;
}
function updateXFA({
  xfaData: e,
  xfaDatasetsRef: t,
  changes: a,
  xref: r
}) {
  if (null === e) {
    e = function writeXFADataForAcroform(e, t) {
      const a = new SimpleXMLParser({
        hasAttributes: !0
      }).parseFromString(e);
      for (const {
        xfa: e
      } of t) {
        if (!e) continue;
        const {
          path: t,
          value: r
        } = e;
        if (!t) continue;
        const i = parseXFAPath(t);
        let n = a.documentElement.searchNode(i, 0);
        !n && i.length > 1 && (n = a.documentElement.searchNode([i.at(-1)], 0));
        n ? n.childNodes = Array.isArray(r) ? r.map(e => new SimpleDOMNode("value", e)) : [new SimpleDOMNode("#text", r)] : warn(`Node not found for path: ${t}`);
      }
      const r = [];
      a.documentElement.dump(r);
      return r.join("");
    }(r.fetchIfRef(t).getString(), a);
  }
  const i = new StringStream(e);
  i.dict = new Dict(r);
  i.dict.setIfName("Type", "EmbeddedFile");
  a.put(t, {
    data: i
  });
}
function getIndexes(e) {
  const t = [];
  for (const {
    ref: a
  } of e) a.num === t.at(-2) + t.at(-1) ? t[t.length - 1] += 1 : t.push(a.num, 1);
  return t;
}
function computeIDs(e, t, a) {
  if (Array.isArray(t.fileIds) && t.fileIds.length > 0) {
    const r = function computeMD5(e, t) {
      const a = Math.floor(Date.now() / 1e3),
        r = t.filename || "",
        i = [a.toString(), r, e.toString(), ...t.infoMap.values()],
        n = Math.sumPrecise(i.map(e => e.length)),
        s = new Uint8Array(n);
      let o = 0;
      for (const e of i) o = writeString(e, o, s);
      return bytesToString(calculateMD5(s, 0, s.length));
    }(e, t);
    a.set("ID", [t.fileIds[0], r]);
  }
}