function Fl(e) {
  let t = e.pos;
  if (ce(e, Oh)) {
    let n = 0;
    for (; Oe(e);) {
      let r = Vi(e);
      if (xe(r, "expression")) if (r.open) n++;else if (n) n--;else break;
    }
    return e.start = t, !0;
  }
  return !1;
}
function zl(e) {
  let t = e.start,
    n = e.pos;
  return xe(e.tokens[t], "expression", !0) && t++, xe(e.tokens[n - 1], "expression", !1) && n--, dt(e, t, n);
}
function xe(e, t, n) {
  return !!(e && e.type === "Bracket" && (!t || e.context === t) && (n == null || e.open === n));
}
function $e(e, t) {
  return !!(e && e.type === "Operator" && (!t || e.operator === t));
}
function In(e, t) {
  return !!(e && e.type === "Quote" && (t == null || e.single === t));
}
function Dl(e) {
  return !!(e && e.type === "WhiteSpace");
}
function Th(e) {
  return $e(e, "equal");
}
function On(e) {
  return !!(e && e.type === "Repeater");
}
function Ah(e) {
  return e.type === "Literal";
}
function fl(e) {
  if (Ah(e)) {
    let t = e.value.charCodeAt(0);
    return t >= 65 && t <= 90;
  }
  return !1;
}
function Ch(e) {
  return e.type === "Literal" || e.type === "RepeaterNumber" || e.type === "RepeaterPlaceholder";
}
function Nh(e) {
  return $e(e, "class");
}
function Ph(e) {
  return xe(e, "attribute", !0);
}
function Ih(e) {
  return xe(e, "attribute", !1);
}
function Oh(e) {
  return xe(e, "expression", !0);
}
function $h(e) {
  return xe(e, "group", !0);
}
function Rh(e) {
  return {
    type: "Literal",
    value: e
  };
}
function Pi(e) {
  return !e.name && !e.value && !e.attributes;
}
function _h(e) {
  return $e(e, "child");
}
function Lh(e) {
  return $e(e, "sibling");
}
function dl(e) {
  return $e(e, "climb");
}
function jh(e) {
  return $e(e, "close");
}
function Fh(e) {
  return e.eat(U.Escape) ? (e.start = e.pos, e.eof() || e.pos++, !0) : !1;
}
function zh(e) {
  let t = new Pn(e),
    n = [],
    r = {
      group: 0,
      attribute: 0,
      expression: 0,
      quote: 0
    },
    i = 0,
    o;
  for (; !t.eof();) if (i = t.peek(), o = Dh(t, r), o) n.push(o), o.type === "Quote" ? r.quote = i === r.quote ? 0 : i : o.type === "Bracket" && (r[o.context] += o.open ? 1 : -1);else throw t.error("Unexpected character");
  return n;
}
function Dh(e, t) {
  return Qh(e, t) || Wh(e) || Gh(e) || Hh(e) || Bh(e) || Uh(e, t) || Vh(e) || Mh(e) || qh(e);
}
function Uh(e, t) {
  let n = e.pos,
    r = t.expression,
    i = "";
  for (; !e.eof();) {
    if (Fh(e)) {
      i += e.current();
      continue;
    }
    let o = e.peek();
    if (o === U.Slash && !t.quote && !t.expression && !t.attribute) {
      let s = e.string.charCodeAt(e.pos - 1),
        a = e.string.charCodeAt(e.pos + 1);
      if (ke(s) && ke(a)) {
        i += e.string[e.pos++];
        continue;
      }
    }
    if (o === t.quote || o === U.Dollar || Jh(o, t)) break;
    if (r) {
      if (o === U.CurlyBracketOpen) t.expression++;else if (o === U.CurlyBracketClose) if (t.expression > r) t.expression--;else break;
    } else if (!t.quote && (!t.attribute && !Kh(o) || Xh(o, t) || Yh(o, t) || qi(o) || Ul(o))) break;
    i += e.string[e.pos++];
  }
  if (n !== e.pos) return e.start = n, {
    type: "Literal",
    value: i,
    start: n,
    end: e.pos
  };
}
function Bh(e) {
  let t = e.pos;
  if (e.eatWhile(Mi)) return {
    type: "WhiteSpace",
    start: t,
    end: e.pos,
    value: e.substring(t, e.pos)
  };
}
function Mh(e) {
  let t = e.peek();
  if (qi(t)) return {
    type: "Quote",
    single: t === U.SingleQuote,
    start: e.pos++,
    end: e.pos
  };
}
function qh(e) {
  let t = e.peek(),
    n = Ul(t);
  if (n) return {
    type: "Bracket",
    open: Zh(t),
    context: n,
    start: e.pos++,
    end: e.pos
  };
}
function Vh(e) {
  let t = Bl(e.peek());
  if (t) return {
    type: "Operator",
    operator: t,
    start: e.pos++,
    end: e.pos
  };
}
function Hh(e) {
  let t = e.pos;
  if (e.eat(U.Asterisk)) {
    e.start = e.pos;
    let n = 1,
      r = !1;
    return e.eatWhile(ke) ? n = Number(e.current()) : r = !0, {
      type: "Repeater",
      count: n,
      value: 0,
      implicit: r,
      start: t,
      end: e.pos
    };
  }
}
function Wh(e) {
  let t = e.pos;
  if (e.eat(U.Dollar) && e.eat(U.Hash)) return {
    type: "RepeaterPlaceholder",
    value: void 0,
    start: t,
    end: e.pos
  };
  e.pos = t;
}
function Gh(e) {
  let t = e.pos;
  if (e.eatWhile(U.Dollar)) {
    let n = e.pos - t,
      r = !1,
      i = 1,
      o = 0;
    if (e.eat(U.At)) {
      for (; e.eat(U.Climb);) o++;
      r = e.eat(U.Dash), e.start = e.pos, e.eatWhile(ke) && (i = Number(e.current()));
    }
    return e.start = t, {
      type: "RepeaterNumber",
      size: n,
      reverse: r,
      base: i,
      parent: o,
      start: t,
      end: e.pos
    };
  }
}
function Qh(e, t) {
  let n = e.pos;
  if ((t.expression || t.attribute) && e.eat(U.Dollar) && e.eat(U.CurlyBracketOpen)) {
    e.start = e.pos;
    let r,
      i = "";
    if (e.eatWhile(ke) ? (r = Number(e.current()), i = e.eat(U.Colon) ? pl(e) : "") : Fn(e.peek()) && (i = pl(e)), e.eat(U.CurlyBracketClose)) return {
      type: "Field",
      index: r,
      name: i,
      start: n,
      end: e.pos
    };
    throw e.error("Expecting }");
  }
  e.pos = n;
}
function pl(e) {
  let t = [];
  for (e.start = e.pos; !e.eof();) if (e.eat(U.CurlyBracketOpen)) t.push(e.pos);else if (e.eat(U.CurlyBracketClose)) {
    if (!t.length) {
      e.pos--;
      break;
    }
    t.pop();
  } else e.pos++;
  if (t.length) throw e.pos = t.pop(), e.error("Expecting }");
  return e.current();
}
function Jh(e, t) {
  let n = Bl(e);
  return !n || t.quote || t.expression ? !1 : !t.attribute || n === "equal";
}
function Xh(e, t) {
  return Mi(e) && !t.expression;
}
function Yh(e, t) {
  return e === U.Asterisk && !t.attribute && !t.expression;
}
function Ul(e) {
  if (e === U.RoundBracketOpen || e === U.RoundBracketClose) return "group";
  if (e === U.SquareBracketOpen || e === U.SquareBracketClose) return "attribute";
  if (e === U.CurlyBracketOpen || e === U.CurlyBracketClose) return "expression";
}
function Bl(e) {
  return e === U.Child && "child" || e === U.Sibling && "sibling" || e === U.Climb && "climb" || e === U.Dot && "class" || e === U.Hash && "id" || e === U.Slash && "close" || e === U.Equals && "equal" || void 0;
}
function Zh(e) {
  return e === U.CurlyBracketOpen || e === U.SquareBracketOpen || e === U.RoundBracketOpen;
}
function Kh(e) {
  return Ll(e) || mh(e) || e === U.Dash || e === U.Colon || e === U.Excl;
}
function Ml(e, t) {
  if (!hl[e.type]) throw new Error(`Unknown token ${e.type}`);
  return hl[e.type](e, t);
}
function rm(e, t = {}) {
  let n = !1,
    r;
  t.text && (Array.isArray(t.text) ? r = t.text.filter(o => o.trim()) : r = t.text);
  let i = {
    type: "Abbreviation",
    children: ji(e, {
      inserted: !1,
      repeaters: [],
      text: t.text,
      cleanText: r,
      repeatGuard: t.maxRepeat || Number.POSITIVE_INFINITY,
      getText(o) {
        var s;
        n = !0;
        let a;
        if (Array.isArray(t.text)) {
          if (o !== void 0 && o >= 0 && o < r.length) return r[o];
          a = o !== void 0 ? t.text[o] : t.text.join(`
`);
        } else a = (s = t.text) !== null && s !== void 0 ? s : "";
        return a;
      },
      getVariable(o) {
        let s = t.variables && t.variables[o];
        return s ?? o;
      }
    })
  };
  if (t.text != null && !n) {
    let o = Wi(mt(i.children));
    if (o) {
      let s = Array.isArray(t.text) ? t.text.join(`
`) : t.text;
      Gl(o, s), o.name === "a" && t.href && om(o, s);
    }
  }
  return i;
}
function ql(e, t) {
  let n = [];
  if (e.repeat) {
    let r = e.repeat,
      i = Object.assign({}, r);
    i.count = i.implicit && Array.isArray(t.text) ? t.cleanText.length : i.count || 1;
    let o;
    t.repeaters.push(i);
    for (let s = 0; s < i.count; s++) {
      if (i.value = s, e.repeat = i, o = gl(e) ? ji(e, t) : ml(e, t), i.implicit && !t.inserted) {
        let a = mt(o),
          l = a && Wi(a);
        l && Gl(l, t.getText(i.value));
      }
      if (n = n.concat(o), --t.repeatGuard <= 0) break;
    }
    t.repeaters.pop(), e.repeat = r, i.implicit && (t.inserted = !0);
  } else n = n.concat(gl(e) ? ji(e, t) : ml(e, t));
  return n;
}
function ml(e, t) {
  let n = [],
    r = {
      type: "AbbreviationNode",
      name: e.name && Vl(e.name, t),
      value: e.value && Hl(e.value, t),
      attributes: void 0,
      children: n,
      repeat: e.repeat && Object.assign({}, e.repeat),
      selfClosing: e.selfClose
    },
    i = [r];
  for (let o of e.elements) n = n.concat(ql(o, t));
  if (e.attributes) {
    r.attributes = [];
    for (let o of e.attributes) r.attributes.push(im(o, t));
  }
  return !r.name && !r.attributes && r.value && !r.value.some(Wl) ? i = i.concat(n) : r.children = n, i;
}
function ji(e, t) {
  let n = [];
  for (let r of e.elements) n = n.concat(ql(r, t));
  return e.repeat && (n = sm(n, e.repeat)), n;
}
function im(e, t) {
  let n = !1,
    r = !1,
    i = e.expression ? "expression" : "raw",
    o,
    s = e.name && Vl(e.name, t);
  if (s && s[0] === "!" && (n = !0), s && s[s.length - 1] === "." && (r = !0), e.value) {
    let a = e.value.slice();
    if (In(a[0])) {
      let l = a.shift();
      a.length && mt(a).type === l.type && a.pop(), i = l.single ? "singleQuote" : "doubleQuote";
    } else xe(a[0], "expression", !0) && (i = "expression", a.shift(), xe(mt(a), "expression", !1) && a.pop());
    o = Hl(a, t);
  }
  return {
    name: r || n ? s.slice(n ? 1 : 0, r ? -1 : void 0) : s,
    value: o,
    boolean: r,
    implied: n,
    valueType: i,
    multiple: e.multiple
  };
}
function Vl(e, t) {
  let n = "";
  for (let r = 0; r < e.length; r++) n += Ml(e[r], t);
  return n;
}
function Hl(e, t) {
  let n = [],
    r = "";
  for (let i = 0, o; i < e.length; i++) o = e[i], Wl(o) ? (r && (n.push(r), r = ""), n.push(o)) : r += Ml(o, t);
  return r && n.push(r), n;
}
function gl(e) {
  return e.type === "TokenGroup";
}
function Wl(e) {
  return typeof e == "object" && e.type === "Field" && e.index != null;
}
function mt(e) {
  return e[e.length - 1];
}
function Wi(e) {
  return e.children.length ? Wi(mt(e.children)) : e;
}
function Gl(e, t) {
  e.value ? typeof mt(e.value) == "string" ? e.value[e.value.length - 1] += t : e.value.push(t) : e.value = [t];
}
function om(e, t) {
  var n;
  let r = "";
  tm.test(t) ? (r = t, !/\w+:/.test(r) && !r.startsWith("//") && (r = `http://${r}`)) : nm.test(t) && (r = `mailto:${t}`);
  let i = (n = e.attributes) === null || n === void 0 ? void 0 : n.find(o => o.name === "href");
  i ? i.value || (i.value = [r]) : (e.attributes || (e.attributes = []), e.attributes.push({
    name: "href",
    value: [r],
    valueType: "doubleQuote"
  }));
}
function sm(e, t) {
  for (let n of e) n.repeat || (n.repeat = Object.assign({}, t));
  return e;
}
function Ql(e, t) {
  try {
    let n = typeof e == "string" ? zh(e) : e;
    return rm(vh(n, t), t);
  } catch (n) {
    throw n instanceof Ut && typeof e == "string" && (n.message += `
${e}
${"-".repeat(n.pos)}^`), n;
  }
}
function am(e, t) {
  let n = 0,
    r,
    i = new Pn(e),
    o = [];
  for (; !i.eof();) {
    if (r = lm(i, n === 0 && !t), !r) throw i.error("Unexpected character");
    if (r.type === "Bracket" && (!n && r.open && Em(i, o), n += r.open ? 1 : -1, n < 0)) throw i.error("Unexpected bracket", r.start);
    o.push(r), Sm(r) && (r = Jl(i)) && o.push(r);
  }
  return o;
}
function lm(e, t) {
  return um(e) || mm(e) || fm(e) || pm(e) || dm(e) || gm(e) || Jl(e) || hm(e) || cm(e, t);
}
function um(e) {
  let t = e.pos;
  if (e.eat(V.Dollar) && e.eat(V.CurlyBracketOpen)) {
    e.start = e.pos;
    let n,
      r = "";
    if (e.eatWhile(ke) ? (n = Number(e.current()), r = e.eat(V.Colon) ? bl(e) : "") : Fn(e.peek()) && (r = bl(e)), e.eat(V.CurlyBracketClose)) return {
      type: "Field",
      index: n,
      name: r,
      start: t,
      end: e.pos
    };
    throw e.error("Expecting }");
  }
  e.pos = t;
}
function bl(e) {
  let t = [];
  for (e.start = e.pos; !e.eof();) if (e.eat(V.CurlyBracketOpen)) t.push(e.pos);else if (e.eat(V.CurlyBracketClose)) {
    if (!t.length) {
      e.pos--;
      break;
    }
    t.pop();
  } else e.pos++;
  if (t.length) throw e.pos = t.pop(), e.error("Expecting }");
  return e.current();
}
function cm(e, t) {
  let n = e.pos;
  if (e.eat(vm) ? e.eatWhile(n ? Fi : Oi) : e.eat(zn) ? e.eatWhile(t ? Oi : Fi) : (e.eat(V.Dot), e.eatWhile(Oi)), n !== e.pos) return e.start = n, Gi(e, e.start = n);
}
function Gi(e, t = e.start, n = e.pos) {
  return {
    type: "Literal",
    value: e.substring(t, n),
    start: t,
    end: n
  };
}
function fm(e) {
  let t = e.pos;
  if (bm(e)) {
    e.start = t;
    let n = e.current();
    return e.start = e.pos, e.eat(V.Percent) || e.eatWhile(zn), {
      type: "NumberValue",
      value: Number(n),
      rawValue: n,
      unit: e.current(),
      start: t,
      end: e.pos
    };
  }
}
function dm(e) {
  let t = e.peek(),
    n = e.pos,
    r = !1;
  if (qi(t)) {
    for (e.pos++; !e.eof();) if (e.eat(t)) {
      r = !0;
      break;
    } else e.pos++;
    return e.start = n, {
      type: "StringValue",
      value: e.substring(n + 1, e.pos - (r ? 1 : 0)),
      quote: t === V.SingleQuote ? "single" : "double",
      start: n,
      end: e.pos
    };
  }
}
function pm(e) {
  let t = e.pos;
  if (e.eat(V.Hash)) {
    let n = e.pos,
      r = "",
      i = "";
    if (e.eatWhile(xm) ? (r = e.substring(n, e.pos), i = Ii(e)) : e.eat(V.Transparent) ? (r = "0", i = Ii(e) || "0") : i = Ii(e), r || i || e.eof()) {
      let {
        r: o,
        g: s,
        b: a,
        a: l
      } = km(r, i);
      return {
        type: "ColorValue",
        r: o,
        g: s,
        b: a,
        a: l,
        raw: e.substring(t + 1, e.pos),
        start: t,
        end: e.pos
      };
    } else return Gi(e, t);
  }
  e.pos = t;
}
function Ii(e) {
  let t = e.pos;
  return e.eat(V.Dot) ? (e.start = t, e.eatWhile(ke) ? e.current() : "1") : "";
}
function hm(e) {
  let t = e.pos;
  if (e.eatWhile(Mi)) return {
    type: "WhiteSpace",
    start: t,
    end: e.pos
  };
}
function mm(e) {
  let t = e.pos;
  if (e.eat(V.Dash) && e.eat(V.Dash)) return e.start = t, e.eatWhile(Fi), {
    type: "CustomProperty",
    value: e.current(),
    start: t,
    end: e.pos
  };
  e.pos = t;
}
function gm(e) {
  let t = e.peek();
  if (wm(t)) return {
    type: "Bracket",
    open: t === V.RoundBracketOpen,
    start: e.pos++,
    end: e.pos
  };
}
function Jl(e) {
  let t = ym(e.peek());
  if (t) return {
    type: "Operator",
    operator: t,
    start: e.pos++,
    end: e.pos
  };
}
function bm(e) {
  let t = e.pos;
  e.eat(V.Dash);
  let n = e.pos,
    r = e.eatWhile(ke),
    i = e.pos;
  if (e.eat(V.Dot)) {
    let o = e.eatWhile(ke);
    !r && !o && (e.pos = i);
  }
  return e.pos === n && (e.pos = t), e.pos !== t;
}
function vm(e) {
  return e === V.At || e === V.Dollar;
}
function ym(e) {
  return e === V.Sibling && ve.Sibling || e === V.Excl && ve.Important || e === V.Comma && ve.ArgumentDelimiter || e === V.Colon && ve.PropertyDelimiter || e === V.Dash && ve.ValueDelimiter || void 0;
}
function xm(e) {
  return ke(e) || Fn(e, 65, 70);
}
function Fi(e) {
  return Ll(e) || e === V.Dash;
}
function wm(e) {
  return e === V.RoundBracketOpen || e === V.RoundBracketClose;
}
function Oi(e) {
  return zn(e) || e === V.Percent || e === V.Slash;
}
function km(e, t) {
  let n = "0",
    r = "0",
    i = "0",
    o = Number(t != null && t !== "" ? t : 1);
  if (e === "t") o = 0;else switch (e.length) {
    case 0:
      break;
    case 1:
      n = r = i = e + e;
      break;
    case 2:
      n = r = i = e;
      break;
    case 3:
      n = e[0] + e[0], r = e[1] + e[1], i = e[2] + e[2];
      break;
    default:
      e += e, n = e.slice(0, 2), r = e.slice(2, 4), i = e.slice(4, 6);
  }
  return {
    r: parseInt(n, 16),
    g: parseInt(r, 16),
    b: parseInt(i, 16),
    a: o
  };
}
function Sm(e) {
  return e.type === "ColorValue" || e.type === "NumberValue" && !e.unit;
}
function Em(e, t) {
  let n = 0,
    r = 0;
  for (; t.length;) {
    let i = Tm(t);
    if (i.type === "Literal" || i.type === "NumberValue") n = i.start, r || (r = i.end), t.pop();else break;
  }
  n !== r && t.push(Gi(e, n, r));
}
function Tm(e) {
  return e[e.length - 1];
}
function Am(e) {
  return {
    tokens: e,
    start: 0,
    pos: 0,
    size: e.length
  };
}
function Dn(e) {
  return e.tokens[e.pos];
}
function Un(e) {
  return e.pos < e.size;
}
function Ie(e, t) {
  return t(Dn(e)) ? (e.pos++, !0) : !1;
}
function Xl(e, t, n = Dn(e)) {
  n && n.start != null && (t += ` at ${n.start}`);
  let r = new Error(t);
  return r.pos = n && n.start, r;
}
function Cm(e, t = {}) {
  let n = Am(e),
    r = [],
    i;
  for (; Un(n);) if (i = Nm(n, t)) r.push(i);else if (!Ie(n, $m)) throw Xl(n, "Unexpected token");
  return r;
}
function Nm(e, t) {
  let n,
    r = !1,
    i,
    o = [],
    s = Dn(e),
    a = !!t.value;
  for (!a && Qi(s) && !jm(e) && (e.pos++, n = s.value, Ie(e, eu)), a && Ie(e, Ji); Un(e);) if (Ie(e, _m)) r = !0;else if (i = Yl(e, a)) o.push(i);else if (!Ie(e, Rm)) break;
  if (n || o.length || r) return {
    name: n,
    value: o,
    important: r
  };
}
function Yl(e, t) {
  let n = [],
    r,
    i;
  for (; Un(e);) if (r = Dn(e), Lm(r)) e.pos++, Qi(r) && (i = Pm(e)) ? n.push({
    type: "FunctionCall",
    name: r.value,
    arguments: i
  }) : n.push(r);else if (eu(r) || t && Ji(r)) e.pos++;else break;
  return n.length ? {
    type: "CSSValue",
    value: n
  } : void 0;
}
function Pm(e) {
  let t = e.pos;
  if (Ie(e, Im)) {
    let n = [],
      r;
    for (; Un(e) && !Ie(e, Om);) if (r = Yl(e, !0)) n.push(r);else if (!Ie(e, Ji) && !Ie(e, Kl)) throw Xl(e, "Unexpected token");
    return e.start = t, n;
  }
}
function Qi(e) {
  return e && e.type === "Literal";
}
function Zl(e, t) {
  return e && e.type === "Bracket" && (t == null || e.open === t);
}
function Im(e) {
  return Zl(e, !0);
}
function Om(e) {
  return Zl(e, !1);
}
function Ji(e) {
  return e && e.type === "WhiteSpace";
}
function Bt(e, t) {
  return e && e.type === "Operator" && (!t || e.operator === t);
}
function $m(e) {
  return Bt(e, ve.Sibling);
}
function Kl(e) {
  return Bt(e, ve.ArgumentDelimiter);
}
function Rm(e) {
  return Kl(e);
}
function _m(e) {
  return Bt(e, ve.Important);
}
function Lm(e) {
  return e.type === "StringValue" || e.type === "ColorValue" || e.type === "NumberValue" || e.type === "Literal" || e.type === "Field" || e.type === "CustomProperty";
}
function eu(e) {
  return Bt(e, ve.PropertyDelimiter) || Bt(e, ve.ValueDelimiter);
}
function jm(e) {
  let t = e.tokens[e.pos],
    n = e.tokens[e.pos + 1];
  return t && n && Qi(t) && n.type === "Bracket";
}
function tu(e, t) {
  try {
    let n = typeof e == "string" ? am(e, t && t.value) : e;
    return Cm(n, t);
  } catch (n) {
    throw n instanceof Ut && typeof e == "string" && (n.message += `
${e}
${"-".repeat(n.pos)}^`), n;
  }
}
function Fm(e, t) {
  if (!e.attributes) return;
  let n = [],
    r = {};
  for (let i of e.attributes) if (i.name) {
    let o = i.name;
    if (o in r) {
      let s = r[o];
      o === "class" ? s.value = zm(s.value, i.value, " ") : Dm(s, i, t);
    } else n.push(r[o] = Object.assign({}, i));
  } else n.push(i);
  e.attributes = n;
}
function zm(e, t, n) {
  if (e && t) {
    e.length && n && vl(e, n);
    for (let i of t) vl(e, i);
    return e;
  }
  let r = e || t;
  return r && r.slice();
}
function Dm(e, t, n) {
  return e.name = t.name, n.options["output.reverseAttributes"] || (e.value = t.value), e.implied || (e.implied = t.implied), e.boolean || (e.boolean = t.boolean), e.valueType !== "expression" && (e.valueType = t.valueType), e;
}
function vl(e, t) {
  let n = e.length - 1;
  typeof e[n] == "string" && typeof t == "string" ? e[n] += t : e.push(t);
}
function Um(e, t, n) {
  let r = [e],
    i = o => {
      t(o, r, n), r.push(o), o.children.forEach(i), r.pop();
    };
  e.children.forEach(i);
}
function nu(e, t) {
  for (let n = 0; n < e.children.length; n++) {
    let r = e.children[n];
    if (t(r)) return r;
    let i = nu(r, t);
    if (i) return i;
  }
}
function Bm(e) {
  let t;
  for (; e.children.length;) t = e, e = e.children[e.children.length - 1];
  return {
    parent: t,
    node: e
  };
}
function ru(e) {
  return e.type === "AbbreviationNode";
}
function Mm(e, t) {
  let n = [],
    r = t.options["output.reverseAttributes"],
    {
      warn: i
    } = t,
    o = s => {
      let a = s.name && t.snippets[s.name];
      if (!a || n.includes(a)) return null;
      let l;
      try {
        l = Ql(a, t);
      } catch (u) {
        return i?.(`Unable to parse "${a}" snippet`, u), null;
      }
      n.push(a), $n(l, o), n.pop();
      for (let u of l.children) {
        if (s.attributes) {
          let c = u.attributes || [],
            f = s.attributes || [];
          u.attributes = r ? f.concat(c) : c.concat(f);
        }
        qm(s, u);
      }
      return l;
    };
  return $n(e, o), e;
}
function $n(e, t, n) {
  let r = [];
  for (let i of e.children) {
    let o = t(i);
    if (o) {
      r = r.concat(o.children);
      let s = Bm(o);
      ru(s.node) && (s.node.children = s.node.children.concat($n(i, t)));
    } else r.push(i), i.children = $n(i, t);
  }
  return e.children = r;
}
function qm(e, t) {
  e.selfClosing && (t.selfClosing = !0), e.value != null && (t.value = e.value), e.repeat && (t.repeat = e.repeat);
}
function iu(e, t = 0) {
  return {
    options: e,
    value: "",
    level: t,
    offset: 0,
    line: 0,
    column: 0
  };
}
function ae(e, t) {
  let n = e.options["output.text"];
  au(e, n(t, e.offset, e.line, e.column));
}
function G(e, t) {
  let n = Gm(t);
  for (let r = 0, i = n.length - 1; r <= i; r++) ae(e, n[r]), r !== i && Ce(e, !0);
}
function Ce(e, t) {
  let n = e.options["output.baseIndent"],
    r = e.options["output.newline"];
  ae(e, r + n), e.line++, e.column = n.length, t && Vm(e, t === !0 ? e.level : t);
}
function Vm(e, t = e.level) {
  let n = e.options["output.indent"];
  ae(e, n.repeat(Math.max(t, 0)));
}
function Xi(e, t, n) {
  let r = e.options["output.field"];
  au(e, r(t, n, e.offset, e.line, e.column));
}
function Hm(e, t) {
  return lu(e, t.options["output.tagCase"]);
}
function ou(e, t) {
  return lu(e, t.options["output.attributeCase"]);
}
function Rn(e, t, n) {
  return e.valueType === "expression" ? n ? zi : Di : t.options["output.attributeQuotes"] === "single" ? "'" : '"';
}
function su(e, t) {
  return e.boolean || t.options["output.booleanAttributes"].includes((e.name || "").toLowerCase());
}
function Wm(e) {
  switch (e.options["output.selfClosingStyle"]) {
    case "xhtml":
      return " /";
    case "xml":
      return "/";
    default:
      return "";
  }
}
function pt(e, t) {
  return typeof e == "string" ? t.options.inlineElements.includes(e.toLowerCase()) : e.name ? pt(e.name, t) : !!(e.value && !e.attributes);
}
function Gm(e) {
  return e.split(/\r\n|\r|\n/g);
}
function au(e, t) {
  e.value += t, e.offset += t.length, e.column += t.length;
}
function lu(e, t) {
  return t ? t === "upper" ? e.toUpperCase() : e.toLowerCase() : e;
}
function Jm(e, t, n) {
  !e.name && e.attributes && uu(e, t, n);
}
function uu(e, t, n) {
  let r = Ym(t),
    i = n.context ? n.context.name : "",
    o = Xm(r ? r.name : i);
  e.name = Qm[o] || (pt(o, n) ? "span" : "div");
}
function Xm(e) {
  return (e || "").toLowerCase();
}
function Ym(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    let n = e[t];
    if (ru(n)) return n;
  }
}
function ng(e, t, n) {
  let r;
  if (e.name && (r = e.name.match(tg))) {
    let i = yl[r[1]] || yl.latin,
      o = r[2] ? Math.max(1, Number(r[2])) : 30,
      s = r[3] ? Math.max(o, Number(r[3].slice(1))) : o,
      a = Be(o, s),
      l = e.repeat || ag(t);
    e.name = e.attributes = void 0, e.value = [sg(i, a, !l || l.value === 0)], e.repeat && t.length > 1 && uu(e, t, n);
  }
}
function Be(e, t) {
  return Math.floor(Math.random() * (t - e) + e);
}
function rg(e, t) {
  let n = e.length,
    r = Math.min(n, t),
    i = [];
  for (; i.length < r;) {
    let o = e[Be(0, n)];
    i.includes(o) || i.push(o);
  }
  return i;
}
function ig(e) {
  return e[Be(0, e.length - 1)];
}
function xl(e, t) {
  return e.length && (e = [og(e[0])].concat(e.slice(1))), e.join(" ") + (t || ig("?!..."));
}
function og(e) {
  return e[0].toUpperCase() + e.slice(1);
}
function wl(e) {
  if (e.length < 2) return e;
  e = e.slice();
  let t = e.length,
    n = /,$/,
    r = 0;
  t > 3 && t <= 6 ? r = Be(0, 1) : t > 6 && t <= 12 ? r = Be(0, 2) : r = Be(1, 4);
  for (let i = 0, o; i < r; i++) o = Be(0, t - 2), n.test(e[o]) || (e[o] += ",");
  return e;
}
function sg(e, t, n) {
  let r = [],
    i = 0,
    o;
  for (n && e.common && (o = e.common.slice(0, t), i += o.length, r.push(xl(wl(o), "."))); i < t;) o = rg(e.words, Math.min(Be(2, 30), t - i)), i += o.length, r.push(xl(wl(o)));
  return r.join(" ");
}
function ag(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    let n = e[t];
    if (n.type === "AbbreviationNode" && n.repeat) return n.repeat;
  }
}
function lg(e) {
  cg(e.name) && e.attributes && (e.children.length || e.value) && (e.attributes = e.attributes.filter(ug));
}
function ug(e) {
  return e.name !== "select";
}
function cg(e) {
  return e === "xsl:variable" || e === "xsl:with-param";
}
function pg(e, t, n) {
  hg(e), mg(e, t, n);
}
function hg(e) {
  let t = Yi(e),
    n = [];
  for (let r of t.classNames) {
    let i = r.indexOf("_");
    i > 0 && !r.startsWith("-") ? (n.push(r.slice(0, i)), n.push(r.slice(i))) : n.push(r);
  }
  n.length && (t.classNames = n.filter(mu), t.block = pu(t.classNames), hu(e, t.classNames.join(" ")));
}
function mg(e, t, n) {
  let r = Yi(e),
    i = [],
    {
      options: o
    } = n,
    s = t.slice(1).concat(e);
  for (let l of r.classNames) {
    let u = "",
      c,
      f = l;
    (c = l.match(cu)) && (u = kl(s, c[1].length, n.context) + o["bem.element"] + c[2], i.push(u), l = l.slice(c[0].length)), (c = l.match(fu)) && (u || (u = kl(s, c[1].length), i.push(u)), i.push(`${u}${o["bem.modifier"]}${c[2]}`), l = l.slice(c[0].length)), l === f && i.push(f);
  }
  let a = i.filter(mu);
  a.length && hu(e, a.join(" "));
}
function Yi(e) {
  if (!e._bem) {
    let t = "";
    if (e.attributes) {
      for (let n of e.attributes) if (n.name === "class" && n.value) {
        t = bg(n.value);
        break;
      }
    }
    e._bem = du(t);
  }
  return e._bem;
}
function gg(e) {
  return e._bem || (e._bem = du(e.attributes && e.attributes.class || "")), e._bem;
}
function du(e) {
  let t = e ? e.split(/\s+/) : [];
  return {
    classNames: t,
    block: pu(t)
  };
}
function kl(e, t = 0, n) {
  let i = Math.max(e.length - t, 0);
  do {
    let o = e[i];
    if (o) {
      let s = Yi(o);
      if (s.block) return s.block;
    }
  } while (0 < i--);
  if (n) {
    let o = gg(n);
    if (o.block) return o.block;
  }
  return "";
}
function pu(e) {
  return Sl(e, fg) || Sl(e, dg) || void 0;
}
function Sl(e, t) {
  for (let n of e) {
    if (cu.test(n) || fu.test(n)) break;
    if (t(n)) return n;
  }
}
function hu(e, t) {
  for (let n of e.attributes) if (n.name === "class") {
    n.value = [t];
    break;
  }
}
function bg(e) {
  let t = "";
  for (let n of e) t += typeof n == "string" ? n : n.name;
  return t;
}
function mu(e, t, n) {
  return !!e && n.indexOf(e) === t;
}
function vg(e) {
  if (e.name === "label") {
    let t = nu(e, n => n.name === "input" || n.name === "textarea");
    t && (e.attributes && (e.attributes = e.attributes.filter(n => !(n.name === "for" && El(n)))), t.attributes && (t.attributes = t.attributes.filter(n => !(n.name === "id" && El(n)))));
  }
}
function El(e) {
  if (!e.value) return !0;
  if (e.value.length === 1) {
    let t = e.value[0];
    if (t && typeof t != "string" && !t.name) return !0;
  }
  return !1;
}
function gu(e, t, n) {
  let r = (o, s, a) => {
      let {
        parent: l,
        current: u
      } = n;
      n.parent = u, n.current = o, t(o, s, a, n, i), n.current = u, n.parent = l;
    },
    i = (o, s, a) => {
      n.ancestors.push(n.current), r(o, s, a), n.ancestors.pop();
    };
  e.children.forEach(r);
}
function bu(e) {
  return {
    current: null,
    parent: void 0,
    ancestors: [],
    config: e,
    field: 1,
    out: iu(e.options)
  };
}
function Je(e) {
  return e ? !e.name && !e.attributes : !1;
}
function Tl(e, t) {
  return e ? pt(e, t) : !1;
}
function vu(e) {
  return typeof e == "object" && e.type === "Field";
}
function ye(e, t) {
  let {
      out: n
    } = t,
    r = -1;
  for (let i of e) typeof i == "string" ? G(n, i) : (Xi(n, t.field + i.index, i.name), i.index > r && (r = i.index));
  r !== -1 && (t.field += r + 1);
}
function yg(e) {
  let t = [],
    n = [];
  for (let r of e) if (typeof r == "string") {
    let i = r.split(/\r\n?|\n/g);
    for (n.push(i.shift() || ""); i.length;) t.push(n), n = [i.shift() || ""];
  } else n.push(r);
  return n.length && t.push(n), t;
}
function yu(e) {
  return !e.implied || e.valueType !== "raw" || !!e.value && e.value.length > 0;
}
function Al(e) {
  let t = [],
    n = {
      pos: 0,
      text: e
    },
    r,
    i = n.pos,
    o = n.pos;
  for (; n.pos < n.text.length;) o = n.pos, (r = xg(n)) ? (i !== n.pos && t.push(e.slice(i, o)), t.push(r), i = n.pos) : n.pos++;
  return i !== n.pos && t.push(e.slice(i)), t;
}
function xg(e) {
  if ($i(e) === Xe.Start) {
    let t = ++e.pos,
      n = t,
      r = t,
      i = 1;
    for (; e.pos < e.text.length;) {
      let o = $i(e);
      if (xu(o)) {
        for (n = e.pos; wg($i(e));) e.pos++;
        r = e.pos;
      } else {
        if (o === Xe.Start) i++;else if (o === Xe.End && --i === 0) return {
          before: e.text.slice(t, n),
          after: e.text.slice(r, e.pos++),
          name: e.text.slice(n, r)
        };
        e.pos++;
      }
    }
  }
}
function $i(e, t = e.pos) {
  return e.text.charCodeAt(t);
}
function xu(e) {
  return e >= 65 && e <= 90;
}
function wg(e) {
  return xu(e) || e > 47 && e < 58 || e === Xe.Underscore || e === Xe.Dash;
}
function kg(e) {
  let {
    options: t
  } = e;
  return {
    enabled: t["comment.enabled"],
    trigger: t["comment.trigger"],
    before: t["comment.before"] ? Al(t["comment.before"]) : void 0,
    after: t["comment.after"] ? Al(t["comment.after"]) : void 0
  };
}
function Sg(e, t) {
  wu(e, t) && t.comment.before && ku(e, t.comment.before, t);
}
function Eg(e, t) {
  wu(e, t) && t.comment.after && ku(e, t.comment.after, t);
}
function wu(e, t) {
  let {
    comment: n
  } = t;
  if (!n.enabled || !n.trigger || !e.name || !e.attributes) return !1;
  for (let r of e.attributes) if (r.name && n.trigger.includes(r.name)) return !0;
  return !1;
}
function ku(e, t, n) {
  let r = {},
    {
      out: i
    } = n;
  for (let o of e.attributes) o.name && o.value && (r[o.name.toUpperCase()] = o.value);
  for (let o of t) typeof o == "string" ? G(i, o) : r[o.name] && (G(i, o.before), ye(r[o.name], n), G(i, o.after));
}
function Su(e, t) {
  let n = bu(t);
  return n.comment = kg(t), gu(e, Cg, n), n.out.value;
}
function Cg(e, t, n, r, i) {
  let {
      out: o,
      config: s
    } = r,
    a = Eu(e, t, n, r),
    l = Pg(r);
  if (o.level += l, a && Ce(o, !0), e.name) {
    let u = Hm(e.name, s);
    if (Sg(e, r), G(o, `<${u}`), e.attributes) for (let c of e.attributes) yu(c) && Ng(c, r);
    if (e.selfClosing && !e.children.length && !e.value) G(o, `${Wm(s)}>`);else {
      if (G(o, ">"), !Cl(e, r, i)) {
        if (e.value) {
          let c = e.value.some(Tu) || Ig(e.value, s);
          c && Ce(r.out, ++o.level), ye(e.value, r), c && Ce(r.out, --o.level);
        }
        if (e.children.forEach(i), !e.value && !e.children.length) {
          let c = s.options["output.formatLeafNode"] || s.options["output.formatForce"].includes(e.name);
          c && Ce(r.out, ++o.level), ye(Bn, r), c && Ce(r.out, --o.level);
        }
      }
      G(o, `</${u}>`), Eg(e, r);
    }
  } else !Cl(e, r, i) && e.value && (ye(e.value, r), e.children.forEach(i));
  if (a && t === n.length - 1 && r.parent) {
    let u = Je(r.parent) ? 0 : 1;
    Ce(o, o.level - u);
  }
  o.level -= l;
}
function Ng(e, t) {
  let {
    out: n,
    config: r
  } = t;
  if (e.name) {
    let i = r.options["markup.attributes"],
      o = r.options["markup.valuePrefix"],
      {
        name: s,
        value: a
      } = e,
      l = Rn(e, r, !0),
      u = Rn(e, r);
    i && (s = Nl(s, i, e.multiple) || s), s = ou(s, r), r.options["jsx.enabled"] && e.multiple && (l = zi, u = Di);
    let c = o ? Nl(e.name, o, e.multiple) : null;
    if (c && a?.length === 1 && typeof a[0] == "string") {
      let f = a[0];
      a = [Og(f) ? `${c}.${f}` : `${c}['${f}']`], r.options["jsx.enabled"] && (l = zi, u = Di);
    }
    su(e, r) && !a ? r.options["output.compactBoolean"] || (a = [s]) : a || (a = Bn), G(n, " " + s), a ? (G(n, "=" + l), ye(a, t), G(n, u)) : r.options["output.selfClosingStyle"] !== "html" && G(n, "=" + l + u);
  }
}
function Cl(e, t, n) {
  if (e.value && e.children.length) {
    let r = e.value.findIndex(vu);
    if (r !== -1) {
      ye(e.value.slice(0, r), t);
      let i = t.out.line,
        o = r + 1;
      return e.children.forEach(n), t.out.line !== i && typeof e.value[o] == "string" && G(t.out, e.value[o++].trimLeft()), ye(e.value.slice(o), t), !0;
    }
  }
  return !1;
}
function Eu(e, t, n, r) {
  let {
    config: i,
    parent: o
  } = r;
  if (!i.options["output.format"] || t === 0 && !o || o && Je(o) && n.length === 1) return !1;
  if (Je(e) && (Je(n[t - 1]) || Je(n[t + 1]) || e.value.some(Tu) || e.value.some(vu) && e.children.length)) return !0;
  if (pt(e, i)) {
    if (t === 0) {
      for (let s = 0; s < n.length; s++) if (!pt(n[s], i)) return !0;
    } else if (!pt(n[t - 1], i)) return !0;
    if (i.options["output.inlineBreak"]) {
      let s = 1,
        a = t,
        l = t;
      for (; Tl(n[--a], i);) s++;
      for (; Tl(n[++l], i);) s++;
      if (s >= i.options["output.inlineBreak"]) return !0;
    }
    for (let s = 0, a = e.children.length; s < a; s++) if (Eu(e.children[s], s, e.children, r)) return !0;
    return !1;
  }
  return !0;
}
function Pg(e) {
  let {
    config: t,
    parent: n
  } = e;
  return !n || Je(n) || n.name && t.options["output.formatSkip"].includes(n.name) ? 0 : 1;
}
function Tu(e) {
  return typeof e == "string" && /\r|\n/.test(e);
}
function Ig(e, t) {
  if (e.length && typeof e[0] == "string") {
    let n = Tg.exec(e[0]);
    if (n?.length && !t.options.inlineElements.includes(n[1].toLowerCase())) return !0;
  }
  return !1;
}
function Nl(e, t, n) {
  return n && t[`${e}*`] || t[e];
}
function Og(e) {
  return !Ag.has(e) && /^[a-zA-Z_$][\w_$]*$/.test(e);
}
function Zi(e, t, n) {
  let r = bu(t);
  return r.options = n || {}, gu(e, $g, r), r.out.value;
}
function $g(e, t, n, r, i) {
  let {
      out: o,
      options: s
    } = r,
    {
      primary: a,
      secondary: l
    } = Rg(e),
    u = r.parent ? 1 : 0;
  o.level += u, Dg(e, t, n, r) && Ce(o, !0), e.name && (e.name !== "div" || !a.length) && G(o, (s.beforeName || "") + e.name + (s.afterName || "")), _g(a, r), Lg(l.filter(yu), r), e.selfClosing && !e.value && !e.children.length ? r.options.selfClose && G(o, r.options.selfClose) : (jg(e, r), e.children.forEach(i)), o.level -= u;
}
function Rg(e) {
  let t = [],
    n = [];
  if (e.attributes) for (let r of e.attributes) Fg(r) ? t.push(r) : n.push(r);
  return {
    primary: t,
    secondary: n
  };
}
function _g(e, t) {
  for (let n of e) if (n.value) if (n.name === "class") {
    G(t.out, ".");
    let r = n.value.map(i => typeof i == "string" ? i.replace(/\s+/g, ".") : i);
    ye(r, t);
  } else G(t.out, "#"), ye(n.value, t);
}
function Lg(e, t) {
  if (e.length) {
    let {
      out: n,
      config: r,
      options: i
    } = t;
    i.beforeAttribute && G(n, i.beforeAttribute);
    for (let o = 0; o < e.length; o++) {
      let s = e[o];
      G(n, ou(s.name || "", r)), su(s, r) && !s.value ? !r.options["output.compactBoolean"] && i.booleanValue && G(n, "=" + i.booleanValue) : (G(n, "=" + Rn(s, r, !0)), ye(s.value || Bn, t), G(n, Rn(s, r))), o !== e.length - 1 && i.glueAttribute && G(n, i.glueAttribute);
    }
    i.afterAttribute && G(n, i.afterAttribute);
  }
}