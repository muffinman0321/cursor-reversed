function tei() {
  if (eei) return Snn;
  eei = 1;
  const r = jee(),
    e = Lee(),
    a = kze(),
    s = Object.prototype.toString,
    l = Object.prototype.hasOwnProperty,
    u = 65279,
    p = 9,
    m = 10,
    b = 13,
    g = 32,
    _ = 33,
    k = 34,
    x = 35,
    C = 37,
    E = 38,
    A = 39,
    $ = 42,
    I = 44,
    R = 45,
    M = 58,
    P = 61,
    j = 62,
    L = 63,
    z = 64,
    B = 91,
    F = 93,
    q = 96,
    H = 123,
    Z = 124,
    V = 125,
    K = {};
  K[0] = "\\0", K[7] = "\\a", K[8] = "\\b", K[9] = "\\t", K[10] = "\\n", K[11] = "\\v", K[12] = "\\f", K[13] = "\\r", K[27] = "\\e", K[34] = '\\"', K[92] = "\\\\", K[133] = "\\N", K[160] = "\\_", K[8232] = "\\L", K[8233] = "\\P";
  const X = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"],
    J = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function te(Re, vt) {
    if (vt === null) return {};
    const Rt = {},
      ht = Object.keys(vt);
    for (let wt = 0, dn = ht.length; wt < dn; wt += 1) {
      let Vt = ht[wt],
        bn = String(vt[Vt]);
      Vt.slice(0, 2) === "!!" && (Vt = "tag:yaml.org,2002:" + Vt.slice(2));
      const St = Re.compiledTypeMap.fallback[Vt];
      St && l.call(St.styleAliases, bn) && (bn = St.styleAliases[bn]), Rt[Vt] = bn;
    }
    return Rt;
  }
  i(te, "compileStyleMap");
  function ne(Re) {
    let vt, Rt;
    const ht = Re.toString(16).toUpperCase();
    if (Re <= 255) vt = "x", Rt = 2;else if (Re <= 65535) vt = "u", Rt = 4;else if (Re <= 4294967295) vt = "U", Rt = 8;else throw new e("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + vt + r.repeat("0", Rt - ht.length) + ht;
  }
  i(ne, "encodeHex");
  const ie = 1,
    W = 2;
  function oe(Re) {
    this.schema = Re.schema || a, this.indent = Math.max(1, Re.indent || 2), this.noArrayIndent = Re.noArrayIndent || !1, this.skipInvalid = Re.skipInvalid || !1, this.flowLevel = r.isNothing(Re.flowLevel) ? -1 : Re.flowLevel, this.styleMap = te(this.schema, Re.styles || null), this.sortKeys = Re.sortKeys || !1, this.lineWidth = Re.lineWidth || 80, this.noRefs = Re.noRefs || !1, this.noCompatMode = Re.noCompatMode || !1, this.condenseFlow = Re.condenseFlow || !1, this.quotingType = Re.quotingType === '"' ? W : ie, this.forceQuotes = Re.forceQuotes || !1, this.replacer = typeof Re.replacer == "function" ? Re.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  i(oe, "State");
  function le(Re, vt) {
    const Rt = r.repeat(" ", vt);
    let ht = 0,
      wt = "";
    const dn = Re.length;
    for (; ht < dn;) {
      let Vt;
      const bn = Re.indexOf(`
`, ht);
      bn === -1 ? (Vt = Re.slice(ht), ht = dn) : (Vt = Re.slice(ht, bn + 1), ht = bn + 1), Vt.length && Vt !== `
` && (wt += Rt), wt += Vt;
    }
    return wt;
  }
  i(le, "indentString");
  function Q(Re, vt) {
    return `
` + r.repeat(" ", Re.indent * vt);
  }
  i(Q, "generateNextLine");
  function ce(Re, vt) {
    for (let Rt = 0, ht = Re.implicitTypes.length; Rt < ht; Rt += 1) if (Re.implicitTypes[Rt].resolve(vt)) return !0;
    return !1;
  }
  i(ce, "testImplicitResolving");
  function de(Re) {
    return Re === g || Re === p;
  }
  i(de, "isWhitespace");
  function pe(Re) {
    return Re >= 32 && Re <= 126 || Re >= 161 && Re <= 55295 && Re !== 8232 && Re !== 8233 || Re >= 57344 && Re <= 65533 && Re !== u || Re >= 65536 && Re <= 1114111;
  }
  i(pe, "isPrintable");
  function ye(Re) {
    return pe(Re) && Re !== u && Re !== b && Re !== m;
  }
  i(ye, "isNsCharOrWhitespace");
  function ue(Re, vt, Rt) {
    const ht = ye(Re),
      wt = ht && !de(Re);
    return (Rt ? ht : ht && Re !== I && Re !== B && Re !== F && Re !== H && Re !== V) && Re !== x && !(vt === M && !wt) || ye(vt) && !de(vt) && Re === x || vt === M && wt;
  }
  i(ue, "isPlainSafe");
  function ge(Re) {
    return pe(Re) && Re !== u && !de(Re) && Re !== R && Re !== L && Re !== M && Re !== I && Re !== B && Re !== F && Re !== H && Re !== V && Re !== x && Re !== E && Re !== $ && Re !== _ && Re !== Z && Re !== P && Re !== j && Re !== A && Re !== k && Re !== C && Re !== z && Re !== q;
  }
  i(ge, "isPlainSafeFirst");
  function we(Re) {
    return !de(Re) && Re !== M;
  }
  i(we, "isPlainSafeLast");
  function Ce(Re, vt) {
    const Rt = Re.charCodeAt(vt);
    let ht;
    return Rt >= 55296 && Rt <= 56319 && vt + 1 < Re.length && (ht = Re.charCodeAt(vt + 1), ht >= 56320 && ht <= 57343) ? (Rt - 55296) * 1024 + ht - 56320 + 65536 : Rt;
  }
  i(Ce, "codePointAt");
  function Ae(Re) {
    return /^\n* /.test(Re);
  }
  i(Ae, "needIndentIndicator");
  const Se = 1,
    je = 2,
    He = 3,
    Ue = 4,
    et = 5;
  function ut(Re, vt, Rt, ht, wt, dn, Vt, bn) {
    let St,
      qt = 0,
      fn = null,
      Rn = !1,
      Hn = !1;
    const Gt = ht !== -1;
    let vn = -1,
      On = ge(Ce(Re, 0)) && we(Ce(Re, Re.length - 1));
    if (vt || Vt) for (St = 0; St < Re.length; qt >= 65536 ? St += 2 : St++) {
      if (qt = Ce(Re, St), !pe(qt)) return et;
      On = On && ue(qt, fn, bn), fn = qt;
    } else {
      for (St = 0; St < Re.length; qt >= 65536 ? St += 2 : St++) {
        if (qt = Ce(Re, St), qt === m) Rn = !0, Gt && (Hn = Hn || St - vn - 1 > ht && Re[vn + 1] !== " ", vn = St);else if (!pe(qt)) return et;
        On = On && ue(qt, fn, bn), fn = qt;
      }
      Hn = Hn || Gt && St - vn - 1 > ht && Re[vn + 1] !== " ";
    }
    return !Rn && !Hn ? On && !Vt && !wt(Re) ? Se : dn === W ? et : je : Rt > 9 && Ae(Re) ? et : Vt ? dn === W ? et : je : Hn ? Ue : He;
  }
  i(ut, "chooseScalarStyle");
  function nt(Re, vt, Rt, ht, wt) {
    Re.dump = (function () {
      if (vt.length === 0) return Re.quotingType === W ? '""' : "''";
      if (!Re.noCompatMode && (X.indexOf(vt) !== -1 || J.test(vt))) return Re.quotingType === W ? '"' + vt + '"' : "'" + vt + "'";
      const dn = Re.indent * Math.max(1, Rt),
        Vt = Re.lineWidth === -1 ? -1 : Math.max(Math.min(Re.lineWidth, 40), Re.lineWidth - dn),
        bn = ht || Re.flowLevel > -1 && Rt >= Re.flowLevel;
      function St(qt) {
        return ce(Re, qt);
      }
      switch (i(St, "testAmbiguity"), ut(vt, bn, Re.indent, Vt, St, Re.quotingType, Re.forceQuotes && !ht, wt)) {
        case Se:
          return vt;
        case je:
          return "'" + vt.replace(/'/g, "''") + "'";
        case He:
          return "|" + Ve(vt, Re.indent) + Ie(le(vt, dn));
        case Ue:
          return ">" + Ve(vt, Re.indent) + Ie(le(De(vt, Vt), dn));
        case et:
          return '"' + Ge(vt) + '"';
        default:
          throw new e("impossible error: invalid scalar style");
      }
    })();
  }
  i(nt, "writeScalar");
  function Ve(Re, vt) {
    const Rt = Ae(Re) ? String(vt) : "",
      ht = Re[Re.length - 1] === `
`,
      dn = ht && (Re[Re.length - 2] === `
` || Re === `
`) ? "+" : ht ? "" : "-";
    return Rt + dn + `
`;
  }
  i(Ve, "blockHeader");
  function Ie(Re) {
    return Re[Re.length - 1] === `
` ? Re.slice(0, -1) : Re;
  }
  i(Ie, "dropEndingNewline");
  function De(Re, vt) {
    const Rt = /(\n+)([^\n]*)/g;
    let ht = (function () {
        let bn = Re.indexOf(`
`);
        return bn = bn !== -1 ? bn : Re.length, Rt.lastIndex = bn, Ze(Re.slice(0, bn), vt);
      })(),
      wt = Re[0] === `
` || Re[0] === " ",
      dn,
      Vt;
    for (; Vt = Rt.exec(Re);) {
      const bn = Vt[1],
        St = Vt[2];
      dn = St[0] === " ", ht += bn + (!wt && !dn && St !== "" ? `
` : "") + Ze(St, vt), wt = dn;
    }
    return ht;
  }
  i(De, "foldString");
  function Ze(Re, vt) {
    if (Re === "" || Re[0] === " ") return Re;
    const Rt = / [^ ]/g;
    let ht,
      wt = 0,
      dn,
      Vt = 0,
      bn = 0,
      St = "";
    for (; ht = Rt.exec(Re);) bn = ht.index, bn - wt > vt && (dn = Vt > wt ? Vt : bn, St += `
` + Re.slice(wt, dn), wt = dn + 1), Vt = bn;
    return St += `
`, Re.length - wt > vt && Vt > wt ? St += Re.slice(wt, Vt) + `
` + Re.slice(Vt + 1) : St += Re.slice(wt), St.slice(1);
  }
  i(Ze, "foldLine");
  function Ge(Re) {
    let vt = "",
      Rt = 0;
    for (let ht = 0; ht < Re.length; Rt >= 65536 ? ht += 2 : ht++) {
      Rt = Ce(Re, ht);
      const wt = K[Rt];
      !wt && pe(Rt) ? (vt += Re[ht], Rt >= 65536 && (vt += Re[ht + 1])) : vt += wt || ne(Rt);
    }
    return vt;
  }
  i(Ge, "escapeString");
  function at(Re, vt, Rt) {
    let ht = "";
    const wt = Re.tag;
    for (let dn = 0, Vt = Rt.length; dn < Vt; dn += 1) {
      let bn = Rt[dn];
      Re.replacer && (bn = Re.replacer.call(Rt, String(dn), bn)), (rt(Re, vt, bn, !1, !1) || typeof bn > "u" && rt(Re, vt, null, !1, !1)) && (ht !== "" && (ht += "," + (Re.condenseFlow ? "" : " ")), ht += Re.dump);
    }
    Re.tag = wt, Re.dump = "[" + ht + "]";
  }
  i(at, "writeFlowSequence");
  function Me(Re, vt, Rt, ht) {
    let wt = "";
    const dn = Re.tag;
    for (let Vt = 0, bn = Rt.length; Vt < bn; Vt += 1) {
      let St = Rt[Vt];
      Re.replacer && (St = Re.replacer.call(Rt, String(Vt), St)), (rt(Re, vt + 1, St, !0, !0, !1, !0) || typeof St > "u" && rt(Re, vt + 1, null, !0, !0, !1, !0)) && ((!ht || wt !== "") && (wt += Q(Re, vt)), Re.dump && m === Re.dump.charCodeAt(0) ? wt += "-" : wt += "- ", wt += Re.dump);
    }
    Re.tag = dn, Re.dump = wt || "[]";
  }
  i(Me, "writeBlockSequence");
  function We(Re, vt, Rt) {
    let ht = "";
    const wt = Re.tag,
      dn = Object.keys(Rt);
    for (let Vt = 0, bn = dn.length; Vt < bn; Vt += 1) {
      let St = "";
      ht !== "" && (St += ", "), Re.condenseFlow && (St += '"');
      const qt = dn[Vt];
      let fn = Rt[qt];
      Re.replacer && (fn = Re.replacer.call(Rt, qt, fn)), rt(Re, vt, qt, !1, !1) && (Re.dump.length > 1024 && (St += "? "), St += Re.dump + (Re.condenseFlow ? '"' : "") + ":" + (Re.condenseFlow ? "" : " "), rt(Re, vt, fn, !1, !1) && (St += Re.dump, ht += St));
    }
    Re.tag = wt, Re.dump = "{" + ht + "}";
  }
  i(We, "writeFlowMapping");
  function re(Re, vt, Rt, ht) {
    let wt = "";
    const dn = Re.tag,
      Vt = Object.keys(Rt);
    if (Re.sortKeys === !0) Vt.sort();else if (typeof Re.sortKeys == "function") Vt.sort(Re.sortKeys);else if (Re.sortKeys) throw new e("sortKeys must be a boolean or a function");
    for (let bn = 0, St = Vt.length; bn < St; bn += 1) {
      let qt = "";
      (!ht || wt !== "") && (qt += Q(Re, vt));
      const fn = Vt[bn];
      let Rn = Rt[fn];
      if (Re.replacer && (Rn = Re.replacer.call(Rt, fn, Rn)), !rt(Re, vt + 1, fn, !0, !0, !0)) continue;
      const Hn = Re.tag !== null && Re.tag !== "?" || Re.dump && Re.dump.length > 1024;
      Hn && (Re.dump && m === Re.dump.charCodeAt(0) ? qt += "?" : qt += "? "), qt += Re.dump, Hn && (qt += Q(Re, vt)), rt(Re, vt + 1, Rn, !0, Hn) && (Re.dump && m === Re.dump.charCodeAt(0) ? qt += ":" : qt += ": ", qt += Re.dump, wt += qt);
    }
    Re.tag = dn, Re.dump = wt || "{}";
  }
  i(re, "writeBlockMapping");
  function Je(Re, vt, Rt) {
    const ht = Rt ? Re.explicitTypes : Re.implicitTypes;
    for (let wt = 0, dn = ht.length; wt < dn; wt += 1) {
      const Vt = ht[wt];
      if ((Vt.instanceOf || Vt.predicate) && (!Vt.instanceOf || typeof vt == "object" && vt instanceof Vt.instanceOf) && (!Vt.predicate || Vt.predicate(vt))) {
        if (Rt ? Vt.multi && Vt.representName ? Re.tag = Vt.representName(vt) : Re.tag = Vt.tag : Re.tag = "?", Vt.represent) {
          const bn = Re.styleMap[Vt.tag] || Vt.defaultStyle;
          let St;
          if (s.call(Vt.represent) === "[object Function]") St = Vt.represent(vt, bn);else if (l.call(Vt.represent, bn)) St = Vt.represent[bn](vt, bn);else throw new e("!<" + Vt.tag + '> tag resolver accepts not "' + bn + '" style');
          Re.dump = St;
        }
        return !0;
      }
    }
    return !1;
  }
  i(Je, "detectType");
  function rt(Re, vt, Rt, ht, wt, dn, Vt) {
    Re.tag = null, Re.dump = Rt, Je(Re, Rt, !1) || Je(Re, Rt, !0);
    const bn = s.call(Re.dump),
      St = ht;
    ht && (ht = Re.flowLevel < 0 || Re.flowLevel > vt);
    const qt = bn === "[object Object]" || bn === "[object Array]";
    let fn, Rn;
    if (qt && (fn = Re.duplicates.indexOf(Rt), Rn = fn !== -1), (Re.tag !== null && Re.tag !== "?" || Rn || Re.indent !== 2 && vt > 0) && (wt = !1), Rn && Re.usedDuplicates[fn]) Re.dump = "*ref_" + fn;else {
      if (qt && Rn && !Re.usedDuplicates[fn] && (Re.usedDuplicates[fn] = !0), bn === "[object Object]") ht && Object.keys(Re.dump).length !== 0 ? (re(Re, vt, Re.dump, wt), Rn && (Re.dump = "&ref_" + fn + Re.dump)) : (We(Re, vt, Re.dump), Rn && (Re.dump = "&ref_" + fn + " " + Re.dump));else if (bn === "[object Array]") ht && Re.dump.length !== 0 ? (Re.noArrayIndent && !Vt && vt > 0 ? Me(Re, vt - 1, Re.dump, wt) : Me(Re, vt, Re.dump, wt), Rn && (Re.dump = "&ref_" + fn + Re.dump)) : (at(Re, vt, Re.dump), Rn && (Re.dump = "&ref_" + fn + " " + Re.dump));else if (bn === "[object String]") Re.tag !== "?" && nt(Re, Re.dump, vt, dn, St);else {
        if (bn === "[object Undefined]") return !1;
        if (Re.skipInvalid) return !1;
        throw new e("unacceptable kind of an object to dump " + bn);
      }
      if (Re.tag !== null && Re.tag !== "?") {
        let Hn = encodeURI(Re.tag[0] === "!" ? Re.tag.slice(1) : Re.tag).replace(/!/g, "%21");
        Re.tag[0] === "!" ? Hn = "!" + Hn : Hn.slice(0, 18) === "tag:yaml.org,2002:" ? Hn = "!!" + Hn.slice(18) : Hn = "!<" + Hn + ">", Re.dump = Hn + " " + Re.dump;
      }
    }
    return !0;
  }
  i(rt, "writeNode");
  function lt(Re, vt) {
    const Rt = [],
      ht = [];
    Fe(Re, Rt, ht);
    const wt = ht.length;
    for (let dn = 0; dn < wt; dn += 1) vt.duplicates.push(Rt[ht[dn]]);
    vt.usedDuplicates = new Array(wt);
  }
  i(lt, "getDuplicateReferences");
  function Fe(Re, vt, Rt) {
    if (Re !== null && typeof Re == "object") {
      const ht = vt.indexOf(Re);
      if (ht !== -1) Rt.indexOf(ht) === -1 && Rt.push(ht);else if (vt.push(Re), Array.isArray(Re)) for (let wt = 0, dn = Re.length; wt < dn; wt += 1) Fe(Re[wt], vt, Rt);else {
        const wt = Object.keys(Re);
        for (let dn = 0, Vt = wt.length; dn < Vt; dn += 1) Fe(Re[wt[dn]], vt, Rt);
      }
    }
  }
  i(Fe, "inspectNode");
  function ze(Re, vt) {
    vt = vt || {};
    const Rt = new oe(vt);
    Rt.noRefs || lt(Re, Rt);
    let ht = Re;
    return Rt.replacer && (ht = Rt.replacer.call({
      "": ht
    }, "", ht)), rt(Rt, 0, ht, !0, !0) ? Rt.dump + `
` : "";
  }
  return i(ze, "dump2"), Snn.dump = ze, Snn;
}
i(tei, "requireDumper");
var nei;
function rei() {
  if (nei) return e2;
  nei = 1;
  const r = QQr(),
    e = tei();
  function a(s, l) {
    return function () {
      throw new Error("Function yaml." + s + " is removed in js-yaml 4. Use yaml." + l + " instead, which is now safe by default.");
    };
  }
  return i(a, "renamed"), e2.Type = t2(), e2.Schema = Wtn(), e2.FAILSAFE_SCHEMA = Qtn(), e2.JSON_SCHEMA = lnn(), e2.CORE_SCHEMA = dnn(), e2.DEFAULT_SCHEMA = kze(), e2.load = r.load, e2.loadAll = r.loadAll, e2.dump = e.dump, e2.YAMLException = Lee(), e2.types = {
    binary: bnn(),
    float: snn(),
    map: Ytn(),
    null: tnn(),
    pairs: vnn(),
    set: xnn(),
    timestamp: mnn(),
    bool: rnn(),
    int: ann(),
    merge: hnn(),
    omap: wnn(),
    seq: Ktn(),
    str: Vtn()
  }, e2.safeLoad = a("safeLoad", "load"), e2.safeLoadAll = a("safeLoadAll", "loadAll"), e2.safeDump = a("safeDump", "dump"), e2;
}
i(rei, "requireJsYaml");
var hLi = rei(),
  gLi = TQr(hLi),
  {
    Type: sAa,
    Schema: cAa,
    FAILSAFE_SCHEMA: lAa,
    JSON_SCHEMA: uAa,
    CORE_SCHEMA: dAa,
    DEFAULT_SCHEMA: pAa,
    load: bLi,
    loadAll: mAa,
    dump: fAa,
    YAMLException: hAa,
    types: gAa,
    safeLoad: bAa,
    safeLoadAll: yAa,
    safeDump: wAa
  } = gLi;
function xze(r) {
  return typeof r == "object" && r !== null && !Array.isArray(r);
}
i(xze, "isRecord");
function iei(r) {
  return Array.isArray(r) && r.some(e => xze(e) && typeof e.prompt == "string" && e.prompt.trim() !== "");
}
i(iei, "hasUsablePrompts");
function aei(r, e) {
  for (const a of e) {
    const s = r[a];
    if (typeof s == "string" && s.trim() !== "") return s;
  }
}
i(aei, "firstStringField");
function Enn(r) {
  if (iei(r.prompts)) return r;
  const e = aei(r, ["prompt", "promptDraft", "prompt_draft", "instructions"]);
  return e === void 0 ? r : {
    ...r,
    prompts: [{
      prompt: e
    }]
  };
}
i(Enn, "normalizePromptAliases");
function oei(r) {
  const e = r.replace(/-/g, "+").replace(/_/g, "/"),
    a = e.padEnd(Math.ceil(e.length / 4) * 4, "="),
    s = atob(a),
    l = Uint8Array.from(s, u => u.charCodeAt(0));
  return new TextDecoder().decode(l);
}
i(oei, "decodeBase64Url");
function v0e(r, e) {
  return r.get(e)?.trim() ?? null;
}
i(v0e, "trimmedSearchParam");
function Cze(r) {
  if (!xze(r)) return null;
  if (xze(r.workflow)) {
    const e = Enn(r.workflow),
      a = typeof r.name == "string" ? r.name : void 0,
      s = typeof r.description == "string" ? r.description : void 0,
      l = typeof r.templateId == "string" ? r.templateId : void 0;
    return {
      ...e,
      ...(a !== void 0 ? {
        name: a
      } : {}),
      ...(s !== void 0 ? {
        description: s
      } : {}),
      ...(l !== void 0 ? {
        templateId: l
      } : {})
    };
  }
  return Enn(r);
}
i(Cze, "normalizeAutomationPrefillWorkflowData");
function k0e(r) {
  try {
    const e = Cze(JSON.parse(r));
    return {
      workflowData: e,
      reason: e === null ? "json_not_workflow_object" : null
    };
  } catch (e) {
    return {
      workflowData: null,
      reason: e instanceof Error ? e.name : "json_parse_error"
    };
  }
}
i(k0e, "tryParseJson");
function sei(r) {
  try {
    const e = Cze(bLi(r));
    return {
      workflowData: e,
      reason: e === null ? "yaml_not_workflow_object" : null
    };
  } catch (e) {
    return {
      workflowData: null,
      reason: e instanceof Error ? e.name : "yaml_parse_error"
    };
  }
}
i(sei, "tryParseYaml");
function cei(r) {
  const e = r.replace(/%\s*[`']?\s*([0-9A-Fa-f])\s*[`']?\s*([0-9A-Fa-f])/g, "%$1$2");
  return {
    text: e,
    repaired: e !== r
  };
}
i(cei, "repairPercentEscapes");
function lei(r) {
  try {
    return decodeURIComponent(r);
  } catch {
    return null;
  }
}
i(lei, "tryDecodeURIComponent");
function uei(r) {
  const e = r.replace(/(^|\n)([ \t]*)`(?=[ \t]*(?:-|\w|"|'))/g, "$1$2");
  return {
    text: e,
    stripped: e !== r
  };
}
i(uei, "removeLineLeadingChatBackticks");
function dei(r) {
  const e = [{
      text: r,
      stage: "raw"
    }],
    a = cei(r);
  a.repaired && e.push({
    text: a.text,
    stage: "percent_escape_repaired",
    repairedPercentEscapes: !0
  });
  for (const s of [...e]) {
    if (!/%[0-9A-Fa-f]{2}/.test(s.text)) continue;
    const l = lei(s.text);
    l !== null && l !== s.text && e.push({
      text: l,
      stage: `${s.stage}_extra_decoded`,
      repairedPercentEscapes: s.repairedPercentEscapes,
      attemptedExtraDecode: !0
    });
  }
  for (const s of [...e]) {
    const l = uei(s.text);
    l.stripped && e.push({
      text: l.text,
      stage: `${s.stage}_chat_backticks_stripped`,
      repairedPercentEscapes: s.repairedPercentEscapes,
      attemptedExtraDecode: s.attemptedExtraDecode
    });
  }
  return e;
}
i(dei, "yamlCandidates");
function pei(r, e) {
  if (r.length === 0) return null;
  const a = e.readPrefillWorkflowData(r);
  if (a === null) return {
    workflowData: null,
    diagnostic: {
      source: "prefillKey",
      length: r.length,
      stage: "session_storage",
      reason: "missing_session_storage_value"
    }
  };
  const s = k0e(a.trim());
  return s.workflowData !== null ? {
    workflowData: s.workflowData,
    diagnostic: null
  } : {
    workflowData: null,
    diagnostic: {
      source: "prefillKey",
      length: a.length,
      stage: "json",
      reason: s.reason ?? "json_parse_failed"
    }
  };
}
i(pei, "parsePrefillKey");
function mei(r) {
  if (r.length === 0) return null;
  const e = k0e(r);
  return e.workflowData !== null ? {
    workflowData: e.workflowData,
    diagnostic: null
  } : {
    workflowData: null,
    diagnostic: {
      source: "prefillJson",
      length: r.length,
      stage: "json",
      reason: e.reason ?? "json_parse_failed"
    }
  };
}
i(mei, "parsePrefillJson");
function fei(r) {
  if (r.length === 0) return null;
  const e = k0e(r);
  if (e.workflowData !== null) return {
    workflowData: e.workflowData,
    diagnostic: null
  };
  const a = r.replace(/\s+/g, "");
  try {
    const s = oei(a),
      l = k0e(s.trim());
    return l.workflowData !== null ? {
      workflowData: l.workflowData,
      diagnostic: null
    } : {
      workflowData: null,
      diagnostic: {
        source: "prefill",
        length: r.length,
        stage: "base64url_json",
        reason: l.reason ?? "json_parse_failed"
      }
    };
  } catch (s) {
    return {
      workflowData: null,
      diagnostic: {
        source: "prefill",
        length: r.length,
        stage: "base64url_decode",
        reason: s instanceof Error ? s.name : "base64url_decode_error"
      }
    };
  }
}
i(fei, "parsePrefill");
function hei(r) {
  if (r.length === 0) return null;
  let e = {
    source: "prefillYaml",
    length: r.length,
    stage: "yaml",
    reason: "yaml_parse_failed"
  };
  for (const a of dei(r)) {
    const s = sei(a.text.trim());
    if (s.workflowData !== null) return {
      workflowData: s.workflowData,
      diagnostic: null
    };
    e = {
      source: "prefillYaml",
      length: r.length,
      stage: a.stage,
      reason: s.reason ?? "yaml_parse_failed",
      ...(a.repairedPercentEscapes === !0 ? {
        repairedPercentEscapes: !0
      } : {}),
      ...(a.attemptedExtraDecode === !0 ? {
        attemptedExtraDecode: !0
      } : {})
    };
  }
  return {
    workflowData: null,
    diagnostic: e
  };
}
i(hei, "parsePrefillYaml");
function gei(r, e) {
  return bei(r, e).workflowData;
}
i(gei, "parseAutomationPrefillFromSearchParams");
function bei(r, e) {
  const a = [() => pei(v0e(r, "prefillKey") ?? "", e), () => mei(v0e(r, "prefillJson") ?? ""), () => fei(v0e(r, "prefill") ?? ""), () => hei(v0e(r, "prefillYaml") ?? "")];
  let s = null;
  for (const l of a) {
    const u = l();
    if (u !== null) {
      if (u.workflowData !== null) return u;
      s = u.diagnostic;
    }
  }
  return {
    workflowData: null,
    diagnostic: s
  };
}
i(bei, "parseAutomationPrefillFromSearchParamsDetailed");
function yei(r) {
  return r.get("prefillKey") !== null || r.get("prefillJson") !== null || r.get("prefill") !== null || r.get("prefillYaml") !== null;
}
i(yei, "hasAutomationPrefillSearchParam");
function wei(r, e) {
  if (/^https?:\/\//i.test(r)) {
    const l = r.replace(/\/+$/, "").toLowerCase();
    return e.find(u => u.htmlUrl?.replace(/\/+$/, "").toLowerCase() === l) ?? FOr(r);
  }
  const [a, s] = r.split("/");
  return e.find(l => l.owner === a && l.name === s);
}
i(wei, "matchAutomationPrefillRepo");
var jf = class {};
i(jf, "RE2Flags"), Ye(jf, "FOLD_CASE", 1), Ye(jf, "LITERAL", 2), Ye(jf, "CLASS_NL", 4), Ye(jf, "DOT_NL", 8), Ye(jf, "ONE_LINE", 16), Ye(jf, "NON_GREEDY", 32), Ye(jf, "PERL_X", 64), Ye(jf, "UNICODE_GROUPS", 128), Ye(jf, "WAS_DOLLAR", 256), Ye(jf, "MATCH_NL", jf.CLASS_NL | jf.DOT_NL), Ye(jf, "PERL", jf.CLASS_NL | jf.ONE_LINE | jf.PERL_X | jf.UNICODE_GROUPS), Ye(jf, "POSIX", 0), Ye(jf, "UNANCHORED", 0), Ye(jf, "ANCHOR_START", 1), Ye(jf, "ANCHOR_BOTH", 2);
var Ia = jf,
  Ann = class {
    static toUpperCase(e) {
      const a = String.fromCodePoint(e).toUpperCase();
      if (a.length > 1) return e;
      const s = String.fromCodePoint(a.codePointAt(0)).toLowerCase();
      return s.length > 1 || s.codePointAt(0) !== e ? e : a.codePointAt(0);
    }
    static toLowerCase(e) {
      const a = String.fromCodePoint(e).toLowerCase();
      if (a.length > 1) return e;
      const s = String.fromCodePoint(a.codePointAt(0)).toUpperCase();
      return s.length > 1 || s.codePointAt(0) !== e ? e : a.codePointAt(0);
    }
  };
i(Ann, "Codepoint"), Ye(Ann, "CODES", new Map([["\x07", 7], ["\b", 8], ["	", 9], [`
`, 10], ["\v", 11], ["\f", 12], ["\r", 13], [" ", 32], ['"', 34], ["$", 36], ["&", 38], ["(", 40], [")", 41], ["*", 42], ["+", 43], ["-", 45], [".", 46], ["0", 48], ["1", 49], ["2", 50], ["3", 51], ["4", 52], ["5", 53], ["6", 54], ["7", 55], ["8", 56], ["9", 57], [":", 58], ["<", 60], [">", 62], ["?", 63], ["A", 65], ["B", 66], ["C", 67], ["F", 70], ["P", 80], ["Q", 81], ["U", 85], ["Z", 90], ["[", 91], ["\\", 92], ["]", 93], ["^", 94], ["_", 95], ["a", 97], ["b", 98], ["f", 102], ["i", 105], ["m", 109], ["n", 110], ["r", 114], ["s", 115], ["t", 116], ["v", 118], ["x", 120], ["z", 122], ["{", 123], ["|", 124], ["}", 125]]));
var dr = Ann,
  _ei = class {
    constructor(e) {
      Ye(this, "SIZE", 3), this.data = e;
    }
    getLo(e) {
      return this.data[e * this.SIZE];
    }
    getHi(e) {
      return this.data[e * this.SIZE + 1];
    }
    getStride(e) {
      return this.data[e * this.SIZE + 2];
    }
    get(e) {
      const a = e * this.SIZE;
      return [this.data[a], this.data[a + 1], this.data[a + 2]];
    }
    get length() {
      return this.data.length / this.SIZE;
    }
  };
i(_ei, "UnicodeRangeTable");
var pn = _ei,
  tt = class {};