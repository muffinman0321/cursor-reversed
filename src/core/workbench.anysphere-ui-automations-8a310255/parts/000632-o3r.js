function o3r(r, e) {
  if (e.length === 0) return !0;
  for (let a = 0; a < e.length; a++) {
    let s = e[a],
      l = !1;
    if (s === ">") {
      if (a === e.length - 1) return !1;
      s = e[++a], l = !0;
    }
    for (; r && !s3r(r.scopeName, s);) {
      if (l) return !1;
      r = r.parent;
    }
    if (!r) return !1;
    r = r.parent;
  }
  return !0;
}
function s3r(r, e) {
  return e === r || r.startsWith(e) && r[e.length] === ".";
}
function c3r(r) {
  if (!r) return [];
  if (!r.settings || !Array.isArray(r.settings)) return [];
  let e = r.settings,
    a = [],
    s = 0;
  for (let l = 0, u = e.length; l < u; l++) {
    let p = e[l];
    if (!p.settings) continue;
    let m;
    if (typeof p.scope == "string") {
      let k = p.scope;
      k = k.replace(/^[,]+/, ""), k = k.replace(/[,]+$/, ""), m = k.split(",");
    } else Array.isArray(p.scope) ? m = p.scope : m = [""];
    let b = -1;
    if (typeof p.settings.fontStyle == "string") {
      b = 0;
      let k = p.settings.fontStyle.split(" ");
      for (let x = 0, C = k.length; x < C; x++) switch (k[x]) {
        case "italic":
          b = b | 1;
          break;
        case "bold":
          b = b | 2;
          break;
        case "underline":
          b = b | 4;
          break;
        case "strikethrough":
          b = b | 8;
          break;
      }
    }
    let g = null;
    typeof p.settings.foreground == "string" && FDt(p.settings.foreground) && (g = p.settings.foreground);
    let _ = null;
    typeof p.settings.background == "string" && FDt(p.settings.background) && (_ = p.settings.background);
    for (let k = 0, x = m.length; k < x; k++) {
      let E = m[k].trim().split(" "),
        A = E[E.length - 1],
        $ = null;
      E.length > 1 && ($ = E.slice(0, E.length - 1), $.reverse()), a[s++] = new w3r(A, $, l, b, g, _);
    }
  }
  return a;
}
function l3r(r, e) {
  r.sort((b, g) => {
    let _ = LDt(b.scope, g.scope);
    return _ !== 0 || (_ = DDt(b.parentScopes, g.parentScopes), _ !== 0) ? _ : b.index - g.index;
  });
  let a = 0,
    s = "#000000",
    l = "#ffffff";
  for (; r.length >= 1 && r[0].scope === "";) {
    let b = r.shift();
    b.fontStyle !== -1 && (a = b.fontStyle), b.foreground !== null && (s = b.foreground), b.background !== null && (l = b.background);
  }
  let u = new _3r(e),
    p = new QDt(a, u.getId(s), u.getId(l)),
    m = new k3r(new VMe(0, null, -1, 0, 0), []);
  for (let b = 0, g = r.length; b < g; b++) {
    let _ = r[b];
    m.insert(0, _.scope, _.parentScopes, _.fontStyle, u.getId(_.foreground), u.getId(_.background));
  }
  return new Lhe(u, p, m);
}
function d9i(r) {
  return r;
}
function p9i(r) {
  return r;
}
function Nhe(r, e) {
  const a = [],
    s = u3r(r);
  let l = s.next();
  for (; l !== null;) {
    let b = 0;
    if (l.length === 2 && l.charAt(1) === ":") {
      switch (l.charAt(0)) {
        case "R":
          b = 1;
          break;
        case "L":
          b = -1;
          break;
        default:
          console.log(`Unknown priority ${l} in scope selector`);
      }
      l = s.next();
    }
    let g = p();
    if (a.push({
      matcher: g,
      priority: b
    }), l !== ",") break;
    l = s.next();
  }
  return a;
  function u() {
    if (l === "-") {
      l = s.next();
      const b = u();
      return g => !!b && !b(g);
    }
    if (l === "(") {
      l = s.next();
      const b = m();
      return l === ")" && (l = s.next()), b;
    }
    if (zDt(l)) {
      const b = [];
      do b.push(l), l = s.next(); while (zDt(l));
      return g => e(b, g);
    }
    return null;
  }
  function p() {
    const b = [];
    let g = u();
    for (; g;) b.push(g), g = u();
    return _ => b.every(k => k(_));
  }
  function m() {
    const b = [];
    let g = p();
    for (; g && (b.push(g), l === "|" || l === ",");) {
      do l = s.next(); while (l === "|" || l === ",");
      g = p();
    }
    return _ => b.some(k => k(_));
  }
}
function zDt(r) {
  return !!r && !!r.match(/[\w\.:]+/);
}
function u3r(r) {
  let e = /([LR]:|[\w\.:][\w\.:\-]*|[\,\|\-\(\)])/g,
    a = e.exec(r);
  return {
    next: i(() => {
      if (!a) return null;
      const s = a[0];
      return a = e.exec(r), s;
    }, "next")
  };
}
function BDt(r) {
  typeof r.dispose == "function" && r.dispose();
}
function d3r(r, e, a, s) {
  const l = a.lookup(r.scopeName);
  if (!l) {
    if (r.scopeName === e) throw new Error(`No grammar provided for <${e}>`);
    return;
  }
  const u = a.lookup(e);
  r instanceof XJ ? Rhe({
    baseGrammar: u,
    selfGrammar: l
  }, s) : UMe(r.ruleName, {
    baseGrammar: u,
    selfGrammar: l,
    repository: l.repository
  }, s);
  const p = a.injections(r.scopeName);
  if (p) for (const m of p) s.add(new XJ(m));
}
function UMe(r, e, a) {
  if (e.repository && e.repository[r]) {
    const s = e.repository[r];
    Mhe([s], e, a);
  }
}
function Rhe(r, e) {
  r.selfGrammar.patterns && Array.isArray(r.selfGrammar.patterns) && Mhe(r.selfGrammar.patterns, {
    ...r,
    repository: r.selfGrammar.repository
  }, e), r.selfGrammar.injections && Mhe(Object.values(r.selfGrammar.injections), {
    ...r,
    repository: r.selfGrammar.repository
  }, e);
}
function Mhe(r, e, a) {
  for (const s of r) {
    if (a.visitedRule.has(s)) continue;
    a.visitedRule.add(s);
    const l = s.repository ? PDt({}, e.repository, s.repository) : e.repository;
    Array.isArray(s.patterns) && Mhe(s.patterns, {
      ...e,
      repository: l
    }, a);
    const u = s.include;
    if (!u) continue;
    const p = qDt(u);
    switch (p.kind) {
      case 0:
        Rhe({
          ...e,
          selfGrammar: e.baseGrammar
        }, a);
        break;
      case 1:
        Rhe(e, a);
        break;
      case 2:
        UMe(p.ruleName, {
          ...e,
          repository: l
        }, a);
        break;
      case 3:
      case 4:
        const m = p.scopeName === e.selfGrammar.scopeName ? e.selfGrammar : p.scopeName === e.baseGrammar.scopeName ? e.baseGrammar : void 0;
        if (m) {
          const b = {
            baseGrammar: e.baseGrammar,
            selfGrammar: m,
            repository: l
          };
          p.kind === 4 ? UMe(p.ruleName, b, a) : Rhe(b, a);
        } else p.kind === 4 ? a.add(new x3r(p.scopeName, p.ruleName)) : a.add(new XJ(p.scopeName));
        break;
    }
  }
}
function qDt(r) {
  if (r === "$base") return new E3r();
  if (r === "$self") return new A3r();
  const e = r.indexOf("#");
  if (e === -1) return new $3r(r);
  if (e === 0) return new T3r(r.substring(1));
  {
    const a = r.substring(0, e),
      s = r.substring(e + 1);
    return new I3r(a, s);
  }
}
function m9i(r) {
  return r;
}
function f9i(r) {
  return r;
}
function UDt(r, e, a, s, l, u, p, m) {
  const b = e.content.length;
  let g = !1,
    _ = -1;
  if (p) {
    const C = p3r(r, e, a, s, l, u);
    l = C.stack, s = C.linePos, a = C.isFirstLine, _ = C.anchorPosition;
  }
  const k = Date.now();
  for (; !g;) {
    if (m !== 0 && Date.now() - k > m) return new TFt(l, !0);
    x();
  }
  return new TFt(l, !1);
  function x() {
    const C = m3r(r, e, a, s, l, _);
    if (!C) {
      u.produce(l, b), g = !0;
      return;
    }
    const E = C.captureIndices,
      A = C.matchedRuleId,
      $ = E && E.length > 0 ? E[0].end > s : !1;
    if (A === R3r) {
      const I = l.getRule(r);
      u.produce(l, E[0].start), l = l.withContentNameScopesList(l.nameScopesList), ZJ(r, e, a, l, u, I.endCaptures, E), u.produce(l, E[0].end);
      const R = l;
      if (l = l.parent, _ = R.getAnchorPos(), !$ && R.getEnterPos() === s) {
        l = R, u.produce(l, b), g = !0;
        return;
      }
    } else {
      const I = r.getRule(A);
      u.produce(l, E[0].start);
      const R = l,
        M = I.getName(e.content, E),
        P = l.contentNameScopesList.pushAttributed(M, r);
      if (l = l.push(A, s, _, E[0].end === b, null, P, P), I instanceof ZMe) {
        const j = I;
        ZJ(r, e, a, l, u, j.beginCaptures, E), u.produce(l, E[0].end), _ = E[0].end;
        const L = j.getContentName(e.content, E),
          z = P.pushAttributed(L, r);
        if (l = l.withContentNameScopesList(z), j.endHasBackReferences && (l = l.withEndRule(j.getEndWithResolvedBackReferences(e.content, E))), !$ && R.hasSameRuleAs(l)) {
          l = l.pop(), u.produce(l, b), g = !0;
          return;
        }
      } else if (I instanceof Fhe) {
        const j = I;
        ZJ(r, e, a, l, u, j.beginCaptures, E), u.produce(l, E[0].end), _ = E[0].end;
        const L = j.getContentName(e.content, E),
          z = P.pushAttributed(L, r);
        if (l = l.withContentNameScopesList(z), j.whileHasBackReferences && (l = l.withEndRule(j.getWhileWithResolvedBackReferences(e.content, E))), !$ && R.hasSameRuleAs(l)) {
          l = l.pop(), u.produce(l, b), g = !0;
          return;
        }
      } else if (ZJ(r, e, a, l, u, I.captures, E), u.produce(l, E[0].end), l = l.pop(), !$) {
        l = l.safePop(), u.produce(l, b), g = !0;
        return;
      }
    }
    E[0].end > s && (s = E[0].end, a = !1);
  }
}
function p3r(r, e, a, s, l, u) {
  let p = l.beginRuleCapturedEOL ? 0 : -1;
  const m = [];
  for (let b = l; b; b = b.pop()) {
    const g = b.getRule(r);
    g instanceof Fhe && m.push({
      rule: g,
      stack: b
    });
  }
  for (let b = m.pop(); b; b = m.pop()) {
    const {
        ruleScanner: g,
        findOptions: _
      } = g3r(b.rule, r, b.stack.endRule, a, s === p),
      k = g.findNextMatchSync(e, s, _);
    if (k) {
      if (k.ruleId !== pFt) {
        l = b.stack.pop();
        break;
      }
      k.captureIndices && k.captureIndices.length && (u.produce(b.stack, k.captureIndices[0].start), ZJ(r, e, a, b.stack, u, b.rule.whileCaptures, k.captureIndices), u.produce(b.stack, k.captureIndices[0].end), p = k.captureIndices[0].end, k.captureIndices[0].end > s && (s = k.captureIndices[0].end, a = !1));
    } else {
      l = b.stack.pop();
      break;
    }
  }
  return {
    stack: l,
    linePos: s,
    anchorPosition: p,
    isFirstLine: a
  };
}
function m3r(r, e, a, s, l, u) {
  const p = f3r(r, e, a, s, l, u),
    m = r.getInjections();
  if (m.length === 0) return p;
  const b = h3r(m, r, e, a, s, l, u);
  if (!b) return p;
  if (!p) return b;
  const g = p.captureIndices[0].start,
    _ = b.captureIndices[0].start;
  return _ < g || b.priorityMatch && _ === g ? b : p;
}
function f3r(r, e, a, s, l, u) {
  const p = l.getRule(r),
    {
      ruleScanner: m,
      findOptions: b
    } = GDt(p, r, l.endRule, a, s === u),
    g = m.findNextMatchSync(e, s, b);
  return g ? {
    captureIndices: g.captureIndices,
    matchedRuleId: g.ruleId
  } : null;
}
function h3r(r, e, a, s, l, u, p) {
  let m = Number.MAX_VALUE,
    b = null,
    g,
    _ = 0;
  const k = u.contentNameScopesList.getScopeNames();
  for (let x = 0, C = r.length; x < C; x++) {
    const E = r[x];
    if (!E.matcher(k)) continue;
    const A = e.getRule(E.ruleId),
      {
        ruleScanner: $,
        findOptions: I
      } = GDt(A, e, null, s, l === p),
      R = $.findNextMatchSync(a, l, I);
    if (!R) continue;
    const M = R.captureIndices[0].start;
    if (!(M >= m) && (m = M, b = R.captureIndices, g = R.ruleId, _ = E.priority, m === l)) break;
  }
  return b ? {
    priorityMatch: _ === -1,
    captureIndices: b,
    matchedRuleId: g
  } : null;
}
function GDt(r, e, a, s, l) {
  if (EFt) {
    const p = r.compile(e, a),
      m = WDt(s, l);
    return {
      ruleScanner: p,
      findOptions: m
    };
  }
  return {
    ruleScanner: r.compileAG(e, a, s, l),
    findOptions: 0
  };
}
function g3r(r, e, a, s, l) {
  if (EFt) {
    const p = r.compileWhile(e, a),
      m = WDt(s, l);
    return {
      ruleScanner: p,
      findOptions: m
    };
  }
  return {
    ruleScanner: r.compileWhileAG(e, a, s, l),
    findOptions: 0
  };
}
function WDt(r, e) {
  let a = 0;
  return r || (a |= 1), e || (a |= 4), a;
}
function ZJ(r, e, a, s, l, u, p) {
  if (u.length === 0) return;
  const m = e.content,
    b = Math.min(u.length, p.length),
    g = [],
    _ = p[0].end;
  for (let k = 0; k < b; k++) {
    const x = u[k];
    if (x === null) continue;
    const C = p[k];
    if (C.length === 0) continue;
    if (C.start > _) break;
    for (; g.length > 0 && g[g.length - 1].endPos <= C.start;) l.produceFromScopes(g[g.length - 1].scopes, g[g.length - 1].endPos), g.pop();
    if (g.length > 0 ? l.produceFromScopes(g[g.length - 1].scopes, C.start) : l.produce(s, C.start), x.retokenizeCapturedWithRuleId) {
      const A = x.getName(m, p),
        $ = s.contentNameScopesList.pushAttributed(A, r),
        I = x.getContentName(m, p),
        R = $.pushAttributed(I, r),
        M = s.push(x.retokenizeCapturedWithRuleId, C.start, -1, !1, null, $, R),
        P = r.createOnigString(m.substring(0, C.end));
      UDt(r, P, a && C.start === 0, C.start, M, l, !1, 0), BDt(P);
      continue;
    }
    const E = x.getName(m, p);
    if (E !== null) {
      const $ = (g.length > 0 ? g[g.length - 1].scopes : s.contentNameScopesList).pushAttributed(E, r);
      g.push(new D3r($, C.end));
    }
  }
  for (; g.length > 0;) l.produceFromScopes(g[g.length - 1].scopes, g[g.length - 1].endPos), g.pop();
}
function b3r(r, e, a, s, l, u, p, m) {
  return new F3r(r, e, a, s, l, u, p, m);
}
function HDt(r, e, a, s, l) {
  const u = Nhe(e, Phe),
    p = _Ft.getCompiledRuleId(a, s, l.repository);
  for (const m of u) r.push({
    debugSelector: e,
    matcher: m.matcher,
    ruleId: p,
    grammar: l,
    priority: m.priority
  });
}
function Phe(r, e) {
  if (e.length < r.length) return !1;
  let a = 0;
  return r.every(s => {
    for (let l = a; l < e.length; l++) if (y3r(e[l], s)) return a = l + 1, !0;
    return !1;
  });
}
function y3r(r, e) {
  if (!r) return !1;
  if (r === e) return !0;
  const a = e.length;
  return r.length > a && r.substr(0, a) === e && r[a] === ".";
}
function VDt(r, e) {
  return r = r3r(r), r.repository = r.repository || {}, r.repository.$self = {
    $vscodeTextmateLocation: r.$vscodeTextmateLocation,
    patterns: r.patterns,
    name: r.scopeName
  }, r.repository.$base = e || r.repository.$self, r;
}