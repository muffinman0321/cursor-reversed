function QUT(t) {
  const e = XUT(32),
    {
      followupTargetAgentReference: n,
      isActiveSurface: i,
      projectRootAgentId: r,
      coversEditorPanel: s
    } = t,
    o = W9_(),
    {
      panelWorkspace: a,
      editorSurfaces: l
    } = uDt(),
    {
      editorPanelVisible: c
    } = l,
    u = ZDe(),
    d = cre(),
    h = Np(a, dh),
    p = Np(a, el),
    f = n?.header,
    g = r !== void 0 ? d.getAgentHeader(r) : void 0;
  Gm(g?.isProject);
  const _ = Gm(f?.name);
  let b;
  e[0] !== _ ? (b = _?.trim() || void 0, e[0] = _, e[1] = b) : b = e[1];
  const y = b,
    S = f?.id,
    k = f !== void 0 && h !== void 0 && KUT({
      isActiveSurface: i,
      hostOpensProjectPanelTabs: o || s,
      glassProjectsEnabled: u,
      agentHeader: f,
      projectRootHeader: g
    }),
    w = k && S !== r;
  let T;
  e[2] !== k || e[3] !== h ? (T = Q => h !== void 0 && k ? h.manager.subscribeAll(Q) : qq_(), e[2] = k, e[3] = h, e[4] = T) : T = e[4];
  const I = T;
  let A;
  e[5] !== S || e[6] !== k || e[7] !== r || e[8] !== h ? (A = () => h !== void 0 && k && S !== void 0 && r !== void 0 ? YUT(h.manager.getAllTabs(), S, r) : !1, e[5] = S, e[6] = k, e[7] = r, e[8] = h, e[9] = A) : A = e[9];
  const P = A,
    M = Gq_(I, P, P);
  let N;
  e[10] !== S || e[11] !== w || e[12] !== h ? (N = () => {
    if (h === void 0 || !w) return !1;
    const Q = h.getActiveTabId();
    if (Q === null) return !1;
    const X = h.manager.getTab({
      groupId: Ds,
      tabId: Q
    });
    return X?.kind === Ot.AgentChanges && X.props.bcId === S;
  }, e[10] = S, e[11] = w, e[12] = h, e[13] = N) : N = e[13];
  const O = N,
    U = Gq_(I, O, O);
  let j;
  e[14] !== S || e[15] !== y || e[16] !== p || e[17] !== r || e[18] !== h ? (j = () => {
    if (h === void 0 || S === void 0 || r === void 0) return;
    h.openAgentVncTab({
      bcId: S,
      label: y,
      ownerAgentId: r
    }) || p?.error("Failed to open cloud agent desktop");
  }, e[14] = S, e[15] = y, e[16] = p, e[17] = r, e[18] = h, e[19] = j) : j = e[19];
  const $ = j;
  let H;
  e[20] !== f || e[21] !== p || e[22] !== r || e[23] !== h ? (H = () => {
    h === void 0 || f === void 0 || r === void 0 || jq_({
      tabPersistenceService: h,
      notificationService: p,
      agentHeader: f,
      ownerAgentId: r
    });
  }, e[20] = f, e[21] = p, e[22] = r, e[23] = h, e[24] = H) : H = e[24];
  const W = H,
    z = k && !M,
    K = w ? n : void 0,
    G = c && U;
  let Y;
  return e[25] !== w || e[26] !== $ || e[27] !== W || e[28] !== G || e[29] !== z || e[30] !== K ? (Y = {
    desktopPillVisible: z,
    openDesktop: $,
    isChangesTargetWorker: w,
    changesTargetWorkerReference: K,
    isWorkerChangesSurfaceOpen: G,
    openWorkerChanges: W
  }, e[25] = w, e[26] = $, e[27] = W, e[28] = G, e[29] = z, e[30] = K, e[31] = Y) : Y = e[31], Y;
}
var qq_,
  ZUT = L({
    "use-project-cloud-subagent-pills.react.js"() {
      "use strict";

      E(), CL(), IL(), kd(), Yn(), xc(), rx(), dx(), l_(), $q_(), Wq_(), AXe(), qq_ = () => () => {};
    }
  });
