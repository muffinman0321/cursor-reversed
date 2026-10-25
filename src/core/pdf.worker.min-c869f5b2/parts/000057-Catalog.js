class Catalog {
  #fe = null;
  #ge = null;
  builtInCMapCache = new Map();
  fontCache = new RefSetCache();
  globalColorSpaceCache = new GlobalColorSpaceCache();
  globalImageCache = new GlobalImageCache();
  nonBlendModesSet = new RefSet();
  pageDictCache = new RefSetCache();
  pageIndexCache = new RefSetCache();
  pageKidsCountCache = new RefSetCache();
  standardFontDataCache = new Map();
  systemFontCache = new Map();
  constructor(e, t) {
    this.pdfManager = e;
    this.xref = t;
    this.#ge = t.getCatalogObj();
    if (!(this.#ge instanceof Dict)) throw new FormatError("Catalog object is not a dictionary.");
    this.toplevelPagesDict;
  }
  cloneDict() {
    return this.#ge.clone();
  }
  get version() {
    const e = this.#ge.get("Version");
    if (e instanceof Name) {
      if (oa.test(e.name)) return shadow(this, "version", e.name);
      warn(`Invalid PDF catalog version: ${e.name}`);
    }
    return shadow(this, "version", null);
  }
  get lang() {
    const e = this.#ge.get("Lang");
    return shadow(this, "lang", e && "string" == typeof e ? stringToPDFString(e) : null);
  }
  get needsRendering() {
    const e = this.#ge.get("NeedsRendering");
    return shadow(this, "needsRendering", "boolean" == typeof e && e);
  }
  get collection() {
    let e = null;
    try {
      const t = this.#ge.get("Collection");
      t instanceof Dict && t.size > 0 && (e = t);
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      info("Cannot fetch Collection entry; assuming no collection is present.");
    }
    return shadow(this, "collection", e);
  }
  get acroForm() {
    let e = null;
    try {
      const t = this.#ge.get("AcroForm");
      t instanceof Dict && t.size > 0 && (e = t);
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      info("Cannot fetch AcroForm entry; assuming no forms are present.");
    }
    return shadow(this, "acroForm", e);
  }
  get acroFormRef() {
    const e = this.#ge.getRaw("AcroForm");
    return shadow(this, "acroFormRef", e instanceof Ref ? e : null);
  }
  get metadata() {
    const e = this.#ge.getRaw("Metadata");
    if (!(e instanceof Ref)) return shadow(this, "metadata", null);
    let t = null;
    try {
      const a = this.xref.fetch(e, !this.xref.encrypt?.encryptMetadata);
      if (a instanceof BaseStream && a.dict instanceof Dict) {
        const e = a.dict.get("Type"),
          r = a.dict.get("Subtype");
        if (isName(e, "Metadata") && isName(r, "XML")) {
          const e = stringToUTF8String(a.getString());
          e && (t = new MetadataParser(e).serializable);
        }
      }
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      info(`Skipping invalid Metadata: "${e}".`);
    }
    return shadow(this, "metadata", t);
  }
  get markInfo() {
    let e = null;
    try {
      e = this.#pe();
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn("Unable to read mark info.");
    }
    return shadow(this, "markInfo", e);
  }
  #pe() {
    const e = this.#ge.get("MarkInfo");
    if (!(e instanceof Dict)) return null;
    const t = {
      Marked: !1,
      UserProperties: !1,
      Suspects: !1
    };
    for (const a in t) {
      const r = e.get(a);
      "boolean" == typeof r && (t[a] = r);
    }
    return t;
  }
  get structTreeRoot() {
    let e = null;
    try {
      e = this.#me();
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn("Unable read to structTreeRoot info.");
    }
    return shadow(this, "structTreeRoot", e);
  }
  #me() {
    const e = this.#ge.getRaw("StructTreeRoot"),
      t = this.xref.fetchIfRef(e);
    if (!(t instanceof Dict)) return null;
    const a = new StructTreeRoot(this.xref, t, e);
    a.init();
    return a;
  }
  get toplevelPagesDict() {
    const e = this.#ge.get("Pages");
    if (!(e instanceof Dict)) throw new FormatError("Invalid top-level pages dictionary.");
    return shadow(this, "toplevelPagesDict", e);
  }
  get documentOutline() {
    let e = null;
    try {
      e = this.#be();
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn("Unable to read document outline.");
    }
    return shadow(this, "documentOutline", e);
  }
  #be() {
    let e = this.#ge.get("Outlines");
    if (!(e instanceof Dict)) return null;
    e = e.getRaw("First");
    if (!(e instanceof Ref)) return null;
    const t = {
        items: []
      },
      a = [{
        obj: e,
        parent: t
      }],
      r = new RefSet();
    r.put(e);
    const i = this.xref,
      n = new Uint8ClampedArray(3);
    for (; a.length > 0;) {
      const t = a.shift(),
        s = i.fetchIfRef(t.obj);
      if (null === s) continue;
      s.has("Title") || warn("Invalid outline item encountered.");
      const o = {
        url: null,
        dest: null,
        action: null
      };
      Catalog.parseDestDictionary({
        destDict: s,
        resultObj: o,
        docBaseUrl: this.baseUrl,
        docAttachments: this.attachments
      });
      const c = s.get("Title"),
        l = s.get("F") || 0,
        h = s.getArray("C"),
        u = s.get("Count");
      let d = n;
      !isNumberArray(h, 3) || 0 === h[0] && 0 === h[1] && 0 === h[2] || (d = ColorSpaceUtils.rgb.getRgb(h, 0));
      const f = {
        action: o.action,
        attachment: o.attachment,
        dest: o.dest,
        url: o.url,
        unsafeUrl: o.unsafeUrl,
        newWindow: o.newWindow,
        setOCGState: o.setOCGState,
        title: "string" == typeof c ? stringToPDFString(c) : "",
        color: d,
        count: Number.isInteger(u) ? u : void 0,
        bold: !!(2 & l),
        italic: !!(1 & l),
        items: []
      };
      t.parent.items.push(f);
      e = s.getRaw("First");
      if (e instanceof Ref && !r.has(e)) {
        a.push({
          obj: e,
          parent: f
        });
        r.put(e);
      }
      e = s.getRaw("Next");
      if (e instanceof Ref && !r.has(e)) {
        a.push({
          obj: e,
          parent: t.parent
        });
        r.put(e);
      }
    }
    return t.items.length > 0 ? t.items : null;
  }
  get permissions() {
    let e = null;
    try {
      e = this.#ye();
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn("Unable to read permissions.");
    }
    return shadow(this, "permissions", e);
  }
  #ye() {
    const e = this.xref.trailer.get("Encrypt");
    if (!(e instanceof Dict)) return null;
    let t = e.get("P");
    if ("number" != typeof t) return null;
    t += 2 ** 32;
    const a = [];
    for (const e in w) {
      const r = w[e];
      t & r && a.push(r);
    }
    return a;
  }
  get optionalContentConfig() {
    let e = null;
    try {
      const t = this.#ge.get("OCProperties");
      if (!t) return shadow(this, "optionalContentConfig", null);
      const a = t.get("D");
      if (!a) return shadow(this, "optionalContentConfig", null);
      const r = t.get("OCGs");
      if (!Array.isArray(r)) return shadow(this, "optionalContentConfig", null);
      const i = new RefSetCache();
      for (const e of r) e instanceof Ref && !i.has(e) && i.put(e, this.#we(e));
      e = this.#xe(a, i);
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn(`Unable to read optional content config: ${e}`);
    }
    return shadow(this, "optionalContentConfig", e);
  }
  #we(e) {
    const t = this.xref.fetch(e),
      a = {
        id: e.toString(),
        name: null,
        intent: null,
        usage: {
          print: null,
          view: null
        },
        rbGroups: []
      },
      r = t.get("Name");
    "string" == typeof r && (a.name = stringToPDFString(r));
    let i = t.getArray("Intent");
    Array.isArray(i) || (i = [i]);
    i.every(e => e instanceof Name) && (a.intent = i.map(e => e.name));
    const n = t.get("Usage");
    if (!(n instanceof Dict)) return a;
    const s = a.usage,
      o = n.get("Print");
    if (o instanceof Dict) {
      const e = o.get("PrintState");
      if (e instanceof Name) switch (e.name) {
        case "ON":
        case "OFF":
          s.print = {
            printState: e.name
          };
      }
    }
    const c = n.get("View");
    if (c instanceof Dict) {
      const e = c.get("ViewState");
      if (e instanceof Name) switch (e.name) {
        case "ON":
        case "OFF":
          s.view = {
            viewState: e.name
          };
      }
    }
    return a;
  }
  #xe(e, t) {
    function parseOnOff(e) {
      const a = [];
      if (Array.isArray(e)) for (const r of e) r instanceof Ref && t.has(r) && a.push(r.toString());
      return a;
    }
    function parseOrder(e, a = 0) {
      if (!Array.isArray(e)) return null;
      const i = [];
      for (const n of e) {
        if (n instanceof Ref && t.has(n)) {
          r.put(n);
          i.push(n.toString());
          continue;
        }
        const e = parseNestedOrder(n, a);
        e && i.push(e);
      }
      if (a > 0) return i;
      const n = [];
      for (const [e] of t.items()) r.has(e) || n.push(e.toString());
      n.length && i.push({
        name: null,
        order: n
      });
      return i;
    }
    function parseNestedOrder(e, t) {
      if (++t > i) {
        warn("parseNestedOrder - reached MAX_NESTED_LEVELS.");
        return null;
      }
      const r = a.fetchIfRef(e);
      if (!Array.isArray(r)) return null;
      const n = a.fetchIfRef(r[0]);
      if ("string" != typeof n) return null;
      const s = parseOrder(r.slice(1), t);
      return s?.length ? {
        name: stringToPDFString(n),
        order: s
      } : null;
    }
    const a = this.xref,
      r = new RefSet(),
      i = 10;
    !function parseRBGroups(e) {
      if (Array.isArray(e)) for (const r of e) {
        const e = a.fetchIfRef(r);
        if (!Array.isArray(e) || !e.length) continue;
        const i = new Set();
        for (const a of e) if (a instanceof Ref && t.has(a) && !i.has(a.toString())) {
          i.add(a.toString());
          t.get(a).rbGroups.push(i);
        }
      }
    }(e.get("RBGroups"));
    return {
      name: "string" == typeof e.get("Name") ? stringToPDFString(e.get("Name")) : null,
      creator: "string" == typeof e.get("Creator") ? stringToPDFString(e.get("Creator")) : null,
      baseState: e.get("BaseState") instanceof Name ? e.get("BaseState").name : null,
      on: parseOnOff(e.get("ON")),
      off: parseOnOff(e.get("OFF")),
      order: parseOrder(e.get("Order")),
      groups: [...t]
    };
  }
  setActualNumPages(e = null) {
    this.#fe = e;
  }
  get hasActualNumPages() {
    return null !== this.#fe;
  }
  get _pagesCount() {
    const e = this.toplevelPagesDict.get("Count");
    if (!Number.isInteger(e)) throw new FormatError("Page count in top-level pages dictionary is not an integer.");
    return shadow(this, "_pagesCount", e);
  }
  get numPages() {
    return this.#fe ?? this._pagesCount;
  }
  get destinations() {
    const e = this.#Se(),
      t = Object.create(null);
    for (const a of e) if (a instanceof NameTree) for (const [e, r] of a.getAll()) {
      const a = fetchDest(r);
      a && (t[stringToPDFString(e, !0)] = a);
    } else if (a instanceof Dict) for (const [e, r] of a) {
      const a = fetchDest(r);
      a && (t[stringToPDFString(e, !0)] ||= a);
    }
    return shadow(this, "destinations", t);
  }
  getDestination(e) {
    if (this.hasOwnProperty("destinations")) return this.destinations[e] ?? null;
    const t = this.#Se();
    for (const a of t) if (a instanceof NameTree || a instanceof Dict) {
      const t = fetchDest(a.get(e));
      if (t) return t;
    }
    if (t.length) {
      const t = this.destinations[e];
      if (t) return t;
    }
    return null;
  }
  #Se() {
    const e = this.#ge.get("Names"),
      t = [];
    e?.has("Dests") && t.push(new NameTree(e.getRaw("Dests"), this.xref));
    this.#ge.has("Dests") && t.push(this.#ge.get("Dests"));
    return t;
  }
  get pageLabels() {
    let e = null;
    try {
      e = this.#Ae();
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn("Unable to read page labels.");
    }
    return shadow(this, "pageLabels", e);
  }
  #Ae() {
    const e = this.#ge.getRaw("PageLabels");
    if (!e) return null;
    const t = new Array(this.numPages);
    let a = null,
      r = "";
    const i = new NumberTree(e, this.xref).getAll();
    let n = "",
      s = 1;
    for (let e = 0, o = this.numPages; e < o; e++) {
      const o = i.get(e);
      if (void 0 !== o) {
        if (!(o instanceof Dict)) throw new FormatError("PageLabel is not a dictionary.");
        if (o.has("Type") && !isName(o.get("Type"), "PageLabel")) throw new FormatError("Invalid type in PageLabel dictionary.");
        if (o.has("S")) {
          const e = o.get("S");
          if (!(e instanceof Name)) throw new FormatError("Invalid style in PageLabel dictionary.");
          a = e.name;
        } else a = null;
        if (o.has("P")) {
          const e = o.get("P");
          if ("string" != typeof e) throw new FormatError("Invalid prefix in PageLabel dictionary.");
          r = stringToPDFString(e);
        } else r = "";
        if (o.has("St")) {
          const e = o.get("St");
          if (!(Number.isInteger(e) && e >= 1)) throw new FormatError("Invalid start in PageLabel dictionary.");
          s = e;
        } else s = 1;
      }
      switch (a) {
        case "D":
          n = s;
          break;
        case "R":
        case "r":
          n = toRomanNumerals(s, "r" === a);
          break;
        case "A":
        case "a":
          const e = 26,
            t = "a" === a ? 97 : 65,
            r = s - 1;
          n = String.fromCharCode(t + r % e).repeat(Math.floor(r / e) + 1);
          break;
        default:
          if (a) throw new FormatError(`Invalid style "${a}" in PageLabel dictionary.`);
          n = "";
      }
      t[e] = r + n;
      s++;
    }
    return t;
  }
  get pageLayout() {
    const e = this.#ge.get("PageLayout");
    let t = "";
    if (e instanceof Name) switch (e.name) {
      case "SinglePage":
      case "OneColumn":
      case "TwoColumnLeft":
      case "TwoColumnRight":
      case "TwoPageLeft":
      case "TwoPageRight":
        t = e.name;
    }
    return shadow(this, "pageLayout", t);
  }
  get pageMode() {
    const e = this.#ge.get("PageMode");
    let t = "UseNone";
    if (e instanceof Name) switch (e.name) {
      case "UseNone":
      case "UseOutlines":
      case "UseThumbs":
      case "FullScreen":
      case "UseOC":
      case "UseAttachments":
        t = e.name;
    }
    return shadow(this, "pageMode", t);
  }
  get viewerPreferences() {
    const e = this.#ge.get("ViewerPreferences");
    if (!(e instanceof Dict)) return shadow(this, "viewerPreferences", null);
    let t = null;
    for (const [a, r] of e) {
      let e;
      switch (a) {
        case "HideToolbar":
        case "HideMenubar":
        case "HideWindowUI":
        case "FitWindow":
        case "CenterWindow":
        case "DisplayDocTitle":
        case "PickTrayByPDFSize":
          "boolean" == typeof r && (e = r);
          break;
        case "NonFullScreenPageMode":
          if (r instanceof Name) switch (r.name) {
            case "UseNone":
            case "UseOutlines":
            case "UseThumbs":
            case "UseOC":
              e = r.name;
              break;
            default:
              e = "UseNone";
          }
          break;
        case "Direction":
          if (r instanceof Name) switch (r.name) {
            case "L2R":
            case "R2L":
              e = r.name;
              break;
            default:
              e = "L2R";
          }
          break;
        case "ViewArea":
        case "ViewClip":
        case "PrintArea":
        case "PrintClip":
          if (r instanceof Name) switch (r.name) {
            case "MediaBox":
            case "CropBox":
            case "BleedBox":
            case "TrimBox":
            case "ArtBox":
              e = r.name;
              break;
            default:
              e = "CropBox";
          }
          break;
        case "PrintScaling":
          if (r instanceof Name) switch (r.name) {
            case "None":
            case "AppDefault":
              e = r.name;
              break;
            default:
              e = "AppDefault";
          }
          break;
        case "Duplex":
          if (r instanceof Name) switch (r.name) {
            case "Simplex":
            case "DuplexFlipShortEdge":
            case "DuplexFlipLongEdge":
              e = r.name;
              break;
            default:
              e = "None";
          }
          break;
        case "PrintPageRange":
          if (Array.isArray(r) && r.length % 2 == 0) {
            r.every((e, t, a) => Number.isInteger(e) && e > 0 && (0 === t || e >= a[t - 1]) && e <= this.numPages) && (e = r);
          }
          break;
        case "NumCopies":
          Number.isInteger(r) && r > 0 && (e = r);
          break;
        default:
          warn(`Ignoring non-standard key in ViewerPreferences: ${a}.`);
          continue;
      }
      if (void 0 !== e) {
        t ??= Object.create(null);
        t[a] = e;
      } else warn(`Bad value, for key "${a}", in ViewerPreferences: ${r}.`);
    }
    return shadow(this, "viewerPreferences", t);
  }
  get openAction() {
    const e = this.#ge.get("OpenAction"),
      t = Object.create(null);
    if (e instanceof Dict) {
      const a = new Dict(this.xref);
      a.set("A", e);
      const r = {
        url: null,
        dest: null,
        action: null
      };
      Catalog.parseDestDictionary({
        destDict: a,
        resultObj: r
      });
      Array.isArray(r.dest) ? t.dest = r.dest : r.action && (t.action = r.action);
    } else Rn(e) && (t.dest = e);
    return shadow(this, "openAction", objectSize(t) > 0 ? t : null);
  }
  get attachments() {
    const e = this.#ge.get("Names");
    let t = null;
    if (e instanceof Dict && e.has("EmbeddedFiles")) {
      const a = new NameTree(e.getRaw("EmbeddedFiles"), this.xref);
      for (const [e, r] of a.getAll()) {
        const a = new FileSpec(r, this.xref);
        t ??= Object.create(null);
        t[stringToPDFString(e, !0)] = a.serializable;
      }
    }
    return shadow(this, "attachments", t);
  }
  get xfaImages() {
    const e = this.#ge.get("Names");
    let t = null;
    if (e instanceof Dict && e.has("XFAImages")) {
      const a = new NameTree(e.getRaw("XFAImages"), this.xref);
      for (const [e, r] of a.getAll()) if (r instanceof BaseStream) {
        t ??= new Map();
        t.set(stringToPDFString(e, !0), r.getBytes());
      }
    }
    return shadow(this, "xfaImages", t);
  }
  #ke() {
    const e = this.#ge.get("Names");
    let t = null;
    function appendIfJavaScriptDict(e, a) {
      if (!(a instanceof Dict)) return;
      if (!isName(a.get("S"), "JavaScript")) return;
      let r = a.get("JS");
      if (r instanceof BaseStream) r = r.getString();else if ("string" != typeof r) return;
      r = stringToPDFString(r, !0).replaceAll("\0", "");
      r && (t ||= new Map()).set(e, r);
    }
    if (e instanceof Dict && e.has("JavaScript")) {
      const t = new NameTree(e.getRaw("JavaScript"), this.xref);
      for (const [e, a] of t.getAll()) appendIfJavaScriptDict(stringToPDFString(e, !0), a);
    }
    const a = this.#ge.get("OpenAction");
    a && appendIfJavaScriptDict("OpenAction", a);
    return t;
  }
  get jsActions() {
    const e = this.#ke();
    let t = collectActions(this.xref, this.#ge, ae);
    if (e) {
      t ||= Object.create(null);
      for (const [a, r] of e) a in t ? t[a].push(r) : t[a] = [r];
    }
    return shadow(this, "jsActions", t);
  }
  async cleanup(e = !1) {
    clearGlobalCaches();
    this.globalColorSpaceCache.clear();
    this.globalImageCache.clear(e);
    this.pageKidsCountCache.clear();
    this.pageIndexCache.clear();
    this.pageDictCache.clear();
    this.nonBlendModesSet.clear();
    for (const {
      dict: e
    } of await Promise.all(this.fontCache)) delete e.cacheKey;
    this.fontCache.clear();
    this.builtInCMapCache.clear();
    this.standardFontDataCache.clear();
    this.systemFontCache.clear();
  }
  async getPageDict(e) {
    const t = [this.toplevelPagesDict],
      a = new RefSet(),
      r = this.#ge.getRaw("Pages");
    r instanceof Ref && a.put(r);
    const i = this.xref,
      n = this.pageKidsCountCache,
      s = this.pageIndexCache,
      o = this.pageDictCache;
    let c = 0;
    for (; t.length;) {
      const r = t.pop();
      if (r instanceof Ref) {
        const l = n.get(r);
        if (l >= 0 && c + l <= e) {
          c += l;
          continue;
        }
        if (a.has(r)) throw new FormatError("Pages tree contains circular reference.");
        a.put(r);
        const h = await (o.get(r) || i.fetchAsync(r));
        if (h instanceof Dict) {
          let t = h.getRaw("Type");
          t instanceof Ref && (t = await i.fetchAsync(t));
          if (isName(t, "Page") || !h.has("Kids")) {
            n.has(r) || n.put(r, 1);
            s.has(r) || s.put(r, c);
            if (c === e) return [h, r];
            c++;
            continue;
          }
        }
        t.push(h);
        continue;
      }
      if (!(r instanceof Dict)) throw new FormatError("Page dictionary kid reference points to wrong type of object.");
      const {
        objId: l
      } = r;
      let h = r.getRaw("Count");
      h instanceof Ref && (h = await i.fetchAsync(h));
      if (Number.isInteger(h) && h >= 0) {
        l && !n.has(l) && n.put(l, h);
        if (c + h <= e) {
          c += h;
          continue;
        }
      }
      let u = r.getRaw("Kids");
      u instanceof Ref && (u = await i.fetchAsync(u));
      if (!Array.isArray(u)) {
        let t = r.getRaw("Type");
        t instanceof Ref && (t = await i.fetchAsync(t));
        if (isName(t, "Page") || !r.has("Kids")) {
          if (c === e) return [r, null];
          c++;
          continue;
        }
        throw new FormatError("Page dictionary kids object is not an array.");
      }
      for (let e = u.length - 1; e >= 0; e--) {
        const a = u[e];
        t.push(a);
        r === this.toplevelPagesDict && a instanceof Ref && !o.has(a) && o.put(a, i.fetchAsync(a));
      }
    }
    throw new Error(`Page index ${e} not found.`);
  }
  async getAllPageDicts(e = !1) {
    const {
        ignoreErrors: t
      } = this.pdfManager.evaluatorOptions,
      a = [{
        currentNode: this.toplevelPagesDict,
        posInKids: 0
      }],
      r = new RefSet(),
      i = this.#ge.getRaw("Pages");
    i instanceof Ref && r.put(i);
    const n = new Map(),
      s = this.xref,
      o = this.pageIndexCache;
    let c = 0;
    function addPageDict(e, t) {
      t && !o.has(t) && o.put(t, c);
      n.set(c++, [e, t]);
    }
    function addPageError(a) {
      if (a instanceof XRefEntryException && !e) throw a;
      if (e && t && 0 === c) {
        warn(`getAllPageDicts - Skipping invalid first page: "${a}".`);
        a = Dict.empty;
      }
      n.set(c++, [a, null]);
    }
    for (; a.length > 0;) {
      const e = a.at(-1),
        {
          currentNode: t,
          posInKids: i
        } = e;
      let n = t.getRaw("Kids");
      if (n instanceof Ref) try {
        n = await s.fetchAsync(n);
      } catch (e) {
        addPageError(e);
        break;
      }
      if (!Array.isArray(n)) {
        addPageError(new FormatError("Page dictionary kids object is not an array."));
        break;
      }
      if (i >= n.length) {
        a.pop();
        continue;
      }
      const o = n[i];
      let c;
      if (o instanceof Ref) {
        if (r.has(o)) {
          addPageError(new FormatError("Pages tree contains circular reference."));
          break;
        }
        r.put(o);
        try {
          c = await s.fetchAsync(o);
        } catch (e) {
          addPageError(e);
          break;
        }
      } else c = o;
      if (!(c instanceof Dict)) {
        addPageError(new FormatError("Page dictionary kid reference points to wrong type of object."));
        break;
      }
      let l = c.getRaw("Type");
      if (l instanceof Ref) try {
        l = await s.fetchAsync(l);
      } catch (e) {
        addPageError(e);
        break;
      }
      isName(l, "Page") || !c.has("Kids") ? addPageDict(c, o instanceof Ref ? o : null) : a.push({
        currentNode: c,
        posInKids: 0
      });
      e.posInKids++;
    }
    return n;
  }
  getPageIndex(e) {
    const t = this.pageIndexCache.get(e);
    if (void 0 !== t) return Promise.resolve(t);
    const a = this.xref;
    let r = 0;
    const next = t => function pagesBeforeRef(t) {
      let r,
        i = 0;
      return a.fetchAsync(t).then(function (a) {
        if (isRefsEqual(t, e) && !isDict(a, "Page") && !(a instanceof Dict && !a.has("Type") && a.has("Contents"))) throw new FormatError("The reference does not point to a /Page dictionary.");
        if (!a) return null;
        if (!(a instanceof Dict)) throw new FormatError("Node must be a dictionary.");
        r = a.getRaw("Parent");
        return a.getAsync("Parent");
      }).then(function (e) {
        if (!e) return null;
        if (!(e instanceof Dict)) throw new FormatError("Parent must be a dictionary.");
        return e.getAsync("Kids");
      }).then(function (e) {
        if (!e) return null;
        const n = [];
        let s = !1;
        for (const r of e) {
          if (!(r instanceof Ref)) throw new FormatError("Kid must be a reference.");
          if (isRefsEqual(r, t)) {
            s = !0;
            break;
          }
          n.push(a.fetchAsync(r).then(function (e) {
            if (!(e instanceof Dict)) throw new FormatError("Kid node must be a dictionary.");
            e.has("Count") ? i += e.get("Count") : i++;
          }));
        }
        if (!s) throw new FormatError("Kid reference not found in parent's kids.");
        return Promise.all(n).then(() => [i, r]);
      });
    }(t).then(t => {
      if (!t) {
        this.pageIndexCache.put(e, r);
        return r;
      }
      const [a, i] = t;
      r += a;
      return next(i);
    });
    return next(e);
  }
  get baseUrl() {
    const e = this.#ge.get("URI");
    if (e instanceof Dict) {
      const t = e.get("Base");
      if ("string" == typeof t) {
        const e = createValidAbsoluteUrl(t, null, {
          tryConvertEncoding: !0
        });
        if (e) return shadow(this, "baseUrl", e.href);
      }
    }
    return shadow(this, "baseUrl", this.pdfManager.docBaseUrl);
  }
  static parseDestDictionary({
    destDict: e,
    resultObj: t,
    docBaseUrl: a = null,
    docAttachments: r = null
  }) {
    if (!(e instanceof Dict)) {
      warn("parseDestDictionary: `destDict` must be a dictionary.");
      return;
    }
    let i,
      n,
      s = e.get("A");
    if (!(s instanceof Dict)) if (e.has("Dest")) s = e.get("Dest");else {
      s = e.get("AA");
      s instanceof Dict && (s.has("D") ? s = s.get("D") : s.has("U") && (s = s.get("U")));
    }
    if (s instanceof Dict) {
      const e = s.get("S");
      if (!(e instanceof Name)) {
        warn("parseDestDictionary: Invalid type in Action dictionary.");
        return;
      }
      const a = e.name;
      switch (a) {
        case "ResetForm":
          const e = s.get("Flags"),
            o = !(1 & ("number" == typeof e ? e : 0)),
            c = [],
            l = [];
          for (const e of s.get("Fields") || []) e instanceof Ref ? l.push(e.toString()) : "string" == typeof e && c.push(stringToPDFString(e));
          t.resetForm = {
            fields: c,
            refs: l,
            include: o
          };
          break;
        case "URI":
          i = s.get("URI");
          i instanceof Name && (i = "/" + i.name);
          break;
        case "GoTo":
          n = s.get("D");
          break;
        case "Launch":
        case "GoToR":
          const h = s.get("F");
          if (h instanceof Dict) {
            const e = new FileSpec(h, null, !0),
              {
                rawFilename: t
              } = e.serializable;
            i = t;
          } else "string" == typeof h && (i = h);
          const u = fetchRemoteDest(s);
          u && "string" == typeof i && (i = i.split("#", 1)[0] + "#" + u);
          const d = s.get("NewWindow");
          "boolean" == typeof d && (t.newWindow = d);
          break;
        case "GoToE":
          const f = s.get("T");
          let g;
          if (r && f instanceof Dict) {
            const e = f.get("R"),
              t = f.get("N");
            isName(e, "C") && "string" == typeof t && (g = r[stringToPDFString(t, !0)]);
          }
          if (g) {
            t.attachment = g;
            const e = fetchRemoteDest(s);
            e && (t.attachmentDest = e);
          } else warn('parseDestDictionary - unimplemented "GoToE" action.');
          break;
        case "Named":
          const p = s.get("N");
          p instanceof Name && (t.action = p.name);
          break;
        case "SetOCGState":
          const m = s.get("State"),
            b = s.get("PreserveRB");
          if (!Array.isArray(m) || 0 === m.length) break;
          const y = [];
          for (const e of m) if (e instanceof Name) switch (e.name) {
            case "ON":
            case "OFF":
            case "Toggle":
              y.push(e.name);
          } else e instanceof Ref && y.push(e.toString());
          if (y.length !== m.length) break;
          t.setOCGState = {
            state: y,
            preserveRB: "boolean" != typeof b || b
          };
          break;
        case "JavaScript":
          const w = s.get("JS");
          let x;
          w instanceof BaseStream ? x = w.getString() : "string" == typeof w && (x = w);
          const S = x && recoverJsURL(stringToPDFString(x, !0));
          if (S) {
            i = S.url;
            t.newWindow = S.newWindow;
            break;
          }
        default:
          if ("JavaScript" === a || "SubmitForm" === a) break;
          warn(`parseDestDictionary - unsupported action: "${a}".`);
      }
    } else e.has("Dest") && (n = e.get("Dest"));
    if ("string" == typeof i) {
      const e = createValidAbsoluteUrl(i, a, {
        addDefaultProtocol: !0,
        tryConvertEncoding: !0
      });
      e && (t.url = e.href);
      t.unsafeUrl = i;
    }
    if (n) {
      n instanceof Name && (n = n.name);
      "string" == typeof n ? t.dest = stringToPDFString(n, !0) : Rn(n) && (t.dest = n);
    }
  }
}
function mayHaveChildren(e) {
  return e instanceof Ref || e instanceof Dict || e instanceof BaseStream || Array.isArray(e);
}
function addChildren(e, t) {
  if (e instanceof Dict) e = e.getRawValues();else if (e instanceof BaseStream) e = e.dict.getRawValues();else if (!Array.isArray(e)) return;
  for (const a of e) mayHaveChildren(a) && t.push(a);
}
class ObjectLoader {
  refSet = new RefSet();
  constructor(e, t, a) {
    this.dict = e;
    this.keys = t;
    this.xref = a;
  }
  async load() {
    const {
        keys: e,
        dict: t
      } = this,
      a = [];
    for (const r of e) {
      const e = t.getRaw(r);
      void 0 !== e && a.push(e);
    }
    await this.#Ce(a);
    this.refSet = null;
  }
  async #Ce(e) {
    const t = [],
      a = [];
    for (; e.length;) {
      let r = e.pop();
      if (r instanceof Ref) {
        if (this.refSet.has(r)) continue;
        try {
          this.refSet.put(r);
          r = this.xref.fetch(r);
        } catch (e) {
          if (!(e instanceof MissingDataException)) {
            warn(`ObjectLoader.#walk - requesting all data: "${e}".`);
            await this.xref.stream.manager.requestAllChunks();
            return;
          }
          t.push(r);
          a.push({
            begin: e.begin,
            end: e.end
          });
        }
      }
      if (r instanceof BaseStream) {
        const e = r.getBaseStreams();
        if (e) {
          let i = !1;
          for (const t of e) if (!t.isDataLoaded) {
            i = !0;
            a.push({
              begin: t.start,
              end: t.end
            });
          }
          i && t.push(r);
        }
      }
      addChildren(r, e);
    }
    if (a.length) {
      await this.xref.stream.manager.requestRanges(a);
      for (const e of t) e instanceof Ref && this.refSet.remove(e);
      await this.#Ce(t);
    }
  }
  static async load(e, t, a) {
    if (a.stream.isDataLoaded) return;
    const r = new ObjectLoader(e, t, a);
    await r.load();
  }
}
const Nn = Symbol(),
  En = Symbol(),
  Pn = Symbol(),
  Ln = Symbol(),
  _n = Symbol(),
  jn = Symbol(),
  Un = Symbol(),
  Xn = Symbol(),
  qn = Symbol(),
  Hn = Symbol("content"),
  Wn = Symbol("data"),
  zn = Symbol(),
  $n = Symbol("extra"),
  Gn = Symbol(),
  Vn = Symbol(),
  Kn = Symbol(),
  Jn = Symbol(),
  Yn = Symbol(),
  Zn = Symbol(),
  Qn = Symbol(),
  es = Symbol(),
  ts = Symbol(),
  as = Symbol(),
  rs = Symbol(),
  is = Symbol(),
  ns = Symbol(),
  ss = Symbol(),
  os = Symbol(),
  cs = Symbol(),
  ls = Symbol(),
  hs = Symbol(),
  us = Symbol(),
  ds = Symbol(),
  fs = Symbol(),
  gs = Symbol(),
  ps = Symbol(),
  ms = Symbol(),
  bs = Symbol(),
  ys = Symbol(),
  ws = Symbol(),
  xs = Symbol(),
  Ss = Symbol(),
  As = Symbol(),
  ks = Symbol(),
  Cs = Symbol(),
  vs = Symbol("namespaceId"),
  Fs = Symbol("nodeName"),
  Is = Symbol(),
  Ts = Symbol(),
  Os = Symbol(),
  Ms = Symbol(),
  Ds = Symbol(),
  Bs = Symbol(),
  Rs = Symbol(),
  Ns = Symbol(),
  Es = Symbol("root"),
  Ls = Symbol(),
  _s = Symbol(),
  js = Symbol(),
  Us = Symbol(),
  Xs = Symbol(),
  qs = Symbol(),
  Hs = Symbol(),
  Ws = Symbol(),
  zs = Symbol(),
  $s = Symbol(),
  Gs = Symbol(),
  Vs = Symbol("uid"),
  Ks = Symbol(),
  Js = {
    config: {
      id: 0,
      check: e => e.startsWith("http://www.xfa.org/schema/xci/")
    },
    connectionSet: {
      id: 1,
      check: e => e.startsWith("http://www.xfa.org/schema/xfa-connection-set/")
    },
    datasets: {
      id: 2,
      check: e => e.startsWith("http://www.xfa.org/schema/xfa-data/")
    },
    form: {
      id: 3,
      check: e => e.startsWith("http://www.xfa.org/schema/xfa-form/")
    },
    localeSet: {
      id: 4,
      check: e => e.startsWith("http://www.xfa.org/schema/xfa-locale-set/")
    },
    pdf: {
      id: 5,
      check: e => "http://ns.adobe.com/xdp/pdf/" === e
    },
    signature: {
      id: 6,
      check: e => "http://www.w3.org/2000/09/xmldsig#" === e
    },
    sourceSet: {
      id: 7,
      check: e => e.startsWith("http://www.xfa.org/schema/xfa-source-set/")
    },
    stylesheet: {
      id: 8,
      check: e => "http://www.w3.org/1999/XSL/Transform" === e
    },
    template: {
      id: 9,
      check: e => e.startsWith("http://www.xfa.org/schema/xfa-template/")
    },
    xdc: {
      id: 10,
      check: e => e.startsWith("http://www.xfa.org/schema/xdc/")
    },
    xdp: {
      id: 11,
      check: e => "http://ns.adobe.com/xdp/" === e
    },
    xfdf: {
      id: 12,
      check: e => "http://ns.adobe.com/xfdf/" === e
    },
    xhtml: {
      id: 13,
      check: e => "http://www.w3.org/1999/xhtml" === e
    },
    xmpmeta: {
      id: 14,
      check: e => "http://ns.adobe.com/xmpmeta/" === e
    }
  },
  Ys = {
    pt: e => e,
    cm: e => e / 2.54 * 72,
    mm: e => e / 25.4 * 72,
    in: e => 72 * e,
    px: e => e
  },
  Zs = /([+-]?\d+\.?\d*)(.*)/;
function stripQuotes(e) {
  return e.startsWith("'") || e.startsWith('"') ? e.slice(1, -1) : e;
}
function getInteger({
  data: e,
  defaultValue: t,
  validate: a
}) {
  if (!e) return t;
  e = e.trim();
  const r = parseInt(e, 10);
  return !isNaN(r) && a(r) ? r : t;
}
function getFloat({
  data: e,
  defaultValue: t,
  validate: a
}) {
  if (!e) return t;
  e = e.trim();
  const r = parseFloat(e);
  return !isNaN(r) && a(r) ? r : t;
}
function getKeyword({
  data: e,
  defaultValue: t,
  validate: a
}) {
  return e && a(e = e.trim()) ? e : t;
}
function getStringOption(e, t) {
  return getKeyword({
    data: e,
    defaultValue: t[0],
    validate: e => t.includes(e)
  });
}
function getMeasurement(e, t = "0") {
  t ||= "0";
  if (!e) return getMeasurement(t);
  const a = e.trim().match(Zs);
  if (!a) return getMeasurement(t);
  const [, r, i] = a,
    n = parseFloat(r);
  if (isNaN(n)) return getMeasurement(t);
  if (0 === n) return 0;
  const s = Ys[i];
  return s ? s(n) : n;
}