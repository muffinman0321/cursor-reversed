class SimpleXMLParser extends XMLParserBase {
  constructor({
    hasAttributes: e = !1,
    lowerCaseName: t = !1
  }) {
    super();
    this._currentFragment = null;
    this._stack = null;
    this._errorCode = Sn;
    this._hasAttributes = e;
    this._lowerCaseName = t;
  }
  parseFromString(e) {
    this._currentFragment = [];
    this._stack = [];
    this._errorCode = Sn;
    this.parseXml(e);
    if (this._errorCode !== Sn) return;
    const [t] = this._currentFragment;
    return t ? {
      documentElement: t
    } : void 0;
  }
  onText(e) {
    if (function isWhitespaceString(e) {
      for (let t = 0, a = e.length; t < a; t++) if (!isWhitespace(e, t)) return !1;
      return !0;
    }(e)) return;
    const t = new SimpleDOMNode("#text", e);
    this._currentFragment.push(t);
  }
  onCdata(e) {
    const t = new SimpleDOMNode("#text", e);
    this._currentFragment.push(t);
  }
  onBeginElement(e, t, a) {
    this._lowerCaseName && (e = e.toLowerCase());
    const r = new SimpleDOMNode(e);
    r.childNodes = [];
    this._hasAttributes && (r.attributes = t);
    this._currentFragment.push(r);
    if (!a) {
      this._stack.push(this._currentFragment);
      this._currentFragment = r.childNodes;
    }
  }
  onEndElement(e) {
    this._currentFragment = this._stack.pop() || [];
    const t = this._currentFragment.at(-1);
    if (!t) return null;
    for (const e of t.childNodes) e.parentNode = t;
    return t;
  }
  onError(e) {
    this._errorCode = e;
  }
}
class MetadataParser {
  constructor(e) {
    e = this._repair(e);
    const t = new SimpleXMLParser({
      lowerCaseName: !0
    }).parseFromString(e);
    this._metadataMap = new Map();
    this._data = e;
    t && this._parse(t);
  }
  _repair(e) {
    return e.replace(/^[^<]+/, "").replaceAll(/>\\376\\377([^<]+)/g, function (e, t) {
      const a = t.replaceAll(/\\([0-3])([0-7])([0-7])/g, function (e, t, a, r) {
          return String.fromCharCode(64 * t + 8 * a + 1 * r);
        }).replaceAll(/&(amp|apos|gt|lt|quot);/g, function (e, t) {
          switch (t) {
            case "amp":
              return "&";
            case "apos":
              return "'";
            case "gt":
              return ">";
            case "lt":
              return "<";
            case "quot":
              return '"';
          }
          throw new Error(`_repair: ${t} isn't defined.`);
        }),
        r = [">"];
      for (let e = 0, t = a.length; e < t; e += 2) {
        const t = 256 * a.charCodeAt(e) + a.charCodeAt(e + 1);
        t >= 32 && t < 127 && 60 !== t && 62 !== t && 38 !== t ? r.push(String.fromCharCode(t)) : r.push("&#x" + (65536 + t).toString(16).substring(1) + ";");
      }
      return r.join("");
    });
  }
  _getSequence(e) {
    const t = e.nodeName;
    return "rdf:bag" !== t && "rdf:seq" !== t && "rdf:alt" !== t ? null : e.childNodes.filter(e => "rdf:li" === e.nodeName);
  }
  _parseArray(e) {
    if (!e.hasChildNodes()) return;
    const [t] = e.childNodes,
      a = this._getSequence(t) || [];
    this._metadataMap.set(e.nodeName, a.map(e => e.textContent.trim()));
  }
  _parse(e) {
    let t = e.documentElement;
    if ("rdf:rdf" !== t.nodeName) {
      t = t.firstChild;
      for (; t && "rdf:rdf" !== t.nodeName;) t = t.nextSibling;
    }
    if (t && "rdf:rdf" === t.nodeName && t.hasChildNodes()) for (const e of t.childNodes) if ("rdf:description" === e.nodeName) for (const t of e.childNodes) {
      const e = t.nodeName;
      switch (e) {
        case "#text":
          continue;
        case "dc:creator":
        case "dc:subject":
          this._parseArray(t);
          continue;
      }
      this._metadataMap.set(e, t.textContent.trim());
    }
  }
  get serializable() {
    return {
      parsedData: this._metadataMap,
      rawData: this._data
    };
  }
}
const Tn = 1,
  On = 2,
  Mn = 3,
  Dn = 4,
  Bn = 5;