import { c as zq_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as JUT } from "./react-runtime/react/esm-index-production.js";
function ejT(t) {
  const e = zq_(12),
    n = jh(Pr),
    i = jh(ts),
    r = jh(ten);
  let s;
  e[0] !== n ? (s = n?.getFeatureGateProperty(eMs), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== t || e[3] !== i || e[4] !== o || e[5] !== r ? (a = d => {
    const h = new Pt();
    return o !== void 0 && h.add(o.event(d)), i !== void 0 && (h.add(i.onDidChangeAccessToken(d)), h.add(i.onDidPotentiallyChangePrivacyMode(d))), r !== void 0 && t !== void 0 && h.add(r.onDidChangeSubscriptions(p => {
      (p.conversationId === void 0 || p.conversationId === t) && d();
    })), () => h.dispose();
  }, e[2] = t, e[3] = i, e[4] = o, e[5] = r, e[6] = a) : a = e[6];
  const l = a;
  let c;
  e[7] !== t || e[8] !== i || e[9] !== o || e[10] !== r ? (c = () => t === void 0 || o === void 0 || i === void 0 || r === void 0 ? !1 : o.nonReactive() === !0 && KAv({
    isAuthenticated: i.isAuthenticated(),
    privacyMode: i.userPrivacyModeRawEnum()
  }) && r.isCandidate(t), e[7] = t, e[8] = i, e[9] = o, e[10] = r, e[11] = c) : c = e[11];
  const u = c;
  return JUT(l, u, u);
}
function tjT(t) {
  const e = zq_(4),
    {
      agentReference: n
    } = t,
    i = n?.header.source,
    r = n?.header.id,
    s = zl(n, njT),
    o = n?.header.isOwnedByDifferentTeamMember ?? s,
    a = Gm(n?.header.isArchived) ?? !1;
  Gm(kdt()?.agents);
  const l = n !== void 0 && GNn(n.header),
    c = i === "local" && !a && !l,
    u = ejT(c ? r : void 0);
  let d;
  e: {
    if (r === void 0 || r === "") {
      d = void 0;
      break e;
    }
    if (i === "cloud" && o === !1) {
      let h;
      e[0] !== r ? (h = {
        kind: "cloud",
        bcId: r
      }, e[0] = r, e[1] = h) : h = e[1], d = h;
      break e;
    }
    if (c && u) {
      let h;
      e[2] !== r ? (h = {
        kind: "local",
        conversationId: r
      }, e[2] = r, e[3] = h) : h = e[3], d = h;
      break e;
    }
    d = void 0;
  }
  return d;
}
function njT(t) {
  return t?.backgroundComposerData?.isOwnedByDifferentTeamMember;
}
var ijT = L({
  "use-agent-subscriptions-scope.react.js"() {
    "use strict";

    E(), Ve(), p6n(), Rs(), bs(), put(), CL(), kd(), Yn(), zf();
  }
});
import { c as rjT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as sjT, useRef as ojT } from "./react-runtime/react/esm-index-production.js";
function ajT(t) {
  const e = rjT(17),
    {
      agentReference: n
    } = t;
  let i;
  e[0] !== n ? (i = {
    agentReference: n
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = tjT(i),
    s = r !== void 0;
  let o;
  e[2] !== s || e[3] !== r ? (o = {
    scope: r,
    enabled: s
  }, e[2] = s, e[3] = r, e[4] = o) : o = e[4];
  const a = _8T(o),
    l = Gm(n?.header.status);
  let c;
  e[5] !== r ? (c = r === void 0 ? void 0 : `${r.kind}:${k$s(r)}`, e[5] = r, e[6] = c) : c = e[6];
  const u = c;
  let d;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    scopeKey: void 0,
    inProgress: !1
  }, e[7] = d) : d = e[7];
  const h = ojT(d);
  let p, f;
  e[8] !== r || e[9] !== u || e[10] !== l ? (p = () => {
    const y = l === "in_progress",
      S = h.current;
    r !== void 0 && S.scopeKey === u && S.inProgress && !y && J$s(r), h.current = {
      scopeKey: u,
      inProgress: y
    };
  }, f = [r, u, l], e[8] = r, e[9] = u, e[10] = l, e[11] = p, e[12] = f) : (p = e[11], f = e[12]), sjT(p, f);
  const g = a ?? 0,
    _ = s && a !== void 0 && a > 0;
  let b;
  return e[13] !== r || e[14] !== g || e[15] !== _ ? (b = {
    scope: r,
    count: g,
    visible: _
  }, e[13] = r, e[14] = g, e[15] = _, e[16] = b) : b = e[16], b;
}
var ljT = L({
  "use-subscriptions-pill.react.js"() {
    "use strict";

    E(), ijT(), rq_(), kd(), SMc();
  }
});
import { c as cjT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as ujT, useState as djT } from "./react-runtime/react/esm-index-production.js";
import { jsx as PWi, jsxs as Vq_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hjT(t) {
  const e = cjT(9),
    {
      onSwitchToBranch: n
    } = t,
    [i, r] = djT(!1),
    s = ujT(!1);
  let o;
  e[0] !== n ? (o = () => {
    !n || s.current || (s.current = !0, r(!0), Promise.resolve(n()).catch(pjT).finally(() => {
      s.current = !1, r(!1);
    }));
  }, e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = Vq_(gi.BannerContent, {
    children: [PWi(gi.BannerTitle, {
      truncate: !0,
      children: NDc
    }), PWi(gi.BannerDescription, {
      truncate: !0,
      children: "The git worktree for this agent is no longer on disk."
    })]
  }), e[2] = l) : l = e[2];
  let c;
  e[3] !== a || e[4] !== n || e[5] !== i ? (c = n ? PWi(gi.BannerActions, {
    children: PWi(Fn, {
      variant: "text",
      onClick: d => {
        d.stopPropagation(), a();
      },
      children: i ? "Switching\u2026" : "Switch to branch"
    })
  }) : null, e[3] = a, e[4] = n, e[5] = i, e[6] = c) : c = e[6];
  let u;
  return e[7] !== c ? (u = PWi(gi.Root, {
    "data-component": "worktree-missing-tray",
    children: Vq_(gi.Banner, {
      children: [l, c]
    })
  }), e[7] = c, e[8] = u) : u = e[8], u;
}
function pjT() {}
function mjT({
  available: t,
  content: e,
  eventKey: n
}) {
  return {
    announcement: NDc,
    available: t,
    content: e,
    eventKey: n,
    id: "worktree-missing",
    shortcuts: !0,
    presentation: {
      type: "informative"
    }
  };
}
var NDc,
  fjT = L({
    "worktree-missing-tray.react.js"() {
      "use strict";

      E(), Rt(), NDc = "Worktree no longer available";
    }
  });
import { c as Kq_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as gjT } from "./react-runtime/react/esm-index-production.js";
import { jsxs as t8e, jsx as zEe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vjT(t) {
  const e = Kq_(8),
    {
      additions: n,
      deletions: i
    } = t;
  if (n === void 0 && i === void 0) return null;
  let r;
  e[0] !== n ? (r = n !== void 0 ? t8e("span", {
    className: "glass-1w5rjie",
    children: ["+", n]
  }) : null, e[0] = n, e[1] = r) : r = e[1];
  const s = n !== void 0 && i !== void 0 ? " " : null;
  let o;
  e[2] !== i ? (o = i !== void 0 ? t8e("span", {
    className: "glass-1jh5svw",
    children: ["\u2212", i]
  }) : null, e[2] = i, e[3] = o) : o = e[3];
  let a;
  return e[4] !== r || e[5] !== s || e[6] !== o ? (a = t8e("span", {
    className: "glass-mpsg8l glass-ss6m8b",
    children: [r, s, o]
  }), e[4] = r, e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
function _jT(t) {
  return {
    segments: [t.path],
    path: t.path,
    ignored: !1,
    diff: t.additions !== void 0 && t.deletions !== void 0 ? {
      additions: t.additions,
      deletions: t.deletions
    } : void 0
  };
}
function bjT() {}
function yjT(t) {
  const e = Kq_(37),
    {
      view: n,
      onOpenUrl: i
    } = t,
    r = m3T(n);
  let s;
  e[0] !== i || e[1] !== n.url ? (s = n.url === void 0 || i === void 0 ? void 0 : () => {
    i(n.url ?? "");
  }, e[0] = i, e[1] = n.url, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "glass-1uwsscb glass-1ypdohk glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1bl94mz glass-1heor9g glass-7gh5u8 glass-1hl2dhg glass-t0b8zv glass-1a2a7pz glass-kwgc7t"
  }, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== o ? (c = (I, A) => o === void 0 ? zEe("span", {
    className: "glass-euugli glass-1racy4e glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: I
  }) : zEe("button", {
    ...l,
    "aria-label": A,
    onClick: o,
    type: "button",
    children: I
  }), e[4] = o, e[5] = c) : c = e[5];
  const u = c,
    d = n.additions !== void 0 || n.deletions !== void 0 || n.changedFiles !== void 0,
    h = n.changedFiles ?? n.files.length,
    p = Math.max(0, h - n.files.length),
    f = n.author,
    g = gjT(),
    _ = [];
  if (f !== void 0) {
    let I;
    e[6] !== f.displayName ? (I = f.displayName.slice(0, 1).toUpperCase(), e[6] = f.displayName, e[7] = I) : I = e[7];
    let A;
    e[8] !== f.avatarUrl || e[9] !== I ? (A = zEe(rG, {
      alt: "",
      fallback: I,
      size: "xs",
      src: f.avatarUrl
    }), e[8] = f.avatarUrl, e[9] = I, e[10] = A) : A = e[10];
    let P;
    e[11] !== f.displayName ? (P = zEe("span", {
      children: f.displayName
    }), e[11] = f.displayName, e[12] = P) : P = e[12];
    let M;
    e[13] !== A || e[14] !== P ? (M = t8e("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
      children: [A, P]
    }, "author"), e[13] = A, e[14] = P, e[15] = M) : M = e[15], _.push(M);
  }
  r !== void 0 && _.push(zEe("span", {
    children: u(r, `Open ${r} in Origin`)
  }, "reference"));
  let b;
  e[16] !== u || e[17] !== r || e[18] !== n.title ? (b = n.title !== void 0 ? zEe(Jt, {
    color: "primary",
    size: "sm",
    truncate: !0,
    weight: "medium",
    children: u(n.title, `Open ${r ?? "pull request"} in Origin`)
  }) : null, e[16] = u, e[17] = r, e[18] = n.title, e[19] = b) : b = e[19];
  const y = _.length > 0 ? zEe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1a02dak glass-10iwvqk glass-lg1q0c glass-euugli glass-y5h43f glass-19aaqeu",
    children: _.flatMap(SjT)
  }) : null;
  let S;
  e[20] !== b || e[21] !== y ? (S = t8e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
    children: [b, y]
  }), e[20] = b, e[21] = y, e[22] = S) : S = e[22];
  let k;
  e[23] !== n.summary ? (k = n.summary !== void 0 ? zEe(Jt, {
    color: "secondary",
    size: "sm",
    children: n.summary
  }) : null, e[23] = n.summary, e[24] = k) : k = e[24];
  let w;
  e[25] !== g || e[26] !== d || e[27] !== p || e[28] !== n.additions || e[29] !== n.changedFiles || e[30] !== n.deletions || e[31] !== n.files ? (w = d || n.files.length > 0 ? t8e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [d ? t8e("div", {
      className: "glass-78zum5 glass-1pha0wt glass-pkkfsy glass-y5h43f glass-19aaqeu",
      children: [zEe(vjT, {
        additions: n.additions,
        deletions: n.deletions
      }), n.changedFiles !== void 0 ? zEe("span", {
        "aria-hidden": !0,
        className: "glass-4b2ntj glass-87ps6o",
        children: "\xB7"
      }) : null, n.changedFiles !== void 0 ? t8e("span", {
        children: [n.changedFiles, " file", n.changedFiles === 1 ? "" : "s"]
      }) : null]
    }) : null, n.files.length > 0 ? t8e(Uf, {
      className: "glass-1u2svw1",
      maxHeight: Yq_,
      children: [n.files.map(I => zEe(eWt, {
        depth: 0,
        ignored: !1,
        indentVariant: "flat",
        isOpen: !1,
        node: _jT(I),
        onRowClick: bjT,
        status: void 0,
        treeId: g
      }, I.path)), p > 0 ? zEe("div", {
        className: "glass-13e3tqs glass-11jd7i5",
        children: t8e(Jt, {
          color: "tertiary",
          size: "xs",
          children: ["+", p, " more file", p === 1 ? "" : "s", " not listed"]
        })
      }) : null]
    }) : null]
  }) : null, e[25] = g, e[26] = d, e[27] = p, e[28] = n.additions, e[29] = n.changedFiles, e[30] = n.deletions, e[31] = n.files, e[32] = w) : w = e[32];
  let T;
  return e[33] !== S || e[34] !== k || e[35] !== w ? (T = t8e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1dbef6d",
    children: [S, k, w]
  }), e[33] = S, e[34] = k, e[35] = w, e[36] = T) : T = e[36], T;
}
function SjT(t, e) {
  return e === 0 ? [t] : [zEe("span", {
    "aria-hidden": !0,
    className: "glass-4b2ntj glass-87ps6o",
    children: "\xB7"
  }, `separator-${e}`), t];
}
var Yq_,
  kjT = L({
    "cloud-agent-approval-pull-request.react.js"() {
      "use strict";

      E(), Rt(), KPc(), Yq_ = 5 * dwn;
    }
  });
