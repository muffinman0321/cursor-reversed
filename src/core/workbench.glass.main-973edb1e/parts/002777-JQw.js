function JQw(t) {
  const e = fUv(43),
    {
      openLink: n,
      pullRequests: i
    } = t;
  let r, s;
  e[0] !== i ? (r = i.map(tZw), s = i.map((A, P) => r[P]?.canonicalUrl ?? A.href), e[0] = i, e[1] = r, e[2] = s) : (r = e[1], s = e[2]);
  const o = s,
    a = x7l(o);
  let l, c, u, d, h, p, f, g;
  if (e[3] !== r[0] || e[4] !== i.length || e[5] !== a || e[6] !== o) {
    let A;
    e[15] !== a ? (A = O => a.get(O.trim()), e[15] = a, e[16] = A) : A = e[16];
    const P = KQw(o.map(A)),
      M = r[0];
    let N;
    e[17] !== i.length ? (N = D("glass.project.task.pullRequestStack", "{0} PRs", i.length), e[17] = i.length, e[18] = N) : N = e[18], h = N, d = P.length > 0 ? zDe("span", {
      className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-137clkk",
      children: P.map(eZw)
    }) : M === void 0 ? void 0 : zDe(K9l, {
      prLink: M
    }), u = hUv, c = mn, l = mn.Trigger, p = "glass-78zum5 glass-t970qd glass-njsko4 glass-c342km glass-1i4c3av glass-jbqb8w glass-jb2p0i glass-1qlqyl8 glass-15bjb6t glass-1ypdohk glass-aatb59 glass-1k57tk5 glass-4xl6zf glass-718nlf", f = "project-task-pull-request-stack-pill", g = P.join(" "), e[3] = r[0], e[4] = i.length, e[5] = a, e[6] = o, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g;
  } else l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14];
  let _;
  e[19] !== d || e[20] !== h ? (_ = zDe(b5n, {
    icon: d,
    kind: "pull-request",
    children: h
  }), e[19] = d, e[20] = h, e[21] = _) : _ = e[21];
  let b;
  e[22] !== p || e[23] !== f || e[24] !== g || e[25] !== _ ? (b = zDe("button", {
    className: p,
    "data-component": f,
    "data-pull-request-states": g,
    type: "button",
    children: _
  }), e[22] = p, e[23] = f, e[24] = g, e[25] = _, e[26] = b) : b = e[26];
  let y;
  e[27] !== l || e[28] !== b ? (y = zDe(l, {
    children: b
  }), e[27] = l, e[28] = b, e[29] = y) : y = e[29];
  let S;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (S = D("glass.project.task.pullRequests", "Pull requests"), e[30] = S) : S = e[30];
  let k;
  e[31] !== n ? (k = (A, P) => n(A.href, ZQw(P)), e[31] = n, e[32] = k) : k = e[32];
  let w;
  e[33] !== i || e[34] !== k ? (w = zDe(mn.Content, {
    "aria-label": S,
    placement: "bottom-end",
    children: zDe(pUv, {
      onSelect: k,
      pullRequests: i
    })
  }), e[33] = i, e[34] = k, e[35] = w) : w = e[35];
  let T;
  e[36] !== c || e[37] !== w || e[38] !== y ? (T = VQw(c, {
    children: [y, w]
  }), e[36] = c, e[37] = w, e[38] = y, e[39] = T) : T = e[39];
  let I;
  return e[40] !== u || e[41] !== T ? (I = zDe(u, {
    children: T
  }), e[40] = u, e[41] = T, e[42] = I) : I = e[42], I;
}
function eZw(t) {
  const e = IAt(t);
  return e === null ? null : zDe(nOi, {
    iconConfig: e,
    iconStyle: zW,
    slotStyle: wfi
  }, t);
}
function tZw(t) {
  return lI(t.href);
}
function nZw(t) {
  const e = fUv(21),
    {
      chipStyle: n,
      links: i,
      pullRequests: r,
      title: s
    } = t,
    o = xQw(),
    a = qQw(null);
  let l;
  e[0] !== r || e[1] !== s ? (l = [s, ...r.map(iZw)], e[0] = r, e[1] = s, e[2] = l) : l = e[2];
  const c = l.join(`
`),
    [u, d] = zQw();
  let h;
  e[3] !== c || e[4] !== u ? (h = u?.key === c && YQw(u), e[3] = c, e[4] = u, e[5] = h) : h = e[5];
  const p = h,
    f = p ? "pill" : "chips";
  let g, _;
  e[6] !== c || e[7] !== f || e[8] !== o ? (g = () => {
    const k = o?.current,
      w = a.current;
    if (k == null || w === null) return;
    const T = () => {
      const A = w.scrollWidth;
      A > 0 && d(P => XQw(P, {
        key: c,
        shown: f,
        titleSlack: QQw(k),
        width: A
      }));
    };
    T();
    const I = new ResizeObserver(T);
    return I.observe(k), I.observe(w), () => I.disconnect();
  }, _ = [c, f, o], e[6] = c, e[7] = f, e[8] = o, e[9] = g, e[10] = _) : (g = e[9], _ = e[10]), GQw(g, _);
  let b;
  e[11] !== n ? (b = Ma(n, gUv.group), e[11] = n, e[12] = b) : b = e[12];
  let y;
  e[13] !== p || e[14] !== i || e[15] !== r ? (y = p ? zDe(JQw, {
    openLink: i.openLink,
    pullRequests: r
  }) : r.map(k => zDe("span", {
    className: "glass-78zum5 glass-uxw1ft",
    children: i.renderChips("pull-request", `[#${k.number}](${k.href})`)
  }, k.href)), e[13] = p, e[14] = i, e[15] = r, e[16] = y) : y = e[16];
  let S;
  return e[17] !== f || e[18] !== b || e[19] !== y ? (S = zDe("span", {
    ...b,
    "data-component": "project-task-pull-request-stack",
    "data-pull-request-stack": f,
    ref: a,
    children: y
  }), e[17] = f, e[18] = b, e[19] = y, e[20] = S) : S = e[20], S;
}
function iZw(t) {
  return t.href;
}
var gUv,
  vUv,
  rZw = L({
    "project-task-pull-request-stack.react.js"() {
      "use strict";

      E(), Rt(), zo(), nf(), qn(), Lt(), ENn(), Cut(), KV(), wKe(), ECs(), mlc(), TBi(), mUv(), gUv = {
        group: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-11twubx",
          $$css: !0
        }
      }, vUv = ["open", "merged", "closed", "draft"];
    }
  });
