class TranslatedFont {
  #re = !1;
  #ie = null;
  constructor({
    loadedName: e,
    font: t,
    dict: a
  }) {
    this.loadedName = e;
    this.font = t;
    this.dict = a;
    this.type3Dependencies = t.isType3Font ? new Set() : null;
  }
  send(e) {
    if (this.#re) return;
    this.#re = !0;
    const t = this.font.exportData(),
      a = [];
    if (t.data) {
      t.data.charProcOperatorList && (t.charProcOperatorList = t.data.charProcOperatorList);
      t.data = FontInfo.write(t.data);
      a.push(t.data);
    }
    e.send("commonobj", [this.loadedName, "Font", t], a);
  }
  fallback(e, t) {
    if (this.font.data) {
      this.font.disableFontFace = !0;
      PartialEvaluator.buildFontPaths(this.font, this.font.glyphCacheValues, e, t);
    }
  }
  loadType3Data(e, t, a) {
    if (this.#ie) return this.#ie;
    const {
      font: r,
      type3Dependencies: i
    } = this;
    assert(r.isType3Font, "Must be a Type3 font.");
    const n = e.clone({
        ignoreErrors: !1
      }),
      s = new RefSet(e.type3FontRefs);
    this.dict.objId && !s.has(this.dict.objId) && s.put(this.dict.objId);
    n.type3FontRefs = s;
    let o = Promise.resolve();
    const c = this.dict.get("CharProcs"),
      l = this.dict.get("Resources") || t,
      h = Object.create(null),
      [u, d, f, g] = r.bbox,
      p = f - u,
      m = g - d,
      b = Math.hypot(p, m);
    for (const e of c.getKeys()) o = o.then(() => {
      const t = c.get(e),
        r = new OperatorList();
      return n.getOperatorList({
        stream: t,
        task: a,
        resources: l,
        operatorList: r
      }).then(() => {
        switch (r.fnArray[0]) {
          case et:
            this.#ne(r, b);
            break;
          case Qe:
            b || this.#se(r);
        }
        h[e] = r.getIR();
        for (const e of r.dependencies) i.add(e);
      }).catch(function (t) {
        warn(`Type3 font resource "${e}" is not available.`);
        const a = new OperatorList();
        h[e] = a.getIR();
      });
    });
    this.#ie = o.then(() => {
      r.charProcOperatorList = h;
      if (this._bbox) {
        r.isCharBBox = !0;
        r.bbox = this._bbox;
      }
    });
    return this.#ie;
  }
  #ne(e, t = NaN) {
    const a = Util.normalizeRect(e.argsArray[0].slice(2)),
      r = a[2] - a[0],
      i = a[3] - a[1],
      n = Math.hypot(r, i);
    if (0 === r || 0 === i) {
      e.fnArray.splice(0, 1);
      e.argsArray.splice(0, 1);
    } else if (0 === t || Math.round(n / t) >= 10) {
      this._bbox ??= [1 / 0, 1 / 0, -1 / 0, -1 / 0];
      Util.rectBoundingBox(...a, this._bbox);
    }
    let s = 0,
      o = e.length;
    for (; s < o;) {
      switch (e.fnArray[s]) {
        case et:
          break;
        case tt:
        case at:
        case rt:
        case it:
        case nt:
        case st:
        case ot:
        case ct:
        case lt:
        case ht:
        case ut:
        case dt:
        case ft:
        case de:
          e.fnArray.splice(s, 1);
          e.argsArray.splice(s, 1);
          o--;
          continue;
        case ge:
          const [t] = e.argsArray[s];
          let a = 0,
            r = t.length;
          for (; a < r;) {
            const [e] = t[a];
            switch (e) {
              case "TR":
              case "TR2":
              case "HT":
              case "BG":
              case "BG2":
              case "UCR":
              case "UCR2":
                t.splice(a, 1);
                r--;
                continue;
            }
            a++;
          }
      }
      s++;
    }
  }
  #se(e) {
    let t = 1;
    const a = e.length;
    for (; t < a;) {
      if (e.fnArray[t] === jt) {
        const a = e.argsArray[t][2];
        this._bbox ??= [1 / 0, 1 / 0, -1 / 0, -1 / 0];
        Util.rectBoundingBox(...a, this._bbox);
      }
      t++;
    }
  }
}
class StateManager {
  constructor(e = new EvalState()) {
    this.state = e;
    this.stateStack = [];
  }
  save() {
    const e = this.state;
    this.stateStack.push(this.state);
    this.state = e.clone();
  }
  restore() {
    const e = this.stateStack.pop();
    e && (this.state = e);
  }
  transform(e) {
    this.state.ctm = Util.transform(this.state.ctm, e);
  }
}
class TextState {
  constructor() {
    this.ctm = new Float32Array(la);
    this.fontName = null;
    this.fontSize = 0;
    this.loadedName = null;
    this.font = null;
    this.fontMatrix = t;
    this.textMatrix = la.slice();
    this.textLineMatrix = la.slice();
    this.charSpacing = 0;
    this.wordSpacing = 0;
    this.leading = 0;
    this.textHScale = 1;
    this.textRise = 0;
  }
  setTextMatrix(e, t, a, r, i, n) {
    const s = this.textMatrix;
    s[0] = e;
    s[1] = t;
    s[2] = a;
    s[3] = r;
    s[4] = i;
    s[5] = n;
  }
  setTextLineMatrix(e, t, a, r, i, n) {
    const s = this.textLineMatrix;
    s[0] = e;
    s[1] = t;
    s[2] = a;
    s[3] = r;
    s[4] = i;
    s[5] = n;
  }
  translateTextMatrix(e, t) {
    const a = this.textMatrix;
    a[4] = a[0] * e + a[2] * t + a[4];
    a[5] = a[1] * e + a[3] * t + a[5];
  }
  translateTextLineMatrix(e, t) {
    const a = this.textLineMatrix;
    a[4] = a[0] * e + a[2] * t + a[4];
    a[5] = a[1] * e + a[3] * t + a[5];
  }
  carriageReturn() {
    this.translateTextLineMatrix(0, -this.leading);
    this.textMatrix = this.textLineMatrix.slice();
  }
  clone() {
    const e = Object.create(this);
    e.textMatrix = this.textMatrix.slice();
    e.textLineMatrix = this.textLineMatrix.slice();
    e.fontMatrix = this.fontMatrix.slice();
    return e;
  }
}
class EvalState {
  constructor() {
    this.ctm = new Float32Array(la);
    this.font = null;
    this.textRenderingMode = x;
    this._fillColorSpace = this._strokeColorSpace = ColorSpaceUtils.gray;
    this.patternFillColorSpace = null;
    this.patternStrokeColorSpace = null;
    this.currentPointX = this.currentPointY = 0;
    this.pathMinMax = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
    this.pathBuffer = [];
  }
  get fillColorSpace() {
    return this._fillColorSpace;
  }
  set fillColorSpace(e) {
    this._fillColorSpace = this.patternFillColorSpace = e;
  }
  get strokeColorSpace() {
    return this._strokeColorSpace;
  }
  set strokeColorSpace(e) {
    this._strokeColorSpace = this.patternStrokeColorSpace = e;
  }
  clone({
    newPath: e = !1
  } = {}) {
    const t = Object.create(this);
    if (e) {
      t.pathBuffer = [];
      t.pathMinMax = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
    }
    return t;
  }
}
class EvaluatorPreprocessor {
  static get opMap() {
    return shadow(this, "opMap", Object.assign(Object.create(null), {
      w: {
        id: oe,
        numArgs: 1,
        variableArgs: !1
      },
      J: {
        id: ce,
        numArgs: 1,
        variableArgs: !1
      },
      j: {
        id: le,
        numArgs: 1,
        variableArgs: !1
      },
      M: {
        id: he,
        numArgs: 1,
        variableArgs: !1
      },
      d: {
        id: ue,
        numArgs: 2,
        variableArgs: !1
      },
      ri: {
        id: de,
        numArgs: 1,
        variableArgs: !1
      },
      i: {
        id: fe,
        numArgs: 1,
        variableArgs: !1
      },
      gs: {
        id: ge,
        numArgs: 1,
        variableArgs: !1
      },
      q: {
        id: pe,
        numArgs: 0,
        variableArgs: !1
      },
      Q: {
        id: me,
        numArgs: 0,
        variableArgs: !1
      },
      cm: {
        id: be,
        numArgs: 6,
        variableArgs: !1
      },
      m: {
        id: ye,
        numArgs: 2,
        variableArgs: !1
      },
      l: {
        id: we,
        numArgs: 2,
        variableArgs: !1
      },
      c: {
        id: xe,
        numArgs: 6,
        variableArgs: !1
      },
      v: {
        id: Se,
        numArgs: 4,
        variableArgs: !1
      },
      y: {
        id: Ae,
        numArgs: 4,
        variableArgs: !1
      },
      h: {
        id: ke,
        numArgs: 0,
        variableArgs: !1
      },
      re: {
        id: Ce,
        numArgs: 4,
        variableArgs: !1
      },
      S: {
        id: ve,
        numArgs: 0,
        variableArgs: !1
      },
      s: {
        id: Fe,
        numArgs: 0,
        variableArgs: !1
      },
      f: {
        id: Ie,
        numArgs: 0,
        variableArgs: !1
      },
      F: {
        id: Ie,
        numArgs: 0,
        variableArgs: !1
      },
      "f*": {
        id: Te,
        numArgs: 0,
        variableArgs: !1
      },
      B: {
        id: Oe,
        numArgs: 0,
        variableArgs: !1
      },
      "B*": {
        id: Me,
        numArgs: 0,
        variableArgs: !1
      },
      b: {
        id: De,
        numArgs: 0,
        variableArgs: !1
      },
      "b*": {
        id: Be,
        numArgs: 0,
        variableArgs: !1
      },
      n: {
        id: Re,
        numArgs: 0,
        variableArgs: !1
      },
      W: {
        id: Ne,
        numArgs: 0,
        variableArgs: !1
      },
      "W*": {
        id: Ee,
        numArgs: 0,
        variableArgs: !1
      },
      BT: {
        id: Pe,
        numArgs: 0,
        variableArgs: !1
      },
      ET: {
        id: Le,
        numArgs: 0,
        variableArgs: !1
      },
      Tc: {
        id: _e,
        numArgs: 1,
        variableArgs: !1
      },
      Tw: {
        id: je,
        numArgs: 1,
        variableArgs: !1
      },
      Tz: {
        id: Ue,
        numArgs: 1,
        variableArgs: !1
      },
      TL: {
        id: Xe,
        numArgs: 1,
        variableArgs: !1
      },
      Tf: {
        id: qe,
        numArgs: 2,
        variableArgs: !1
      },
      Tr: {
        id: He,
        numArgs: 1,
        variableArgs: !1
      },
      Ts: {
        id: We,
        numArgs: 1,
        variableArgs: !1
      },
      Td: {
        id: ze,
        numArgs: 2,
        variableArgs: !1
      },
      TD: {
        id: $e,
        numArgs: 2,
        variableArgs: !1
      },
      Tm: {
        id: Ge,
        numArgs: 6,
        variableArgs: !1
      },
      "T*": {
        id: Ve,
        numArgs: 0,
        variableArgs: !1
      },
      Tj: {
        id: Ke,
        numArgs: 1,
        variableArgs: !1
      },
      TJ: {
        id: Je,
        numArgs: 1,
        variableArgs: !1
      },
      "'": {
        id: Ye,
        numArgs: 1,
        variableArgs: !1
      },
      '"': {
        id: Ze,
        numArgs: 3,
        variableArgs: !1
      },
      d0: {
        id: Qe,
        numArgs: 2,
        variableArgs: !1
      },
      d1: {
        id: et,
        numArgs: 6,
        variableArgs: !1
      },
      CS: {
        id: tt,
        numArgs: 1,
        variableArgs: !1
      },
      cs: {
        id: at,
        numArgs: 1,
        variableArgs: !1
      },
      SC: {
        id: rt,
        numArgs: 4,
        variableArgs: !0
      },
      SCN: {
        id: it,
        numArgs: 33,
        variableArgs: !0
      },
      sc: {
        id: nt,
        numArgs: 4,
        variableArgs: !0
      },
      scn: {
        id: st,
        numArgs: 33,
        variableArgs: !0
      },
      G: {
        id: ot,
        numArgs: 1,
        variableArgs: !1
      },
      g: {
        id: ct,
        numArgs: 1,
        variableArgs: !1
      },
      RG: {
        id: lt,
        numArgs: 3,
        variableArgs: !1
      },
      rg: {
        id: ht,
        numArgs: 3,
        variableArgs: !1
      },
      K: {
        id: ut,
        numArgs: 4,
        variableArgs: !1
      },
      k: {
        id: dt,
        numArgs: 4,
        variableArgs: !1
      },
      sh: {
        id: ft,
        numArgs: 1,
        variableArgs: !1
      },
      BI: {
        id: gt,
        numArgs: 0,
        variableArgs: !1
      },
      ID: {
        id: pt,
        numArgs: 0,
        variableArgs: !1
      },
      EI: {
        id: mt,
        numArgs: 1,
        variableArgs: !1
      },
      Do: {
        id: bt,
        numArgs: 1,
        variableArgs: !1
      },
      MP: {
        id: yt,
        numArgs: 1,
        variableArgs: !1
      },
      DP: {
        id: wt,
        numArgs: 2,
        variableArgs: !1
      },
      BMC: {
        id: xt,
        numArgs: 1,
        variableArgs: !1
      },
      BDC: {
        id: St,
        numArgs: 2,
        variableArgs: !1
      },
      EMC: {
        id: At,
        numArgs: 0,
        variableArgs: !1
      },
      BX: {
        id: kt,
        numArgs: 0,
        variableArgs: !1
      },
      EX: {
        id: Ct,
        numArgs: 0,
        variableArgs: !1
      },
      BM: null,
      BD: null,
      true: null,
      fa: null,
      fal: null,
      fals: null,
      false: null,
      nu: null,
      nul: null,
      null: null
    }));
  }
  static MAX_INVALID_PATH_OPS = 10;
  constructor(e, t, a = new StateManager()) {
    this.parser = new Parser({
      lexer: new Lexer(e, EvaluatorPreprocessor.opMap),
      xref: t
    });
    this.stateManager = a;
    this.nonProcessedArgs = [];
    this._isPathOp = !1;
    this._numInvalidPathOPS = 0;
  }
  get savedStatesDepth() {
    return this.stateManager.stateStack.length;
  }
  read(e) {
    let t = e.args;
    for (;;) {
      const a = this.parser.getObj();
      if (a instanceof Cmd) {
        const r = a.cmd,
          i = EvaluatorPreprocessor.opMap[r];
        if (!i) {
          warn(`Unknown command "${r}".`);
          continue;
        }
        const n = i.id,
          s = i.numArgs;
        let o = null !== t ? t.length : 0;
        this._isPathOp || (this._numInvalidPathOPS = 0);
        this._isPathOp = n >= ye && n <= Re;
        if (i.variableArgs) o > s && info(`Command ${r}: expected [0, ${s}] args, but received ${o} args.`);else {
          if (o !== s) {
            const e = this.nonProcessedArgs;
            for (; o > s;) {
              e.push(t.shift());
              o--;
            }
            for (; o < s && 0 !== e.length;) {
              null === t && (t = []);
              t.unshift(e.pop());
              o++;
            }
          }
          if (o < s) {
            const e = `command ${r}: expected ${s} args, but received ${o} args.`;
            if (this._isPathOp && ++this._numInvalidPathOPS > EvaluatorPreprocessor.MAX_INVALID_PATH_OPS) throw new FormatError(`Invalid ${e}`);
            warn(`Skipping ${e}`);
            null !== t && (t.length = 0);
            continue;
          }
        }
        this.preprocessCommand(n, t);
        e.fn = n;
        e.args = t;
        return !0;
      }
      if (a === aa) return !1;
      if (null !== a) {
        null === t && (t = []);
        t.push(a);
        if (t.length > 33) throw new FormatError("Too many arguments");
      }
    }
  }
  preprocessCommand(e, t) {
    switch (0 | e) {
      case pe:
        this.stateManager.save();
        break;
      case me:
        this.stateManager.restore();
        break;
      case be:
        this.stateManager.transform(t);
    }
  }
}
class DefaultAppearanceEvaluator extends EvaluatorPreprocessor {
  constructor(e) {
    super(new StringStream(e));
  }
  parse() {
    const e = {
        fn: 0,
        args: []
      },
      t = {
        fontSize: 0,
        fontName: "",
        fontColor: new Uint8ClampedArray(3)
      };
    try {
      for (;;) {
        e.args.length = 0;
        if (!this.read(e)) break;
        if (0 !== this.savedStatesDepth) continue;
        const {
          fn: a,
          args: r
        } = e;
        switch (0 | a) {
          case qe:
            const [e, a] = r;
            e instanceof Name && (t.fontName = e.name);
            "number" == typeof a && a > 0 && (t.fontSize = a);
            break;
          case ht:
            ColorSpaceUtils.rgb.getRgbItem(r, 0, t.fontColor, 0);
            break;
          case ct:
            ColorSpaceUtils.gray.getRgbItem(r, 0, t.fontColor, 0);
            break;
          case dt:
            ColorSpaceUtils.cmyk.getRgbItem(r, 0, t.fontColor, 0);
        }
      }
    } catch (e) {
      warn(`parseDefaultAppearance - ignoring errors: "${e}".`);
    }
    return t;
  }
}
function parseDefaultAppearance(e) {
  return new DefaultAppearanceEvaluator(e).parse();
}
class AppearanceStreamEvaluator extends EvaluatorPreprocessor {
  constructor(e, t, a, r) {
    super(e);
    this.stream = e;
    this.evaluatorOptions = t;
    this.xref = a;
    this.globalColorSpaceCache = r;
    this.resources = e.dict?.get("Resources");
  }
  parse() {
    const e = {
      fn: 0,
      args: []
    };
    let t = {
        scaleFactor: 1,
        fontSize: 0,
        fontName: "",
        fontColor: new Uint8ClampedArray(3),
        fillColorSpace: ColorSpaceUtils.gray
      },
      a = !1;
    const r = [];
    try {
      for (;;) {
        e.args.length = 0;
        if (a || !this.read(e)) break;
        const {
          fn: i,
          args: n
        } = e;
        switch (0 | i) {
          case pe:
            r.push({
              scaleFactor: t.scaleFactor,
              fontSize: t.fontSize,
              fontName: t.fontName,
              fontColor: t.fontColor.slice(),
              fillColorSpace: t.fillColorSpace
            });
            break;
          case me:
            t = r.pop() || t;
            break;
          case Ge:
            t.scaleFactor *= Math.hypot(n[0], n[1]);
            break;
          case qe:
            const [e, i] = n;
            e instanceof Name && (t.fontName = e.name);
            "number" == typeof i && i > 0 && (t.fontSize = i * t.scaleFactor);
            break;
          case at:
            t.fillColorSpace = ColorSpaceUtils.parse({
              cs: n[0],
              xref: this.xref,
              resources: this.resources,
              pdfFunctionFactory: this._pdfFunctionFactory,
              globalColorSpaceCache: this.globalColorSpaceCache,
              localColorSpaceCache: this._localColorSpaceCache
            });
            break;
          case nt:
            t.fillColorSpace.getRgbItem(n, 0, t.fontColor, 0);
            break;
          case ht:
            ColorSpaceUtils.rgb.getRgbItem(n, 0, t.fontColor, 0);
            break;
          case ct:
            ColorSpaceUtils.gray.getRgbItem(n, 0, t.fontColor, 0);
            break;
          case dt:
            ColorSpaceUtils.cmyk.getRgbItem(n, 0, t.fontColor, 0);
            break;
          case Ke:
          case Je:
          case Ye:
          case Ze:
            a = !0;
        }
      }
    } catch (e) {
      warn(`parseAppearanceStream - ignoring errors: "${e}".`);
    }
    this.stream.reset();
    delete t.scaleFactor;
    delete t.fillColorSpace;
    return t;
  }
  get _localColorSpaceCache() {
    return shadow(this, "_localColorSpaceCache", new LocalColorSpaceCache());
  }
  get _pdfFunctionFactory() {
    return shadow(this, "_pdfFunctionFactory", new PDFFunctionFactory({
      xref: this.xref,
      isEvalSupported: this.evaluatorOptions.isEvalSupported
    }));
  }
}
function getPdfColor(e, t) {
  if (e[0] === e[1] && e[1] === e[2]) {
    return `${numberToString(e[0] / 255)} ${t ? "g" : "G"}`;
  }
  return Array.from(e, e => numberToString(e / 255)).join(" ") + " " + (t ? "rg" : "RG");
}
class FakeUnicodeFont {
  constructor(e, t) {
    this.xref = e;
    this.widths = null;
    this.firstChar = 1 / 0;
    this.lastChar = -1 / 0;
    this.fontFamily = t;
    const a = new OffscreenCanvas(1, 1);
    this.ctxMeasure = a.getContext("2d", {
      willReadFrequently: !0
    });
    FakeUnicodeFont._fontNameId || (FakeUnicodeFont._fontNameId = 1);
    this.fontName = Name.get(`InvalidPDFjsFont_${t}_${FakeUnicodeFont._fontNameId++}`);
  }
  get fontDescriptorRef() {
    if (!FakeUnicodeFont._fontDescriptorRef) {
      const e = new Dict(this.xref);
      e.setIfName("Type", "FontDescriptor");
      e.set("FontName", this.fontName);
      e.set("FontFamily", "MyriadPro Regular");
      e.set("FontBBox", [0, 0, 0, 0]);
      e.setIfName("FontStretch", "Normal");
      e.set("FontWeight", 400);
      e.set("ItalicAngle", 0);
      FakeUnicodeFont._fontDescriptorRef = this.xref.getNewPersistentRef(e);
    }
    return FakeUnicodeFont._fontDescriptorRef;
  }
  get descendantFontRef() {
    const e = new Dict(this.xref);
    e.set("BaseFont", this.fontName);
    e.setIfName("Type", "Font");
    e.setIfName("Subtype", "CIDFontType0");
    e.setIfName("CIDToGIDMap", "Identity");
    e.set("FirstChar", this.firstChar);
    e.set("LastChar", this.lastChar);
    e.set("FontDescriptor", this.fontDescriptorRef);
    e.set("DW", 1e3);
    const t = [],
      a = [...this.widths.entries()].sort();
    let r = null,
      i = null;
    for (const [e, n] of a) if (r) {
      if (e === r + i.length) i.push(n);else {
        t.push(r, i);
        r = e;
        i = [n];
      }
    } else {
      r = e;
      i = [n];
    }
    r && t.push(r, i);
    e.set("W", t);
    const n = new Dict(this.xref);
    n.set("Ordering", "Identity");
    n.set("Registry", "Adobe");
    n.set("Supplement", 0);
    e.set("CIDSystemInfo", n);
    return this.xref.getNewPersistentRef(e);
  }
  get baseFontRef() {
    const e = new Dict(this.xref);
    e.set("BaseFont", this.fontName);
    e.setIfName("Type", "Font");
    e.setIfName("Subtype", "Type0");
    e.setIfName("Encoding", "Identity-H");
    e.set("DescendantFonts", [this.descendantFontRef]);
    e.setIfName("ToUnicode", "Identity-H");
    return this.xref.getNewPersistentRef(e);
  }
  get resources() {
    const e = new Dict(this.xref),
      t = new Dict(this.xref);
    t.set(this.fontName.name, this.baseFontRef);
    e.set("Font", t);
    return e;
  }
  _createContext() {
    this.widths = new Map();
    this.ctxMeasure.font = `1000px ${this.fontFamily}`;
    return this.ctxMeasure;
  }
  createFontResources(e) {
    const t = this._createContext();
    for (const a of e.split(/\r\n?|\n/)) for (const e of a.split("")) {
      const a = e.charCodeAt(0);
      if (this.widths.has(a)) continue;
      const r = t.measureText(e),
        i = Math.ceil(r.width);
      this.widths.set(a, i);
      this.firstChar = Math.min(a, this.firstChar);
      this.lastChar = Math.max(a, this.lastChar);
    }
    return this.resources;
  }
  static getFirstPositionInfo(e, t, i) {
    const [n, s, o, c] = e;
    let l = o - n,
      h = c - s;
    t % 180 != 0 && ([l, h] = [h, l]);
    const u = a * i;
    return {
      coords: [0, h + r * i - u],
      bbox: [0, 0, l, h],
      matrix: 0 !== t ? getRotationMatrix(t, h, u) : void 0
    };
  }
  createAppearance(e, t, i, n, s, o) {
    const c = this._createContext(),
      l = [];
    let h = -1 / 0;
    for (const t of e.split(/\r\n?|\n/)) {
      l.push(t);
      const e = c.measureText(t).width;
      h = Math.max(h, e);
      for (const e of codePointIter(t)) {
        const t = String.fromCodePoint(e);
        let a = this.widths.get(e);
        if (void 0 === a) {
          const r = c.measureText(t);
          a = Math.ceil(r.width);
          this.widths.set(e, a);
          this.firstChar = Math.min(e, this.firstChar);
          this.lastChar = Math.max(e, this.lastChar);
        }
      }
    }
    h *= n / 1e3;
    const [u, d, f, g] = t;
    let p = f - u,
      m = g - d;
    i % 180 != 0 && ([p, m] = [m, p]);
    let b = 1;
    h > p && (b = p / h);
    let y = 1;
    const w = a * n,
      x = r * n,
      S = w * l.length;
    S > m && (y = m / S);
    const k = n * Math.min(b, y),
      C = ["q", `0 0 ${numberToString(p)} ${numberToString(m)} re W n`, "BT", `1 0 0 1 0 ${numberToString(m + x)} Tm 0 Tc ${getPdfColor(s, !0)}`, `/${this.fontName.name} ${numberToString(k)} Tf`],
      {
        resources: v
      } = this;
    if (1 !== (o = "number" == typeof o && o >= 0 && o <= 1 ? o : 1)) {
      C.push("/R0 gs");
      const e = new Dict(this.xref),
        t = new Dict(this.xref);
      t.set("ca", o);
      t.set("CA", o);
      t.setIfName("Type", "ExtGState");
      e.set("R0", t);
      v.set("ExtGState", e);
    }
    const F = numberToString(w);
    for (const e of l) C.push(`0 -${F} Td <${stringToUTF16HexString(e)}> Tj`);
    C.push("ET", "Q");
    const T = C.join("\n"),
      O = new Dict(this.xref);
    O.setIfName("Subtype", "Form");
    O.setIfName("Type", "XObject");
    O.set("BBox", [0, 0, p, m]);
    O.set("Length", T.length);
    O.set("Resources", v);
    if (i) {
      const e = getRotationMatrix(i, p, m);
      O.set("Matrix", e);
    }
    const M = new StringStream(T);
    M.dict = O;
    return M;
  }
}
const wn = ["m/d", "m/d/yy", "mm/dd/yy", "mm/yy", "d-mmm", "d-mmm-yy", "dd-mmm-yy", "yy-mm-dd", "mmm-yy", "mmmm-yy", "mmm d, yyyy", "mmmm d, yyyy", "m/d/yy h:MM tt", "m/d/yy HH:MM"],
  xn = ["HH:MM", "h:MM tt", "HH:MM:ss", "h:MM:ss tt"];
