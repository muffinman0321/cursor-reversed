var JMr,
  eDr,
  byn,
  tDr,
  nvh = L({
    "ManagedAgentsGetStartedBanner.js"() {
      "use strict";

      E(), Za(), $8(), j6e(), bgh(), xd(), Sw(), JMr = "/assets/videos/managed-agents", eDr = "/assets/images/managed-agents", byn = [{
        id: "bugbot",
        title: "Review Code with Bugbot",
        description: "Catch bugs and auto-fix before they ship.",
        mobileDescription: "Auto-fix bugs before they ship.",
        icon: "bug",
        src: `${JMr}/bugbot.mp4`,
        poster: `${eDr}/bugbot.webp`
      }, {
        id: "security",
        title: "Scan and Triage Security Vulnerabilities",
        mobileTitle: "Scan Security Vulnerabilities",
        description: "Security checks on every change.",
        icon: "shield",
        src: `${JMr}/vulnerability-review.mp4`,
        poster: `${eDr}/vulnerability.webp`
      }, {
        id: "assign",
        title: "Route PR Reviews and Auto-Approve",
        mobileTitle: "Route and Approve PR Reviews",
        description: "Assign reviewers and approve PRs.",
        icon: "lightning",
        src: `${JMr}/assign-reviewer.mp4`,
        poster: `${eDr}/assign.webp`
      }], tDr = {
        title: {
          kVAEAm: "ui-1n2onr6",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMwMTN: "ui-1wd3ewq",
          k63SB2: "ui-20ajya",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        },
        ctaFullWidth: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        }
      };
    }
  });
