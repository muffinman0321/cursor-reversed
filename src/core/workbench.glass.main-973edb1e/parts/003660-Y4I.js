function Y4I() {
  if (N8b) return Biu;
  N8b = 1;
  const t = kZi(),
    e = wZi(),
    n = Fiu(),
    i = Object.prototype.toString,
    r = Object.prototype.hasOwnProperty,
    s = 65279,
    o = 9,
    a = 10,
    l = 13,
    c = 32,
    u = 33,
    d = 34,
    h = 35,
    p = 37,
    f = 38,
    g = 39,
    _ = 42,
    b = 44,
    y = 45,
    S = 58,
    k = 61,
    w = 62,
    T = 63,
    I = 64,
    A = 91,
    P = 93,
    M = 96,
    N = 123,
    O = 124,
    U = 125,
    j = {};
  j[0] = "\\0", j[7] = "\\a", j[8] = "\\b", j[9] = "\\t", j[10] = "\\n", j[11] = "\\v", j[12] = "\\f", j[13] = "\\r", j[27] = "\\e", j[34] = '\\"', j[92] = "\\\\", j[133] = "\\N", j[160] = "\\_", j[8232] = "\\L", j[8233] = "\\P";
  const $ = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"],
    H = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function W(Pe, Oe) {
    if (Oe === null) return {};
    const Je = {},
      it = Object.keys(Oe);
    for (let rt = 0, Ke = it.length; rt < Ke; rt += 1) {
      let nt = it[rt],
        ze = String(Oe[nt]);
      nt.slice(0, 2) === "!!" && (nt = "tag:yaml.org,2002:" + nt.slice(2));
      const ct = Pe.compiledTypeMap.fallback[nt];
      ct && r.call(ct.styleAliases, ze) && (ze = ct.styleAliases[ze]), Je[nt] = ze;
    }
    return Je;
  }
  function z(Pe) {
    let Oe, Je;
    const it = Pe.toString(16).toUpperCase();
    if (Pe <= 255) Oe = "x", Je = 2;else if (Pe <= 65535) Oe = "u", Je = 4;else if (Pe <= 4294967295) Oe = "U", Je = 8;else throw new e("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + Oe + t.repeat("0", Je - it.length) + it;
  }
  const K = 1,
    G = 2;
  function Y(Pe) {
    this.schema = Pe.schema || n, this.indent = Math.max(1, Pe.indent || 2), this.noArrayIndent = Pe.noArrayIndent || !1, this.skipInvalid = Pe.skipInvalid || !1, this.flowLevel = t.isNothing(Pe.flowLevel) ? -1 : Pe.flowLevel, this.styleMap = W(this.schema, Pe.styles || null), this.sortKeys = Pe.sortKeys || !1, this.lineWidth = Pe.lineWidth || 80, this.noRefs = Pe.noRefs || !1, this.noCompatMode = Pe.noCompatMode || !1, this.condenseFlow = Pe.condenseFlow || !1, this.quotingType = Pe.quotingType === '"' ? G : K, this.forceQuotes = Pe.forceQuotes || !1, this.replacer = typeof Pe.replacer == "function" ? Pe.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function Q(Pe, Oe) {
    const Je = t.repeat(" ", Oe);
    let it = 0,
      rt = "";
    const Ke = Pe.length;
    for (; it < Ke;) {
      let nt;
      const ze = Pe.indexOf(`
`, it);
      ze === -1 ? (nt = Pe.slice(it), it = Ke) : (nt = Pe.slice(it, ze + 1), it = ze + 1), nt.length && nt !== `
` && (rt += Je), rt += nt;
    }
    return rt;
  }
  function X(Pe, Oe) {
    return `
` + t.repeat(" ", Pe.indent * Oe);
  }
  function ee(Pe, Oe) {
    for (let Je = 0, it = Pe.implicitTypes.length; Je < it; Je += 1) if (Pe.implicitTypes[Je].resolve(Oe)) return !0;
    return !1;
  }
  function te(Pe) {
    return Pe === c || Pe === o;
  }
  function ie(Pe) {
    return Pe >= 32 && Pe <= 126 || Pe >= 161 && Pe <= 55295 && Pe !== 8232 && Pe !== 8233 || Pe >= 57344 && Pe <= 65533 && Pe !== s || Pe >= 65536 && Pe <= 1114111;
  }
  function re(Pe) {
    return ie(Pe) && Pe !== s && Pe !== l && Pe !== a;
  }
  function se(Pe, Oe, Je) {
    const it = re(Pe),
      rt = it && !te(Pe);
    return (Je ? it : it && Pe !== b && Pe !== A && Pe !== P && Pe !== N && Pe !== U) && Pe !== h && !(Oe === S && !rt) || re(Oe) && !te(Oe) && Pe === h || Oe === S && rt;
  }
  function oe(Pe) {
    return ie(Pe) && Pe !== s && !te(Pe) && Pe !== y && Pe !== T && Pe !== S && Pe !== b && Pe !== A && Pe !== P && Pe !== N && Pe !== U && Pe !== h && Pe !== f && Pe !== _ && Pe !== u && Pe !== O && Pe !== k && Pe !== w && Pe !== g && Pe !== d && Pe !== p && Pe !== I && Pe !== M;
  }
  function le(Pe) {
    return !te(Pe) && Pe !== S;
  }
  function ce(Pe, Oe) {
    const Je = Pe.charCodeAt(Oe);
    let it;
    return Je >= 55296 && Je <= 56319 && Oe + 1 < Pe.length && (it = Pe.charCodeAt(Oe + 1), it >= 56320 && it <= 57343) ? (Je - 55296) * 1024 + it - 56320 + 65536 : Je;
  }
  function ae(Pe) {
    return /^\n* /.test(Pe);
  }
  const de = 1,
    ue = 2,
    pe = 3,
    me = 4,
    fe = 5;
  function be(Pe, Oe, Je, it, rt, Ke, nt, ze) {
    let ct,
      ht = 0,
      xe = null,
      lt = !1,
      He = !1;
    const Ne = it !== -1;
    let tt = -1,
      ot = oe(ce(Pe, 0)) && le(ce(Pe, Pe.length - 1));
    if (Oe || nt) for (ct = 0; ct < Pe.length; ht >= 65536 ? ct += 2 : ct++) {
      if (ht = ce(Pe, ct), !ie(ht)) return fe;
      ot = ot && se(ht, xe, ze), xe = ht;
    } else {
      for (ct = 0; ct < Pe.length; ht >= 65536 ? ct += 2 : ct++) {
        if (ht = ce(Pe, ct), ht === a) lt = !0, Ne && (He = He || ct - tt - 1 > it && Pe[tt + 1] !== " ", tt = ct);else if (!ie(ht)) return fe;
        ot = ot && se(ht, xe, ze), xe = ht;
      }
      He = He || Ne && ct - tt - 1 > it && Pe[tt + 1] !== " ";
    }
    return !lt && !He ? ot && !nt && !rt(Pe) ? de : Ke === G ? fe : ue : Je > 9 && ae(Pe) ? fe : nt ? Ke === G ? fe : ue : He ? me : pe;
  }
  function ge(Pe, Oe, Je, it, rt) {
    Pe.dump = (function () {
      if (Oe.length === 0) return Pe.quotingType === G ? '""' : "''";
      if (!Pe.noCompatMode && ($.indexOf(Oe) !== -1 || H.test(Oe))) return Pe.quotingType === G ? '"' + Oe + '"' : "'" + Oe + "'";
      const Ke = Pe.indent * Math.max(1, Je),
        nt = Pe.lineWidth === -1 ? -1 : Math.max(Math.min(Pe.lineWidth, 40), Pe.lineWidth - Ke),
        ze = it || Pe.flowLevel > -1 && Je >= Pe.flowLevel;
      function ct(ht) {
        return ee(Pe, ht);
      }
      switch (be(Oe, ze, Pe.indent, nt, ct, Pe.quotingType, Pe.forceQuotes && !it, rt)) {
        case de:
          return Oe;
        case ue:
          return "'" + Oe.replace(/'/g, "''") + "'";
        case pe:
          return "|" + _e(Oe, Pe.indent) + Ee(Q(Oe, Ke));
        case me:
          return ">" + _e(Oe, Pe.indent) + Ee(Q(ye(Oe, nt), Ke));
        case fe:
          return '"' + Ce(Oe) + '"';
        default:
          throw new e("impossible error: invalid scalar style");
      }
    })();
  }
  function _e(Pe, Oe) {
    const Je = ae(Pe) ? String(Oe) : "",
      it = Pe[Pe.length - 1] === `
`,
      Ke = it && (Pe[Pe.length - 2] === `
` || Pe === `
`) ? "+" : it ? "" : "-";
    return Je + Ke + `
`;
  }
  function Ee(Pe) {
    return Pe[Pe.length - 1] === `
` ? Pe.slice(0, -1) : Pe;
  }
  function ye(Pe, Oe) {
    const Je = /(\n+)([^\n]*)/g;
    let it = (function () {
        let ze = Pe.indexOf(`
`);
        return ze = ze !== -1 ? ze : Pe.length, Je.lastIndex = ze, Te(Pe.slice(0, ze), Oe);
      })(),
      rt = Pe[0] === `
` || Pe[0] === " ",
      Ke,
      nt;
    for (; nt = Je.exec(Pe);) {
      const ze = nt[1],
        ct = nt[2];
      Ke = ct[0] === " ", it += ze + (!rt && !Ke && ct !== "" ? `
` : "") + Te(ct, Oe), rt = Ke;
    }
    return it;
  }
  function Te(Pe, Oe) {
    if (Pe === "" || Pe[0] === " ") return Pe;
    const Je = / [^ ]/g;
    let it,
      rt = 0,
      Ke,
      nt = 0,
      ze = 0,
      ct = "";
    for (; it = Je.exec(Pe);) ze = it.index, ze - rt > Oe && (Ke = nt > rt ? nt : ze, ct += `
` + Pe.slice(rt, Ke), rt = Ke + 1), nt = ze;
    return ct += `
`, Pe.length - rt > Oe && nt > rt ? ct += Pe.slice(rt, nt) + `
` + Pe.slice(nt + 1) : ct += Pe.slice(rt), ct.slice(1);
  }
  function Ce(Pe) {
    let Oe = "",
      Je = 0;
    for (let it = 0; it < Pe.length; Je >= 65536 ? it += 2 : it++) {
      Je = ce(Pe, it);
      const rt = j[Je];
      !rt && ie(Je) ? (Oe += Pe[it], Je >= 65536 && (Oe += Pe[it + 1])) : Oe += rt || z(Je);
    }
    return Oe;
  }
  function De(Pe, Oe, Je) {
    let it = "";
    const rt = Pe.tag;
    for (let Ke = 0, nt = Je.length; Ke < nt; Ke += 1) {
      let ze = Je[Ke];
      Pe.replacer && (ze = Pe.replacer.call(Je, String(Ke), ze)), ($e(Pe, Oe, ze, !1, !1) || typeof ze > "u" && $e(Pe, Oe, null, !1, !1)) && (it !== "" && (it += "," + (Pe.condenseFlow ? "" : " ")), it += Pe.dump);
    }
    Pe.tag = rt, Pe.dump = "[" + it + "]";
  }
  function Re(Pe, Oe, Je, it) {
    let rt = "";
    const Ke = Pe.tag;
    for (let nt = 0, ze = Je.length; nt < ze; nt += 1) {
      let ct = Je[nt];
      Pe.replacer && (ct = Pe.replacer.call(Je, String(nt), ct)), ($e(Pe, Oe + 1, ct, !0, !0, !1, !0) || typeof ct > "u" && $e(Pe, Oe + 1, null, !0, !0, !1, !0)) && ((!it || rt !== "") && (rt += X(Pe, Oe)), Pe.dump && a === Pe.dump.charCodeAt(0) ? rt += "-" : rt += "- ", rt += Pe.dump);
    }
    Pe.tag = Ke, Pe.dump = rt || "[]";
  }
  function Me(Pe, Oe, Je) {
    let it = "";
    const rt = Pe.tag,
      Ke = Object.keys(Je);
    for (let nt = 0, ze = Ke.length; nt < ze; nt += 1) {
      let ct = "";
      it !== "" && (ct += ", "), Pe.condenseFlow && (ct += '"');
      const ht = Ke[nt];
      let xe = Je[ht];
      Pe.replacer && (xe = Pe.replacer.call(Je, ht, xe)), $e(Pe, Oe, ht, !1, !1) && (Pe.dump.length > 1024 && (ct += "? "), ct += Pe.dump + (Pe.condenseFlow ? '"' : "") + ":" + (Pe.condenseFlow ? "" : " "), $e(Pe, Oe, xe, !1, !1) && (ct += Pe.dump, it += ct));
    }
    Pe.tag = rt, Pe.dump = "{" + it + "}";
  }
  function Fe(Pe, Oe, Je, it) {
    let rt = "";
    const Ke = Pe.tag,
      nt = Object.keys(Je);
    if (Pe.sortKeys === !0) nt.sort();else if (typeof Pe.sortKeys == "function") nt.sort(Pe.sortKeys);else if (Pe.sortKeys) throw new e("sortKeys must be a boolean or a function");
    for (let ze = 0, ct = nt.length; ze < ct; ze += 1) {
      let ht = "";
      (!it || rt !== "") && (ht += X(Pe, Oe));
      const xe = nt[ze];
      let lt = Je[xe];
      if (Pe.replacer && (lt = Pe.replacer.call(Je, xe, lt)), !$e(Pe, Oe + 1, xe, !0, !0, !0)) continue;
      const He = Pe.tag !== null && Pe.tag !== "?" || Pe.dump && Pe.dump.length > 1024;
      He && (Pe.dump && a === Pe.dump.charCodeAt(0) ? ht += "?" : ht += "? "), ht += Pe.dump, He && (ht += X(Pe, Oe)), $e(Pe, Oe + 1, lt, !0, He) && (Pe.dump && a === Pe.dump.charCodeAt(0) ? ht += ":" : ht += ": ", ht += Pe.dump, rt += ht);
    }
    Pe.tag = Ke, Pe.dump = rt || "{}";
  }
  function we(Pe, Oe, Je) {
    const it = Je ? Pe.explicitTypes : Pe.implicitTypes;
    for (let rt = 0, Ke = it.length; rt < Ke; rt += 1) {
      const nt = it[rt];
      if ((nt.instanceOf || nt.predicate) && (!nt.instanceOf || typeof Oe == "object" && Oe instanceof nt.instanceOf) && (!nt.predicate || nt.predicate(Oe))) {
        if (Je ? nt.multi && nt.representName ? Pe.tag = nt.representName(Oe) : Pe.tag = nt.tag : Pe.tag = "?", nt.represent) {
          const ze = Pe.styleMap[nt.tag] || nt.defaultStyle;
          let ct;
          if (i.call(nt.represent) === "[object Function]") ct = nt.represent(Oe, ze);else if (r.call(nt.represent, ze)) ct = nt.represent[ze](Oe, ze);else throw new e("!<" + nt.tag + '> tag resolver accepts not "' + ze + '" style');
          Pe.dump = ct;
        }
        return !0;
      }
    }
    return !1;
  }
  function $e(Pe, Oe, Je, it, rt, Ke, nt) {
    Pe.tag = null, Pe.dump = Je, we(Pe, Je, !1) || we(Pe, Je, !0);
    const ze = i.call(Pe.dump),
      ct = it;
    it && (it = Pe.flowLevel < 0 || Pe.flowLevel > Oe);
    const ht = ze === "[object Object]" || ze === "[object Array]";
    let xe, lt;
    if (ht && (xe = Pe.duplicates.indexOf(Je), lt = xe !== -1), (Pe.tag !== null && Pe.tag !== "?" || lt || Pe.indent !== 2 && Oe > 0) && (rt = !1), lt && Pe.usedDuplicates[xe]) Pe.dump = "*ref_" + xe;else {
      if (ht && lt && !Pe.usedDuplicates[xe] && (Pe.usedDuplicates[xe] = !0), ze === "[object Object]") it && Object.keys(Pe.dump).length !== 0 ? (Fe(Pe, Oe, Pe.dump, rt), lt && (Pe.dump = "&ref_" + xe + Pe.dump)) : (Me(Pe, Oe, Pe.dump), lt && (Pe.dump = "&ref_" + xe + " " + Pe.dump));else if (ze === "[object Array]") it && Pe.dump.length !== 0 ? (Pe.noArrayIndent && !nt && Oe > 0 ? Re(Pe, Oe - 1, Pe.dump, rt) : Re(Pe, Oe, Pe.dump, rt), lt && (Pe.dump = "&ref_" + xe + Pe.dump)) : (De(Pe, Oe, Pe.dump), lt && (Pe.dump = "&ref_" + xe + " " + Pe.dump));else if (ze === "[object String]") Pe.tag !== "?" && ge(Pe, Pe.dump, Oe, Ke, ct);else {
        if (ze === "[object Undefined]") return !1;
        if (Pe.skipInvalid) return !1;
        throw new e("unacceptable kind of an object to dump " + ze);
      }
      if (Pe.tag !== null && Pe.tag !== "?") {
        let He = encodeURI(Pe.tag[0] === "!" ? Pe.tag.slice(1) : Pe.tag).replace(/!/g, "%21");
        Pe.tag[0] === "!" ? He = "!" + He : He.slice(0, 18) === "tag:yaml.org,2002:" ? He = "!!" + He.slice(18) : He = "!<" + He + ">", Pe.dump = He + " " + Pe.dump;
      }
    }
    return !0;
  }
  function Le(Pe, Oe) {
    const Je = [],
      it = [];
    qe(Pe, Je, it);
    const rt = it.length;
    for (let Ke = 0; Ke < rt; Ke += 1) Oe.duplicates.push(Je[it[Ke]]);
    Oe.usedDuplicates = new Array(rt);
  }
  function qe(Pe, Oe, Je) {
    if (Pe !== null && typeof Pe == "object") {
      const it = Oe.indexOf(Pe);
      if (it !== -1) Je.indexOf(it) === -1 && Je.push(it);else if (Oe.push(Pe), Array.isArray(Pe)) for (let rt = 0, Ke = Pe.length; rt < Ke; rt += 1) qe(Pe[rt], Oe, Je);else {
        const rt = Object.keys(Pe);
        for (let Ke = 0, nt = rt.length; Ke < nt; Ke += 1) qe(Pe[rt[Ke]], Oe, Je);
      }
    }
  }
  function Ue(Pe, Oe) {
    Oe = Oe || {};
    const Je = new Y(Oe);
    Je.noRefs || Le(Pe, Je);
    let it = Pe;
    return Je.replacer && (it = Je.replacer.call({
      "": it
    }, "", it)), $e(Je, 0, it, !0, !0) ? Je.dump + `
` : "";
  }
  return Biu.dump = Ue, Biu;
}
var L8b;
function X4I() {
  if (L8b) return fue;
  L8b = 1;
  const t = K4I(),
    e = Y4I();
  function n(i, r) {
    return function () {
      throw new Error("Function yaml." + i + " is removed in js-yaml 4. Use yaml." + r + " instead, which is now safe by default.");
    };
  }
  return fue.Type = Pfe(), fue.Schema = J7b(), fue.FAILSAFE_SCHEMA = a8b(), fue.JSON_SCHEMA = v8b(), fue.CORE_SCHEMA = b8b(), fue.DEFAULT_SCHEMA = Fiu(), fue.load = t.load, fue.loadAll = t.loadAll, fue.dump = e.dump, fue.YAMLException = wZi(), fue.types = {
    binary: T8b(),
    float: f8b(),
    map: s8b(),
    null: c8b(),
    pairs: A8b(),
    set: P8b(),
    timestamp: S8b(),
    bool: d8b(),
    int: p8b(),
    merge: w8b(),
    omap: I8b(),
    seq: i8b(),
    str: t8b()
  }, fue.safeLoad = n("safeLoad", "load"), fue.safeLoadAll = n("safeLoadAll", "loadAll"), fue.safeDump = n("safeDump", "dump"), fue;
}
var Q4I = X4I(),
  Z4I = z4I(Q4I),
  {
    Type: zKR,
    Schema: VKR,
    FAILSAFE_SCHEMA: KKR,
    JSON_SCHEMA: YKR,
    CORE_SCHEMA: XKR,
    DEFAULT_SCHEMA: QKR,
    load: ZKR,
    loadAll: JKR,
    dump: J4I,
    YAMLException: eYR,
    types: tYR,
    safeLoad: nYR,
    safeLoadAll: iYR,
    safeDump: rYR
  } = Z4I;
E();
var e9I = 1;
function t9I(t) {
  switch (t) {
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
      return t;
  }
}
var n9I = ["model", "isFilter", "is_filter", "runMode", "run_mode"];
function i9I(t) {
  const e = t.prompts;
  if (Array.isArray(e)) for (const n of e) {
    if (n === null || typeof n != "object") continue;
    const i = n;
    for (const r of n9I) delete i[r];
  }
}
function r9I(t) {
  const e = {
    ...t.workflowData
  };
  delete e.name, delete e.description, delete e.templateId, delete e.scope;
  const n = UPe.fromJson(JSON.parse(JSON.stringify(e)), {
      ignoreUnknownFields: !0
    }),
    i = t.workflowData.name?.trim() || "Untitled Automation",
    r = t.workflowData.description?.trim(),
    s = n.toJson();
  t.chainPromptsEnabled !== !0 && i9I(s);
  const o = {
    version: e9I,
    key: t.deployKey.trim(),
    name: i,
    ...(r === void 0 || r === "" ? {} : {
      description: r
    }),
    enabled: t.enabled,
    scope: t9I(t.workflowData.scope),
    workflow: s,
    "managed-by": t.managedBy
  };
  return `---
${J4I(o, {
    lineWidth: -1,
    noRefs: !0
  }).trimEnd()}
---
`;
}
_a(), xh(), Sn(), zbe(), OE(), Ss(), s_(), qf();
import { EnvironmentSection as s9I, PrivateWorkerProviderDropdown as o9I, ActionsSection as a9I, MemoriesSection as l9I, PromptsSection as c9I } from "./workbench.anysphere-ui-automations.js";
import { useAgentFormState as u9I, useLoadEditingAgent as d9I } from "./workbench.anysphere-ui-automations.js";
import { defaultBrowserAgentSettingsPlatformCapabilities as h9I } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsNavigate as p9I, useAutomationsRuntime as O8b } from "./workbench.anysphere-ui-automations.js";
import { SharedBranchPicker as m9I, SharedRepositoryPicker as f9I, SharedSlackConversationPicker as F8b } from "./workbench.anysphere-ui-automations.js";
import { buildMcpPluginByServerName as g9I } from "./workbench.anysphere-ui-automations.js";
import { resolveTemplateMcpActionsForPrefill as v9I } from "./workbench.anysphere-ui-automations.js";
import { getMultiRepoSelectionDisabledReason as _9I, getRepositorySelectionKey as b9I } from "./workbench.anysphere-ui-automations.js";
import { createElement as SH, Fragment as B8b, useCallback as U8b, useMemo as Don, useState as y9I } from "./react-runtime/react/esm-index-production.js";
E();
function S9I(t) {
  const e = t;
  if (typeof e?.findDetails != "function") return;
  const n = e.findDetails(Mb)[0]?.details?.detail;
  if (!(n === void 0 || n.trim().length === 0)) return n;
}
E();
function k9I(t) {
  return new lJ({
    repos: t.repos.map(e => ({
      repoUrl: e.repoUrl ?? "",
      scmRepoNodeId: e.scmRepoNodeId ?? "",
      ...(e.gitEnterpriseUuid !== void 0 ? {
        gitEnterpriseUuid: e.gitEnterpriseUuid
      } : {})
    })),
    ...(t.environmentJsonLocation !== void 0 ? {
      environmentJsonLocation: new hKa({
        repoUrl: t.environmentJsonLocation.repoUrl,
        path: t.environmentJsonLocation.path
      })
    } : {})
  });
}
function w9I(t) {
  switch (t) {
    case "dashboard":
      return dCe.DASHBOARD;
  }
}
function C9I(t) {
  switch (t) {
    case "allow-team-named-for-personal":
      return WJr.ALLOW_TEAM_NAMED_FOR_PERSONAL;
  }
}
z5i(), Ibc(), Nc(), fk(), E(), _a(), xh(), Mu(), Sn(), jc(), Nc(), fk();
import { c as T9I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { McpActionForm as E9I } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsRuntime as I9I } from "./workbench.anysphere-ui-automations.js";
import { useCallback as Uiu, useEffect as x9I, useRef as A9I, useState as j8b } from "./react-runtime/react/esm-index-production.js";
E(), xh(), Mu(), jc(), Nc(), fk();
import { c as R9I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function P9I(t) {
  const e = R9I(7),
    n = ji(t, Ql),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    const {
      serverUrl: l,
      serviceAccountId: c
    } = a;
    await (await n.dashboardClient()).deleteMcpOAuthToken(new zWa({
      serverUrl: l,
      source: "portal",
      ...(c !== void 0 ? {
        serviceAccountId: c
      } : {})
    }));
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = () => {
    i.invalidateQueries({
      queryKey: [...rd.all, "availableMcpServers"]
    }), i.invalidateQueries({
      queryKey: rd.httpMcpStatusesRoot()
    });
  }, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E();
import { c as M9I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { resolveMcpServerStatusTarget as D9I } from "./workbench.anysphere-ui-automations.js";
E(), xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { c as N9I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as L9I } from "./workbench.anysphere-ui-automations.js";
function O9I(t) {
  return {
    id: t.id,
    name: t.name,
    isTeamServer: t.isTeamServer,
    isUnseen: t.isUnseen,
    enabled: t.enabled,
    type: t.type,
    command: t.command,
    args: t.args,
    url: t.url,
    userHasAccessToken: t.userHasAccessToken ?? !1,
    pluginId: t.pluginId !== void 0 ? t.pluginId.toString() : void 0
  };
}
function F9I(t) {
  return {
    id: t.id,
    name: t.name,
    type: t.type,
    url: t.url,
    isTeamServer: t.isTeamServer,
    pluginId: t.pluginId
  };
}
function FJs(t) {
  const e = N9I(21),
    n = L9I(),
    i = ji(t, Ql),
    r = Qe(ts),
    s = n.team.teamId,
    o = n.user.authId;
  let a;
  e[0] !== o || e[1] !== s ? (a = rd.availableMcpServers(o, s), e[0] = o, e[1] = s, e[2] = a) : a = e[2];
  let l;
  e[3] !== i ? (l = async y => {
    const {
      signal: S
    } = y;
    return (await (await i.dashboardClient()).getAvailableMcpServers(new GWa({}), {
      signal: S
    })).servers.map(O9I);
  }, e[3] = i, e[4] = l) : l = e[4];
  let c;
  e[5] !== r || e[6] !== o ? (c = r.isAuthenticated() && o !== "", e[5] = r, e[6] = o, e[7] = c) : c = e[7];
  let u;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), e[8] = u) : u = e[8];
  let d;
  e[9] !== a || e[10] !== l || e[11] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 3e4,
    refetchOnWindowFocus: !0,
    retry: u
  }, e[9] = a, e[10] = l, e[11] = c, e[12] = d) : d = e[12];
  const h = em(d);
  let p;
  e[13] !== h.data ? (p = h.data ?? [], e[13] = h.data, e[14] = p) : p = e[14];
  const f = p;
  let g;
  e[15] !== h.data ? (g = h.data === void 0 ? void 0 : h.data.map(F9I), e[15] = h.data, e[16] = g) : g = e[16];
  const _ = g;
  let b;
  return e[17] !== _ || e[18] !== h.isLoading || e[19] !== f ? (b = {
    data: _,
    isLoading: h.isLoading,
    servers: f
  }, e[17] = _, e[18] = h.isLoading, e[19] = f, e[20] = b) : b = e[20], b;
}
E(), _a(), xh(), Mu(), jc(), Rs(), Nc(), fk();
import { c as B9I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as U9I } from "./workbench.anysphere-ui-automations.js";
function j9I(t, e) {
  if (e.size === 0) return {
    servers: [],
    serverIds: []
  };
  const n = t.filter(i => e.has(i.id) && i.type === "HTTP" && typeof i.url == "string" && i.url.trim().length > 0).sort((i, r) => i.id - r.id);
  return {
    servers: n,
    serverIds: n.map(i => i.id)
  };
}
function $8b(t, e, n, i, r, s) {
  const o = B9I(28),
    a = U9I(),
    l = ji(t, Ql),
    c = Qe(ts),
    u = a.user.authId;
  let d;
  o[0] !== n || o[1] !== e ? (d = j9I(e, n), o[0] = n, o[1] = e, o[2] = d) : d = o[2];
  const h = d;
  let p;
  o[3] !== c || o[4] !== u || o[5] !== h.serverIds ? (p = c.isAuthenticated() && u !== "" && h.serverIds.length > 0, o[3] = c, o[4] = u, o[5] = h.serverIds, o[6] = p) : p = o[6];
  const f = p;
  let g;
  o[7] !== u || o[8] !== h.serverIds || o[9] !== s || o[10] !== i || o[11] !== r ? (g = rd.httpMcpStatuses(u, r, h.serverIds, i, s), o[7] = u, o[8] = h.serverIds, o[9] = s, o[10] = i, o[11] = r, o[12] = g) : g = o[12];
  let _;
  o[13] !== l || o[14] !== h.serverIds || o[15] !== i || o[16] !== r ? (_ = async k => {
    const {
        signal: w
      } = k,
      T = await l.dashboardClient(),
      I = new AZr({
        serverIds: h.serverIds.slice(),
        oauthRedirectUri: K1r,
        forceReauth: !1,
        ...(i !== void 0 ? {
          serviceAccountId: i
        } : {}),
        ...(i === void 0 && r !== void 0 ? {
          teamId: r
        } : {})
      });
    return (await T.checkHttpMcpStatus(I, {
      signal: w
    })).statuses;
  }, o[13] = l, o[14] = h.serverIds, o[15] = i, o[16] = r, o[17] = _) : _ = o[17];
  let b;
  o[18] !== f || o[19] !== g || o[20] !== _ ? (b = {
    queryKey: g,
    queryFn: _,
    enabled: f,
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: !0,
    retry: 0
  }, o[18] = f, o[19] = g, o[20] = _, o[21] = b) : b = o[21];
  const y = em(b);
  let S;
  if (o[22] !== f || o[23] !== h.servers || o[24] !== y.data || o[25] !== y.error || o[26] !== y.isError) {
    e: {
      const k = {};
      if (h.servers.length === 0) {
        S = k;
        break e;
      }
      if (y.isError) {
        const w = y.error instanceof Error ? y.error.message : "Unable to check MCP status.";
        for (const T of h.servers) k[T.id] = {
          phase: "error",
          authUrl: void 0,
          hasAccessToken: T.userHasAccessToken,
          error: w
        };
        S = k;
        break e;
      }
      if (y.data === void 0) {
        const w = f ? "checking" : "idle";
        for (const T of h.servers) k[T.id] = {
          phase: w,
          authUrl: void 0,
          hasAccessToken: T.userHasAccessToken,
          error: void 0
        };
        S = k;
        break e;
      }
      for (const w of y.data) {
        const T = w.isAvailable ? "online" : w.requiresAuth ? "needs_auth" : "error";
        k[w.id] = {
          phase: T,
          authUrl: w.authUrl,
          hasAccessToken: w.hasValidToken,
          error: T === "error" ? w.error ?? "Unable to reach MCP server." : void 0
        };
      }
      S = k;
    }
    o[22] = f, o[23] = h.servers, o[24] = y.data, o[25] = y.error, o[26] = y.isError, o[27] = S;
  } else S = o[27];
  return S;
}
function H8b(t, e) {
  const n = M9I(22),
    {
      serverName: i,
      serverId: r,
      mcpAuthMode: s,
      teamId: o,
      serviceAccountId: a,
      isTeamScoped: l
    } = e,
    c = s === void 0 ? "current_user" : s,
    {
      servers: u
    } = FJs(t),
    h = c !== "creator_user" && (c !== "service_account" || a !== void 0 || o !== void 0),
    p = c === "service_account";
  let f;
  n[0] !== u || n[1] !== l || n[2] !== r || n[3] !== i ? (f = D9I({
    availableServers: u,
    serverName: i,
    serverId: r,
    isTeamScoped: l
  }), n[0] = u, n[1] = l, n[2] = r, n[3] = i, n[4] = f) : f = n[4];
  const g = f;
  let _;
  n[5] !== g || n[6] !== h ? (_ = g !== void 0 && h ? [g] : [], n[5] = g, n[6] = h, n[7] = _) : _ = n[7];
  const b = _;
  let y;
  n[8] !== g || n[9] !== h ? (y = g !== void 0 && h ? new Set([g.id]) : new Set(), n[8] = g, n[9] = h, n[10] = y) : y = n[10];
  const k = $8b(t, b, y, p ? a : void 0, p ? o : void 0, c),
    w = g !== void 0 ? k[g.id] : void 0,
    T = h ? w?.phase ?? "idle" : "idle",
    I = g?.type === "HTTP" && !!g.url;
  let A;
  n[11] !== g ? (A = g !== void 0 ? {
    id: g.id,
    name: g.name,
    type: g.type,
    url: g.url,
    isTeamServer: g.isTeamServer,
    pluginId: g.pluginId
  } : void 0, n[11] = g, n[12] = A) : A = n[12];
  const P = A,
    M = T === "checking",
    N = T === "error",
    O = h && T === "needs_auth" && !(w?.hasAccessToken ?? !1) && !!w?.authUrl,
    U = h && (T === "online" || T === "needs_auth" && (w?.hasAccessToken ?? !1));
  let j;
  return n[13] !== P || n[14] !== w || n[15] !== I || n[16] !== g || n[17] !== M || n[18] !== N || n[19] !== O || n[20] !== U ? (j = {
    matchedServer: P,
    matchedAvailableServer: g,
    httpStatus: w,
    isHttpServer: I,
    isChecking: M,
    isError: N,
    needsAuth: O,
    isOnline: U
  }, n[13] = P, n[14] = w, n[15] = I, n[16] = g, n[17] = M, n[18] = N, n[19] = O, n[20] = U, n[21] = j) : j = n[21], j;
}
kc();
import { jsx as W8b } from "./react-runtime/react/esm-jsx-runtime-production.js";
var $9I = 6e4,
  H9I = 2e3;
function W9I(t) {
  const e = T9I(8);
  let n, i;
  if (e[0] !== t ? ({
    state: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]), i.action.kind !== "mcp") return null;
  const r = i.action.server;
  if (r === void 0 || r.name === "") return null;
  let s;
  return e[3] !== n || e[4] !== r.id || e[5] !== r.name || e[6] !== i ? (s = W8b(G9I, {
    ...n,
    serverName: r.name,
    serverId: r.id,
    state: i
  }), e[3] = n, e[4] = r.id, e[5] = r.name, e[6] = i, e[7] = s) : s = e[7], s;
}
function G9I({
  workspace: t,
  serverName: e,
  serverId: n,
  ...i
}) {
  const {
      workflowOwnerId: r,
      isTeamScoped: s,
      teamId: o,
      serviceAccountId: a,
      mcpAuthMode: l = "current_user",
      onBeforeMcpAuthenticate: c
    } = i,
    u = I9I(),
    d = ji(t, Ql),
    h = ji(t, oc),
    p = o0(),
    f = H8b(t, {
      serverName: e,
      serverId: n,
      isTeamScoped: s,
      teamId: o,
      serviceAccountId: a,
      mcpAuthMode: l
    }),
    g = f.matchedAvailableServer,
    _ = u.user.numericId ?? null,
    b = s === !0 ? !0 : r === null || _ !== null && r === _,
    y = l === "service_account",
    S = P9I(t),
    [k, w] = j8b(!1),
    [T, I] = j8b(!1),
    A = A9I(null);
  x9I(() => () => {
    A.current !== null && (A.current(), A.current = null);
  }, []);
  const P = Uiu(() => {
      p.invalidateQueries({
        queryKey: [...rd.all, "availableMcpServers"]
      }), p.invalidateQueries({
        queryKey: rd.httpMcpStatusesRoot()
      });
    }, [p]),
    M = Uiu(U => {
      A.current !== null && (A.current(), A.current = null);
      let j = !0;
      const $ = setTimeout(() => {
          j && (j = !1, z(), P());
        }, $9I),
        H = setInterval(() => {
          j && P();
        }, H9I),
        W = () => {
          j && U.visibilityState === "visible" && (j = !1, z(), P());
        },
        z = () => {
          U.removeEventListener("visibilitychange", W), clearTimeout($), clearInterval(H);
        };
      U.addEventListener("visibilitychange", W), A.current = z;
    }, [P]),
    N = async U => {
      if (U.stopPropagation(), g?.url !== void 0) {
        w(!0);
        try {
          await S.mutateAsync({
            serverUrl: g.url,
            ...(y && a !== void 0 ? {
              serviceAccountId: a
            } : {})
          });
        } catch {
          u.toast.error("Failed to disconnect MCP server");
        } finally {
          w(!1);
        }
      }
    },
    O = Uiu(async U => {
      U.stopPropagation();
      const j = U.currentTarget.ownerDocument;
      if (!(g === void 0 || T) && !(c !== void 0 && !(await c()))) {
        I(!0);
        try {
          const W = (await (await d.dashboardClient()).checkHttpMcpStatus(new AZr({
            serverIds: [g.id],
            oauthRedirectUri: K1r,
            forceReauth: !0,
            postAuthReturnUrl: r1d,
            ...(y && a !== void 0 ? {
              serviceAccountId: a
            } : {}),
            ...(y && a === void 0 && o !== void 0 ? {
              teamId: o
            } : {})
          }))).statuses[0]?.authUrl;
          if (W === void 0 || W === "") {
            u.toast.error("Could not obtain authentication URL.");
            return;
          }
          let z;
          try {
            z = new URL(W);
          } catch {
            u.toast.error("Could not obtain authentication URL.");
            return;
          }
          if (z.protocol !== "https:") {
            u.toast.error("Could not obtain authentication URL.");
            return;
          }
          await h.open(st.parse(W), {
            openExternal: !0
          }), M(j);
        } catch {
          u.toast.error("Failed to initiate re-authentication.");
        } finally {
          I(!1);
        }
      }
    }, [g, T, c, y, a, o, d, h, u.toast, M]);
  return W8b(E9I, {
    ...i,
    isAuthenticating: T,
    isLoggingOut: k,
    isOwner: b,
    onAuthenticate: O,
    onLogout: N,
    status: f
  });
}
iDt(), E();
import { c as q9I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { McpStatusBadge as z9I } from "./workbench.anysphere-ui-automations.js";
import { jsx as V9I } from "./react-runtime/react/esm-jsx-runtime-production.js";
function K9I(t) {
  const e = q9I(9),
    {
      workspace: n,
      serverName: i,
      serverId: r,
      isTeamScoped: s,
      teamId: o,
      serviceAccountId: a,
      mcpAuthMode: l
    } = t;
  let c;
  e[0] !== s || e[1] !== l || e[2] !== r || e[3] !== i || e[4] !== a || e[5] !== o ? (c = {
    serverName: i,
    serverId: r,
    isTeamScoped: s,
    teamId: o,
    serviceAccountId: a,
    mcpAuthMode: l
  }, e[0] = s, e[1] = l, e[2] = r, e[3] = i, e[4] = a, e[5] = o, e[6] = c) : c = e[6];
  const u = H8b(n, c);
  let d;
  return e[7] !== u ? (d = V9I(z9I, {
    status: u
  }), e[7] = u, e[8] = d) : d = e[8], d;
}
E();
var G8b = "delete-automation",
  Y9I = "cancel-delete-automation";
async function q8b(t, e) {
  return (await t.openDialog({
    title: "Delete automation",
    message: `Are you sure you want to delete \u201C${e}\u201D? This cannot be undone.`,
    primaryButton: {
      id: G8b,
      label: "Delete"
    },
    cancelButton: {
      id: Y9I,
      label: "Cancel"
    }
  })) === G8b;
}
E();
var z8b = "web.automations.",
  V8b = "glass.automations.",
  X9I = ["creation_form.viewed", "creation_form.triggers_completed", "creation_form.prompt_entered", "creation_form.validation_failed", "creation_form.automation_saved", "creation_form.save_failed", "automation_updated", "automation_deleted", "detail_page_viewed"],
  Q9I = new Set(X9I.map(t => `${V8b}${t}`));
function Z9I(t) {
  return Q9I.has(t);
}
function J9I(t) {
  if (!t.startsWith(z8b)) return;
  const e = `${V8b}${t.slice(z8b.length)}`;
  return Z9I(e) ? e : void 0;
}
function eBI(t, e, n) {
  const i = J9I(e);
  i !== void 0 && t.trackEvent(i, n ?? {});
}
E();
import { c as tBI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { ChangeOwnerModal as nBI } from "./workbench.anysphere-ui-automations.js";
E(), xh(), AP();
import { c as iBI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), fk();
function BJs(t) {
  return {
    onMutate: async e => {
      await Promise.all([t.cancelQueries({
        queryKey: rd.lists()
      }), t.cancelQueries({
        queryKey: rd.detail(e.automationId)
      })]);
      const n = t.getQueriesData({
          queryKey: rd.lists()
        }),
        i = t.getQueryData(rd.detail(e.automationId));
      return {
        previousWorkflowEntries: n,
        previousDetail: i
      };
    },
    onError: (e, n, i) => {
      if (i?.previousWorkflowEntries !== void 0) for (const [r, s] of i.previousWorkflowEntries) t.setQueryData(r, s);
      i?.previousDetail !== void 0 && t.setQueryData(rd.detail(n.automationId), i.previousDetail);
    },
    onSuccess: (e, n) => {
      t.setQueriesData({
        queryKey: rd.lists()
      }, i => i?.map(r => r.workflow?.automationId === n.automationId ? e : r)), t.invalidateQueries({
        queryKey: rd.lists()
      }), t.setQueryData(rd.detail(n.automationId), {
        kind: "full",
        workflow: e
      }), t.invalidateQueries({
        queryKey: rd.detail(n.automationId)
      });
    }
  };
}
function rBI(t) {
  const e = iBI(7),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    const c = await (await n()).reassignAutomationOwner(new bcl({
      automationId: a.automationId,
      newOwnerUserId: a.newOwnerUserId
    }));
    if (c.workflow === void 0) throw new Error("Failed to change automation owner");
    return c.workflow;
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = BJs(i), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    ...s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E(), xh(), Mu(), Rs(), Nc(), fk();
import { c as sBI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as oBI } from "./workbench.anysphere-ui-automations.js";
function UJs(t, e) {
  const n = sBI(15),
    i = Qe(ts),
    s = oBI().user.authId;
  let o;
  n[0] !== s || n[1] !== t ? (o = rd.teamMembers(s, t), n[0] = s, n[1] = t, n[2] = o) : o = n[2];
  let a;
  n[3] !== i || n[4] !== t ? (a = async u => {
    const {
      signal: d
    } = u;
    return t === void 0 ? [] : (await (await i.dashboardClient()).getTeamMembers(new MZr({
      teamId: t
    }), {
      signal: d
    })).teamMembers;
  }, n[3] = i, n[4] = t, n[5] = a) : a = n[5];
  let l;
  n[6] !== i || n[7] !== s || n[8] !== e.enabled || n[9] !== t ? (l = e.enabled && t !== void 0 && i.isAuthenticated() && s !== "", n[6] = i, n[7] = s, n[8] = e.enabled, n[9] = t, n[10] = l) : l = n[10];
  let c;
  return n[11] !== o || n[12] !== a || n[13] !== l ? (c = {
    queryKey: o,
    queryFn: a,
    enabled: l,
    staleTime: 3e5
  }, n[11] = o, n[12] = a, n[13] = l, n[14] = c) : c = n[14], em(c);
}
import { jsx as aBI } from "./react-runtime/react/esm-jsx-runtime-production.js";