import { c as Xq_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsxs as jin, jsx as qce, Fragment as wjT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function CjT({
  announcement: t,
  available: e,
  content: n,
  eventKey: i
}) {
  return {
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "cloud-approval",
    shortcuts: !0,
    presentation: {
      closeBehavior: {
        type: "locked"
      },
      type: "blocking"
    }
  };
}
function TjT(t) {
  const e = t.indexOf(`
`);
  return e === -1 ? "" : t.slice(e + 1);
}
function EjT(t) {
  const e = Xq_(27),
    {
      approval: n,
      details: i,
      onOpenUrl: r,
      websiteUrl: s
    } = t,
    o = i?.kind === "loaded" && i.approval !== void 0 ? i.approval : n,
    a = i?.kind === "loaded" ? i.summary : void 0;
  let l, c, u;
  if (e[0] !== o || e[1] !== a || e[2] !== s) {
    u = VPc(o, a, s);
    let _;
    e[6] !== o || e[7] !== a ? (_ = a === void 0 ? void 0 : Tj_(o, a), e[6] = o, e[7] = a, e[8] = _) : _ = e[8], c = _, l = [], u.headSha !== void 0 && l.push(jin("span", {
      className: "glass-mpsg8l",
      children: ["head ", u.headSha]
    }, "head"));
    const b = u.resolved ? void 0 : p3T(u.mergeMethod);
    if (b !== void 0) {
      let y;
      e[9] !== b ? (y = qce("span", {
        children: b
      }, "method"), e[9] = b, e[10] = y) : y = e[10], l.push(y);
    }
    if (!u.resolved && a !== void 0) {
      let y;
      e[11] === Symbol.for("react.memo_cache_sentinel") ? (y = qce("span", {
        children: "Pull request details unavailable"
      }, "unresolved"), e[11] = y) : y = e[11], l.push(y);
    }
    e[0] = o, e[1] = a, e[2] = s, e[3] = l, e[4] = c, e[5] = u;
  } else l = e[3], c = e[4], u = e[5];
  let d;
  e[12] !== r || e[13] !== u ? (d = qce(yjT, {
    onOpenUrl: r,
    view: u
  }), e[12] = r, e[13] = u, e[14] = d) : d = e[14];
  let h;
  e[15] !== l ? (h = l.length > 0 ? qce("div", {
    className: "glass-78zum5 glass-1a02dak glass-vptqrk glass-lg1q0c glass-y5h43f glass-4b2ntj",
    children: l
  }) : null, e[15] = l, e[16] = h) : h = e[16];
  let p;
  e[17] !== c ? (p = c ? qce("pre", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-mpsg8l glass-y5h43f glass-1evy7pa glass-19aaqeu glass-126k92a glass-j0a0fe glass-1hx0egp glass-ctk3hg glass-1odjw0f",
    children: c
  }) : null, e[17] = c, e[18] = p) : p = e[18];
  let f;
  e[19] !== i || e[20] !== a ? (f = a === void 0 && i === void 0 ? qce(Jt, {
    color: "tertiary",
    size: "xs",
    children: "Loading the full request\u2026"
  }) : null, e[19] = i, e[20] = a, e[21] = f) : f = e[21];
  let g;
  return e[22] !== d || e[23] !== h || e[24] !== p || e[25] !== f ? (g = jin(wjT, {
    children: [d, h, p, f]
  }), e[22] = d, e[23] = h, e[24] = p, e[25] = f, e[26] = g) : g = e[26], g;
}
function IjT(t) {
  const e = Xq_(49),
    {
      approval: n,
      details: i,
      resolving: r,
      queuedCount: s,
      onResolve: o,
      onOpenUrl: a,
      websiteUrl: l
    } = t,
    c = n.kind === "origin_contents_write",
    u = c ? i?.kind === "loaded" && i.approval !== void 0 ? i.approval : n : void 0;
  let d;
  e[0] !== i || e[1] !== c || e[2] !== r || e[3] !== u ? (d = i?.kind === "loaded" && !r && (!c || u !== void 0 && g3T(u, i.summary)), e[0] = i, e[1] = c, e[2] = r, e[3] = u, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== n ? (p = efs(n), e[5] = n, e[6] = p) : p = e[6];
  let f;
  e[7] !== p ? (f = qce(gi.HeaderTitle, {
    truncate: !0,
    children: p
  }), e[7] = p, e[8] = f) : f = e[8];
  let g;
  e[9] !== n.kind || e[10] !== n.target ? (g = n.kind === "mcp_tool" ? qce(gi.HeaderDescription, {
    truncate: !0,
    children: n.target
  }) : null, e[9] = n.kind, e[10] = n.target, e[11] = g) : g = e[11];
  let _;
  e[12] !== f || e[13] !== g ? (_ = qce(gi.Header, {
    children: jin(gi.HeaderContent, {
      children: [f, g]
    })
  }), e[12] = f, e[13] = g, e[14] = _) : _ = e[14];
  let b;
  e[15] !== n || e[16] !== i || e[17] !== c || e[18] !== a || e[19] !== l ? (b = c ? qce(EjT, {
    approval: n,
    details: i,
    onOpenUrl: a,
    websiteUrl: l
  }) : i === void 0 ? qce(Jt, {
    color: "tertiary",
    size: "xs",
    children: "Loading the full request\u2026"
  }) : i.kind === "loaded" ? qce("pre", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-mpsg8l glass-y5h43f glass-1evy7pa glass-19aaqeu glass-126k92a glass-j0a0fe glass-1hx0egp glass-ctk3hg glass-1odjw0f",
    children: TjT(i.summary) || i.summary
  }) : null, e[15] = n, e[16] = i, e[17] = c, e[18] = a, e[19] = l, e[20] = b) : b = e[20];
  let y;
  e[21] !== i ? (y = i?.kind === "error" ? jin(Jt, {
    color: "red",
    size: "sm",
    children: ["Couldn't load the full request: ", i.message]
  }) : null, e[21] = i, e[22] = y) : y = e[22];
  let S;
  e[23] !== s ? (S = s > 0 ? jin(Jt, {
    color: "tertiary",
    size: "xs",
    children: [s, " more approval", s === 1 ? "" : "s", " waiting"]
  }) : null, e[23] = s, e[24] = S) : S = e[24];
  let k;
  e[25] !== b || e[26] !== y || e[27] !== S ? (k = qce(gi.Body, {
    children: jin("div", {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa",
      children: [b, y, S]
    })
  }), e[25] = b, e[26] = y, e[27] = S, e[28] = k) : k = e[28];
  const w = !h;
  let T;
  e[29] !== n.approvalId || e[30] !== o ? (T = () => o(n.approvalId, "approved"), e[29] = n.approvalId, e[30] = o, e[31] = T) : T = e[31];
  const I = r ? "Sending\u2026" : "Allow";
  let A;
  e[32] !== w || e[33] !== T || e[34] !== I ? (A = qce(Fn, {
    disabled: w,
    onClick: T,
    variant: "primary",
    children: I
  }), e[32] = w, e[33] = T, e[34] = I, e[35] = A) : A = e[35];
  let P;
  e[36] !== n.approvalId || e[37] !== o ? (P = () => o(n.approvalId, "denied"), e[36] = n.approvalId, e[37] = o, e[38] = P) : P = e[38];
  let M;
  e[39] !== r || e[40] !== P ? (M = qce(Fn, {
    disabled: r,
    onClick: P,
    variant: "text",
    children: "Deny"
  }), e[39] = r, e[40] = P, e[41] = M) : M = e[41];
  let N;
  e[42] !== A || e[43] !== M ? (N = qce(gi.Footer, {
    primaryAction: A,
    secondaryAction: M
  }), e[42] = A, e[43] = M, e[44] = N) : N = e[44];
  let O;
  return e[45] !== N || e[46] !== _ || e[47] !== k ? (O = jin(gi.Root, {
    "data-component": "cloud-approval-tray",
    size: "content",
    children: [_, k, N]
  }), e[45] = N, e[46] = _, e[47] = k, e[48] = O) : O = e[48], O;
}
var xjT = L({
  "cloud-agent-approval-tray.react.js"() {
    "use strict";

    E(), Rt(), cVe(), KPc(), kjT();
  }
});
import { c as AjT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function RjT(t, e, n) {
  const i = dUf(e, n);
  switch (i.severity) {
    case "info":
      t.info(i.message);
      return;
    case "warning":
      t.warn(i.message);
      return;
    default:
      return i.severity;
  }
}
function PjT(t, e) {
  switch (e) {
    case "already_decided":
      t.info("This request was already decided on another device.");
      return;
    case "accepted":
    case "no_agent":
      return;
    default:
      return e;
  }
}
function MjT(t) {
  const e = AjT(8),
    {
      notificationService: n,
      openerService: i,
      resolve: r
    } = t;
  let s;
  e[0] !== i ? (s = u => {
    i.open(st.parse(u), {
      openExternal: !0
    });
  }, e[0] = i, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n || e[3] !== r ? (a = (u, d) => {
    r(u, d).then(h => {
      PjT(n, h);
    }, h => {
      RjT(n, h, d);
    });
  }, e[2] = n, e[3] = r, e[4] = a) : a = e[4];
  const l = a;
  let c;
  return e[5] !== o || e[6] !== l ? (c = {
    onOpenUrl: o,
    onResolve: l
  }, e[5] = o, e[6] = l, e[7] = c) : c = e[7], c;
}
var DjT = L({
  "use-cloud-agent-approval-tray-actions.react.js"() {
    "use strict";

    E(), Sn(), cVe();
  }
});
function NjT({
  lastActionAtMs: t,
  nowMs: e
}) {
  return !Number.isFinite(t) || t <= 0 ? !0 : e - t >= LDc;
}
function LjT({
  isActiveSurface: t,
  showCta: e,
  sourceAgentId: n,
  surfaceAgentId: i
}) {
  return t && e && n !== void 0 && n === i;
}
function OjT({
  agentCloudSource: t,
  agentSource: e,
  cloudAgentsEligible: n,
  environmentPresence: i,
  repoUrl: r,
  hasGeneralizedEnvironmentSetupWorkspace: s = !1,
  repoKind: o,
  startedAsNewProject: a = !1
}) {
  return !n || e !== "cloud" || a === !0 || t === Ll.ENVIRONMENT_SETUP_WEB || t === Ll.ENVIRONMENT_SETUP_GLASS || t === Ll.ENVIRONMENT_SETUP_ONBOARDING_AUTO || s || r.trim().length === 0 || PNn(r, o) ? !1 : i === "unconfigured";
}
function FjT(t, e) {
  if (t.length !== e.length) return !1;
  const n = new Set(e.map(tf));
  return t.every(i => n.has(tf(i)));
}
function BjT({
  initialRepos: t,
  onStartSetup: e,
  recordAction: n
}) {
  return {
    initialRepos: t,
    onStartSetup: e,
    onEnvironmentSaved: () => n()
  };
}
var LDc,
  ODc = L({
    "running-session-cloud-setup-cta-utils.js"() {
      "use strict";

      E(), zo(), Hu(), pBe(), LDc = 10080 * 60 * 1e3;
    }
  });
function FDc(t) {
  return t?.trim().toUpperCase() ?? "";
}
function Qq_(t) {
  const e = FDc(t.status?.state);
  if (t.icon === "git-merge" || t.status?.isMerged === !0 || e === "MERGED") return "merged";
  if (t.icon === "git-pull-request-closed" || t.status?.isClosed === !0 || e === "CLOSED") return "closed";
  if (t.icon === "git-pull-request-draft" || t.status?.isDraft === !0) return "draft";
  const n = Fms(t.status?.mergeableState);
  if (n === "dirty" || FDc(t.status?.mergeableState) === "CONFLICTING") return "conflict";
  if (t.status?.ciStatus === "failure") return "ci-failing";
  if (t.status?.ciStatus === "action_required") return "action-required";
  const r = Z7f(t.status?.mergeableState),
    s = t.status?.ciStatus === "success",
    o = FDc(t.status?.reviewDecision);
  return s && (o === "APPROVED" && n !== "draft" || o === "" && r) ? "ready-to-merge" : "needs-review";
}
function UjT(t) {
  return t === "merged" || t === "closed";
}
function oHs(t) {
  return UjT(Qq_(t));
}
function jjT(t) {
  const e = [],
    n = [];
  for (const i of t) (oHs(i) ? n : e).push(i);
  return {
    open: e,
    done: n
  };
}
function $jT(t) {
  switch (t) {
    case "draft":
      return D("glass.project.prs.group.draft", "Draft");
    case "conflict":
      return D("glass.project.prs.group.conflict", "Conflicts");
    case "ready-to-merge":
      return D("glass.project.prs.group.ready", "Ready");
    case "ci-failing":
      return D("glass.project.prs.group.ciFailing", "CI Failing");
    case "action-required":
      return D("glass.project.prs.group.actionRequired", "Action Required");
    case "needs-review":
      return D("glass.project.prs.group.needsReview", "Waiting for Reviewers");
    case "merged":
      return D("glass.project.prs.group.merged", "Merged");
    case "closed":
      return D("glass.project.prs.group.closed", "Closed");
    default:
      return t;
  }
}
var Zq_,
  aHs = L({
    "project-pr-groups.js"() {
      "use strict";

      E(), Lt(), Bms(), Zq_ = {
        draft: {
          tone: "default",
          icon: "git-pull-request-draft",
          iconColor: "tertiary"
        },
        conflict: {
          tone: "orange",
          icon: "git-compare",
          iconColor: "orange"
        },
        "ready-to-merge": {
          tone: "green",
          icon: "git-pull-request-done",
          iconColor: "green"
        },
        "ci-failing": {
          tone: "red",
          icon: "close",
          iconColor: "red"
        },
        "action-required": {
          tone: "yellow",
          icon: "exclamation-triangle",
          iconColor: "yellow"
        },
        "needs-review": {
          tone: "green",
          icon: "rect-magnifying-glass",
          iconColor: "yellow"
        },
        merged: {
          tone: "purple",
          icon: "git-merge",
          iconColor: "purple"
        },
        closed: {
          tone: "red",
          icon: "git-pull-request-closed",
          iconColor: "red"
        }
      };
    }
  });
import { c as HjT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Jq_, useRef as ez_ } from "./react-runtime/react/esm-index-production.js";
function WjT(t) {
  const e = G1.getQueryState(Bk.stack(t));
  return e !== void 0 && e.data !== void 0 && Date.now() - e.dataUpdatedAt < UDc;
}
function GjT(t, e) {
  const n = t.get(ap(e));
  return n !== void 0 && Date.now() - n < tz_;
}
function qjT(t, e) {
  if (t?.membership === void 0 || t.membership.origin === "probe") return !0;
  if (t.membership.kind !== "member") return !1;
  const n = e.get(t.key);
  return n === void 0 || n.membersKnownIncomplete === !0;
}
function zjT(t) {
  const e = HjT(37),
    {
      rows: n,
      enabled: i
    } = t,
    r = jh(_Me),
    {
      records: s,
      store: o
    } = u9_();
  let a, l;
  e[0] !== n || e[1] !== o ? (a = () => {
    o.seed(n);
  }, l = [n, o], e[0] = n, e[1] = o, e[2] = a, e[3] = l) : (a = e[2], l = e[3]), Jq_(a, l);
  let c, u, d;
  if (e[4] !== s || e[5] !== n) {
    const $ = NCT(s, n);
    u = _CT(n9_($));
    const H = new Map();
    for (const [z, K] of u) H.set(ap(z), K);
    const W = new Map($.map(VjT));
    c = new Set(), d = [];
    for (const z of n) {
      const K = z.prUrl.trim(),
        G = ap(K);
      if (G === "") continue;
      const Y = W.get(G);
      qjT(Y, H) && c.add(K), Y?.membership?.kind === "withdrawn" && d.push(G);
    }
    e[4] = s, e[5] = n, e[6] = c, e[7] = u, e[8] = d;
  } else c = e[6], u = e[7], d = e[8];
  let h;
  e[9] !== c ? (h = [...c], e[9] = c, e[10] = h) : h = e[10];
  let p;
  e[11] !== u || e[12] !== h || e[13] !== d ? (p = {
    prUrlsToProbe: h,
    stackByPrUrl: u,
    withdrawnKeys: d
  }, e[11] = u, e[12] = h, e[13] = d, e[14] = p) : p = e[14];
  const {
      stackByPrUrl: f,
      prUrlsToProbe: g,
      withdrawnKeys: _
    } = p,
    b = i && r !== void 0 && g.length > 0;
  let y;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (y = new Map(), e[15] = y) : y = e[15];
  const S = ez_(y);
  let k;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (k = new Set(), e[16] = k) : k = e[16];
  const w = ez_(k);
  let T, I;
  e[17] !== g || e[18] !== b || e[19] !== _ ? (T = () => {
    if (!b) return;
    const $ = w.current,
      H = _.some(W => !$.has(W));
    w.current = new Set(_), H && G1.invalidateQueries({
      exact: !0,
      queryKey: Bk.trayStacks(g)
    });
  }, I = [g, b, _], e[17] = g, e[18] = b, e[19] = _, e[20] = T, e[21] = I) : (T = e[20], I = e[21]), Jq_(T, I);
  let A;
  e[22] !== g ? (A = Bk.trayStacks(g), e[22] = g, e[23] = A) : A = e[23];
  let P;
  e[24] !== g || e[25] !== r ? (P = async $ => {
    const {
      signal: H
    } = $;
    if (r === void 0) return {
      stoppedAtCeiling: !1
    };
    const W = new Set();
    let z = 0,
      K = !1;
    for (const G of g) {
      const Y = ap(G);
      if (W.has(Y)) continue;
      const Q = WjT(G),
        X = z >= nz_,
        ee = !H.aborted && !X && !GjT(S.current, G);
      !Q && X && (K = !0);
      let ie;
      if (Q || ee) try {
        Q || z++, ie = await G1.fetchQuery({
          ...h9_({
            prUrl: G,
            repositoryService: r
          }),
          retry: !1,
          staleTime: UDc
        });
      } catch {
        S.current.set(Y, Date.now()), ie = G1.getQueryData(Bk.stack(G));
      } else ie = G1.getQueryData(Bk.stack(G));
      W.add(Y);
      for (const re of ie?.members ?? []) W.add(ap(re.pullRequest.prUrl));
    }
    return {
      stoppedAtCeiling: K
    };
  }, e[24] = g, e[25] = r, e[26] = P) : P = e[26];
  let M;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (M = rS(2, xP), e[27] = M) : M = e[27];
  let N;
  e[28] !== b ? (N = $ => b && ($.state.data?.stoppedAtCeiling === !0 ? iz_ : BDc), e[28] = b, e[29] = N) : N = e[29];
  let O;
  e[30] !== b || e[31] !== P || e[32] !== N || e[33] !== A ? (O = {
    queryKey: A,
    queryFn: P,
    enabled: b,
    retry: M,
    staleTime: BDc,
    refetchInterval: N,
    refetchIntervalInBackground: !1
  }, e[30] = b, e[31] = P, e[32] = N, e[33] = A, e[34] = O) : O = e[34], em(O, G1);
  const U = i ? f : rz_;
  let j;
  return e[35] !== U ? (j = {
    stackByPrUrl: U
  }, e[35] = U, e[36] = j) : j = e[36], j;
}
function VjT(t) {
  return [t.key, t];
}
var BDc,
  UDc,
  tz_,
  nz_,
  iz_,
  rz_,
  KjT = L({
    "use-project-pr-stacks.react.js"() {
      "use strict";

      E(), xh(), nS(), Q4e(), pf(), Ame(), FDe(), c9_(), i9_(), d9_(), m9_(), Yn(), BDc = 12e4, UDc = 15 * 6e4, tz_ = 12e4, nz_ = 12, iz_ = 3e3, rz_ = new Map();
    }
  });
function YjT(t) {
  return t.kind === "pullRequestTab" ? "prs" : K3s(t.requested);
}
var XjT = L({
  "project-app-opened.js"() {
    "use strict";

    E(), p5n();
  }
});
import { c as QjT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function jDc(t) {
  const e = QjT(2),
    n = $y(t, Zr);
  let i;
  return e[0] !== n ? (i = r => {
    const {
      source: s,
      target: o
    } = r;
    n?.trackEvent("glass.projects.app_opened", {
      source: s,
      section: YjT(o)
    });
  }, e[0] = n, e[1] = i) : i = e[1], i;
}
var $Dc = L({
  "use-track-project-app-opened.react.js"() {
    "use strict";

    E(), Ss(), XjT(), Yn();
  }
});
function ZjT(t, e) {
  const n = new Map(t.members.map(i => [i.layout.id, i]));
  return A4_({
    rows: t.rows,
    expandedIds: e,
    foldClosed: !0
  }).flatMap(i => {
    if (i.kind !== "pr") return [i];
    const r = {
        forkDepth: i.forkDepth,
        isForkJoin: i.isForkJoin,
        isLeaf: i.isLeaf,
        throughLanes: i.throughLanes
      },
      s = t.gaps.get(i.id);
    if (s !== void 0) return [{
      ...s,
      ...r,
      key: i.id,
      kind: "gap"
    }];
    const o = n.get(i.id);
    return o === void 0 ? [] : [{
      kind: "pr",
      member: o,
      rail: r
    }];
  });
}
function JjT({
  count: t
}) {
  return t === void 0 ? "Other PRs not in this project" : t === 1 ? "1 PR not in this project" : `${t} PRs not in this project`;
}
function e$T(t) {
  return Z2i(lVe(t.pullRequest));
}
function t$T(t) {
  const {
      items: e,
      stackByPrUrl: n
    } = t,
    i = new Map();
  for (const a of e) {
    const l = ap(a.prUrl);
    l && !i.has(l) && i.set(l, a);
  }
  const r = new Map();
  for (const [a, l] of n) {
    const c = ap(a);
    c && r.set(c, l);
  }
  const s = new Map(),
    o = new Set();
  for (const a of e) {
    const l = ap(a.prUrl);
    if (o.has(l)) continue;
    const c = r.get(l),
      u = c === void 0 ? void 0 : n$T({
        alreadyGrouped: o,
        item: a,
        itemByKey: i,
        stack: c
      });
    if (u === void 0) {
      o.add(l), s.set(`pr:${a.prUrl}`, {
        kind: "pr",
        item: a
      });
      continue;
    }
    for (const d of u.members) o.add(ap(d.item.prUrl));
    s.set(`stack:${u.stackKey}`, {
      group: u,
      kind: "stack"
    });
  }
  return [...s.values()];
}
function n$T(t) {
  const {
    alreadyGrouped: e,
    itemByKey: n,
    stack: i
  } = t;
  if (i.members.length < 2) return;
  const r = T => {
      const I = ap(T.pullRequest.prUrl);
      return e.has(I) ? void 0 : n.get(I);
    },
    s = i.membersKnownIncomplete !== !0 && i.members.every(T => {
      const I = r(T);
      return I === void 0 ? e$T(T) : oHs(I);
    }),
    o = (i.gaps ?? []).flatMap(T => T.parentPrUrl === void 0 ? [] : [{
      childPrUrl: T.childPrUrl,
      parentPrUrl: T.parentPrUrl
    }]),
    a = f9_({
      members: i.members,
      edges: [...i.edges, ...o],
      stateOf: T => lVe(T.pullRequest) ?? "unknown"
    }),
    l = new Map(a.map(T => [T.node.id, T.member])),
    c = new Set(a.flatMap(T => r(T.member) === void 0 ? [] : [T.node.id])),
    {
      nodes: u,
      gapCountById: d
    } = i$T({
      nodes: a.map(T => T.node),
      ownedIds: c,
      stack: i
    }),
    h = a.find(T => {
      const I = r(T.member);
      return I !== void 0 && I.active === !0;
    })?.node.id ?? null,
    p = E4_({
      nodes: u,
      visibleIds: new Set(u.map(T => T.id)),
      currentNodeId: h
    }),
    f = p.filter(T => !d.has(T.id)),
    _ = h === null && f.every(T => T.state !== "OPEN") ? f[0]?.id : void 0,
    b = p.map(T => T.id === _ ? {
      ...T,
      isCurrent: !0
    } : T),
    y = new Map(u.map(T => [T.id, T])),
    S = new Map(),
    k = [];
  for (const T of b) {
    if (d.has(T.id)) {
      const P = (y.get(T.id)?.childIds.length ?? 0) === 0,
        M = T.displayParentId === uin;
      S.set(T.id, {
        count: d.get(T.id),
        placement: P ? "above" : M ? "below" : "between"
      });
      continue;
    }
    const I = l.get(T.id),
      A = I === void 0 ? void 0 : r(I);
    A !== void 0 && k.push({
      item: A,
      layout: T,
      rail: {
        forkDepth: T.forkDepth,
        isForkJoin: T.isForkJoin,
        isLeaf: T.isLeaf,
        throughLanes: T.throughLanes
      }
    });
  }
  const w = k.at(-1);
  if (!(k.length < 2 || w === void 0)) return {
    gaps: S,
    isDone: s,
    members: k,
    orderKey: w.item,
    rows: b,
    source: i.source,
    stackKey: ap(w.item.prUrl)
  };
}