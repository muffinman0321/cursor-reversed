class XRef {
  constructor(e, t) {
    this.stream = e;
    this.pdfManager = t;
    this.entries = [];
    this._xrefStms = new Set();
    this._cacheMap = new Map();
    this._pendingRefs = new RefSet();
    this._newPersistentRefNum = null;
    this._newTemporaryRefNum = null;
    this._persistentRefsCache = null;
  }
  getNewPersistentRef(e) {
    null === this._newPersistentRefNum && (this._newPersistentRefNum = this.entries.length || 1);
    const t = this._newPersistentRefNum++;
    this._cacheMap.set(t, e);
    return Ref.get(t, 0);
  }
  getNewTemporaryRef() {
    if (null === this._newTemporaryRefNum) {
      this._newTemporaryRefNum = this.entries.length || 1;
      if (this._newPersistentRefNum) {
        this._persistentRefsCache = new Map();
        for (let e = this._newTemporaryRefNum; e < this._newPersistentRefNum; e++) {
          this._persistentRefsCache.set(e, this._cacheMap.get(e));
          this._cacheMap.delete(e);
        }
      }
    }
    return Ref.get(this._newTemporaryRefNum++, 0);
  }
  resetNewTemporaryRef() {
    this._newTemporaryRefNum = null;
    if (this._persistentRefsCache) for (const [e, t] of this._persistentRefsCache) this._cacheMap.set(e, t);
    this._persistentRefsCache = null;
  }
  setStartXRef(e) {
    this.startXRefQueue = [e];
  }
  parse(e = !1) {
    let t, a, r;
    if (e) {
      warn("Indexing all PDF objects");
      t = this.indexObjects();
    } else t = this.readXRef();
    t.assignXref(this);
    this.trailer = t;
    try {
      a = t.get("Encrypt");
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn(`XRef.parse - Invalid "Encrypt" reference: "${e}".`);
    }
    if (a instanceof Dict) {
      const e = t.get("ID"),
        r = e?.length ? e[0] : "";
      a.suppressEncryption = !0;
      this.encrypt = new CipherTransformFactory(a, r, this.pdfManager.password);
    }
    try {
      r = t.get("Root");
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn(`XRef.parse - Invalid "Root" reference: "${e}".`);
    }
    if (r instanceof Dict) try {
      if (r.get("Pages") instanceof Dict) {
        this.root = r;
        return;
      }
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn(`XRef.parse - Invalid "Pages" reference: "${e}".`);
    }
    if (!e) throw new XRefParseException();
    throw new InvalidPDFException("Invalid Root reference.");
  }
  processXRefTable(e) {
    "tableState" in this || (this.tableState = {
      entryNum: 0,
      streamPos: e.lexer.stream.pos,
      parserBuf1: e.buf1,
      parserBuf2: e.buf2
    });
    if (!isCmd(this.readXRefTable(e), "trailer")) throw new FormatError("Invalid XRef table: could not find trailer dictionary");
    let t = e.getObj();
    t instanceof Dict || !t.dict || (t = t.dict);
    if (!(t instanceof Dict)) throw new FormatError("Invalid XRef table: could not parse trailer dictionary");
    delete this.tableState;
    return t;
  }
  readXRefTable(e) {
    const t = e.lexer.stream,
      a = this.tableState;
    t.pos = a.streamPos;
    e.buf1 = a.parserBuf1;
    e.buf2 = a.parserBuf2;
    let r;
    for (;;) {
      if (!("firstEntryNum" in a) || !("entryCount" in a)) {
        if (isCmd(r = e.getObj(), "trailer")) break;
        a.firstEntryNum = r;
        a.entryCount = e.getObj();
      }
      let i = a.firstEntryNum;
      const n = a.entryCount;
      if (!Number.isInteger(i) || !Number.isInteger(n)) throw new FormatError("Invalid XRef table: wrong types in subsection header");
      for (let r = a.entryNum; r < n; r++) {
        a.streamPos = t.pos;
        a.entryNum = r;
        a.parserBuf1 = e.buf1;
        a.parserBuf2 = e.buf2;
        const s = {};
        s.offset = e.getObj();
        s.gen = e.getObj();
        const o = e.getObj();
        if (o instanceof Cmd) switch (o.cmd) {
          case "f":
            s.free = !0;
            break;
          case "n":
            s.uncompressed = !0;
        }
        if (!Number.isInteger(s.offset) || !Number.isInteger(s.gen) || !s.free && !s.uncompressed) throw new FormatError(`Invalid entry in XRef subsection: ${i}, ${n}`);
        0 === r && s.free && 1 === i && (i = 0);
        this.entries[r + i] || (this.entries[r + i] = s);
      }
      a.entryNum = 0;
      a.streamPos = t.pos;
      a.parserBuf1 = e.buf1;
      a.parserBuf2 = e.buf2;
      delete a.firstEntryNum;
      delete a.entryCount;
    }
    if (this.entries[0] && !this.entries[0].free) throw new FormatError("Invalid XRef table: unexpected first object");
    return r;
  }
  processXRefStream(e) {
    if (!("streamState" in this)) {
      const {
          dict: t,
          pos: a
        } = e,
        r = t.get("W"),
        i = t.get("Index") || [0, t.get("Size")];
      this.streamState = {
        entryRanges: i,
        byteWidths: r,
        entryNum: 0,
        streamPos: a
      };
    }
    this.readXRefStream(e);
    delete this.streamState;
    return e.dict;
  }
  readXRefStream(e) {
    const t = this.streamState;
    e.pos = t.streamPos;
    const [a, r, i] = t.byteWidths,
      n = t.entryRanges;
    for (; n.length > 0;) {
      const [s, o] = n;
      if (!Number.isInteger(s) || !Number.isInteger(o)) throw new FormatError(`Invalid XRef range fields: ${s}, ${o}`);
      if (!Number.isInteger(a) || !Number.isInteger(r) || !Number.isInteger(i)) throw new FormatError(`Invalid XRef entry fields length: ${s}, ${o}`);
      for (let n = t.entryNum; n < o; ++n) {
        t.entryNum = n;
        t.streamPos = e.pos;
        let o = 0,
          c = 0,
          l = 0;
        for (let t = 0; t < a; ++t) {
          const t = e.getByte();
          if (-1 === t) throw new FormatError("Invalid XRef byteWidths 'type'.");
          o = o << 8 | t;
        }
        0 === a && (o = 1);
        for (let t = 0; t < r; ++t) {
          const t = e.getByte();
          if (-1 === t) throw new FormatError("Invalid XRef byteWidths 'offset'.");
          c = c << 8 | t;
        }
        for (let t = 0; t < i; ++t) {
          const t = e.getByte();
          if (-1 === t) throw new FormatError("Invalid XRef byteWidths 'generation'.");
          l = l << 8 | t;
        }
        const h = {};
        h.offset = c;
        h.gen = l;
        switch (o) {
          case 0:
            h.free = !0;
            break;
          case 1:
            h.uncompressed = !0;
            break;
          case 2:
            break;
          default:
            throw new FormatError(`Invalid XRef entry type: ${o}`);
        }
        this.entries[s + n] || (this.entries[s + n] = h);
      }
      t.entryNum = 0;
      t.streamPos = e.pos;
      n.splice(0, 2);
    }
  }
  indexObjects() {
    function readToken(e, t) {
      let a = "",
        r = e[t];
      for (; 10 !== r && 13 !== r && 60 !== r && !(++t >= e.length);) {
        a += String.fromCharCode(r);
        r = e[t];
      }
      return a;
    }
    function skipUntil(e, t, a) {
      const r = a.length,
        i = e.length;
      let n = 0;
      for (; t < i;) {
        let i = 0;
        for (; i < r && e[t + i] === a[i];) ++i;
        if (i >= r) break;
        t++;
        n++;
      }
      return n;
    }
    const e = /\b(endobj|\d+\s+\d+\s+obj|xref|trailer\s*<<)\b/g,
      t = /\b(startxref|\d+\s+\d+\s+obj)\b/g,
      a = /^(\d+)\s+(\d+)\s+obj\b/,
      r = new Uint8Array([116, 114, 97, 105, 108, 101, 114]),
      i = new Uint8Array([115, 116, 97, 114, 116, 120, 114, 101, 102]),
      n = new Uint8Array([47, 88, 82, 101, 102]);
    this.entries.length = 0;
    this._cacheMap.clear();
    const s = this.stream;
    s.pos = 0;
    const o = s.getBytes(),
      c = bytesToString(o),
      l = o.length;
    let h = s.start;
    const u = [],
      d = [];
    for (; h < l;) {
      let f = o[h];
      if (9 === f || 10 === f || 13 === f || 32 === f) {
        ++h;
        continue;
      }
      if (37 === f) {
        do {
          ++h;
          if (h >= l) break;
          f = o[h];
        } while (10 !== f && 13 !== f);
        continue;
      }
      const g = readToken(o, h);
      let p;
      if (g.startsWith("xref") && (4 === g.length || /\s/.test(g[4]))) {
        h += skipUntil(o, h, r);
        u.push(h);
        h += skipUntil(o, h, i);
      } else if (p = a.exec(g)) {
        const t = 0 | p[1],
          a = 0 | p[2],
          r = h + g.length;
        let i,
          u = !1;
        if (this.entries[t]) {
          if (this.entries[t].gen === a) try {
            new Parser({
              lexer: new Lexer(s.makeSubStream(r))
            }).getObj();
            u = !0;
          } catch (e) {
            e instanceof ParserEOFException ? warn(`indexObjects -- checking object (${g}): "${e}".`) : u = !0;
          }
        } else u = !0;
        u && (this.entries[t] = {
          offset: h - s.start,
          gen: a,
          uncompressed: !0
        });
        e.lastIndex = r;
        const f = e.exec(c);
        if (f) {
          i = e.lastIndex + 1 - h;
          if ("endobj" !== f[1]) {
            warn(`indexObjects: Found "${f[1]}" inside of another "obj", caused by missing "endobj" -- trying to recover.`);
            i -= f[1].length + 1;
          }
        } else i = l - h;
        const m = o.subarray(h, h + i),
          b = skipUntil(m, 0, n);
        if (b < i && m[b + 5] < 64) {
          d.push(h - s.start);
          this._xrefStms.add(h - s.start);
        }
        h += i;
      } else if (g.startsWith("trailer") && (7 === g.length || /\s/.test(g[7]))) {
        u.push(h);
        const e = h + g.length;
        let a;
        t.lastIndex = e;
        const r = t.exec(c);
        if (r) {
          a = t.lastIndex + 1 - h;
          if ("startxref" !== r[1]) {
            warn(`indexObjects: Found "${r[1]}" after "trailer", caused by missing "startxref" -- trying to recover.`);
            a -= r[1].length + 1;
          }
        } else a = l - h;
        h += a;
      } else h += g.length + 1;
    }
    for (const e of d) {
      this.startXRefQueue.push(e);
      this.readXRef(!0);
    }
    const f = [];
    let g,
      p,
      m = !1;
    for (const e of u) {
      s.pos = e;
      const t = new Parser({
        lexer: new Lexer(s),
        xref: this,
        allowStreams: !0,
        recoveryMode: !0
      });
      if (!isCmd(t.getObj(), "trailer")) continue;
      const a = t.getObj();
      if (a instanceof Dict) {
        f.push(a);
        a.has("Encrypt") && (m = !0);
      }
    }
    for (const e of [...f, "genFallback", ...f]) {
      if ("genFallback" === e) {
        if (!p) break;
        this._generationFallback = !0;
        continue;
      }
      let t = !1;
      try {
        const a = e.get("Root");
        if (!(a instanceof Dict)) continue;
        const r = a.get("Pages");
        if (!(r instanceof Dict)) continue;
        const i = r.get("Count");
        Number.isInteger(i) && (t = !0);
      } catch (e) {
        p = e;
        continue;
      }
      if (t && (!m || e.has("Encrypt")) && e.has("ID")) return e;
      g = e;
    }
    if (g) return g;
    if (this.topDict) return this.topDict;
    if (!f.length) for (const e in this.entries) {
      if (!Object.hasOwn(this.entries, e)) continue;
      const t = this.entries[e],
        a = Ref.get(parseInt(e), t.gen);
      let r;
      try {
        r = this.fetch(a);
      } catch {
        continue;
      }
      r instanceof BaseStream && (r = r.dict);
      if (r instanceof Dict && r.has("Root")) return r;
    }
    throw new InvalidPDFException("Invalid PDF structure.");
  }
  readXRef(e = !1) {
    const t = this.stream,
      a = new Set();
    for (; this.startXRefQueue.length;) {
      try {
        const e = this.startXRefQueue[0];
        if (a.has(e)) {
          warn("readXRef - skipping XRef table since it was already parsed.");
          this.startXRefQueue.shift();
          continue;
        }
        a.add(e);
        t.pos = e + t.start;
        const r = new Parser({
          lexer: new Lexer(t),
          xref: this,
          allowStreams: !0
        });
        let i,
          n = r.getObj();
        if (isCmd(n, "xref")) {
          i = this.processXRefTable(r);
          this.topDict || (this.topDict = i);
          n = i.get("XRefStm");
          if (Number.isInteger(n) && !this._xrefStms.has(n)) {
            this._xrefStms.add(n);
            this.startXRefQueue.push(n);
          }
        } else {
          if (!Number.isInteger(n)) throw new FormatError("Invalid XRef stream header");
          if (!(Number.isInteger(r.getObj()) && isCmd(r.getObj(), "obj") && (n = r.getObj()) instanceof BaseStream)) throw new FormatError("Invalid XRef stream");
          i = this.processXRefStream(n);
          this.topDict || (this.topDict = i);
          if (!i) throw new FormatError("Failed to read XRef stream");
        }
        n = i.get("Prev");
        Number.isInteger(n) ? this.startXRefQueue.push(n) : n instanceof Ref && this.startXRefQueue.push(n.num);
      } catch (e) {
        if (e instanceof MissingDataException) throw e;
        info("(while reading XRef): " + e);
      }
      this.startXRefQueue.shift();
    }
    if (this.topDict) return this.topDict;
    if (!e) throw new XRefParseException();
  }
  getEntry(e) {
    const t = this.entries[e];
    return t && !t.free && t.offset ? t : null;
  }
  fetchIfRef(e, t = !1) {
    return e instanceof Ref ? this.fetch(e, t) : e;
  }
  fetch(e, t = !1) {
    if (!(e instanceof Ref)) throw new Error("ref object is not a reference");
    const a = e.num,
      r = this._cacheMap.get(a);
    if (void 0 !== r) {
      r instanceof Dict && !r.objId && (r.objId = e.toString());
      return r;
    }
    let i = this.getEntry(a);
    if (null === i) return i;
    if (this._pendingRefs.has(e)) {
      this._pendingRefs.remove(e);
      warn(`Ignoring circular reference: ${e}.`);
      return ta;
    }
    this._pendingRefs.put(e);
    try {
      i = i.uncompressed ? this.fetchUncompressed(e, i, t) : this.fetchCompressed(e, i, t);
      this._pendingRefs.remove(e);
    } catch (t) {
      this._pendingRefs.remove(e);
      throw t;
    }
    i instanceof Dict ? i.objId = e.toString() : i instanceof BaseStream && (i.dict.objId = e.toString());
    return i;
  }
  fetchUncompressed(e, t, a = !1) {
    const r = e.gen;
    let i = e.num;
    if (t.gen !== r) {
      const n = `Inconsistent generation in XRef: ${e}`;
      if (this._generationFallback && t.gen < r) {
        warn(n);
        return this.fetchUncompressed(Ref.get(i, t.gen), t, a);
      }
      throw new XRefEntryException(n);
    }
    const n = this.stream.makeSubStream(t.offset + this.stream.start),
      s = new Parser({
        lexer: new Lexer(n),
        xref: this,
        allowStreams: !0
      }),
      o = s.getObj(),
      c = s.getObj(),
      l = s.getObj();
    if (o !== i || c !== r || !(l instanceof Cmd)) throw new XRefEntryException(`Bad (uncompressed) XRef entry: ${e}`);
    if ("obj" !== l.cmd) {
      if (l.cmd.startsWith("obj")) {
        i = parseInt(l.cmd.substring(3), 10);
        if (!Number.isNaN(i)) return i;
      }
      throw new XRefEntryException(`Bad (uncompressed) XRef entry: ${e}`);
    }
    (t = this.encrypt && !a ? s.getObj(this.encrypt.createCipherTransform(i, r)) : s.getObj()) instanceof BaseStream || this._cacheMap.set(i, t);
    return t;
  }
  fetchCompressed(e, t, a = !1) {
    const r = t.offset,
      i = this.fetch(Ref.get(r, 0));
    if (!(i instanceof BaseStream)) throw new FormatError("bad ObjStm stream");
    const n = i.dict.get("First"),
      s = i.dict.get("N");
    if (!Number.isInteger(n) || !Number.isInteger(s)) throw new FormatError("invalid first and n parameters for ObjStm stream");
    let o = new Parser({
      lexer: new Lexer(i),
      xref: this,
      allowStreams: !0
    });
    const c = new Array(s),
      l = new Array(s);
    for (let e = 0; e < s; ++e) {
      const t = o.getObj();
      if (!Number.isInteger(t)) throw new FormatError(`invalid object number in the ObjStm stream: ${t}`);
      const a = o.getObj();
      if (!Number.isInteger(a)) throw new FormatError(`invalid object offset in the ObjStm stream: ${a}`);
      c[e] = t;
      const i = this.getEntry(t);
      i?.offset === r && i.gen !== e && (i.gen = e);
      l[e] = a;
    }
    const h = (i.start || 0) + n,
      u = new Array(s);
    for (let e = 0; e < s; ++e) {
      const t = e < s - 1 ? l[e + 1] - l[e] : void 0;
      if (t < 0) throw new FormatError("Invalid offset in the ObjStm stream.");
      o = new Parser({
        lexer: new Lexer(i.makeSubStream(h + l[e], t, i.dict)),
        xref: this,
        allowStreams: !0
      });
      const a = o.getObj();
      u[e] = a;
      if (a instanceof BaseStream) continue;
      const n = c[e],
        d = this.entries[n];
      d && d.offset === r && d.gen === e && this._cacheMap.set(n, a);
    }
    if (void 0 === (t = u[t.gen])) throw new XRefEntryException(`Bad (compressed) XRef entry: ${e}`);
    return t;
  }
  async fetchIfRefAsync(e, t) {
    return e instanceof Ref ? this.fetchAsync(e, t) : e;
  }
  async fetchAsync(e, t) {
    try {
      return this.fetch(e, t);
    } catch (a) {
      if (!(a instanceof MissingDataException)) throw a;
      await this.pdfManager.requestRange(a.begin, a.end);
      return this.fetchAsync(e, t);
    }
  }
  getCatalogObj() {
    return this.root;
  }
}
const tc = [0, 0, 612, 792];
class Page {
  #We = !1;
  #ze = null;
  constructor({
    pdfManager: e,
    xref: t,
    pageIndex: a,
    pageDict: r,
    ref: i,
    globalIdFactory: n,
    fontCache: s,
    builtInCMapCache: o,
    standardFontDataCache: c,
    globalColorSpaceCache: l,
    globalImageCache: h,
    systemFontCache: u,
    nonBlendModesSet: d,
    xfaFactory: f
  }) {
    this.pdfManager = e;
    this.pageIndex = a;
    this.pageDict = r;
    this.xref = t;
    this.ref = i;
    this.fontCache = s;
    this.builtInCMapCache = o;
    this.standardFontDataCache = c;
    this.globalColorSpaceCache = l;
    this.globalImageCache = h;
    this.systemFontCache = u;
    this.nonBlendModesSet = d;
    this.evaluatorOptions = e.evaluatorOptions;
    this.xfaFactory = f;
    const g = {
      obj: 0
    };
    this._localIdFactory = class extends n {
      static createObjId() {
        return `p${a}_${++g.obj}`;
      }
      static getPageObjId() {
        return `p${i.toString()}`;
      }
    };
  }
  #$e(e) {
    return new PartialEvaluator({
      xref: this.xref,
      handler: e,
      pageIndex: this.pageIndex,
      idFactory: this._localIdFactory,
      fontCache: this.fontCache,
      builtInCMapCache: this.builtInCMapCache,
      standardFontDataCache: this.standardFontDataCache,
      globalColorSpaceCache: this.globalColorSpaceCache,
      globalImageCache: this.globalImageCache,
      systemFontCache: this.systemFontCache,
      options: this.evaluatorOptions
    });
  }
  #Ge(e, t = !1) {
    const a = getInheritableProperty({
      dict: this.pageDict,
      key: e,
      getArray: t,
      stopWhenFound: !1
    });
    return Array.isArray(a) ? 1 !== a.length && a[0] instanceof Dict ? Dict.merge({
      xref: this.xref,
      dictArray: a
    }) : a[0] : a;
  }
  get content() {
    return this.pageDict.getArray("Contents");
  }
  get resources() {
    const e = this.#Ge("Resources");
    return shadow(this, "resources", e instanceof Dict ? e : Dict.empty);
  }
  #Ve(e) {
    if (this.xfaData) return this.xfaData.bbox;
    const t = lookupNormalRect(this.#Ge(e, !0), null);
    if (t) {
      if (t[2] - t[0] > 0 && t[3] - t[1] > 0) return t;
      warn(`Empty, or invalid, /${e} entry.`);
    }
    return null;
  }
  get mediaBox() {
    return shadow(this, "mediaBox", this.#Ve("MediaBox") || tc);
  }
  get cropBox() {
    return shadow(this, "cropBox", this.#Ve("CropBox") || this.mediaBox);
  }
  get userUnit() {
    const e = this.pageDict.get("UserUnit");
    return shadow(this, "userUnit", "number" == typeof e && e > 0 ? e : 1);
  }
  get view() {
    const {
      cropBox: e,
      mediaBox: t
    } = this;
    if (e !== t && !isArrayEqual(e, t)) {
      const a = Util.intersect(e, t);
      if (a && a[2] - a[0] > 0 && a[3] - a[1] > 0) return shadow(this, "view", a);
      warn("Empty /CropBox and /MediaBox intersection.");
    }
    return shadow(this, "view", t);
  }
  get rotate() {
    let e = this.#Ge("Rotate") || 0;
    e % 90 != 0 ? e = 0 : e >= 360 ? e %= 360 : e < 0 && (e = (e % 360 + 360) % 360);
    return shadow(this, "rotate", e);
  }
  #Ke(e, t) {
    if (!this.evaluatorOptions.ignoreErrors) throw e;
    warn(`getContentStream - ignoring sub-stream (${t}): "${e}".`);
  }
  async getContentStream() {
    const e = await this.pdfManager.ensure(this, "content");
    return e instanceof BaseStream ? e : Array.isArray(e) ? new StreamsSequenceStream(e, this.#Ke.bind(this)) : new NullStream();
  }
  get xfaData() {
    return shadow(this, "xfaData", this.xfaFactory ? {
      bbox: this.xfaFactory.getBoundingBox(this.pageIndex)
    } : null);
  }
  async #Je(e, t, a) {
    const r = [];
    for (const i of e) if (i.id) {
      const e = Ref.fromString(i.id);
      if (!e) {
        warn(`A non-linked annotation cannot be modified: ${i.id}`);
        continue;
      }
      if (i.deleted) {
        t.put(e, e);
        if (i.popupRef) {
          const e = Ref.fromString(i.popupRef);
          e && t.put(e, e);
        }
        continue;
      }
      if (i.popup?.deleted) {
        const e = Ref.fromString(i.popupRef);
        e && t.put(e, e);
      }
      a?.put(e);
      i.ref = e;
      r.push(this.xref.fetchAsync(e).then(e => {
        e instanceof Dict && (i.oldAnnotation = e.clone());
      }, () => {
        warn(`Cannot fetch \`oldAnnotation\` for: ${e}.`);
      }));
      delete i.id;
    }
    await Promise.all(r);
  }
  async saveNewAnnotations(e, t, a, r, i) {
    if (this.xfaFactory) throw new Error("XFA: Cannot save new annotations.");
    const n = this.#$e(e),
      s = new RefSetCache(),
      o = new RefSet();
    await this.#Je(a, s, o);
    const c = this.pageDict,
      l = this.annotations.filter(e => !(e instanceof Ref && s.has(e))),
      h = await AnnotationFactory.saveNewAnnotations(n, t, a, r, i);
    for (const {
      ref: e
    } of h.annotations) e instanceof Ref && !o.has(e) && l.push(e);
    const u = c.clone();
    u.set("Annots", l);
    i.put(this.ref, {
      data: u
    });
    for (const e of s) i.put(e, {
      data: null
    });
  }
  async save(e, t, a, r) {
    const i = this.#$e(e),
      n = await this._parsedAnnotations,
      s = [];
    for (const e of n) s.push(e.save(i, t, a, r).catch(function (e) {
      warn(`save - ignoring annotation data during "${t.name}" task: "${e}".`);
      return null;
    }));
    return Promise.all(s);
  }
  async loadResources(e) {
    await (this.#ze ??= this.pdfManager.ensure(this, "resources"));
    await ObjectLoader.load(this.resources, e, this.xref);
  }
  async #Ye(e, t) {
    const a = e?.get("Resources");
    if (!(a instanceof Dict && a.size)) return this.resources;
    await ObjectLoader.load(a, t, this.xref);
    return Dict.merge({
      xref: this.xref,
      dictArray: [a, this.resources],
      mergeSubDicts: !0
    });
  }
  async getOperatorList({
    handler: e,
    sink: t,
    task: a,
    intent: r,
    cacheKey: i,
    annotationStorage: c = null,
    modifiedIds: d = null
  }) {
    const g = this.getContentStream(),
      p = this.loadResources(ha),
      m = this.#$e(e),
      b = this.xfaFactory ? null : getNewAnnotationsMap(c),
      y = b?.get(this.pageIndex);
    let w = Promise.resolve(null),
      x = null;
    if (y) {
      const e = this.pdfManager.ensureDoc("annotationGlobals");
      let t;
      const r = new Set();
      for (const {
        bitmapId: e,
        bitmap: t
      } of y) !e || t || r.has(e) || r.add(e);
      const {
        isOffscreenCanvasSupported: i
      } = this.evaluatorOptions;
      if (r.size > 0) {
        const e = y.slice();
        for (const [t, a] of c) t.startsWith(f) && a.bitmap && r.has(a.bitmapId) && e.push(a);
        t = AnnotationFactory.generateImages(e, this.xref, i);
      } else t = AnnotationFactory.generateImages(y, this.xref, i);
      x = new RefSet();
      w = Promise.all([e, this.#Je(y, x, null)]).then(([e]) => e ? AnnotationFactory.printNewAnnotations(e, m, a, y, t) : null);
    }
    const S = Promise.all([g, p]).then(async ([n]) => {
      const s = await this.#Ye(n.dict, ha),
        o = new OperatorList(r, t);
      e.send("StartRenderPage", {
        transparency: m.hasBlendModes(s, this.nonBlendModesSet),
        pageIndex: this.pageIndex,
        cacheKey: i
      });
      await m.getOperatorList({
        stream: n,
        task: a,
        resources: s,
        operatorList: o
      });
      return o;
    });
    let [k, C, v] = await Promise.all([S, this._parsedAnnotations, w]);
    if (v) {
      C = C.filter(e => !(e.ref && x.has(e.ref)));
      for (let e = 0, t = v.length; e < t; e++) {
        const a = v[e];
        if (a.refToReplace) {
          const r = C.findIndex(e => e.ref && isRefsEqual(e.ref, a.refToReplace));
          if (r >= 0) {
            C.splice(r, 1, a);
            v.splice(e--, 1);
            t--;
          }
        }
      }
      C = C.concat(v);
    }
    if (0 === C.length || r & h) {
      k.flush(!0);
      return {
        length: k.totalLength
      };
    }
    const F = !!(r & l),
      T = !!(r & u),
      O = !!(r & n),
      M = !!(r & s),
      D = !!(r & o),
      R = [];
    for (const e of C) (O || M && e.mustBeViewed(c, F) && e.mustBeViewedWhenEditing(T, d) || D && e.mustBePrinted(c)) && R.push(e.getOperatorList(m, a, r, c).catch(function (e) {
      warn(`getOperatorList - ignoring annotation data during "${a.name}" task: "${e}".`);
      return {
        opList: null,
        separateForm: !1,
        separateCanvas: !1
      };
    }));
    const N = await Promise.all(R);
    let E = !1,
      L = !1;
    for (const {
      opList: e,
      separateForm: t,
      separateCanvas: a
    } of N) {
      k.addOpList(e);
      E ||= t;
      L ||= a;
    }
    k.flush(!0, {
      form: E,
      canvas: L
    });
    return {
      length: k.totalLength
    };
  }
  async extractTextContent({
    handler: e,
    task: t,
    includeMarkedContent: a,
    disableNormalization: r,
    sink: i,
    intersector: n = null
  }) {
    const s = this.getContentStream(),
      o = this.loadResources(ua),
      c = this.pdfManager.ensureCatalog("lang"),
      [l,, h] = await Promise.all([s, o, c]),
      u = await this.#Ye(l.dict, ua);
    return this.#$e(e).getTextContent({
      stream: l,
      task: t,
      resources: u,
      includeMarkedContent: a,
      disableNormalization: r,
      sink: i,
      viewBox: this.view,
      lang: h,
      intersector: n
    });
  }
  async getStructTree() {
    const e = await this.pdfManager.ensureCatalog("structTreeRoot");
    if (!e) return null;
    await this._parsedAnnotations;
    try {
      const t = await this.pdfManager.ensure(this, "_parseStructTree", [e]);
      return await this.pdfManager.ensure(t, "serializable");
    } catch (e) {
      warn(`getStructTree: "${e}".`);
      return null;
    }
  }
  _parseStructTree(e) {
    const t = new StructTreePage(e, this.pageDict);
    t.parse(this.ref);
    return t;
  }
  async getAnnotationsData(e, t, a) {
    const r = await this._parsedAnnotations;
    if (0 === r.length) return r;
    const i = [],
      c = [];
    let l;
    const h = !!(a & n),
      u = !!(a & s),
      d = !!(a & o),
      f = [];
    for (const a of r) {
      const r = h || u && a.viewable;
      (r || d && a.printable) && i.push(a.data);
      if (a.hasTextContent && r) {
        l ??= this.#$e(e);
        c.push(a.extractTextContent(l, t, [-1 / 0, -1 / 0, 1 / 0, 1 / 0]).catch(function (e) {
          warn(`getAnnotationsData - ignoring textContent during "${t.name}" task: "${e}".`);
        }));
      } else a.overlaysTextContent && r && f.push(a);
    }
    if (f.length > 0) {
      const a = new Intersector(f);
      c.push(this.extractTextContent({
        handler: e,
        task: t,
        includeMarkedContent: !1,
        disableNormalization: !1,
        sink: null,
        viewBox: this.view,
        lang: null,
        intersector: a
      }).then(() => {
        a.setText();
      }));
    }
    await Promise.all(c);
    return i;
  }
  get annotations() {
    const e = this.#Ge("Annots");
    return shadow(this, "annotations", Array.isArray(e) ? e : []);
  }
  get _parsedAnnotations() {
    const e = this.pdfManager.ensure(this, "annotations").then(async e => {
      if (0 === e.length) return e;
      const [t, a] = await Promise.all([this.pdfManager.ensureDoc("annotationGlobals"), this.pdfManager.ensureDoc("fieldObjects")]);
      if (!t) return [];
      const r = a?.orphanFields,
        i = [];
      for (const a of e) i.push(AnnotationFactory.create(this.xref, a, t, this._localIdFactory, !1, r, null, this.ref).catch(function (e) {
        warn(`_parsedAnnotations: "${e}".`);
        return null;
      }));
      const n = [];
      let s, o;
      for (const e of await Promise.all(i)) e && (e instanceof WidgetAnnotation ? (o ||= []).push(e) : e instanceof PopupAnnotation ? (s ||= []).push(e) : n.push(e));
      o && n.push(...o);
      s && n.push(...s);
      return n;
    });
    this.#We = !0;
    return shadow(this, "_parsedAnnotations", e);
  }
  get jsActions() {
    return shadow(this, "jsActions", collectActions(this.xref, this.pageDict, re));
  }
  async collectAnnotationsByType(e, t, a, r, i) {
    const {
      pageIndex: n
    } = this;
    if (this.#We) {
      const e = await this._parsedAnnotations;
      for (const {
        data: t
      } of e) if (!a || a.has(t.annotationType)) {
        t.pageIndex = n;
        r.push(Promise.resolve(t));
      }
      return;
    }
    const s = await this.pdfManager.ensure(this, "annotations");
    for (const o of s) r.push(AnnotationFactory.create(this.xref, o, i, this._localIdFactory, !1, null, a, this.ref).then(async a => {
      if (!a) return null;
      a.data.pageIndex = n;
      if (a.hasTextContent && a.viewable) {
        const r = this.#$e(e);
        await a.extractTextContent(r, t, [-1 / 0, -1 / 0, 1 / 0, 1 / 0]);
      }
      return a.data;
    }).catch(function (e) {
      warn(`collectAnnotationsByType: "${e}".`);
      return null;
    }));
  }
}
const ac = new Uint8Array([37, 80, 68, 70, 45]),
  rc = new Uint8Array([115, 116, 97, 114, 116, 120, 114, 101, 102]),
  ic = new Uint8Array([101, 110, 100, 111, 98, 106]);
function find(e, t, a = 1024, r = !1) {
  const i = t.length,
    n = e.peekBytes(a),
    s = n.length - i;
  if (s <= 0) return !1;
  if (r) {
    const a = i - 1;
    let r = n.length - 1;
    for (; r >= a;) {
      let s = 0;
      for (; s < i && n[r - s] === t[a - s];) s++;
      if (s >= i) {
        e.pos += r - a;
        return !0;
      }
      r--;
    }
  } else {
    let a = 0;
    for (; a <= s;) {
      let r = 0;
      for (; r < i && n[a + r] === t[r];) r++;
      if (r >= i) {
        e.pos += a;
        return !0;
      }
      a++;
    }
  }
  return !1;
}