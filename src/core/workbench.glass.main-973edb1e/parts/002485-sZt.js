function sZt(t, e, n) {
  const i = vU0(38),
    r = uDe(t),
    [s, o] = _U0(Z9l),
    a = ANn(void 0),
    l = ANn(void 0);
  let c;
  i[0] === Symbol.for("react.memo_cache_sentinel") ? (c = new Map(), i[0] = c) : c = i[0];
  const u = ANn(c);
  let d;
  i[1] === Symbol.for("react.memo_cache_sentinel") ? (d = new Map(), i[1] = d) : d = i[1];
  const h = ANn(d);
  let p;
  i[2] === Symbol.for("react.memo_cache_sentinel") ? (p = new Map(), i[2] = p) : p = i[2];
  const f = ANn(p),
    g = ANn(void 0);
  let _, b;
  i[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => {
    const z = new ua(),
      K = new ua();
    return a.current = z, l.current = K, () => {
      a.current === z && (a.current = void 0), l.current === K && (l.current = void 0), z.dispose(), K.dispose();
    };
  }, b = [], i[3] = _, i[4] = b) : (_ = i[3], b = i[4]), rZt(_, b);
  let y, S;
  i[5] !== e || i[6] !== r ? (y = () => {
    const z = {
      service: e,
      wantedIds: new Set(r)
    };
    return g.current = z, () => {
      g.current === z && (g.current = void 0);
    };
  }, S = [e, r], i[5] = e, i[6] = r, i[7] = y, i[8] = S) : (y = i[7], S = i[8]), E$g(y, S);
  let k, w;
  i[9] !== e || i[10] !== n || i[11] !== r ? (k = () => {
    const z = a.current;
    if (!e || z === void 0) return;
    const K = new Set(r);
    for (const [G] of [...z]) K.has(G) || z.deleteAndDispose(G);
    for (const G of K) z.has(G) || z.set(G, e.subscribeToCloudSubagentHeader(G, n));
  }, w = [e, r, n], i[9] = e, i[10] = n, i[11] = r, i[12] = k, i[13] = w) : (k = i[12], w = i[13]), rZt(k, w);
  let T;
  i[14] === Symbol.for("react.memo_cache_sentinel") ? (T = () => {
    const z = a.current;
    if (z !== void 0) return () => z.clearAndDisposeAll();
  }, i[14] = T) : T = i[14];
  let I;
  i[15] !== e || i[16] !== n ? (I = [e, n], i[15] = e, i[16] = n, i[17] = I) : I = i[17], rZt(T, I);
  let A, P;
  i[18] !== r ? (A = () => {
    const z = new Set(r);
    for (const K of [...h.current.keys()]) z.has(K) || (h.current.delete(K), f.current.delete(K));
    o(K => {
      if ([...K.headersById.keys()].every(ee => z.has(ee))) return K;
      const G = new Map([...K.fieldsById].filter(ee => {
          const [te] = ee;
          return z.has(te);
        })),
        Y = new Map([...K.headersById].filter(ee => {
          const [te] = ee;
          return z.has(te);
        })),
        Q = new Map([...K.statusById].filter(ee => {
          const [te] = ee;
          return z.has(te);
        })),
        X = G.size === 0 && Y.size === 0 && Q.size === 0 ? 0 : K.loadRevision;
      return {
        fieldsById: G,
        headersById: Y,
        loadRevision: X,
        statusById: Q
      };
    });
  }, P = [r], i[18] = r, i[19] = A, i[20] = P) : (A = i[19], P = i[20]), rZt(A, P);
  let M, N;
  i[21] !== e || i[22] !== s.headersById || i[23] !== r ? (M = () => {
    if (e) for (const z of r) {
      const K = f.current.get(z);
      if (K === e || (K !== void 0 && f.current.delete(z), s.headersById.has(z) || u.current.get(z) === e)) continue;
      h.current.set(z, X9l(e, z));
      const G = e.getAgentHeader(z);
      G !== void 0 && (f.current.delete(z), o(Y => Y.headersById.get(z) === G ? Y : Q9l(Y, z, G))), u.current.set(z, e), e.ensureLoadableCloudSubagent(z).then(() => {
        u.current.get(z) === e && u.current.delete(z);
        const Y = g.current;
        if (Y?.service !== e || !Y.wantedIds.has(z)) return;
        h.current.set(z, X9l(e, z));
        const Q = e.getAgentHeader(z);
        Q !== void 0 && f.current.delete(z), o(X => Q === void 0 ? {
          ...X,
          loadRevision: X.loadRevision + 1
        } : Q9l(X, z, Q));
      }).catch(() => {
        u.current.get(z) === e && u.current.delete(z);
      });
    }
  }, N = [e, r, s.headersById], i[21] = e, i[22] = s.headersById, i[23] = r, i[24] = M, i[25] = N) : (M = i[24], N = i[25]), E$g(M, N);
  let O, U;
  i[26] !== e || i[27] !== r ? (O = () => {
    if (!e) return;
    const z = new Set(r),
      K = (Y, Q) => {
        const X = h.current.get(Y),
          ee = X9l(e, Y);
        if (X !== void 0 && X.repository === ee.repository && X.revision === ee.revision) return;
        h.current.set(Y, ee);
        const te = e.getAgentHeader(Y),
          ie = f.current.get(Y) === e;
        te === void 0 && (ie || Q && X?.repository === e) ? f.current.set(Y, e) : f.current.delete(Y), o(re => te === void 0 ? bU0(re, Y) : re.headersById.get(Y) === te ? re : Q9l(re, Y, te));
      },
      G = e.onDidChangeCloudSubagentHeaderIdentity(Y => {
        z.has(Y) && K(Y, !0);
      });
    for (const Y of z) h.current.has(Y) && K(Y, !1);
    return () => G.dispose();
  }, U = [e, r], i[26] = e, i[27] = r, i[28] = O, i[29] = U) : (O = i[28], U = i[29]), rZt(O, U);
  let j, $;
  i[30] !== e || i[31] !== s.headersById || i[32] !== r ? (j = () => {
    const z = l.current;
    if (!e || z === void 0) return;
    const K = new Set(r);
    for (const [G, Y] of [...z]) {
      const Q = s.headersById.get(G);
      (!K.has(G) || Q === void 0 || Y.header !== Q) && z.deleteAndDispose(G);
    }
    for (const G of K) {
      const Y = s.headersById.get(G);
      if (Y === void 0 || z.has(G)) continue;
      const Q = () => {
          const ee = I$g(Y);
          o(te => {
            const ie = te.fieldsById.get(G);
            if (ie !== void 0 && yU0(ie, ee)) return te;
            const re = new Map(te.fieldsById);
            re.set(G, ee);
            const se = ie?.status === ee.status ? te.statusById : new Map(te.statusById).set(G, ee.status);
            return {
              ...te,
              fieldsById: re,
              statusById: se
            };
          });
        },
        X = new A$g(Y);
      X.add(Y.environment.onChange(Q)), X.add(Y.status.onChange(Q)), X.add(Y.subtitle.onChange(Q)), X.add(Y.name.onChange(Q)), X.add(Y.lastUpdatedAt.onChange(Q)), Y.hasPendingInteraction !== void 0 && X.add(Y.hasPendingInteraction.onChange(Q)), Y.pinnedWorkerOffline !== void 0 && X.add(Y.pinnedWorkerOffline.onChange(Q)), z.set(G, X), Q();
    }
  }, $ = [e, r, s.headersById], i[30] = e, i[31] = s.headersById, i[32] = r, i[33] = j, i[34] = $) : (j = i[33], $ = i[34]), rZt(j, $);
  let H;
  i[35] === Symbol.for("react.memo_cache_sentinel") ? (H = () => {
    const z = l.current;
    if (z !== void 0) return () => z.clearAndDisposeAll();
  }, i[35] = H) : H = i[35];
  let W;
  return i[36] !== e ? (W = [e], i[36] = e, i[37] = W) : W = i[37], rZt(H, W), e ? s : Z9l;
}
function x$g({
  primary: t,
  secondary: e
}) {
  if (e.fieldsById.size === 0 && e.headersById.size === 0 && e.statusById.size === 0) return t;
  const n = new Map(t.fieldsById),
    i = new Map(t.headersById),
    r = new Map(t.statusById);
  for (const [s, o] of e.fieldsById) n.set(s, o);
  for (const [s, o] of e.headersById) i.set(s, o);
  for (const [s, o] of e.statusById) r.set(s, o);
  return {
    fieldsById: n,
    headersById: i,
    loadRevision: t.loadRevision + e.loadRevision,
    statusById: r
  };
}
var A$g,
  Z9l,
  R$g = L({
    "use-cloud-subagent-header-revision.react.js"() {
      "use strict";

      E(), Ve(), T$g(), A$g = class extends Pt {
        constructor(t) {
          super(), this.header = t;
        }
      }, Z9l = {
        fieldsById: new Map(),
        headersById: new Map(),
        loadRevision: 0,
        statusById: new Map()
      };
    }
  });
