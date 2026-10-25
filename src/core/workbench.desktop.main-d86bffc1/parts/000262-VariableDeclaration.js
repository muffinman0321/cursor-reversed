var bIi,
  yIi,
  h6t,
  SIi,
  Qef = W({
    "ManagedAgentsGetStartedBanner.js"() {
      "use strict";

      I(), Ac(), cG(), R6e(), Qdl(), ip(), pw(), bIi = "/assets/videos/managed-agents", yIi = "/assets/images/managed-agents", h6t = [{
        id: "bugbot",
        title: "Review Code with Bugbot",
        description: "Catch bugs and auto-fix before they ship.",
        mobileDescription: "Auto-fix bugs before they ship.",
        icon: "bug",
        src: `${bIi}/bugbot.mp4`,
        poster: `${yIi}/bugbot.webp`
      }, {
        id: "security",
        title: "Scan and Triage Security Vulnerabilities",
        mobileTitle: "Scan Security Vulnerabilities",
        description: "Security checks on every change.",
        icon: "shield",
        src: `${bIi}/vulnerability-review.mp4`,
        poster: `${yIi}/vulnerability.webp`
      }, {
        id: "assign",
        title: "Route PR Reviews and Auto-Approve",
        mobileTitle: "Route and Approve PR Reviews",
        description: "Assign reviewers and approve PRs.",
        icon: "lightning",
        src: `${bIi}/assign-reviewer.mp4`,
        poster: `${yIi}/assign.webp`
      }], SIi = {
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
import { jsx as kR, jsxs as nZe, Fragment as Jef } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Uvt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Dhl({
  approvalEnabled: e,
  availability: t,
  bugbotEnabled: n,
  securityReviewerEnabled: i,
  vulnerabilityScannerEnabled: r
}) {
  return [{
    ...Ohl,
    enabled: n
  }, ...(t.security ? [{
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
  }] : []), ...(t.approval ? [{
    description: "Automatically assign reviewers and approve pull requests.",
    enabled: e,
    icon: "lightning",
    id: "pr-routing",
    title: "PR Routing & Approval"
  }] : [])];
}
function etf(e) {
  const t = Uvt(4),
    {
      enabled: n,
      icon: i
    } = e,
    r = n ? "var(--cursor-terminal-ansi-white)" : Wve["--cursor-icon-tertiary"],
    s = n ? "var(--cursor-terminal-ansi-black)" : Wve["--cursor-bg-tertiary"];
  let o;
  return t[0] !== i || t[1] !== r || t[2] !== s ? (o = kR(Xdl, {
    icon: i,
    size: "lg",
    accentColor: r,
    backgroundColor: s
  }), t[0] = i, t[1] = r, t[2] = s, t[3] = o) : o = t[3], o;
}
function ttf(e) {
  const t = Uvt(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = kR("div", {
    className: "ui-rvj5dj ui-185a7wo ui-1oot3zn ui-kh2ocl ui-1c0t91c ui-b2s05o",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function Phl() {
  return qr({
    rootClass: "ui-from-cursor-agent-card",
    stylexStyles: Nhl.card,
    style: {
      "--from-cursor-card-bg": Wve["--cursor-bg-elevated"],
      backgroundColor: "var(--from-cursor-card-bg)"
    }
  });
}
function ntf(e) {
  const t = Uvt(10),
    {
      action: n,
      title: i
    } = e;
  let r;
  t[0] !== n.onClick || t[1] !== n.render ? (r = n.render !== void 0 ? {
    nativeButton: !1,
    render: n.render
  } : {
    onClick: n.onClick
  }, t[0] = n.onClick, t[1] = n.render, t[2] = r) : r = t[2];
  const s = r;
  if (n.kind === "manage") {
    const l = `Manage ${i}`;
    let u;
    return t[3] !== s || t[4] !== l ? (u = kR(Sr, {
      ...s,
      "aria-label": l,
      rounded: !0,
      size: "lg",
      trailingIcon: "arrow-right-up",
      variant: "outline",
      children: "Manage"
    }), t[3] = s, t[4] = l, t[5] = u) : u = t[5], u;
  }
  const o = `Enable ${i}`,
    a = n.render === void 0 && n.onClick === void 0;
  let c;
  return t[6] !== s || t[7] !== o || t[8] !== a ? (c = kR(Sr, {
    ...s,
    "aria-label": o,
    disabled: a,
    rounded: !0,
    size: "lg",
    tone: "monochrome",
    variant: "primary",
    children: "Enable"
  }), t[6] = s, t[7] = o, t[8] = a, t[9] = c) : c = t[9], c;
}
function itf(e) {
  const t = Uvt(38),
    {
      action: n,
      description: i,
      enabled: r,
      icon: s,
      id: o,
      onOpen: a,
      render: c,
      statusKnown: l,
      title: u,
      titleAccessory: h
    } = e,
    p = l === void 0 ? !0 : l;
  let g;
  t[0] !== a || t[1] !== c || t[2] !== u ? (g = c === void 0 ? {
    type: "button",
    onClick: a,
    "aria-label": u
  } : {}, t[0] = a, t[1] = c, t[2] = u, t[3] = g) : g = t[3];
  let f;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "ui-jyslct ui-78zum5 ui-dt5ytf ui-1qjc9v5 ui-98rzlu ui-euugli ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1heor9g ui-1ypdohk ui-ln7xf2 ui-dpxx8g ui-1hl2dhg"
  }, t[4] = f) : f = t[4];
  const v = r || !p;
  let b;
  t[5] !== s || t[6] !== v ? (b = kR("span", {
    className: "ui-78zum5 ui-1cy8zhl ui-16ry4p3 ui-14q74kp",
    children: kR(etf, {
      icon: s,
      enabled: v
    })
  }), t[5] = s, t[6] = v, t[7] = b) : b = t[7];
  let y;
  t[8] !== u ? (y = kR("span", {
    className: "ui-euugli ui-b3r6kr ui-1wd3ewq ui-11wthnw ui-20ajya ui-1ja60sm ui-lyipyv ui-uxw1ft",
    children: u
  }), t[8] = u, t[9] = y) : y = t[9];
  let w;
  t[10] !== r || t[11] !== p ? (w = p && !r ? kR("span", {
    className: "ui-2lah0s ui-1e4uaio ui-11wthnw ui-20ajya ui-1ja60sm",
    children: "Disabled"
  }) : null, t[10] = r, t[11] = p, t[12] = w) : w = t[12];
  let E;
  t[13] !== y || t[14] !== w || t[15] !== h ? (E = nZe("span", {
    className: "ui-3nfvp2 ui-euugli ui-6s0dn4 ui-ehausa ui-jpr12u",
    children: [y, h, w]
  }), t[13] = y, t[14] = w, t[15] = h, t[16] = E) : E = t[16];
  let x;
  t[17] !== i ? (x = kR("span", {
    className: "ui-104kibb ui-1ua5tub ui-1h7i4cw ui-1lydckn ui-euugli ui-b3r6kr ui-4b2ntj ui-11wthnw ui-1ja60sm",
    children: i
  }), t[17] = i, t[18] = x) : x = t[18];
  let A;
  t[19] !== b || t[20] !== E || t[21] !== x ? (A = nZe(Jef, {
    children: [b, E, x]
  }), t[19] = b, t[20] = E, t[21] = x, t[22] = A) : A = t[22];
  let M;
  t[23] !== A || t[24] !== g ? (M = {
    ...g,
    ...f,
    children: A
  }, t[23] = A, t[24] = g, t[25] = M) : M = t[25];
  let D;
  t[26] !== c || t[27] !== M ? (D = {
    defaultTagName: "button",
    render: c,
    props: M
  }, t[26] = c, t[27] = M, t[28] = D) : D = t[28];
  const L = i6t(D);
  let O;
  t[29] === Symbol.for("react.memo_cache_sentinel") ? (O = Phl(), t[29] = O) : O = t[29];
  const F = O;
  let H;
  t[30] !== n || t[31] !== u ? (H = n !== void 0 ? kR("span", {
    className: "ui-10l6tqk ui-e6tamo ui-a6qrhg ui-1vjfegm ui-3nfvp2",
    children: kR(ntf, {
      action: n,
      title: u
    })
  }) : null, t[30] = n, t[31] = u, t[32] = H) : H = t[32];
  let B;
  return t[33] !== r || t[34] !== o || t[35] !== L || t[36] !== H ? (B = nZe("div", {
    className: F.className,
    "data-agent-id": o,
    "data-enabled": r,
    "data-layout": "card",
    style: F.style,
    children: [L, H]
  }), t[33] = r, t[34] = o, t[35] = L, t[36] = H, t[37] = B) : B = t[37], B;
}
function rtf() {
  const e = Uvt(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = kR("div", {
    role: "status",
    "aria-label": "Loading agents from Cursor",
    className: "ui-rvj5dj ui-185a7wo ui-1oot3zn ui-kh2ocl ui-1c0t91c ui-b2s05o",
    children: [0, 1, 2].map(stf)
  }), e[0] = t) : t = e[0], t;
}
function stf(e) {
  const t = Phl();
  return nZe("div", {
    className: t.className,
    style: t.style,
    children: [kR("span", {
      className: "ui-78zum5 ui-1cy8zhl ui-16ry4p3 ui-14q74kp",
      children: kR("span", {
        className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-2lah0s ui-jst10v ui-170hpbr ui-1i4c3av"
      })
    }), kR("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-1b6ohxb",
      children: kR("span", {
        className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-vipqoc ui-1e1y6u3 ui-z84dc7"
      })
    }), kR("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-1b6ohxb",
      children: kR("span", {
        className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-vipqoc ui-1e1y6u3 ui-ktia5q"
      })
    }), kR("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-1b6ohxb",
      children: kR("span", {
        className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-vipqoc ui-1e1y6u3 ui-ktia5q"
      })
    }), kR("span", {
      className: "ui-i07v4r ui-15527fg ui-1c74tu6 ui-w1l40g ui-a4qsjk ui-1aquc0h ui-10l6tqk ui-e6tamo ui-a6qrhg ui-1fu8urw ui-170hpbr ui-1i4c3av"
    })]
  }, e);
}
function Lhl(e) {
  const t = Uvt(12),
    {
      card: n,
      onEnable: i,
      onOpen: r
    } = e;
  let s;
  t[0] !== n.enabled || t[1] !== i || t[2] !== r ? (s = n.enabled ? {
    kind: "manage",
    onClick: r
  } : {
    kind: "enable",
    onClick: i
  }, t[0] = n.enabled, t[1] = i, t[2] = r, t[3] = s) : s = t[3];
  let o;
  return t[4] !== n.description || t[5] !== n.enabled || t[6] !== n.icon || t[7] !== n.id || t[8] !== n.title || t[9] !== r || t[10] !== s ? (o = kR(itf, {
    id: n.id,
    icon: n.icon,
    title: n.title,
    description: n.description,
    enabled: n.enabled,
    onOpen: r,
    action: s
  }), t[4] = n.description, t[5] = n.enabled, t[6] = n.icon, t[7] = n.id, t[8] = n.title, t[9] = r, t[10] = s, t[11] = o) : o = t[11], o;
}
function otf(e) {
  const t = Uvt(25),
    {
      changeMonitor: n,
      mediaBaseUrl: i,
      onboardingCta: r,
      onEnableAgent: s,
      onGetStarted: o,
      onOpenAgent: a,
      onOpenDashboard: c,
      state: l
    } = e;
  let u;
  if (t[0] !== n || t[1] !== i || t[2] !== s || t[3] !== o || t[4] !== a || t[5] !== c || t[6] !== r || t[7] !== l.approvalEnabled || t[8] !== l.availability || t[9] !== l.bugbotEnabled || t[10] !== l.kind || t[11] !== l.message || t[12] !== l.onRetry || t[13] !== l.securityReviewerEnabled || t[14] !== l.vulnerabilityScannerEnabled) {
    const h = l.kind === "dashboard-only" ? Dhl({
      approvalEnabled: !1,
      availability: l.availability,
      bugbotEnabled: !1,
      securityReviewerEnabled: !1,
      vulnerabilityScannerEnabled: !1
    }) : l.kind === "configuration" ? Dhl({
      approvalEnabled: l.approvalEnabled,
      availability: l.availability,
      bugbotEnabled: l.bugbotEnabled,
      securityReviewerEnabled: l.securityReviewerEnabled,
      vulnerabilityScannerEnabled: l.vulnerabilityScannerEnabled
    }) : [];
    let p;
    t[16] !== n || t[17] !== l.kind ? (p = n !== void 0 && (l.kind === "configuration" || l.kind === "dashboard-only") ? kR(Lhl, {
      card: {
        description: n.description,
        enabled: n.enabled,
        icon: "pulse",
        id: "change-monitor",
        title: n.title
      },
      onEnable: n.onEnable,
      onOpen: n.onOpen
    }) : null, t[16] = n, t[17] = l.kind, t[18] = p) : p = t[18];
    const g = p;
    let f;
    t[19] === Symbol.for("react.memo_cache_sentinel") ? (f = kR("h2", {
      id: "from-cursor-agents-heading",
      className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-19aaqeu ui-11wthnw ui-20ajya ui-1ja60sm",
      children: "From Cursor"
    }), t[19] = f) : f = t[19];
    let v;
    t[20] !== r || t[21] !== l.kind ? (v = l.kind !== "loading" && l.kind !== "get-started" && r ? kR("button", {
      type: "button",
      onClick: r.onClick,
      className: "ui-jyslct ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1e4uaio ui-1imywvh ui-1ypdohk ui-11wthnw ui-1ja60sm ui-po99wt ui-9kvfbb",
      children: r.label
    }) : null, t[20] = r, t[21] = l.kind, t[22] = v) : v = t[22];
    let b;
    t[23] !== v ? (b = nZe("div", {
      className: "ui-78zum5 ui-1pha0wt ui-1qughib ui-1oot3zn ui-14q74kp ui-yab65l ui-1yxiud8",
      children: [f, v]
    }), t[23] = v, t[24] = b) : b = t[24], u = nZe("section", {
      "data-component": "glass-from-cursor",
      "data-state": l.kind,
      "aria-labelledby": "from-cursor-agents-heading",
      className: "ui-78zum5 ui-dt5ytf ui-kh2ocl",
      children: [b, l.kind === "loading" ? kR(rtf, {}) : l.kind === "error" ? nZe("div", {
        className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-1oot3zn ui-1m7fhj7 ui-f1vpex ui-cxb6k5 ui-1t8xvyj ui-10cfkro ui-usxwy5 ui-193t4r6 ui-4b2ntj ui-11wthnw",
        children: [kR("span", {
          children: l.message
        }), kR("button", {
          type: "button",
          onClick: l.onRetry,
          className: "ui-jyslct ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1e4uaio ui-1imywvh ui-1ypdohk ui-11wthnw ui-1ja60sm ui-po99wt ui-9kvfbb",
          children: "Retry"
        })]
      }) : l.kind === "get-started" ? kR(Yef, {
        mediaBaseUrl: i,
        onGetStarted: o ?? c
      }) : nZe(ttf, {
        children: [h.map(y => kR(Lhl, {
          card: y,
          onEnable: s !== void 0 ? () => s(y.id) : void 0,
          onOpen: a !== void 0 ? () => a(y.id) : c
        }, y.id)), g]
      })]
    }), t[0] = n, t[1] = i, t[2] = s, t[3] = o, t[4] = a, t[5] = c, t[6] = r, t[7] = l.approvalEnabled, t[8] = l.availability, t[9] = l.bugbotEnabled, t[10] = l.kind, t[11] = l.message, t[12] = l.onRetry, t[13] = l.securityReviewerEnabled, t[14] = l.vulnerabilityScannerEnabled, t[15] = u;
  } else u = t[15];
  return u;
}
var Nhl,
  Ohl,
  atf = W({
    "FromCursorAgentsCards.js"() {
      "use strict";

      I(), R6e(), Qdl(), Qef(), yh(), pw(), r6t(), Nhl = {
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
      }, Ohl = {
        description: "Automatically review pull requests (PRs) for bugs and issues.",
        enabled: !1,
        icon: "bug",
        id: "bugbot",
        title: "Bugbot"
      };
    }
  });
function ctf(e) {
  return Array.from(new Set(e.map(n => String(n).trim().toUpperCase()).filter(n => n.length > 0 && Hhl.has(n)))).sort((n, i) => {
    const r = gCn.get(n) ?? Number.MAX_SAFE_INTEGER,
      s = gCn.get(i) ?? Number.MAX_SAFE_INTEGER;
    return r !== s ? r - s : n.localeCompare(i);
  });
}
function ltf(e) {
  const t = e.curatedCategoryKeys;
  return Array.isArray(t) ? ctf(t.filter(n => typeof n == "string")) : [];
}
function hCn(e) {
  return ltf(e)[0] ?? mCn;
}
function utf(e) {
  return hCn(e) === "FEATURED";
}
function Fhl(e) {
  return [...e].sort((t, n) => {
    const i = hCn(t),
      r = hCn(n),
      s = gCn.get(i) ?? Number.MAX_SAFE_INTEGER,
      o = gCn.get(r) ?? Number.MAX_SAFE_INTEGER;
    return s !== o ? s - o : i.localeCompare(r);
  });
}
function p6t(e, t) {
  return [...e].sort((n, i) => {
    const r = (t.get(i.id) ?? 0) - (t.get(n.id) ?? 0);
    return r !== 0 ? r : n.displayName.localeCompare(i.displayName);
  });
}
function Bhl(e) {
  const t = Number(e.createdAt ?? 0),
    n = Number(e.updatedAt ?? 0);
  return Math.max(Number.isFinite(t) ? t : 0, Number.isFinite(n) ? n : 0);
}
function dtf(e, t) {
  const n = e.length;
  if (n <= 1) return [...e];
  const i = (t % n + n) % n;
  return i === 0 ? [...e] : [...e.slice(i), ...e.slice(0, i)];
}
function htf(e = new Date()) {
  const t = Date.UTC(e.getUTCFullYear(), 0, 0);
  return Math.floor((e.getTime() - t) / Ghl);
}
function Uhl(e, t) {
  const n = [],
    i = new Set(),
    r = (h, p) => {
      let g = 0;
      for (const f of h) {
        if (g >= p) break;
        i.has(f.id) || (i.add(f.id), n.push(f), g++);
      }
    },
    s = p6t(e, t),
    o = s.filter(utf),
    a = s.filter(h => (t.get(h.id) ?? 0) > 0),
    c = [...e].sort((h, p) => Bhl(p) - Bhl(h) || h.displayName.localeCompare(p.displayName)),
    l = Fhl(e.filter(h => hCn(h) !== mCn)),
    u = [...e].sort((h, p) => h.displayName.localeCompare(p.displayName));
  return r(o, o.length), r(a, kIi), r(c, kIi), r(l, kIi), r(u, u.length), n;
}
function ptf(e, t, n, i = new Date()) {
  const r = e.filter(l => !l.isDeprecated),
    s = r.filter(l => !n.has(l.id));
  let o = Uhl(s, t);
  if (o.length < Whl && (o = Uhl(r, t)), o.length <= wIi) return o.slice(0, Rfs);
  const a = o.slice(0, wIi),
    c = dtf(o.slice(wIi), htf(i));
  return [...a, ...c].slice(0, Rfs);
}
function mtf(e) {
  const t = new Map();
  for (const r of e) {
    const s = hCn(r),
      o = t.get(s);
    o ? o.push(r) : t.set(s, [r]);
  }
  const n = pCn.map(r => ({
      categoryKey: r.key,
      categoryDisplayName: r.displayName,
      plugins: t.get(r.key) ?? []
    })).filter(r => r.plugins.length > 0),
    i = t.get(mCn) ?? [];
  return i.length > 0 && n.push({
    categoryKey: mCn,
    categoryDisplayName: $hl,
    plugins: i
  }), n;
}
var pCn,
  mCn,
  $hl,
  gtf,
  gCn,
  Hhl,
  Rfs,
  kIi,
  Whl,
  wIi,
  Ghl,
  jhl = W({
    "Plugins.curatedCategories.js"() {
      "use strict";

      I(), pCn = [{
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
      }], mCn = "UNCATEGORIZED", $hl = "Plugins", gtf = new Map(pCn.map(e => [e.key, e.displayName])), gCn = new Map(pCn.map((e, t) => [e.key, t])), Hhl = new Set(pCn.map(e => e.key)), Rfs = 12, kIi = 6, Whl = 6, wIi = 3, Ghl = 864e5;
    }
  });
function YV(e) {
  this.content = e;
}
var ftf = W({
  "index.js"() {
    I(), YV.prototype = {
      constructor: YV,
      find: function (e) {
        for (var t = 0; t < this.content.length; t += 2) if (this.content[t] === e) return t;
        return -1;
      },
      get: function (e) {
        var t = this.find(e);
        return t == -1 ? void 0 : this.content[t + 1];
      },
      update: function (e, t, n) {
        var i = n && n != e ? this.remove(n) : this,
          r = i.find(e),
          s = i.content.slice();
        return r == -1 ? s.push(n || e, t) : (s[r + 1] = t, n && (s[r] = n)), new YV(s);
      },
      remove: function (e) {
        var t = this.find(e);
        if (t == -1) return this;
        var n = this.content.slice();
        return n.splice(t, 2), new YV(n);
      },
      addToStart: function (e, t) {
        return new YV([e, t].concat(this.remove(e).content));
      },
      addToEnd: function (e, t) {
        var n = this.remove(e).content.slice();
        return n.push(e, t), new YV(n);
      },
      addBefore: function (e, t, n) {
        var i = this.remove(t),
          r = i.content.slice(),
          s = i.find(e);
        return r.splice(s == -1 ? r.length : s, 0, t, n), new YV(r);
      },
      forEach: function (e) {
        for (var t = 0; t < this.content.length; t += 2) e(this.content[t], this.content[t + 1]);
      },
      prepend: function (e) {
        return e = YV.from(e), e.size ? new YV(e.content.concat(this.subtract(e).content)) : this;
      },
      append: function (e) {
        return e = YV.from(e), e.size ? new YV(this.subtract(e).content.concat(e.content)) : this;
      },
      subtract: function (e) {
        var t = this;
        e = YV.from(e);
        for (var n = 0; n < e.content.length; n += 2) t = t.remove(e.content[n]);
        return t;
      },
      toObject: function () {
        var e = {};
        return this.forEach(function (t, n) {
          e[t] = n;
        }), e;
      },
      get size() {
        return this.content.length >> 1;
      }
    }, YV.from = function (e) {
      if (e instanceof YV) return e;
      var t = [];
      if (e) for (var n in e) t.push(n, e[n]);
      return new YV(t);
    };
  }
});
function Vhl(e, t, n) {
  for (let i = 0;; i++) {
    if (i == e.childCount || i == t.childCount) return e.childCount == t.childCount ? null : n;
    let r = e.child(i),
      s = t.child(i);
    if (r == s) {
      n += r.nodeSize;
      continue;
    }
    if (!r.sameMarkup(s)) return n;
    if (r.isText && r.text != s.text) {
      let o = r.text,
        a = s.text,
        c = 0;
      for (; o[c] == a[c]; c++) n++;
      return c && c < o.length && c < a.length && Khl(o.charCodeAt(c - 1)) && zhl(o.charCodeAt(c)) && n--, n;
    }
    if (r.content.size || s.content.size) {
      let o = Vhl(r.content, s.content, n + 1);
      if (o != null) return o;
    }
    n += r.nodeSize;
  }
}
function qhl(e, t, n, i) {
  for (let r = e.childCount, s = t.childCount;;) {
    if (r == 0 || s == 0) return r == s ? null : {
      a: n,
      b: i
    };
    let o = e.child(--r),
      a = t.child(--s),
      c = o.nodeSize;
    if (o == a) {
      n -= c, i -= c;
      continue;
    }
    if (!o.sameMarkup(a)) return {
      a: n,
      b: i
    };
    if (o.isText && o.text != a.text) {
      let l = o.text,
        u = a.text,
        h = l.length,
        p = u.length;
      for (; h > 0 && p > 0 && l[h - 1] == u[p - 1];) h--, p--, n--, i--;
      return h && p && h < l.length && Khl(l.charCodeAt(h - 1)) && zhl(l.charCodeAt(h)) && (n++, i++), {
        a: n,
        b: i
      };
    }
    if (o.content.size || a.content.size) {
      let l = qhl(o.content, a.content, n - 1, i - 1);
      if (l) return l;
    }
    n -= c, i -= c;
  }
}
function zhl(e) {
  return e >= 56320 && e < 57344;
}
function Khl(e) {
  return e >= 55296 && e < 56320;
}
function CIi(e, t) {
  return AIi.index = e, AIi.offset = t, AIi;
}
function TIi(e, t) {
  if (e === t) return !0;
  if (!(e && typeof e == "object") || !(t && typeof t == "object")) return !1;
  let n = Array.isArray(e);
  if (Array.isArray(t) != n) return !1;
  if (n) {
    if (e.length != t.length) return !1;
    for (let i = 0; i < e.length; i++) if (!TIi(e[i], t[i])) return !1;
  } else {
    for (let i in e) if (!(i in t) || !TIi(e[i], t[i])) return !1;
    for (let i in t) if (!(i in e)) return !1;
  }
  return !0;
}
function Yhl(e, t, n) {
  let {
      index: i,
      offset: r
    } = e.findIndex(t),
    s = e.maybeChild(i),
    {
      index: o,
      offset: a
    } = e.findIndex(n);
  if (r == t || s.isText) {
    if (a != n && !e.child(o).isText) throw new RangeError("Removing non-flat range");
    return e.cut(0, t).append(e.cut(n));
  }
  if (i != o) throw new RangeError("Removing non-flat range");
  return e.replaceChild(i, s.copy(Yhl(s.content, t - r - 1, n - r - 1)));
}
function Xhl(e, t, n, i, r, s) {
  let {
      index: o,
      offset: a
    } = e.findIndex(t),
    c = e.maybeChild(o);
  if (a == t || c.isText) return s && i <= 0 && r <= 0 && !s.canReplace(o, o, n) ? null : e.cut(0, t).append(n).append(e.cut(t));
  let l = Xhl(c.content, t - a - 1, n, o == 0 ? i - 1 : 0, o == e.childCount - 1 ? r - 1 : 0, c);
  return l && e.replaceChild(o, c.copy(l));
}
function vtf(e, t, n) {
  if (n.openStart > e.depth) throw new m6t("Inserted content deeper than insertion position");
  if (e.depth - n.openStart != t.depth - n.openEnd) throw new m6t("Inconsistent open depths");
  return Zhl(e, t, n, 0);
}
function Zhl(e, t, n, i) {
  let r = e.index(i),
    s = e.node(i);
  if (r == t.index(i) && i < e.depth - n.openStart) {
    let o = Zhl(e, t, n, i + 1);
    return s.copy(s.content.replaceChild(r, o));
  } else if (n.content.size) {
    if (!n.openStart && !n.openEnd && e.depth == i && t.depth == i) {
      let o = e.parent,
        a = o.content;
      return Hvt(o, a.cut(0, e.parentOffset).append(n.content).append(a.cut(t.parentOffset)));
    } else {
      let {
        start: o,
        end: a
      } = _tf(n, e);
      return Hvt(s, Jhl(e, o, a, t, i));
    }
  } else return Hvt(s, EIi(e, t, i));
}
function Qhl(e, t) {
  if (!t.type.compatibleContent(e.type)) throw new m6t("Cannot join " + t.type.name + " onto " + e.type.name);
}
function Mfs(e, t, n) {
  let i = e.node(n);
  return Qhl(i, t.node(n)), i;
}
function $vt(e, t) {
  let n = t.length - 1;
  n >= 0 && e.isText && e.sameMarkup(t[n]) ? t[n] = e.withText(t[n].text + e.text) : t.push(e);
}
function fCn(e, t, n, i) {
  let r = (t || e).node(n),
    s = 0,
    o = t ? t.index(n) : r.childCount;
  e && (s = e.index(n), e.depth > n ? s++ : e.textOffset && ($vt(e.nodeAfter, i), s++));
  for (let a = s; a < o; a++) $vt(r.child(a), i);
  t && t.depth == n && t.textOffset && $vt(t.nodeBefore, i);
}
function Hvt(e, t) {
  if (!e.type.validContent(t)) throw new m6t("Invalid content for node " + e.type.name);
  return e.copy(t);
}
function Jhl(e, t, n, i, r) {
  let s = e.depth > r && Mfs(e, t, r + 1),
    o = i.depth > r && Mfs(n, i, r + 1),
    a = [];
  return fCn(null, e, r, a), s && o && t.index(r) == n.index(r) ? (Qhl(s, o), $vt(Hvt(s, Jhl(e, t, n, i, r + 1)), a)) : (s && $vt(Hvt(s, EIi(e, t, r + 1)), a), fCn(t, n, r, a), o && $vt(Hvt(o, EIi(n, i, r + 1)), a)), fCn(i, null, r, a), new jd(a);
}
function EIi(e, t, n) {
  let i = [];
  if (fCn(null, e, n, i), e.depth > n) {
    let r = Mfs(e, t, n + 1);
    $vt(Hvt(r, EIi(e, t, n + 1)), i);
  }
  return fCn(t, null, n, i), new jd(i);
}
function _tf(e, t) {
  let n = t.depth - e.openStart,
    r = t.node(n).copy(e.content);
  for (let s = n - 1; s >= 0; s--) r = t.node(s).copy(jd.from(r));
  return {
    start: r.resolveNoCache(e.openStart + n),
    end: r.resolveNoCache(r.content.size - e.openEnd - n)
  };
}
function epl(e, t) {
  for (let n = e.length - 1; n >= 0; n--) t = e[n].type.name + "(" + t + ")";
  return t;
}
function tpl(e) {
  let t = [];
  do t.push(btf(e)); while (e.eat("|"));
  return t.length == 1 ? t[0] : {
    type: "choice",
    exprs: t
  };
}
function btf(e) {
  let t = [];
  do t.push(ytf(e)); while (e.next && e.next != ")" && e.next != "|");
  return t.length == 1 ? t[0] : {
    type: "seq",
    exprs: t
  };
}
function ytf(e) {
  let t = wtf(e);
  for (;;) if (e.eat("+")) t = {
    type: "plus",
    expr: t
  };else if (e.eat("*")) t = {
    type: "star",
    expr: t
  };else if (e.eat("?")) t = {
    type: "opt",
    expr: t
  };else if (e.eat("{")) t = Stf(e, t);else break;
  return t;
}
function npl(e) {
  /\D/.test(e.next) && e.err("Expected number, got '" + e.next + "'");
  let t = Number(e.next);
  return e.pos++, t;
}
function Stf(e, t) {
  let n = npl(e),
    i = n;
  return e.eat(",") && (e.next != "}" ? i = npl(e) : i = -1), e.eat("}") || e.err("Unclosed braced range"), {
    type: "range",
    min: n,
    max: i,
    expr: t
  };
}
function ktf(e, t) {
  let n = e.nodeTypes,
    i = n[t];
  if (i) return [i];
  let r = [];
  for (let s in n) {
    let o = n[s];
    o.isInGroup(t) && r.push(o);
  }
  return r.length == 0 && e.err("No node type or group '" + t + "' found"), r;
}
function wtf(e) {
  if (e.eat("(")) {
    let t = tpl(e);
    return e.eat(")") || e.err("Missing closing paren"), t;
  } else if (/\W/.test(e.next)) e.err("Unexpected token '" + e.next + "'");else {
    let t = ktf(e, e.next).map(n => (e.inline == null ? e.inline = n.isInline : e.inline != n.isInline && e.err("Mixing inline and block content"), {
      type: "name",
      value: n
    }));
    return e.pos++, t.length == 1 ? t[0] : {
      type: "choice",
      exprs: t
    };
  }
}
function Ctf(e) {
  let t = [[]];
  return r(s(e, 0), n()), t;
  function n() {
    return t.push([]) - 1;
  }
  function i(o, a, c) {
    let l = {
      term: c,
      to: a
    };
    return t[o].push(l), l;
  }
  function r(o, a) {
    o.forEach(c => c.to = a);
  }
  function s(o, a) {
    if (o.type == "choice") return o.exprs.reduce((c, l) => c.concat(s(l, a)), []);
    if (o.type == "seq") for (let c = 0;; c++) {
      let l = s(o.exprs[c], a);
      if (c == o.exprs.length - 1) return l;
      r(l, a = n());
    } else if (o.type == "star") {
      let c = n();
      return i(a, c), r(s(o.expr, c), c), [i(c)];
    } else if (o.type == "plus") {
      let c = n();
      return r(s(o.expr, a), c), r(s(o.expr, c), c), [i(c)];
    } else {
      if (o.type == "opt") return [i(a)].concat(s(o.expr, a));
      if (o.type == "range") {
        let c = a;
        for (let l = 0; l < o.min; l++) {
          let u = n();
          r(s(o.expr, c), u), c = u;
        }
        if (o.max == -1) r(s(o.expr, c), c);else for (let l = o.min; l < o.max; l++) {
          let u = n();
          i(c, u), r(s(o.expr, c), u), c = u;
        }
        return [i(c)];
      } else {
        if (o.type == "name") return [i(a, void 0, o.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function ipl(e, t) {
  return t - e;
}
function rpl(e, t) {
  let n = [];
  return i(t), n.sort(ipl);
  function i(r) {
    let s = e[r];
    if (s.length == 1 && !s[0].term) return i(s[0].to);
    n.push(r);
    for (let o = 0; o < s.length; o++) {
      let {
        term: a,
        to: c
      } = s[o];
      !a && n.indexOf(c) == -1 && i(c);
    }
  }
}
function Ttf(e) {
  let t = Object.create(null);
  return n(rpl(e, 0));
  function n(i) {
    let r = [];
    i.forEach(o => {
      e[o].forEach(({
        term: a,
        to: c
      }) => {
        if (!a) return;
        let l;
        for (let u = 0; u < r.length; u++) r[u][0] == a && (l = r[u][1]);
        rpl(e, c).forEach(u => {
          l || r.push([a, l = []]), l.indexOf(u) == -1 && l.push(u);
        });
      });
    });
    let s = t[i.join(",")] = new g6t(i.indexOf(e.length - 1) > -1);
    for (let o = 0; o < r.length; o++) {
      let a = r[o][1].sort(ipl);
      s.next.push({
        type: r[o][0],
        next: t[a.join(",")] || n(a)
      });
    }
    return s;
  }
}
function Etf(e, t) {
  for (let n = 0, i = [e]; n < i.length; n++) {
    let r = i[n],
      s = !r.validEnd,
      o = [];
    for (let a = 0; a < r.next.length; a++) {
      let {
        type: c,
        next: l
      } = r.next[a];
      o.push(c.name), s && !(c.isText || c.hasRequiredAttrs()) && (s = !1), i.indexOf(l) == -1 && i.push(l);
    }
    s && t.err("Only non-generatable nodes (" + o.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function spl(e) {
  let t = Object.create(null);
  for (let n in e) {
    let i = e[n];
    if (!i.hasDefault) return null;
    t[n] = i.default;
  }
  return t;
}
function opl(e, t) {
  let n = Object.create(null);
  for (let i in e) {
    let r = t && t[i];
    if (r === void 0) {
      let s = e[i];
      if (s.hasDefault) r = s.default;else throw new RangeError("No value supplied for attribute " + i);
    }
    n[i] = r;
  }
  return n;
}
function apl(e, t, n, i) {
  for (let r in t) if (!(r in e)) throw new RangeError(`Unsupported attribute ${r} for ${n} of type ${i}`);
  for (let r in e) e[r].validate && e[r].validate(t[r]);
}
function cpl(e, t) {
  let n = Object.create(null);
  if (t) for (let i in t) n[i] = new bpl(e, i, t[i]);
  return n;
}
function Itf(e, t, n) {
  let i = n.split("|");
  return r => {
    let s = r === null ? "null" : typeof r;
    if (i.indexOf(s) < 0) throw new RangeError(`Expected value of type ${i} for attribute ${t} on type ${e}, got ${s}`);
  };
}
function lpl(e, t) {
  let n = [];
  for (let i = 0; i < t.length; i++) {
    let r = t[i],
      s = e.marks[r],
      o = s;
    if (s) n.push(s);else for (let a in e.marks) {
      let c = e.marks[a];
      (r == "_" || c.spec.group && c.spec.group.split(" ").indexOf(r) > -1) && n.push(o = c);
    }
    if (!o) throw new SyntaxError("Unknown mark type: '" + t[i] + "'");
  }
  return n;
}
function xtf(e) {
  return e.tag != null;
}
function Atf(e) {
  return e.style != null;
}
function upl(e, t, n) {
  return t != null ? (t ? f6t : 0) | (t === "full" ? RIi : 0) : e && e.whitespace == "pre" ? f6t | RIi : n & ~v6t;
}
function Rtf(e) {
  for (let t = e.firstChild, n = null; t; t = t.nextSibling) {
    let i = t.nodeType == 1 ? t.nodeName.toLowerCase() : null;
    i && Bfs.hasOwnProperty(i) && n ? (n.appendChild(t), t = n) : i == "li" ? n = t : i && (n = null);
  }
}
function Mtf(e, t) {
  return (e.matches || e.msMatchesSelector || e.webkitMatchesSelector || e.mozMatchesSelector).call(e, t);
}
function dpl(e) {
  let t = {};
  for (let n in e) t[n] = e[n];
  return t;
}
function hpl(e, t) {
  let n = t.schema.nodes;
  for (let i in n) {
    let r = n[i];
    if (!r.allowsMarkType(e)) continue;
    let s = [],
      o = a => {
        s.push(a);
        for (let c = 0; c < a.edgeCount; c++) {
          let {
            type: l,
            next: u
          } = a.edge(c);
          if (l == t || s.indexOf(u) < 0 && o(u)) return !0;
        }
      };
    if (o(r.contentMatch)) return !0;
  }
}
function ppl(e) {
  let t = {};
  for (let n in e) {
    let i = e[n].spec.toDOM;
    i && (t[n] = i);
  }
  return t;
}
function IIi(e) {
  return e.document || window.document;
}
function Dtf(e) {
  let t = $fs.get(e);
  return t === void 0 && $fs.set(e, t = Ptf(e)), t;
}
function Ptf(e) {
  let t = null;
  function n(i) {
    if (i && typeof i == "object") if (Array.isArray(i)) {
      if (typeof i[0] == "string") t || (t = []), t.push(i);else for (let r = 0; r < i.length; r++) n(i[r]);
    } else for (let r in i) n(i[r]);
  }
  return n(e), t;
}
function xIi(e, t, n, i) {
  if (t.nodeType == 1) return {
    dom: t
  };
  if (t.dom && t.dom.nodeType == 1) return t;
  let r = t[0],
    s;
  if (typeof r != "string") throw new RangeError("Invalid array passed to renderSpec");
  if (i && (s = Dtf(i)) && s.indexOf(t) > -1) throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let o = r.indexOf(" ");
  o > 0 && (n = r.slice(0, o), r = r.slice(o + 1));
  let a,
    c = n ? e.createElementNS(n, r) : e.createElement(r),
    l = t[1],
    u = 1;
  if (l && typeof l == "object" && l.nodeType == null && !Array.isArray(l)) {
    u = 2;
    for (let h in l) if (l[h] != null) {
      let p = h.indexOf(" ");
      p > 0 ? c.setAttributeNS(h.slice(0, p), h.slice(p + 1), l[h]) : h == "style" && c.style ? c.style.cssText = l[h] : c.setAttribute(h, l[h]);
    }
  }
  for (let h = u; h < t.length; h++) {
    let p = t[h];
    if (p === 0) {
      if (h < t.length - 1 || h > u) throw new RangeError("Content hole must be the only child of its parent node");
      return {
        dom: c,
        contentDOM: c
      };
    } else if (typeof p == "string") c.appendChild(e.createTextNode(p));else {
      let {
        dom: g,
        contentDOM: f
      } = xIi(e, p, n, i);
      if (c.appendChild(g), f) {
        if (a) throw new RangeError("Multiple content holes");
        a = f;
      }
    }
  }
  return {
    dom: c,
    contentDOM: a
  };
}