function jEf(e) {
  if (!e) return [];
  if (!e.settings || !Array.isArray(e.settings)) return [];
  let t = e.settings,
    n = [],
    i = 0;
  for (let r = 0, s = t.length; r < s; r++) {
    let o = t[r];
    if (!o.settings) continue;
    let a;
    if (typeof o.scope == "string") {
      let h = o.scope;
      h = h.replace(/^[,]+/, ""), h = h.replace(/[,]+$/, ""), a = h.split(",");
    } else Array.isArray(o.scope) ? a = o.scope : a = [""];
    let c = -1;
    if (typeof o.settings.fontStyle == "string") {
      c = 0;
      let h = o.settings.fontStyle.split(" ");
      for (let p = 0, g = h.length; p < g; p++) switch (h[p]) {
        case "italic":
          c = c | 1;
          break;
        case "bold":
          c = c | 2;
          break;
        case "underline":
          c = c | 4;
          break;
        case "strikethrough":
          c = c | 8;
          break;
      }
    }
    let l = null;
    typeof o.settings.foreground == "string" && S6l(o.settings.foreground) && (l = o.settings.foreground);
    let u = null;
    typeof o.settings.background == "string" && S6l(o.settings.background) && (u = o.settings.background);
    for (let h = 0, p = a.length; h < p; h++) {
      let f = a[h].trim().split(" "),
        v = f[f.length - 1],
        b = null;
      f.length > 1 && (b = f.slice(0, f.length - 1), b.reverse()), n[i++] = new P6l(v, b, r, c, l, u);
    }
  }
  return n;
}
function VEf(e, t) {
  e.sort((c, l) => {
    let u = b6l(c.scope, l.scope);
    return u !== 0 || (u = y6l(c.parentScopes, l.parentScopes), u !== 0) ? u : c.index - l.index;
  });
  let n = 0,
    i = "#000000",
    r = "#ffffff";
  for (; e.length >= 1 && e[0].scope === "";) {
    let c = e.shift();
    c.fontStyle !== -1 && (n = c.fontStyle), c.foreground !== null && (i = c.foreground), c.background !== null && (r = c.background);
  }
  let s = new L6l(t),
    o = new WIs(n, s.getId(i), s.getId(r)),
    a = new O6l(new CLi(0, null, -1, 0, 0), []);
  for (let c = 0, l = e.length; c < l; c++) {
    let u = e[c];
    a.insert(0, u.scope, u.parentScopes, u.fontStyle, s.getId(u.foreground), s.getId(u.background));
  }
  return new gEn(s, o, a);
}
function hHw(e) {
  return e;
}
function pHw(e) {
  return e;
}
function _Li(e, t) {
  const n = [],
    i = qEf(e);
  let r = i.next();
  for (; r !== null;) {
    let c = 0;
    if (r.length === 2 && r.charAt(1) === ":") {
      switch (r.charAt(0)) {
        case "R":
          c = 1;
          break;
        case "L":
          c = -1;
          break;
        default:
          console.log(`Unknown priority ${r} in scope selector`);
      }
      r = i.next();
    }
    let l = o();
    if (n.push({
      matcher: l,
      priority: c
    }), r !== ",") break;
    r = i.next();
  }
  return n;
  function s() {
    if (r === "-") {
      r = i.next();
      const c = s();
      return l => !!c && !c(l);
    }
    if (r === "(") {
      r = i.next();
      const c = a();
      return r === ")" && (r = i.next()), c;
    }
    if (w6l(r)) {
      const c = [];
      do c.push(r), r = i.next(); while (w6l(r));
      return l => t(c, l);
    }
    return null;
  }
  function o() {
    const c = [];
    let l = s();
    for (; l;) c.push(l), l = s();
    return u => c.every(h => h(u));
  }
  function a() {
    const c = [];
    let l = o();
    for (; l && (c.push(l), r === "|" || r === ",");) {
      do r = i.next(); while (r === "|" || r === ",");
      l = o();
    }
    return u => c.some(h => h(u));
  }
}
function w6l(e) {
  return !!e && !!e.match(/[\w\.:]+/);
}
function qEf(e) {
  let t = /([LR]:|[\w\.:][\w\.:\-]*|[\,\|\-\(\)])/g,
    n = t.exec(e);
  return {
    next: () => {
      if (!n) return null;
      const i = n[0];
      return n = t.exec(e), i;
    }
  };
}
function C6l(e) {
  typeof e.dispose == "function" && e.dispose();
}
function zEf(e, t, n, i) {
  const r = n.lookup(e.scopeName);
  if (!r) {
    if (e.scopeName === t) throw new Error(`No grammar provided for <${t}>`);
    return;
  }
  const s = n.lookup(t);
  e instanceof OUt ? bLi({
    baseGrammar: s,
    selfGrammar: r
  }, i) : $Is(e.ruleName, {
    baseGrammar: s,
    selfGrammar: r,
    repository: r.repository
  }, i);
  const o = n.injections(e.scopeName);
  if (o) for (const a of o) i.add(new OUt(a));
}
function $Is(e, t, n) {
  if (t.repository && t.repository[e]) {
    const i = t.repository[e];
    yLi([i], t, n);
  }
}
function bLi(e, t) {
  e.selfGrammar.patterns && Array.isArray(e.selfGrammar.patterns) && yLi(e.selfGrammar.patterns, {
    ...e,
    repository: e.selfGrammar.repository
  }, t), e.selfGrammar.injections && yLi(Object.values(e.selfGrammar.injections), {
    ...e,
    repository: e.selfGrammar.repository
  }, t);
}
function yLi(e, t, n) {
  for (const i of e) {
    if (n.visitedRule.has(i)) continue;
    n.visitedRule.add(i);
    const r = i.repository ? v6l({}, t.repository, i.repository) : t.repository;
    Array.isArray(i.patterns) && yLi(i.patterns, {
      ...t,
      repository: r
    }, n);
    const s = i.include;
    if (!s) continue;
    const o = T6l(s);
    switch (o.kind) {
      case 0:
        bLi({
          ...t,
          selfGrammar: t.baseGrammar
        }, n);
        break;
      case 1:
        bLi(t, n);
        break;
      case 2:
        $Is(o.ruleName, {
          ...t,
          repository: r
        }, n);
        break;
      case 3:
      case 4:
        const a = o.scopeName === t.selfGrammar.scopeName ? t.selfGrammar : o.scopeName === t.baseGrammar.scopeName ? t.baseGrammar : void 0;
        if (a) {
          const c = {
            baseGrammar: t.baseGrammar,
            selfGrammar: a,
            repository: r
          };
          o.kind === 4 ? $Is(o.ruleName, c, n) : bLi(c, n);
        } else o.kind === 4 ? n.add(new F6l(o.scopeName, o.ruleName)) : n.add(new OUt(o.scopeName));
        break;
    }
  }
}
function T6l(e) {
  if (e === "$base") return new $6l();
  if (e === "$self") return new H6l();
  const t = e.indexOf("#");
  if (t === -1) return new G6l(e);
  if (t === 0) return new W6l(e.substring(1));
  {
    const n = e.substring(0, t),
      i = e.substring(t + 1);
    return new j6l(n, i);
  }
}
function mHw(e) {
  return e;
}
function gHw(e) {
  return e;
}
function E6l(e, t, n, i, r, s, o, a) {
  const c = t.content.length;
  let l = !1,
    u = -1;
  if (o) {
    const g = KEf(e, t, n, i, r, s);
    r = g.stack, i = g.linePos, n = g.isFirstLine, u = g.anchorPosition;
  }
  const h = Date.now();
  for (; !l;) {
    if (a !== 0 && Date.now() - h > a) return new YIs(r, !0);
    p();
  }
  return new YIs(r, !1);
  function p() {
    const g = YEf(e, t, n, i, r, u);
    if (!g) {
      s.produce(r, c), l = !0;
      return;
    }
    const f = g.captureIndices,
      v = g.matchedRuleId,
      b = f && f.length > 0 ? f[0].end > i : !1;
    if (v === q6l) {
      const y = r.getRule(e);
      s.produce(r, f[0].start), r = r.withContentNameScopesList(r.nameScopesList), pEn(e, t, n, r, s, y.endCaptures, f), s.produce(r, f[0].end);
      const w = r;
      if (r = r.parent, u = w.getAnchorPos(), !b && w.getEnterPos() === i) {
        r = w, s.produce(r, c), l = !0;
        return;
      }
    } else {
      const y = e.getRule(v);
      s.produce(r, f[0].start);
      const w = r,
        E = y.getName(t.content, f),
        x = r.contentNameScopesList.pushAttributed(E, e);
      if (r = r.push(v, i, u, f[0].end === c, null, x, x), y instanceof TLi) {
        const A = y;
        pEn(e, t, n, r, s, A.beginCaptures, f), s.produce(r, f[0].end), u = f[0].end;
        const M = A.getContentName(t.content, f),
          D = x.pushAttributed(M, e);
        if (r = r.withContentNameScopesList(D), A.endHasBackReferences && (r = r.withEndRule(A.getEndWithResolvedBackReferences(t.content, f))), !b && w.hasSameRuleAs(r)) {
          r = r.pop(), s.produce(r, c), l = !0;
          return;
        }
      } else if (y instanceof fEn) {
        const A = y;
        pEn(e, t, n, r, s, A.beginCaptures, f), s.produce(r, f[0].end), u = f[0].end;
        const M = A.getContentName(t.content, f),
          D = x.pushAttributed(M, e);
        if (r = r.withContentNameScopesList(D), A.whileHasBackReferences && (r = r.withEndRule(A.getWhileWithResolvedBackReferences(t.content, f))), !b && w.hasSameRuleAs(r)) {
          r = r.pop(), s.produce(r, c), l = !0;
          return;
        }
      } else if (pEn(e, t, n, r, s, y.captures, f), s.produce(r, f[0].end), r = r.pop(), !b) {
        r = r.safePop(), s.produce(r, c), l = !0;
        return;
      }
    }
    f[0].end > i && (i = f[0].end, n = !1);
  }
}
function KEf(e, t, n, i, r, s) {
  let o = r.beginRuleCapturedEOL ? 0 : -1;
  const a = [];
  for (let c = r; c; c = c.pop()) {
    const l = c.getRule(e);
    l instanceof fEn && a.push({
      rule: l,
      stack: c
    });
  }
  for (let c = a.pop(); c; c = a.pop()) {
    const {
        ruleScanner: l,
        findOptions: u
      } = QEf(c.rule, e, c.stack.endRule, n, i === o),
      h = l.findNextMatchSync(t, i, u);
    if (h) {
      if (h.ruleId !== jIs) {
        r = c.stack.pop();
        break;
      }
      h.captureIndices && h.captureIndices.length && (s.produce(c.stack, h.captureIndices[0].start), pEn(e, t, n, c.stack, s, c.rule.whileCaptures, h.captureIndices), s.produce(c.stack, h.captureIndices[0].end), o = h.captureIndices[0].end, h.captureIndices[0].end > i && (i = h.captureIndices[0].end, n = !1));
    } else {
      r = c.stack.pop();
      break;
    }
  }
  return {
    stack: r,
    linePos: i,
    anchorPosition: o,
    isFirstLine: n
  };
}
function YEf(e, t, n, i, r, s) {
  const o = XEf(e, t, n, i, r, s),
    a = e.getInjections();
  if (a.length === 0) return o;
  const c = ZEf(a, e, t, n, i, r, s);
  if (!c) return o;
  if (!o) return c;
  const l = o.captureIndices[0].start,
    u = c.captureIndices[0].start;
  return u < l || c.priorityMatch && u === l ? c : o;
}
function XEf(e, t, n, i, r, s) {
  const o = r.getRule(e),
    {
      ruleScanner: a,
      findOptions: c
    } = I6l(o, e, r.endRule, n, i === s),
    l = a.findNextMatchSync(t, i, c);
  return l ? {
    captureIndices: l.captureIndices,
    matchedRuleId: l.ruleId
  } : null;
}
function ZEf(e, t, n, i, r, s, o) {
  let a = Number.MAX_VALUE,
    c = null,
    l,
    u = 0;
  const h = s.contentNameScopesList.getScopeNames();
  for (let p = 0, g = e.length; p < g; p++) {
    const f = e[p];
    if (!f.matcher(h)) continue;
    const v = t.getRule(f.ruleId),
      {
        ruleScanner: b,
        findOptions: y
      } = I6l(v, t, null, i, r === o),
      w = b.findNextMatchSync(n, r, y);
    if (!w) continue;
    const E = w.captureIndices[0].start;
    if (!(E >= a) && (a = E, c = w.captureIndices, l = w.ruleId, u = f.priority, a === r)) break;
  }
  return c ? {
    priorityMatch: u === -1,
    captureIndices: c,
    matchedRuleId: l
  } : null;
}
function I6l(e, t, n, i, r) {
  if (KIs) {
    const o = e.compile(t, n),
      a = x6l(i, r);
    return {
      ruleScanner: o,
      findOptions: a
    };
  }
  return {
    ruleScanner: e.compileAG(t, n, i, r),
    findOptions: 0
  };
}
function QEf(e, t, n, i, r) {
  if (KIs) {
    const o = e.compileWhile(t, n),
      a = x6l(i, r);
    return {
      ruleScanner: o,
      findOptions: a
    };
  }
  return {
    ruleScanner: e.compileWhileAG(t, n, i, r),
    findOptions: 0
  };
}
function x6l(e, t) {
  let n = 0;
  return e || (n |= 1), t || (n |= 4), n;
}
function pEn(e, t, n, i, r, s, o) {
  if (s.length === 0) return;
  const a = t.content,
    c = Math.min(s.length, o.length),
    l = [],
    u = o[0].end;
  for (let h = 0; h < c; h++) {
    const p = s[h];
    if (p === null) continue;
    const g = o[h];
    if (g.length === 0) continue;
    if (g.start > u) break;
    for (; l.length > 0 && l[l.length - 1].endPos <= g.start;) r.produceFromScopes(l[l.length - 1].scopes, l[l.length - 1].endPos), l.pop();
    if (l.length > 0 ? r.produceFromScopes(l[l.length - 1].scopes, g.start) : r.produce(i, g.start), p.retokenizeCapturedWithRuleId) {
      const v = p.getName(a, o),
        b = i.contentNameScopesList.pushAttributed(v, e),
        y = p.getContentName(a, o),
        w = b.pushAttributed(y, e),
        E = i.push(p.retokenizeCapturedWithRuleId, g.start, -1, !1, null, b, w),
        x = e.createOnigString(a.substring(0, g.end));
      E6l(e, x, n && g.start === 0, g.start, E, r, !1, 0), C6l(x);
      continue;
    }
    const f = p.getName(a, o);
    if (f !== null) {
      const b = (l.length > 0 ? l[l.length - 1].scopes : i.contentNameScopesList).pushAttributed(f, e);
      l.push(new Z6l(b, g.end));
    }
  }
  for (; l.length > 0;) r.produceFromScopes(l[l.length - 1].scopes, l[l.length - 1].endPos), l.pop();
}
function JEf(e, t, n, i, r, s, o, a) {
  return new Q6l(e, t, n, i, r, s, o, a);
}
function A6l(e, t, n, i, r) {
  const s = _Li(t, SLi),
    o = qIs.getCompiledRuleId(n, i, r.repository);
  for (const a of s) e.push({
    debugSelector: t,
    matcher: a.matcher,
    ruleId: o,
    grammar: r,
    priority: a.priority
  });
}
function SLi(e, t) {
  if (t.length < e.length) return !1;
  let n = 0;
  return e.every(i => {
    for (let r = n; r < t.length; r++) if (eIf(t[r], i)) return n = r + 1, !0;
    return !1;
  });
}
function eIf(e, t) {
  if (!e) return !1;
  if (e === t) return !0;
  const n = t.length;
  return e.length > n && e.substr(0, n) === t && e[n] === ".";
}
function R6l(e, t) {
  return e = UEf(e), e.repository = e.repository || {}, e.repository.$self = {
    $vscodeTextmateLocation: e.$vscodeTextmateLocation,
    patterns: e.patterns,
    name: e.scopeName
  }, e.repository.$base = t || e.repository.$self, e;
}