class NameOrNumberTree {
  constructor(e, t, a) {
    this.root = e;
    this.xref = t;
    this._type = a;
  }
  getAll() {
    const e = new Map();
    if (!this.root) return e;
    const t = this.xref,
      a = new RefSet();
    a.put(this.root);
    const r = [this.root];
    for (; r.length > 0;) {
      const i = t.fetchIfRef(r.shift());
      if (!(i instanceof Dict)) continue;
      if (i.has("Kids")) {
        const e = i.get("Kids");
        if (!Array.isArray(e)) continue;
        for (const t of e) {
          if (a.has(t)) throw new FormatError(`Duplicate entry in "${this._type}" tree.`);
          r.push(t);
          a.put(t);
        }
        continue;
      }
      const n = i.get(this._type);
      if (Array.isArray(n)) for (let a = 0, r = n.length; a < r; a += 2) e.set(t.fetchIfRef(n[a]), t.fetchIfRef(n[a + 1]));
    }
    return e;
  }
  getRaw(e) {
    if (!this.root) return null;
    const t = this.xref;
    let a = t.fetchIfRef(this.root),
      r = 0;
    for (; a.has("Kids");) {
      if (++r > 10) {
        warn(`Search depth limit reached for "${this._type}" tree.`);
        return null;
      }
      const i = a.get("Kids");
      if (!Array.isArray(i)) return null;
      let n = 0,
        s = i.length - 1;
      for (; n <= s;) {
        const r = n + s >> 1,
          o = t.fetchIfRef(i[r]),
          c = o.get("Limits");
        if (e < t.fetchIfRef(c[0])) s = r - 1;else {
          if (!(e > t.fetchIfRef(c[1]))) {
            a = o;
            break;
          }
          n = r + 1;
        }
      }
      if (n > s) return null;
    }
    const i = a.get(this._type);
    if (Array.isArray(i)) {
      let a = 0,
        r = i.length - 2;
      for (; a <= r;) {
        const n = a + r >> 1,
          s = n + (1 & n),
          o = t.fetchIfRef(i[s]);
        if (e < o) r = s - 2;else {
          if (!(e > o)) return i[s + 1];
          a = s + 2;
        }
      }
    }
    return null;
  }
  get(e) {
    return this.xref.fetchIfRef(this.getRaw(e));
  }
}
class NameTree extends NameOrNumberTree {
  constructor(e, t) {
    super(e, t, "Names");
  }
}
class NumberTree extends NameOrNumberTree {
  constructor(e, t) {
    super(e, t, "Nums");
  }
}
function clearGlobalCaches() {
  !function clearPatternCaches() {
    hi = Object.create(null);
  }();
  !function clearPrimitiveCaches() {
    ra = Object.create(null);
    ia = Object.create(null);
    na = Object.create(null);
  }();
  !function clearUnicodeCaches() {
    gr.clear();
  }();
  JpxImage.cleanup();
}
function pickPlatformItem(e) {
  return e instanceof Dict ? e.has("UF") ? e.get("UF") : e.has("F") ? e.get("F") : e.has("Unix") ? e.get("Unix") : e.has("Mac") ? e.get("Mac") : e.has("DOS") ? e.get("DOS") : null : null;
}
class FileSpec {
  #oe = !1;
  constructor(e, t, a = !1) {
    if (e instanceof Dict) {
      this.xref = t;
      this.root = e;
      e.has("FS") && (this.fs = e.get("FS"));
      e.has("RF") && warn("Related file specifications are not supported");
      a || (e.has("EF") ? this.#oe = !0 : warn("Non-embedded file specifications are not supported"));
    }
  }
  get filename() {
    let e = "";
    const t = pickPlatformItem(this.root);
    t && "string" == typeof t && (e = stringToPDFString(t, !0).replaceAll("\\\\", "\\").replaceAll("\\/", "/").replaceAll("\\", "/"));
    return shadow(this, "filename", e || "unnamed");
  }
  get content() {
    if (!this.#oe) return null;
    this._contentRef ||= pickPlatformItem(this.root?.get("EF"));
    let e = null;
    if (this._contentRef) {
      const t = this.xref.fetchIfRef(this._contentRef);
      t instanceof BaseStream ? e = t.getBytes() : warn("Embedded file specification points to non-existing/invalid content");
    } else warn("Embedded file specification does not have any content");
    return e;
  }
  get description() {
    let e = "";
    const t = this.root?.get("Desc");
    t && "string" == typeof t && (e = stringToPDFString(t));
    return shadow(this, "description", e);
  }
  get serializable() {
    return {
      rawFilename: this.filename,
      filename: (e = this.filename, e.substring(e.lastIndexOf("/") + 1)),
      content: this.content,
      description: this.description
    };
    var e;
  }
}
const Sn = 0,
  An = -2,
  kn = -3,
  Cn = -4,
  vn = -5,
  Fn = -6,
  In = -9;
function isWhitespace(e, t) {
  const a = e[t];
  return " " === a || "\n" === a || "\r" === a || "\t" === a;
}
class XMLParserBase {
  _resolveEntities(e) {
    return e.replaceAll(/&([^;]+);/g, (e, t) => {
      if ("#x" === t.substring(0, 2)) return String.fromCodePoint(parseInt(t.substring(2), 16));
      if ("#" === t.substring(0, 1)) return String.fromCodePoint(parseInt(t.substring(1), 10));
      switch (t) {
        case "lt":
          return "<";
        case "gt":
          return ">";
        case "amp":
          return "&";
        case "quot":
          return '"';
        case "apos":
          return "'";
      }
      return this.onResolveEntity(t);
    });
  }
  _parseContent(e, t) {
    const a = [];
    let r = t;
    function skipWs() {
      for (; r < e.length && isWhitespace(e, r);) ++r;
    }
    for (; r < e.length && !isWhitespace(e, r) && ">" !== e[r] && "/" !== e[r];) ++r;
    const i = e.substring(t, r);
    skipWs();
    for (; r < e.length && ">" !== e[r] && "/" !== e[r] && "?" !== e[r];) {
      skipWs();
      let t = "",
        i = "";
      for (; r < e.length && !isWhitespace(e, r) && "=" !== e[r];) {
        t += e[r];
        ++r;
      }
      skipWs();
      if ("=" !== e[r]) return null;
      ++r;
      skipWs();
      const n = e[r];
      if ('"' !== n && "'" !== n) return null;
      const s = e.indexOf(n, ++r);
      if (s < 0) return null;
      i = e.substring(r, s);
      a.push({
        name: t,
        value: this._resolveEntities(i)
      });
      r = s + 1;
      skipWs();
    }
    return {
      name: i,
      attributes: a,
      parsed: r - t
    };
  }
  _parseProcessingInstruction(e, t) {
    let a = t;
    for (; a < e.length && !isWhitespace(e, a) && ">" !== e[a] && "?" !== e[a] && "/" !== e[a];) ++a;
    const r = e.substring(t, a);
    !function skipWs() {
      for (; a < e.length && isWhitespace(e, a);) ++a;
    }();
    const i = a;
    for (; a < e.length && ("?" !== e[a] || ">" !== e[a + 1]);) ++a;
    return {
      name: r,
      value: e.substring(i, a),
      parsed: a - t
    };
  }
  parseXml(e) {
    let t = 0;
    for (; t < e.length;) {
      let a = t;
      if ("<" === e[t]) {
        ++a;
        let t;
        switch (e[a]) {
          case "/":
            ++a;
            t = e.indexOf(">", a);
            if (t < 0) {
              this.onError(In);
              return;
            }
            this.onEndElement(e.substring(a, t));
            a = t + 1;
            break;
          case "?":
            ++a;
            const r = this._parseProcessingInstruction(e, a);
            if ("?>" !== e.substring(a + r.parsed, a + r.parsed + 2)) {
              this.onError(kn);
              return;
            }
            this.onPi(r.name, r.value);
            a += r.parsed + 2;
            break;
          case "!":
            if ("--" === e.substring(a + 1, a + 3)) {
              t = e.indexOf("--\x3e", a + 3);
              if (t < 0) {
                this.onError(vn);
                return;
              }
              this.onComment(e.substring(a + 3, t));
              a = t + 3;
            } else if ("[CDATA[" === e.substring(a + 1, a + 8)) {
              t = e.indexOf("]]>", a + 8);
              if (t < 0) {
                this.onError(An);
                return;
              }
              this.onCdata(e.substring(a + 8, t));
              a = t + 3;
            } else {
              if ("DOCTYPE" !== e.substring(a + 1, a + 8)) {
                this.onError(Fn);
                return;
              }
              {
                const r = e.indexOf("[", a + 8);
                let i = !1;
                t = e.indexOf(">", a + 8);
                if (t < 0) {
                  this.onError(Cn);
                  return;
                }
                if (r > 0 && t > r) {
                  t = e.indexOf("]>", a + 8);
                  if (t < 0) {
                    this.onError(Cn);
                    return;
                  }
                  i = !0;
                }
                const n = e.substring(a + 8, t + (i ? 1 : 0));
                this.onDoctype(n);
                a = t + (i ? 2 : 1);
              }
            }
            break;
          default:
            const i = this._parseContent(e, a);
            if (null === i) {
              this.onError(Fn);
              return;
            }
            let n = !1;
            if ("/>" === e.substring(a + i.parsed, a + i.parsed + 2)) n = !0;else if (">" !== e.substring(a + i.parsed, a + i.parsed + 1)) {
              this.onError(In);
              return;
            }
            this.onBeginElement(i.name, i.attributes, n);
            a += i.parsed + (n ? 2 : 1);
        }
      } else {
        for (; a < e.length && "<" !== e[a];) a++;
        const r = e.substring(t, a);
        this.onText(this._resolveEntities(r));
      }
      t = a;
    }
  }
  onResolveEntity(e) {
    return `&${e};`;
  }
  onPi(e, t) {}
  onComment(e) {}
  onCdata(e) {}
  onDoctype(e) {}
  onText(e) {}
  onBeginElement(e, t, a) {}
  onEndElement(e) {}
  onError(e) {}
}
class SimpleDOMNode {
  constructor(e, t) {
    this.nodeName = e;
    this.nodeValue = t;
    Object.defineProperty(this, "parentNode", {
      value: null,
      writable: !0
    });
  }
  get firstChild() {
    return this.childNodes?.[0];
  }
  get nextSibling() {
    const e = this.parentNode.childNodes;
    if (!e) return;
    const t = e.indexOf(this);
    return -1 !== t ? e[t + 1] : void 0;
  }
  get textContent() {
    return this.childNodes ? this.childNodes.map(e => e.textContent).join("") : this.nodeValue || "";
  }
  get children() {
    return this.childNodes || [];
  }
  hasChildNodes() {
    return this.childNodes?.length > 0;
  }
  searchNode(e, t) {
    if (t >= e.length) return this;
    const a = e[t];
    if (a.name.startsWith("#") && t < e.length - 1) return this.searchNode(e, t + 1);
    const r = [];
    let i = this;
    for (;;) {
      if (a.name === i.nodeName) {
        if (0 !== a.pos) {
          if (0 === r.length) return null;
          {
            const [n] = r.pop();
            let s = 0;
            for (const r of n.childNodes) if (a.name === r.nodeName) {
              if (s === a.pos) return r.searchNode(e, t + 1);
              s++;
            }
            return i.searchNode(e, t + 1);
          }
        }
        {
          const a = i.searchNode(e, t + 1);
          if (null !== a) return a;
        }
      }
      if (i.childNodes?.length > 0) {
        r.push([i, 0]);
        i = i.childNodes[0];
      } else {
        if (0 === r.length) return null;
        for (; 0 !== r.length;) {
          const [e, t] = r.pop(),
            a = t + 1;
          if (a < e.childNodes.length) {
            r.push([e, a]);
            i = e.childNodes[a];
            break;
          }
        }
        if (0 === r.length) return null;
      }
    }
  }
  dump(e) {
    if ("#text" !== this.nodeName) {
      e.push(`<${this.nodeName}`);
      if (this.attributes) for (const t of this.attributes) e.push(` ${t.name}="${encodeToXmlString(t.value)}"`);
      if (this.hasChildNodes()) {
        e.push(">");
        for (const t of this.childNodes) t.dump(e);
        e.push(`</${this.nodeName}>`);
      } else this.nodeValue ? e.push(`>${encodeToXmlString(this.nodeValue)}</${this.nodeName}>`) : e.push("/>");
    } else e.push(encodeToXmlString(this.nodeValue));
  }
}