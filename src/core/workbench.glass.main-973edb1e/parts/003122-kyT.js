function kyT(t) {
  const e = D5_(10),
    {
      commentBody: n,
      meta: i
    } = t,
    {
      inputComposer: r
    } = _f(),
    s = L5_();
  let o;
  e[0] !== n ? (o = n.trim(), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== r || e[3] !== i || e[4] !== s || e[5] !== a ? (l = () => {
    if (!a) return;
    const h = SyT({
      body: a,
      meta: i,
      prUrl: s
    });
    h && P5_({
      composerEventService: r.composerEventService,
      composerHandle: r.composerHandle,
      text: h
    });
  }, e[2] = r, e[3] = i, e[4] = s, e[5] = a, e[6] = l) : l = e[6];
  const c = l;
  if (!a) return null;
  let u;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (u = LAc($t, {
    "aria-hidden": !0,
    name: "chat-bubble",
    size: 12
  }), e[7] = u) : u = e[7];
  let d;
  return e[8] !== c ? (d = LAc(DAc, {
    actions: gyT(vUs, {
      onClick: c,
      variant: "secondary",
      children: [u, "Add to chat"]
    })
  }), e[8] = c, e[9] = d) : d = e[9], d;
}
var _Us,
  hHi = L({
    "pr-comment-add-to-chat-footer.react.js"() {
      "use strict";

      E(), Rt(), zo(), vKg(), nDt(), Xg(), CXe(), M5_(), NAc(), _Us = fyT({
        prUrl: void 0,
        provider: void 0
      });
    }
  });
function FAc(t, e) {
  const n = t?.trim().toLowerCase();
  return n ? n.replace(q5_, "") === "cursor" ? !0 : e === "origin" && n === G5_ : !1;
}
function F5_(t, e) {
  try {
    const n = new URL(t);
    return n.protocol !== "https:" || n.hostname !== "cursor.com" || !e.some(i => n.pathname.startsWith(i)) ? void 0 : n.toString();
  } catch {
    return;
  }
}
function oin({
  rawUrl: t,
  hostname: e,
  pathPrefix: n
}) {
  if (t) try {
    const i = new URL(t);
    return i.protocol !== "https:" || i.hostname !== e || n !== void 0 && !i.pathname.startsWith(n) ? void 0 : i.toString();
  } catch {
    return;
  }
}
function B5_(t) {
  if (t) try {
    const e = new URL(t);
    if (e.protocol !== "https:" || e.hostname !== "cursor.com" || e.pathname !== "/open") return;
    const n = e.searchParams.get("data"),
      i = e.searchParams.get("link");
    return i ? {
      link: i
    } : n ? {
      data: n
    } : void 0;
  } catch {
    return;
  }
}
function U5_(t) {
  if (t) try {
    const e = new URL(t);
    if (e.protocol !== "https:" || e.hostname !== "cursor.com" || !e.pathname.startsWith(kUs)) return;
    const n = e.pathname.slice(kUs.length).trim();
    return n || void 0;
  } catch {
    return;
  }
}
function wyT(t) {
  if (t) try {
    const e = new URL(t);
    if (e.protocol !== "https:" || e.hostname !== "cursor.com") return;
    const n = zAc.find(r => e.pathname.startsWith(r));
    if (n === void 0) return;
    const i = e.pathname.slice(n.length).split("/")[0]?.trim();
    return i || void 0;
  } catch {
    return;
  }
}
function j5_(t) {
  return t?.match(K5_)?.[1];
}
function CyT(t) {
  const e = t.toLowerCase();
  if (e.includes("fix in cursor")) return "Fix in Cursor";
  if (e.includes("fix in web")) return "Fix in Web";
  if (e.includes("open in cursor")) return "Open in Cursor";
  if (e.includes("open in web")) return "Open in Web";
}
function TyT(t) {
  const e = [];
  for (const n of t.matchAll(Q5_)) {
    const i = n[0],
      r = CyT(i),
      s = n[1]?.trim();
    if (!r || !s) continue;
    const o = n.index;
    o !== void 0 && e.push({
      block: i,
      label: r,
      url: s,
      range: {
        start: o,
        end: o + i.length
      }
    });
  }
  return e;
}
function BBn(t) {
  if (!(!t || t.index === void 0)) return {
    start: t.index,
    end: t.index + t[0].length
  };
}
function bUs(t, e) {
  const n = BBn(e);
  if (n) return {
    start: t + n.start,
    end: t + n.end
  };
}
function EyT(t, e) {
  if (e.length === 0) return t;
  const n = [...e].sort((s, o) => s.start - o.start);
  let i = "",
    r = 0;
  for (const s of n) {
    if (s.end <= r) continue;
    const o = Math.max(s.start, r);
    i += t.slice(r, o), i += `

`, r = s.end;
  }
  return i += t.slice(r), i.replace(/<p>\s*<\/p>/gi, `

`);
}
function IyT(t) {
  let e = null;
  mHi.lastIndex = 0;
  let n = mHi.exec(t);
  for (; n !== null;) e = n, n = mHi.exec(t);
  if (mHi.lastIndex = 0, !e) return t;
  const i = e.index + e[0].length;
  return UBn.repeat(i) + t.slice(i);
}
function xyT(t) {
  const n = t.replace(/\r\n?/g, `
`).split(`
`);
  let i;
  return n.map(s => {
    const o = s.match(lF_);
    if (o) {
      const a = o[1] ?? "",
        l = a[0] ?? "";
      return i?.marker === l && a.length >= i.length ? i = void 0 : i || (i = {
        marker: l,
        length: a.length
      }), UBn.repeat(s.length);
    }
    return i || cF_.test(s) || uF_.test(s) ? UBn.repeat(s.length) : AyT(s);
  }).join(`
`);
}
function AyT(t) {
  let e = "",
    n = 0;
  for (; n < t.length;) {
    const i = t.indexOf("`", n);
    if (i === -1) {
      e += t.slice(n);
      break;
    }
    let r = 1;
    for (; t[i + r] === "`";) r++;
    const s = "`".repeat(r),
      o = t.indexOf(s, i + r);
    if (o === -1) {
      e += t.slice(n);
      break;
    }
    e += t.slice(n, i), e += UBn.repeat(o + r - i), n = o + r;
  }
  return e;
}
function $5_(t, e) {
  return t.replace(e, n => UBn.repeat(n.length));
}
function RyT(t) {
  const e = IyT(t),
    n = $5_(e, dF_),
    i = $5_(n, hF_);
  return xyT(i);
}
function PyT(t) {
  if (!t) return [];
  const e = Array.from(t.matchAll(V5_), s => s[1]),
    n = e.map(s => F5_(s, [kUs])).find(s => s !== void 0),
    i = e.map(s => F5_(s, zAc)).find(s => s !== void 0),
    r = [];
  if (n) {
    const s = U5_(n);
    r.push({
      kind: "agent",
      label: "View Agent",
      url: n,
      ...(s ? {
        agentId: s
      } : {})
    });
  }
  if (i) {
    const s = wyT(i);
    r.push({
      kind: "automation",
      label: "View Automation",
      url: i,
      ...(s ? {
        automationId: s
      } : {})
    });
  }
  return r;
}
function MyT(t) {
  for (const e of z5_) {
    const i = t.match(e)?.[1]?.trim();
    if (i) return {
      body: t.replace(e, "").trim(),
      attribution: i
    };
  }
  return {
    body: t.trim(),
    attribution: void 0
  };
}
function yUs(t) {
  return t !== void 0 && (t.actions.length > 0 || t.attribution !== void 0 || t.automationId !== void 0 || t.runId !== void 0);
}
function pHi(t) {
  const e = t.match(BAc),
    n = t.match(UAc),
    i = PyT(n?.[0]),
    r = e?.[1]?.trim(),
    s = e?.[2]?.trim(),
    o = t.replace(BAc, "").replace(UAc, ""),
    {
      body: a,
      attribution: l
    } = MyT(o);
  return !r && !s && i.length === 0 && l === void 0 ? {
    body: t,
    automationId: void 0,
    runId: void 0,
    attribution: void 0,
    actions: []
  } : {
    body: a,
    automationId: r,
    runId: s,
    attribution: l,
    actions: i
  };
}
function DyT({
  fixAllBlock: t,
  imageActionBlocks: e,
  createPrBlock: n,
  followUpUrl: i
}) {
  const r = oin({
      rawUrl: j5_(t),
      hostname: "cursor.com",
      pathPrefix: "/open"
    }),
    s = oin({
      rawUrl: j5_(n),
      hostname: "github.com",
      pathPrefix: void 0
    }),
    o = oin({
      rawUrl: i,
      hostname: "cursor.com",
      pathPrefix: "/agents/"
    }),
    a = [];
  r && a.push({
    kind: "fixAll",
    label: "Fix All in Cursor",
    url: r,
    fixInCursorPayload: B5_(r)
  });
  for (const l of e) {
    const c = oin({
      rawUrl: l.url,
      hostname: "cursor.com",
      pathPrefix: "/open"
    });
    if (c) {
      a.push({
        kind: "fix",
        label: l.label,
        url: c,
        fixInCursorPayload: B5_(c)
      });
      continue;
    }
    const u = oin({
      rawUrl: l.url,
      hostname: "cursor.com",
      pathPrefix: void 0
    });
    u && a.push({
      kind: "openWeb",
      label: l.label,
      url: u
    });
  }
  if (s) {
    const l = U5_(o);
    a.push({
      kind: "createPr",
      label: "Create PR",
      url: s,
      ...(l ? {
        agentId: l
      } : {})
    });
  }
  return a;
}
function NyT(t) {
  if (!t) return;
  const e = t.match(SUs),
    n = e?.[1]?.trim(),
    i = e?.[2]?.trim();
  if (!n || !i) return;
  const r = i.match(tF_)?.[1]?.trim() ?? i;
  if (r) return {
    summary: n,
    diff: r
  };
}
function H5_(t) {
  let e = t.replace(iF_, `

`).replace(rF_, `

`).replace(sF_, `

`).replace(/\n{3,}/g, `

`).trim();
  for (;;) {
    const n = LyT(e).replace(aF_, "").replace(oF_, "").trim();
    if (n === e) return e;
    e = n;
  }
}
function LyT(t) {
  const e = t.replace(/\r\n?/g, `
`).split(`
`),
    n = () => {
      for (; e.length > 0;) {
        const i = e[e.length - 1]?.trim() ?? "";
        if (i === "" || GAc.test(i)) {
          e.pop();
          continue;
        }
        break;
      }
    };
  for (; e.length > 0;) {
    n();
    const i = e[e.length - 1]?.trim() ?? "";
    if (!qAc.test(i)) break;
    let r = e.length - 2;
    for (; r >= 0;) {
      const a = e[r]?.trim() ?? "";
      if (a === "" || GAc.test(a)) {
        r -= 1;
        continue;
      }
      break;
    }
    const s = r >= 0 ? e[r]?.trim() ?? "" : "";
    if (s === "") {
      e.splice(0);
      continue;
    }
    if (qAc.test(s)) {
      e.splice(r);
      continue;
    }
    if (r < e.length - 2) {
      e.pop();
      continue;
    }
    break;
  }
  return e.join(`
`);
}
function W5_(t) {
  const e = t.replace(/\r\n?/g, `
`);
  if (yUs(pHi(e))) return;
  const n = RyT(e),
    i = n.match(Y5_),
    r = n.match(X5_),
    s = TyT(n),
    o = n.match(Z5_),
    a = n.match(nF_);
  if (!i && !r && s.length === 0 && !o && !a) return;
  let l, c, u, d, h;
  const p = [BBn(i), BBn(r), BBn(a), ...s.map(S => S.range)].filter(S => S !== void 0),
    f = o?.[1];
  if (f) {
    const S = (o?.index ?? 0) + o[0].indexOf(f),
      k = e.slice(S, S + f.length),
      w = k.match($Ac),
      T = k.match(HAc),
      I = k.match(SUs),
      A = k.match(WAc);
    d = w?.[0], c = T?.[1]?.trim(), u = NyT(I?.[0]), h = A?.[1]?.trim(), p.push(...[BBn(n.match(J5_)), BBn(n.match(eF_)), bUs(S, k.match(jAc)), bUs(S, w), bUs(S, T), bUs(S, A)].filter(M => M !== void 0)), l = H5_(k.replace(jAc, "").replace($Ac, "").replace(HAc, "").replace(SUs, "").replace(WAc, "")) || void 0;
  }
  const g = oin({
      rawUrl: a?.[1]?.trim(),
      hostname: "cursor.com",
      pathPrefix: "/bugbot"
    }),
    _ = oin({
      rawUrl: a?.[3]?.trim(),
      hostname: "www.cursor.com",
      pathPrefix: "/dashboard/bugbot"
    }),
    b = a?.[2]?.trim();
  return {
    body: H5_(EyT(e, p)),
    autofixBody: l,
    pushCommand: c,
    preview: u,
    footer: b ? {
      commitSha: b,
      bugbotUrl: g,
      configureUrl: _
    } : void 0,
    actions: DyT({
      fixAllBlock: r?.[0],
      imageActionBlocks: s,
      createPrBlock: d,
      followUpUrl: h
    })
  };
}
var G5_,
  q5_,
  BAc,
  UAc,
  z5_,
  V5_,
  K5_,
  Y5_,
  X5_,
  Q5_,
  Z5_,
  J5_,
  eF_,
  jAc,
  $Ac,
  HAc,
  SUs,
  tF_,
  WAc,
  nF_,
  iF_,
  rF_,
  sF_,
  oF_,
  aF_,
  GAc,
  qAc,
  lF_,
  cF_,
  uF_,
  mHi,
  dF_,
  hF_,
  UBn,
  kUs,
  zAc,
  VAc = L({
    "pr-cursor-automation-comment.js"() {
      "use strict";

      E(), _a(), G5_ = "origin-cursor-managed-actor", q5_ = /\[bot\]$/, BAc = /<!--\s*CURSOR_AUTOMATION_ID:\s*([^|]+?)\s*\|\s*RUN_ID:\s*([\s\S]+?)\s*-->\s*/i, UAc = /\s*<div\b[^>]*>(?=[\s\S]*?(?:Open in Web|Open in Cursor|View Automation))[\s\S]*?<\/div>\s*/i, z5_ = [/\s*(?:<p>(?:\s|&nbsp;)*<\/p>\s*)*<p>\s*<sub>\s*Sent by Cursor Automation:\s*([^<]+?)\s*<\/sub>\s*<\/p>\s*$/i, /\s*<sub>\s*Sent by Cursor Automation:\s*([^<]+?)\s*<\/sub>\s*$/i, /\s*!\[\s*Sent by Cursor Automation:\s*([^\]\r\n]+?)\s*\]\([^)]*\)\s*$/i, /\s*(?:<[^>]+>\s*)*<img\b[^>]*\balt=["']\s*Sent by Cursor Automation:\s*([^"']+?)\s*["'][\s\S]*$/i, /\s*Sent by Cursor Automation:\s*([^<\r\n]+?)\s*$/i], V5_ = /\b(?:data-href|href)="([^"]+)"/gi, K5_ = /\bhref="([^"]+)"/i, Y5_ = /<!--\s*BUGBOT_REVIEW\s*-->\s*/i, X5_ = /\s*<!--\s*BUGBOT_FIX_ALL\s*-->([\s\S]*?)<!--\s*\/BUGBOT_FIX_ALL\s*-->\s*/i, Q5_ = /<a\b[^>]*href="([^"]+)"[^>]*>[\s\S]*?(?:Fix in Cursor|Fix in Web|Open in Cursor|Open in Web)[\s\S]*?<\/a>/gi, Z5_ = /\s*<!--\s*BUGBOT_AUTOFIX_REVIEW_FOOTNOTE_BEGIN\s*-->([\s\S]*?)<!--\s*BUGBOT_AUTOFIX_REVIEW_FOOTNOTE_END\s*-->\s*/i, J5_ = /\s*<!--\s*BUGBOT_AUTOFIX_REVIEW_FOOTNOTE_BEGIN\s*-->\s*/i, eF_ = /\s*<!--\s*BUGBOT_AUTOFIX_REVIEW_FOOTNOTE_END\s*-->\s*/i, jAc = /<!--\s*BUGBOT_AUTOFIX_COMPLETION\s*-->\s*/i, $Ac = /\s*<p>\s*<a\b[^>]*href="[^"]*"[^>]*>[\s\S]*?Create PR[\s\S]*?<\/a>\s*<\/p>\s*/i, HAc = /\s*Or push these changes by commenting:\s*```(?:\w+)?\s*([\s\S]*?)```\s*/i, SUs = /\s*<details><summary>([^<]+)<\/summary>\s*([\s\S]*?)<\/details>\s*/i, tF_ = /```diff\s*([\s\S]*?)```\s*/i, WAc = /\s*<sub>\s*You can send follow-ups to the cloud agent\s+<a\b[^>]*href="([^"]+)"[^>]*>\s*here\s*<\/a>\.?\s*<\/sub>\s*/i, nF_ = /\s*<sup>Reviewed by \[Cursor Bugbot\]\(([^)]+)\) for commit ([0-9a-f]+)\. Configure \[here\]\(([^)]+)\)\.<\/sup>\s*$/i, iF_ = /<p>(?:\s|&nbsp;)*<\/p>/gi, rF_ = /(?:^|\r?\n)[ \t]*(?:&nbsp;|\u00a0)[ \t]*(?=\r?\n|$)/gi, sF_ = /(?:^|\r?\n)[ \t]*```(?:\w+)?[ \t]*(?:\r?\n[ \t]*)*```[ \t]*(?=\r?\n|$)/g, oF_ = /(?:^|\r?\n)[ \t]*(?:<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>|<br\s*\/?>|&nbsp;)[ \t]*$/i, aF_ = /(?:^|\r?\n)[ \t]*```(?:\w+)?[ \t]*(?:\r?\n[ \t]*)*```[ \t]*$/, GAc = /^(?:<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>|<br\s*\/?>|&nbsp;)$/i, qAc = /^(```|~~~)(?:\w+)?$/, lF_ = /^ {0,3}(`{3,}|~{3,})/, cF_ = /^ {0,3}>/, uF_ = /^(?: {4}|\t)/, mHi = /<!--\s*BUGBOT_BUG_ID:\s*[\s\S]*?-->/gi, dF_ = /<!--\s*LOCATIONS START[\s\S]*?LOCATIONS END\s*-->/gi, hF_ = /<(code|pre|blockquote)\b[\s\S]*?<\/\1>/gi, UBn = "\0", kUs = "/agents/", zAc = [`${Abd}/`, `${_ti}/`];
    }
  });