import { c as sZw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as _Uv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oZw(t) {
  const e = sZw(7),
    {
      tag: n
    } = t;
  let i;
  e[0] !== n.color ? (i = Ma(bUv.dot, yUv[n.color]), e[0] = n.color, e[1] = i) : i = e[1];
  let r;
  e[2] !== i ? (r = _Uv("span", {
    ...i,
    "aria-hidden": !0
  }), e[2] = i, e[3] = r) : r = e[3];
  let s;
  return e[4] !== r || e[5] !== n.label ? (s = _Uv(b5n, {
    icon: r,
    kind: "tag",
    link: !1,
    children: n.label
  }), e[4] = r, e[5] = n.label, e[6] = s) : s = e[6], s;
}
var bUv,
  yUv,
  aZw = L({
    "project-task-tag-chip.react.js"() {
      "use strict";

      E(), nf(), TBi(), bUv = {
        dot: {
          k1xSpc: "glass-1rg5ohu",
          kzqmXN: "glass-d5ft5l",
          kZKoxP: "glass-1q8rfgd",
          kmuXW: "glass-2lah0s",
          kaIpWk: "glass-1i4c3av",
          $$css: !0
        }
      }, yUv = {
        gray: {
          kWkggS: "glass-jwq3wt",
          $$css: !0
        },
        red: {
          kWkggS: "glass-1szgyur",
          $$css: !0
        },
        orange: {
          kWkggS: "glass-4nxgu2",
          $$css: !0
        },
        yellow: {
          kWkggS: "glass-1lrqy4w",
          $$css: !0
        },
        green: {
          kWkggS: "glass-15xcjd2",
          $$css: !0
        },
        cyan: {
          kWkggS: "glass-1hnk832",
          $$css: !0
        },
        blue: {
          kWkggS: "glass-1b558e3",
          $$css: !0
        },
        purple: {
          kWkggS: "glass-115tbk9",
          $$css: !0
        },
        magenta: {
          kWkggS: "glass-4v5wj8",
          $$css: !0
        }
      };
    }
  });
import { c as lZw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as N2t, Fragment as cZw, jsxs as uZw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SUv(t) {
  return t.map(e => `[${(e.label || e.href).replace(/[[\]\\]/g, n => `\\${n}`)}](${e.href})`).join(" ");
}
function dZw(t) {
  const e = lZw(34),
    {
      chipStyle: n,
      pullRequestStack: i,
      renderChips: r,
      task: s
    } = t;
  let o, a;
  if (e[0] !== n || e[1] !== r || e[2] !== s.documents || e[3] !== s.links || e[4] !== s.tag) {
    const h = [...s.documents.map(pZw), ...s.links];
    e[7] !== n || e[8] !== s.tag ? (o = s.tag === void 0 ? null : N2t("span", {
      ...Ma(w5n.chipHost, n),
      "data-component": "project-document-task-tag",
      "data-tag-color": s.tag.color,
      "data-tag-id": s.tag.id,
      children: N2t(oZw, {
        tag: s.tag
      })
    }), e[7] = n, e[8] = s.tag, e[9] = o) : o = e[9], a = h.map((p, f) => N2t("span", {
      ...Ma(w5n.chipHost, n),
      children: r("link", SUv([p]))
    }, `${f}:${p.href}`)), e[0] = n, e[1] = r, e[2] = s.documents, e[3] = s.links, e[4] = s.tag, e[5] = o, e[6] = a;
  } else o = e[5], a = e[6];
  let l;
  e[10] !== n || e[11] !== i || e[12] !== r || e[13] !== s.pullRequests || e[14] !== s.title ? (l = i !== void 0 && s.pullRequests.length > 1 ? N2t(nZw, {
    chipStyle: n,
    links: {
      openLink: i.openLink,
      renderChips: r
    },
    pullRequests: s.pullRequests,
    title: s.title
  }) : s.pullRequests.map(h => N2t("span", {
    ...Ma(w5n.chipHost, n),
    children: r("pull-request", `[#${h.number}](${h.href})`)
  }, h.href)), e[10] = n, e[11] = i, e[12] = r, e[13] = s.pullRequests, e[14] = s.title, e[15] = l) : l = e[15];
  let c;
  if (e[16] !== n || e[17] !== r || e[18] !== s.agents) {
    let h;
    e[20] !== n || e[21] !== r ? (h = p => p.href === void 0 ? null : N2t("span", {
      ...Ma(w5n.chipHost, n),
      children: r("agent", SUv([{
        label: p.name,
        href: p.href
      }]))
    }, p.href), e[20] = n, e[21] = r, e[22] = h) : h = e[22], c = s.agents.map(h), e[16] = n, e[17] = r, e[18] = s.agents, e[19] = c;
  } else c = e[19];
  let u;
  if (e[23] !== n || e[24] !== s.agents) {
    let h;
    e[26] !== n ? (h = p => N2t("span", {
      ...Ma(w5n.chipHost, n),
      "data-component": "project-document-task-agent",
      children: N2t(b5n, {
        icon: Z7v(void 0),
        kind: "agent",
        link: !1,
        children: p.name
      })
    }, p.name), e[26] = n, e[27] = h) : h = e[27], u = s.agents.filter(hZw).map(h), e[23] = n, e[24] = s.agents, e[25] = u;
  } else u = e[25];
  let d;
  return e[28] !== o || e[29] !== a || e[30] !== l || e[31] !== c || e[32] !== u ? (d = uZw(cZw, {
    children: [o, a, l, c, u]
  }), e[28] = o, e[29] = a, e[30] = l, e[31] = c, e[32] = u, e[33] = d) : d = e[33], d;
}
function hZw(t) {
  return t.href === void 0;
}
function pZw(t) {
  return {
    label: t.label || t.name,
    href: t.href
  };
}
var w5n,
  mZw = L({
    "project-task-chips.react.js"() {
      "use strict";

      E(), nf(), TBi(), EBi(), rZw(), aZw(), w5n = {
        chipHost: {
          k7Eaqz: "glass-euugli",
          $$css: !0
        }
      };
    }
  });
function kUv({
  teamProjectsEnabled: t,
  isProjectRoot: e,
  isOwnedByDifferentTeamMember: n,
  isViewingSubagent: i
}) {
  return t && e && n === !0 && !i;
}
function fZw({
  readOnlyForViewer: t,
  joinCardState: e
}) {
  return t && e === "composer";
}
function gZw(t) {
  const e = t?.trim() ?? "";
  return e === "" ? "This is a teammate's session. Open your own chat to work in this Project." : `This is ${e}'s session. Open your own chat to work in this Project.`;
}
function wUv(t) {
  if (t !== void 0) return t.joinable ? !1 : t.notJoinableReason === wqe.ARCHIVED ? !0 : t.notJoinableReason !== void 0 && TUv.has(t.notJoinableReason) ? !1 : void 0;
}
function vZw({
  joinable: t,
  notJoinableReason: e,
  waitingForSessionList: n,
  ...i
}) {
  return kUv(i) ? t === !0 || e === wqe.ARCHIVED ? "join" : t === void 0 && n ? "pending" : "composer" : "composer";
}
function _Zw(t) {
  return t.projectBcId !== "" && t.sessions.some(e => !e.isRoot) ? t.projectBcId : void 0;
}
function CUv(t) {
  return t.sessions.find(e => e.isCaller)?.sessionBcId || void 0;
}
async function bZw(t, {
  projectBcId: e,
  message: n
}) {
  const {
    sessionBcId: i,
    created: r
  } = await t.joinProject({
    bcId: e,
    firstMessage: n
  });
  t.onJoined(i);
  let s = !0;
  if (!r) try {
    await t.sendFollowup({
      sessionBcId: i,
      message: n
    });
  } catch (a) {
    t.onLaterStepFailed("followup", a), s = !1;
  }
  let o;
  try {
    o = await t.openSession(i);
  } catch (a) {
    t.onLaterStepFailed("open", a), o = !1;
  }
  return {
    sessionBcId: i,
    messageSent: s,
    opened: o
  };
}
var TUv,
  glc,
  EUv,
  ANs = L({
    "project-join.js"() {
      "use strict";

      E(), Hu(), TUv = new Set([wqe.SELF_HOSTED, wqe.PRIVACY_MODE, wqe.UNSUPPORTED_REPOSITORY, wqe.FULL]), glc = "Couldn't open your chat in this Project.", EUv = "You're in this Project, but your message wasn't sent. Send it again from your chat.";
    }
  });
import { c as yZw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as SZw, useState as kZw } from "./react-runtime/react/esm-index-production.js";
function IUv(t) {
  return ["glass-project-sessions", t];
}
function RNs(t) {
  const e = IUv(t);
  T5n.cancelQueries({
    queryKey: e,
    exact: !0
  }).then(() => T5n.refetchQueries({
    queryKey: e,
    exact: !0
  }));
}
function vlc() {
  return _lc += 1, _lc;
}
function C5n(t, e, n) {
  const i = yZw(29);
  let r;
  i[0] !== n ? (r = n === void 0 ? {} : n, i[0] = n, i[1] = r) : r = i[1];
  const {
      refreshWhileNotJoinable: s,
      staleTimeMs: o
    } = r,
    a = s === void 0 ? !1 : s;
  let l;
  i[2] !== e ? (l = IUv(e), i[2] = e, i[3] = l) : l = i[3];
  const c = l;
  let u;
  i[4] !== t || i[5] !== e || i[6] !== c ? (u = async T => {
    const {
      signal: I
    } = T;
    if (t === void 0) throw new Error("The session list service is not available.");
    const A = vlc(),
      P = await t.listProjectSessions(e, {
        signal: I
      });
    P.notJoinableReason !== wqe.CHECK_FAILED && blc.set(P, A);
    const M = T5n.getQueryData(c);
    return P.notJoinableReason === wqe.CHECK_FAILED && M !== void 0 ? M : P;
  }, i[4] = t, i[5] = e, i[6] = c, i[7] = u) : u = i[7];
  const d = t !== void 0;
  let h;
  i[8] !== o ? (h = o === void 0 ? {} : {
    staleTime: o
  }, i[8] = o, i[9] = h) : h = i[9];
  let p;
  i[10] === Symbol.for("react.memo_cache_sentinel") ? (p = rS(1), i[10] = p) : p = i[10];
  let f;
  i[11] !== a ? (f = T => a && T.state.data?.joinable === !1 ? AUv : !1, i[11] = a, i[12] = f) : f = i[12];
  let g;
  i[13] !== c || i[14] !== u || i[15] !== d || i[16] !== h || i[17] !== f ? (g = {
    queryKey: c,
    queryFn: u,
    enabled: d,
    ...h,
    retry: p,
    refetchOnWindowFocus: !1,
    refetchInterval: f,
    refetchIntervalInBackground: !1
  }, i[13] = c, i[14] = u, i[15] = d, i[16] = h, i[17] = f, i[18] = g) : g = i[18];
  const _ = em(g, T5n);
  let b;
  i[19] !== _.data ? (b = _.data === void 0 ? void 0 : blc.get(_.data), i[19] = _.data, i[20] = b) : b = i[20];
  const y = _.error ?? _.failureReason ?? void 0,
    S = _.isSuccess || _.isError || _.failureCount > 0;
  let k;
  i[21] !== e ? (k = () => RNs(e), i[21] = e, i[22] = k) : k = i[22];
  let w;
  return i[23] !== _.data || i[24] !== b || i[25] !== y || i[26] !== S || i[27] !== k ? (w = {
    data: _.data,
    askedStamp: b,
    error: y,
    settled: S,
    refetch: k
  }, i[23] = _.data, i[24] = b, i[25] = y, i[26] = S, i[27] = k, i[28] = w) : w = i[28], w;
}
function xUv(t) {
  const {
      backgroundComposerService: e,
      projectBcId: n,
      teamProjectsEnabled: i,
      isProjectRoot: r,
      isOwnedByDifferentTeamMember: s,
      isViewingSubagent: o
    } = t,
    a = {
      teamProjectsEnabled: i,
      isProjectRoot: r,
      isOwnedByDifferentTeamMember: s,
      isViewingSubagent: o
    },
    l = kUv(a),
    c = C5n(l ? e : void 0, n),
    [u, d] = kZw(),
    h = l && !c.settled && u !== n,
    p = Q8();
  return SZw(() => {
    if (h) return p.schedule(() => d(n), RUv), () => p.cancel();
  }, [n, p, h]), vZw({
    ...a,
    joinable: c.data?.joinable,
    notJoinableReason: c.data?.notJoinableReason,
    waitingForSessionList: h
  });
}
var T5n,
  AUv,
  _lc,
  blc,
  RUv,
  E5n = L({
    "use-project-sessions-query.react.js"() {
      "use strict";

      E(), Rt(), xh(), Hu(), pf(), ANs(), T5n = new ece({
        defaultOptions: {
          queries: {
            gcTime: 0,
            staleTime: Number.POSITIVE_INFINITY
          }
        }
      }), AUv = 3e4, _lc = 0, blc = new WeakMap(), RUv = 1500;
    }
  });
import { c as wZw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as L2t, jsxs as CZw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PUv(t) {
  const e = t.split(/\s+/).filter(Boolean);
  return (e.length >= 2 ? `${e[0]?.[0] ?? ""}${e[1]?.[0] ?? ""}` : t.slice(0, 1)).toUpperCase();
}
function TZw(t) {
  const e = D("glass.projectMembers.unknownName", "Teammate"),
    n = new Map(),
    i = [],
    r = [];
  for (const s of t) {
    const o = s.displayName.trim() || e,
      a = s.isCaller ? D("glass.projectMembers.you", "{0} (you)", o) : o,
      l = (n.get(a) ?? 0) + 1;
    n.set(a, l), r.push(a), i.push({
      alt: l === 1 ? a : `${a} (${l})`,
      fallback: PUv(o),
      src: s.profilePictureUrl || void 0
    });
  }
  return {
    avatars: i,
    names: r
  };
}
function EZw(t) {
  const e = wZw(24),
    {
      agentHeader: n,
      agentWorkspace: i
    } = t,
    r = _l("cloud_team_projects"),
    s = Gm(n?.sharedProjectRootId),
    o = $y(i, XS),
    a = r && s !== void 0;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    staleTimeMs: ylc
  }, e[0] = l) : l = e[0];
  const c = C5n(a ? o : void 0, s ?? "", l);
  if (!a || c.data === void 0) return null;
  let u, d, h, p, f, g, _, b, y;
  if (e[1] !== c.data.sessions) {
    y = Symbol.for("react.early_return_sentinel");
    e: {
      const w = TZw(c.data.sessions);
      if (w.avatars.length < 2) {
        y = null;
        break e;
      }
      const T = w.names.join(", ");
      d = mn, b = L2t(mn.Trigger, {
        openOnHover: !0,
        children: L2t("span", {
          "aria-label": D("glass.projectMembers.label", "People in this Project: {0}", T),
          "data-component": "project-members-stack",
          className: "glass-3nfvp2 glass-6s0dn4",
          children: L2t(oKr, {
            avatars: w.avatars,
            max: DUv,
            size: "md",
            spacing: "loose"
          })
        })
      }), u = mn.Content, e[11] === Symbol.for("react.memo_cache_sentinel") ? (h = D("glass.projectMembers.menuLabel", "People in this Project"), e[11] = h) : h = e[11], p = "100vw", f = "bottom-end", e[12] === Symbol.for("react.memo_cache_sentinel") ? (g = NUv.menuSurface(rKr[PNs]), e[12] = g) : g = e[12], _ = w.avatars.map((I, A) => L2t(mn.Item, {
        leading: L2t("span", {
          className: "glass-3nfvp2 glass-15ghjc8 glass-19991ni glass-1g2r6go glass-z4gly6",
          children: L2t(rG, {
            alt: "",
            fallback: I.fallback,
            size: PNs,
            src: I.src
          })
        }),
        children: L2t("span", {
          className: "glass-15ghjc8 glass-19991ni glass-1g2r6go glass-z4gly6",
          children: w.names[A]
        })
      }, I.alt));
    }
    e[1] = c.data.sessions, e[2] = u, e[3] = d, e[4] = h, e[5] = p, e[6] = f, e[7] = g, e[8] = _, e[9] = b, e[10] = y;
  } else u = e[2], d = e[3], h = e[4], p = e[5], f = e[6], g = e[7], _ = e[8], b = e[9], y = e[10];
  if (y !== Symbol.for("react.early_return_sentinel")) return y;
  let S;
  e[13] !== u || e[14] !== h || e[15] !== p || e[16] !== f || e[17] !== g || e[18] !== _ ? (S = L2t(u, {
    "aria-label": h,
    maxWidth: p,
    placement: f,
    surfaceStyle: g,
    children: _
  }), e[13] = u, e[14] = h, e[15] = p, e[16] = f, e[17] = g, e[18] = _, e[19] = S) : S = e[19];
  let k;
  return e[20] !== d || e[21] !== b || e[22] !== S ? (k = CZw(d, {
    children: [b, S]
  }), e[20] = d, e[21] = b, e[22] = S, e[23] = k) : k = e[23], k;
}
var MUv,
  ylc,
  DUv,
  PNs,
  NUv,
  Slc = L({
    "project-members-stack.react.js"() {
      "use strict";

      E(), Rt(), Lt(), mI(), pu(), kd(), Yn(), E5n(), MUv = {
        "--ui-menu-item-left-width": "glass-xg7zrc",
        "--ui-menu-item-left-height": "glass-78pb13",
        "--ui-menu-row-highlight-background": "glass-1feck67",
        $$css: !0
      }, ylc = 6e4, DUv = 3, PNs = "sm", NUv = {
        menuSurface: t => [MUv, {
          "--x---ui-menu-item-left-width": `${t}px` != null ? `${t}px` : void 0,
          "--x---ui-menu-item-left-height": `${t}px` != null ? `${t}px` : void 0
        }]
      };
    }
  });
function IZw(t) {
  switch (t.unmatched) {
    case void 0:
      return t.name;
    case "absent":
      return D("glass.project.taskOwner.absentName", "{0} (not in this Project)", t.name);
    case "ambiguous":
      return D("glass.project.taskOwner.ambiguousName", "{0} (name matches several people)", t.name);
    default:
      return t.unmatched;
  }
}
function LUv(t) {
  return t.agents.flatMap(({
    href: e
  }) => {
    const n = e === void 0 ? void 0 : uX(e);
    return n?.kind === "cloud" ? [n.id] : [];
  });
}
function OUv(t, e) {
  return {
    name: t.displayName.trim() || e,
    avatarUrl: t.profilePictureUrl || void 0,
    unmatched: void 0
  };
}
function xZw(t, e) {
  if (t.session !== void 0) return e.get(t.session) ?? "absent";
  const n = FIn(t.name),
    [i, ...r] = [...e.values()].filter(s => FIn(s.displayName) === n);
  return i === void 0 ? "absent" : r.length > 0 ? "ambiguous" : i;
}
function AZw(t, e, n, i) {
  const r = LUv(t).flatMap(o => {
      const a = e.get(o),
        l = a?.managerId === void 0 ? void 0 : n.get(a.managerId);
      return a === void 0 || l === void 0 ? [] : [{
        agent: a,
        session: l
      }];
    }),
    s = r.findLast(({
      agent: o
    }) => o.running) ?? r.at(-1);
  return s === void 0 ? void 0 : OUv(s.session, i);
}
function RZw({
  agents: t,
  sessions: e,
  task: n,
  unnamed: i
}) {
  if (n.owner === void 0) return AZw(n, t, e, i);
  const r = xZw(n.owner, e);
  return typeof r == "string" ? {
    name: n.owner.name,
    avatarUrl: void 0,
    unmatched: r
  } : OUv(r, i);
}
var FUv = L({
  "project-task-owners.js"() {
    "use strict";

    E(), zo(), Lt(), R2();
  }
});
import { c as PZw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Oen } from "./react-runtime/react/esm-jsx-runtime-production.js";
function MZw(t) {
  const e = PZw(19),
    {
      complete: n,
      owner: i
    } = t;
  if (i === void 0) {
    if (n) return null;
    let h;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = D("glass.project.taskOwner.none", "No owner yet"), e[0] = h) : h = e[0];
    const p = h;
    let f;
    return e[1] === Symbol.for("react.memo_cache_sentinel") ? (f = Oen(Cs, {
      content: Oen(to, {
        title: p
      }),
      children: Oen("span", {
        className: "glass-3nfvp2 glass-1pwdyn5 glass-1vatr1o glass-9f619 glass-mkeg23 glass-bsl7fq glass-13747pv glass-1i4c3av",
        "aria-label": p,
        "data-component": "project-task-owner-placeholder",
        role: "img"
      })
    }), e[1] = f) : f = e[1], f;
  }
  let r;
  e[2] !== i ? (r = IZw(i), e[2] = i, e[3] = r) : r = e[3];
  const s = r;
  let o;
  e[4] !== s ? (o = Oen(to, {
    title: s
  }), e[4] = s, e[5] = o) : o = e[5];
  let a;
  e[6] !== s ? (a = D("glass.project.taskOwner.label", "Owner: {0}", s), e[6] = s, e[7] = a) : a = e[7];
  let l;
  e[8] !== i.name ? (l = PUv(i.name), e[8] = i.name, e[9] = l) : l = e[9];
  let c;
  e[10] !== i.avatarUrl || e[11] !== l ? (c = Oen(rG, {
    alt: "",
    fallback: l,
    size: PNs,
    src: i.avatarUrl
  }), e[10] = i.avatarUrl, e[11] = l, e[12] = c) : c = e[12];
  let u;
  e[13] !== a || e[14] !== c ? (u = Oen("span", {
    className: "glass-3nfvp2",
    "aria-label": a,
    "data-component": "project-task-owner",
    role: "img",
    children: c
  }), e[13] = a, e[14] = c, e[15] = u) : u = e[15];
  let d;
  return e[16] !== o || e[17] !== u ? (d = Oen(Cs, {
    content: o,
    children: u
  }), e[16] = o, e[17] = u, e[18] = d) : d = e[18], d;
}
var DZw = L({
  "project-task-owner-avatar.react.js"() {
    "use strict";

    E(), Rt(), Lt(), Slc(), FUv();
  }
});
import { c as klc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as NZw } from "./react-runtime/react/esm-index-production.js";
function LZw(t) {
  return lI(t.href)?.canonicalUrl ?? t.href;
}
function BUv(t) {
  const e = t.trim().replace(/(\/pull\/\d+)(?:[/?#].*)?$/, "$1");
  return lI(e)?.canonicalUrl ?? t;
}
function OZw(t) {
  return t.agents.flatMap(e => {
    const n = e.href === void 0 ? void 0 : uX(e.href);
    return n === void 0 ? [] : [n.id];
  });
}
function UUv(t) {
  return {
    prUrls: t.pullRequests.map(LZw),
    agentIds: OZw(t)
  };
}
function FZw(t) {
  const e = new Map();
  for (const n of t) n.status.complete || e.set(n, UUv(n));
  return e;
}
function jUv(t, e, n) {
  const i = e?.getAgentHeader(t)?.status.value,
    r = n(t);
  if (!(i === void 0 && !r)) return $Vt({
    subagentId: t,
    status: i,
    hasLiveActivity: r
  }) ? "running" : "idle";
}
function BZw(t) {
  const e = klc(11),
    n = jh(oa),
    i = Pac();
  let r;
  e[0] !== t ? (r = new Set(t), e[0] = t, e[1] = r) : r = e[1];
  let s;
  e[2] !== r ? (s = [...r], e[2] = r, e[3] = s) : s = e[3];
  const o = QNn(s);
  let a;
  e[4] !== o || e[5] !== n ? (a = d => {
    const h = n === void 0 ? void 0 : tBi(n, o, d);
    return () => h?.dispose();
  }, e[4] = o, e[5] = n, e[6] = a) : a = e[6];
  const l = a;
  let c;
  return e[7] !== i || e[8] !== o || e[9] !== n ? (c = () => Object.fromEntries(o.map(d => [d, jUv(d, n, i)])), e[7] = i, e[8] = o, e[9] = n, e[10] = c) : c = e[10], VO(l, c);
}
function UZw(t) {
  const e = klc(5),
    n = X3s()?.workspace,
    i = Np(n, dh);
  let r;
  e[0] !== i?.perBranchPrTabDescriptors ? (r = l => {
    const c = i?.perBranchPrTabDescriptors.onChange(l);
    return () => c?.dispose();
  }, e[0] = i?.perBranchPrTabDescriptors, e[1] = r) : r = e[1];
  const s = r;
  let o;
  return e[2] !== t || e[3] !== i?.perBranchPrTabDescriptors.value ? (o = () => (i?.perBranchPrTabDescriptors.value ?? []).flatMap(l => {
    const {
        ownerAgentId: c,
        sourceAgentId: u,
        prStatusIcon: d,
        prUrl: h
      } = l,
      p = sV(h);
    return (d === "git-pull-request" || d === "git-pull-request-draft") && c === t && u !== t && u !== void 0 && p !== void 0 ? [{
      agentId: u,
      url: BUv(h),
      number: p
    }] : [];
  }), e[2] = t, e[3] = i?.perBranchPrTabDescriptors.value, e[4] = o) : o = e[4], VO(s, o);
}
function wlc(t, e, n, i) {
  const r = klc(15),
    {
      enrollPrPolling: s
    } = i === void 0 ? {} : i,
    o = s === void 0 ? !0 : s,
    a = UZw(e),
    l = FZw(t.tasks),
    c = [...l.values()],
    u = c.flatMap($Zw),
    d = x7l(o ? u : Clc),
    h = IGg(o ? Clc : u),
    p = o ? d : h,
    f = BZw(c.flatMap(jZw)),
    g = n?.picks ?? HUv,
    _ = n?.setPick;
  let b;
  r[0] !== f || r[1] !== p ? (b = O => {
    const {
      prUrls: U,
      agentIds: j
    } = O;
    return {
      pullRequests: U.map($ => p.get($)),
      agents: j.map($ => f[$])
    };
  }, r[0] = f, r[1] = p, r[2] = b) : b = r[2];
  const y = b,
    S = O => y(l.get(O) ?? $Uv),
    k = rkk(t, S, g),
    w = (O, U) => ikk(U, O, k),
    T = QNn([...g].flatMap(O => {
      const [U, j] = O,
        $ = [{
          taskId: U,
          learned: void 0
        }],
        H = t.tasks.find(K => K.id === U);
      if (H === void 0) return $;
      const W = w(H, S(H));
      if (!rqm(j, H, W)) return $;
      const z = nkk(j, W);
      return Jh(z, j) ? [] : [{
        taskId: U,
        learned: z
      }];
    }));
  let I, A;
  r[3] !== T || r[4] !== _ ? (I = () => {
    for (const {
      taskId: O,
      learned: U
    } of T) _?.(O, U);
  }, A = [_, T], r[3] = T, r[4] = _, r[5] = I, r[6] = A) : (I = r[5], A = r[6]), NZw(I, A);
  const P = okk(k, a, BUv);
  let M;
  r[7] !== t.tasks || r[8] !== w || r[9] !== _ || r[10] !== y ? (M = O => {
    const U = t.tasks.find(j => j.id === O.taskId);
    if (U?.id !== void 0) {
      const j = w(U, y(UUv(U)));
      _?.(U.id, {
        statusId: O.statusId,
        signals: j
      });
    }
  }, r[7] = t.tasks, r[8] = w, r[9] = _, r[10] = y, r[11] = M) : M = r[11];
  let N;
  return r[12] !== P || r[13] !== M ? (N = {
    document: P,
    recordPick: M
  }, r[12] = P, r[13] = M, r[14] = N) : N = r[14], N;
}
function jZw(t) {
  return t.agentIds;
}
function $Zw(t) {
  return t.prUrls;
}
var Clc,
  $Uv,
  HUv,
  MNs = L({
    "use-project-document-derived-status.react.js"() {
      "use strict";

      E(), zo(), sp(), rle(), R2(), ul(), KV(), Yn(), FOi(), YG(), a3(), nBi(), CBi(), Xg(), Clc = [], $Uv = {
        prUrls: [],
        agentIds: []
      }, HUv = new Map();
    }
  });
import { c as WUv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as HZw, useContext as WZw } from "./react-runtime/react/esm-index-production.js";
import { jsx as GZw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qZw() {
  return WZw(Tlc);
}
function zZw(t) {
  const e = _l("cloud_team_projects"),
    n = Gm(t.sharedProjectRootId);
  return e && n !== void 0 && n !== "" ? n : void 0;
}
function VZw(t) {
  const e = WUv(14),
    {
      children: n,
      sharedProjectRootId: i,
      tasks: r
    } = t,
    s = X3s()?.workspace,
    o = Np(s, XS);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    staleTimeMs: ylc
  }, e[0] = a) : a = e[0];
  const l = C5n(o, i, a);
  let c;
  e[1] !== r ? (c = new Set(r.flatMap(LUv)), e[1] = r, e[2] = c) : c = e[2];
  let u;
  e[3] !== c ? (u = [...c], e[3] = c, e[4] = u) : u = e[4];
  const d = YZw(QNn(u)),
    h = l.data?.sessions;
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = D("glass.project.taskOwner.unnamed", "Teammate"), e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] !== h ? (g = h === void 0 || h.length < 2 ? void 0 : new Map(h.map(KZw)), e[6] = h, e[7] = g) : g = e[7];
  const _ = g;
  let b;
  e[8] !== d || e[9] !== _ ? (b = _ === void 0 ? void 0 : k => RZw({
    agents: d,
    sessions: _,
    task: k,
    unnamed: f
  }), e[8] = d, e[9] = _, e[10] = b) : b = e[10];
  const y = b;
  let S;
  return e[11] !== n || e[12] !== y ? (S = GZw(Tlc.Provider, {
    value: y,
    children: n
  }), e[11] = n, e[12] = y, e[13] = S) : S = e[13], S;
}
function KZw(t) {
  return [t.sessionBcId, t];
}
function YZw(t) {
  const e = WUv(9),
    n = jh(oa),
    i = Pac();
  let r;
  e[0] !== t || e[1] !== n ? (r = u => {
    const d = n === void 0 ? void 0 : tBi(n, t, u);
    return () => d?.dispose();
  }, e[0] = t, e[1] = n, e[2] = r) : r = e[2];
  const s = r;
  let o;
  e[3] !== i || e[4] !== t || e[5] !== n ? (o = () => Object.fromEntries(t.flatMap(u => {
    const d = n?.getAgentHeader(u);
    return d === void 0 ? [] : [[u, {
      managerId: d.subagentParentId,
      running: jUv(u, n, i) === "running"
    }]];
  })), e[3] = i, e[4] = t, e[5] = n, e[6] = o) : o = e[6];
  const l = Object.entries(VO(s, o));
  let c;
  return e[7] !== l ? (c = new Map(l), e[7] = l, e[8] = c) : c = e[8], c;
}
var Tlc,
  GUv = L({
    "project-task-owners-provider.react.js"() {
      "use strict";

      E(), Lt(), YG(), mI(), ul(), pu(), kd(), Yn(), FOi(), nBi(), CBi(), Slc(), E5n(), Xg(), FUv(), MNs(), Tlc = HZw(void 0);
    }
  });
import { c as I5n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as O2t } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XZw() {
  const t = I5n(4),
    {
      inputComposer: e,
      resolvedAgentReference: n,
      workspace: i
    } = _f(),
    r = ji(i, NE),
    s = n.header.id;
  let o;
  return t[0] !== r || t[1] !== e || t[2] !== s ? (o = a => {
    aYg({
      ...e,
      cursorIgnoreService: r
    }, s, a);
  }, t[0] = r, t[1] = e, t[2] = s, t[3] = o) : o = t[3], o;
}
function QZw() {
  const t = I5n(2),
    {
      resolvedAgentReference: e
    } = _f();
  let n;
  return t[0] !== e.header.id ? (n = {
    [A6i]: e.header.id
  }, t[0] = e.header.id, t[1] = n) : n = t[1], n;
}
function ZZw() {
  const t = I5n(3),
    e = Op(mle);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = D("glass.project.addToChat", "Add to Chat"), t[0] = n) : n = t[0];
  let i;
  return t[1] !== e ? (i = O2t(to, {
    shortcut: e,
    title: n
  }), t[1] = e, t[2] = i) : i = t[2], i;
}
function qUv(t) {
  const e = I5n(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = O2t(ZZw, {}), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = O2t(Cs, {
    content: i,
    placement: "top",
    children: n
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function JZw(t) {
  const e = I5n(12),
    {
      addToChat: n,
      rootStyle: i,
      task: r
    } = t;
  let s;
  e[0] !== i ? (s = Ma(Elc.icon, i), e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] !== r.title ? (o = D("glass.project.addTaskToChat", 'Add "{0}" to chat', r.title), e[2] = r.title, e[3] = o) : o = e[3];
  let a;
  e[4] !== n || e[5] !== r ? (a = () => n(r), e[4] = n, e[5] = r, e[6] = a) : a = e[6];
  let l;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (l = O2t($t, {
    "aria-hidden": !0,
    name: "plus",
    size: "sm"
  }), e[7] = l) : l = e[7];
  let c;
  return e[8] !== s || e[9] !== o || e[10] !== a ? (c = O2t(qUv, {
    children: O2t("button", {
      ...s,
      "aria-label": o,
      "data-component": "project-task-add-to-chat",
      onClick: a,
      type: "button",
      children: l
    })
  }), e[8] = s, e[9] = o, e[10] = a, e[11] = c) : c = e[11], c;
}
function eJw(t) {
  const e = I5n(10),
    {
      addToChat: n,
      children: i,
      rootStyle: r,
      task: s
    } = t;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    [elc]: ""
  }, e[0] = o) : o = e[0];
  const a = o;
  let l;
  e[1] !== r ? (l = Ma(Elc.id, r), e[1] = r, e[2] = l) : l = e[2];
  let c;
  e[3] !== n || e[4] !== s ? (c = d => {
    T8v(d) || n(s);
  }, e[3] = n, e[4] = s, e[5] = c) : c = e[5];
  let u;
  return e[6] !== i || e[7] !== l || e[8] !== c ? (u = O2t(qUv, {
    children: O2t("span", {
      ...l,
      ...a,
      "data-component": "task-id",
      onClick: c,
      children: i
    })
  }), e[6] = i, e[7] = l, e[8] = c, e[9] = u) : u = e[9], u;
}
var Elc,
  tJw = L({
    "project-task-add-to-chat.react.js"() {
      "use strict";

      E(), Rt(), nf(), Lt(), Zie(), x2(), Bm(), Uk(), Yn(), tlc(), Xg(), Elc = {
        icon: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          keoZOQ: "glass-dj266r",
          km5ZXQ: "glass-1yf7rl7",
          k1K539: "glass-at24cr",
          koQZXg: "glass-j3b58b",
          kLKAdn: "glass-exx8yu",
          kpe85a: "glass-1xpa7k",
          kGO01o: "glass-18d9i69",
          kE3dHu: "glass-1uhho1l",
          kMzoRj: "glass-c342km",
          kWkggS: "glass-jbqb8w",
          kMwMTN: "glass-1lbmi28 glass-wtkblp",
          kkrTdU: "glass-1ypdohk",
          kVAEAm: "glass-1n2onr6",
          kgeoSG: "glass-1cpjm7i",
          kEoFBp: "glass-1hmns74",
          kFcpXp: "glass-xx281p",
          kxmVGU: "glass-2hztxu",
          $$css: !0
        },
        id: {
          kkrTdU: "glass-1ypdohk",
          kMnn75: "glass-krqix3 glass-1sur9pj",
          kcSHmL: "glass-rys4gj",
          $$css: !0
        }
      };
    }
  });
import { c as nJw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iJw(t) {
  const e = nJw(3),
    {
      workspace: n
    } = _f(),
    i = ji(n, Lc);
  if (t === void 0) return;
  let r;
  return e[0] !== t || e[1] !== i ? (r = (s, o) => {
    const a = o.colorId === "default" ? void 0 : o.colorId;
    t.setStatusAppearance({
      statusId: s.id,
      icon: o.icon,
      color: a
    }).catch(l => {
      i.error("[useProjectTaskStatusIconChange] Failed to save status icon:", l);
    });
  }, e[0] = t, e[1] = i, e[2] = r) : r = e[2], r;
}
var rJw = L({
  "use-project-task-status-icon-change.react.js"() {
    "use strict";

    E(), Yn(), Cu(), Xg();
  }
});
function sJw(t) {
  return t?.length ? [...t].sort((e, n) => e.id.localeCompare(n.id)).map(e => `${e.id}:${e.value ?? ""}`).join(";") : "";
}
function GBe(t) {
  if (!t) return "";
  const e = t.maxMode ? "1" : "0",
    n = t.useExperimentalModelOptOut === !0 ? "1" : "0",
    i = t.modelName ?? "",
    r = t.selectedModels;
  if (r && r.length > 0) {
    const s = r.map(o => `${o.modelId}{${sJw(o.parameters)}}`).join("||");
    return `m:${e}|x:${n}|${i}|${s}`;
  }
  return `m:${e}|x:${n}|${i}|`;
}
function Ilc(t, e, {
  effectiveSurface: n
}) {
  const i = t.data.modelConfig;
  if (!i) return;
  const r = e.fixupModelConfigForCurrentFlag(i);
  GBe(r) !== GBe(i) && e.setModelConfigForComposer(t, tTi(r), n);
}
function zUv(t) {
  const e = MBi.get(t);
  return e?.key === GBe(t.data.modelConfig) ? e.origin : void 0;
}
function VUv(t, {
  written: e,
  stored: n
}) {
  const i = GBe(e);
  i === GBe(n) ? MBi.delete(t) : MBi.set(t, {
    key: i,
    origin: "stand-in"
  });
}
function KUv(t) {
  MBi.set(t, {
    key: GBe(t.data.modelConfig),
    origin: "pick"
  });
}