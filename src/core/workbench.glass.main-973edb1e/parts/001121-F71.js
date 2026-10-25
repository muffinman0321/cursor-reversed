function F71(t) {
  if (!t) return [];
  if (!t.settings || !Array.isArray(t.settings)) return [];
  let e = t.settings,
    n = [],
    i = 0;
  for (let r = 0, s = e.length; r < s; r++) {
    let o = e[r];
    if (!o.settings) continue;
    let a;
    if (typeof o.scope == "string") {
      let d = o.scope;
      d = d.replace(/^[,]+/, ""), d = d.replace(/[,]+$/, ""), a = d.split(",");
    } else Array.isArray(o.scope) ? a = o.scope : a = [""];
    let l = -1;
    if (typeof o.settings.fontStyle == "string") {
      l = 0;
      let d = o.settings.fontStyle.split(" ");
      for (let h = 0, p = d.length; h < p; h++) switch (d[h]) {
        case "italic":
          l = l | 1;
          break;
        case "bold":
          l = l | 2;
          break;
        case "underline":
          l = l | 4;
          break;
        case "strikethrough":
          l = l | 8;
          break;
      }
    }
    let c = null;
    typeof o.settings.foreground == "string" && GUh(o.settings.foreground) && (c = o.settings.foreground);
    let u = null;
    typeof o.settings.background == "string" && GUh(o.settings.background) && (u = o.settings.background);
    for (let d = 0, h = a.length; d < h; d++) {
      let f = a[d].trim().split(" "),
        g = f[f.length - 1],
        _ = null;
      f.length > 1 && (_ = f.slice(0, f.length - 1), _.reverse()), n[i++] = new njh(g, _, r, l, c, u);
    }
  }
  return n;
}
function B71(t, e) {
  t.sort((l, c) => {
    let u = HUh(l.scope, c.scope);
    return u !== 0 || (u = WUh(l.parentScopes, c.parentScopes), u !== 0) ? u : l.index - c.index;
  });
  let n = 0,
    i = "#000000",
    r = "#ffffff";
  for (; t.length >= 1 && t[0].scope === "";) {
    let l = t.shift();
    l.fontStyle !== -1 && (n = l.fontStyle), l.foreground !== null && (i = l.foreground), l.background !== null && (r = l.background);
  }
  let s = new ijh(e),
    o = new Ava(n, s.getId(i), s.getId(r)),
    a = new sjh(new lFr(0, null, -1, 0, 0), []);
  for (let l = 0, c = t.length; l < c; l++) {
    let u = t[l];
    a.insert(0, u.scope, u.parentScopes, u.fontStyle, s.getId(u.foreground), s.getId(u.background));
  }
  return new Jmi(s, o, a);
}
function JAA(t) {
  return t;
}
function eRA(t) {
  return t;
}
function nFr(t, e) {
  const n = [],
    i = U71(t);
  let r = i.next();
  for (; r !== null;) {
    let l = 0;
    if (r.length === 2 && r.charAt(1) === ":") {
      switch (r.charAt(0)) {
        case "R":
          l = 1;
          break;
        case "L":
          l = -1;
          break;
        default:
          console.log(`Unknown priority ${r} in scope selector`);
      }
      r = i.next();
    }
    let c = o();
    if (n.push({
      matcher: c,
      priority: l
    }), r !== ",") break;
    r = i.next();
  }
  return n;
  function s() {
    if (r === "-") {
      r = i.next();
      const l = s();
      return c => !!l && !l(c);
    }
    if (r === "(") {
      r = i.next();
      const l = a();
      return r === ")" && (r = i.next()), l;
    }
    if (zUh(r)) {
      const l = [];
      do l.push(r), r = i.next(); while (zUh(r));
      return c => e(l, c);
    }
    return null;
  }
  function o() {
    const l = [];
    let c = s();
    for (; c;) l.push(c), c = s();
    return u => l.every(d => d(u));
  }
  function a() {
    const l = [];
    let c = o();
    for (; c && (l.push(c), r === "|" || r === ",");) {
      do r = i.next(); while (r === "|" || r === ",");
      c = o();
    }
    return u => l.some(d => d(u));
  }
}
function zUh(t) {
  return !!t && !!t.match(/[\w\.:]+/);
}
function U71(t) {
  let e = /([LR]:|[\w\.:][\w\.:\-]*|[\,\|\-\(\)])/g,
    n = e.exec(t);
  return {
    next: () => {
      if (!n) return null;
      const i = n[0];
      return n = e.exec(t), i;
    }
  };
}
function VUh(t) {
  typeof t.dispose == "function" && t.dispose();
}
function j71(t, e, n, i) {
  const r = n.lookup(t.scopeName);
  if (!r) {
    if (t.scopeName === e) throw new Error(`No grammar provided for <${e}>`);
    return;
  }
  const s = n.lookup(e);
  t instanceof HSn ? iFr({
    baseGrammar: s,
    selfGrammar: r
  }, i) : Iva(t.ruleName, {
    baseGrammar: s,
    selfGrammar: r,
    repository: r.repository
  }, i);
  const o = n.injections(t.scopeName);
  if (o) for (const a of o) i.add(new HSn(a));
}
function Iva(t, e, n) {
  if (e.repository && e.repository[t]) {
    const i = e.repository[t];
    rFr([i], e, n);
  }
}
function iFr(t, e) {
  t.selfGrammar.patterns && Array.isArray(t.selfGrammar.patterns) && rFr(t.selfGrammar.patterns, {
    ...t,
    repository: t.selfGrammar.repository
  }, e), t.selfGrammar.injections && rFr(Object.values(t.selfGrammar.injections), {
    ...t,
    repository: t.selfGrammar.repository
  }, e);
}
function rFr(t, e, n) {
  for (const i of t) {
    if (n.visitedRule.has(i)) continue;
    n.visitedRule.add(i);
    const r = i.repository ? jUh({}, e.repository, i.repository) : e.repository;
    Array.isArray(i.patterns) && rFr(i.patterns, {
      ...e,
      repository: r
    }, n);
    const s = i.include;
    if (!s) continue;
    const o = KUh(s);
    switch (o.kind) {
      case 0:
        iFr({
          ...e,
          selfGrammar: e.baseGrammar
        }, n);
        break;
      case 1:
        iFr(e, n);
        break;
      case 2:
        Iva(o.ruleName, {
          ...e,
          repository: r
        }, n);
        break;
      case 3:
      case 4:
        const a = o.scopeName === e.selfGrammar.scopeName ? e.selfGrammar : o.scopeName === e.baseGrammar.scopeName ? e.baseGrammar : void 0;
        if (a) {
          const l = {
            baseGrammar: e.baseGrammar,
            selfGrammar: a,
            repository: r
          };
          o.kind === 4 ? Iva(o.ruleName, l, n) : iFr(l, n);
        } else o.kind === 4 ? n.add(new ojh(o.scopeName, o.ruleName)) : n.add(new HSn(o.scopeName));
        break;
    }
  }
}
function KUh(t) {
  if (t === "$base") return new cjh();
  if (t === "$self") return new ujh();
  const e = t.indexOf("#");
  if (e === -1) return new hjh(t);
  if (e === 0) return new djh(t.substring(1));
  {
    const n = t.substring(0, e),
      i = t.substring(e + 1);
    return new pjh(n, i);
  }
}
function tRA(t) {
  return t;
}
function nRA(t) {
  return t;
}
function YUh(t, e, n, i, r, s, o, a) {
  const l = e.content.length;
  let c = !1,
    u = -1;
  if (o) {
    const p = $71(t, e, n, i, r, s);
    r = p.stack, i = p.linePos, n = p.isFirstLine, u = p.anchorPosition;
  }
  const d = Date.now();
  for (; !c;) {
    if (a !== 0 && Date.now() - d > a) return new Ova(r, !0);
    h();
  }
  return new Ova(r, !1);
  function h() {
    const p = H71(t, e, n, i, r, u);
    if (!p) {
      s.produce(r, l), c = !0;
      return;
    }
    const f = p.captureIndices,
      g = p.matchedRuleId,
      _ = f && f.length > 0 ? f[0].end > i : !1;
    if (g === fjh) {
      const b = r.getRule(t);
      s.produce(r, f[0].start), r = r.withContentNameScopesList(r.nameScopesList), Qmi(t, e, n, r, s, b.endCaptures, f), s.produce(r, f[0].end);
      const y = r;
      if (r = r.parent, u = y.getAnchorPos(), !_ && y.getEnterPos() === i) {
        r = y, s.produce(r, l), c = !0;
        return;
      }
    } else {
      const b = t.getRule(g);
      s.produce(r, f[0].start);
      const y = r,
        S = b.getName(e.content, f),
        k = r.contentNameScopesList.pushAttributed(S, t);
      if (r = r.push(g, i, u, f[0].end === l, null, k, k), b instanceof cFr) {
        const w = b;
        Qmi(t, e, n, r, s, w.beginCaptures, f), s.produce(r, f[0].end), u = f[0].end;
        const T = w.getContentName(e.content, f),
          I = k.pushAttributed(T, t);
        if (r = r.withContentNameScopesList(I), w.endHasBackReferences && (r = r.withEndRule(w.getEndWithResolvedBackReferences(e.content, f))), !_ && y.hasSameRuleAs(r)) {
          r = r.pop(), s.produce(r, l), c = !0;
          return;
        }
      } else if (b instanceof efi) {
        const w = b;
        Qmi(t, e, n, r, s, w.beginCaptures, f), s.produce(r, f[0].end), u = f[0].end;
        const T = w.getContentName(e.content, f),
          I = k.pushAttributed(T, t);
        if (r = r.withContentNameScopesList(I), w.whileHasBackReferences && (r = r.withEndRule(w.getWhileWithResolvedBackReferences(e.content, f))), !_ && y.hasSameRuleAs(r)) {
          r = r.pop(), s.produce(r, l), c = !0;
          return;
        }
      } else if (Qmi(t, e, n, r, s, b.captures, f), s.produce(r, f[0].end), r = r.pop(), !_) {
        r = r.safePop(), s.produce(r, l), c = !0;
        return;
      }
    }
    f[0].end > i && (i = f[0].end, n = !1);
  }
}
function $71(t, e, n, i, r, s) {
  let o = r.beginRuleCapturedEOL ? 0 : -1;
  const a = [];
  for (let l = r; l; l = l.pop()) {
    const c = l.getRule(t);
    c instanceof efi && a.push({
      rule: c,
      stack: l
    });
  }
  for (let l = a.pop(); l; l = a.pop()) {
    const {
        ruleScanner: c,
        findOptions: u
      } = q71(l.rule, t, l.stack.endRule, n, i === o),
      d = c.findNextMatchSync(e, i, u);
    if (d) {
      if (d.ruleId !== Pva) {
        r = l.stack.pop();
        break;
      }
      d.captureIndices && d.captureIndices.length && (s.produce(l.stack, d.captureIndices[0].start), Qmi(t, e, n, l.stack, s, l.rule.whileCaptures, d.captureIndices), s.produce(l.stack, d.captureIndices[0].end), o = d.captureIndices[0].end, d.captureIndices[0].end > i && (i = d.captureIndices[0].end, n = !1));
    } else {
      r = l.stack.pop();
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
function H71(t, e, n, i, r, s) {
  const o = W71(t, e, n, i, r, s),
    a = t.getInjections();
  if (a.length === 0) return o;
  const l = G71(a, t, e, n, i, r, s);
  if (!l) return o;
  if (!o) return l;
  const c = o.captureIndices[0].start,
    u = l.captureIndices[0].start;
  return u < c || l.priorityMatch && u === c ? l : o;
}
function W71(t, e, n, i, r, s) {
  const o = r.getRule(t),
    {
      ruleScanner: a,
      findOptions: l
    } = XUh(o, t, r.endRule, n, i === s),
    c = a.findNextMatchSync(e, i, l);
  return c ? {
    captureIndices: c.captureIndices,
    matchedRuleId: c.ruleId
  } : null;
}
function G71(t, e, n, i, r, s, o) {
  let a = Number.MAX_VALUE,
    l = null,
    c,
    u = 0;
  const d = s.contentNameScopesList.getScopeNames();
  for (let h = 0, p = t.length; h < p; h++) {
    const f = t[h];
    if (!f.matcher(d)) continue;
    const g = e.getRule(f.ruleId),
      {
        ruleScanner: _,
        findOptions: b
      } = XUh(g, e, null, i, r === o),
      y = _.findNextMatchSync(n, r, b);
    if (!y) continue;
    const S = y.captureIndices[0].start;
    if (!(S >= a) && (a = S, l = y.captureIndices, c = y.ruleId, u = f.priority, a === r)) break;
  }
  return l ? {
    priorityMatch: u === -1,
    captureIndices: l,
    matchedRuleId: c
  } : null;
}
function XUh(t, e, n, i, r) {
  if (Lva) {
    const o = t.compile(e, n),
      a = QUh(i, r);
    return {
      ruleScanner: o,
      findOptions: a
    };
  }
  return {
    ruleScanner: t.compileAG(e, n, i, r),
    findOptions: 0
  };
}
function q71(t, e, n, i, r) {
  if (Lva) {
    const o = t.compileWhile(e, n),
      a = QUh(i, r);
    return {
      ruleScanner: o,
      findOptions: a
    };
  }
  return {
    ruleScanner: t.compileWhileAG(e, n, i, r),
    findOptions: 0
  };
}
function QUh(t, e) {
  let n = 0;
  return t || (n |= 1), e || (n |= 4), n;
}
function Qmi(t, e, n, i, r, s, o) {
  if (s.length === 0) return;
  const a = e.content,
    l = Math.min(s.length, o.length),
    c = [],
    u = o[0].end;
  for (let d = 0; d < l; d++) {
    const h = s[d];
    if (h === null) continue;
    const p = o[d];
    if (p.length === 0) continue;
    if (p.start > u) break;
    for (; c.length > 0 && c[c.length - 1].endPos <= p.start;) r.produceFromScopes(c[c.length - 1].scopes, c[c.length - 1].endPos), c.pop();
    if (c.length > 0 ? r.produceFromScopes(c[c.length - 1].scopes, p.start) : r.produce(i, p.start), h.retokenizeCapturedWithRuleId) {
      const g = h.getName(a, o),
        _ = i.contentNameScopesList.pushAttributed(g, t),
        b = h.getContentName(a, o),
        y = _.pushAttributed(b, t),
        S = i.push(h.retokenizeCapturedWithRuleId, p.start, -1, !1, null, _, y),
        k = t.createOnigString(a.substring(0, p.end));
      YUh(t, k, n && p.start === 0, p.start, S, r, !1, 0), VUh(k);
      continue;
    }
    const f = h.getName(a, o);
    if (f !== null) {
      const _ = (c.length > 0 ? c[c.length - 1].scopes : i.contentNameScopesList).pushAttributed(f, t);
      c.push(new yjh(_, p.end));
    }
  }
  for (; c.length > 0;) r.produceFromScopes(c[c.length - 1].scopes, c[c.length - 1].endPos), c.pop();
}
function z71(t, e, n, i, r, s, o, a) {
  return new Sjh(t, e, n, i, r, s, o, a);
}
function ZUh(t, e, n, i, r) {
  const s = nFr(e, sFr),
    o = Dva.getCompiledRuleId(n, i, r.repository);
  for (const a of s) t.push({
    debugSelector: e,
    matcher: a.matcher,
    ruleId: o,
    grammar: r,
    priority: a.priority
  });
}
function sFr(t, e) {
  if (e.length < t.length) return !1;
  let n = 0;
  return t.every(i => {
    for (let r = n; r < e.length; r++) if (V71(e[r], i)) return n = r + 1, !0;
    return !1;
  });
}
function V71(t, e) {
  if (!t) return !1;
  if (t === e) return !0;
  const n = e.length;
  return t.length > n && t.substr(0, n) === e && t[n] === ".";
}
function JUh(t, e) {
  return t = M71(t), t.repository = t.repository || {}, t.repository.$self = {
    $vscodeTextmateLocation: t.$vscodeTextmateLocation,
    patterns: t.patterns,
    name: t.scopeName
  }, t.repository.$base = e || t.repository.$self, t;
}