import { c as SU0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as kU0, useSyncExternalStore as wU0 } from "./react-runtime/react/esm-index-production.js";
function P$g(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n] !== e[n]) return !1;
  return !0;
}
function CU0(t, e) {
  return t.length !== e.length ? !1 : t.every((n, i) => n.repoPath === e[i]?.repoPath && n.repoUrl === e[i]?.repoUrl && n.activeBranchName === e[i]?.activeBranchName);
}
function TU0(t) {
  const e = t?.trackedGitRepos.value ?? [];
  return {
    repoUrls: Fk(e),
    transportRepoUrls: t?.transportRepoUrls?.value ?? [],
    activeBranchLabels: SRi(e),
    primaryActiveBranchName: wcs(e),
    repos: e.map(n => ({
      repoPath: n.repoPath,
      repoUrl: n.repoUrl.value?.trim() || void 0,
      activeBranchName: n.activeBranchName.value?.trim() || void 0
    }))
  };
}
function G$(t) {
  const e = SU0(4),
    n = kU0(void 0);
  let i;
  e[0] !== t ? (i = a => {
    if (!t) return EU0;
    const l = t.trackedGitRepos.onChange(a),
      c = t.transportRepoUrls?.onChange(a),
      u = VKt(t.trackedGitRepos, a);
    return () => {
      l.dispose(), c?.dispose(), u.dispose();
    };
  }, e[0] = t, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== t ? (s = () => {
    const a = TU0(t),
      l = n.current;
    return l && l.activeBranchLabels === a.activeBranchLabels && l.primaryActiveBranchName === a.primaryActiveBranchName && P$g(l.repoUrls, a.repoUrls) && P$g(l.transportRepoUrls, a.transportRepoUrls) && CU0(l.repos, a.repos) ? l : (n.current = a, a);
  }, e[2] = t, e[3] = s) : s = e[3];
  const o = s;
  return wU0(r, o, o);
}
function EU0() {}
var GG = L({
    "use-header-tracked-git-derived.react.js"() {
      "use strict";

      E(), eme(), vb();
    }
  }),
  kd = L({
    "use-reactive.react.js"() {
      "use strict";

      E(), aut();
    }
  }),
  Yn = L({
    "use-service.react.js"() {
      "use strict";

      E(), Nc();
    }
  }),
  w_ = L({
    "use-service-event-state.react.js"() {
      "use strict";

      E(), vme();
    }
  }),
  r9,
  ACs,
  q$ = L({
    "glass-path-service.js"() {
      "use strict";

      E(), Un(), kt(), sh(), r9 = Qn("glassPathService"), ACs = class {
        constructor(t) {
          this._pathService = t;
        }
        get vscodeService() {
          return this._pathService;
        }
        get path() {
          return this._pathService.path;
        }
        get defaultUriScheme() {
          return this._pathService.defaultUriScheme;
        }
        userHome(t) {
          return this._pathService.userHome(t);
        }
        get resolvedUserHome() {
          return this._pathService.resolvedUserHome;
        }
      }, ACs = Ae([F(0, yd)], ACs), Cn(r9, ACs, 1);
    }
  });
import { c as IU0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function PAt() {
  const t = IU0(2),
    e = jh(r9);
  let n;
  e: {
    if (!e) {
      n = void 0;
      break e;
    }
    let i;
    t[0] !== e ? (i = e.userHome({
      preferLocal: !0
    }), t[0] = e, t[1] = i) : i = t[1];
    const r = i;
    n = r.fsPath || r.path;
  }
  return n;
}
var MAt = L({
  "use-user-home-path.react.js"() {
    "use strict";

    E(), q$(), Yn();
  }
});
function RCs(t, ...e) {
  let n;
  for (const i of e) n = i;
  return t;
}
var PCs = L({
  "react-compiler.js"() {
    "use strict";

    E();
  }
});
function J9l(t) {
  switch (t) {
    case Ll.EDITOR:
    case Ll.GLASS:
    case Ll.CLOUD_META_AGENT:
    case Ll.MAIN_BOT:
    case Ll.AS_SUBAGENT_FROM_LOCAL:
      return "desktop";
    case Ll.SAND_CODING_SUBAGENT:
    case Ll.GROK_BOT:
      return "sand";
    case Ll.AS_SUBAGENT_FROM_CLOUD:
    case Ll.AS_SIDE_CHAT_FROM_CLOUD:
      return "internal";
    case Ll.ENVIRONMENT_SETUP_WEB:
    case Ll.ENVIRONMENT_SETUP_GLASS:
    case Ll.ENVIRONMENT_SETUP_ONBOARDING_AUTO:
      return "setup";
    case Ll.GRIND_WEB:
    case Ll.WEBSITE:
    case Ll.CLOUD_ONBOARDING_WEB:
    case Ll.CHANGE_MONITOR_ONBOARDING_WEB:
    case Ll.UNSPECIFIED:
    case void 0:
    case Ll.GRAPHITE_CHAT_WEB:
    case Ll.GRAPHITE_FULL_SELF_DRIVING:
    case Ll.FULL_SELF_DRIVING:
    case Ll.TEAMS:
    case Ll.JIRA:
      return "web";
    case Ll.IOS_APP:
      return "mobile";
    case Ll.AUTOMATIONS:
      return "automations";
    case Ll.API:
      return "api";
    case Ll.SDK:
      return "sdk";
    case Ll.CLI:
      return "cli";
    case Ll.SLACK:
      return "slack";
    case Ll.LINEAR:
      return "linear";
    case Ll.GITHUB:
    case Ll.GITLAB:
    case Ll.BITBUCKET:
    case Ll.ORIGIN:
      return "scm";
    case Ll.BUGBOT_AUTOFIX:
    case Ll.GITHUB_CI_AUTOFIX:
      return "bugbot_autofix";
    case Ll.QABOT_FRONTEND:
      return "qabot_frontend";
    case Ll.LOCAL:
      return "local";
    default:
      {
        const e = t;
        return "web";
      }
  }
}
var eBl,
  qie,
  xU0,
  tBl,
  AU0,
  RU0 = L({
    "cloud-agent-source-category.ts"() {
      "use strict";

      E(), Hu(), p$a(), eBl = ["desktop", "web", "mobile", "slack", "linear", "scm", "cli", "sand", "setup", "sdk", "automations", "api", "bugbot_autofix", "qabot_frontend", "local", "internal"], qie = {
        desktop: "Desktop",
        sand: "Grok Bot",
        web: "Web",
        mobile: "Mobile",
        slack: "Slack",
        linear: "Linear",
        scm: "Source Control",
        cli: "CLI",
        setup: "Setup",
        sdk: "SDK",
        automations: "Automations",
        api: "API",
        bugbot_autofix: "Bugbot",
        qabot_frontend: "Frontend QA",
        local: "Local",
        internal: "Subagent"
      }, xU0 = (() => {
        const t = Object.fromEntries(eBl.map(e => [e, []]));
        for (const e of Object.values(Ll)) typeof e == "number" && e !== Ll.UNSPECIFIED && t[J9l(e)].push(e);
        return t;
      })(), tBl = {
        desktop: cX.DESKTOP,
        sand: cX.SAND,
        web: cX.WEB,
        mobile: cX.MOBILE,
        slack: cX.SLACK,
        linear: cX.LINEAR,
        scm: cX.SCM,
        cli: cX.CLI,
        setup: cX.SETUP,
        sdk: cX.SDK,
        automations: cX.AUTOMATIONS,
        api: cX.API,
        bugbot_autofix: cX.BUGBOT_AUTOFIX,
        qabot_frontend: cX.QABOT_FRONTEND,
        local: cX.LOCAL,
        internal: cX.INTERNAL
      }, AU0 = new Map(Object.keys(tBl).map(t => [tBl[t], t]));
    }
  });
function PU0(t) {
  return t === Ll.WEBSITE || t === Ll.CLOUD_ONBOARDING_WEB || t === Ll.CHANGE_MONITOR_ONBOARDING_WEB || t === "WEBSITE" || t === "CLOUD_ONBOARDING_WEB" || t === "CHANGE_MONITOR_ONBOARDING_WEB";
}
var MU0 = L({
    "portal-web-source.ts"() {
      "use strict";

      E(), Hu();
    }
  }),
  MCs = L({
    "index.ts"() {
      E(), p$a(), RU0(), MU0();
    }
  });
function nBl({
  legacyNewAgentLabel: t,
  rolloutEnabled: e
}) {
  return {
    emptyTitle: "No Automations Yet",
    nameColumn: "Name",
    newAgentLabel: e ? m_l : t,
    newAutomationButtonLabel: "New Automation",
    pageTitle: "Automations"
  };
}
var iBl = L({
    "custom-agents-presentation.js"() {
      "use strict";

      E(), zx();
    }
  }),
  zie = L({
    "main-bot-name.js"() {
      "use strict";

      E(), _a();
    }
  });
function M$g(t) {
  switch (t) {
    case "workspace":
    case "repository":
    case "environmentInstance":
    case "environment":
      return !0;
    case "time":
    case "status":
    case "source":
      return !1;
    default:
      return t;
  }
}
function aOi(t) {
  switch (t.source) {
    case "local":
    case "draft":
      return "source:desktop";
    case "claude-code":
      return "source:third_party";
    case "cloud":
      return N$g(t.cloudSource);
    default:
      {
        const e = t.source;
        return "source:desktop";
      }
  }
}
function DU0(t) {
  switch (t) {
    case Ll.GITHUB:
      return "GitHub";
    case Ll.GITLAB:
      return "GitLab";
    case Ll.BITBUCKET:
      return "Bitbucket";
    default:
      return lZt["source:scm"].label;
  }
}
function D$g(t) {
  const e = aOi(t);
  return e === "source:scm" ? DU0(t.cloudSource) : lZt[e].label;
}
function N$g(t) {
  return `source:${J9l(t)}`;
}
function lOi(t, e = !1) {
  const n = e ? t.filter(r => r !== "archived") : t;
  if (n.length !== dKe.length) return !1;
  const i = new Set(n);
  return dKe.every(r => i.has(r));
}
function L$g(t) {
  return t === "settings";
}
function NU0(t) {
  const e = [];
  return t?.includeNewAgent !== !1 && e.push(hKe["new-agent"]), e.push(hKe.search), t?.includeAutomations === !0 && e.push(hKe.automations), e.push(hKe.marketplace), e;
}
function oZt(t) {
  return hKe[t];
}
function LU0(t) {
  return Object.hasOwn(hKe, t);
}
function OU0({
  action: t,
  customAgentsRolloutEnabled: e,
  newAgentLabel: n
}) {
  const i = nBl({
    legacyNewAgentLabel: n,
    rolloutEnabled: e
  });
  switch (t.id) {
    case "new-agent":
      return i.newAgentLabel;
    case "automations":
      return i.pageTitle;
    case "marketplace":
      return t.label;
    case "back":
    case "new-project":
    case "search":
    case "settings":
    case "main-bot":
      return t.label;
    default:
      {
        const r = t.id;
        throw new Error(`Unexpected sidebar action: ${r}`);
      }
  }
}
function FU0({
  activeSidebarAction: t,
  selectedAgentId: e
}) {
  if (!((t === "new-agent" || t === "new-project") && e !== void 0)) return t;
}
function O$g({
  activeSidebarActionId: t,
  highlightedAgentId: e,
  selectedAgentId: n
}) {
  if (e !== void 0) return e;
  if (t === void 0) return n;
}
function BU0({
  activeSidebarActionId: t,
  selectedAgentId: e
}) {
  return O$g({
    activeSidebarActionId: t,
    highlightedAgentId: void 0,
    selectedAgentId: e
  });
}
function UU0({
  rawAgentId: t,
  visibleAgentIds: e,
  parentAgentId: n
}) {
  return t === void 0 || e.has(t) ? t : n !== void 0 && e.has(n) ? n : t;
}
var DCs,
  F$g,
  B$g,
  aZt,
  U$g,
  DAt,
  j$g,
  uKe,
  rBl,
  $$g,
  H$g,
  W$g,
  lZt,
  cZt,
  jU0,
  dKe,
  GTe,
  sBl,
  oBl,
  dDe,
  cOi,
  NAt,
  NCs,
  RNn,
  uOi,
  hKe,
  $U0,
  G$g,
  zO = L({
    "types.js"() {
      "use strict";

      E(), MCs(), Rt(), Hu(), iBl(), zie(), DCs = ["workspace", "repository", "environmentInstance", "time", "status", "environment", "source"], F$g = ["updated", "status"], B$g = ["updated", "manual"], aZt = ["needs_attention", "error", "unread_only", "running", "draft", "done"], U$g = ["needs_attention", "error", "running", "draft", "done"], DAt = ["source:desktop", "source:mobile", "source:web", "source:cli", "source:sand", "source:setup", "source:slack", "source:linear", "source:scm", "source:third_party", "source:sdk", "source:api", "source:automations", "source:bugbot_autofix", "source:qabot_frontend", "source:local"], j$g = ["sdk", "automations", "api", "bugbot_autofix", "qabot_frontend", "local"], uKe = DAt.filter(t => !j$g.some(e => t === `source:${e}`)), rBl = {
        showLocal: !1,
        showSand: !1,
        showThirdParty: !1
      }, $$g = "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z", H$g = "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z", W$g = ["M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z", "M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z", "M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z", "M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z"], lZt = {
        "source:desktop": {
          label: qie.desktop,
          icon: "laptop"
        },
        "source:sand": {
          label: qie.sand,
          brandIcon: {
            viewBox: YVr,
            paths: [xSi],
            fillRule: "evenodd"
          }
        },
        "source:web": {
          label: qie.web,
          icon: "window"
        },
        "source:mobile": {
          label: qie.mobile,
          icon: "device-mobile"
        },
        "source:slack": {
          label: qie.slack,
          brandIcon: {
            viewBox: "0 0 127 127",
            paths: W$g
          }
        },
        "source:linear": {
          label: qie.linear,
          brandIcon: {
            viewBox: "0 0 24 24",
            paths: [H$g]
          }
        },
        "source:scm": {
          label: qie.scm,
          icon: "source-control"
        },
        "source:cli": {
          label: qie.cli,
          icon: "terminal"
        },
        "source:third_party": {
          label: "Claude Code",
          brandIcon: {
            viewBox: "0 0 24 24",
            paths: [$$g],
            fillRule: "evenodd"
          }
        },
        "source:setup": {
          label: qie.setup,
          icon: "cog"
        },
        "source:sdk": {
          label: qie.sdk,
          icon: "brackets-curly"
        },
        "source:automations": {
          label: qie.automations,
          icon: "robot"
        },
        "source:api": {
          label: qie.api,
          icon: "code"
        },
        "source:bugbot_autofix": {
          label: qie.bugbot_autofix,
          icon: "bugbot"
        },
        "source:qabot_frontend": {
          label: qie.qabot_frontend,
          icon: "robot"
        },
        "source:local": {
          label: qie.local,
          icon: "laptop"
        },
        "source:internal": {
          label: qie.internal,
          icon: "server"
        }
      }, cZt = ["git:draft", "git:open", "git:merged", "git:closed", "git:none"], jU0 = [...aZt, ...cZt], dKe = ["running", "draft", "done", "needs_attention", "error", "unread_only", "cloud", "local", ...cZt, ...uKe], GTe = {
        workspace: !1,
        environment: "auto",
        branch: !1,
        environmentIcon: !0,
        timestamp: !0,
        source: !1,
        prState: !0
      }, sBl = 100, oBl = 100, dDe = {
        groupBy: "repository",
        sortAgentsBy: "updated",
        sortGroupsBy: "manual",
        filter: {
          show: [...dKe]
        },
        subtitle: {
          ...GTe
        },
        compact: !0,
        sectionOrderByGroupBy: {},
        collapsedSectionIdsByGroupBy: {},
        removedSectionIds: []
      }, cOi = 5, NAt = 8, NCs = "More", RNn = {
        folded: "folder",
        expanded: "folder-open"
      }, uOi = "folders", hKe = {
        back: {
          id: "back",
          iconName: "arrow-left",
          label: "Back",
          placeholderContent: "",
          showsAgentSelector: !1,
          editorPanelType: "none"
        },
        "new-agent": {
          id: "new-agent",
          iconName: "agent",
          label: "New Agent",
          placeholderContent: "",
          showsAgentSelector: !0,
          editorPanelType: "full"
        },
        "new-project": {
          id: "new-project",
          iconName: "cube",
          label: "New Project",
          placeholderContent: "",
          showsAgentSelector: !0,
          editorPanelType: "full"
        },
        search: {
          id: "search",
          iconName: "magnifying-glass",
          label: "Search",
          placeholderContent: "",
          showsAgentSelector: !1,
          editorPanelType: "none"
        },
        automations: {
          id: "automations",
          iconName: "robot",
          label: "Automations",
          placeholderContent: "",
          showsAgentSelector: !1,
          editorPanelType: "configuration"
        },
        marketplace: {
          id: "marketplace",
          iconName: "extensions",
          label: "Customize",
          placeholderContent: "Cursor Marketplace",
          showsAgentSelector: !1,
          editorPanelType: "configuration"
        },
        settings: {
          id: "settings",
          iconName: "settings-gear",
          label: "Settings",
          placeholderContent: "Cursor Settings",
          showsAgentSelector: !1,
          editorPanelType: "configuration"
        },
        "main-bot": {
          id: "main-bot",
          iconName: "agent",
          label: ok,
          placeholderContent: "",
          showsAgentSelector: !1,
          editorPanelType: "none"
        }
      }, $U0 = [hKe["new-agent"], hKe.marketplace], G$g = [hKe.back];
    }
  });
function q$g(t) {
  return V$g.test(t);
}
function dOi(t) {
  const e = t.trim();
  if (!e) return !1;
  const n = e.lastIndexOf("/"),
    i = n >= 0 ? e.slice(n + 1) : e;
  return q$g(i);
}
function z$g(t) {
  return dOi(RF(t));
}
function HU0(t) {
  const e = lBl.get(t);
  if (e !== void 0) return e ?? void 0;
  const n = WU0(t);
  return lBl.set(t, n ?? null), n;
}
function WU0(t) {
  const e = bpe(t);
  if (e !== void 0) return e.name;
  const n = mPf(t)?.name;
  if (n !== void 0) return n;
  if (!t.startsWith(aBl)) return;
  const i = t.slice(aBl.length),
    r = i.lastIndexOf("/");
  if (!(r <= 0 || r === i.length - 1)) return i.slice(r + 1);
}
function PNn(t, e) {
  switch (e) {
    case z9e.AGENT_TEMP:
      return !0;
    case z9e.STANDARD:
    case z9e.CURSOR_MARKETPLACE:
    case z9e.ORIGIN_NATIVE_CURSOR_MARKETPLACE:
      return !1;
    case z9e.UNSPECIFIED:
    case void 0:
      break;
    default:
      return e;
  }
  const n = HU0(t);
  return n !== void 0 && q$g(n);
}
function hBe(t, e) {
  return t.filter(n => !PNn(n, e?.(n)));
}
var V$g,
  aBl,
  lBl,
  pBe = L({
    "agent-temp-repo-display.js"() {
      "use strict";

      E(), zo(), hu(), i1(), qle(), V$g = /^tmp-[0-9a-f]{16}$/, aBl = "origin::", lBl = new Mv(512);
    }
  });
function GU0(t) {
  return Kl(t) ? t.uri.authority.split("+")[0] === "attached-container" : !1;
}
function K$g(t) {
  if (t.targetEnvironment.type !== "new" || t.targetEnvironment.environment.usePrivateWorker !== !0) return !1;
  if (t.targetEnvironment.environment.privateWorkspaceIdentifier !== void 0) return !0;
  const e = t.environment.value;
  return !(bA(e) || _b(e) || GU0(e));
}
function cBl(t) {
  return t.source === "cloud" && K$g(t);
}
function MNn(t) {
  if (!cBl(t)) return;
  const e = (t.targetEnvironment.type === "new" ? t.targetEnvironment.environment.privateWorkspaceIdentifier : void 0) ?? (!bA(t.environment.value) && !_b(t.environment.value) ? t.environment.value : void 0);
  if (!(e === void 0 || bA(e) || _b(e))) return e;
}
var Y$g = L({
  "remoteControlledAgentHeader.js"() {
    "use strict";

    E(), wr(), i1();
  }
});
function X$g(t) {
  return t.privateWorkerId?.value ?? (t.targetEnvironment.type === "new" ? t.targetEnvironment.environment.selectedPrivateWorkerId : void 0);
}
function lut(t, e) {
  const n = X$g(t);
  return n !== void 0 && e.getAllMetadata().some(i => i.workerId?.trim() === n);
}
function qU0(t, e) {
  const n = X$g(t);
  return n !== void 0 && Epl(e.getAllMetadata()).has(n);
}
var uZt = L({
  "localPrivateWorkers.js"() {
    "use strict";

    E(), Bh();
  }
});
function zU0(t) {
  const e = t;
  if (typeof e?.findDetails == "function") for (const n of e.findDetails(Mb)) {
    const i = n.details;
    if (i === void 0) continue;
    if (i.additionalInfo[oSd] === aSd) return lSd;
    const r = i.detail?.trim();
    if (r) return `Failed to start side chat: ${r}`;
  }
  return typeof e?.rawMessage == "string" && e.rawMessage.trim().length > 0 ? `Failed to start side chat: ${e.rawMessage}` : `Failed to start side chat: ${t instanceof Error ? t.message : String(t)}`;
}
function VU0(t) {
  return t.kind === "succeeded" ? "clear" : "restore";
}
function KU0({
  current: t,
  parentAgentId: e,
  request: n,
  mintCreationId: i
}) {
  return t?.parentAgentId === e && t.request.prompt === n.prompt && t.request.method === n.method ? t : {
    parentAgentId: e,
    request: n,
    creationId: i()
  };
}
function YU0(t) {
  if (t.commands.some(s => s.id === pBl)) return (t.text ?? "").replace(/^\s*\/side\s*/i, "").trim();
  const n = (t.text ?? "").trim();
  if (/^\/side$/i.test(n)) return "";
  const r = /^\s*\/side\s+(.+)$/is.exec(n)?.[1]?.trim();
  return r !== void 0 && r.length > 0 ? r : null;
}
function uBl(t, e) {
  return iSd(t.richText)?.replace(e, "").trim();
}
function dBl(t, e) {
  const n = lG(t.richText);
  if (n === void 0) return;
  const i = n.content[0],
    r = i?.content;
  if (i?.type === "paragraph" && Array.isArray(r)) {
    const s = r[0];
    if (s?.type === "commandNode" && typeof s.attrs?.name == "string" && s.attrs.name.toLowerCase() === e) r.shift();else if (s?.type === "text" && typeof s.text == "string") {
      const a = s.text.replace(new RegExp(`^\\s*\\/${e}\\s*`, "i"), "");
      a.length > 0 ? s.text = a : r.shift();
    }
    const o = r[0];
    if (o?.type === "text" && typeof o.text == "string") {
      const a = o.text.replace(/^\s+/, "");
      a.length > 0 ? o.text = a : r.shift();
    }
  }
  return JSON.stringify(n);
}
function XU0(t) {
  const e = YU0(t);
  if (e !== null) {
    const l = uBl(t, /^\s*\/side\s*/i),
      c = dBl(t, "side");
    return {
      prompt: e,
      method: e.length > 0 ? "slash_side_with_prompt" : "slash_side",
      ...(l !== void 0 ? {
        nameText: l
      } : {}),
      ...(c !== void 0 ? {
        initialRichText: c
      } : {})
    };
  }
  if (t.commands.some(l => l.id === Z$g)) {
    const l = t.text ?? "",
      c = uBl(t, /^\s*\/btw\s*/i),
      u = dBl(t, "btw");
    return {
      prompt: l.replace(/^\s*\/btw\s*/i, "").trim(),
      method: "slash_btw",
      ...(c !== void 0 ? {
        nameText: c
      } : {}),
      ...(u !== void 0 ? {
        initialRichText: u
      } : {})
    };
  }
  const i = (t.text ?? "").trim();
  if (/^\/btw$/i.test(i)) return {
    prompt: "",
    method: "slash_btw"
  };
  const s = /^\s*\/btw\s+(.+)$/is.exec(i)?.[1]?.trim();
  if (s === void 0 || s.length === 0) return null;
  const o = uBl(t, /^\s*\/btw\s*/i),
    a = dBl(t, "btw");
  return {
    prompt: s,
    method: "slash_btw",
    ...(o !== void 0 ? {
      nameText: o
    } : {}),
    ...(a !== void 0 ? {
      initialRichText: a
    } : {})
  };
}
function LAt(t) {
  return y1(t) && t.isArchived?.value !== !0;
}
function Q$g({
  sideChatId: t,
  parentAgentId: e,
  presentation: n
}) {
  if (!n.tabPersistenceService.openSideChatTab({
    agentId: t,
    ownerAgentId: e,
    label: n.label,
    splitRightInFullscreen: !0
  })) throw new Error("Side-chat editor tab could not be opened");
}
async function hBl({
  agentRepositoryService: t,
  analyticsService: e,
  parentAgentId: n,
  presentation: i,
  creationOptions: r,
  creationMethod: s,
  hasInitialPrompt: o,
  parentSource: a,
  onCreationSettled: l
}) {
  let c = !1,
    u;
  const d = f => {
      f.kind === "succeeded" && e.trackEvent("side_chat.created", {
        method: s,
        hasInitialPrompt: o,
        parentSource: a
      }), l?.(f);
    },
    h = a === "cloud" ? {
      ...r,
      onBackgroundCreationSettled: f => {
        if (!c) {
          u = f;
          return;
        }
        d(f);
      }
    } : r,
    p = await t.createSideChat(n, h);
  if (u !== void 0 && u.kind !== "succeeded") throw d(u), p.dispose(), u.kind === "failed" ? u.error : new Error("Side-chat creation was cancelled");
  return Q$g({
    sideChatId: p.header.id,
    parentAgentId: n,
    presentation: i
  }), c = !0, a === "local" ? d({
    kind: "succeeded"
  }) : u !== void 0 && d(u), p;
}
function hOi(t) {
  return (t.fullConversationHeadersOnly?.length ?? 0) > 0 || (t.conversationState?.turns?.length ?? 0) > 0 || (t.conversationCheckpointLastUpdatedAt ?? 0) > 0;
}
function DNn(t) {
  const e = t.header.source === "cloud" && (t.conversationData.isProject === !0 || t.conversationData.conversationState?.isRootProjectConversation === !0);
  return !(t.projectRootAgentId !== void 0 || jf(t.header) || e || bxi({
    parentAgentId: t.header.subagentParentId,
    getAgentHeader: t.getAgentHeader,
    isStop: (i, r) => jf(r)
  }) !== void 0) && t.header.source !== "draft" && (t.header.source !== "cloud" || t.cloudSideChatsEnabled === !0) && t.header.isOwnedByDifferentTeamMember !== !0 && !y1(t.header) && hOi(t.conversationData);
}
async function QU0(t, e, n) {
  if (t.length === 0) return [];
  const i = await Dze(n.workspace, n.pathService).catch(() => {});
  return i === void 0 ? [] : [...t].filter(r => Dml({
    query: e,
    displayName: r.name
  })).sort((r, s) => s.timestamp - r.timestamp).slice(0, fBl).map(r => {
    const s = TIf({
      transcriptsDir: i,
      parentConversationId: n.parentConversationId,
      conversationId: r.id
    });
    return {
      id: `side-chat:${s.toString()}`,
      label: r.name,
      rawText: s.fsPath,
      type: "chat",
      menuIcon: "chat-bubble",
      description: mBl,
      lastUsedTime: r.timestamp,
      payload: {
        case: "pastChatSelection",
        agentId: r.id,
        name: r.name,
        isSideChat: !0,
        transcriptUri: EV(s.toJSON())
      }
    };
  });
}
function ZU0(t, e) {
  return [...t].filter(n => Dml({
    query: e,
    displayName: n.name
  })).sort((n, i) => i.timestamp - n.timestamp).slice(0, fBl).map(n => ({
    id: `cloud-past-chat:${n.id}`,
    label: n.name,
    rawText: n.id,
    type: "chat",
    menuIcon: "chat-bubble",
    description: mBl,
    lastUsedTime: n.timestamp,
    payload: {
      case: "pastChatSelection",
      agentId: n.id,
      name: n.name,
      isSideChat: !0
    }
  }));
}
async function JU0({
  baseItems: t,
  query: e,
  cancellationToken: n,
  scope: i,
  owns: r,
  parentConversationId: s,
  excludeConversationId: o,
  agentHeaders: a,
  workspace: l,
  pathService: c,
  cloudParent: u = !1
}) {
  const d = i === void 0 || i === "past_chats",
    h = r === void 0 || r.includes("chat");
  if (!d || !h || n.isCancellationRequested) return t;
  const p = a.filter(y => y.id !== o && y.subagentParentId === s && LAt(y)).map(y => ({
    id: y.id,
    name: y.name.value,
    timestamp: y.lastUpdatedAt.value ?? y.createdAt ?? 0
  }));
  if (p.length === 0) return t;
  const f = u ? ZU0(p, e) : await QU0(p, e, {
    workspace: l,
    pathService: c,
    parentConversationId: s
  });
  if (n.isCancellationRequested || f.length === 0) return t;
  const g = new Set(f.map(y => y.id)),
    _ = t.filter(y => !g.has(y.id)),
    b = [...f, ..._];
  return i === "past_chats" ? b.sort((y, S) => (S.lastUsedTime ?? 0) - (y.lastUsedTime ?? 0)) : b;
}
var pBl,
  Z$g,
  mBl,
  fBl,
  RR = L({
    "glass-side-chat-utils.js"() {
      "use strict";

      E(), _a(), qu(), KI(), eRn(), D4e(), xEt(), N4e(), ZB(), A2(), pBl = "glass-action-side-chat", Z$g = "glass-action-btw", mBl = "Side Chat", fBl = 12;
    }
  });
function J$g(t) {
  if (t.source === "draft") return "draft";
  switch (t.status.value) {
    case "in_progress":
      return "running";
    case "done":
      return "done";
    case "needs_attention":
      return "needs_attention";
    case "error":
      return "error";
    default:
      return t.status.value;
  }
}
var eHg = L({
  "agent-status-semantics.js"() {
    "use strict";

    E();
  }
});
function gBl(t, e = bPn) {
  const n = J$g(t);
  return n === "done" && t.hasUnreadMessages.value && e(t).status !== "merged" ? "unread_only" : n;
}