import { jsx as z3, jsxs as vSt, Fragment as Vy1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rUt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ivh({
  approvalEnabled: t,
  availability: e,
  bugbotEnabled: n,
  securityReviewerEnabled: i,
  vulnerabilityScannerEnabled: r
}) {
  return [{
    ...lvh,
    enabled: n
  }, ...(e.security ? [{
    description: "Automatically review pull requests (PRs) for security vulnerabilities.",
    enabled: i,
    icon: "seal-check",
    id: "security-reviewer",
    title: "Security Reviewer"
  }, {
    description: "Automatically scan repositories for security vulnerabilities.",
    enabled: r,
    icon: "search",
    id: "vulnerability-scanner",
    title: "Vulnerability Scanner"
  }] : []), ...(e.approval ? [{
    description: "Automatically assign reviewers and approve pull requests.",
    enabled: t,
    icon: "lightning",
    id: "pr-routing",
    title: "PR Routing & Approval"
  }] : [])];
}
function Ky1(t) {
  const e = rUt(4),
    {
      enabled: n,
      icon: i
    } = t,
    r = n ? "var(--cursor-terminal-ansi-white)" : Aoe["--cursor-icon-tertiary"],
    s = n ? "var(--cursor-terminal-ansi-black)" : Aoe["--cursor-bg-tertiary"];
  let o;
  return e[0] !== i || e[1] !== r || e[2] !== s ? (o = z3(vgh, {
    icon: i,
    size: "lg",
    accentColor: r,
    backgroundColor: s
  }), e[0] = i, e[1] = r, e[2] = s, e[3] = o) : o = e[3], o;
}
function Yy1(t) {
  const e = rUt(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = z3("div", {
    className: "ui-rvj5dj ui-185a7wo ui-1oot3zn ui-kh2ocl ui-1c0t91c ui-b2s05o",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function rvh() {
  return yr({
    rootClass: "ui-from-cursor-agent-card",
    stylexStyles: avh.card,
    style: {
      "--from-cursor-card-bg": Aoe["--cursor-bg-elevated"],
      backgroundColor: "var(--from-cursor-card-bg)"
    }
  });
}
function Xy1(t) {
  const e = rUt(10),
    {
      action: n,
      title: i
    } = t;
  let r;
  e[0] !== n.onClick || e[1] !== n.render ? (r = n.render !== void 0 ? {
    nativeButton: !1,
    render: n.render
  } : {
    onClick: n.onClick
  }, e[0] = n.onClick, e[1] = n.render, e[2] = r) : r = e[2];
  const s = r;
  if (n.kind === "manage") {
    const c = `Manage ${i}`;
    let u;
    return e[3] !== s || e[4] !== c ? (u = z3(Fn, {
      ...s,
      "aria-label": c,
      rounded: !0,
      size: "lg",
      trailingIcon: "arrow-right-up",
      variant: "outline",
      children: "Manage"
    }), e[3] = s, e[4] = c, e[5] = u) : u = e[5], u;
  }
  const o = `Enable ${i}`,
    a = n.render === void 0 && n.onClick === void 0;
  let l;
  return e[6] !== s || e[7] !== o || e[8] !== a ? (l = z3(Fn, {
    ...s,
    "aria-label": o,
    disabled: a,
    rounded: !0,
    size: "lg",
    tone: "monochrome",
    variant: "primary",
    children: "Enable"
  }), e[6] = s, e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}
function Qy1(t) {
  const e = rUt(38),
    {
      action: n,
      description: i,
      enabled: r,
      icon: s,
      id: o,
      onOpen: a,
      render: l,
      statusKnown: c,
      title: u,
      titleAccessory: d
    } = t,
    h = c === void 0 ? !0 : c;
  let p;
  e[0] !== a || e[1] !== l || e[2] !== u ? (p = l === void 0 ? {
    type: "button",
    onClick: a,
    "aria-label": u
  } : {}, e[0] = a, e[1] = l, e[2] = u, e[3] = p) : p = e[3];
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "ui-jyslct ui-78zum5 ui-dt5ytf ui-1qjc9v5 ui-98rzlu ui-euugli ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1heor9g ui-1ypdohk ui-ln7xf2 ui-dpxx8g ui-1hl2dhg"
  }, e[4] = f) : f = e[4];
  const g = r || !h;
  let _;
  e[5] !== s || e[6] !== g ? (_ = z3("span", {
    className: "ui-78zum5 ui-1cy8zhl ui-16ry4p3 ui-14q74kp",
    children: z3(Ky1, {
      icon: s,
      enabled: g
    })
  }), e[5] = s, e[6] = g, e[7] = _) : _ = e[7];
  let b;
  e[8] !== u ? (b = z3("span", {
    className: "ui-euugli ui-b3r6kr ui-1wd3ewq ui-11wthnw ui-20ajya ui-1ja60sm ui-lyipyv ui-uxw1ft",
    children: u
  }), e[8] = u, e[9] = b) : b = e[9];
  let y;
  e[10] !== r || e[11] !== h ? (y = h && !r ? z3("span", {
    className: "ui-2lah0s ui-1e4uaio ui-11wthnw ui-20ajya ui-1ja60sm",
    children: "Disabled"
  }) : null, e[10] = r, e[11] = h, e[12] = y) : y = e[12];
  let S;
  e[13] !== b || e[14] !== y || e[15] !== d ? (S = vSt("span", {
    className: "ui-3nfvp2 ui-euugli ui-6s0dn4 ui-ehausa ui-jpr12u",
    children: [b, d, y]
  }), e[13] = b, e[14] = y, e[15] = d, e[16] = S) : S = e[16];
  let k;
  e[17] !== i ? (k = z3("span", {
    className: "ui-104kibb ui-1ua5tub ui-1h7i4cw ui-1lydckn ui-euugli ui-b3r6kr ui-4b2ntj ui-11wthnw ui-1ja60sm",
    children: i
  }), e[17] = i, e[18] = k) : k = e[18];
  let w;
  e[19] !== _ || e[20] !== S || e[21] !== k ? (w = vSt(Vy1, {
    children: [_, S, k]
  }), e[19] = _, e[20] = S, e[21] = k, e[22] = w) : w = e[22];
  let T;
  e[23] !== w || e[24] !== p ? (T = {
    ...p,
    ...f,
    children: w
  }, e[23] = w, e[24] = p, e[25] = T) : T = e[25];
  let I;
  e[26] !== l || e[27] !== T ? (I = {
    defaultTagName: "button",
    render: l,
    props: T
  }, e[26] = l, e[27] = T, e[28] = I) : I = e[28];
  const A = Z8t(I);
  let P;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (P = rvh(), e[29] = P) : P = e[29];
  const M = P;
  let N;
  e[30] !== n || e[31] !== u ? (N = n !== void 0 ? z3("span", {
    className: "ui-10l6tqk ui-e6tamo ui-a6qrhg ui-1vjfegm ui-3nfvp2",
    children: z3(Xy1, {
      action: n,
      title: u
    })
  }) : null, e[30] = n, e[31] = u, e[32] = N) : N = e[32];
  let O;
  return e[33] !== r || e[34] !== o || e[35] !== A || e[36] !== N ? (O = vSt("div", {
    className: M.className,
    "data-agent-id": o,
    "data-enabled": r,
    "data-layout": "card",
    style: M.style,
    children: [A, N]
  }), e[33] = r, e[34] = o, e[35] = A, e[36] = N, e[37] = O) : O = e[37], O;
}
function Zy1() {
  const t = rUt(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = z3("div", {
    role: "status",
    "aria-label": "Loading agents from Cursor",
    className: "ui-rvj5dj ui-185a7wo ui-1oot3zn ui-kh2ocl ui-1c0t91c ui-b2s05o",
    children: [0, 1, 2].map(Jy1)
  }), t[0] = e) : e = t[0], e;
}
function Jy1(t) {
  const e = rvh();
  return vSt("div", {
    className: e.className,
    style: e.style,
    children: [z3("span", {
      className: "ui-78zum5 ui-1cy8zhl ui-16ry4p3 ui-14q74kp",
      children: z3("span", {
        className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-2lah0s ui-jst10v ui-170hpbr ui-1i4c3av"
      })
    }), z3("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-1b6ohxb",
      children: z3("span", {
        className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-vipqoc ui-1e1y6u3 ui-z84dc7"
      })
    }), z3("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-1b6ohxb",
      children: z3("span", {
        className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-vipqoc ui-1e1y6u3 ui-ktia5q"
      })
    }), z3("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-1b6ohxb",
      children: z3("span", {
        className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-vipqoc ui-1e1y6u3 ui-ktia5q"
      })
    }), z3("span", {
      className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-10l6tqk ui-e6tamo ui-a6qrhg ui-1fu8urw ui-170hpbr ui-1i4c3av"
    })]
  }, t);
}
function svh(t) {
  const e = rUt(12),
    {
      card: n,
      onEnable: i,
      onOpen: r
    } = t;
  let s;
  e[0] !== n.enabled || e[1] !== i || e[2] !== r ? (s = n.enabled ? {
    kind: "manage",
    onClick: r
  } : {
    kind: "enable",
    onClick: i
  }, e[0] = n.enabled, e[1] = i, e[2] = r, e[3] = s) : s = e[3];
  let o;
  return e[4] !== n.description || e[5] !== n.enabled || e[6] !== n.icon || e[7] !== n.id || e[8] !== n.title || e[9] !== r || e[10] !== s ? (o = z3(Qy1, {
    id: n.id,
    icon: n.icon,
    title: n.title,
    description: n.description,
    enabled: n.enabled,
    onOpen: r,
    action: s
  }), e[4] = n.description, e[5] = n.enabled, e[6] = n.icon, e[7] = n.id, e[8] = n.title, e[9] = r, e[10] = s, e[11] = o) : o = e[11], o;
}
function ovh(t) {
  const e = rUt(25),
    {
      changeMonitor: n,
      mediaBaseUrl: i,
      onboardingCta: r,
      onEnableAgent: s,
      onGetStarted: o,
      onOpenAgent: a,
      onOpenDashboard: l,
      state: c
    } = t;
  let u;
  if (e[0] !== n || e[1] !== i || e[2] !== s || e[3] !== o || e[4] !== a || e[5] !== l || e[6] !== r || e[7] !== c.approvalEnabled || e[8] !== c.availability || e[9] !== c.bugbotEnabled || e[10] !== c.kind || e[11] !== c.message || e[12] !== c.onRetry || e[13] !== c.securityReviewerEnabled || e[14] !== c.vulnerabilityScannerEnabled) {
    const d = c.kind === "dashboard-only" ? ivh({
      approvalEnabled: !1,
      availability: c.availability,
      bugbotEnabled: !1,
      securityReviewerEnabled: !1,
      vulnerabilityScannerEnabled: !1
    }) : c.kind === "configuration" ? ivh({
      approvalEnabled: c.approvalEnabled,
      availability: c.availability,
      bugbotEnabled: c.bugbotEnabled,
      securityReviewerEnabled: c.securityReviewerEnabled,
      vulnerabilityScannerEnabled: c.vulnerabilityScannerEnabled
    }) : [];
    let h;
    e[16] !== n || e[17] !== c.kind ? (h = n !== void 0 && (c.kind === "configuration" || c.kind === "dashboard-only") ? z3(svh, {
      card: {
        description: n.description,
        enabled: n.enabled,
        icon: "pulse",
        id: "change-monitor",
        title: n.title
      },
      onEnable: n.onEnable,
      onOpen: n.onOpen
    }) : null, e[16] = n, e[17] = c.kind, e[18] = h) : h = e[18];
    const p = h;
    let f;
    e[19] === Symbol.for("react.memo_cache_sentinel") ? (f = z3("h2", {
      id: "from-cursor-agents-heading",
      className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-19aaqeu ui-11wthnw ui-20ajya ui-1ja60sm",
      children: "From Cursor"
    }), e[19] = f) : f = e[19];
    let g;
    e[20] !== r || e[21] !== c.kind ? (g = c.kind !== "loading" && c.kind !== "get-started" && r ? z3("button", {
      type: "button",
      onClick: r.onClick,
      className: "ui-jyslct ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1e4uaio ui-1imywvh ui-1ypdohk ui-11wthnw ui-1ja60sm ui-po99wt ui-9kvfbb",
      children: r.label
    }) : null, e[20] = r, e[21] = c.kind, e[22] = g) : g = e[22];
    let _;
    e[23] !== g ? (_ = vSt("div", {
      className: "ui-78zum5 ui-1pha0wt ui-1qughib ui-1oot3zn ui-14q74kp ui-yab65l ui-1yxiud8",
      children: [f, g]
    }), e[23] = g, e[24] = _) : _ = e[24], u = vSt("section", {
      "data-component": "glass-from-cursor",
      "data-state": c.kind,
      "aria-labelledby": "from-cursor-agents-heading",
      className: "ui-78zum5 ui-dt5ytf ui-kh2ocl",
      children: [_, c.kind === "loading" ? z3(Zy1, {}) : c.kind === "error" ? vSt("div", {
        className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-1oot3zn ui-1m7fhj7 ui-f1vpex ui-cxb6k5 ui-1t8xvyj ui-10cfkro ui-usxwy5 ui-193t4r6 ui-4b2ntj ui-11wthnw",
        children: [z3("span", {
          children: c.message
        }), z3("button", {
          type: "button",
          onClick: c.onRetry,
          className: "ui-jyslct ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1e4uaio ui-1imywvh ui-1ypdohk ui-11wthnw ui-1ja60sm ui-po99wt ui-9kvfbb",
          children: "Retry"
        })]
      }) : c.kind === "get-started" ? z3(tvh, {
        mediaBaseUrl: i,
        onGetStarted: o ?? l
      }) : vSt(Yy1, {
        children: [d.map(b => z3(svh, {
          card: b,
          onEnable: s !== void 0 ? () => s(b.id) : void 0,
          onOpen: a !== void 0 ? () => a(b.id) : l
        }, b.id)), p]
      })]
    }), e[0] = n, e[1] = i, e[2] = s, e[3] = o, e[4] = a, e[5] = l, e[6] = r, e[7] = c.approvalEnabled, e[8] = c.availability, e[9] = c.bugbotEnabled, e[10] = c.kind, e[11] = c.message, e[12] = c.onRetry, e[13] = c.securityReviewerEnabled, e[14] = c.vulnerabilityScannerEnabled, e[15] = u;
  } else u = e[15];
  return u;
}
var avh,
  lvh,
  e11 = L({
    "FromCursorAgentsCards.js"() {
      "use strict";

      E(), j6e(), bgh(), nvh(), Zu(), Sw(), J8t(), avh = {
        card: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          k7Eaqz: "ui-euugli",
          kaIpWk: "ui-1pkpdue",
          kGVxlE: "ui-cxb6k5 ui-jzt0fm",
          kmVPX3: "ui-1n6jgo6",
          kmkexE: "ui-4s90tq",
          kJA4h5: "ui-9kvfbb",
          $$css: !0
        }
      }, lvh = {
        description: "Automatically review pull requests (PRs) for bugs and issues.",
        enabled: !1,
        icon: "bug",
        id: "bugbot",
        title: "Bugbot"
      };
    }
  });
