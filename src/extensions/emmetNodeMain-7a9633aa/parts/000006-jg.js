function jg(e, t) {
  if (!e.value && e.children.length) return;
  let n = e.value || Bn,
    r = yg(n),
    {
      out: i,
      options: o
    } = t;
  if (r.length === 1) (e.name || e.attributes) && ae(i, " "), ye(n, t);else {
    let s = [],
      a = 0;
    for (let l of r) {
      let u = zg(l);
      s.push(u), u > a && (a = u);
    }
    i.level++;
    for (let l = 0; l < r.length; l++) Ce(i, !0), o.beforeTextLine && ae(i, o.beforeTextLine), ye(r[l], t), o.afterTextLine && (ae(i, " ".repeat(a - s[l])), ae(i, o.afterTextLine));
    i.level--;
  }
}
function Fg(e) {
  return e.name === "class" || e.name === "id";
}
function zg(e) {
  let t = 0;
  for (let n of e) t += typeof n == "string" ? n.length : n.name.length;
  return t;
}
function Dg(e, t, n, r) {
  return !r.parent && t === 0 ? !1 : !Je(e);
}
function Ug(e, t) {
  return Zi(e, t, {
    beforeName: "%",
    beforeAttribute: "(",
    afterAttribute: ")",
    glueAttribute: " ",
    afterTextLine: " |",
    booleanValue: "true",
    selfClose: "/"
  });
}
function Bg(e, t) {
  return Zi(e, t, {
    beforeAttribute: " ",
    glueAttribute: " ",
    beforeTextLine: "| ",
    selfClose: "/"
  });
}
function Mg(e, t) {
  return Zi(e, t, {
    beforeAttribute: "(",
    afterAttribute: ")",
    glueAttribute: ", ",
    beforeTextLine: "| ",
    selfClose: t.options["output.selfClosingStyle"] === "xml" ? "/" : ""
  });
}
function Ki(e, t) {
  let n;
  if (typeof e == "string") {
    let r = Object.assign({}, t);
    t.options["jsx.enabled"] && (r.jsx = !0), t.options["markup.href"] && (r.href = !0), e = Ql(e, r), n = t.text, t.text = void 0;
  }
  return e = Mm(e, t), Um(e, Vg, t), t.text = n ?? t.text, e;
}
function eo(e, t) {
  return (qg[t.syntax] || Su)(e, t);
}
function Vg(e, t, n) {
  Jm(e, t, n), Fm(e, n), ng(e, t, n), n.syntax === "xsl" && lg(e), n.type === "markup" && vg(e), n.options["bem.enabled"] && pg(e, t, n);
}
function Gg(e, t) {
  let n = t.match(Hg);
  if (n) {
    let r = {},
      i = n[2] ? n[2].split("|").map(Xg) : [];
    for (let o of i) for (let s of o) Zg(s, r);
    return {
      type: Re.Property,
      key: e,
      property: n[1],
      value: i,
      keywords: r,
      dependencies: []
    };
  }
  return {
    type: Re.Raw,
    key: e,
    value: t
  };
}
function Qg(e) {
  e = e.slice().sort(Jg);
  let t = [],
    n;
  for (let r of e.filter(Yg)) {
    for (; t.length;) {
      if (n = t[t.length - 1], r.property.startsWith(n.property) && r.property.charCodeAt(n.property.length) === 45) {
        n.dependencies.push(r), t.push(r);
        break;
      }
      t.pop();
    }
    t.length || t.push(r);
  }
  return e;
}
function Jg(e, t) {
  return e.key === t.key ? 0 : e.key < t.key ? -1 : 1;
}
function Xg(e) {
  return tu(e.trim(), Wg)[0].value;
}
function Yg(e) {
  return e.type === Re.Property;
}
function Zg(e, t) {
  for (let n of e.value) if (n.type === "Literal") t[n.value] = n;else if (n.type === "FunctionCall") t[n.name] = n;else if (n.type === "Field") {
    let r = n.name.trim();
    r && (t[r] = {
      type: "Literal",
      value: r
    });
  }
}
function Kg(e, t, n = !1) {
  if (e = e.toLowerCase(), t = t.toLowerCase(), e === t) return 1;
  if (!e || !t || e.charCodeAt(0) !== t.charCodeAt(0)) return 0;
  let r = e.length,
    i = t.length;
  if (!n && r > i) return 0;
  let o = Math.min(r, i),
    s = Math.max(r, i),
    a = 1,
    l = 1,
    u = s,
    c = 0,
    f = 0,
    y = !1,
    g = !1;
  for (; a < r;) {
    for (c = e.charCodeAt(a), y = !1, g = !1; l < i;) {
      if (f = t.charCodeAt(l), c === f) {
        y = !0, u += s - (g ? a : l);
        break;
      }
      g = f === 45, l++;
    }
    if (!y) {
      if (!n) return 0;
      break;
    }
    a++;
  }
  let R = a / s,
    P = s - o,
    I = Pl(s) - Pl(P);
  return u * R / I;
}
function Pl(e) {
  return e * (e + 1) / 2;
}
function Au(e, t) {
  return !e.r && !e.g && !e.b && !e.a ? "transparent" : e.a === 1 ? eb(e, t) : tb(e);
}
function eb(e, t) {
  let n = t && Ri(e.r) && Ri(e.g) && Ri(e.b) ? nb : rb;
  return "#" + n(e.r) + n(e.g) + n(e.b);
}
function tb(e) {
  let t = [e.r, e.g, e.b];
  return e.a !== 1 && t.push(Cu(e.a, 8)), `${t.length === 3 ? "rgb" : "rgba"}(${t.join(", ")})`;
}
function Cu(e, t = 4) {
  return e.toFixed(t).replace(/\.?0+$/, "");
}
function Ri(e) {
  return !(e % 17);
}
function nb(e) {
  return (e >> 4).toString(16);
}
function rb(e) {
  return ib(e.toString(16), 2);
}
function ib(e, t) {
  for (; e.length < t;) e = "0" + e;
  return e;
}
function to(e, t) {
  var n;
  let r = iu(t.options),
    i = t.options["output.format"];
  ((n = t.context) === null || n === void 0 ? void 0 : n.name) === _n.Section && (e = e.filter(o => o.snippet));
  for (let o = 0; o < e.length; o++) i && o !== 0 && Ce(r, !0), ob(e[o], r, t);
  return r.value;
}
function ob(e, t, n) {
  let r = n.options["stylesheet.json"];
  if (e.name) {
    let i = r ? lb(e.name) : e.name;
    G(t, i + n.options["stylesheet.between"]), e.value.length ? sb(e, t, n) : Xi(t, 0, ""), r ? ae(t, ",") : (Il(e, t, !0), ae(t, n.options["stylesheet.after"]));
  } else {
    for (let i of e.value) for (let o of i.value) Pu(o, t, n);
    Il(e, t, e.value.length > 0);
  }
}
function sb(e, t, n) {
  let r = n.options["stylesheet.json"],
    i = r ? ab(e) : null;
  if (i && (!i.unit || i.unit === "px")) ae(t, String(i.value));else {
    let o = ub(n);
    r && ae(t, o);
    for (let s = 0; s < e.value.length; s++) s !== 0 && ae(t, ", "), Nu(e.value[s], t, n);
    r && ae(t, o);
  }
}
function Il(e, t, n) {
  e.important && (n && ae(t, " "), ae(t, "!important"));
}
function Nu(e, t, n) {
  for (let r = 0, i = -1; r < e.value.length; r++) {
    let o = e.value[r];
    r !== 0 && (o.type !== "Field" || o.start !== i) && ae(t, " "), Pu(o, t, n), i = o.end;
  }
}
function Pu(e, t, n) {
  if (e.type === "ColorValue") ae(t, Au(e, n.options["stylesheet.shortHex"]));else if (e.type === "Literal" || e.type === "CustomProperty") G(t, e.value);else if (e.type === "NumberValue") G(t, Cu(e.value, 4) + e.unit);else if (e.type === "StringValue") {
    let r = e.quote === "double" ? '"' : "'";
    G(t, r + e.value + r);
  } else if (e.type === "Field") Xi(t, e.index, e.name);else if (e.type === "FunctionCall") {
    ae(t, e.name + "(");
    for (let r = 0; r < e.arguments.length; r++) r && ae(t, ", "), Nu(e.arguments[r], t, n);
    ae(t, ")");
  }
}
function ab(e) {
  if (e.value.length === 1) {
    let t = e.value[0];
    if (t.value.length === 1 && t.value[0].type === "NumberValue") return t.value[0];
  }
}
function lb(e) {
  return e.replace(/\-(\w)/g, (t, n) => n.toUpperCase());
}
function ub(e) {
  return e.options["stylesheet.jsonDoubleQuotes"] ? '"' : "'";
}
function no(e, t) {
  var n;
  let r = ((n = t.cache) === null || n === void 0 ? void 0 : n.stylesheetSnippets) || cb(t.snippets),
    i = [];
  t.cache && (t.cache.stylesheetSnippets = r), typeof e == "string" && (e = tu(e, {
    value: Ru(t)
  }));
  let o = vb(r, t);
  for (let s of e) {
    let a = fb(s, o, t);
    a && i.push(a);
  }
  return i;
}
function cb(e) {
  let t = [];
  for (let n of Object.keys(e)) t.push(Gg(n, e[n]));
  return Qg(t);
}
function fb(e, t, n) {
  if (!db(e, n)) {
    let r = n.options["stylesheet.fuzzySearchMinScore"];
    if (Ru(n)) {
      let i = n.context.name,
        o = t.find(s => s.type === Re.Property && s.property === i);
      Iu(e, n, o, r), e.snippet = o;
    } else if (e.name) {
      let i = Nn(e.name, t, r, !0);
      if (e.snippet = i, i) {
        let o = i.type === Re.Property ? pb(e, i, n) : hb(e, i);
        if (o) e = o;else if (n.options["stylesheet.strictMatch"]) return null;
      }
    }
  }
  return (e.name || n.context) && bb(e, n), e;
}
function db(e, t) {
  let n = null,
    r = e.value.length === 1 ? e.value[0] : null;
  if (r && r.value.length === 1) {
    let i = r.value[0];
    i.type === "FunctionCall" && i.name === Ol && (n = i);
  }
  return n || e.name === Ol ? (n ? n = Object.assign(Object.assign({}, n), {
    name: "linear-gradient"
  }) : n = {
    type: "FunctionCall",
    name: "linear-gradient",
    arguments: [Ln(Qe(0, ""))]
  }, t.context || (e.name = "background-image"), e.value = [Ln(n)], !0) : !1;
}
function pb(e, t, n) {
  let r = e.name,
    i = gb(r, t.key);
  if (i) {
    if (e.value.length) return null;
    let o = Ui(i, n, t);
    if (!o) return null;
    e.value.push(Ln(o));
  }
  if (e.name = t.property, e.value.length) Iu(e, n, t);else if (t.value.length) {
    let o = t.value[0];
    e.value = t.value.length === 1 || o.some(Ou) ? o : o.map(s => $u(s, n));
  }
  return e;
}
function Iu(e, t, n, r) {
  for (let i of e.value) {
    let o = [];
    for (let s of i.value) if (s.type === "Literal") o.push(Ui(s.value, t, n, r) || s);else if (s.type === "FunctionCall") {
      let a = Ui(s.name, t, n, r);
      a && a.type === "FunctionCall" ? o.push(Object.assign(Object.assign({}, a), {
        arguments: s.arguments.concat(a.arguments.slice(s.arguments.length))
      })) : o.push(s);
    } else o.push(s);
    i.value = o;
  }
}
function hb(e, t) {
  let n = 0,
    r,
    i = /\$\{(\d+)(:[^}]+)?\}/g,
    o = e.value[0],
    s = [];
  for (; r = i.exec(t.value);) n !== r.index && s.push(ht(t.value.slice(n, r.index))), n = r.index + r[0].length, o && o.value.length ? s.push(o.value.shift()) : s.push(Qe(Number(r[1]), r[2] ? r[2].slice(1) : ""));
  let a = t.value.slice(n);
  return a && s.push(ht(a)), e.name = void 0, e.value = [Ln(...s)], e;
}
function Nn(e, t, n = 0, r = !1) {
  let i = null,
    o = 0;
  for (let s of t) {
    let a = Kg(e, mb(s), r);
    if (a === 1) return s;
    a && a >= o && (o = a, i = s);
  }
  return o >= n ? i : null;
}
function mb(e) {
  return typeof e == "string" ? e : e.key;
}
function gb(e, t) {
  for (let n = 0, r = 0; n < e.length; n++) {
    if (r = t.indexOf(e[n], r), r === -1) return e.slice(n);
    r++;
  }
  return "";
}
function Ui(e, t, n, r) {
  let i;
  if (n) {
    if (i = Nn(e, Object.keys(n.keywords), r)) return n.keywords[i];
    for (let o of n.dependencies) if (i = Nn(e, Object.keys(o.keywords), r)) return o.keywords[i];
  }
  return (i = Nn(e, t.options["stylesheet.keywords"], r)) ? ht(i) : null;
}
function bb(e, t) {
  let n = t.options["stylesheet.unitAliases"],
    r = t.options["stylesheet.unitless"];
  for (let i of e.value) for (let o of i.value) o.type === "NumberValue" && (o.unit ? o.unit = n[o.unit] || o.unit : o.value !== 0 && !r.includes(e.name) && (o.unit = o.rawValue.includes(".") ? t.options["stylesheet.floatUnit"] : t.options["stylesheet.intUnit"]));
}
function Ln(...e) {
  return {
    type: "CSSValue",
    value: e
  };
}
function ht(e) {
  return {
    type: "Literal",
    value: e
  };
}
function Qe(e, t) {
  return {
    type: "Field",
    index: e,
    name: t
  };
}
function Ou(e) {
  for (let t of e.value) if (t.type === "Field" || t.type === "FunctionCall" && t.arguments.some(Ou)) return !0;
  return !1;
}
function $u(e, t, n = {
  index: 1
}) {
  let r = [];
  for (let i of e.value) switch (i.type) {
    case "ColorValue":
      r.push(Qe(n.index++, Au(i, t.options["stylesheet.shortHex"])));
      break;
    case "Literal":
      r.push(Qe(n.index++, i.value));
      break;
    case "NumberValue":
      r.push(Qe(n.index++, `${i.value}${i.unit}`));
      break;
    case "StringValue":
      let o = i.quote === "single" ? "'" : '"';
      r.push(Qe(n.index++, o + i.value + o));
      break;
    case "FunctionCall":
      r.push(Qe(n.index++, i.name), ht("("));
      for (let s = 0, a = i.arguments.length; s < a; s++) r = r.concat($u(i.arguments[s], t, n).value), s !== a - 1 && r.push(ht(", "));
      r.push(ht(")"));
      break;
    default:
      r.push(i);
  }
  return Object.assign(Object.assign({}, e), {
    value: r
  });
}
function Ru(e) {
  return e.context ? e.context.name === _n.Value || !e.context.name.startsWith("@@") : !1;
}
function vb(e, t) {
  if (t.context) {
    if (t.context.name === _n.Section) return e.filter(n => n.type === Re.Raw);
    if (t.context.name === _n.Property) return e.filter(n => n.type === Re.Property);
  }
  return e;
}
function Cn(e) {
  let t = {};
  return Object.keys(e).forEach(n => {
    for (let r of n.split("|")) t[r] = e[n];
  }), t;
}
function Vt(e = {}, t = {}) {
  let n = e.type || "markup",
    r = e.syntax || Eb[n];
  return Object.assign(Object.assign(Object.assign({}, _u), e), {
    type: n,
    syntax: r,
    variables: _i(n, r, "variables", e, t),
    snippets: _i(n, r, "snippets", e, t),
    options: _i(n, r, "options", e, t)
  });
}
function _i(e, t, n, r, i = {}) {
  let o = $l[e],
    s = i[e],
    a = $l[t],
    l = i[t];
  return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, _u[n]), o && o[n]), a && a[n]), s && s[n]), l && l[n]), r[n]);
}
function Lu(e, t = 0) {
  return {
    text: e,
    start: t,
    pos: e.length
  };
}
function _e(e) {
  return e.pos === e.start;
}
function Mt(e, t = 0) {
  return e.text.charCodeAt(e.pos - 1 + t);
}
function Rl(e) {
  if (!_e(e)) return e.text.charCodeAt(--e.pos);
}
function ge(e, t) {
  if (_e(e)) return !1;
  let n = typeof t == "function" ? t(Mt(e)) : t === Mt(e);
  return n && e.pos--, !!n;
}
function ju(e, t) {
  let n = e.pos;
  for (; ge(e, t););
  return e.pos < n;
}
function ro(e) {
  return e === qt.SingleQuote || e === qt.DoubleQuote;
}
function Ab(e) {
  let t = e.pos,
    n = Rl(e);
  if (ro(n)) {
    for (; !_e(e);) if (Rl(e) === n && Mt(e) !== qt.Escape) return !0;
  }
  return e.pos = t, !1;
}
function Cb(e) {
  let t = e.pos;
  if (!ge(e, de.AngleRight)) return !1;
  let n = !1;
  for (ge(e, de.Slash); !_e(e);) {
    if (ju(e, Bi), jn(e)) {
      if (ge(e, de.Slash)) {
        n = ge(e, de.AngleLeft);
        break;
      } else if (ge(e, de.AngleLeft)) {
        n = !0;
        break;
      } else {
        if (ge(e, Bi)) continue;
        if (ge(e, de.Equals)) {
          if (jn(e)) continue;
          break;
        } else if (zu(e)) {
          n = !0;
          break;
        }
      }
      break;
    }
    if (!Nb(e)) break;
  }
  return e.pos = t, n;
}
function Nb(e) {
  return Pb(e) || zu(e);
}
function Pb(e) {
  let t = e.pos;
  return Ab(e) && ge(e, de.Equals) && jn(e) ? !0 : (e.pos = t, !1);
}
function zu(e) {
  let t = e.pos,
    n = [];
  for (; !_e(e);) {
    let r = Mt(e);
    if (Lb(r)) n.push(r);else if (_b(r)) {
      if (n.pop() !== Fu[r]) break;
    } else if (!Rb(r)) break;
    e.pos--;
  }
  return t !== e.pos && ge(e, de.Equals) && jn(e) ? !0 : (e.pos = t, !1);
}
function jn(e) {
  return ju(e, Ib);
}
function Ib(e) {
  return e === de.Colon || e === de.Dash || Ob(e) || $b(e);
}
function Ob(e) {
  return e &= -33, e >= 65 && e <= 90;
}
function $b(e) {
  return e > 47 && e < 58;
}
function Bi(e) {
  return e === de.Space || e === de.Tab;
}
function Rb(e) {
  return !isNaN(e) && e !== de.Equals && !Bi(e) && !ro(e);
}
function _b(e) {
  return e === W.CurlyL || e === W.RoundL || e === W.SquareL;
}
function Lb(e) {
  return e === W.CurlyR || e === W.RoundR || e === W.SquareR;
}
function io(e, t = e.length, n = {}) {
  let r = Object.assign(Object.assign({}, Fb), n);
  t = Math.min(e.length, Math.max(0, t ?? e.length)), r.lookAhead && (t = zb(e, t, r));
  let i,
    o = Db(e, t, r.prefix || "");
  if (o === -1) return;
  let s = Lu(e, o);
  s.pos = t;
  let a = [];
  for (; !_e(s);) {
    if (i = Mt(s), a.includes(W.CurlyR)) {
      if (i === W.CurlyR) {
        a.push(i), s.pos--;
        continue;
      }
      if (i !== W.CurlyL) {
        s.pos--;
        continue;
      }
    }
    if (Uu(i, r.type)) a.push(i);else if (Mb(i, r.type)) {
      if (a.pop() !== Fu[i]) break;
    } else if (a.includes(W.SquareR) || a.includes(W.CurlyR)) {
      s.pos--;
      continue;
    } else if (Cb(s) || !Bb(i)) break;
    s.pos--;
  }
  if (!a.length && s.pos !== t) {
    let l = e.slice(s.pos, t).replace(/^[*+>^]+/, "");
    return {
      abbreviation: l,
      location: t - l.length,
      start: n.prefix ? o - n.prefix.length : t - l.length,
      end: t
    };
  }
}
function zb(e, t, n) {
  for (ro(e.charCodeAt(t)) && t++; Uu(e.charCodeAt(t), n.type);) t++;
  return t;
}
function Db(e, t, n) {
  if (!n) return 0;
  let r = Lu(e),
    i = n.split("").map(Du);
  r.pos = t;
  let o;
  for (; !_e(r);) if (!(_l(r, W.SquareR, W.SquareL) || _l(r, W.CurlyR, W.CurlyL))) {
    if (o = r.pos, Ub(r, i)) return o;
    r.pos--;
  }
  return -1;
}
function _l(e, t, n) {
  let r = e.pos;
  if (ge(e, t)) for (; !_e(e);) {
    if (ge(e, n)) return !0;
    e.pos--;
  }
  return e.pos = r, !1;
}
function Ub(e, t) {
  let n = e.pos,
    r = !1;
  for (let i = t.length - 1; i >= 0 && !_e(e) && ge(e, t[i]); i--) r = i === 0;
  return r || (e.pos = n), r;
}
function Bb(e) {
  return e > 64 && e < 91 || e > 96 && e < 123 || e > 47 && e < 58 || jb.includes(e);
}
function Mb(e, t) {
  return e === W.RoundL || t === "markup" && (e === W.SquareL || e === W.CurlyL);
}
function Uu(e, t) {
  return e === W.RoundR || t === "markup" && (e === W.SquareR || e === W.CurlyR);
}
function Ht(e, t) {
  let n = Vt(t);
  return n.type === "stylesheet" ? Vb(e, n) : qb(e, n);
}
function qb(e, t) {
  return eo(Ki(e, t), t);
}
function Vb(e, t) {
  return to(no(e, t), t);
}