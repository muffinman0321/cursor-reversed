function xhb() {
  if (uIp) return Dmr;
  uIp = 1;
  const e = $$n(),
    t = H$n(),
    n = Ojo(),
    i = Object.prototype.toString,
    r = Object.prototype.hasOwnProperty,
    s = 65279,
    o = 9,
    a = 10,
    c = 13,
    l = 32,
    u = 33,
    h = 34,
    p = 35,
    g = 37,
    f = 38,
    v = 39,
    b = 42,
    y = 44,
    w = 45,
    E = 58,
    x = 61,
    A = 62,
    M = 63,
    D = 64,
    L = 91,
    O = 93,
    F = 96,
    H = 123,
    B = 124,
    G = 125,
    j = {};
  j[0] = "\\0", j[7] = "\\a", j[8] = "\\b", j[9] = "\\t", j[10] = "\\n", j[11] = "\\v", j[12] = "\\f", j[13] = "\\r", j[27] = "\\e", j[34] = '\\"', j[92] = "\\\\", j[133] = "\\N", j[160] = "\\_", j[8232] = "\\L", j[8233] = "\\P";
  const q = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"],
    z = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function Y(Je, ht) {
    if (ht === null) return {};
    const Ot = {},
      Tt = Object.keys(ht);
    for (let Wt = 0, Ht = Tt.length; Wt < Ht; Wt += 1) {
      let Pt = Tt[Wt],
        Kt = String(ht[Pt]);
      Pt.slice(0, 2) === "!!" && (Pt = "tag:yaml.org,2002:" + Pt.slice(2));
      const gt = Je.compiledTypeMap.fallback[Pt];
      gt && r.call(gt.styleAliases, Kt) && (Kt = gt.styleAliases[Kt]), Ot[Pt] = Kt;
    }
    return Ot;
  }
  function Z(Je) {
    let ht, Ot;
    const Tt = Je.toString(16).toUpperCase();
    if (Je <= 255) ht = "x", Ot = 2;else if (Je <= 65535) ht = "u", Ot = 4;else if (Je <= 4294967295) ht = "U", Ot = 8;else throw new t("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + ht + e.repeat("0", Ot - Tt.length) + Tt;
  }
  const X = 1,
    K = 2;
  function Q(Je) {
    this.schema = Je.schema || n, this.indent = Math.max(1, Je.indent || 2), this.noArrayIndent = Je.noArrayIndent || !1, this.skipInvalid = Je.skipInvalid || !1, this.flowLevel = e.isNothing(Je.flowLevel) ? -1 : Je.flowLevel, this.styleMap = Y(this.schema, Je.styles || null), this.sortKeys = Je.sortKeys || !1, this.lineWidth = Je.lineWidth || 80, this.noRefs = Je.noRefs || !1, this.noCompatMode = Je.noCompatMode || !1, this.condenseFlow = Je.condenseFlow || !1, this.quotingType = Je.quotingType === '"' ? K : X, this.forceQuotes = Je.forceQuotes || !1, this.replacer = typeof Je.replacer == "function" ? Je.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function te(Je, ht) {
    const Ot = e.repeat(" ", ht);
    let Tt = 0,
      Wt = "";
    const Ht = Je.length;
    for (; Tt < Ht;) {
      let Pt;
      const Kt = Je.indexOf(`
`, Tt);
      Kt === -1 ? (Pt = Je.slice(Tt), Tt = Ht) : (Pt = Je.slice(Tt, Kt + 1), Tt = Kt + 1), Pt.length && Pt !== `
` && (Wt += Ot), Wt += Pt;
    }
    return Wt;
  }
  function ee(Je, ht) {
    return `
` + e.repeat(" ", Je.indent * ht);
  }
  function ne(Je, ht) {
    for (let Ot = 0, Tt = Je.implicitTypes.length; Ot < Tt; Ot += 1) if (Je.implicitTypes[Ot].resolve(ht)) return !0;
    return !1;
  }
  function oe(Je) {
    return Je === l || Je === o;
  }
  function ce(Je) {
    return Je >= 32 && Je <= 126 || Je >= 161 && Je <= 55295 && Je !== 8232 && Je !== 8233 || Je >= 57344 && Je <= 65533 && Je !== s || Je >= 65536 && Je <= 1114111;
  }
  function le(Je) {
    return ce(Je) && Je !== s && Je !== c && Je !== a;
  }
  function ue(Je, ht, Ot) {
    const Tt = le(Je),
      Wt = Tt && !oe(Je);
    return (Ot ? Tt : Tt && Je !== y && Je !== L && Je !== O && Je !== H && Je !== G) && Je !== p && !(ht === E && !Wt) || le(ht) && !oe(ht) && Je === p || ht === E && Wt;
  }
  function de(Je) {
    return ce(Je) && Je !== s && !oe(Je) && Je !== w && Je !== M && Je !== E && Je !== y && Je !== L && Je !== O && Je !== H && Je !== G && Je !== p && Je !== f && Je !== b && Je !== u && Je !== B && Je !== x && Je !== A && Je !== v && Je !== h && Je !== g && Je !== D && Je !== F;
  }
  function pe(Je) {
    return !oe(Je) && Je !== E;
  }
  function fe(Je, ht) {
    const Ot = Je.charCodeAt(ht);
    let Tt;
    return Ot >= 55296 && Ot <= 56319 && ht + 1 < Je.length && (Tt = Je.charCodeAt(ht + 1), Tt >= 56320 && Tt <= 57343) ? (Ot - 55296) * 1024 + Tt - 56320 + 65536 : Ot;
  }
  function me(Je) {
    return /^\n* /.test(Je);
  }
  const Ce = 1,
    ye = 2,
    ke = 3,
    Re = 4,
    Ne = 5;
  function Ke(Je, ht, Ot, Tt, Wt, Ht, Pt, Kt) {
    let gt,
      st = 0,
      tt = null,
      St = !1,
      kt = !1;
    const bt = Tt !== -1;
    let Bt = -1,
      Xt = de(fe(Je, 0)) && pe(fe(Je, Je.length - 1));
    if (ht || Pt) for (gt = 0; gt < Je.length; st >= 65536 ? gt += 2 : gt++) {
      if (st = fe(Je, gt), !ce(st)) return Ne;
      Xt = Xt && ue(st, tt, Kt), tt = st;
    } else {
      for (gt = 0; gt < Je.length; st >= 65536 ? gt += 2 : gt++) {
        if (st = fe(Je, gt), st === a) St = !0, bt && (kt = kt || gt - Bt - 1 > Tt && Je[Bt + 1] !== " ", Bt = gt);else if (!ce(st)) return Ne;
        Xt = Xt && ue(st, tt, Kt), tt = st;
      }
      kt = kt || bt && gt - Bt - 1 > Tt && Je[Bt + 1] !== " ";
    }
    return !St && !kt ? Xt && !Pt && !Wt(Je) ? Ce : Ht === K ? Ne : ye : Ot > 9 && me(Je) ? Ne : Pt ? Ht === K ? Ne : ye : kt ? Re : ke;
  }
  function qe(Je, ht, Ot, Tt, Wt) {
    Je.dump = (function () {
      if (ht.length === 0) return Je.quotingType === K ? '""' : "''";
      if (!Je.noCompatMode && (q.indexOf(ht) !== -1 || z.test(ht))) return Je.quotingType === K ? '"' + ht + '"' : "'" + ht + "'";
      const Ht = Je.indent * Math.max(1, Ot),
        Pt = Je.lineWidth === -1 ? -1 : Math.max(Math.min(Je.lineWidth, 40), Je.lineWidth - Ht),
        Kt = Tt || Je.flowLevel > -1 && Ot >= Je.flowLevel;
      function gt(st) {
        return ne(Je, st);
      }
      switch (Ke(ht, Kt, Je.indent, Pt, gt, Je.quotingType, Je.forceQuotes && !Tt, Wt)) {
        case Ce:
          return ht;
        case ye:
          return "'" + ht.replace(/'/g, "''") + "'";
        case ke:
          return "|" + je(ht, Je.indent) + it(te(ht, Ht));
        case Re:
          return ">" + je(ht, Je.indent) + it(te(Ge(ht, Pt), Ht));
        case Ne:
          return '"' + Be(ht) + '"';
        default:
          throw new t("impossible error: invalid scalar style");
      }
    })();
  }
  function je(Je, ht) {
    const Ot = me(Je) ? String(ht) : "",
      Tt = Je[Je.length - 1] === `
`,
      Ht = Tt && (Je[Je.length - 2] === `
` || Je === `
`) ? "+" : Tt ? "" : "-";
    return Ot + Ht + `
`;
  }
  function it(Je) {
    return Je[Je.length - 1] === `
` ? Je.slice(0, -1) : Je;
  }
  function Ge(Je, ht) {
    const Ot = /(\n+)([^\n]*)/g;
    let Tt = (function () {
        let Kt = Je.indexOf(`
`);
        return Kt = Kt !== -1 ? Kt : Je.length, Ot.lastIndex = Kt, Xe(Je.slice(0, Kt), ht);
      })(),
      Wt = Je[0] === `
` || Je[0] === " ",
      Ht,
      Pt;
    for (; Pt = Ot.exec(Je);) {
      const Kt = Pt[1],
        gt = Pt[2];
      Ht = gt[0] === " ", Tt += Kt + (!Wt && !Ht && gt !== "" ? `
` : "") + Xe(gt, ht), Wt = Ht;
    }
    return Tt;
  }
  function Xe(Je, ht) {
    if (Je === "" || Je[0] === " ") return Je;
    const Ot = / [^ ]/g;
    let Tt,
      Wt = 0,
      Ht,
      Pt = 0,
      Kt = 0,
      gt = "";
    for (; Tt = Ot.exec(Je);) Kt = Tt.index, Kt - Wt > ht && (Ht = Pt > Wt ? Pt : Kt, gt += `
` + Je.slice(Wt, Ht), Wt = Ht + 1), Pt = Kt;
    return gt += `
`, Je.length - Wt > ht && Pt > Wt ? gt += Je.slice(Wt, Pt) + `
` + Je.slice(Pt + 1) : gt += Je.slice(Wt), gt.slice(1);
  }
  function Be(Je) {
    let ht = "",
      Ot = 0;
    for (let Tt = 0; Tt < Je.length; Ot >= 65536 ? Tt += 2 : Tt++) {
      Ot = fe(Je, Tt);
      const Wt = j[Ot];
      !Wt && ce(Ot) ? (ht += Je[Tt], Ot >= 65536 && (ht += Je[Tt + 1])) : ht += Wt || Z(Ot);
    }
    return ht;
  }
  function dt(Je, ht, Ot) {
    let Tt = "";
    const Wt = Je.tag;
    for (let Ht = 0, Pt = Ot.length; Ht < Pt; Ht += 1) {
      let Kt = Ot[Ht];
      Je.replacer && (Kt = Je.replacer.call(Ot, String(Ht), Kt)), (rt(Je, ht, Kt, !1, !1) || typeof Kt > "u" && rt(Je, ht, null, !1, !1)) && (Tt !== "" && (Tt += "," + (Je.condenseFlow ? "" : " ")), Tt += Je.dump);
    }
    Je.tag = Wt, Je.dump = "[" + Tt + "]";
  }
  function et(Je, ht, Ot, Tt) {
    let Wt = "";
    const Ht = Je.tag;
    for (let Pt = 0, Kt = Ot.length; Pt < Kt; Pt += 1) {
      let gt = Ot[Pt];
      Je.replacer && (gt = Je.replacer.call(Ot, String(Pt), gt)), (rt(Je, ht + 1, gt, !0, !0, !1, !0) || typeof gt > "u" && rt(Je, ht + 1, null, !0, !0, !1, !0)) && ((!Tt || Wt !== "") && (Wt += ee(Je, ht)), Je.dump && a === Je.dump.charCodeAt(0) ? Wt += "-" : Wt += "- ", Wt += Je.dump);
    }
    Je.tag = Ht, Je.dump = Wt || "[]";
  }
  function Qe(Je, ht, Ot) {
    let Tt = "";
    const Wt = Je.tag,
      Ht = Object.keys(Ot);
    for (let Pt = 0, Kt = Ht.length; Pt < Kt; Pt += 1) {
      let gt = "";
      Tt !== "" && (gt += ", "), Je.condenseFlow && (gt += '"');
      const st = Ht[Pt];
      let tt = Ot[st];
      Je.replacer && (tt = Je.replacer.call(Ot, st, tt)), rt(Je, ht, st, !1, !1) && (Je.dump.length > 1024 && (gt += "? "), gt += Je.dump + (Je.condenseFlow ? '"' : "") + ":" + (Je.condenseFlow ? "" : " "), rt(Je, ht, tt, !1, !1) && (gt += Je.dump, Tt += gt));
    }
    Je.tag = Wt, Je.dump = "{" + Tt + "}";
  }
  function lt(Je, ht, Ot, Tt) {
    let Wt = "";
    const Ht = Je.tag,
      Pt = Object.keys(Ot);
    if (Je.sortKeys === !0) Pt.sort();else if (typeof Je.sortKeys == "function") Pt.sort(Je.sortKeys);else if (Je.sortKeys) throw new t("sortKeys must be a boolean or a function");
    for (let Kt = 0, gt = Pt.length; Kt < gt; Kt += 1) {
      let st = "";
      (!Tt || Wt !== "") && (st += ee(Je, ht));
      const tt = Pt[Kt];
      let St = Ot[tt];
      if (Je.replacer && (St = Je.replacer.call(Ot, tt, St)), !rt(Je, ht + 1, tt, !0, !0, !0)) continue;
      const kt = Je.tag !== null && Je.tag !== "?" || Je.dump && Je.dump.length > 1024;
      kt && (Je.dump && a === Je.dump.charCodeAt(0) ? st += "?" : st += "? "), st += Je.dump, kt && (st += ee(Je, ht)), rt(Je, ht + 1, St, !0, kt) && (Je.dump && a === Je.dump.charCodeAt(0) ? st += ":" : st += ": ", st += Je.dump, Wt += st);
    }
    Je.tag = Ht, Je.dump = Wt || "{}";
  }
  function xe(Je, ht, Ot) {
    const Tt = Ot ? Je.explicitTypes : Je.implicitTypes;
    for (let Wt = 0, Ht = Tt.length; Wt < Ht; Wt += 1) {
      const Pt = Tt[Wt];
      if ((Pt.instanceOf || Pt.predicate) && (!Pt.instanceOf || typeof ht == "object" && ht instanceof Pt.instanceOf) && (!Pt.predicate || Pt.predicate(ht))) {
        if (Ot ? Pt.multi && Pt.representName ? Je.tag = Pt.representName(ht) : Je.tag = Pt.tag : Je.tag = "?", Pt.represent) {
          const Kt = Je.styleMap[Pt.tag] || Pt.defaultStyle;
          let gt;
          if (i.call(Pt.represent) === "[object Function]") gt = Pt.represent(ht, Kt);else if (r.call(Pt.represent, Kt)) gt = Pt.represent[Kt](ht, Kt);else throw new t("!<" + Pt.tag + '> tag resolver accepts not "' + Kt + '" style');
          Je.dump = gt;
        }
        return !0;
      }
    }
    return !1;
  }
  function rt(Je, ht, Ot, Tt, Wt, Ht, Pt) {
    Je.tag = null, Je.dump = Ot, xe(Je, Ot, !1) || xe(Je, Ot, !0);
    const Kt = i.call(Je.dump),
      gt = Tt;
    Tt && (Tt = Je.flowLevel < 0 || Je.flowLevel > ht);
    const st = Kt === "[object Object]" || Kt === "[object Array]";
    let tt, St;
    if (st && (tt = Je.duplicates.indexOf(Ot), St = tt !== -1), (Je.tag !== null && Je.tag !== "?" || St || Je.indent !== 2 && ht > 0) && (Wt = !1), St && Je.usedDuplicates[tt]) Je.dump = "*ref_" + tt;else {
      if (st && St && !Je.usedDuplicates[tt] && (Je.usedDuplicates[tt] = !0), Kt === "[object Object]") Tt && Object.keys(Je.dump).length !== 0 ? (lt(Je, ht, Je.dump, Wt), St && (Je.dump = "&ref_" + tt + Je.dump)) : (Qe(Je, ht, Je.dump), St && (Je.dump = "&ref_" + tt + " " + Je.dump));else if (Kt === "[object Array]") Tt && Je.dump.length !== 0 ? (Je.noArrayIndent && !Pt && ht > 0 ? et(Je, ht - 1, Je.dump, Wt) : et(Je, ht, Je.dump, Wt), St && (Je.dump = "&ref_" + tt + Je.dump)) : (dt(Je, ht, Je.dump), St && (Je.dump = "&ref_" + tt + " " + Je.dump));else if (Kt === "[object String]") Je.tag !== "?" && qe(Je, Je.dump, ht, Ht, gt);else {
        if (Kt === "[object Undefined]") return !1;
        if (Je.skipInvalid) return !1;
        throw new t("unacceptable kind of an object to dump " + Kt);
      }
      if (Je.tag !== null && Je.tag !== "?") {
        let kt = encodeURI(Je.tag[0] === "!" ? Je.tag.slice(1) : Je.tag).replace(/!/g, "%21");
        Je.tag[0] === "!" ? kt = "!" + kt : kt.slice(0, 18) === "tag:yaml.org,2002:" ? kt = "!!" + kt.slice(18) : kt = "!<" + kt + ">", Je.dump = kt + " " + Je.dump;
      }
    }
    return !0;
  }
  function Ue(Je, ht) {
    const Ot = [],
      Tt = [];
    mt(Je, Ot, Tt);
    const Wt = Tt.length;
    for (let Ht = 0; Ht < Wt; Ht += 1) ht.duplicates.push(Ot[Tt[Ht]]);
    ht.usedDuplicates = new Array(Wt);
  }
  function mt(Je, ht, Ot) {
    if (Je !== null && typeof Je == "object") {
      const Tt = ht.indexOf(Je);
      if (Tt !== -1) Ot.indexOf(Tt) === -1 && Ot.push(Tt);else if (ht.push(Je), Array.isArray(Je)) for (let Wt = 0, Ht = Je.length; Wt < Ht; Wt += 1) mt(Je[Wt], ht, Ot);else {
        const Wt = Object.keys(Je);
        for (let Ht = 0, Pt = Wt.length; Ht < Pt; Ht += 1) mt(Je[Wt[Ht]], ht, Ot);
      }
    }
  }
  function at(Je, ht) {
    ht = ht || {};
    const Ot = new Q(ht);
    Ot.noRefs || Ue(Je, Ot);
    let Tt = Je;
    return Ot.replacer && (Tt = Ot.replacer.call({
      "": Tt
    }, "", Tt)), rt(Ot, 0, Tt, !0, !0) ? Ot.dump + `
` : "";
  }
  return Dmr.dump = at, Dmr;
}
function Ahb() {
  if (dIp) return Nz;
  dIp = 1;
  const e = Ihb(),
    t = xhb();
  function n(i, r) {
    return function () {
      throw new Error("Function yaml." + i + " is removed in js-yaml 4. Use yaml." + r + " instead, which is now safe by default.");
    };
  }
  return Nz.Type = bne(), Nz.Schema = CEp(), Nz.FAILSAFE_SCHEMA = xEp(), Nz.JSON_SCHEMA = PEp(), Nz.CORE_SCHEMA = LEp(), Nz.DEFAULT_SCHEMA = Ojo(), Nz.load = e.load, Nz.loadAll = e.loadAll, Nz.dump = t.dump, Nz.YAMLException = H$n(), Nz.types = {
    binary: FEp(),
    float: DEp(),
    map: IEp(),
    null: AEp(),
    pairs: UEp(),
    set: $Ep(),
    timestamp: NEp(),
    bool: REp(),
    int: MEp(),
    merge: OEp(),
    omap: BEp(),
    seq: EEp(),
    str: TEp()
  }, Nz.safeLoad = n("safeLoad", "load"), Nz.safeLoadAll = n("safeLoadAll", "loadAll"), Nz.safeDump = n("safeDump", "dump"), Nz;
}
var Nz,
  W$n,
  FHe,
  HEp,
  Fjo,
  WEp,
  Bjo,
  GEp,
  Ujo,
  jEp,
  $jo,
  VEp,
  Hjo,
  qEp,
  Wjo,
  zEp,
  Gjo,
  KEp,
  jjo,
  YEp,
  Vjo,
  XEp,
  qjo,
  ZEp,
  zjo,
  QEp,
  Kjo,
  JEp,
  Yjo,
  eIp,
  Xjo,
  tIp,
  Zjo,
  nIp,
  Qjo,
  iIp,
  Jjo,
  rIp,
  eVo,
  sIp,
  tVo,
  oIp,
  nVo,
  aIp,
  iVo,
  cIp,
  lIp,
  Dmr,
  uIp,
  dIp,
  hIp,
  pIp,
  Rhb,
  Mhb,
  Dhb,
  Phb,
  Lhb,
  Nhb,
  Ohb,
  Fhb,
  mIp,
  Bhb,
  Uhb,
  $hb,
  Hhb,
  Whb,
  Ghb = W({
    "js-yaml.mjs"() {
      I(), Nz = {}, W$n = {}, FHe = {}, Dmr = {}, hIp = Ahb(), pIp = Thb(hIp), {
        Type: Rhb,
        Schema: Mhb,
        FAILSAFE_SCHEMA: Dhb,
        JSON_SCHEMA: Phb,
        CORE_SCHEMA: Lhb,
        DEFAULT_SCHEMA: Nhb,
        load: Ohb,
        loadAll: Fhb,
        dump: mIp,
        YAMLException: Bhb,
        types: Uhb,
        safeLoad: $hb,
        safeLoadAll: Hhb,
        safeDump: Whb
      } = pIp;
    }
  }),
  gIp,
  jhb = W({
    "types.ts"() {
      "use strict";

      I(), gIp = 1;
    }
  });
function Vhb(e) {
  switch (e) {
    case "team":
      return "team";
    case "team_editable":
      return "team_editable";
    case "team_editable_user":
      return "team_editable_user";
    case "team_visible":
      return "team_visible";
    case "private":
    case void 0:
      return "user";
    default:
      return e;
  }
}
function qhb(e) {
  const t = e.prompts;
  if (Array.isArray(t)) for (const n of t) {
    if (n === null || typeof n != "object") continue;
    const i = n;
    for (const r of fIp) delete i[r];
  }
}
function zhb(e) {
  const t = {
    ...e.workflowData
  };
  delete t.name, delete t.description, delete t.templateId, delete t.scope;
  const n = Ybe.fromJson(JSON.parse(JSON.stringify(t)), {
      ignoreUnknownFields: !0
    }),
    i = e.workflowData.name?.trim() || "Untitled Automation",
    r = e.workflowData.description?.trim(),
    s = n.toJson();
  e.chainPromptsEnabled !== !0 && qhb(s);
  const o = {
    version: gIp,
    key: e.deployKey.trim(),
    name: i,
    ...(r === void 0 || r === "" ? {} : {
      description: r
    }),
    enabled: e.enabled,
    scope: Vhb(e.workflowData.scope),
    workflow: s,
    "managed-by": e.managedBy
  };
  return `---
${mIp(o, {
    lineWidth: -1,
    noRefs: !0
  }).trimEnd()}
---
`;
}
var fIp,
  Khb = W({
    "workflowDataSerializer.ts"() {
      I(), Fx(), Ghb(), jhb(), fIp = ["model", "isFilter", "is_filter", "runMode", "run_mode"];
    }
  });
function Yhb(e) {
  const t = e;
  if (typeof t?.findDetails != "function") return;
  const n = t.findDetails(Mb)[0]?.details?.detail;
  if (!(n === void 0 || n.trim().length === 0)) return n;
}
var Xhb = W({
  "edge-error-detail-from-wire.js"() {
    "use strict";

    I(), Lst();
  }
});
function Zhb(e) {
  return new dZ({
    repos: e.repos.map(t => ({
      repoUrl: t.repoUrl ?? "",
      scmRepoNodeId: t.scmRepoNodeId ?? "",
      ...(t.gitEnterpriseUuid !== void 0 ? {
        gitEnterpriseUuid: t.gitEnterpriseUuid
      } : {})
    })),
    ...(e.environmentJsonLocation !== void 0 ? {
      environmentJsonLocation: new eho({
        repoUrl: e.environmentJsonLocation.repoUrl,
        path: e.environmentJsonLocation.path
      })
    } : {})
  });
}
function Qhb(e) {
  switch (e) {
    case "dashboard":
      return pTe.DASHBOARD;
  }
}
function Jhb(e) {
  switch (e) {
    case "allow-team-named-for-personal":
      return Bqi.ALLOW_TEAM_NAMED_FOR_PERSONAL;
  }
}
var epb = W({
  "environment-repo-config-to-wire.js"() {
    "use strict";

    I(), Lst();
  }
});
import { c as tpb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function npb() {
  const e = tpb(2),
    t = qi(KS);
  let n;
  e[0] !== t.cachedServerConfig.backgroundComposerConfig?.maxMultiRepoEnvironmentRepos ? (n = () => {
    const r = t.cachedServerConfig.backgroundComposerConfig?.maxMultiRepoEnvironmentRepos;
    return r !== void 0 && r > 0 ? r : void 0;
  }, e[0] = t.cachedServerConfig.backgroundComposerConfig?.maxMultiRepoEnvironmentRepos, e[1] = n) : n = e[1];
  const i = n;
  return zx(t.onDidRefreshServerConfig, i);
}
var ipb = W({
  "use-max-multi-repo-environment-repos.react.js"() {
    "use strict";

    I(), O0(), mne(), Ec();
  }
});
import { c as rpb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function spb(e) {
  const t = rpb(7),
    n = Ou(e, ju),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => {
    const {
      serverUrl: c,
      serviceAccountId: l
    } = a;
    await (await n.dashboardClient()).deleteMcpOAuthToken(new qao({
      serverUrl: c,
      source: "portal",
      ...(l !== void 0 ? {
        serviceAccountId: l
      } : {})
    }));
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = () => {
    i.invalidateQueries({
      queryKey: [...tu.all, "availableMcpServers"]
    }), i.invalidateQueries({
      queryKey: tu.httpMcpStatusesRoot()
    });
  }, t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var opb = W({
  "use-delete-mcp-oauth-token-mutation.react.js"() {
    "use strict";

    I(), mg(), $u(), eh(), Ec(), my();
  }
});
import { c as apb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as cpb } from "./workbench.anysphere-ui-automations.js";
function lpb(e) {
  return {
    id: e.id,
    name: e.name,
    isTeamServer: e.isTeamServer,
    isUnseen: e.isUnseen,
    enabled: e.enabled,
    type: e.type,
    command: e.command,
    args: e.args,
    url: e.url,
    userHasAccessToken: e.userHasAccessToken ?? !1,
    pluginId: e.pluginId !== void 0 ? e.pluginId.toString() : void 0
  };
}
function upb(e) {
  return {
    id: e.id,
    name: e.name,
    type: e.type,
    url: e.url,
    isTeamServer: e.isTeamServer,
    pluginId: e.pluginId
  };
}
function Pmr(e) {
  const t = apb(21),
    n = cpb(),
    i = Ou(e, ju),
    r = qi(Xs),
    s = n.team.teamId,
    o = n.user.authId;
  let a;
  t[0] !== o || t[1] !== s ? (a = tu.availableMcpServers(o, s), t[0] = o, t[1] = s, t[2] = a) : a = t[2];
  let c;
  t[3] !== i ? (c = async w => {
    const {
      signal: E
    } = w;
    return (await (await i.dashboardClient()).getAvailableMcpServers(new jao({}), {
      signal: E
    })).servers.map(lpb);
  }, t[3] = i, t[4] = c) : c = t[4];
  let l;
  t[5] !== r || t[6] !== o ? (l = r.isAuthenticated() && o !== "", t[5] = r, t[6] = o, t[7] = l) : l = t[7];
  let u;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), t[8] = u) : u = t[8];
  let h;
  t[9] !== a || t[10] !== c || t[11] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 3e4,
    refetchOnWindowFocus: !0,
    retry: u
  }, t[9] = a, t[10] = c, t[11] = l, t[12] = h) : h = t[12];
  const p = yb(h);
  let g;
  t[13] !== p.data ? (g = p.data ?? [], t[13] = p.data, t[14] = g) : g = t[14];
  const f = g;
  let v;
  t[15] !== p.data ? (v = p.data === void 0 ? void 0 : p.data.map(upb), t[15] = p.data, t[16] = v) : v = t[16];
  const b = v;
  let y;
  return t[17] !== b || t[18] !== p.isLoading || t[19] !== f ? (y = {
    data: b,
    isLoading: p.isLoading,
    servers: f
  }, t[17] = b, t[18] = p.isLoading, t[19] = f, t[20] = y) : y = t[20], y;
}
var rVo = W({
  "use-available-mcp-servers-query.react.js"() {
    "use strict";

    I(), mg(), $u(), eh(), Bv(), wo(), Ec(), my();
  }
});
import { c as dpb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as hpb } from "./workbench.anysphere-ui-automations.js";
function ppb(e, t) {
  if (t.size === 0) return {
    servers: [],
    serverIds: []
  };
  const n = e.filter(i => t.has(i.id) && i.type === "HTTP" && typeof i.url == "string" && i.url.trim().length > 0).sort((i, r) => i.id - r.id);
  return {
    servers: n,
    serverIds: n.map(i => i.id)
  };
}
function vIp(e, t, n, i, r, s) {
  const o = dpb(28),
    a = hpb(),
    c = Ou(e, ju),
    l = qi(Xs),
    u = a.user.authId;
  let h;
  o[0] !== n || o[1] !== t ? (h = ppb(t, n), o[0] = n, o[1] = t, o[2] = h) : h = o[2];
  const p = h;
  let g;
  o[3] !== l || o[4] !== u || o[5] !== p.serverIds ? (g = l.isAuthenticated() && u !== "" && p.serverIds.length > 0, o[3] = l, o[4] = u, o[5] = p.serverIds, o[6] = g) : g = o[6];
  const f = g;
  let v;
  o[7] !== u || o[8] !== p.serverIds || o[9] !== s || o[10] !== i || o[11] !== r ? (v = tu.httpMcpStatuses(u, r, p.serverIds, i, s), o[7] = u, o[8] = p.serverIds, o[9] = s, o[10] = i, o[11] = r, o[12] = v) : v = o[12];
  let b;
  o[13] !== c || o[14] !== p.serverIds || o[15] !== i || o[16] !== r ? (b = async x => {
    const {
        signal: A
      } = x,
      M = await c.dashboardClient(),
      D = new xVi({
        serverIds: p.serverIds.slice(),
        oauthRedirectUri: cgs,
        forceReauth: !1,
        ...(i !== void 0 ? {
          serviceAccountId: i
        } : {}),
        ...(i === void 0 && r !== void 0 ? {
          teamId: r
        } : {})
      });
    return (await M.checkHttpMcpStatus(D, {
      signal: A
    })).statuses;
  }, o[13] = c, o[14] = p.serverIds, o[15] = i, o[16] = r, o[17] = b) : b = o[17];
  let y;
  o[18] !== f || o[19] !== v || o[20] !== b ? (y = {
    queryKey: v,
    queryFn: b,
    enabled: f,
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: !0,
    retry: 0
  }, o[18] = f, o[19] = v, o[20] = b, o[21] = y) : y = o[21];
  const w = yb(y);
  let E;
  if (o[22] !== f || o[23] !== p.servers || o[24] !== w.data || o[25] !== w.error || o[26] !== w.isError) {
    e: {
      const x = {};
      if (p.servers.length === 0) {
        E = x;
        break e;
      }
      if (w.isError) {
        const A = w.error instanceof Error ? w.error.message : "Unable to check MCP status.";
        for (const M of p.servers) x[M.id] = {
          phase: "error",
          authUrl: void 0,
          hasAccessToken: M.userHasAccessToken,
          error: A
        };
        E = x;
        break e;
      }
      if (w.data === void 0) {
        const A = f ? "checking" : "idle";
        for (const M of p.servers) x[M.id] = {
          phase: A,
          authUrl: void 0,
          hasAccessToken: M.userHasAccessToken,
          error: void 0
        };
        E = x;
        break e;
      }
      for (const A of w.data) {
        const M = A.isAvailable ? "online" : A.requiresAuth ? "needs_auth" : "error";
        x[A.id] = {
          phase: M,
          authUrl: A.authUrl,
          hasAccessToken: A.hasValidToken,
          error: M === "error" ? A.error ?? "Unable to reach MCP server." : void 0
        };
      }
      E = x;
    }
    o[22] = f, o[23] = p.servers, o[24] = w.data, o[25] = w.error, o[26] = w.isError, o[27] = E;
  } else E = o[27];
  return E;
}
var _Ip = W({
  "use-http-mcp-statuses-query.react.js"() {
    "use strict";

    I(), Sc(), mg(), $u(), eh(), wo(), Ec(), my();
  }
});
import { c as mpb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { resolveMcpServerStatusTarget as gpb } from "./workbench.anysphere-ui-automations.js";
function bIp(e, t) {
  const n = mpb(22),
    {
      serverName: i,
      serverId: r,
      mcpAuthMode: s,
      teamId: o,
      serviceAccountId: a,
      isTeamScoped: c
    } = t,
    l = s === void 0 ? "current_user" : s,
    {
      servers: u
    } = Pmr(e),
    p = l !== "creator_user" && (l !== "service_account" || a !== void 0 || o !== void 0),
    g = l === "service_account";
  let f;
  n[0] !== u || n[1] !== c || n[2] !== r || n[3] !== i ? (f = gpb({
    availableServers: u,
    serverName: i,
    serverId: r,
    isTeamScoped: c
  }), n[0] = u, n[1] = c, n[2] = r, n[3] = i, n[4] = f) : f = n[4];
  const v = f;
  let b;
  n[5] !== v || n[6] !== p ? (b = v !== void 0 && p ? [v] : [], n[5] = v, n[6] = p, n[7] = b) : b = n[7];
  const y = b;
  let w;
  n[8] !== v || n[9] !== p ? (w = v !== void 0 && p ? new Set([v.id]) : new Set(), n[8] = v, n[9] = p, n[10] = w) : w = n[10];
  const x = vIp(e, y, w, g ? a : void 0, g ? o : void 0, l),
    A = v !== void 0 ? x[v.id] : void 0,
    M = p ? A?.phase ?? "idle" : "idle",
    D = v?.type === "HTTP" && !!v.url;
  let L;
  n[11] !== v ? (L = v !== void 0 ? {
    id: v.id,
    name: v.name,
    type: v.type,
    url: v.url,
    isTeamServer: v.isTeamServer,
    pluginId: v.pluginId
  } : void 0, n[11] = v, n[12] = L) : L = n[12];
  const O = L,
    F = M === "checking",
    H = M === "error",
    B = p && M === "needs_auth" && !(A?.hasAccessToken ?? !1) && !!A?.authUrl,
    G = p && (M === "online" || M === "needs_auth" && (A?.hasAccessToken ?? !1));
  let j;
  return n[13] !== O || n[14] !== A || n[15] !== D || n[16] !== v || n[17] !== F || n[18] !== H || n[19] !== B || n[20] !== G ? (j = {
    matchedServer: O,
    matchedAvailableServer: v,
    httpStatus: A,
    isHttpServer: D,
    isChecking: F,
    isError: H,
    needsAuth: B,
    isOnline: G
  }, n[13] = O, n[14] = A, n[15] = D, n[16] = v, n[17] = F, n[18] = H, n[19] = B, n[20] = G, n[21] = j) : j = n[21], j;
}
var yIp = W({
  "use-mcp-server-status.react.js"() {
    "use strict";

    I(), rVo(), _Ip();
  }
});
import { c as fpb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { McpActionForm as vpb } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsRuntime as _pb } from "./workbench.anysphere-ui-automations.js";
import { useCallback as sVo, useEffect as bpb, useRef as ypb, useState as SIp } from "./react-runtime/react/esm-index-production.js";
import { jsx as kIp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Spb(e) {
  const t = fpb(8);
  let n, i;
  if (t[0] !== e ? ({
    state: i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]), i.action.kind !== "mcp") return null;
  const r = i.action.server;
  if (r === void 0 || r.name === "") return null;
  let s;
  return t[3] !== n || t[4] !== r.id || t[5] !== r.name || t[6] !== i ? (s = kIp(kpb, {
    ...n,
    serverName: r.name,
    serverId: r.id,
    state: i
  }), t[3] = n, t[4] = r.id, t[5] = r.name, t[6] = i, t[7] = s) : s = t[7], s;
}
function kpb({
  workspace: e,
  serverName: t,
  serverId: n,
  ...i
}) {
  const {
      workflowOwnerId: r,
      isTeamScoped: s,
      teamId: o,
      serviceAccountId: a,
      mcpAuthMode: c = "current_user",
      onBeforeMcpAuthenticate: l
    } = i,
    u = _pb(),
    h = Ou(e, ju),
    p = Ou(e, zs),
    g = dE(),
    f = bIp(e, {
      serverName: t,
      serverId: n,
      isTeamScoped: s,
      teamId: o,
      serviceAccountId: a,
      mcpAuthMode: c
    }),
    v = f.matchedAvailableServer,
    b = u.user.numericId ?? null,
    y = s === !0 ? !0 : r === null || b !== null && r === b,
    w = c === "service_account",
    E = spb(e),
    [x, A] = SIp(!1),
    [M, D] = SIp(!1),
    L = ypb(null);
  bpb(() => () => {
    L.current !== null && (L.current(), L.current = null);
  }, []);
  const O = sVo(() => {
      g.invalidateQueries({
        queryKey: [...tu.all, "availableMcpServers"]
      }), g.invalidateQueries({
        queryKey: tu.httpMcpStatusesRoot()
      });
    }, [g]),
    F = sVo(G => {
      L.current !== null && (L.current(), L.current = null);
      let j = !0;
      const q = setTimeout(() => {
          j && (j = !1, Z(), O());
        }, wIp),
        z = setInterval(() => {
          j && O();
        }, CIp),
        Y = () => {
          j && G.visibilityState === "visible" && (j = !1, Z(), O());
        },
        Z = () => {
          G.removeEventListener("visibilitychange", Y), clearTimeout(q), clearInterval(z);
        };
      G.addEventListener("visibilitychange", Y), L.current = Z;
    }, [O]),
    H = async G => {
      if (G.stopPropagation(), v?.url !== void 0) {
        A(!0);
        try {
          await E.mutateAsync({
            serverUrl: v.url,
            ...(w && a !== void 0 ? {
              serviceAccountId: a
            } : {})
          });
        } catch {
          u.toast.error("Failed to disconnect MCP server");
        } finally {
          A(!1);
        }
      }
    },
    B = sVo(async G => {
      G.stopPropagation();
      const j = G.currentTarget.ownerDocument;
      if (!(v === void 0 || M) && !(l !== void 0 && !(await l()))) {
        D(!0);
        try {
          const Y = (await (await h.dashboardClient()).checkHttpMcpStatus(new xVi({
            serverIds: [v.id],
            oauthRedirectUri: cgs,
            forceReauth: !0,
            postAuthReturnUrl: Nll,
            ...(w && a !== void 0 ? {
              serviceAccountId: a
            } : {}),
            ...(w && a === void 0 && o !== void 0 ? {
              teamId: o
            } : {})
          }))).statuses[0]?.authUrl;
          if (Y === void 0 || Y === "") {
            u.toast.error("Could not obtain authentication URL.");
            return;
          }
          let Z;
          try {
            Z = new URL(Y);
          } catch {
            u.toast.error("Could not obtain authentication URL.");
            return;
          }
          if (Z.protocol !== "https:") {
            u.toast.error("Could not obtain authentication URL.");
            return;
          }
          await p.open(Ae.parse(Y), {
            openExternal: !0
          }), F(j);
        } catch {
          u.toast.error("Failed to initiate re-authentication.");
        } finally {
          D(!1);
        }
      }
    }, [v, M, l, w, a, o, h, p, u.toast, F]);
  return kIp(vpb, {
    ...i,
    isAuthenticating: M,
    isLoggingOut: x,
    isOwner: y,
    onAuthenticate: B,
    onLogout: H,
    status: f
  });
}
var wIp,
  CIp,
  wpb = W({
    "glass-mcp-action-form.react.js"() {
      "use strict";

      I(), Sc(), mg(), $u(), Qt(), eh(), Ec(), my(), opb(), yIp(), lo(), wIp = 6e4, CIp = 2e3;
    }
  });
import { c as Cpb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { McpStatusBadge as Tpb } from "./workbench.anysphere-ui-automations.js";
import { jsx as Epb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ipb(e) {
  const t = Cpb(9),
    {
      workspace: n,
      serverName: i,
      serverId: r,
      isTeamScoped: s,
      teamId: o,
      serviceAccountId: a,
      mcpAuthMode: c
    } = e;
  let l;
  t[0] !== s || t[1] !== c || t[2] !== r || t[3] !== i || t[4] !== a || t[5] !== o ? (l = {
    serverName: i,
    serverId: r,
    isTeamScoped: s,
    teamId: o,
    serviceAccountId: a,
    mcpAuthMode: c
  }, t[0] = s, t[1] = c, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = l) : l = t[6];
  const u = bIp(n, l);
  let h;
  return t[7] !== u ? (h = Epb(Tpb, {
    status: u
  }), t[7] = u, t[8] = h) : h = t[8], h;
}
var xpb = W({
  "glass-mcp-status-badge.react.js"() {
    "use strict";

    I(), yIp();
  }
});
async function TIp(e, t) {
  return (await e.openDialog({
    title: "Delete automation",
    message: `Are you sure you want to delete \u201C${t}\u201D? This cannot be undone.`,
    primaryButton: {
      id: oVo,
      label: "Delete"
    },
    cancelButton: {
      id: EIp,
      label: "Cancel"
    }
  })) === oVo;
}
var oVo,
  EIp,
  IIp = W({
    "glass-automation-delete-confirmation.js"() {
      "use strict";

      I(), oVo = "delete-automation", EIp = "cancel-delete-automation";
    }
  });
function Apb(e) {
  return AIp.has(e);
}
function Rpb(e) {
  if (!e.startsWith(aVo)) return;
  const t = `${cVo}${e.slice(aVo.length)}`;
  return Apb(t) ? t : void 0;
}
function Mpb(e, t, n) {
  const i = Rpb(t);
  i !== void 0 && e.trackEvent(i, n ?? {});
}
var aVo,
  cVo,
  xIp,
  AIp,
  Dpb = W({
    "glass-automations-telemetry.js"() {
      "use strict";

      I(), aVo = "web.automations.", cVo = "glass.automations.", xIp = ["creation_form.viewed", "creation_form.triggers_completed", "creation_form.prompt_entered", "creation_form.validation_failed", "creation_form.automation_saved", "creation_form.save_failed", "automation_updated", "automation_deleted", "detail_page_viewed"], AIp = new Set(xIp.map(e => `${cVo}${e}`));
    }
  });
function Lmr(e) {
  return {
    onMutate: async t => {
      await Promise.all([e.cancelQueries({
        queryKey: tu.lists()
      }), e.cancelQueries({
        queryKey: tu.detail(t.automationId)
      })]);
      const n = e.getQueriesData({
          queryKey: tu.lists()
        }),
        i = e.getQueryData(tu.detail(t.automationId));
      return {
        previousWorkflowEntries: n,
        previousDetail: i
      };
    },
    onError: (t, n, i) => {
      if (i?.previousWorkflowEntries !== void 0) for (const [r, s] of i.previousWorkflowEntries) e.setQueryData(r, s);
      i?.previousDetail !== void 0 && e.setQueryData(tu.detail(n.automationId), i.previousDetail);
    },
    onSuccess: (t, n) => {
      e.setQueriesData({
        queryKey: tu.lists()
      }, i => i?.map(r => r.workflow?.automationId === n.automationId ? t : r)), e.invalidateQueries({
        queryKey: tu.lists()
      }), e.setQueryData(tu.detail(n.automationId), {
        kind: "full",
        workflow: t
      }), e.invalidateQueries({
        queryKey: tu.detail(n.automationId)
      });
    }
  };
}
var Nmr = W({
  "automation-cache-callbacks.js"() {
    "use strict";

    I(), my();
  }
});
import { c as Ppb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Lpb(e) {
  const t = Ppb(7),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => {
    const l = await (await n()).reassignAutomationOwner(new Z1o({
      automationId: a.automationId,
      newOwnerUserId: a.newOwnerUserId
    }));
    if (l.workflow === void 0) throw new Error("Failed to change automation owner");
    return l.workflow;
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = Lmr(i), t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    ...s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var Npb = W({
  "use-reassign-automation-owner-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), Nmr(), CB();
  }
});