function cvh(t) {
  return Array.from(new Set(t.map(n => String(n).trim().toUpperCase()).filter(n => n.length > 0 && _vh.has(n)))).sort((n, i) => {
    const r = qui.get(n) ?? Number.MAX_SAFE_INTEGER,
      s = qui.get(i) ?? Number.MAX_SAFE_INTEGER;
    return r !== s ? r - s : n.localeCompare(i);
  });
}
function t11(t) {
  return t === sUt ? nDr : vvh.get(t) ?? t;
}
function uvh(t) {
  const e = t.curatedCategoryKeys;
  return Array.isArray(e) ? cvh(e.filter(n => typeof n == "string")) : [];
}
function yyn(t) {
  return uvh(t)[0] ?? sUt;
}
function dvh(t) {
  return yyn(t) === "FEATURED";
}
function jia(t) {
  return [...t].sort((e, n) => {
    const i = yyn(e),
      r = yyn(n),
      s = qui.get(i) ?? Number.MAX_SAFE_INTEGER,
      o = qui.get(r) ?? Number.MAX_SAFE_INTEGER;
    return s !== o ? s - o : i.localeCompare(r);
  });
}
function _St(t, e) {
  return [...t].sort((n, i) => {
    const r = (e.get(i.id) ?? 0) - (e.get(n.id) ?? 0);
    return r !== 0 ? r : n.displayName.localeCompare(i.displayName);
  });
}
function n11(t, e, n) {
  return _St(t, e).filter(i => (e.get(i.id) ?? 0) > 0).slice(0, n);
}
function hvh(t) {
  const e = Number(t.createdAt ?? 0),
    n = Number(t.updatedAt ?? 0);
  return Math.max(Number.isFinite(e) ? e : 0, Number.isFinite(n) ? n : 0);
}
function i11(t, e) {
  const n = t.length;
  if (n <= 1) return [...t];
  const i = (e % n + n) % n;
  return i === 0 ? [...t] : [...t.slice(i), ...t.slice(0, i)];
}
function pvh(t = new Date()) {
  const e = Date.UTC(t.getUTCFullYear(), 0, 0);
  return Math.floor((t.getTime() - e) / yvh);
}
function mvh(t, e) {
  const n = [],
    i = new Set(),
    r = (d, h) => {
      let p = 0;
      for (const f of d) {
        if (p >= h) break;
        i.has(f.id) || (i.add(f.id), n.push(f), p++);
      }
    },
    s = _St(t, e),
    o = s.filter(dvh),
    a = s.filter(d => (e.get(d.id) ?? 0) > 0),
    l = [...t].sort((d, h) => hvh(h) - hvh(d) || d.displayName.localeCompare(h.displayName)),
    c = jia(t.filter(d => yyn(d) !== sUt)),
    u = [...t].sort((d, h) => d.displayName.localeCompare(h.displayName));
  return r(o, o.length), r(a, iDr), r(l, iDr), r(c, iDr), r(u, u.length), n;
}
function fvh(t, e, n, i = new Date()) {
  const r = t.filter(c => !c.isDeprecated),
    s = r.filter(c => !n.has(c.id));
  let o = mvh(s, e);
  if (o.length < bvh && (o = mvh(r, e)), o.length <= rDr) return o.slice(0, $ia);
  const a = o.slice(0, rDr),
    l = i11(o.slice(rDr), pvh(i));
  return [...a, ...l].slice(0, $ia);
}
function gvh(t) {
  const e = new Map();
  for (const r of t) {
    const s = yyn(r),
      o = e.get(s);
    o ? o.push(r) : e.set(s, [r]);
  }
  const n = Syn.map(r => ({
      categoryKey: r.key,
      categoryDisplayName: r.displayName,
      plugins: e.get(r.key) ?? []
    })).filter(r => r.plugins.length > 0),
    i = e.get(sUt) ?? [];
  return i.length > 0 && n.push({
    categoryKey: sUt,
    categoryDisplayName: nDr,
    plugins: i
  }), n;
}
var Syn,
  sUt,
  nDr,
  vvh,
  qui,
  _vh,
  $ia,
  iDr,
  bvh,
  rDr,
  yvh,
  Svh = L({
    "Plugins.curatedCategories.js"() {
      "use strict";

      E(), Syn = [{
        key: "FEATURED",
        displayName: "Featured"
      }, {
        key: "INFRASTRUCTURE",
        displayName: "Infrastructure"
      }, {
        key: "DATA_ANALYTICS",
        displayName: "Data & Analytics"
      }, {
        key: "PRODUCTIVITY",
        displayName: "Productivity"
      }, {
        key: "PAYMENTS",
        displayName: "Payments"
      }, {
        key: "AGENT_ORCHESTRATION",
        displayName: "Agent Orchestration"
      }, {
        key: "CANVAS",
        displayName: "Canvas"
      }, {
        key: "INBOX_AND_COLLABORATION",
        displayName: "Inbox and Collaboration"
      }, {
        key: "SCHEDULING",
        displayName: "Scheduling"
      }, {
        key: "DOCUMENTS_AND_FILES",
        displayName: "Documents and Files"
      }, {
        key: "SALES",
        displayName: "Sales"
      }, {
        key: "CUSTOMER_SUPPORT",
        displayName: "Customer Support"
      }, {
        key: "FINANCE_AND_LEGAL",
        displayName: "Finance and Legal"
      }, {
        key: "RESEARCH",
        displayName: "Research"
      }, {
        key: "DESIGN",
        displayName: "Design"
      }], sUt = "UNCATEGORIZED", nDr = "Plugins", vvh = new Map(Syn.map(t => [t.key, t.displayName])), qui = new Map(Syn.map((t, e) => [t.key, e])), _vh = new Set(Syn.map(t => t.key)), $ia = 12, iDr = 6, bvh = 6, rDr = 3, yvh = 864e5;
    }
  });
