function iBk(t) {
  const e = J9k(t.config),
    n = t.candidates.map(i => ({
      candidate: i,
      ...nBk(i, t.nowMs, e)
    }));
  return n.sort((i, r) => i.candidate.isExactMatch !== r.candidate.isExactMatch ? i.candidate.isExactMatch ? -1 : 1 : i.candidate.isExactMatch && i.candidate.isExactModeNameMatch !== r.candidate.isExactModeNameMatch ? i.candidate.isExactModeNameMatch ? -1 : 1 : i.candidate.lexicalTier !== r.candidate.lexicalTier ? i.candidate.lexicalTier - r.candidate.lexicalTier : i.candidate.isPinned !== r.candidate.isPinned ? i.candidate.isPinned ? -1 : 1 : i.hasPersonalEvidence !== r.hasPersonalEvidence ? i.hasPersonalEvidence ? -1 : 1 : i.hasPersonalEvidence && r.hasPersonalEvidence && i.personalScore !== r.personalScore ? r.personalScore - i.personalScore : i.candidate.lexicalScore !== r.candidate.lexicalScore ? r.candidate.lexicalScore - i.candidate.lexicalScore : t.compareFallback({
    first: i.candidate,
    second: r.candidate
  })), n.map((i, r) => ({
    item: i.candidate.item,
    rank: r,
    lexicalTier: i.candidate.lexicalTier,
    lexicalScore: i.candidate.lexicalScore,
    isExactMatch: i.candidate.isExactMatch,
    isPinned: i.candidate.isPinned,
    personalScore: i.personalScore,
    hasPersonalEvidence: i.hasPersonalEvidence
  }));
}
var Dos,
  hpf,
  ppf,
  mpf,
  fpf,
  _G,
  pol,
  gpf,
  vpf,
  _pf,
  bpf,
  ypf,
  Spf,
  kpf,
  rBk = L({
    "slash-ranking.js"() {
      "use strict";

      E(), Dos = 10080 * 60 * 1e3, hpf = .8, ppf = 5, mpf = .05, fpf = 672 * 60 * 60 * 1e3, _G = {
        halfLifeMs: Dos,
        teamPseudoCountCap: hpf,
        teamMinSampleCount: ppf,
        teamMinScore: mpf,
        discoveryPersonalRecencyWindowMs: fpf,
        policy: "strict_tiers",
        visibleItemCount: 5,
        discoverySlotIndices: [3, 4],
        protectedTopCount: 3,
        maxDiscoveryScoreDeficit: .25,
        discoverySeed: ""
      }, pol = new WeakMap(), gpf = 0, vpf = 1, _pf = 2, bpf = 3, ypf = 4, Spf = 5, kpf = 6;
    }
  });
function sBk(t) {
  return `${Cpf}${JSON.stringify([t.kind, t.scope, t.scopeId ?? null, t.id])}`;
}
function wpf(t) {
  return sBk(t);
}
var Cpf,
  Tpf = L({
    "slash-item-identity.js"() {
      "use strict";

      E(), Cpf = "slash:v1:";
    }
  });
