function Mu(e) {
  let t = {};
  return Object.keys(e).forEach(n => {
    for (let r of n.split("|")) t[r] = e[n];
  }), t;
}
var Wt,
  qu = re(() => {
    Wt = {
      markup: ["html", "xml", "xsl", "jsx", "js", "pug", "slim", "haml", "vue"],
      stylesheet: ["css", "sass", "scss", "less", "sss", "stylus"]
    };
  });
var ec = {};
Br(ec, {
  FileType: () => zt,
  doComplete: () => Xb,
  emmetSnippetField: () => co,
  expandAbbreviation: () => rv,
  extractAbbreviation: () => Xu,
  extractAbbreviationFromText: () => Kb,
  getDefaultSnippets: () => Qu,
  getDefaultSyntax: () => po,
  getEmmetMode: () => Ku,
  getExpandOptions: () => Zu,
  getSyntaxType: () => fo,
  isAbbreviationValid: () => Yu,
  isStyleSheet: () => Se,
  parseAbbreviation: () => nv,
  updateExtensionsPath: () => av
});
function Xb(e, t, n, r) {
  var i, o;
  if (r.showExpandedAbbreviation === "never" || !Ku(n, r.excludeLanguages)) return;
  let s = Se(n);
  if (!s) {
    if (!Hn.has(n)) {
      let b = Object.assign(Object.assign({}, Qu(n)), Ye[n]);
      Hn.set(n, Object.keys(b));
    }
    lo = (i = Hn.get(n)) !== null && i !== void 0 ? i : [];
  }
  let l = Xu(e, t, {
    lookAhead: !s,
    type: s ? "stylesheet" : "markup"
  });
  if (!l) return;
  let {
      abbreviationRange: u,
      abbreviation: c,
      filter: f
    } = l,
    y = Gu(e, t).substr(0, t.character);
  if (Yb(y) === c && y.endsWith(`<${c}`) && Wt.markup.includes(n)) return;
  let R = Zu(n, r, f),
    P = "",
    I,
    O = [],
    A = (b, E) => {
      if (Yu(b, c)) {
        try {
          P = Ht(E, R), s && "!important".startsWith(E) && (P = "!important");
        } catch {}
        !P || ev(b, E, P, R.options) || (I = jt.create(E), I.textEdit = Ae.replace(u, Wn(Gn(P))), I.documentation = uo(P), I.insertTextFormat = Lt.Snippet, I.detail = bt.t("Emmet Abbreviation"), I.label = c, I.label += f ? "|" + f.replace(",", "|") : "", O = [I]);
      }
    };
  if (Se(n)) {
    if (A(n, c), c.length > 4 && ol.properties.find(b => b.startsWith(c))) return Ft.create([], !0);
    if (I && P.length) {
      I.textEdit = Ae.replace(u, Wn(Gn(P))), I.documentation = uo(P), I.label = Zb(P), I.filterText = c;
      let b = gt.has(n) ? gt.get(n) : gt.get("css");
      if (O = so(b ?? [], c, c, u, R, "Emmet Custom Snippet", !1), !O.find(E => {
        var k, w, $;
        return ((k = E.textEdit) === null || k === void 0 ? void 0 : k.newText) && ((w = E.textEdit) === null || w === void 0 ? void 0 : w.newText) === (($ = I?.textEdit) === null || $ === void 0 ? void 0 : $.newText);
      })) {
        let E = new RegExp(".*" + c.split("").map(k => k === "$" || k === "+" ? "\\" + k : k).join(".*") + ".*", "i");
        (/\d/.test(c) || E.test(I.label)) && O.push(I);
      }
    }
  } else {
    A(n, c);
    let b = c,
      E = c.match(/(>|\+)([\w:-]+)$/);
    if (E && E.length === 3 && (b = E[2]), n !== "xml") {
      let k = so(Gt, b, c, u, R, "Emmet Abbreviation");
      O = O.concat(k);
    }
    if (r.showAbbreviationSuggestions === !0) {
      let k = so(lo.filter(w => !Gt.includes(w)), b, c, u, R, "Emmet Abbreviation");
      I && k.length > 0 && b !== c && (I.sortText = "0" + I.label, k.forEach(w => {
        w.filterText = c, w.sortText = "9" + c;
      })), O = O.concat(k);
    }
    n === "html" && O.length >= 2 && c.includes(":") && ((o = I?.textEdit) === null || o === void 0 ? void 0 : o.newText) === `<${c}>\${0}</${c}>` && (O = O.filter(k => k.label !== c));
  }
  return r.showSuggestionsAsSnippets === !0 && O.forEach(b => b.kind = En.Snippet), O.length ? Ft.create(O, !0) : void 0;
}
function so(e, t, n, r, i, o, s = !0) {
  if (!t || !e) return [];
  let a = [];
  return e.forEach(l => {
    if (!l.startsWith(t.toLowerCase()) || s && l === t.toLowerCase()) return;
    let u = n + l.substr(t.length),
      c;
    try {
      c = Ht(u, i);
    } catch {}
    if (!c) return;
    let f = jt.create(t + l.substr(t.length));
    f.documentation = uo(c), f.detail = o, f.textEdit = Ae.replace(r, Wn(Gn(c))), f.insertTextFormat = Lt.Snippet, a.push(f);
  }), a;
}
function Yb(e) {
  if (e) {
    let t = e.match(/[\w,:,-,\.]*$/);
    if (t) return t[0];
  }
}
function uo(e) {
  return e.replace(/([^\\])\$\{\d+\}/g, "$1|").replace(/\$\{\d+:([^\}]+)\}/g, "$1");
}
function Zb(e) {
  return e.replace(/([^\\])\$\{\d+\}/g, "$1").replace(/\$\{\d+:([^\}]+)\}/g, "$1");
}
function Wn(e) {
  return e && e.replace(/([^\\])(\$)([^\{])/g, "$1\\$2$3");
}
function Gn(e) {
  if (!e || !e.trim()) return e;
  let t = -1,
    n = [],
    r = !1,
    i = !1,
    o = 0,
    s = e.length;
  try {
    for (; o < s && !r;) {
      if (e[o++] != "$" || e[o++] != "{") continue;
      let a = -1,
        l = -1;
      for (; o < s && /\d/.test(e[o]);) a = a < 0 ? o : a, l = o + 1, o++;
      if (a === -1 || l === -1 || o >= s || e[o] != "}" && e[o] != ":") continue;
      let u = e.substring(a, l);
      if (r = u === "0", r) break;
      let c = !1;
      if (e[o++] == ":") for (; o < s;) {
        if (e[o] == "}") {
          c = !0;
          break;
        }
        o++;
      }
      Number(u) > Number(t) ? (t = Number(u), n = [{
        numberStart: a,
        numberEnd: l
      }], i = !c) : Number(u) === t && n.push({
        numberStart: a,
        numberEnd: l
      });
    }
  } catch {}
  if (i && !r) for (let a = 0; a < n.length; a++) {
    let l = n[a].numberStart,
      u = n[a].numberEnd;
    e = e.substr(0, l) + "0" + e.substr(u);
  }
  return e;
}
function Gu(e, t) {
  let n = e.offsetAt(t),
    r = e.getText(),
    i = 0,
    o = r.length;
  for (let s = n - 1; s >= 0; s--) if (r[s] === `
`) {
    i = s + 1;
    break;
  }
  for (let s = n; s < r.length; s++) if (r[s] === `
`) {
    o = s;
    break;
  }
  return r.substring(i, o);
}
function Se(e) {
  return Wt.stylesheet.includes(e);
}
function fo(e) {
  return Se(e) ? "stylesheet" : "markup";
}
function po(e) {
  return Se(e) ? "css" : "html";
}
function Qu(e) {
  let n = {
      type: fo(e),
      syntax: e
    },
    r = Vt(n);
  return e === "xml" ? {} : r.snippets;
}
function Ju(e, t) {
  let n;
  for (let r = 0; r < Jb; r++) if (e.endsWith(`${oo}${Mn}`, t)) t -= Mn.length + 1, n = n ? Mn + "," + n : Mn;else if (e.endsWith(`${oo}${Vn}`, t)) t -= Vn.length + 1, n = n ? Vn + "," + n : Vn;else if (e.endsWith(`${oo}${qn}`, t)) t -= qn.length + 1, n = n ? qn + "," + n : qn;else break;
  return {
    pos: t,
    filter: n
  };
}
function Xu(e, t, n) {
  let r = Gu(e, t),
    i = r.substr(0, t.character),
    {
      pos: o,
      filter: s
    } = Ju(i, t.character),
    a = s ? s.length + 1 : 0,
    l = io(r, o, n);
  return l ? {
    abbreviationRange: te.create(t.line, l.location, t.line, l.location + l.abbreviation.length + a),
    abbreviation: l.abbreviation,
    filter: s
  } : void 0;
}
function Kb(e, t) {
  if (!e) return;
  let {
      pos: n,
      filter: r
    } = Ju(e, e.length),
    i = Se(t) || t === "stylesheet" ? {
      syntax: "stylesheet",
      lookAhead: !1
    } : {
      lookAhead: !0
    },
    o = io(e, n, i);
  if (o) return {
    abbreviation: o.abbreviation,
    filter: r
  };
}
function Yu(e, t) {
  if (!t) return !1;
  if (Se(e)) {
    if (t.includes("#")) {
      if (t.startsWith("#")) return /^#[\d,a-f,A-F]{1,6}$/.test(t);
      if (Gt.includes(t.substring(0, t.indexOf("#")))) return !1;
    }
    return Qb.test(t);
  }
  return t.startsWith("!") ? !/[^!]/.test(t) : (/\(/.test(t) || /\)/.test(t)) && !/\{[^\}\{]*[\(\)]+[^\}\{]*\}(?:[>\+\*\^]|$)/.test(t) && !/\(.*\)[>\+\*\^]/.test(t) && !/\[[^\[\]\(\)]+=".*"\]/.test(t) && !/[>\+\*\^]\(.*\)/.test(t) ? !1 : e === "jsx" ? Gb.test(t) && Vu.test(t) : /^{%|{#|{{/.test(t) ? !1 : Wb.test(t) && Vu.test(t);
}
function ev(e, t, n, r) {
  var i, o;
  if (Se(e) && r) {
    let a = (i = r["stylesheet.between"]) !== null && i !== void 0 ? i : ": ",
      l = (o = r["stylesheet.after"]) !== null && o !== void 0 ? o : ";",
      u = t.indexOf(a[0], Math.max(t.length - a.length, 0));
    u = u >= 0 ? u : t.length;
    let c = t.substring(0, u);
    return n === `${c}${a}\${0}${l}` || n.replace(/\s/g, "") === t.replace(/\s/g, "") + l;
  }
  if (e === "xml" && Gt.some(a => a.startsWith(t.toLowerCase()))) return !0;
  if (Gt.includes(t.toLowerCase()) || lo.includes(t) || /[-,:]/.test(t) && !/--|::/.test(t) && !t.endsWith(":")) return !1;
  if (/^\.{2,}$/.test(t)) return !0;
  if (t === ".") return !1;
  let s = t.match(/^([a-z,A-Z,\d]*)\.$/);
  return s ? !(s[1] && Ci.tags.includes(s[1])) : e === "jsx" && /^([A-Z][A-Za-z0-9]*)+$/.test(t) ? !1 : n.toLowerCase() === `<${t.toLowerCase()}>\${1}</${t.toLowerCase()}>`;
}
function Zu(e, t, n) {
  var r, i, o, s, a, l, u, c, f, y;
  t = t ?? {}, t.preferences = (r = t.preferences) !== null && r !== void 0 ? r : {};
  let g = t.preferences,
    R = Se(e) ? e : "css",
    P = iv(e, (i = t.syntaxProfiles) !== null && i !== void 0 ? i : {}),
    O = (P && P.filters ? P.filters.split(",") : []).map(S => S.trim()),
    A = n && n.split(",").some(S => S.trim() === "bem") || O.includes("bem"),
    b = n && n.split(",").some(S => S.trim() === "c") || O.includes("c"),
    E = sv(e, t.preferences),
    k = E?.stylesheet && E.stylesheet.unitAliases || {},
    w = {
      "output.formatSkip": ["html"],
      "output.formatForce": ["body"],
      "output.inlineBreak": 0,
      "output.compactBoolean": !1,
      "output.reverseAttributes": !1,
      "output.field": co,
      "markup.href": !0,
      "comment.enabled": !1,
      "comment.trigger": ["id", "class"],
      "comment.before": "",
      "comment.after": `
<!-- /[#ID][.CLASS] -->`,
      "bem.enabled": !1,
      "bem.element": "__",
      "bem.modifier": "_",
      "jsx.enabled": e === "jsx",
      "stylesheet.shortHex": !0,
      "stylesheet.between": e === "stylus" ? " " : ": ",
      "stylesheet.after": e === "sass" || e === "stylus" ? "" : ";",
      "stylesheet.intUnit": "px",
      "stylesheet.floatUnit": "em",
      "stylesheet.unitAliases": {
        e: "em",
        p: "%",
        x: "ex",
        r: "rem"
      },
      "stylesheet.fuzzySearchMinScore": .3
    },
    $ = {
      "output.tagCase": P.tagCase,
      "output.attributeCase": P.attributeCase,
      "output.attributeQuotes": P.attributeQuotes,
      "output.format": (o = P.format) !== null && o !== void 0 ? o : !0,
      "output.formatSkip": g["format.noIndentTags"],
      "output.formatForce": g["format.forceIndentationForTags"],
      "output.inlineBreak": (s = P.inlineBreak) !== null && s !== void 0 ? s : g["output.inlineBreak"],
      "output.compactBoolean": (a = P.compactBooleanAttributes) !== null && a !== void 0 ? a : g["profile.allowCompactBoolean"],
      "output.reverseAttributes": g["output.reverseAttributes"],
      "output.selfClosingStyle": (u = (l = P.selfClosingStyle) !== null && l !== void 0 ? l : g["output.selfClosingStyle"]) !== null && u !== void 0 ? u : tv(e),
      "output.field": co,
      "comment.enabled": b,
      "comment.trigger": g["filter.commentTrigger"],
      "comment.before": g["filter.commentBefore"],
      "comment.after": g["filter.commentAfter"],
      "bem.enabled": A,
      "bem.element": (c = g["bem.elementSeparator"]) !== null && c !== void 0 ? c : "__",
      "bem.modifier": (f = g["bem.modifierSeparator"]) !== null && f !== void 0 ? f : "_",
      "jsx.enabled": e === "jsx",
      "stylesheet.shortHex": g["css.color.short"],
      "stylesheet.between": g[`${R}.valueSeparator`],
      "stylesheet.after": g[`${R}.propertyEnd`],
      "stylesheet.intUnit": g["css.intUnit"],
      "stylesheet.floatUnit": g["css.floatUnit"],
      "stylesheet.unitAliases": k,
      "stylesheet.fuzzySearchMinScore": g["css.fuzzySearchMinScore"]
    };
  if (e === "jsx") {
    let S = {
        class: "className",
        "class*": "styleName",
        for: "htmlFor"
      },
      h = {
        "class*": "styles"
      };
    P["markup.attributes"] && ($["markup.attributes"] = Object.assign(Object.assign({}, S), P["markup.attributes"])), P["markup.valuePrefix"] && ($["markup.valuePrefix"] = Object.assign(Object.assign({}, h), P["markup.valuePrefix"]));
  }
  if (e === "vue") {
    let S = {
        "class*": ":class"
      },
      h = {
        "class*": "$style"
      };
    P["markup.attributes"] && ($["markup.attributes"] = Object.assign(Object.assign({}, S), P["markup.attributes"])), P["markup.valuePrefix"] && ($["markup.valuePrefix"] = Object.assign(Object.assign({}, h), P["markup.valuePrefix"]));
  }
  let j = {};
  [...Object.keys(w), ...Object.keys($)].forEach(S => {
    var h;
    let m = S;
    j[m] = (h = $[m]) !== null && h !== void 0 ? h : w[m];
  });
  let L = Object.assign(Object.assign({}, w["stylesheet.unitAliases"]), $["stylesheet.unitAliases"]);
  j["stylesheet.unitAliases"] = L;
  let F = fo(e),
    x = ov(t.variables),
    p = po(e),
    T = F === "stylesheet" ? (y = Ye[e]) !== null && y !== void 0 ? y : Ye[p] : Ye[e];
  return {
    type: F,
    options: j,
    variables: x,
    snippets: T,
    syntax: e,
    text: void 0,
    maxRepeat: 1e3
  };
}
function tv(e) {
  switch (e) {
    case "xhtml":
      return "xhtml";
    case "xml":
      return "xml";
    case "xsl":
      return "xml";
    case "jsx":
      return "xhtml";
    default:
      return "html";
  }
}
function nv(e, t) {
  let n = Vt(t);
  return t.type === "stylesheet" ? no(e, n) : Ki(e, n);
}
function rv(e, t) {
  let n,
    r = Vt(t);
  return t.type === "stylesheet" ? typeof e == "string" ? n = Ht(e, r) : n = to(e, r) : typeof e == "string" ? n = Ht(e, r) : n = eo(e, r), Wn(Gn(n));
}
function iv(e, t) {
  t || (t = {});
  let r = Object.assign({}, Qn, t)[e];
  if (!r || typeof r == "string") return r === "xhtml" ? {
    selfClosingStyle: "xhtml"
  } : {};
  let i = {};
  for (let o in r) switch (o) {
    case "tag_case":
      i.tagCase = r[o] === "lower" || r[o] === "upper" ? r[o] : "";
      break;
    case "attr_case":
      i.attributeCase = r[o] === "lower" || r[o] === "upper" ? r[o] : "";
      break;
    case "attr_quotes":
      i.attributeQuotes = r[o];
      break;
    case "tag_nl":
      i.format = r[o] === !0 || r[o] === !1 ? r[o] : !0;
      break;
    case "inline_break":
      i.inlineBreak = r[o];
      break;
    case "self_closing_tag":
      if (r[o] === !0) {
        i.selfClosingStyle = "xml";
        break;
      }
      if (r[o] === !1) {
        i.selfClosingStyle = "html";
        break;
      }
      i.selfClosingStyle = r[o];
      break;
    case "compact_bool":
      i.compactBooleanAttributes = r[o];
      break;
    default:
      i[o] = r[o];
      break;
  }
  return i;
}
function ov(e) {
  return e ? Object.assign({}, Qt, e) : Qt;
}
function sv(e, t) {
  if (!t || typeof t != "object") return {};
  if (!Se(e)) {
    let i = {};
    for (let o in t) switch (o) {
      case "filter.commentAfter":
        i.after = t[o];
        break;
      case "filter.commentBefore":
        i.before = t[o];
        break;
      case "filter.commentTrigger":
        i.trigger = t[o];
        break;
      default:
        break;
    }
    return {
      comment: i
    };
  }
  let n = typeof t?.["css.fuzzySearchMinScore"] == "number" ? t["css.fuzzySearchMinScore"] : .3;
  n > 1 ? n = 1 : n < 0 && (n = 0);
  let r = {
    fuzzySearchMinScore: n
  };
  for (let i in t) switch (i) {
    case "css.floatUnit":
      r.floatUnit = t[i];
      break;
    case "css.intUnit":
      r.intUnit = t[i];
      break;
    case "css.unitAliases":
      let o = {};
      t[i].split(",").forEach(s => {
        if (!s || !s.trim() || !s.includes(":")) return;
        let a = s.substr(0, s.indexOf(":")),
          l = s.substr(a.length + 1);
        !a.trim() || !l || (o[a.trim()] = l);
      }), r.unitAliases = o;
      break;
    case `${e}.valueSeparator`:
      r.between = t[i];
      break;
    case `${e}.propertyEnd`:
      r.after = t[i];
      break;
    default:
      break;
  }
  return {
    stylesheet: r
  };
}
function av(e, t, n, r) {
  return Hb(this, void 0, void 0, function* () {
    if (ao(), !e.length) return;
    let i = [];
    for (let o of e) {
      if (typeof o != "string") {
        console.warn("The following emmetExtensionsPath isn't a string: " + JSON.stringify(o));
        continue;
      }
      if (o = o.trim(), o.length && o[0] === "~") r && i.push(Dt(r, o.substring(1)));else if (al(o)) i.push(rl.file(o));else if (n) for (let s of n) i.push(Dt(s, o));
    }
    for (let o of i) {
      try {
        if ((yield t.stat(o)).type !== zt.Directory) continue;
      } catch {
        continue;
      }
      let s = Dt(o, "snippets.json"),
        a = Dt(o, "syntaxProfiles.json"),
        l;
      typeof globalThis.TextDecoder == "function" ? l = new globalThis.TextDecoder() : l = new Wu.TextDecoder();
      let u = "";
      try {
        let f = yield t.readFile(s);
        u = l.decode(f);
      } catch {}
      if (u.length) try {
        let f = Hu(s, u);
        f.variables && lv(f.variables), cv(f);
      } catch (f) {
        throw ao(), f;
      }
      let c = "";
      try {
        let f = yield t.readFile(a);
        c = l.decode(f);
      } catch {}
      if (c.length) try {
        let f = Hu(a, c);
        uv(f);
      } catch (f) {
        throw ao(), f;
      }
    }
  });
}
function Hu(e, t) {
  let n = [],
    r = Ks(t, n);
  if (n.length) throw new Error(`Found error ${ea(n[0].error)} while parsing the file ${e} at offset ${n[0].offset}`);
  return r;
}
function lv(e) {
  if (typeof e == "object" && e) Qt = Object.assign({}, Qt, e);else throw new Error(bt.t("Invalid emmet.variables field. See https://code.visualstudio.com/docs/editor/emmet#_emmet-configuration for a valid example."));
}
function uv(e) {
  if (typeof e == "object" && e) Qn = Object.assign({}, Qn, e);else throw new Error(bt.t("Invalid syntax profile. See https://code.visualstudio.com/docs/editor/emmet#_emmet-configuration for a valid example."));
}
function cv(e) {
  if (typeof e == "object" && e) Object.keys(e).forEach(t => {
    if (!e[t].snippets) return;
    let n = po(t),
      r = e[t].snippets;
    if (e[n] && e[n].snippets && n !== t && (r = Object.assign({}, e[n].snippets, e[t].snippets)), Se(t)) {
      let a = gt.get(t),
        l = Object.assign([], a, Object.keys(r));
      gt.set(t, l);
    } else for (let a in r) r.hasOwnProperty(a) && r[a].startsWith("<") && r[a].endsWith(">") && (r[a] = `{${r[a]}}`);
    let i = Ye[t],
      o = Mu(r),
      s = Object.assign({}, i, o);
    Ye[t] = s;
  });else throw new Error(bt.t("Invalid snippets file. See https://code.visualstudio.com/docs/editor/emmet#_using-custom-emmet-snippets for a valid example."));
}
function ao() {
  Ye = {}, Hn.clear(), gt.clear(), Qn = {}, Qt = {};
}
function Ku(e, t = []) {
  if (!(!e || t.includes(e))) {
    if (/\b(typescriptreact|javascriptreact|jsx-tags)\b/.test(e)) return "jsx";
    if (e === "sass-indented") return "sass";
    if (e === "jade") return "pug";
    if (Wt.markup.includes(e) || Wt.stylesheet.includes(e)) return e;
  }
}
var Wu,
  Hb,
  bt,
  Hn,
  lo,
  gt,
  Wb,
  Gb,
  Qb,
  Vu,
  Gt,
  Mn,
  oo,
  qn,
  Vn,
  Jb,
  Ye,
  Qt,
  Qn,
  co,
  tc = re(() => {
    ta();
    Wu = require("util");
    tl();
    il();
    sl();
    ll();
    Bu();
    qu();
    Hb = function (e, t, n, r) {
      function i(o) {
        return o instanceof n ? o : new n(function (s) {
          s(o);
        });
      }
      return new (n || (n = Promise))(function (o, s) {
        function a(c) {
          try {
            u(r.next(c));
          } catch (f) {
            s(f);
          }
        }
        function l(c) {
          try {
            u(r.throw(c));
          } catch (f) {
            s(f);
          }
        }
        function u(c) {
          c.done ? o(c.value) : i(c.value).then(a, l);
        }
        u((r = r.apply(e, t || [])).next());
      });
    };
    try {
      bt = require("vscode").l10n;
    } catch {
      bt = {
        t: t => t
      };
    }
    Hn = new Map(), gt = new Map(), Wb = /^[a-z,A-Z,!,(,[,#,\.\{]/, Gb = /^[a-z,A-Z,!,(,[,#,\.]/, Qb = /^-?[a-z,A-Z,!,@,#]/, Vu = /[a-z,A-Z\.]/, Gt = [...Ci.tags, "lorem"], Mn = "bem", oo = "|", qn = "t", Vn = "c", Jb = 3;
    Ye = {}, Qt = {}, Qn = {}, co = (e, t) => `\${${e}${t ? ":" + t : ""}}`;
  });
function sc(e) {
  oc = e;
}
function Ze() {
  return ho || (ho = (tc(), ts(ec))), ho;
}
function Xn(e = !1) {
  let t = Ze(),
    n = Y.workspace.getConfiguration("emmet").get("extensionsPath");
  if (n || (n = []), e || nc !== n) {
    nc = n;
    let r = Y.workspace.workspaceFolders?.length ? Y.workspace.workspaceFolders.map(o => o.uri) : void 0,
      i = Y.workspace.fs;
    t.updateExtensionsPath(n, i, r, oc).catch(o => {
      Array.isArray(n) && n.length && Y.window.showErrorMessage(o.message);
    });
  }
}
function ac() {
  let e = Y.workspace.getConfiguration().inspect("emmet.extensionsPath");
  typeof e?.globalValue == "string" ? Y.workspace.getConfiguration().update("emmet.extensionsPath", [e.globalValue], !0) : e?.globalValue === null && Y.workspace.getConfiguration().update("emmet.extensionsPath", [], !0), typeof e?.workspaceValue == "string" ? Y.workspace.getConfiguration().update("emmet.extensionsPath", [e.workspaceValue], !1) : e?.workspaceValue === null && Y.workspace.getConfiguration().update("emmet.extensionsPath", [], !1), typeof e?.workspaceFolderValue == "string" ? Y.workspace.getConfiguration().update("emmet.extensionsPath", [e.workspaceFolderValue]) : e?.workspaceFolderValue === null && Y.workspace.getConfiguration().update("emmet.extensionsPath", []);
}
function se(e) {
  return ["css", "scss", "sass", "less", "stylus"].includes(e);
}
function ie(e = !0) {
  let t = Y.window.activeTextEditor;
  return t ? !(!e && se(t.document.languageId)) : (Y.window.showInformationMessage("No editor is active"), !1);
}
function yt() {
  let e = {
      handlebars: "html",
      php: "html"
    },
    t = {},
    n = Y.workspace.getConfiguration("emmet").get("includeLanguages"),
    r = Object.assign({}, e, n ?? {});
  return Object.keys(r).forEach(i => {
    typeof r[i] == "string" && Jt[r[i]] && (t[i] = r[i]);
  }), t;
}
function Ne(e, t, n) {
  if (!e || n.includes(e)) return;
  e === "jsx-tags" && (e = "javascriptreact"), t[e] && (e = t[e]), /\b(typescriptreact|javascriptreact|jsx-tags)\b/.test(e) ? e = "jsx" : e === "sass-indented" ? e = "sass" : (e === "jade" || e === "pug") && (e = "pug");
  let r = tr();
  if (r.markup.includes(e) || r.stylesheet.includes(e)) return e;
}
function Yn(e, t) {
  let n = e.languageId === "css",
    r = e.offsetAt(t),
    i = 0,
    o = e.getText().length,
    s = r - 5e3,
    a = s > 0 ? s : i,
    l = new pn(e, r);
  function u(A) {
    let E = e.getText().substring(0, A).lastIndexOf("/*");
    if (E !== -1) return E;
  }
  function c(A) {
    let E = e.getText().substring(A).indexOf("*/");
    if (E !== -1) return E += 2 + A, E;
  }
  function f() {
    let A = e.positionAt(l.pos).line;
    if (!n && P !== A) {
      P = A;
      let b = e.lineAt(P).text.indexOf("//");
      b > -1 && (l.pos = e.offsetAt(new Y.Position(P, b)));
    }
  }
  function y() {
    !l.sof() && l.peek() === vt && (l.backUp(1) === ic ? l.pos = u(l.pos) ?? i : l.next());
  }
  function g() {
    if (l.eat(vt)) if (l.eat(vt) && !n) {
      let A = e.positionAt(l.pos).line;
      l.pos = e.offsetAt(new Y.Position(A + 1, 0));
    } else l.eat(ic) && (l.pos = c(l.pos) ?? o);
  }
  for (; !l.eof() && !l.eat(mo);) l.peek() === vt ? g() : l.next();
  l.eof() || (o = l.pos), l.pos = r;
  let R = 1,
    P = t.line,
    I = !1;
  for (; !I && R > 0 && !l.sof();) {
    switch (f(), l.backUp(1)) {
      case rc:
        R--;
        break;
      case mo:
        n ? (l.next(), i = l.pos, I = !0) : R++;
        break;
      case vt:
        y();
        break;
      default:
        break;
    }
    (t.line - e.positionAt(l.pos).line > 100 || l.pos <= a) && (I = !0);
  }
  P = e.positionAt(l.pos).line, R = 0;
  let O = !1;
  for (; !I && !l.sof() && !O && R >= 0;) {
    f();
    let A = l.backUp(1);
    if (!/\s/.test(String.fromCharCode(A))) {
      switch (A) {
        case vt:
          y();
          break;
        case mo:
          R++;
          break;
        case rc:
          R--;
          break;
        default:
          R || (O = !0);
          break;
      }
      !l.sof() && O && (i = l.pos);
    }
  }
  try {
    let A = " ".repeat(i) + e.getText().substring(i, o);
    return Te(A);
  } catch {
    return;
  }
}
function Z(e, t, n) {
  if (!e) return;
  function r(o) {
    if (!o) return;
    let s = o.start,
      a = o.end;
    if (s < t && a > t || n && s <= t && a >= t) return i(o.children) ?? o;
    if ("close" in o) {
      let l = o;
      if (l.open && !l.close) return i(l.children);
    }
  }
  function i(o) {
    for (let s = 0; s < o.length; s++) {
      let a = r(o[s]);
      if (a) return a;
    }
  }
  return i(e.children);
}
function ne(e, t, n, r) {
  let i = Z(t, n, r);
  if (i) {
    if (i.name === "script" && i.children.length === 0) {
      let o = fv(e, i);
      o && (i = ne(o, i, n, r) ?? i);
    } else if (i.type === "cdata") {
      let o = dv(e, i);
      i = ne(o, i, n, r) ?? i;
    }
    return i;
  }
}
function fv(e, t) {
  if (t.name === "script" && t.attributes && t.attributes.some(r => r.name.toString() === "type" && Xt.includes(r.value.toString())) && t.open) {
    let r = " ".repeat(t.open.end),
      i = t.close ? t.close.start : t.end,
      o = r + e.substring(t.open.end, i);
    return It(o).children.forEach(a => {
      t.children.push(a), a.parent = t;
    }), o;
  }
  return "";
}
function dv(e, t) {
  let i = t.start + "<![CDATA[".length,
    o = t.end - 3,
    a = " ".repeat(i) + e.substring(i, o);
  return It(a).children.forEach(u => {
    t.children.push(u), u.parent = t;
  }), a;
}
function go(e, t) {
  let n = e;
  return !!(n.open && t > n.open.start && t < n.open.end || n.close && t > n.close.start && t < n.close.end);
}
function Q(e, t, n) {
  let r = e.positionAt(t),
    i = e.positionAt(n);
  return new Y.Selection(r, i);
}
function J(e, t, n) {
  let r = e.positionAt(t),
    i = e.positionAt(n);
  return new Y.Range(r, i);
}
function xt(e) {
  if (!e || !e.children || e.children.length === 0 || !e.children.find(t => t.type !== "comment")) return e;
  for (let t = e.children.length - 1; t >= 0; t--) if (e.children[t].type !== "comment") return xt(e.children[t]);
}
function Zn(e, t) {
  let n = t === -1,
    r = !1,
    i = !1,
    o,
    s;
  for (; t < e.length - 1;) {
    if (t++, !n) {
      e[t] === " " && (n = !0);
      continue;
    }
    if (!(n && !r && e[t] === " ")) {
      if (!r) {
        o = t, r = !0;
        continue;
      }
      if (e[t] === " ") {
        s = t, i = !0;
        break;
      }
    }
  }
  return r && !i && (s = e.length), [o, s];
}
function Kn(e, t) {
  let n = t === e.length,
    r = !1,
    i = !1,
    o,
    s;
  for (; t > -1;) {
    if (t--, !n) {
      e[t] === " " && (n = !0);
      continue;
    }
    if (!(n && !i && e[t] === " ")) {
      if (!i) {
        s = t + 1, i = !0;
        continue;
      }
      if (e[t] === " ") {
        o = t + 1, r = !0;
        break;
      }
    }
  }
  return i && !r && (o = 0), [o, s];
}
function lc(e, t) {
  if (Jn(e, t)) return [e];
  if (!Jn(e.parent, t.parent)) {
    if (t.start < e.start) return [t];
    if (t.start < e.end) return [e];
    for (; e.parent && e.parent.end < t.start;) e = e.parent;
    for (; t.parent && t.parent.start > e.start;) t = t.parent;
  }
  let n = [],
    r = e,
    i = t.end;
  for (; r && i > r.start;) n.push(r), r = r.nextSibling;
  return n;
}
function Jn(e, t) {
  return !e && !t ? !0 : !e || !t ? !1 : e.start === t.start && e.end === t.end;
}
function wt(e) {
  let t = Y.workspace.getConfiguration("emmet"),
    n = Object.assign({}, t.syntaxProfiles || {}),
    r = Object.assign({}, t.preferences || {});
  return (e === "jsx" || e === "xml" || e === "xsl") && (n[e] = n[e] || {}, typeof n[e] == "object" && !n[e].hasOwnProperty("self_closing_tag") && !n[e].hasOwnProperty("selfClosingStyle") && (n[e] = {
    ...n[e],
    selfClosingStyle: e === "jsx" ? "xhtml" : "xml"
  })), {
    preferences: r,
    showExpandedAbbreviation: t.showExpandedAbbreviation,
    showAbbreviationSuggestions: t.showAbbreviationSuggestions,
    syntaxProfiles: n,
    variables: t.variables,
    excludeLanguages: t.excludeLanguages,
    showSuggestionsAsSnippets: t.showSuggestionsAsSnippets
  };
}
function bo(e, t) {
  for (let n = 0, r = e.size; n < r; n++) if (t(e.item(n)) === !1 || bo(e.item(n), t) === !1) return !1;
  return !0;
}
function Yt(e, t) {
  return e.children.find(n => n.type === "property" && n.name === t);
}
function uc(e, t) {
  let n = e.document,
    r = H(n, !0),
    i = n.offsetAt(t),
    o = Z(r, i, !0);
  if (se(e.document.languageId)) return o && o.type === "property" ? o : null;
  let s = o;
  if (s && s.name === "style" && s.open && s.close && s.open.end < i && s.close.start > i) {
    let a = " ".repeat(s.start) + n.getText().substring(s.start, s.end),
      l = Te(a),
      u = Z(l, i, !0);
    return u && u.type === "property" ? u : null;
  }
  return null;
}
function er(e, t, n) {
  if (!t) return;
  let r = t;
  if (r && r.open && r.close) {
    let i = e.offsetAt(n);
    if (r.open.end < i && i <= r.close.start && r.name === "style") {
      let o = " ".repeat(r.open.end) + e.getText().substring(r.open.end, r.close.start);
      return Te(o);
    }
  }
}
function cc(e, t) {
  if (!e) return !1;
  let n = e,
    r = (n.attributes || []).findIndex(o => o.name.toString() === "style");
  if (r === -1) return !1;
  let i = n.attributes[r];
  return t >= i.value.start && t <= i.value.end;
}
function Zt(e) {
  return mn.create(e.uri.toString(), e.languageId, e.version, e.getText());
}
function fc(e) {
  let t = e.split("/").pop();
  return (t ? t.split("\\").pop() : "") ?? "";
}
function tr() {
  return {
    markup: ["html", "xml", "xsl", "jsx", "js", "pug", "slim", "haml"],
    stylesheet: ["css", "sass", "scss", "less", "sss", "stylus"]
  };
}
var Y,
  ho,
  nc,
  oc,
  Jt,
  mo,
  rc,
  vt,
  ic,
  Xt,
  le = re(() => {
    "use strict";

    Y = ee(require("vscode"));
    Qr();
    Rt();
    qs();
    Gs();
    pe();
    Jt = {
      html: ["!", ".", "}", ":", "*", "$", "]", "/", ">", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      jade: ["!", ".", "}", ":", "*", "$", "]", "/", ">", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      slim: ["!", ".", "}", ":", "*", "$", "]", "/", ">", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      haml: ["!", ".", "}", ":", "*", "$", "]", "/", ">", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      xml: [".", "}", "*", "$", "]", "/", ">", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      xsl: ["!", ".", "}", "*", "$", "/", "]", ">", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      css: [":", "!", "-", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      scss: [":", "!", "-", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      sass: [":", "!", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      less: [":", "!", "-", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      stylus: [":", "!", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      javascriptreact: ["!", ".", "}", "*", "$", "]", "/", ">", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      typescriptreact: ["!", ".", "}", "*", "$", "]", "/", ">", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
    };
    mo = 125, rc = 123, vt = 47, ic = 42;
    Xt = ["text/html", "text/plain", "text/x-template", "text/template", "text/ng-template"];
  });
var Vc = K((F0, Lo) => {
  typeof Object.create == "function" ? Lo.exports = function (t, n) {
    n && (t.super_ = n, t.prototype = Object.create(n.prototype, {
      constructor: {
        value: t,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }
    }));
  } : Lo.exports = function (t, n) {
    if (n) {
      t.super_ = n;
      var r = function () {};
      r.prototype = n.prototype, t.prototype = new r(), t.prototype.constructor = t;
    }
  };
});
var Hc = K((z0, Fo) => {
  try {
    if (jo = require("util"), typeof jo.inherits != "function") throw "";
    Fo.exports = jo.inherits;
  } catch {
    Fo.exports = Vc();
  }
  var jo;
});
var Gc = K((D0, Do) => {
  var Jv = Hc(),
    Wc = require("events").EventEmitter;
  Do.exports = be;
  Do.exports.default = be;
  function be(e) {
    if (!(this instanceof be)) return new be(e);
    Wc.call(this), e = e || {}, this.concurrency = e.concurrency || 1 / 0, this.timeout = e.timeout || 0, this.autostart = e.autostart || !1, this.results = e.results || null, this.pending = 0, this.session = 0, this.running = !1, this.jobs = [], this.timers = {};
  }
  Jv(be, Wc);
  var Xv = ["pop", "shift", "indexOf", "lastIndexOf"];
  Xv.forEach(function (e) {
    be.prototype[e] = function () {
      return Array.prototype[e].apply(this.jobs, arguments);
    };
  });
  be.prototype.slice = function (e, t) {
    return this.jobs = this.jobs.slice(e, t), this;
  };
  be.prototype.reverse = function () {
    return this.jobs.reverse(), this;
  };
  var Yv = ["push", "unshift", "splice"];
  Yv.forEach(function (e) {
    be.prototype[e] = function () {
      var t = Array.prototype[e].apply(this.jobs, arguments);
      return this.autostart && this.start(), t;
    };
  });
  Object.defineProperty(be.prototype, "length", {
    get: function () {
      return this.pending + this.jobs.length;
    }
  });
  be.prototype.start = function (e) {
    if (e && Kv.call(this, e), this.running = !0, this.pending >= this.concurrency) return;
    if (this.jobs.length === 0) {
      this.pending === 0 && zo.call(this);
      return;
    }
    var t = this,
      n = this.jobs.shift(),
      r = !0,
      i = this.session,
      o = null,
      s = !1,
      a = null,
      l = n.hasOwnProperty("timeout") ? n.timeout : this.timeout;
    function u(f, y) {
      r && t.session === i && (r = !1, t.pending--, o !== null && (delete t.timers[o], clearTimeout(o)), f ? t.emit("error", f, n) : s === !1 && (a !== null && (t.results[a] = Array.prototype.slice.call(arguments, 1)), t.emit("success", y, n)), t.session === i && (t.pending === 0 && t.jobs.length === 0 ? zo.call(t) : t.running && t.start()));
    }
    l && (o = setTimeout(function () {
      s = !0, t.listeners("timeout").length > 0 ? t.emit("timeout", u, n) : u();
    }, l), this.timers[o] = o), this.results && (a = this.results.length, this.results[a] = null), this.pending++, t.emit("start", n);
    var c = n(u);
    c && c.then && typeof c.then == "function" && c.then(function (f) {
      return u(null, f);
    }).catch(function (f) {
      return u(f || !0);
    }), this.running && this.jobs.length > 0 && this.start();
  };
  be.prototype.stop = function () {
    this.running = !1;
  };
  be.prototype.end = function (e) {
    Zv.call(this), this.jobs.length = 0, this.pending = 0, zo.call(this, e);
  };
  function Zv() {
    for (var e in this.timers) {
      var t = this.timers[e];
      delete this.timers[e], clearTimeout(t);
    }
  }
  function Kv(e) {
    var t = this;
    this.on("error", n), this.on("end", r);
    function n(i) {
      t.end(i);
    }
    function r(i) {
      t.removeListener("error", n), t.removeListener("end", r), e(i, this.results);
    }
  }
  function zo(e) {
    this.session++, this.running = !1, this.emit("end", e);
  }
});
var Qc = K(pr => {
  "use strict";

  Object.defineProperty(pr, "__esModule", {
    value: !0
  });
  pr.BMP = void 0;
  pr.BMP = {
    validate(e) {
      return e.toString("ascii", 0, 2) === "BM";
    },
    calculate(e) {
      return {
        height: Math.abs(e.readInt32LE(22)),
        width: e.readUInt32LE(18)
      };
    }
  };
});
var Uo = K(hr => {
  "use strict";

  Object.defineProperty(hr, "__esModule", {
    value: !0
  });
  hr.ICO = void 0;
  var ey = 1,
    ty = 6,
    ny = 16;
  function Jc(e, t) {
    let n = e.readUInt8(t);
    return n === 0 ? 256 : n;
  }
  function Xc(e, t) {
    let n = ty + t * ny;
    return {
      height: Jc(e, n + 1),
      width: Jc(e, n)
    };
  }
  hr.ICO = {
    validate(e) {
      let t = e.readUInt16LE(0),
        n = e.readUInt16LE(4);
      return t !== 0 || n === 0 ? !1 : e.readUInt16LE(2) === ey;
    },
    calculate(e) {
      let t = e.readUInt16LE(4),
        n = Xc(e, 0);
      if (t === 1) return n;
      let r = [n];
      for (let o = 1; o < t; o += 1) r.push(Xc(e, o));
      return {
        height: n.height,
        images: r,
        width: n.width
      };
    }
  };
});