function cne(t) {
  this.content = t;
}
var r11 = L({
  "index.js"() {
    E(), cne.prototype = {
      constructor: cne,
      find: function (t) {
        for (var e = 0; e < this.content.length; e += 2) if (this.content[e] === t) return e;
        return -1;
      },
      get: function (t) {
        var e = this.find(t);
        return e == -1 ? void 0 : this.content[e + 1];
      },
      update: function (t, e, n) {
        var i = n && n != t ? this.remove(n) : this,
          r = i.find(t),
          s = i.content.slice();
        return r == -1 ? s.push(n || t, e) : (s[r + 1] = e, n && (s[r] = n)), new cne(s);
      },
      remove: function (t) {
        var e = this.find(t);
        if (e == -1) return this;
        var n = this.content.slice();
        return n.splice(e, 2), new cne(n);
      },
      addToStart: function (t, e) {
        return new cne([t, e].concat(this.remove(t).content));
      },
      addToEnd: function (t, e) {
        var n = this.remove(t).content.slice();
        return n.push(t, e), new cne(n);
      },
      addBefore: function (t, e, n) {
        var i = this.remove(e),
          r = i.content.slice(),
          s = i.find(t);
        return r.splice(s == -1 ? r.length : s, 0, e, n), new cne(r);
      },
      forEach: function (t) {
        for (var e = 0; e < this.content.length; e += 2) t(this.content[e], this.content[e + 1]);
      },
      prepend: function (t) {
        return t = cne.from(t), t.size ? new cne(t.content.concat(this.subtract(t).content)) : this;
      },
      append: function (t) {
        return t = cne.from(t), t.size ? new cne(this.subtract(t).content.concat(t.content)) : this;
      },
      subtract: function (t) {
        var e = this;
        t = cne.from(t);
        for (var n = 0; n < t.content.length; n += 2) e = e.remove(t.content[n]);
        return e;
      },
      toObject: function () {
        var t = {};
        return this.forEach(function (e, n) {
          t[e] = n;
        }), t;
      },
      get size() {
        return this.content.length >> 1;
      }
    }, cne.from = function (t) {
      if (t instanceof cne) return t;
      var e = [];
      if (t) for (var n in t) e.push(n, t[n]);
      return new cne(e);
    };
  }
});
function kvh(t, e, n) {
  for (let i = 0;; i++) {
    if (i == t.childCount || i == e.childCount) return t.childCount == e.childCount ? null : n;
    let r = t.child(i),
      s = e.child(i);
    if (r == s) {
      n += r.nodeSize;
      continue;
    }
    if (!r.sameMarkup(s)) return n;
    if (r.isText && r.text != s.text) {
      let o = r.text,
        a = s.text,
        l = 0;
      for (; o[l] == a[l]; l++) n++;
      return l && l < o.length && l < a.length && Tvh(o.charCodeAt(l - 1)) && Cvh(o.charCodeAt(l)) && n--, n;
    }
    if (r.content.size || s.content.size) {
      let o = kvh(r.content, s.content, n + 1);
      if (o != null) return o;
    }
    n += r.nodeSize;
  }
}
function wvh(t, e, n, i) {
  for (let r = t.childCount, s = e.childCount;;) {
    if (r == 0 || s == 0) return r == s ? null : {
      a: n,
      b: i
    };
    let o = t.child(--r),
      a = e.child(--s),
      l = o.nodeSize;
    if (o == a) {
      n -= l, i -= l;
      continue;
    }
    if (!o.sameMarkup(a)) return {
      a: n,
      b: i
    };
    if (o.isText && o.text != a.text) {
      let c = o.text,
        u = a.text,
        d = c.length,
        h = u.length;
      for (; d > 0 && h > 0 && c[d - 1] == u[h - 1];) d--, h--, n--, i--;
      return d && h && d < c.length && Tvh(c.charCodeAt(d - 1)) && Cvh(c.charCodeAt(d)) && (n++, i++), {
        a: n,
        b: i
      };
    }
    if (o.content.size || a.content.size) {
      let c = wvh(o.content, a.content, n - 1, i - 1);
      if (c) return c;
    }
    n -= l, i -= l;
  }
}
function Cvh(t) {
  return t >= 56320 && t < 57344;
}
function Tvh(t) {
  return t >= 55296 && t < 56320;
}
function sDr(t, e) {
  return uDr.index = t, uDr.offset = e, uDr;
}
function oDr(t, e) {
  if (t === e) return !0;
  if (!(t && typeof t == "object") || !(e && typeof e == "object")) return !1;
  let n = Array.isArray(t);
  if (Array.isArray(e) != n) return !1;
  if (n) {
    if (t.length != e.length) return !1;
    for (let i = 0; i < t.length; i++) if (!oDr(t[i], e[i])) return !1;
  } else {
    for (let i in t) if (!(i in e) || !oDr(t[i], e[i])) return !1;
    for (let i in e) if (!(i in t)) return !1;
  }
  return !0;
}
function Evh(t, e, n) {
  let {
      index: i,
      offset: r
    } = t.findIndex(e),
    s = t.maybeChild(i),
    {
      index: o,
      offset: a
    } = t.findIndex(n);
  if (r == e || s.isText) {
    if (a != n && !t.child(o).isText) throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (i != o) throw new RangeError("Removing non-flat range");
  return t.replaceChild(i, s.copy(Evh(s.content, e - r - 1, n - r - 1)));
}
function Ivh(t, e, n, i, r, s) {
  let {
      index: o,
      offset: a
    } = t.findIndex(e),
    l = t.maybeChild(o);
  if (a == e || l.isText) return s && i <= 0 && r <= 0 && !s.canReplace(o, o, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
  let c = Ivh(l.content, e - a - 1, n, o == 0 ? i - 1 : 0, o == t.childCount - 1 ? r - 1 : 0, l);
  return c && t.replaceChild(o, l.copy(c));
}
function s11(t, e, n) {
  if (n.openStart > t.depth) throw new kyn("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd) throw new kyn("Inconsistent open depths");
  return xvh(t, e, n, 0);
}
function xvh(t, e, n, i) {
  let r = t.index(i),
    s = t.node(i);
  if (r == e.index(i) && i < t.depth - n.openStart) {
    let o = xvh(t, e, n, i + 1);
    return s.copy(s.content.replaceChild(r, o));
  } else if (n.content.size) {
    if (!n.openStart && !n.openEnd && t.depth == i && e.depth == i) {
      let o = t.parent,
        a = o.content;
      return aUt(o, a.cut(0, t.parentOffset).append(n.content).append(a.cut(e.parentOffset)));
    } else {
      let {
        start: o,
        end: a
      } = o11(n, t);
      return aUt(s, Rvh(t, o, a, e, i));
    }
  } else return aUt(s, aDr(t, e, i));
}
function Avh(t, e) {
  if (!e.type.compatibleContent(t.type)) throw new kyn("Cannot join " + e.type.name + " onto " + t.type.name);
}
function Hia(t, e, n) {
  let i = t.node(n);
  return Avh(i, e.node(n)), i;
}
function oUt(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
}
function zui(t, e, n, i) {
  let r = (e || t).node(n),
    s = 0,
    o = e ? e.index(n) : r.childCount;
  t && (s = t.index(n), t.depth > n ? s++ : t.textOffset && (oUt(t.nodeAfter, i), s++));
  for (let a = s; a < o; a++) oUt(r.child(a), i);
  e && e.depth == n && e.textOffset && oUt(e.nodeBefore, i);
}
function aUt(t, e) {
  if (!t.type.validContent(e)) throw new kyn("Invalid content for node " + t.type.name);
  return t.copy(e);
}
function Rvh(t, e, n, i, r) {
  let s = t.depth > r && Hia(t, e, r + 1),
    o = i.depth > r && Hia(n, i, r + 1),
    a = [];
  return zui(null, t, r, a), s && o && e.index(r) == n.index(r) ? (Avh(s, o), oUt(aUt(s, Rvh(t, e, n, i, r + 1)), a)) : (s && oUt(aUt(s, aDr(t, e, r + 1)), a), zui(e, n, r, a), o && oUt(aUt(o, aDr(n, i, r + 1)), a)), zui(i, null, r, a), new xp(a);
}
function aDr(t, e, n) {
  let i = [];
  if (zui(null, t, n, i), t.depth > n) {
    let r = Hia(t, e, n + 1);
    oUt(aUt(r, aDr(t, e, n + 1)), i);
  }
  return zui(e, null, n, i), new xp(i);
}
function o11(t, e) {
  let n = e.depth - t.openStart,
    r = e.node(n).copy(t.content);
  for (let s = n - 1; s >= 0; s--) r = e.node(s).copy(xp.from(r));
  return {
    start: r.resolveNoCache(t.openStart + n),
    end: r.resolveNoCache(r.content.size - t.openEnd - n)
  };
}
function Pvh(t, e) {
  for (let n = t.length - 1; n >= 0; n--) e = t[n].type.name + "(" + e + ")";
  return e;
}
function Mvh(t) {
  let e = [];
  do e.push(a11(t)); while (t.eat("|"));
  return e.length == 1 ? e[0] : {
    type: "choice",
    exprs: e
  };
}
function a11(t) {
  let e = [];
  do e.push(l11(t)); while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : {
    type: "seq",
    exprs: e
  };
}
function l11(t) {
  let e = d11(t);
  for (;;) if (t.eat("+")) e = {
    type: "plus",
    expr: e
  };else if (t.eat("*")) e = {
    type: "star",
    expr: e
  };else if (t.eat("?")) e = {
    type: "opt",
    expr: e
  };else if (t.eat("{")) e = c11(t, e);else break;
  return e;
}
function Dvh(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return t.pos++, e;
}
function c11(t, e) {
  let n = Dvh(t),
    i = n;
  return t.eat(",") && (t.next != "}" ? i = Dvh(t) : i = -1), t.eat("}") || t.err("Unclosed braced range"), {
    type: "range",
    min: n,
    max: i,
    expr: e
  };
}
function u11(t, e) {
  let n = t.nodeTypes,
    i = n[e];
  if (i) return [i];
  let r = [];
  for (let s in n) {
    let o = n[s];
    o.isInGroup(e) && r.push(o);
  }
  return r.length == 0 && t.err("No node type or group '" + e + "' found"), r;
}
function d11(t) {
  if (t.eat("(")) {
    let e = Mvh(t);
    return t.eat(")") || t.err("Missing closing paren"), e;
  } else if (/\W/.test(t.next)) t.err("Unexpected token '" + t.next + "'");else {
    let e = u11(t, t.next).map(n => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), {
      type: "name",
      value: n
    }));
    return t.pos++, e.length == 1 ? e[0] : {
      type: "choice",
      exprs: e
    };
  }
}
function h11(t) {
  let e = [[]];
  return r(s(t, 0), n()), e;
  function n() {
    return e.push([]) - 1;
  }
  function i(o, a, l) {
    let c = {
      term: l,
      to: a
    };
    return e[o].push(c), c;
  }
  function r(o, a) {
    o.forEach(l => l.to = a);
  }
  function s(o, a) {
    if (o.type == "choice") return o.exprs.reduce((l, c) => l.concat(s(c, a)), []);
    if (o.type == "seq") for (let l = 0;; l++) {
      let c = s(o.exprs[l], a);
      if (l == o.exprs.length - 1) return c;
      r(c, a = n());
    } else if (o.type == "star") {
      let l = n();
      return i(a, l), r(s(o.expr, l), l), [i(l)];
    } else if (o.type == "plus") {
      let l = n();
      return r(s(o.expr, a), l), r(s(o.expr, l), l), [i(l)];
    } else {
      if (o.type == "opt") return [i(a)].concat(s(o.expr, a));
      if (o.type == "range") {
        let l = a;
        for (let c = 0; c < o.min; c++) {
          let u = n();
          r(s(o.expr, l), u), l = u;
        }
        if (o.max == -1) r(s(o.expr, l), l);else for (let c = o.min; c < o.max; c++) {
          let u = n();
          i(l, u), r(s(o.expr, l), u), l = u;
        }
        return [i(l)];
      } else {
        if (o.type == "name") return [i(a, void 0, o.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function Nvh(t, e) {
  return e - t;
}
function Lvh(t, e) {
  let n = [];
  return i(e), n.sort(Nvh);
  function i(r) {
    let s = t[r];
    if (s.length == 1 && !s[0].term) return i(s[0].to);
    n.push(r);
    for (let o = 0; o < s.length; o++) {
      let {
        term: a,
        to: l
      } = s[o];
      !a && n.indexOf(l) == -1 && i(l);
    }
  }
}
function p11(t) {
  let e = Object.create(null);
  return n(Lvh(t, 0));
  function n(i) {
    let r = [];
    i.forEach(o => {
      t[o].forEach(({
        term: a,
        to: l
      }) => {
        if (!a) return;
        let c;
        for (let u = 0; u < r.length; u++) r[u][0] == a && (c = r[u][1]);
        Lvh(t, l).forEach(u => {
          c || r.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let s = e[i.join(",")] = new wyn(i.indexOf(t.length - 1) > -1);
    for (let o = 0; o < r.length; o++) {
      let a = r[o][1].sort(Nvh);
      s.next.push({
        type: r[o][0],
        next: e[a.join(",")] || n(a)
      });
    }
    return s;
  }
}
function m11(t, e) {
  for (let n = 0, i = [t]; n < i.length; n++) {
    let r = i[n],
      s = !r.validEnd,
      o = [];
    for (let a = 0; a < r.next.length; a++) {
      let {
        type: l,
        next: c
      } = r.next[a];
      o.push(l.name), s && !(l.isText || l.hasRequiredAttrs()) && (s = !1), i.indexOf(c) == -1 && i.push(c);
    }
    s && e.err("Only non-generatable nodes (" + o.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ovh(t) {
  let e = Object.create(null);
  for (let n in t) {
    let i = t[n];
    if (!i.hasDefault) return null;
    e[n] = i.default;
  }
  return e;
}
function Fvh(t, e) {
  let n = Object.create(null);
  for (let i in t) {
    let r = e && e[i];
    if (r === void 0) {
      let s = t[i];
      if (s.hasDefault) r = s.default;else throw new RangeError("No value supplied for attribute " + i);
    }
    n[i] = r;
  }
  return n;
}
function Bvh(t, e, n, i) {
  for (let r in e) if (!(r in t)) throw new RangeError(`Unsupported attribute ${r} for ${n} of type ${i}`);
  for (let r in t) t[r].validate && t[r].validate(e[r]);
}
function Uvh(t, e) {
  let n = Object.create(null);
  if (e) for (let i in e) n[i] = new Xvh(t, i, e[i]);
  return n;
}
function f11(t, e, n) {
  let i = n.split("|");
  return r => {
    let s = r === null ? "null" : typeof r;
    if (i.indexOf(s) < 0) throw new RangeError(`Expected value of type ${i} for attribute ${e} on type ${t}, got ${s}`);
  };
}
function jvh(t, e) {
  let n = [];
  for (let i = 0; i < e.length; i++) {
    let r = e[i],
      s = t.marks[r],
      o = s;
    if (s) n.push(s);else for (let a in t.marks) {
      let l = t.marks[a];
      (r == "_" || l.spec.group && l.spec.group.split(" ").indexOf(r) > -1) && n.push(o = l);
    }
    if (!o) throw new SyntaxError("Unknown mark type: '" + e[i] + "'");
  }
  return n;
}
function g11(t) {
  return t.tag != null;
}
function v11(t) {
  return t.style != null;
}
function $vh(t, e, n) {
  return e != null ? (e ? Cyn : 0) | (e === "full" ? dDr : 0) : t && t.whitespace == "pre" ? Cyn | dDr : n & ~Tyn;
}
function _11(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let i = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    i && Yia.hasOwnProperty(i) && n ? (n.appendChild(e), e = n) : i == "li" ? n = e : i && (n = null);
  }
}
function b11(t, e) {
  return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e);
}
function Hvh(t) {
  let e = {};
  for (let n in t) e[n] = t[n];
  return e;
}
function Wvh(t, e) {
  let n = e.schema.nodes;
  for (let i in n) {
    let r = n[i];
    if (!r.allowsMarkType(t)) continue;
    let s = [],
      o = a => {
        s.push(a);
        for (let l = 0; l < a.edgeCount; l++) {
          let {
            type: c,
            next: u
          } = a.edge(l);
          if (c == e || s.indexOf(u) < 0 && o(u)) return !0;
        }
      };
    if (o(r.contentMatch)) return !0;
  }
}
function Gvh(t) {
  let e = {};
  for (let n in t) {
    let i = t[n].spec.toDOM;
    i && (e[n] = i);
  }
  return e;
}
function lDr(t) {
  return t.document || window.document;
}
function y11(t) {
  let e = Qia.get(t);
  return e === void 0 && Qia.set(t, e = S11(t)), e;
}
function S11(t) {
  let e = null;
  function n(i) {
    if (i && typeof i == "object") if (Array.isArray(i)) {
      if (typeof i[0] == "string") e || (e = []), e.push(i);else for (let r = 0; r < i.length; r++) n(i[r]);
    } else for (let r in i) n(i[r]);
  }
  return n(t), e;
}
function cDr(t, e, n, i) {
  if (e.nodeType == 1) return {
    dom: e
  };
  if (e.dom && e.dom.nodeType == 1) return e;
  let r = e[0],
    s;
  if (typeof r != "string") throw new RangeError("Invalid array passed to renderSpec");
  if (i && (s = y11(i)) && s.indexOf(e) > -1) throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let o = r.indexOf(" ");
  o > 0 && (n = r.slice(0, o), r = r.slice(o + 1));
  let a,
    l = n ? t.createElementNS(n, r) : t.createElement(r),
    c = e[1],
    u = 1;
  if (c && typeof c == "object" && c.nodeType == null && !Array.isArray(c)) {
    u = 2;
    for (let d in c) if (c[d] != null) {
      let h = d.indexOf(" ");
      h > 0 ? l.setAttributeNS(d.slice(0, h), d.slice(h + 1), c[d]) : d == "style" && l.style ? l.style.cssText = c[d] : l.setAttribute(d, c[d]);
    }
  }
  for (let d = u; d < e.length; d++) {
    let h = e[d];
    if (h === 0) {
      if (d < e.length - 1 || d > u) throw new RangeError("Content hole must be the only child of its parent node");
      return {
        dom: l,
        contentDOM: l
      };
    } else if (typeof h == "string") l.appendChild(t.createTextNode(h));else {
      let {
        dom: p,
        contentDOM: f
      } = cDr(t, h, n, i);
      if (l.appendChild(p), f) {
        if (a) throw new RangeError("Multiple content holes");
        a = f;
      }
    }
  }
  return {
    dom: l,
    contentDOM: a
  };
}