import { createContext as OyT, useContext as FyT } from "./react-runtime/react/esm-index-production.js";
function TXe() {
  const t = FyT(KAc);
  if (t === null) throw new Error("useAutomationsHost must be used within AutomationsHostProvider");
  return t;
}
var KAc,
  pF_,
  iDt = L({
    "automations-host.react.js"() {
      "use strict";

      E(), KAc = OyT(null), pF_ = KAc.Provider;
    }
  });
import { c as mF_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isFailedRunWithoutComposerForVm as ByT } from "./workbench.anysphere-ui-automations.js";
function wUs(t) {
  const e = t?.trim();
  if (!(e === void 0 || e === "")) return e.startsWith("bc-") ? e : `bc-${e}`;
}
function UyT(t) {
  return wUs(t.backgroundComposerId);
}
function jyT(t) {
  const e = mF_(3),
    {
      onOpenedRun: n
    } = t,
    {
      openCloudAgent: i
    } = TXe();
  let r;
  return e[0] !== n || e[1] !== i ? (r = async (s, o) => {
    const a = wUs(s);
    return a === void 0 || !(await i(a)) ? !1 : (n?.({
      ...o,
      agentId: a
    }), !0);
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function $yT(t) {
  const e = mF_(4),
    {
      onFailedRun: n,
      onOpenedRun: i
    } = t,
    {
      openCloudAgent: r
    } = TXe();
  let s;
  return e[0] !== n || e[1] !== i || e[2] !== r ? (s = async (o, a) => {
    if (ByT(o)) {
      n(o);
      return;
    }
    const l = UyT(o);
    if (l === void 0) {
      n(o);
      return;
    }
    if (await r(l)) {
      i?.({
        ...a,
        agentId: l
      });
      return;
    }
    n(o);
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3], s;
}
var YAc = L({
  "use-open-automation-run.react.js"() {
    "use strict";

    E(), iDt();
  }
});
async function fF_(t, e) {
  const n = wUs(e);
  return n === void 0 ? void 0 : (await t.executeCommand("glass.openCloudAgentById", n).catch(() => !1)) === !0 ? n : void 0;
}
var gF_ = L({
    "open-automation-run-in-glass.js"() {
      "use strict";

      E(), YAc();
    }
  }),
  CUs = L({
    "glass-automations-navigation.js"() {
      "use strict";

      E(), Wxv();
    }
  });
import { c as HyT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as XAc, jsxs as WyT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GyT(t, e) {
  return `${t.kind}:${t.url}:${e}`;
}
function qyT(t) {
  const e = HyT(19),
    {
      comment: n,
      embedded: i
    } = t,
    r = i === void 0 ? !1 : i,
    s = Qe(iu),
    o = Qe(ll),
    a = Qe(eb);
  let l;
  e[0] !== o || e[1] !== s || e[2] !== n.automationId || e[3] !== n.runId || e[4] !== a ? (l = async b => {
    if (b.kind === "agent") {
      const S = b.agentId ?? n.runId;
      if (S && (await fF_(s, S)) !== void 0) return;
      await a.open(b.url, {
        openExternal: !0
      });
      return;
    }
    const y = b.automationId ?? n.automationId;
    y && (await $Ps({
      commandBridgeService: o,
      view: {
        kind: "edit",
        automationId: y
      },
      recordNavigation: !0,
      waitForNavigationHandled: !0
    })) || (await a.open(b.url, {
      openExternal: !0
    }));
  }, e[0] = o, e[1] = s, e[2] = n.automationId, e[3] = n.runId, e[4] = a, e[5] = l) : l = e[5];
  const c = l,
    u = n.actions.length > 0;
  let d;
  e[6] !== n.actions ? (d = n.actions.some(zyT), e[6] = n.actions, e[7] = d) : d = e[7];
  const h = d,
    p = !r && !!n.attribution && !h;
  if (!u && !p) return null;
  let f;
  e[8] !== n.actions || e[9] !== c || e[10] !== u ? (f = u ? n.actions.map((b, y) => XAc(vUs, {
    onClick: () => void c(b),
    variant: "secondary",
    children: b.label
  }, GyT(b, y))) : void 0, e[8] = n.actions, e[9] = c, e[10] = u, e[11] = f) : f = e[11];
  let g;
  e[12] !== n.attribution || e[13] !== p ? (g = p && WyT("div", {
    className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-11twubx glass-1e4uaio glass-1wm8ruf glass-spwq11 glass-1om1abp",
    children: ["Sent by Cursor Automation:", " ", XAc("span", {
      className: "glass-4b2ntj",
      children: n.attribution
    })]
  }), e[12] = n.attribution, e[13] = p, e[14] = g) : g = e[14];
  let _;
  return e[15] !== r || e[16] !== f || e[17] !== g ? (_ = XAc(DAc, {
    actions: f,
    embedded: r,
    meta: g
  }), e[15] = r, e[16] = f, e[17] = g, e[18] = _) : _ = e[18], _;
}
function zyT(t) {
  return t.kind === "automation";
}
var VyT = L({
  "pr-cursor-automation-comment-footer.react.js"() {
    "use strict";

    E(), Yn(), Dp(), Dw(), Bb(), gF_(), CUs(), NAc();
  }
});
function KyT({
  action: t,
  analyticsService: e,
  onError: n
}) {
  try {
    switch (t.kind) {
      case "fix":
        e.trackEvent("pr_review.bugbot_fix_in_cursor");
        break;
      case "fixAll":
        e.trackEvent("pr_review.bugbot_fix_all");
        break;
      case "createPr":
      case "openWeb":
        break;
    }
  } catch (i) {
    try {
      n?.(i);
    } catch {}
  }
}
var YyT = L({
  "pr-cursor-bugbot-comment-analytics.js"() {
    "use strict";

    E();
  }
});
import { useState as XyT } from "./react-runtime/react/esm-index-production.js";
function QyT(t) {
  const {
      isOutdated: e,
      isResolved: n,
      setPendingActionKey: i,
      setSubmittedFixActionKey: r
    } = t,
    s = n || e,
    [o, a] = XyT(s);
  return s !== o && (a(s), s && (i(void 0), r(void 0))), s;
}
var ZyT = L({
  "use-clear-bugbot-fix-latch-on-resolve.react.js"() {
    "use strict";

    E();
  }
});
import { useCallback as QAc, useEffect as vF_, useRef as ZAc, useState as _F_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as fHi, Fragment as bF_, jsxs as JAc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yF_() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function JyT(t) {
  return t.kind === "multiple" ? "Fix the selected Bugbot findings." : "Fix the selected Bugbot finding.";
}
function e1T(t) {
  return cHi(t.body).trim();
}
function t1T(t) {
  return JSON.parse(P3(t).toString());
}
function n1T(t) {
  const e = t.fixInCursorPayload,
    n = e?.link ?? e?.data;
  if (!n) throw new Error("Bugbot action is missing a direct composer payload.");
  return AF_.parse(t1T(n));
}
async function SF_(t, e) {
  const n = n1T(t),
    i = e.createInstance(gb, {
      service: z2l
    });
  try {
    if (n.type === eRc) {
      const a = await (await i.get()).getEncryptedBugDataMultiple(new x9o({
        redisKey: n.data.redisKey,
        encryptionKey: n.data.encryptionKey
      }));
      if (!a.bugReports || a.bugReports.length === 0) throw new Error("No Bugbot reports were returned.");
      return {
        kind: "multiple",
        bugReports: a.bugReports,
        branchName: n.data.branch,
        repoOwner: n.data.repoOwner,
        repoName: n.data.repoName
      };
    }
    const s = await (await i.get()).getEncryptedBugData(new I9o({
      redisKey: n.data.redisKey,
      encryptionKey: n.data.encryptionKey
    }));
    if (!s.bugReport) throw new Error("No Bugbot report was returned.");
    return {
      kind: "single",
      bugReport: s.bugReport,
      branchName: n.data.branch,
      repoOwner: n.data.repoOwner,
      repoName: n.data.repoName
    };
  } finally {
    i.dispose();
  }
}
function i1T(t, e) {
  const n = t.file || "(unknown file)",
    i = t.startLine > 0 ? t.endLine > t.startLine ? `${t.startLine}-${t.endLine}` : `${t.startLine}` : void 0;
  return `${e + 1}. ${i ? `${n}:${i}` : n}`;
}
function kF_(t, e) {
  return [e === void 0 ? "Bugbot report:" : `Bugbot report ${e + 1}:`, t.id ? `- ID: ${t.id}` : void 0, t.title ? `- Title: ${t.title}` : void 0, t.severity ? `- Severity: ${t.severity}` : void 0, t.category ? `- Category: ${t.category}` : void 0, t.triggeredByRuleId ? `- Triggered rule: ${t.triggeredByRuleId}` : void 0, "", "Description:", t.description || "(no description)", t.rationale ? `
Rationale:` : void 0, t.rationale || void 0, t.locations.length > 0 ? `
Locations:` : void 0, ...t.locations.map(i1T)].filter(i => i !== void 0).join(`
`);
}
function wF_(t) {
  return t.kind === "multiple" ? t.bugReports.map((e, n) => kF_(e, n)).join(`

`) : kF_(t.bugReport, void 0);
}
function r1T(t) {
  const e = t.repoOwner && t.repoName ? `Repository: ${t.repoOwner}/${t.repoName}` : "",
    n = t.branchName ? `Branch: ${t.branchName}` : "";
  return [t.kind === "multiple" ? "Bugbot reports from PR review:" : "Bugbot report from PR review:", [e, n].filter(i => i.length > 0).join(`
`), wF_(t)].filter(i => i.length > 0).join(`

`);
}
function s1T(t) {
  const e = t.repoOwner && t.repoName ? `
Repository: ${t.repoOwner}/${t.repoName}` : "",
    n = t.branchName ? `
Branch: ${t.branchName}` : "";
  return ["The user clicked a productized Bugbot fix action in the PR tab.", "Verify the reported issue exists, fix it in the current workspace, and avoid unrelated changes.", `${e}${n}`.trim(), wF_(t)].filter(i => i.length > 0).join(`

`);
}
function o1T(t) {
  return Gzm({
    ...(t.currentContext ?? {}),
    gitDiffFromBranchToMain: !0,
    extraContext: [...(t.currentContext?.extraContext ?? []), s1T(t.action)]
  });
}
async function a1T(t) {
  if (t.agentReference.header.source === "draft") throw new Error("Create or select an agent first, then retry this action.");
  const e = QX(t.agentReference.composerDataHandle, t.modelConfigService);
  await t.agentReference.submitMessage(JyT(t.action), {
    context: o1T({
      action: t.action,
      currentContext: t.agentReference.composerDataHandle.data.context
    }),
    forceBubbleId: t.forceBubbleId,
    modelConfig: e,
    simulatedMsgReason: Ou.PR_TAB_BUGBOT_FIX,
    simulatedMessageMetadata: {
      title: t.action.kind === "multiple" ? xF_ : IF_
    },
    submitEventCtx: {
      entry: "click",
      source: "diff_tab"
    },
    skipClearInput: !0,
    _internalPreserveDraft: !0
  });
}
function CF_(t, e) {
  return `${t.kind}:${t.url}:${e}`;
}
function l1T(t) {
  return t.find(e => (e.kind === "fix" || e.kind === "fixAll") && e.fixInCursorPayload !== void 0);
}
function TF_(t, e) {
  if (!(e === void 0 || e === TUs)) return t.find((n, i) => CF_(n, i) !== e ? !1 : n.kind === "fix" || n.kind === "fixAll");
}
function c1T(t) {
  return t.kind === "fixAll" ? "Fixing Bugbot findings with Agent..." : "Fixing this Bugbot finding with Agent...";
}
function u1T(t) {
  return t.kind === "fixAll" ? "Fix submitted. These threads will auto resolve once Bugbot verifies the changes." : "Fix submitted. This thread will auto resolve once Bugbot verifies the changes.";
}
function d1T(t) {
  switch (t.kind) {
    case "fix":
      return "Fix with Agent";
    case "fixAll":
      return "Fix all with Agent";
    case "createPr":
      return JAc(bF_, {
        children: ["Create PR with fixes", fHi($t, {
          "aria-hidden": !0,
          name: "arrow-right-up",
          size: 12
        })]
      });
    default:
      return t.label;
  }
}
function h1T({
  comment: t,
  commentMeta: e,
  fixAllIsResolvedOrOutdated: n = !1,
  isOutdated: i = !1,
  isResolved: r = !1
}) {
  const {
      inputComposer: s
    } = _f(),
    o = z8s(),
    a = L5_(),
    l = Qe(oa),
    c = Qe(_n),
    u = Qe(el),
    d = Qe(Lc),
    h = Qe(eb),
    p = Qe(Zr),
    f = Qe(Om),
    [g, _] = _F_(void 0),
    [b, y] = _F_(void 0),
    S = ZAc(void 0),
    k = ZAc(void 0),
    w = ZAc(void 0),
    T = QAc(() => {
      S.current = void 0, k.current = void 0, w.current = void 0, _(void 0);
    }, []),
    I = QyT({
      isOutdated: i,
      isResolved: r,
      setPendingActionKey: _,
      setSubmittedFixActionKey: y
    });
  vF_(() => {
    I && (S.current = void 0, k.current = void 0, w.current = void 0);
  }, [I]), vF_(() => {
    const W = s.composerEventService,
      z = ({
        eventHumanBubbleId: Y,
        succeeded: Q,
        source: X
      }) => {
        const ee = k.current,
          te = S.current;
        ee !== void 0 && (X !== "stop" && (te === void 0 || Y === void 0 || Y !== te) || (Q && y(ee), T()));
      },
      K = W.onDidFinishStreamChatForWorkspace(Y => {
        if (Y.composerId !== w.current) return;
        const Q = Y.isCompleted && !Y.isAborted && !Y.isErrored;
        z({
          eventHumanBubbleId: Y.humanBubbleId,
          succeeded: Q,
          source: "finish"
        });
      }),
      G = W.onDidComposerStopGenerating(Y => {
        Y.composerId === w.current && z({
          eventHumanBubbleId: void 0,
          succeeded: !1,
          source: "stop"
        });
      });
    return () => {
      K.dispose(), G.dispose();
    };
  }, [T, s.composerEventService]);
  const A = QAc(async (W, z) => {
      try {
        var K = yF_();
        if (g) return;
        const G = W.kind === "fix" || W.kind === "fixAll",
          Q = K.u(G ? l.getAgent(o.header.id) : void 0) ?? o;
        _(z), y(void 0);
        const X = G ? xi() : void 0;
        G && X !== void 0 && (k.current = z, S.current = X, w.current = Q.composerDataHandle.data.composerId), KyT({
          action: W,
          analyticsService: p,
          onError: te => {
            d.warn("[PrCursorBugbotComment] Failed to track action:", te);
          }
        });
        let ee = !1;
        try {
          if (G && X !== void 0) {
            const te = await SF_(W, c);
            if (await a1T({
              action: te,
              agentReference: Q,
              forceBubbleId: X,
              modelConfigService: f
            }), Q.header.source === "cloud") {
              k.current === z && y(z);
              return;
            }
            ee = k.current === z && S.current === X;
            return;
          }
          W.kind === "createPr" && (await h.open(W.url, {
            openExternal: !0
          }));
        } catch (te) {
          d.error("[PrCursorBugbotComment] Failed to run action:", te), u.error(`Failed to run Bugbot action: ${te instanceof Error ? te.message : "Unknown error"}`);
        } finally {
          ee || (k.current = void 0, S.current = void 0, w.current = void 0, _(void 0));
        }
      } catch (G) {
        K.e = G;
      } finally {
        K.d();
      }
    }, [p, l, c, d, o, f, u, h, g]),
    P = t.actions.filter(W => W.kind !== "openWeb"),
    M = l1T(P),
    N = QAc(async () => {
      try {
        var W = yF_();
        if (g) return;
        _(TUs);
        const z = W.u(l.getAgent(o.header.id));
        try {
          let K = e1T(t);
          if (M) try {
            K = r1T(await SF_(M, c));
          } catch (Q) {
            d.warn("[PrCursorBugbotComment] Failed to resolve structured Bugbot comment:", Q);
          }
          const G = e ? O5_({
              meta: e,
              prUrl: a
            }) : void 0,
            Y = G && K.length > 0 ? `${G}

${K}` : K;
          P5_({
            composerEventService: s.composerEventService,
            composerHandle: z?.composerDataHandle ?? s.composerHandle,
            text: Y
          });
        } finally {
          _(void 0);
        }
      } catch (z) {
        W.e = z;
      } finally {
        W.d();
      }
    }, [M, l, t, e, s, c, d, o, g, a]),
    U = t.body.trim().length > 0 || M !== void 0,
    j = TF_(P, g),
    $ = TF_(P, b),
    H = j !== void 0 ? c1T(j) : $ !== void 0 && !r && !i ? u1T($) : void 0;
  return P.length === 0 && !U ? null : fHi(DAc, {
    actions: JAc(bF_, {
      children: [P.map((W, z) => {
        const K = CF_(W, z),
          G = W.kind === "fix" || W.kind === "fixAll",
          Y = G && (r || i || W.kind === "fixAll" && n);
        return fHi(vUs, {
          tone: G && !Y ? "monochrome" : void 0,
          disabled: g !== void 0,
          onClick: () => void A(W, K),
          variant: G && !Y ? "primary" : "secondary",
          children: g === K && G ? "Fixing..." : g === K ? "Loading..." : d1T(W)
        }, K);
      }), U && JAc(vUs, {
        disabled: g !== void 0,
        onClick: () => void N(),
        variant: "secondary",
        children: [fHi($t, {
          "aria-hidden": !0,
          name: "chat-bubble",
          size: 12
        }), g === TUs ? "Loading..." : "Add to chat"]
      })]
    }),
    meta: H !== void 0 ? fHi("div", {
      role: "status",
      className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-11twubx glass-1e4uaio glass-1wm8ruf glass-spwq11 glass-1om1abp",
      children: H
    }) : void 0
  });
}
var EF_,
  eRc,
  IF_,
  xF_,
  TUs,
  tRc,
  AF_,
  p1T = L({
    "pr-cursor-bugbot-comment-footer.react.js"() {
      "use strict";

      E(), Rt(), Ng(), Su(), oug(), lBt(), za(), ta(), kt(), ul(), Ss(), cC(), qf(), IM(), Yn(), Cu(), xc(), Bb(), wce(), nDt(), Xg(), X$i(), hHi(), YyT(), M5_(), NAc(), ZyT(), EF_ = "BUGBOT_FIX_IN_CURSOR", eRc = "BUGBOT_FIX_ALL_IN_CURSOR", IF_ = "Fix Bugbot Finding", xF_ = "Fix Bugbot Findings", TUs = "add-to-chat", tRc = Ge.object({
        redisKey: Ge.string().min(1),
        encryptionKey: Ge.string().min(1),
        branch: Ge.string().optional(),
        repoOwner: Ge.string().optional(),
        repoName: Ge.string().optional()
      }), AF_ = Ge.union([Ge.object({
        version: Ge.literal(1),
        type: Ge.literal(EF_),
        data: tRc
      }), Ge.object({
        version: Ge.literal(1),
        type: Ge.literal(eRc),
        data: tRc
      })]);
    }
  });
import { c as m1T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as nRc, jsxs as RF_, Fragment as f1T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PF_(t) {
  const e = m1T(26),
    {
      bugbotComment: n,
      cardVariant: i,
      className: r,
      commentMeta: s,
      content: o,
      cursorAutomationComment: a,
      fixAllIsResolvedOrOutdated: l,
      isOutdated: c,
      isResolved: u
    } = t,
    d = l === void 0 ? !1 : l,
    h = c === void 0 ? !1 : c,
    p = u === void 0 ? !1 : u;
  let f;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    linkIsTrusted: uHi
  }, e[0] = f) : f = e[0];
  const {
    contextMenu: g,
    handleContextMenu: _
  } = CAc(f);
  let b;
  e[1] !== o || e[2] !== a ? (b = a !== void 0 && a.actions.length > 0 && LF_.test(o), e[1] = o, e[2] = a, e[3] = b) : b = e[3];
  const y = b;
  let S;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    className: "glass-78zum5 glass-dt5ytf glass-xhr3t glass-5q7lyx glass-qnk9ps glass-us8imq glass-sg92el glass-19z2jy0 glass-11zl2gp glass-2okzd6 glass-14e6po2 glass-3ih978 glass-1vyruyy glass-18m7u19 glass-i64fxu glass-1bbcrbw glass-yz4gnv glass-13u693b glass-ddxfw5 glass-jfoua3 glass-g8hcls glass-gfepbe glass-1o9gepn glass-1hlnq89 glass-63rxg8 glass-1tlkiev"
  }, e[4] = S) : S = e[4];
  const k = S.className,
    w = r ? `${k} ${r}` : k;
  let T;
  e[5] !== o || e[6] !== _ ? (T = o && nRc(yAc, {
    bodyVariant: "block",
    className: "pr-comment-card__markdown pr-cursor-comment-message__markdown",
    cleanOptions: MF_,
    confirmUntrustedLinkClicks: uHi,
    content: o,
    lessLabel: "Show less",
    markdownClassName: NF_,
    maxHeight: DF_,
    moreLabel: "See more",
    onContextMenu: _,
    remoteImageIsAllowed: uHi,
    supportHtml: !0
  }), e[5] = o, e[6] = _, e[7] = T) : T = e[7];
  let I;
  e[8] !== n || e[9] !== s || e[10] !== d || e[11] !== h || e[12] !== p ? (I = n && nRc(h1T, {
    comment: n,
    commentMeta: s,
    fixAllIsResolvedOrOutdated: d,
    isOutdated: h,
    isResolved: p
  }), e[8] = n, e[9] = s, e[10] = d, e[11] = h, e[12] = p, e[13] = I) : I = e[13];
  let A;
  e[14] !== a || e[15] !== y ? (A = a && nRc(qyT, {
    comment: a,
    embedded: y
  }), e[14] = a, e[15] = y, e[16] = A) : A = e[16];
  let P;
  e[17] !== i || e[18] !== A || e[19] !== w || e[20] !== T || e[21] !== I ? (P = RF_(T5_, {
    className: w,
    variant: i,
    children: [T, I, A]
  }), e[17] = i, e[18] = A, e[19] = w, e[20] = T, e[21] = I, e[22] = P) : P = e[22];
  let M;
  return e[23] !== g || e[24] !== P ? (M = RF_(f1T, {
    children: [P, g]
  }), e[23] = g, e[24] = P, e[25] = M) : M = e[25], M;
}
var MF_,
  DF_,
  NF_,
  LF_,
  OF_ = L({
    "pr-cursor-productized-comment.react.js"() {
      "use strict";

      E(), nDt(), fUs(), SAc(), VyT(), p1T(), TAc(), MF_ = {
        stripHtmlComments: !0,
        removeDividers: !0,
        removeCursorAnchors: !1
      }, DF_ = 320, NF_ = "md-subtle", LF_ = /<details\b/i;
    }
  });
import { c as g1T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as iRc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rRc(t) {
  const e = g1T(15),
    {
      className: n,
      iso: i
    } = t,
    r = vrc();
  let s;
  e[0] !== i || e[1] !== r ? (s = r.formatCalendarRelative(i), e[0] = i, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== i || e[4] !== r ? (a = r.formatAbsolute(i), e[3] = i, e[4] = r, e[5] = a) : a = e[5];
  const l = a;
  if (!o || !l || !i) return null;
  let c;
  e[6] !== l ? (c = iRc(to, {
    title: l
  }), e[6] = l, e[7] = c) : c = e[7];
  let u;
  e[8] !== n || e[9] !== i || e[10] !== o ? (u = iRc("time", {
    className: n,
    dateTime: i,
    children: o
  }), e[8] = n, e[9] = i, e[10] = o, e[11] = u) : u = e[11];
  let d;
  return e[12] !== c || e[13] !== u ? (d = iRc(Cs, {
    content: c,
    placement: "top",
    children: u
  }), e[12] = c, e[13] = u, e[14] = d) : d = e[14], d;
}
var sRc = L({
  "pr-timeline-relative-time.react.js"() {
    "use strict";

    E(), Rt(), _rc();
  }
});
import { c as FF_ } from "./react-runtime/react/esm-compiler-runtime-production.js";