class StructTreeRoot {
  constructor(e, t, a) {
    this.xref = e;
    this.dict = t;
    this.ref = a instanceof Ref ? a : null;
    this.roleMap = new Map();
    this.structParentIds = null;
  }
  init() {
    this.readRoleMap();
  }
  #ce(e, t, a) {
    if (!(e instanceof Ref) || t < 0) return;
    this.structParentIds ||= new RefSetCache();
    let r = this.structParentIds.get(e);
    if (!r) {
      r = [];
      this.structParentIds.put(e, r);
    }
    r.push([t, a]);
  }
  addAnnotationIdToPage(e, t) {
    this.#ce(e, t, Dn);
  }
  readRoleMap() {
    const e = this.dict.get("RoleMap");
    if (e instanceof Dict) for (const [t, a] of e) a instanceof Name && this.roleMap.set(t, a.name);
  }
  static async canCreateStructureTree({
    catalogRef: e,
    pdfManager: t,
    newAnnotationsByPage: a
  }) {
    if (!(e instanceof Ref)) {
      warn("Cannot save the struct tree: no catalog reference.");
      return !1;
    }
    let r = 0,
      i = !0;
    for (const [e, n] of a) {
      const {
        ref: a
      } = await t.getPage(e);
      if (!(a instanceof Ref)) {
        warn(`Cannot save the struct tree: page ${e} has no ref.`);
        i = !0;
        break;
      }
      for (const e of n) if (e.accessibilityData?.type) {
        e.parentTreeId = r++;
        i = !1;
      }
    }
    if (i) {
      for (const e of a.values()) for (const t of e) delete t.parentTreeId;
      return !1;
    }
    return !0;
  }
  static async createStructureTree({
    newAnnotationsByPage: e,
    xref: t,
    catalogRef: a,
    pdfManager: r,
    changes: i
  }) {
    const n = await r.ensureCatalog("cloneDict"),
      s = new RefSetCache();
    s.put(a, n);
    const o = t.getNewTemporaryRef();
    n.set("StructTreeRoot", o);
    const c = new Dict(t);
    c.set("Type", Name.get("StructTreeRoot"));
    const l = t.getNewTemporaryRef();
    c.set("ParentTree", l);
    const h = [];
    c.set("K", h);
    s.put(o, c);
    const u = new Dict(t),
      d = [];
    u.set("Nums", d);
    const f = await this.#le({
      newAnnotationsByPage: e,
      structTreeRootRef: o,
      structTreeRoot: null,
      kids: h,
      nums: d,
      xref: t,
      pdfManager: r,
      changes: i,
      cache: s
    });
    c.set("ParentTreeNextKey", f);
    s.put(l, u);
    for (const [e, t] of s.items()) i.put(e, {
      data: t
    });
  }
  async canUpdateStructTree({
    pdfManager: e,
    newAnnotationsByPage: t
  }) {
    if (!this.ref) {
      warn("Cannot update the struct tree: no root reference.");
      return !1;
    }
    let a = this.dict.get("ParentTreeNextKey");
    if (!Number.isInteger(a) || a < 0) {
      warn("Cannot update the struct tree: invalid next key.");
      return !1;
    }
    const r = this.dict.get("ParentTree");
    if (!(r instanceof Dict)) {
      warn("Cannot update the struct tree: ParentTree isn't a dict.");
      return !1;
    }
    const i = r.get("Nums");
    if (!Array.isArray(i)) {
      warn("Cannot update the struct tree: nums isn't an array.");
      return !1;
    }
    const n = new NumberTree(r, this.xref);
    for (const a of t.keys()) {
      const {
        pageDict: t
      } = await e.getPage(a);
      if (!t.has("StructParents")) continue;
      const r = t.get("StructParents");
      if (!Number.isInteger(r) || !Array.isArray(n.get(r))) {
        warn(`Cannot save the struct tree: page ${a} has a wrong id.`);
        return !1;
      }
    }
    let s = !0;
    for (const [r, i] of t) {
      const {
        pageDict: t
      } = await e.getPage(r);
      StructTreeRoot.#he({
        elements: i,
        xref: this.xref,
        pageDict: t,
        numberTree: n
      });
      for (const e of i) if (e.accessibilityData?.type) {
        e.accessibilityData.structParent >= 0 || (e.parentTreeId = a++);
        s = !1;
      }
    }
    if (s) {
      for (const e of t.values()) for (const t of e) {
        delete t.parentTreeId;
        delete t.structTreeParent;
      }
      return !1;
    }
    return !0;
  }
  async updateStructureTree({
    newAnnotationsByPage: e,
    pdfManager: t,
    changes: a
  }) {
    const {
        ref: r,
        xref: i
      } = this,
      n = this.dict.clone(),
      s = new RefSetCache();
    s.put(r, n);
    let o,
      c = n.getRaw("ParentTree");
    if (c instanceof Ref) o = i.fetch(c);else {
      o = c;
      c = i.getNewTemporaryRef();
      n.set("ParentTree", c);
    }
    o = o.clone();
    s.put(c, o);
    let l = o.getRaw("Nums"),
      h = null;
    if (l instanceof Ref) {
      h = l;
      l = i.fetch(h);
    }
    l = l.slice();
    h || o.set("Nums", l);
    const u = await StructTreeRoot.#le({
      newAnnotationsByPage: e,
      structTreeRootRef: r,
      structTreeRoot: this,
      kids: null,
      nums: l,
      xref: i,
      pdfManager: t,
      changes: a,
      cache: s
    });
    if (-1 !== u) {
      n.set("ParentTreeNextKey", u);
      h && s.put(h, l);
      for (const [e, t] of s.items()) a.put(e, {
        data: t
      });
    }
  }
  static async #le({
    newAnnotationsByPage: e,
    structTreeRootRef: t,
    structTreeRoot: a,
    kids: r,
    nums: i,
    xref: n,
    pdfManager: s,
    changes: o,
    cache: c
  }) {
    const l = Name.get("OBJR");
    let h,
      u = -1;
    for (const [d, f] of e) {
      const e = await s.getPage(d),
        {
          ref: g
        } = e,
        p = g instanceof Ref;
      for (const {
        accessibilityData: s,
        ref: m,
        parentTreeId: b,
        structTreeParent: y
      } of f) {
        if (!s?.type) continue;
        const {
          structParent: f
        } = s;
        if (a && Number.isInteger(f) && f >= 0) {
          let t = (h ||= new Map()).get(d);
          if (void 0 === t) {
            t = new StructTreePage(a, e.pageDict).collectObjects(g);
            h.set(d, t);
          }
          const r = t?.get(f);
          if (r) {
            const e = n.fetch(r).clone();
            StructTreeRoot.#ue(e, s);
            o.put(r, {
              data: e
            });
            continue;
          }
        }
        u = Math.max(u, b);
        const w = n.getNewTemporaryRef(),
          x = new Dict(n);
        StructTreeRoot.#ue(x, s);
        await this.#de({
          structTreeParent: y,
          tagDict: x,
          newTagRef: w,
          structTreeRootRef: t,
          fallbackKids: r,
          xref: n,
          cache: c
        });
        const S = new Dict(n);
        x.set("K", S);
        S.set("Type", l);
        p && S.set("Pg", g);
        S.set("Obj", m);
        c.put(w, x);
        i.push(b, w);
      }
    }
    return u + 1;
  }
  static #ue(e, {
    type: t,
    title: a,
    lang: r,
    alt: i,
    expanded: n,
    actualText: s
  }) {
    e.set("S", Name.get(t));
    a && e.set("T", stringToAsciiOrUTF16BE(a));
    r && e.set("Lang", stringToAsciiOrUTF16BE(r));
    i && e.set("Alt", stringToAsciiOrUTF16BE(i));
    n && e.set("E", stringToAsciiOrUTF16BE(n));
    s && e.set("ActualText", stringToAsciiOrUTF16BE(s));
  }
  static #he({
    elements: e,
    xref: t,
    pageDict: a,
    numberTree: r
  }) {
    const i = new Map();
    for (const t of e) if (t.structTreeParentId) {
      const e = parseInt(t.structTreeParentId.split("_mc")[1], 10);
      let a = i.get(e);
      if (!a) {
        a = [];
        i.set(e, a);
      }
      a.push(t);
    }
    const n = a.get("StructParents");
    if (!Number.isInteger(n)) return;
    const s = r.get(n),
      updateElement = (e, a, r) => {
        const n = i.get(e);
        if (n) {
          const e = a.getRaw("P"),
            i = t.fetchIfRef(e);
          if (e instanceof Ref && i instanceof Dict) {
            const e = {
              ref: r,
              dict: a
            };
            for (const t of n) t.structTreeParent = e;
          }
          return !0;
        }
        return !1;
      };
    for (const e of s) {
      if (!(e instanceof Ref)) continue;
      const a = t.fetch(e),
        r = a.get("K");
      if (Number.isInteger(r)) updateElement(r, a, e);else if (Array.isArray(r)) for (let i of r) {
        i = t.fetchIfRef(i);
        if (Number.isInteger(i) && updateElement(i, a, e)) break;
        if (!(i instanceof Dict)) continue;
        if (!isName(i.get("Type"), "MCR")) break;
        const r = i.get("MCID");
        if (Number.isInteger(r) && updateElement(r, a, e)) break;
      }
    }
  }
  static async #de({
    structTreeParent: e,
    tagDict: t,
    newTagRef: a,
    structTreeRootRef: r,
    fallbackKids: i,
    xref: n,
    cache: s
  }) {
    let o,
      c = null;
    if (e) {
      ({
        ref: c
      } = e);
      o = e.dict.getRaw("P") || r;
    } else o = r;
    t.set("P", o);
    const l = n.fetchIfRef(o);
    if (!l) {
      i.push(a);
      return;
    }
    let h = s.get(o);
    if (!h) {
      h = l.clone();
      s.put(o, h);
    }
    const u = h.getRaw("K");
    let d = u instanceof Ref ? s.get(u) : null;
    if (!d) {
      d = n.fetchIfRef(u);
      d = Array.isArray(d) ? d.slice() : [u];
      const e = n.getNewTemporaryRef();
      h.set("K", e);
      s.put(e, d);
    }
    const f = d.indexOf(c);
    d.splice(f >= 0 ? f + 1 : d.length, 0, a);
  }
}
class StructElementNode {
  constructor(e, t) {
    this.tree = e;
    this.xref = e.xref;
    this.dict = t;
    this.kids = [];
    this.parseKids();
  }
  get role() {
    const e = this.dict.get("S"),
      t = e instanceof Name ? e.name : "",
      {
        root: a
      } = this.tree;
    return a.roleMap.get(t) ?? t;
  }
  parseKids() {
    let e = null;
    const t = this.dict.getRaw("Pg");
    t instanceof Ref && (e = t.toString());
    const a = this.dict.get("K");
    if (Array.isArray(a)) for (const t of a) {
      const a = this.parseKid(e, this.xref.fetchIfRef(t));
      a && this.kids.push(a);
    } else {
      const t = this.parseKid(e, a);
      t && this.kids.push(t);
    }
  }
  parseKid(e, t) {
    if (Number.isInteger(t)) return this.tree.pageDict.objId !== e ? null : new StructElement({
      type: Tn,
      mcid: t,
      pageObjId: e
    });
    if (!(t instanceof Dict)) return null;
    const a = t.getRaw("Pg");
    a instanceof Ref && (e = a.toString());
    const r = t.get("Type") instanceof Name ? t.get("Type").name : null;
    if ("MCR" === r) {
      if (this.tree.pageDict.objId !== e) return null;
      const a = t.getRaw("Stm");
      return new StructElement({
        type: On,
        refObjId: a instanceof Ref ? a.toString() : null,
        pageObjId: e,
        mcid: t.get("MCID")
      });
    }
    if ("OBJR" === r) {
      if (this.tree.pageDict.objId !== e) return null;
      const a = t.getRaw("Obj");
      return new StructElement({
        type: Mn,
        refObjId: a instanceof Ref ? a.toString() : null,
        pageObjId: e
      });
    }
    return new StructElement({
      type: Bn,
      dict: t
    });
  }
}
class StructElement {
  constructor({
    type: e,
    dict: t = null,
    mcid: a = null,
    pageObjId: r = null,
    refObjId: i = null
  }) {
    this.type = e;
    this.dict = t;
    this.mcid = a;
    this.pageObjId = r;
    this.refObjId = i;
    this.parentNode = null;
  }
}
class StructTreePage {
  constructor(e, t) {
    this.root = e;
    this.xref = e?.xref ?? null;
    this.rootDict = e?.dict ?? null;
    this.pageDict = t;
    this.nodes = [];
  }
  collectObjects(e) {
    if (!(this.root && this.rootDict && e instanceof Ref)) return null;
    const t = this.rootDict.get("ParentTree");
    if (!t) return null;
    const a = this.root.structParentIds?.get(e);
    if (!a) return null;
    const r = new Map(),
      i = new NumberTree(t, this.xref);
    for (const [e] of a) {
      const t = i.getRaw(e);
      t instanceof Ref && r.set(e, t);
    }
    return r;
  }
  parse(e) {
    if (!(this.root && this.rootDict && e instanceof Ref)) return;
    const t = this.rootDict.get("ParentTree");
    if (!t) return;
    const a = this.pageDict.get("StructParents"),
      r = this.root.structParentIds?.get(e);
    if (!Number.isInteger(a) && !r) return;
    const i = new Map(),
      n = new NumberTree(t, this.xref);
    if (Number.isInteger(a)) {
      const e = n.get(a);
      if (Array.isArray(e)) for (const t of e) t instanceof Ref && this.addNode(this.xref.fetch(t), i);
    }
    if (r) for (const [e, t] of r) {
      const a = n.get(e);
      if (a) {
        const e = this.addNode(this.xref.fetchIfRef(a), i);
        1 === e?.kids?.length && e.kids[0].type === Mn && (e.kids[0].type = t);
      }
    }
  }
  addNode(e, t, a = 0) {
    if (a > 40) {
      warn("StructTree MAX_DEPTH reached.");
      return null;
    }
    if (!(e instanceof Dict)) return null;
    if (t.has(e)) return t.get(e);
    const r = new StructElementNode(this, e);
    t.set(e, r);
    const i = e.get("P");
    if (!(i instanceof Dict) || isName(i.get("Type"), "StructTreeRoot")) {
      this.addTopLevelNode(e, r) || t.delete(e);
      return r;
    }
    const n = this.addNode(i, t, a + 1);
    if (!n) return r;
    let s = !1;
    for (const t of n.kids) if (t.type === Bn && t.dict === e) {
      t.parentNode = r;
      s = !0;
    }
    s || t.delete(e);
    return r;
  }
  addTopLevelNode(e, t) {
    const a = this.rootDict.get("K");
    if (!a) return !1;
    if (a instanceof Dict) {
      if (a.objId !== e.objId) return !1;
      this.nodes[0] = t;
      return !0;
    }
    if (!Array.isArray(a)) return !0;
    let r = !1;
    for (let i = 0; i < a.length; i++) {
      const n = a[i];
      if (n?.toString() === e.objId) {
        this.nodes[i] = t;
        r = !0;
      }
    }
    return r;
  }
  get serializable() {
    function nodeToSerializable(e, t, a = 0) {
      if (a > 40) {
        warn("StructTree too deep to be fully serialized.");
        return;
      }
      const r = Object.create(null);
      r.role = e.role;
      r.children = [];
      t.children.push(r);
      let i = e.dict.get("Alt");
      "string" != typeof i && (i = e.dict.get("ActualText"));
      "string" == typeof i && (r.alt = stringToPDFString(i));
      const n = e.dict.get("A");
      if (n instanceof Dict) {
        const e = lookupNormalRect(n.getArray("BBox"), null);
        if (e) r.bbox = e;else {
          const e = n.get("Width"),
            t = n.get("Height");
          "number" == typeof e && e > 0 && "number" == typeof t && t > 0 && (r.bbox = [0, 0, e, t]);
        }
      }
      const s = e.dict.get("Lang");
      "string" == typeof s && (r.lang = stringToPDFString(s));
      for (const t of e.kids) {
        const e = t.type === Bn ? t.parentNode : null;
        e ? nodeToSerializable(e, r, a + 1) : t.type === Tn || t.type === On ? r.children.push({
          type: "content",
          id: `p${t.pageObjId}_mc${t.mcid}`
        }) : t.type === Mn ? r.children.push({
          type: "object",
          id: t.refObjId
        }) : t.type === Dn && r.children.push({
          type: "annotation",
          id: `pdfjs_internal_id_${t.refObjId}`
        });
      }
    }
    const e = Object.create(null);
    e.children = [];
    e.role = "Root";
    for (const t of this.nodes) t && nodeToSerializable(t, e);
    return e;
  }
}
const Rn = function _isValidExplicitDest(e, t, a) {
  if (!Array.isArray(a) || a.length < 2) return !1;
  const [r, i, ...n] = a;
  if (!e(r) && !Number.isInteger(r)) return !1;
  if (!t(i)) return !1;
  const s = n.length;
  let o = !0;
  switch (i.name) {
    case "XYZ":
      if (s < 2 || s > 3) return !1;
      break;
    case "Fit":
    case "FitB":
      return 0 === s;
    case "FitH":
    case "FitBH":
    case "FitV":
    case "FitBV":
      if (s > 1) return !1;
      break;
    case "FitR":
      if (4 !== s) return !1;
      o = !1;
      break;
    default:
      return !1;
  }
  for (const e of n) if (!("number" == typeof e || o && null === e)) return !1;
  return !0;
}.bind(null, e => e instanceof Ref, isName);
function fetchDest(e) {
  e instanceof Dict && (e = e.get("D"));
  return Rn(e) ? e : null;
}
function fetchRemoteDest(e) {
  let t = e.get("D");
  if (t) {
    t instanceof Name && (t = t.name);
    if ("string" == typeof t) return stringToPDFString(t, !0);
    if (Rn(t)) return JSON.stringify(t);
  }
  return null;
}