function oBk(t) {
  return t === "skill" || t === "command" || t === "subagent";
}
function ize(t) {
  return t.trim().toLowerCase().replace(/^\//, "");
}
function aBk(t) {
  const e = t.trim();
  return e ? /^[a-z0-9_\s-]+$/.test(e) ? e.split(/[\s_-]+/).filter(Boolean).map(n => Ppf[n] ?? n.charAt(0).toUpperCase() + n.slice(1)).join(" ") : e : "";
}
function lBk(t) {
  let e = 0;
  for (;;) {
    const n = t.indexOf(". ", e);
    if (n === -1) return t.trim();
    if (t[n - 2] !== ".") return t.slice(0, n + 1).trim();
    e = n + 2;
  }
}
function cBk(t) {
  const e = t.split(/\r?\n/)[0] ?? "";
  return lBk(e.replace(/^#+\s*/, "").trim());
}
function uBk(t) {
  return t.replace(/^#+\s*/, "").trim();
}
function FIi(t) {
  if (t.omitDescriptionFromSearch === !0 || t.description == null) return;
  const e = t.description.split(/\r?\n/)[0] ?? "",
    n = uBk(e);
  if (n.length !== 0) return n.length > vol ? n.slice(0, vol) : n;
}
function dBk(t) {
  const e = FIi(t),
    n = [t.name, ...(t.searchAliases ?? []), ...(e ? [e] : [])];
  return {
    id: t.id,
    value: t.name,
    keywords: [...n]
  };
}
function hBk(t) {
  return (t.searchAliases ?? []).map(e => ize(e)).filter(e => e.length > 0);
}
function pBk(t, e) {
  const n = FIi(t);
  if (n == null) return null;
  const i = n.toLowerCase(),
    r = ize(e);
  if (i.indexOf(r) !== -1) return n;
  const o = r.split(/\s+/).filter(a => a.length > 0);
  if (o.length > 1) {
    for (const a of o) if (i.indexOf(a) === -1) return null;
    return n;
  }
  return null;
}
function mBk(t, e) {
  if (!hol(t)) return null;
  const n = t.searchKeywords?.find(s => ize(s) === e);
  if (n === void 0) return null;
  const i = FIi(t),
    r = i ? ` \u2219 ${i}` : "";
  return {
    searchDescription: {
      text: `${n}${r}`,
      matches: [{
        start: 0,
        end: n.length
      }]
    }
  };
}
function fBk(t, e) {
  const n = t.trailingText;
  if (n == null || n.length === 0) return null;
  const i = ize(e);
  return n.toLowerCase().includes(i) ? n : null;
}
function gBk(t, e) {
  const n = FIi(t);
  if (n == null) return null;
  const i = n.toLowerCase().indexOf(e);
  return i === -1 ? null : {
    description: n,
    descriptionMatch: [{
      start: i,
      end: i + e.length
    }]
  };
}
function vBk(t, e) {
  const n = Q9k(t);
  if (n == null) return null;
  const i = n.label,
    r = i.toLowerCase().indexOf(e);
  if (r === -1) return null;
  const s = "Created by ",
    o = FIi(t),
    a = o ? ` \u2219 ${o}` : "";
  return {
    creator: i,
    source: n.source,
    searchDescription: {
      text: `${s}${i}${a}`,
      matches: [{
        start: s.length + r,
        end: s.length + r + e.length
      }]
    }
  };
}
function mol(t, e, n) {
  const i = e.toLowerCase().indexOf(n);
  return i === -1 ? {
    ...t,
    description: e,
    descriptionIsSearchExcerpt: !0
  } : {
    ...t,
    description: e,
    descriptionMatch: [{
      start: i,
      end: i + n.length
    }],
    descriptionIsSearchExcerpt: !0
  };
}
function Nos(t, e) {
  const n = ize(e),
    i = t.name.toLowerCase().indexOf(n);
  if (i !== -1) return {
    ...t,
    labelMatch: [{
      start: i,
      end: i + n.length
    }]
  };
  const r = gBk(t, n);
  return r !== null ? {
    ...t,
    description: r.description,
    descriptionMatch: r.descriptionMatch
  } : {
    ...t
  };
}
function _Bk(t, e) {
  if (t.lastUsedTime != null && e.lastUsedTime != null) return e.lastUsedTime - t.lastUsedTime;
  if (t.lastUsedTime != null) return -1;
  if (e.lastUsedTime != null) return 1;
  const n = fol(t),
    i = fol(e);
  if (n !== i) return n ? -1 : 1;
  if (n) return 0;
  const r = t.name.localeCompare(e.name);
  return r !== 0 ? r : t.id.localeCompare(e.id);
}
function Epf(t) {
  return t.type === "mode" || t.sectionTitle?.trim() === "Modes";
}
function fol(t) {
  return t.slashSubject?.kind === "model" && t.sectionTitle?.trim() === "Models";
}
function Ipf(t) {
  return Epf(t) ? 0 : fol(t) ? 1 : 2;
}
function bBk(t, e) {
  const n = t.slashSubject !== void 0 && e !== void 0 ? e.evidenceBySubjectKey.get(wpf(t.slashSubject)) : void 0;
  return t.legacyMruRank === void 0 ? n ?? {} : {
    ...n,
    legacyMruRank: t.legacyMruRank
  };
}
function yBk(t) {
  const e = `${t.length}\0${t.map(n => `${n.id}${n.name}${(n.searchAliases ?? []).join("")}${n.omitDescriptionFromSearch === !0 ? "" : n.description ?? ""}`).join("")}`;
  return (e !== Lpf || yol === void 0) && (Lpf = e, yol = new rC(t.map(n => dBk(n)))), yol;
}
function Los(t, e, n) {
  const i = ize(e);
  if (i.length === 0) return [];
  const r = yBk(t),
    s = e.trim(),
    o = i.split(/\s+/)[0] ?? i,
    a = o.length < i.length,
    l = [];
  for (const u of t) {
    const d = u.name.toLowerCase(),
      h = hBk(u),
      p = d === o,
      f = h.some(T => T === o);
    if (o.length > 0 && (p || f) && (!a || u.selectionConsumesTypedQuery === !0)) {
      l.push({
        tier: Oos,
        score: Number.MAX_SAFE_INTEGER,
        isExactMatch: !0,
        item: Nos(u, o)
      });
      continue;
    }
    const g = d.indexOf(i),
      _ = h.length > 0 ? h.reduce((T, I) => {
        const A = I.indexOf(i);
        return A === -1 ? T : T === -1 ? A : Math.min(T, A);
      }, -1) : -1;
    if (g === 0) {
      const T = r.score(u.id, s);
      if (T <= 0) continue;
      l.push({
        tier: Oos,
        score: T,
        isExactMatch: !1,
        item: {
          ...u,
          labelMatch: [{
            start: g,
            end: g + i.length
          }]
        }
      });
      continue;
    }
    if (_ === 0) {
      const T = r.score(u.id, s);
      if (T <= 0) continue;
      l.push({
        tier: Oos,
        score: T,
        isExactMatch: !1,
        item: Nos(u, e)
      });
      continue;
    }
    if (g > 0) {
      const T = r.score(u.id, s);
      if (T <= 0) continue;
      l.push({
        tier: _ol,
        score: T,
        isExactMatch: !1,
        item: {
          ...u,
          labelMatch: [{
            start: g,
            end: g + i.length
          }]
        }
      });
      continue;
    }
    if (_ > 0) {
      const T = r.score(u.id, s);
      if (T <= 0) continue;
      l.push({
        tier: _ol,
        score: T,
        isExactMatch: !1,
        item: Nos(u, e)
      });
      continue;
    }
    const b = rC.scoreSingle(u.name, i),
      y = r.score(u.id, s),
      S = pBk(u, e),
      k = vBk(u, i),
      w = S === null && k === null && b <= 0 && y <= 0 ? mBk(u, i) : null;
    if (S && !d.includes(i) && b <= 0) {
      if (k !== null && k.source !== "authorship") {
        const I = rC.scoreSingle(k.creator, i);
        I > 0 && l.push({
          tier: Fos,
          score: I,
          isExactMatch: !1,
          item: mol(u, S, i)
        });
        continue;
      }
      const T = rC.scoreSingle(S, i);
      T > 0 && l.push({
        tier: bol,
        score: T,
        isExactMatch: !1,
        item: mol(u, S, i)
      });
      continue;
    }
    if (y > 0) l.push({
      tier: Mpf,
      score: y,
      isExactMatch: !1,
      item: Nos(u, e)
    });else if (S && !d.includes(i) && b > 0) {
      const T = rC.scoreSingle(S, i);
      T > 0 && l.push({
        tier: bol,
        score: T,
        isExactMatch: !1,
        item: mol(u, S, i)
      });
    } else if (k !== null) {
      const T = rC.scoreSingle(k.creator, i);
      T > 0 && l.push({
        tier: k.source === "authorship" ? Dpf : Fos,
        score: T,
        isExactMatch: !1,
        item: {
          ...u,
          searchDescription: k.searchDescription
        }
      });
    } else if (w !== null) l.push({
      tier: Fos,
      score: rC.scoreSingle(i, i),
      isExactMatch: !1,
      item: {
        ...u,
        searchDescription: w.searchDescription
      }
    });else {
      const T = fBk(u, e);
      if (T) {
        const I = rC.scoreSingle(T, i);
        I > 0 && l.push({
          tier: Npf,
          score: I,
          isExactMatch: !1,
          item: u
        });
      }
    }
  }
  const c = l.map(u => ({
    item: u.item,
    isPinned: u.item.isPinned === !0,
    evidence: bBk(u.item, n),
    lexicalTier: u.tier,
    lexicalScore: u.score,
    isExactMatch: u.isExactMatch,
    isExactModeNameMatch: u.isExactMatch && u.item.name.toLowerCase() === o && Epf(u.item)
  }));
  return iBk({
    candidates: c,
    nowMs: n?.rankingTimestampMs ?? Date.now(),
    config: n?.config,
    compareFallback: ({
      first: u,
      second: d
    }) => _Bk(u.item, d.item)
  }).map(u => u.item);
}
function xpf(t) {
  return [...t].sort((e, n) => {
    if (e.lastUsedTime != null && n.lastUsedTime != null) return n.lastUsedTime - e.lastUsedTime;
    if (e.lastUsedTime != null) return -1;
    if (n.lastUsedTime != null) return 1;
    const i = (gol[e.type] ?? 99) - (gol[n.type] ?? 99);
    if (i !== 0) return i;
    const r = Ipf(e),
      s = Ipf(n),
      o = r - s;
    if (o !== 0) return o;
    if (r !== 2) return 0;
    const a = e.name.localeCompare(n.name);
    return a !== 0 ? a : e.id.localeCompare(n.id);
  });
}
function Apf(t, e = {}) {
  if (e.variant === "glass") {
    const r = new Map();
    for (const a of t) {
      const l = a.sectionTitle?.trim() || Sol[a.type],
        c = r.get(l) ?? [];
      c.push(a), r.set(l, c);
    }
    const s = ["Skills", "Commands", "Modes", "Subagents", "Models", "Projects", "Open", "Actions", "Mentions", "Other"],
      o = new Map(s.map((a, l) => [a, l]));
    return [...r.entries()].sort(([a], [l]) => {
      const c = o.get(a) ?? Number.MAX_SAFE_INTEGER,
        u = o.get(l) ?? Number.MAX_SAFE_INTEGER;
      return c !== u ? c - u : a.localeCompare(l);
    }).map(([a, l]) => {
      const c = Rpf[a];
      return {
        title: a,
        items: l,
        ...(c !== void 0 ? {
          visibleItemsCount: c
        } : {})
      };
    });
  }
  const n = ["skill", "command", "mode", "subagent", "action"],
    i = new Map();
  for (const r of t) {
    const s = i.get(r.type) ?? [];
    s.push(r), i.set(r.type, s);
  }
  return n.filter(r => i.has(r)).map(r => ({
    title: Sol[r],
    items: i.get(r) ?? []
  }));
}
var Rpf,
  gol,
  vol,
  Ppf,
  Oos,
  _ol,
  Mpf,
  Fos,
  bol,
  Dpf,
  Npf,
  Lpf,
  yol,
  Sol,
  kol = L({
    "composerSlashMenuUtils.js"() {
      "use strict";

      E(), Rt(), Ros(), cpf(), rBk(), Tpf(), Rpf = {
        Modes: LIi + 1
      }, gol = {
        skill: 0,
        command: 1,
        mode: 2,
        subagent: 3,
        action: 4,
        mention: 5,
        heading: 99,
        divider: 99
      }, vol = 500, Ppf = {
        ai: "AI",
        api: "API",
        aws: "AWS",
        ce: "CE",
        cd: "CD",
        ci: "CI",
        cli: "CLI",
        css: "CSS",
        db: "DB",
        emfile: "EMFILE",
        gcp: "GCP",
        github: "GitHub",
        grpc: "gRPC",
        html: "HTML",
        http: "HTTP",
        ide: "IDE",
        ios: "iOS",
        json: "JSON",
        mcp: "MCP",
        oom: "OOM",
        pr: "PR",
        rpc: "RPC",
        s3: "S3",
        sdk: "SDK",
        sql: "SQL",
        ssh: "SSH",
        ui: "UI",
        uri: "URI",
        url: "URL",
        ux: "UX",
        xss: "XSS",
        yaml: "YAML"
      }, Oos = gpf, _ol = vpf, Mpf = _pf, Fos = bpf, bol = ypf, Dpf = Spf, Npf = kpf, Sol = {
        skill: "Skills",
        command: "Commands",
        mode: "Modes",
        subagent: "Subagents",
        action: "Actions",
        mention: "Mentions",
        heading: "Other",
        divider: "Other"
      };
    }
  });
import { jsx as gV, jsxs as wol, Fragment as SBk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Col } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as kBk } from "./react-runtime/react/esm-index-production.js";
function wBk() {
  return {
    root: [RVt.textBase, RVt.root],
    title: RVt.title,
    path: RVt.path,
    description: RVt.description,
    body: RVt.body
  };
}
function CBk(t) {
  const e = Col(7),
    {
      logoUrl: n
    } = t,
    [i, r] = kBk(!1);
  if (i) {
    let l;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = gV("span", {
      "aria-hidden": !0,
      className: "cursor-ui-3nfvp2 cursor-ui-2lah0s",
      children: gV($t, {
        name: "cube",
        size: "sm",
        color: "tertiary"
      })
    }), e[0] = l) : l = e[0], l;
  }
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = () => r(!0), e[1] = s) : s = e[1];
  let o;
  e[2] !== n ? (o = l => {
    i_i({
      src: n,
      naturalWidth: l.currentTarget.naturalWidth,
      naturalHeight: l.currentTarget.naturalHeight
    }) && r(!0);
  }, e[2] = n, e[3] = o) : o = e[3];
  let a;
  return e[4] !== n || e[5] !== o ? (a = gV("img", {
    src: n,
    alt: "",
    draggable: !1,
    className: "cursor-ui-1lliihq cursor-ui-ncpac4 cursor-ui-1d74i34 cursor-ui-19kjcj4 cursor-ui-16uee96 cursor-ui-2lah0s",
    onError: s,
    onLoad: o
  }), e[4] = n, e[5] = o, e[6] = a) : a = e[6], a;
}
function Opf(t) {
  const e = Col(15),
    {
      icon: n,
      name: i,
      pluginName: r,
      onClick: s
    } = t;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = gV("span", {
    children: "Created by"
  }), e[0] = o) : o = e[0];
  let a;
  e[1] !== i ? (a = wol("span", {
    className: "cursor-ui-t0psk2",
    children: [o, " ", gV("span", {
      children: i
    })]
  }), e[1] = i, e[2] = a) : a = e[2];
  let l;
  e[3] !== n || e[4] !== a ? (l = wol(SBk, {
    children: [n, a]
  }), e[3] = n, e[4] = a, e[5] = l) : l = e[5];
  const c = l;
  if (s === void 0) {
    let f;
    return e[6] !== c ? (f = gV("span", {
      className: "cursor-ui-qcrz7y cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-10iwvqk cursor-ui-eq5yr9 cursor-ui-t7dq6l cursor-ui-2lwn1j cursor-ui-493x5y cursor-ui-b6dno7 cursor-ui-1c1uobl cursor-ui-yri2b cursor-ui-4b2ntj cursor-ui-jb2p0i cursor-ui-1qlqyl8 cursor-ui-15bjb6t cursor-ui-1pd3egz cursor-ui-1yc453h",
      children: c
    }), e[6] = c, e[7] = f) : f = e[7], f;
  }
  const u = `Open ${r ?? i} plugin`;
  let d;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (d = [Tol.attribution, Tol.attributionClickable], e[8] = d) : d = e[8];
  let h;
  e[9] !== s ? (h = f => {
    f.preventDefault(), f.stopPropagation(), s();
  }, e[9] = s, e[10] = h) : h = e[10];
  let p;
  return e[11] !== c || e[12] !== u || e[13] !== h ? (p = gV(Fn, {
    variant: "text",
    size: "sm",
    frame: "content",
    "aria-label": u,
    rootStyle: d,
    onClick: h,
    children: c
  }), e[11] = c, e[12] = u, e[13] = h, e[14] = p) : p = e[14], p;
}
function Dat(t) {
  const e = Col(27),
    {
      title: n,
      description: i,
      path: r,
      pluginAttribution: s,
      onPluginAttributionClick: o,
      author: a,
      body: l,
      preserveTitle: c,
      fromCursor: u
    } = t,
    d = c === void 0 ? !1 : c,
    h = u === void 0 ? !1 : u;
  let p;
  e[0] !== i ? (p = i?.trim().replace(/^#+\s*/, "") ?? "", e[0] = i, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] !== r ? (g = r?.trim(), e[2] = r, e[3] = g) : g = e[3];
  const _ = g;
  let b;
  e[4] !== a ? (b = a?.trim(), e[4] = a, e[5] = b) : b = e[5];
  const y = b;
  let S;
  e[6] !== l ? (S = l?.trim() ?? "", e[6] = l, e[7] = S) : S = e[7];
  const k = S,
    w = k.length > 0 && k !== f;
  let T;
  if (e[8] !== y || e[9] !== k || e[10] !== h || e[11] !== o || e[12] !== _ || e[13] !== s || e[14] !== d || e[15] !== w || e[16] !== n || e[17] !== f) {
    const I = wBk(),
      A = Cc(I.root),
      P = Cc(I.title),
      M = Cc(I.path),
      N = Cc(I.description),
      O = Cc(I.body),
      U = s?.publisherDisplayName;
    let j;
    e[19] !== h || e[20] !== o || e[21] !== s || e[22] !== U ? (j = s !== void 0 && U !== void 0 ? gV(Opf, {
      icon: s.logoUrl ? gV(CBk, {
        logoUrl: s.logoUrl
      }, `${s.displayName}:${s.logoUrl}`) : gV("span", {
        "aria-hidden": !0,
        className: "cursor-ui-3nfvp2 cursor-ui-2lah0s",
        children: gV($t, {
          name: "cube",
          size: "sm",
          color: "tertiary"
        })
      }),
      name: U,
      pluginName: s.displayName,
      onClick: o
    }) : h ? gV(Opf, {
      icon: gV("span", {
        "aria-hidden": !0,
        className: "cursor-ui-3nfvp2 cursor-ui-2lah0s",
        children: gV($t, {
          name: "cursor-logo",
          variant: "filled",
          size: "sm",
          color: "primary"
        })
      }),
      name: "Cursor"
    }) : null, e[19] = h, e[20] = o, e[21] = s, e[22] = U, e[23] = j) : j = e[23];
    const $ = j;
    let H;
    e[24] !== d || e[25] !== n ? (H = d ? n : aBk(n), e[24] = d, e[25] = n, e[26] = H) : H = e[26], T = wol("span", {
      className: A.className,
      style: A.style,
      children: [gV("span", {
        className: pi("ui-slash-menu__structured-tooltip-title", P.className),
        style: P.style,
        children: H
      }), $ !== null ? $ : _ ? gV("span", {
        className: pi("ui-slash-menu__structured-tooltip-path", M.className),
        style: M.style,
        children: _
      }) : null, $ === null && y ? gV("span", {
        className: pi("ui-slash-menu__structured-tooltip-author", M.className),
        style: M.style,
        children: `Created by ${y}`
      }) : null, f.length > 0 ? gV("span", {
        className: pi("ui-slash-menu__structured-tooltip-description", N.className),
        style: N.style,
        children: f
      }) : null, w ? gV("span", {
        className: pi("ui-slash-menu__structured-tooltip-body", O.className),
        style: O.style,
        children: k
      }) : f.length === 0 && k.length > 0 ? gV("span", {
        className: pi("ui-slash-menu__structured-tooltip-body", O.className),
        style: O.style,
        children: k
      }) : null]
    }), e[8] = y, e[9] = k, e[10] = h, e[11] = o, e[12] = _, e[13] = s, e[14] = d, e[15] = w, e[16] = n, e[17] = f, e[18] = T;
  } else T = e[18];
  return T;
}
var RVt,
  Tol,
  Fpf = L({
    "ComposerSlashMenuTooltipContent.js"() {
      "use strict";

      E(), Rt(), H4(), kol(), RVt = {
        textBase: {
          kGuDYH: "cursor-ui-11wthnw",
          kLWn49: "cursor-ui-1ja60sm",
          kb6lSQ: "cursor-ui-vu1jfw",
          $$css: !0
        },
        root: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-137clkk",
          $$css: !0
        },
        title: {
          kMwMTN: "cursor-ui-1wd3ewq",
          $$css: !0
        },
        path: {
          kMwMTN: "cursor-ui-4b2ntj",
          kTgw9: "cursor-ui-1yn0g08",
          $$css: !0
        },
        description: {
          kMwMTN: "cursor-ui-19aaqeu",
          $$css: !0
        },
        body: {
          kMwMTN: "cursor-ui-19aaqeu",
          kORKVm: "cursor-ui-1odjw0f",
          kskxy: "cursor-ui-1mu601j",
          khDVqt: "cursor-ui-126k92a",
          kTgw9: "cursor-ui-13faqbe",
          $$css: !0
        }
      }, Tol = {
        attribution: {
          kSGwAc: "cursor-ui-qcrz7y",
          k1xSpc: "cursor-ui-3nfvp2",
          kGNEyG: "cursor-ui-6s0dn4",
          k1C7PZ: "cursor-ui-10iwvqk",
          kzqmXN: "cursor-ui-eq5yr9",
          kZKoxP: "cursor-ui-t7dq6l",
          kAzted: "cursor-ui-2lwn1j",
          kLKAdn: "cursor-ui-493x5y",
          kGO01o: "cursor-ui-b6dno7",
          kZCmMZ: "cursor-ui-1c1uobl",
          kwRFfy: "cursor-ui-yri2b",
          kMwMTN: "cursor-ui-4b2ntj",
          kMv6JI: "cursor-ui-jb2p0i",
          kGuDYH: "cursor-ui-1qlqyl8",
          kLWn49: "cursor-ui-15bjb6t",
          k63SB2: "cursor-ui-1pd3egz",
          k9WMMc: "cursor-ui-1yc453h",
          $$css: !0
        },
        attributionClickable: {
          kMwMTN: "cursor-ui-4b2ntj cursor-ui-7gh5u8",
          $$css: !0
        }
      };
    }
  });
import { jsx as TBk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import "./react-runtime/react/esm-compiler-runtime-production.js";
function EBk(t) {
  return oBk(t.type) ? TBk(Dat, {
    author: t.authorshipLabel,
    description: t.description,
    fromCursor: t.fromCursor,
    path: t.path,
    pluginAttribution: t.pluginAttribution,
    onPluginAttributionClick: t.onPluginAttributionClick,
    title: t.title
  }) : null;
}
function Eol(t) {
  const e = EBk(t);
  return e != null ? () => e : null;
}
var Bpf = L({
  "composerStructuredSlashTooltip.js"() {
    "use strict";

    E(), Rt(), Fpf(), kol();
  }
});
import { jsx as E2, jsxs as Lpe, Fragment as PVt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Upf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as IBk, useCallback as jpf } from "./react-runtime/react/esm-index-production.js";
function $pf({
  variant: t
}) {
  return {
    titleWrap: [hie.titleWrap, t === "glass" ? hie.titleWrapGlass : hie.titleWrapDefault],
    leadingIcons: hie.leadingIcons,
    title: hie.title,
    titleMention: hie.titleMention,
    titlePriority: hie.titlePriority,
    argumentHint: hie.argumentHint,
    titlePrimary: hie.titlePrimary,
    titleSecondary: hie.titleSecondary,
    tooltipType: hie.tooltipType,
    pinButton: hie.pinButton,
    pinIconUnpinned: hie.pinIconUnpinned,
    highlight: hie.highlight,
    leadingIcon: hie.leadingIcon,
    trailingText: hie.trailingText
  };
}
function Bos(t, e, n) {
  if (e && e.length > 0) {
    const i = jwn(t, e);
    return tFe(i.text, i.matches, n);
  }
  return E2(zwt, {
    text: t
  });
}
function Hpf(t) {
  switch (t) {
    case "skill":
      return "Skill";
    case "command":
      return "Command";
    case "mode":
      return "Mode";
    case "subagent":
      return "Subagent";
    case "action":
    case "mention":
      return "";
    case "heading":
    case "divider":
      return "";
    default:
      {
        const e = t;
        throw new Error(`Unhandled item type: ${e}`);
      }
  }
}
function xBk(t) {
  switch (t) {
    case "skill":
      return "skills";
    case "command":
      return "lightning";
    case "subagent":
      return "agent";
    default:
      return;
  }
}
function Wpf(t) {
  const e = fGe(t.iconAppearance);
  if (e) return E2(Lne, {
    value: e
  });
  if (t.leadingIcon) return typeof t.leadingIcon == "string" ? t_e(t.leadingIcon) ? E2($t, {
    color: "tertiary",
    name: t.leadingIcon
  }) : null : t.leadingIcon;
  const n = xBk(t.type);
  return n ? E2($t, {
    color: "tertiary",
    name: n
  }) : null;
}
function Gpf(t, e) {
  const n = t.match(/^(.*)(\/.+)(\s+skill)$/);
  if (n) {
    const [, i, r, s] = n;
    return Lpe(PVt, {
      children: [E2("span", {
        ...Cc(e.titleSecondary),
        children: i
      }), E2("span", {
        ...Cc(e.titlePrimary),
        children: r
      }), E2("span", {
        ...Cc(e.titleSecondary),
        children: s
      })]
    });
  }
  return t;
}
function ABk({
  item: t,
  onSelect: e,
  isSearching: n = !1,
  itemPrefix: i,
  variant: r,
  mentionMenuFlatIndex: s
}) {
  const {
      mentionSidePreview: o
    } = lpf(),
    a = K9k(),
    l = IBk(null),
    c = jpf(ee => {
      ee.preventDefault(), ee.stopPropagation();
    }, []),
    u = jpf(ee => {
      ee.preventDefault(), ee.stopPropagation(), t.onTogglePin?.();
    }, [t]),
    d = r === "glass",
    h = $pf({
      variant: r
    }),
    p = Cc(h.highlight),
    f = pi("ui-slash-menu__highlight", p.className),
    g = (ee, te) => tFe(ee, te, f),
    _ = d && t.searchDescription === void 0 && (t.type === "skill" || t.type === "command" || t.type === "subagent"),
    b = t.searchDescription?.text ?? (t.description ? t.description.replace(/^#+\s*/, "") : void 0),
    y = t.searchDescription?.matches ?? t.descriptionMatch,
    S = _ ? void 0 : b && y && y.length > 0 ? (() => {
      const ee = jwn(b, y);
      return g(ee.text, ee.matches);
    })() : t.type === "mention" && b ? Bos(b, y, f) : b,
    k = Eol({
      type: t.type,
      title: t.tooltipTitle ?? t.name,
      description: t.description,
      path: t.tooltipPath,
      authorshipLabel: t.authorshipLabel
    }) ?? t.tooltip,
    w = Hpf(t.type),
    T = Cc(h.tooltipType),
    I = n && w ? () => Lpe(PVt, {
      children: [E2("span", {
        className: pi("ui-slash-menu__tooltip-type", T.className),
        style: T.style,
        children: w
      }), typeof k == "function" ? k() : k]
    }) : k,
    A = t.type === "action",
    P = t.labelMatch && t.labelMatch.length > 0,
    M = A ? P ? g(t.name, t.labelMatch) : Gpf(t.name, h) : Lpe(PVt, {
      children: [i, t.type === "mention" ? Bos(t.name, t.labelMatch, f) : g(t.name, t.labelMatch), t.argumentHint ? Lpe("span", {
        ...Cc(h.argumentHint),
        children: [" ", t.argumentHint]
      }) : null]
    }),
    N = d ? Wpf(t) : null,
    O = t.icon != null && N != null,
    U = t.icon != null || N != null ? O ? Lpe("span", {
      ...Cc(h.leadingIcons),
      children: [t.icon, E2("span", {
        ...Cc(h.leadingIcon),
        children: N
      })]
    }) : N ? E2("span", {
      ...Cc(h.leadingIcon),
      children: N
    }) : t.icon : void 0,
    j = d && t.trailingText ? E2("span", {
      ...Cc(h.trailingText),
      children: t.trailingText
    }) : null,
    $ = Cc(h.pinButton),
    H = t.type === "skill" && t.onTogglePin ? E2("button", {
      "aria-label": t.isPinned ? `Unpin ${t.name}` : `Pin ${t.name}`,
      className: pi("ui-slash-menu__pin-button", $.className),
      style: $.style,
      "data-pinned": t.isPinned ? "true" : void 0,
      onClick: u,
      onMouseDown: c,
      tabIndex: -1,
      title: t.isPinned ? "Unpin" : "Pin",
      type: "button",
      children: E2($t, {
        color: t.isPinned ? "primary" : "tertiary",
        name: "pin",
        rootStyle: t.isPinned ? void 0 : h.pinIconUnpinned,
        variant: t.isPinned ? "filled" : "outline"
      })
    }) : void 0,
    W = o !== null && t.type === "mention" && Xsl(t.payload),
    z = Cc(h.titleWrap),
    K = Cc(h.title, t.type === "mention" && h.titleMention, !!j && h.titlePriority),
    G = E2(Cl.Item, {
      ref: W ? l : void 0,
      mentionMenuFlatIndex: s,
      onSelect: e,
      onMouseDown: t.onMouseDown,
      closeOnSelect: t.closeOnSelect ?? !0,
      label: A ? t.name : `${i}${t.name}`,
      description: S,
      variant: "muted",
      tooltip: I,
      leading: U,
      trailing: H,
      wideLeftSection: O,
      children: Lpe("span", {
        className: pi("ui-slash-menu__item-title-wrap", z.className),
        style: z.style,
        children: [E2("span", {
          className: pi("ui-slash-menu__item-title", K.className),
          style: K.style,
          children: M
        }), j]
      })
    });
  if (!W || o === null) return G;
  const Y = s !== void 0 && a === s;
  let Q = null;
  if (Y) {
    const ee = Qsl(t);
    if (ee !== null) {
      const te = ipf(sol, o.plugins),
        ie = l.current?.closest(".ui-slash-menu__content") ?? null,
        re = o.resolveMentionSidePreviewCursorIgnore?.(ee);
      Q = aol(te, ee, {
        flatIndex: s ?? 0,
        menuContentElement: ie,
        rowElement: l.current,
        mentionCursorIgnore: re,
        onMentionCursorIgnoreOverlayClick: re && o.onMentionSidePreviewCursorIgnoreClick ? () => {
          o.onMentionSidePreviewCursorIgnoreClick?.(ee);
        } : void 0
      });
    }
  }
  const X = Q != null;
  return Lpe(Cl.SubMenu, {
    open: X,
    placement: "right-start",
    anchorRef: l,
    offset: 6,
    closeOnSelect: !1,
    virtualFocus: !0,
    children: [G, Q != null ? E2(E9a, {
      variant: r,
      children: Q
    }) : null]
  });
}
function qpf(t, e) {
  if (t.searchDescription !== void 0) return t.searchDescription.text;
  if (e === "glass" && (t.type === "skill" || t.type === "command" || t.type === "subagent")) return;
  const i = t.description?.replace(/^#+\s*/, "");
  return i || void 0;
}
function RBk(t) {
  const e = Upf(74),
    {
      entry: n,
      index: i,
      onSelectItem: r,
      onAddSkill: s,
      onToggleSection: o,
      isSearching: a,
      itemPrefix: l,
      variant: c
    } = t;
  if (n.kind === "addSkill") {
    let z;
    e[0] !== s ? (z = () => s?.(), e[0] = s, e[1] = z) : z = e[1];
    let K;
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (K = E2($t, {
      name: "add"
    }), e[2] = K) : K = e[2];
    let G;
    return e[3] !== i || e[4] !== z ? (G = E2(Cl.VirtualizedItem, {
      index: i,
      onSelect: z,
      closeOnSelect: !0,
      leading: K,
      children: "Add Skills"
    }), e[3] = i, e[4] = z, e[5] = G) : G = e[5], G;
  }
  if (n.kind === "showMore") {
    const z = `Show ${n.remainingCount} more`;
    let K;
    e[6] !== n.sectionExpansionKey || e[7] !== o ? (K = () => o?.(n.sectionExpansionKey), e[6] = n.sectionExpansionKey, e[7] = o, e[8] = K) : K = e[8];
    let G;
    return e[9] !== i || e[10] !== z || e[11] !== K ? (G = E2(Cl.VirtualizedItem, {
      index: i,
      onSelect: K,
      closeOnSelect: !1,
      variant: "muted",
      children: z
    }), e[9] = i, e[10] = z, e[11] = K, e[12] = G) : G = e[12], G;
  }
  const u = n.item,
    d = c === "glass";
  let h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U;
  if (e[13] !== i || e[14] !== d || e[15] !== a || e[16] !== u || e[17] !== l || e[18] !== r || e[19] !== c) {
    const z = $pf({
        variant: c
      }),
      K = Cc(z.highlight),
      G = pi("ui-slash-menu__highlight", K.className),
      Y = (ge, _e) => tFe(ge, _e, G),
      Q = qpf(u, c),
      X = u.searchDescription?.matches ?? u.descriptionMatch,
      ee = Q ? X && X.length > 0 ? (() => {
        const ge = jwn(Q, X);
        return Y(ge.text, ge.matches);
      })() : u.type === "mention" && Q ? Bos(Q, X, G) : Q : void 0,
      te = u.type === "action",
      ie = u.labelMatch && u.labelMatch.length > 0;
    O = te ? ie ? Y(u.name, u.labelMatch) : Gpf(u.name, z) : Lpe(PVt, {
      children: [l, u.type === "mention" ? Bos(u.name, u.labelMatch, G) : Y(u.name, u.labelMatch), u.argumentHint ? Lpe("span", {
        ...Cc(z.argumentHint),
        children: [" ", u.argumentHint]
      }) : null]
    });
    let re;
    e[38] !== d || e[39] !== u ? (re = d ? Wpf(u) : null, e[38] = d, e[39] = u, e[40] = re) : re = e[40];
    const se = re,
      oe = u.icon != null && se != null,
      le = u.icon != null || se != null ? oe ? Lpe("span", {
        ...Cc(z.leadingIcons),
        children: [u.icon, E2("span", {
          ...Cc(z.leadingIcon),
          children: se
        })]
      }) : se ? E2("span", {
        ...Cc(z.leadingIcon),
        children: se
      }) : u.icon : void 0,
      ce = Eol({
        type: u.type,
        title: u.tooltipTitle ?? u.name,
        description: u.description,
        path: u.tooltipPath,
        authorshipLabel: u.authorshipLabel
      }) ?? u.tooltip;
    let ae;
    e[41] !== u.type ? (ae = Hpf(u.type), e[41] = u.type, e[42] = ae) : ae = e[42];
    const de = ae,
      ue = Cc(z.tooltipType),
      pe = a && de ? () => Lpe(PVt, {
        children: [E2("span", {
          className: pi("ui-slash-menu__tooltip-type", ue.className),
          style: ue.style,
          children: de
        }), typeof ce == "function" ? ce() : ce]
      }) : ce,
      me = Cc(z.pinButton),
      fe = u.type === "skill" && u.onTogglePin ? E2("button", {
        "aria-label": u.isPinned ? `Unpin ${u.name}` : `Pin ${u.name}`,
        className: pi("ui-slash-menu__pin-button", me.className),
        style: me.style,
        "data-pinned": u.isPinned ? "true" : void 0,
        onClick: ge => {
          ge.preventDefault(), ge.stopPropagation(), u.onTogglePin?.();
        },
        onMouseDown: PBk,
        tabIndex: -1,
        title: u.isPinned ? "Unpin" : "Pin",
        type: "button",
        children: E2($t, {
          color: u.isPinned ? "primary" : "tertiary",
          name: "pin",
          rootStyle: u.isPinned ? void 0 : z.pinIconUnpinned,
          variant: u.isPinned ? "filled" : "outline"
        })
      }) : void 0;
    U = d && u.trailingText ? E2("span", {
      ...Cc(z.trailingText),
      children: u.trailingText
    }) : null;
    const be = Cc(z.titleWrap);
    N = Cc(z.title, u.type === "mention" && z.titleMention, !!U && z.titlePriority), h = Cl.VirtualizedItem, w = i, e[43] !== u || e[44] !== r ? (T = () => r(u), e[43] = u, e[44] = r, e[45] = T) : T = e[45], I = u.onMouseDown, A = u.closeOnSelect ?? !0, P = le, M = oe, f = fe, g = ee, _ = pe, b = `${u.type}:${u.id}`, y = "muted", S = pi("ui-slash-menu__item-title-wrap", be.className), k = be.style, p = pi("ui-slash-menu__item-title", N.className), e[13] = i, e[14] = d, e[15] = a, e[16] = u, e[17] = l, e[18] = r, e[19] = c, e[20] = h, e[21] = p, e[22] = f, e[23] = g, e[24] = _, e[25] = b, e[26] = y, e[27] = S, e[28] = k, e[29] = w, e[30] = T, e[31] = I, e[32] = A, e[33] = P, e[34] = M, e[35] = N, e[36] = O, e[37] = U;
  } else h = e[20], p = e[21], f = e[22], g = e[23], _ = e[24], b = e[25], y = e[26], S = e[27], k = e[28], w = e[29], T = e[30], I = e[31], A = e[32], P = e[33], M = e[34], N = e[35], O = e[36], U = e[37];
  let j;
  e[46] !== p || e[47] !== N.style || e[48] !== O ? (j = E2("span", {
    className: p,
    style: N.style,
    children: O
  }), e[46] = p, e[47] = N.style, e[48] = O, e[49] = j) : j = e[49];
  let $;
  e[50] !== j || e[51] !== S || e[52] !== k || e[53] !== U ? ($ = Lpe("span", {
    className: S,
    style: k,
    children: [j, U]
  }), e[50] = j, e[51] = S, e[52] = k, e[53] = U, e[54] = $) : $ = e[54];
  let H;
  e[55] !== h || e[56] !== f || e[57] !== g || e[58] !== _ || e[59] !== b || e[60] !== y || e[61] !== $ || e[62] !== w || e[63] !== T || e[64] !== I || e[65] !== A || e[66] !== P || e[67] !== M ? (H = E2(h, {
    index: w,
    onSelect: T,
    onMouseDown: I,
    closeOnSelect: A,
    leading: P,
    wideLeftSection: M,
    trailing: f,
    description: g,
    tooltip: _,
    tooltipContentKey: b,
    variant: y,
    children: $
  }), e[55] = h, e[56] = f, e[57] = g, e[58] = _, e[59] = b, e[60] = y, e[61] = $, e[62] = w, e[63] = T, e[64] = I, e[65] = A, e[66] = P, e[67] = M, e[68] = H) : H = e[68];
  const W = H;
  if (n.sectionHeaderTitle) {
    let z;
    e[69] !== n.sectionHeaderTitle ? (z = E2(Cl.VirtualizedSectionHeader, {
      title: n.sectionHeaderTitle
    }), e[69] = n.sectionHeaderTitle, e[70] = z) : z = e[70];
    let K;
    return e[71] !== W || e[72] !== z ? (K = Lpe(PVt, {
      children: [z, W]
    }), e[71] = W, e[72] = z, e[73] = K) : K = e[73], K;
  }
  return W;
}