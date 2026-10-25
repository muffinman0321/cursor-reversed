function Ap_(e) {
  const t = e.trim();
  return t ? /^[a-z0-9_\s-]+$/.test(t) ? t.split(/[\s_-]+/).filter(Boolean).map(n => cyh[n] ?? n.charAt(0).toUpperCase() + n.slice(1)).join(" ") : t : "";
}
function Rp_(e) {
  let t = 0;
  for (;;) {
    const n = e.indexOf(". ", t);
    if (n === -1) return e.trim();
    if (e[n - 2] !== ".") return e.slice(0, n + 1).trim();
    t = n + 2;
  }
}
function Mp_(e) {
  const t = e.split(/\r?\n/)[0] ?? "";
  return Rp_(t.replace(/^#+\s*/, "").trim());
}
function Dp_(e) {
  return e.replace(/^#+\s*/, "").trim();
}
function u5n(e) {
  if (e.omitDescriptionFromSearch === !0 || e.description == null) return;
  const t = e.description.split(/\r?\n/)[0] ?? "",
    n = Dp_(t);
  if (n.length !== 0) return n.length > dCo ? n.slice(0, dCo) : n;
}
function Pp_(e) {
  const t = u5n(e),
    n = [e.name, ...(e.searchAliases ?? []), ...(t ? [t] : [])];
  return {
    id: e.id,
    value: e.name,
    keywords: [...n]
  };
}
function Lp_(e) {
  return (e.searchAliases ?? []).map(t => lNe(t)).filter(t => t.length > 0);
}
function Np_(e, t) {
  const n = u5n(e);
  if (n == null) return null;
  const i = n.toLowerCase(),
    r = lNe(t);
  if (i.indexOf(r) !== -1) return n;
  const o = r.split(/\s+/).filter(a => a.length > 0);
  if (o.length > 1) {
    for (const a of o) if (i.indexOf(a) === -1) return null;
    return n;
  }
  return null;
}
function Op_(e, t) {
  if (!oCo(e)) return null;
  const n = e.searchKeywords?.find(s => lNe(s) === t);
  if (n === void 0) return null;
  const i = u5n(e),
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
function Fp_(e, t) {
  const n = e.trailingText;
  if (n == null || n.length === 0) return null;
  const i = lNe(t);
  return n.toLowerCase().includes(i) ? n : null;
}
function Bp_(e, t) {
  const n = u5n(e);
  if (n == null) return null;
  const i = n.toLowerCase().indexOf(t);
  return i === -1 ? null : {
    description: n,
    descriptionMatch: [{
      start: i,
      end: i + t.length
    }]
  };
}
function Up_(e, t) {
  const n = bp_(e);
  if (n == null) return null;
  const i = n.label,
    r = i.toLowerCase().indexOf(t);
  if (r === -1) return null;
  const s = "Created by ",
    o = u5n(e),
    a = o ? ` \u2219 ${o}` : "";
  return {
    creator: i,
    source: n.source,
    searchDescription: {
      text: `${s}${i}${a}`,
      matches: [{
        start: s.length + r,
        end: s.length + r + t.length
      }]
    }
  };
}
function cCo(e, t, n) {
  const i = t.toLowerCase().indexOf(n);
  return i === -1 ? {
    ...e,
    description: t,
    descriptionIsSearchExcerpt: !0
  } : {
    ...e,
    description: t,
    descriptionMatch: [{
      start: i,
      end: i + n.length
    }],
    descriptionIsSearchExcerpt: !0
  };
}
function hJi(e, t) {
  const n = lNe(t),
    i = e.name.toLowerCase().indexOf(n);
  if (i !== -1) return {
    ...e,
    labelMatch: [{
      start: i,
      end: i + n.length
    }]
  };
  const r = Bp_(e, n);
  return r !== null ? {
    ...e,
    description: r.description,
    descriptionMatch: r.descriptionMatch
  } : {
    ...e
  };
}
function $p_(e, t) {
  if (e.lastUsedTime != null && t.lastUsedTime != null) return t.lastUsedTime - e.lastUsedTime;
  if (e.lastUsedTime != null) return -1;
  if (t.lastUsedTime != null) return 1;
  const n = lCo(e),
    i = lCo(t);
  if (n !== i) return n ? -1 : 1;
  if (n) return 0;
  const r = e.name.localeCompare(t.name);
  return r !== 0 ? r : e.id.localeCompare(t.id);
}
function iyh(e) {
  return e.type === "mode" || e.sectionTitle?.trim() === "Modes";
}
function lCo(e) {
  return e.slashSubject?.kind === "model" && e.sectionTitle?.trim() === "Models";
}
function ryh(e) {
  return iyh(e) ? 0 : lCo(e) ? 1 : 2;
}
function Hp_(e, t) {
  const n = e.slashSubject !== void 0 && t !== void 0 ? t.evidenceBySubjectKey.get(eyh(e.slashSubject)) : void 0;
  return e.legacyMruRank === void 0 ? n ?? {} : {
    ...n,
    legacyMruRank: e.legacyMruRank
  };
}
function Wp_(e) {
  const t = `${e.length}\0${e.map(n => `${n.id}${n.name}${(n.searchAliases ?? []).join("")}${n.omitDescriptionFromSearch === !0 ? "" : n.description ?? ""}`).join("")}`;
  return (t !== hyh || mCo === void 0) && (hyh = t, mCo = new ND(e.map(n => Pp_(n)))), mCo;
}
function pJi(e, t, n) {
  const i = lNe(t);
  if (i.length === 0) return [];
  const r = Wp_(e),
    s = t.trim(),
    o = i.split(/\s+/)[0] ?? i,
    a = o.length < i.length,
    c = [];
  for (const u of e) {
    const h = u.name.toLowerCase(),
      p = Lp_(u),
      g = h === o,
      f = p.some(M => M === o);
    if (o.length > 0 && (g || f) && (!a || u.selectionConsumesTypedQuery === !0)) {
      c.push({
        tier: mJi,
        score: Number.MAX_SAFE_INTEGER,
        isExactMatch: !0,
        item: hJi(u, o)
      });
      continue;
    }
    const v = h.indexOf(i),
      b = p.length > 0 ? p.reduce((M, D) => {
        const L = D.indexOf(i);
        return L === -1 ? M : M === -1 ? L : Math.min(M, L);
      }, -1) : -1;
    if (v === 0) {
      const M = r.score(u.id, s);
      if (M <= 0) continue;
      c.push({
        tier: mJi,
        score: M,
        isExactMatch: !1,
        item: {
          ...u,
          labelMatch: [{
            start: v,
            end: v + i.length
          }]
        }
      });
      continue;
    }
    if (b === 0) {
      const M = r.score(u.id, s);
      if (M <= 0) continue;
      c.push({
        tier: mJi,
        score: M,
        isExactMatch: !1,
        item: hJi(u, t)
      });
      continue;
    }
    if (v > 0) {
      const M = r.score(u.id, s);
      if (M <= 0) continue;
      c.push({
        tier: hCo,
        score: M,
        isExactMatch: !1,
        item: {
          ...u,
          labelMatch: [{
            start: v,
            end: v + i.length
          }]
        }
      });
      continue;
    }
    if (b > 0) {
      const M = r.score(u.id, s);
      if (M <= 0) continue;
      c.push({
        tier: hCo,
        score: M,
        isExactMatch: !1,
        item: hJi(u, t)
      });
      continue;
    }
    const y = ND.scoreSingle(u.name, i),
      w = r.score(u.id, s),
      E = Np_(u, t),
      x = Up_(u, i),
      A = E === null && x === null && y <= 0 && w <= 0 ? Op_(u, i) : null;
    if (E && !h.includes(i) && y <= 0) {
      if (x !== null && x.source !== "authorship") {
        const D = ND.scoreSingle(x.creator, i);
        D > 0 && c.push({
          tier: gJi,
          score: D,
          isExactMatch: !1,
          item: cCo(u, E, i)
        });
        continue;
      }
      const M = ND.scoreSingle(E, i);
      M > 0 && c.push({
        tier: pCo,
        score: M,
        isExactMatch: !1,
        item: cCo(u, E, i)
      });
      continue;
    }
    if (w > 0) c.push({
      tier: lyh,
      score: w,
      isExactMatch: !1,
      item: hJi(u, t)
    });else if (E && !h.includes(i) && y > 0) {
      const M = ND.scoreSingle(E, i);
      M > 0 && c.push({
        tier: pCo,
        score: M,
        isExactMatch: !1,
        item: cCo(u, E, i)
      });
    } else if (x !== null) {
      const M = ND.scoreSingle(x.creator, i);
      M > 0 && c.push({
        tier: x.source === "authorship" ? uyh : gJi,
        score: M,
        isExactMatch: !1,
        item: {
          ...u,
          searchDescription: x.searchDescription
        }
      });
    } else if (A !== null) c.push({
      tier: gJi,
      score: ND.scoreSingle(i, i),
      isExactMatch: !1,
      item: {
        ...u,
        searchDescription: A.searchDescription
      }
    });else {
      const M = Fp_(u, t);
      if (M) {
        const D = ND.scoreSingle(M, i);
        D > 0 && c.push({
          tier: dyh,
          score: D,
          isExactMatch: !1,
          item: u
        });
      }
    }
  }
  const l = c.map(u => ({
    item: u.item,
    isPinned: u.item.isPinned === !0,
    evidence: Hp_(u.item, n),
    lexicalTier: u.tier,
    lexicalScore: u.score,
    isExactMatch: u.isExactMatch,
    isExactModeNameMatch: u.isExactMatch && u.item.name.toLowerCase() === o && iyh(u.item)
  }));
  return Tp_({
    candidates: l,
    nowMs: n?.rankingTimestampMs ?? Date.now(),
    config: n?.config,
    compareFallback: ({
      first: u,
      second: h
    }) => $p_(u.item, h.item)
  }).map(u => u.item);
}
function syh(e) {
  return [...e].sort((t, n) => {
    if (t.lastUsedTime != null && n.lastUsedTime != null) return n.lastUsedTime - t.lastUsedTime;
    if (t.lastUsedTime != null) return -1;
    if (n.lastUsedTime != null) return 1;
    const i = (uCo[t.type] ?? 99) - (uCo[n.type] ?? 99);
    if (i !== 0) return i;
    const r = ryh(t),
      s = ryh(n),
      o = r - s;
    if (o !== 0) return o;
    if (r !== 2) return 0;
    const a = t.name.localeCompare(n.name);
    return a !== 0 ? a : t.id.localeCompare(n.id);
  });
}
function oyh(e, t = {}) {
  if (t.variant === "glass") {
    const r = new Map();
    for (const a of e) {
      const c = a.sectionTitle?.trim() || gCo[a.type],
        l = r.get(c) ?? [];
      l.push(a), r.set(c, l);
    }
    const s = ["Skills", "Commands", "Modes", "Subagents", "Models", "Projects", "Open", "Actions", "Mentions", "Other"],
      o = new Map(s.map((a, c) => [a, c]));
    return [...r.entries()].sort(([a], [c]) => {
      const l = o.get(a) ?? Number.MAX_SAFE_INTEGER,
        u = o.get(c) ?? Number.MAX_SAFE_INTEGER;
      return l !== u ? l - u : a.localeCompare(c);
    }).map(([a, c]) => {
      const l = ayh[a];
      return {
        title: a,
        items: c,
        ...(l !== void 0 ? {
          visibleItemsCount: l
        } : {})
      };
    });
  }
  const n = ["skill", "command", "mode", "subagent", "action"],
    i = new Map();
  for (const r of e) {
    const s = i.get(r.type) ?? [];
    s.push(r), i.set(r.type, s);
  }
  return n.filter(r => i.has(r)).map(r => ({
    title: gCo[r],
    items: i.get(r) ?? []
  }));
}
var ayh,
  uCo,
  dCo,
  cyh,
  mJi,
  hCo,
  lyh,
  gJi,
  pCo,
  uyh,
  dyh,
  hyh,
  mCo,
  gCo,
  fCo = W({
    "composerSlashMenuUtils.js"() {
      "use strict";

      I(), mi(), cJi(), $bh(), Ep_(), nyh(), ayh = {
        Modes: c5n + 1
      }, uCo = {
        skill: 0,
        command: 1,
        mode: 2,
        subagent: 3,
        action: 4,
        mention: 5,
        heading: 99,
        divider: 99
      }, dCo = 500, cyh = {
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
      }, mJi = zbh, hCo = Kbh, lyh = Ybh, gJi = Xbh, pCo = Zbh, uyh = Qbh, dyh = Jbh, gCo = {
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
import { jsx as x8, jsxs as vCo, Fragment as Gp_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _Co } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as jp_ } from "./react-runtime/react/esm-index-production.js";
function Vp_() {
  return {
    root: [Y0t.textBase, Y0t.root],
    title: Y0t.title,
    path: Y0t.path,
    description: Y0t.description,
    body: Y0t.body
  };
}
function qp_(e) {
  const t = _Co(7),
    {
      logoUrl: n
    } = e,
    [i, r] = jp_(!1);
  if (i) {
    let c;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = x8("span", {
      "aria-hidden": !0,
      className: "cursor-ui-3nfvp2 cursor-ui-2lah0s",
      children: x8(ki, {
        name: "cube",
        size: "sm",
        color: "tertiary"
      })
    }), t[0] = c) : c = t[0], c;
  }
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = () => r(!0), t[1] = s) : s = t[1];
  let o;
  t[2] !== n ? (o = c => {
    $3i({
      src: n,
      naturalWidth: c.currentTarget.naturalWidth,
      naturalHeight: c.currentTarget.naturalHeight
    }) && r(!0);
  }, t[2] = n, t[3] = o) : o = t[3];
  let a;
  return t[4] !== n || t[5] !== o ? (a = x8("img", {
    src: n,
    alt: "",
    draggable: !1,
    className: "cursor-ui-1lliihq cursor-ui-ncpac4 cursor-ui-1d74i34 cursor-ui-19kjcj4 cursor-ui-16uee96 cursor-ui-2lah0s",
    onError: s,
    onLoad: o
  }), t[4] = n, t[5] = o, t[6] = a) : a = t[6], a;
}
function pyh(e) {
  const t = _Co(15),
    {
      icon: n,
      name: i,
      pluginName: r,
      onClick: s
    } = e;
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = x8("span", {
    children: "Created by"
  }), t[0] = o) : o = t[0];
  let a;
  t[1] !== i ? (a = vCo("span", {
    className: "cursor-ui-t0psk2",
    children: [o, " ", x8("span", {
      children: i
    })]
  }), t[1] = i, t[2] = a) : a = t[2];
  let c;
  t[3] !== n || t[4] !== a ? (c = vCo(Gp_, {
    children: [n, a]
  }), t[3] = n, t[4] = a, t[5] = c) : c = t[5];
  const l = c;
  if (s === void 0) {
    let f;
    return t[6] !== l ? (f = x8("span", {
      className: "cursor-ui-qcrz7y cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-10iwvqk cursor-ui-eq5yr9 cursor-ui-t7dq6l cursor-ui-2lwn1j cursor-ui-493x5y cursor-ui-b6dno7 cursor-ui-1c1uobl cursor-ui-yri2b cursor-ui-4b2ntj cursor-ui-jb2p0i cursor-ui-1qlqyl8 cursor-ui-15bjb6t cursor-ui-1pd3egz cursor-ui-1yc453h",
      children: l
    }), t[6] = l, t[7] = f) : f = t[7], f;
  }
  const u = `Open ${r ?? i} plugin`;
  let h;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (h = [yCo.attribution, yCo.attributionClickable], t[8] = h) : h = t[8];
  let p;
  t[9] !== s ? (p = f => {
    f.preventDefault(), f.stopPropagation(), s();
  }, t[9] = s, t[10] = p) : p = t[10];
  let g;
  return t[11] !== l || t[12] !== u || t[13] !== p ? (g = x8(Sr, {
    variant: "text",
    size: "sm",
    frame: "content",
    "aria-label": u,
    rootStyle: h,
    onClick: p,
    children: l
  }), t[11] = l, t[12] = u, t[13] = p, t[14] = g) : g = t[14], g;
}
function bCo(e) {
  const t = _Co(27),
    {
      title: n,
      description: i,
      path: r,
      pluginAttribution: s,
      onPluginAttributionClick: o,
      author: a,
      body: c,
      preserveTitle: l,
      fromCursor: u
    } = e,
    h = l === void 0 ? !1 : l,
    p = u === void 0 ? !1 : u;
  let g;
  t[0] !== i ? (g = i?.trim().replace(/^#+\s*/, "") ?? "", t[0] = i, t[1] = g) : g = t[1];
  const f = g;
  let v;
  t[2] !== r ? (v = r?.trim(), t[2] = r, t[3] = v) : v = t[3];
  const b = v;
  let y;
  t[4] !== a ? (y = a?.trim(), t[4] = a, t[5] = y) : y = t[5];
  const w = y;
  let E;
  t[6] !== c ? (E = c?.trim() ?? "", t[6] = c, t[7] = E) : E = t[7];
  const x = E,
    A = x.length > 0 && x !== f;
  let M;
  if (t[8] !== w || t[9] !== x || t[10] !== p || t[11] !== o || t[12] !== b || t[13] !== s || t[14] !== h || t[15] !== A || t[16] !== n || t[17] !== f) {
    const D = Vp_(),
      L = dc(D.root),
      O = dc(D.title),
      F = dc(D.path),
      H = dc(D.description),
      B = dc(D.body),
      G = s?.publisherDisplayName;
    let j;
    t[19] !== p || t[20] !== o || t[21] !== s || t[22] !== G ? (j = s !== void 0 && G !== void 0 ? x8(pyh, {
      icon: s.logoUrl ? x8(qp_, {
        logoUrl: s.logoUrl
      }, `${s.displayName}:${s.logoUrl}`) : x8("span", {
        "aria-hidden": !0,
        className: "cursor-ui-3nfvp2 cursor-ui-2lah0s",
        children: x8(ki, {
          name: "cube",
          size: "sm",
          color: "tertiary"
        })
      }),
      name: G,
      pluginName: s.displayName,
      onClick: o
    }) : p ? x8(pyh, {
      icon: x8("span", {
        "aria-hidden": !0,
        className: "cursor-ui-3nfvp2 cursor-ui-2lah0s",
        children: x8(ki, {
          name: "cursor-logo",
          variant: "filled",
          size: "sm",
          color: "primary"
        })
      }),
      name: "Cursor"
    }) : null, t[19] = p, t[20] = o, t[21] = s, t[22] = G, t[23] = j) : j = t[23];
    const q = j;
    let z;
    t[24] !== h || t[25] !== n ? (z = h ? n : Ap_(n), t[24] = h, t[25] = n, t[26] = z) : z = t[26], M = vCo("span", {
      className: L.className,
      style: L.style,
      children: [x8("span", {
        className: ri("ui-slash-menu__structured-tooltip-title", O.className),
        style: O.style,
        children: z
      }), q !== null ? q : b ? x8("span", {
        className: ri("ui-slash-menu__structured-tooltip-path", F.className),
        style: F.style,
        children: b
      }) : null, q === null && w ? x8("span", {
        className: ri("ui-slash-menu__structured-tooltip-author", F.className),
        style: F.style,
        children: `Created by ${w}`
      }) : null, f.length > 0 ? x8("span", {
        className: ri("ui-slash-menu__structured-tooltip-description", H.className),
        style: H.style,
        children: f
      }) : null, A ? x8("span", {
        className: ri("ui-slash-menu__structured-tooltip-body", B.className),
        style: B.style,
        children: x
      }) : f.length === 0 && x.length > 0 ? x8("span", {
        className: ri("ui-slash-menu__structured-tooltip-body", B.className),
        style: B.style,
        children: x
      }) : null]
    }), t[8] = w, t[9] = x, t[10] = p, t[11] = o, t[12] = b, t[13] = s, t[14] = h, t[15] = A, t[16] = n, t[17] = f, t[18] = M;
  } else M = t[18];
  return M;
}
var Y0t,
  yCo,
  myh = W({
    "ComposerSlashMenuTooltipContent.js"() {
      "use strict";

      I(), mi(), mB(), fCo(), Y0t = {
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
      }, yCo = {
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
import { jsx as zp_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import "./react-runtime/react/esm-compiler-runtime-production.js";
function Kp_(e) {
  return xp_(e.type) ? zp_(bCo, {
    author: e.authorshipLabel,
    description: e.description,
    fromCursor: e.fromCursor,
    path: e.path,
    pluginAttribution: e.pluginAttribution,
    onPluginAttributionClick: e.onPluginAttributionClick,
    title: e.title
  }) : null;
}
function SCo(e) {
  const t = Kp_(e);
  return t != null ? () => t : null;
}
var gyh = W({
  "composerStructuredSlashTooltip.js"() {
    "use strict";

    I(), mi(), myh(), fCo();
  }
});
import { jsx as QE, jsxs as Hte, Fragment as X0t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fyh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Yp_, useCallback as vyh } from "./react-runtime/react/esm-index-production.js";
function _yh({
  variant: e
}) {
  return {
    titleWrap: [Qq.titleWrap, e === "glass" ? Qq.titleWrapGlass : Qq.titleWrapDefault],
    leadingIcons: Qq.leadingIcons,
    title: Qq.title,
    titleMention: Qq.titleMention,
    titlePriority: Qq.titlePriority,
    argumentHint: Qq.argumentHint,
    titlePrimary: Qq.titlePrimary,
    titleSecondary: Qq.titleSecondary,
    tooltipType: Qq.tooltipType,
    pinButton: Qq.pinButton,
    pinIconUnpinned: Qq.pinIconUnpinned,
    highlight: Qq.highlight,
    leadingIcon: Qq.leadingIcon,
    trailingText: Qq.trailingText
  };
}
function fJi(e, t, n) {
  if (t && t.length > 0) {
    const i = XAn(e, t);
    return W7t(i.text, i.matches, n);
  }
  return QE(P7s, {
    text: e
  });
}
function byh(e) {
  switch (e) {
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
        const t = e;
        throw new Error(`Unhandled item type: ${t}`);
      }
  }
}
function Xp_(e) {
  switch (e) {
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
function yyh(e) {
  const t = vJe(e.iconAppearance);
  if (t) return QE(SAn, {
    value: t
  });
  if (e.leadingIcon) return typeof e.leadingIcon == "string" ? M6e(e.leadingIcon) ? QE(ki, {
    color: "tertiary",
    name: e.leadingIcon
  }) : null : e.leadingIcon;
  const n = Xp_(e.type);
  return n ? QE(ki, {
    color: "tertiary",
    name: n
  }) : null;
}
function Syh(e, t) {
  const n = e.match(/^(.*)(\/.+)(\s+skill)$/);
  if (n) {
    const [, i, r, s] = n;
    return Hte(X0t, {
      children: [QE("span", {
        ...dc(t.titleSecondary),
        children: i
      }), QE("span", {
        ...dc(t.titlePrimary),
        children: r
      }), QE("span", {
        ...dc(t.titleSecondary),
        children: s
      })]
    });
  }
  return e;
}
function Zp_({
  item: e,
  onSelect: t,
  isSearching: n = !1,
  itemPrefix: i,
  variant: r,
  mentionMenuFlatIndex: s
}) {
  const {
      mentionSidePreview: o
    } = Ubh(),
    a = fp_(),
    c = Yp_(null),
    l = vyh(ne => {
      ne.preventDefault(), ne.stopPropagation();
    }, []),
    u = vyh(ne => {
      ne.preventDefault(), ne.stopPropagation(), e.onTogglePin?.();
    }, [e]),
    h = r === "glass",
    p = _yh({
      variant: r
    }),
    g = dc(p.highlight),
    f = ri("ui-slash-menu__highlight", g.className),
    v = (ne, oe) => W7t(ne, oe, f),
    b = h && e.searchDescription === void 0 && (e.type === "skill" || e.type === "command" || e.type === "subagent"),
    y = e.searchDescription?.text ?? (e.description ? e.description.replace(/^#+\s*/, "") : void 0),
    w = e.searchDescription?.matches ?? e.descriptionMatch,
    E = b ? void 0 : y && w && w.length > 0 ? (() => {
      const ne = XAn(y, w);
      return v(ne.text, ne.matches);
    })() : e.type === "mention" && y ? fJi(y, w, f) : y,
    x = SCo({
      type: e.type,
      title: e.tooltipTitle ?? e.name,
      description: e.description,
      path: e.tooltipPath,
      authorshipLabel: e.authorshipLabel
    }) ?? e.tooltip,
    A = byh(e.type),
    M = dc(p.tooltipType),
    D = n && A ? () => Hte(X0t, {
      children: [QE("span", {
        className: ri("ui-slash-menu__tooltip-type", M.className),
        style: M.style,
        children: A
      }), typeof x == "function" ? x() : x]
    }) : x,
    L = e.type === "action",
    O = e.labelMatch && e.labelMatch.length > 0,
    F = L ? O ? v(e.name, e.labelMatch) : Syh(e.name, p) : Hte(X0t, {
      children: [i, e.type === "mention" ? fJi(e.name, e.labelMatch, f) : v(e.name, e.labelMatch), e.argumentHint ? Hte("span", {
        ...dc(p.argumentHint),
        children: [" ", e.argumentHint]
      }) : null]
    }),
    H = h ? yyh(e) : null,
    B = e.icon != null && H != null,
    G = e.icon != null || H != null ? B ? Hte("span", {
      ...dc(p.leadingIcons),
      children: [e.icon, QE("span", {
        ...dc(p.leadingIcon),
        children: H
      })]
    }) : H ? QE("span", {
      ...dc(p.leadingIcon),
      children: H
    }) : e.icon : void 0,
    j = h && e.trailingText ? QE("span", {
      ...dc(p.trailingText),
      children: e.trailingText
    }) : null,
    q = dc(p.pinButton),
    z = e.type === "skill" && e.onTogglePin ? QE("button", {
      "aria-label": e.isPinned ? `Unpin ${e.name}` : `Pin ${e.name}`,
      className: ri("ui-slash-menu__pin-button", q.className),
      style: q.style,
      "data-pinned": e.isPinned ? "true" : void 0,
      onClick: u,
      onMouseDown: l,
      tabIndex: -1,
      title: e.isPinned ? "Unpin" : "Pin",
      type: "button",
      children: QE(ki, {
        color: e.isPinned ? "primary" : "tertiary",
        name: "pin",
        rootStyle: e.isPinned ? void 0 : p.pinIconUnpinned,
        variant: e.isPinned ? "filled" : "outline"
      })
    }) : void 0,
    Y = o !== null && e.type === "mention" && Xwo(e.payload),
    Z = dc(p.titleWrap),
    X = dc(p.title, e.type === "mention" && p.titleMention, !!j && p.titlePriority),
    K = QE(vl.Item, {
      ref: Y ? c : void 0,
      mentionMenuFlatIndex: s,
      onSelect: t,
      onMouseDown: e.onMouseDown,
      closeOnSelect: e.closeOnSelect ?? !0,
      label: L ? e.name : `${i}${e.name}`,
      description: E,
      variant: "muted",
      tooltip: D,
      leading: G,
      trailing: z,
      wideLeftSection: B,
      children: Hte("span", {
        className: ri("ui-slash-menu__item-title-wrap", Z.className),
        style: Z.style,
        children: [QE("span", {
          className: ri("ui-slash-menu__item-title", X.className),
          style: X.style,
          children: F
        }), j]
      })
    });
  if (!Y || o === null) return K;
  const Q = s !== void 0 && a === s;
  let te = null;
  if (Q) {
    const ne = Zwo(e);
    if (ne !== null) {
      const oe = Dbh(nCo, o.plugins),
        ce = c.current?.closest(".ui-slash-menu__content") ?? null,
        le = o.resolveMentionSidePreviewCursorIgnore?.(ne);
      te = Pbh(oe, ne, {
        flatIndex: s ?? 0,
        menuContentElement: ce,
        rowElement: c.current,
        mentionCursorIgnore: le,
        onMentionCursorIgnoreOverlayClick: le && o.onMentionSidePreviewCursorIgnoreClick ? () => {
          o.onMentionSidePreviewCursorIgnoreClick?.(ne);
        } : void 0
      });
    }
  }
  const ee = te != null;
  return Hte(vl.SubMenu, {
    open: ee,
    placement: "right-start",
    anchorRef: c,
    offset: 6,
    closeOnSelect: !1,
    virtualFocus: !0,
    children: [K, te != null ? QE(iIu, {
      variant: r,
      children: te
    }) : null]
  });
}
function kyh(e, t) {
  if (e.searchDescription !== void 0) return e.searchDescription.text;
  if (t === "glass" && (e.type === "skill" || e.type === "command" || e.type === "subagent")) return;
  const i = e.description?.replace(/^#+\s*/, "");
  return i || void 0;
}
function Qp_(e) {
  const t = fyh(74),
    {
      entry: n,
      index: i,
      onSelectItem: r,
      onAddSkill: s,
      onToggleSection: o,
      isSearching: a,
      itemPrefix: c,
      variant: l
    } = e;
  if (n.kind === "addSkill") {
    let Z;
    t[0] !== s ? (Z = () => s?.(), t[0] = s, t[1] = Z) : Z = t[1];
    let X;
    t[2] === Symbol.for("react.memo_cache_sentinel") ? (X = QE(ki, {
      name: "add"
    }), t[2] = X) : X = t[2];
    let K;
    return t[3] !== i || t[4] !== Z ? (K = QE(vl.VirtualizedItem, {
      index: i,
      onSelect: Z,
      closeOnSelect: !0,
      leading: X,
      children: "Add Skills"
    }), t[3] = i, t[4] = Z, t[5] = K) : K = t[5], K;
  }
  if (n.kind === "showMore") {
    const Z = `Show ${n.remainingCount} more`;
    let X;
    t[6] !== n.sectionExpansionKey || t[7] !== o ? (X = () => o?.(n.sectionExpansionKey), t[6] = n.sectionExpansionKey, t[7] = o, t[8] = X) : X = t[8];
    let K;
    return t[9] !== i || t[10] !== Z || t[11] !== X ? (K = QE(vl.VirtualizedItem, {
      index: i,
      onSelect: X,
      closeOnSelect: !1,
      variant: "muted",
      children: Z
    }), t[9] = i, t[10] = Z, t[11] = X, t[12] = K) : K = t[12], K;
  }
  const u = n.item,
    h = l === "glass";
  let p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G;
  if (t[13] !== i || t[14] !== h || t[15] !== a || t[16] !== u || t[17] !== c || t[18] !== r || t[19] !== l) {
    const Z = _yh({
        variant: l
      }),
      X = dc(Z.highlight),
      K = ri("ui-slash-menu__highlight", X.className),
      Q = (qe, je) => W7t(qe, je, K),
      te = kyh(u, l),
      ee = u.searchDescription?.matches ?? u.descriptionMatch,
      ne = te ? ee && ee.length > 0 ? (() => {
        const qe = XAn(te, ee);
        return Q(qe.text, qe.matches);
      })() : u.type === "mention" && te ? fJi(te, ee, K) : te : void 0,
      oe = u.type === "action",
      ce = u.labelMatch && u.labelMatch.length > 0;
    B = oe ? ce ? Q(u.name, u.labelMatch) : Syh(u.name, Z) : Hte(X0t, {
      children: [c, u.type === "mention" ? fJi(u.name, u.labelMatch, K) : Q(u.name, u.labelMatch), u.argumentHint ? Hte("span", {
        ...dc(Z.argumentHint),
        children: [" ", u.argumentHint]
      }) : null]
    });
    let le;
    t[38] !== h || t[39] !== u ? (le = h ? yyh(u) : null, t[38] = h, t[39] = u, t[40] = le) : le = t[40];
    const ue = le,
      de = u.icon != null && ue != null,
      pe = u.icon != null || ue != null ? de ? Hte("span", {
        ...dc(Z.leadingIcons),
        children: [u.icon, QE("span", {
          ...dc(Z.leadingIcon),
          children: ue
        })]
      }) : ue ? QE("span", {
        ...dc(Z.leadingIcon),
        children: ue
      }) : u.icon : void 0,
      fe = SCo({
        type: u.type,
        title: u.tooltipTitle ?? u.name,
        description: u.description,
        path: u.tooltipPath,
        authorshipLabel: u.authorshipLabel
      }) ?? u.tooltip;
    let me;
    t[41] !== u.type ? (me = byh(u.type), t[41] = u.type, t[42] = me) : me = t[42];
    const Ce = me,
      ye = dc(Z.tooltipType),
      ke = a && Ce ? () => Hte(X0t, {
        children: [QE("span", {
          className: ri("ui-slash-menu__tooltip-type", ye.className),
          style: ye.style,
          children: Ce
        }), typeof fe == "function" ? fe() : fe]
      }) : fe,
      Re = dc(Z.pinButton),
      Ne = u.type === "skill" && u.onTogglePin ? QE("button", {
        "aria-label": u.isPinned ? `Unpin ${u.name}` : `Pin ${u.name}`,
        className: ri("ui-slash-menu__pin-button", Re.className),
        style: Re.style,
        "data-pinned": u.isPinned ? "true" : void 0,
        onClick: qe => {
          qe.preventDefault(), qe.stopPropagation(), u.onTogglePin?.();
        },
        onMouseDown: Jp_,
        tabIndex: -1,
        title: u.isPinned ? "Unpin" : "Pin",
        type: "button",
        children: QE(ki, {
          color: u.isPinned ? "primary" : "tertiary",
          name: "pin",
          rootStyle: u.isPinned ? void 0 : Z.pinIconUnpinned,
          variant: u.isPinned ? "filled" : "outline"
        })
      }) : void 0;
    G = h && u.trailingText ? QE("span", {
      ...dc(Z.trailingText),
      children: u.trailingText
    }) : null;
    const Ke = dc(Z.titleWrap);
    H = dc(Z.title, u.type === "mention" && Z.titleMention, !!G && Z.titlePriority), p = vl.VirtualizedItem, A = i, t[43] !== u || t[44] !== r ? (M = () => r(u), t[43] = u, t[44] = r, t[45] = M) : M = t[45], D = u.onMouseDown, L = u.closeOnSelect ?? !0, O = pe, F = de, f = Ne, v = ne, b = ke, y = `${u.type}:${u.id}`, w = "muted", E = ri("ui-slash-menu__item-title-wrap", Ke.className), x = Ke.style, g = ri("ui-slash-menu__item-title", H.className), t[13] = i, t[14] = h, t[15] = a, t[16] = u, t[17] = c, t[18] = r, t[19] = l, t[20] = p, t[21] = g, t[22] = f, t[23] = v, t[24] = b, t[25] = y, t[26] = w, t[27] = E, t[28] = x, t[29] = A, t[30] = M, t[31] = D, t[32] = L, t[33] = O, t[34] = F, t[35] = H, t[36] = B, t[37] = G;
  } else p = t[20], g = t[21], f = t[22], v = t[23], b = t[24], y = t[25], w = t[26], E = t[27], x = t[28], A = t[29], M = t[30], D = t[31], L = t[32], O = t[33], F = t[34], H = t[35], B = t[36], G = t[37];
  let j;
  t[46] !== g || t[47] !== H.style || t[48] !== B ? (j = QE("span", {
    className: g,
    style: H.style,
    children: B
  }), t[46] = g, t[47] = H.style, t[48] = B, t[49] = j) : j = t[49];
  let q;
  t[50] !== j || t[51] !== E || t[52] !== x || t[53] !== G ? (q = Hte("span", {
    className: E,
    style: x,
    children: [j, G]
  }), t[50] = j, t[51] = E, t[52] = x, t[53] = G, t[54] = q) : q = t[54];
  let z;
  t[55] !== p || t[56] !== f || t[57] !== v || t[58] !== b || t[59] !== y || t[60] !== w || t[61] !== q || t[62] !== A || t[63] !== M || t[64] !== D || t[65] !== L || t[66] !== O || t[67] !== F ? (z = QE(p, {
    index: A,
    onSelect: M,
    onMouseDown: D,
    closeOnSelect: L,
    leading: O,
    wideLeftSection: F,
    trailing: f,
    description: v,
    tooltip: b,
    tooltipContentKey: y,
    variant: w,
    children: q
  }), t[55] = p, t[56] = f, t[57] = v, t[58] = b, t[59] = y, t[60] = w, t[61] = q, t[62] = A, t[63] = M, t[64] = D, t[65] = L, t[66] = O, t[67] = F, t[68] = z) : z = t[68];
  const Y = z;
  if (n.sectionHeaderTitle) {
    let Z;
    t[69] !== n.sectionHeaderTitle ? (Z = QE(vl.VirtualizedSectionHeader, {
      title: n.sectionHeaderTitle
    }), t[69] = n.sectionHeaderTitle, t[70] = Z) : Z = t[70];
    let X;
    return t[71] !== Y || t[72] !== Z ? (X = Hte(X0t, {
      children: [Z, Y]
    }), t[71] = Y, t[72] = Z, t[73] = X) : X = t[73], X;
  }
  return Y;
}
function Jp_(e) {
  e.preventDefault(), e.stopPropagation();
}