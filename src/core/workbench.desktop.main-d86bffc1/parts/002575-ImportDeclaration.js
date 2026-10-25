import { useEffect as mAt, useLayoutEffect as fJp, useRef as Fen, useState as lGy } from "./react-runtime/react/esm-index-production.js";
I();
import { useMemo as vJp, useRef as _Jp } from "./react-runtime/react/esm-index-production.js";
function uGy(e) {
  const t = vJp(() => e.join("\0"), [e]),
    n = _Jp(t),
    i = _Jp(e);
  return vJp(() => (n.current !== t && (n.current = t, i.current = e), i.current), [t, e]);
}
function Moa(e, t) {
  return {
    repository: e,
    revision: e.getCloudSubagentHeaderIdentityRevision(t)
  };
}
var dGy = class extends We {
    constructor(e) {
      super(), this.header = e;
    }
  },
  bJp = {
    fieldsById: new Map(),
    headersById: new Map(),
    loadRevision: 0,
    statusById: new Map()
  };
function yJp(e) {
  return {
    environment: e.environment.value,
    lastUpdatedAt: e.lastUpdatedAt.value,
    name: e.name.value,
    status: e.status.value,
    subtitle: e.subtitle.value,
    hasPendingInteraction: e.hasPendingInteraction?.value === !0,
    pinnedWorkerOffline: e.pinnedWorkerOffline?.value === !0
  };
}
function Doa(e, t, n) {
  const i = yJp(n);
  return {
    fieldsById: new Map(e.fieldsById).set(t, i),
    headersById: new Map(e.headersById).set(t, n),
    loadRevision: e.loadRevision + 1,
    statusById: new Map(e.statusById).set(t, i.status)
  };
}
function hGy(e, t) {
  if (!e.fieldsById.has(t) && !e.headersById.has(t) && !e.statusById.has(t)) return e;
  const n = new Map(e.fieldsById);
  n.delete(t);
  const i = new Map(e.headersById);
  i.delete(t);
  const r = new Map(e.statusById);
  return r.delete(t), {
    fieldsById: n,
    headersById: i,
    loadRevision: e.loadRevision + 1,
    statusById: r
  };
}
function pGy(e, t) {
  return e.environment === t.environment && e.lastUpdatedAt === t.lastUpdatedAt && e.name === t.name && e.status === t.status && e.subtitle === t.subtitle && e.hasPendingInteraction === t.hasPendingInteraction && e.pinnedWorkerOffline === t.pinnedWorkerOffline;
}
function mGy(e, t, n) {
  const i = cGy(38),
    r = uGy(e),
    [s, o] = lGy(bJp),
    a = Fen(void 0),
    c = Fen(void 0);
  let l;
  i[0] === Symbol.for("react.memo_cache_sentinel") ? (l = new Map(), i[0] = l) : l = i[0];
  const u = Fen(l);
  let h;
  i[1] === Symbol.for("react.memo_cache_sentinel") ? (h = new Map(), i[1] = h) : h = i[1];
  const p = Fen(h);
  let g;
  i[2] === Symbol.for("react.memo_cache_sentinel") ? (g = new Map(), i[2] = g) : g = i[2];
  const f = Fen(g),
    v = Fen(void 0);
  let b, y;
  i[3] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    const Z = new fo(),
      X = new fo();
    return a.current = Z, c.current = X, () => {
      a.current === Z && (a.current = void 0), c.current === X && (c.current = void 0), Z.dispose(), X.dispose();
    };
  }, y = [], i[3] = b, i[4] = y) : (b = i[3], y = i[4]), mAt(b, y);
  let w, E;
  i[5] !== t || i[6] !== r ? (w = () => {
    const Z = {
      service: t,
      wantedIds: new Set(r)
    };
    return v.current = Z, () => {
      v.current === Z && (v.current = void 0);
    };
  }, E = [t, r], i[5] = t, i[6] = r, i[7] = w, i[8] = E) : (w = i[7], E = i[8]), fJp(w, E);
  let x, A;
  i[9] !== t || i[10] !== n || i[11] !== r ? (x = () => {
    const Z = a.current;
    if (!t || Z === void 0) return;
    const X = new Set(r);
    for (const [K] of [...Z]) X.has(K) || Z.deleteAndDispose(K);
    for (const K of X) Z.has(K) || Z.set(K, t.subscribeToCloudSubagentHeader(K, n));
  }, A = [t, r, n], i[9] = t, i[10] = n, i[11] = r, i[12] = x, i[13] = A) : (x = i[12], A = i[13]), mAt(x, A);
  let M;
  i[14] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    const Z = a.current;
    if (Z !== void 0) return () => Z.clearAndDisposeAll();
  }, i[14] = M) : M = i[14];
  let D;
  i[15] !== t || i[16] !== n ? (D = [t, n], i[15] = t, i[16] = n, i[17] = D) : D = i[17], mAt(M, D);
  let L, O;
  i[18] !== r ? (L = () => {
    const Z = new Set(r);
    for (const X of [...p.current.keys()]) Z.has(X) || (p.current.delete(X), f.current.delete(X));
    o(X => {
      if ([...X.headersById.keys()].every(ne => Z.has(ne))) return X;
      const K = new Map([...X.fieldsById].filter(ne => {
          const [oe] = ne;
          return Z.has(oe);
        })),
        Q = new Map([...X.headersById].filter(ne => {
          const [oe] = ne;
          return Z.has(oe);
        })),
        te = new Map([...X.statusById].filter(ne => {
          const [oe] = ne;
          return Z.has(oe);
        })),
        ee = K.size === 0 && Q.size === 0 && te.size === 0 ? 0 : X.loadRevision;
      return {
        fieldsById: K,
        headersById: Q,
        loadRevision: ee,
        statusById: te
      };
    });
  }, O = [r], i[18] = r, i[19] = L, i[20] = O) : (L = i[19], O = i[20]), mAt(L, O);
  let F, H;
  i[21] !== t || i[22] !== s.headersById || i[23] !== r ? (F = () => {
    if (t) for (const Z of r) {
      const X = f.current.get(Z);
      if (X === t || (X !== void 0 && f.current.delete(Z), s.headersById.has(Z) || u.current.get(Z) === t)) continue;
      p.current.set(Z, Moa(t, Z));
      const K = t.getAgentHeader(Z);
      K !== void 0 && (f.current.delete(Z), o(Q => Q.headersById.get(Z) === K ? Q : Doa(Q, Z, K))), u.current.set(Z, t), t.ensureLoadableCloudSubagent(Z).then(() => {
        u.current.get(Z) === t && u.current.delete(Z);
        const Q = v.current;
        if (Q?.service !== t || !Q.wantedIds.has(Z)) return;
        p.current.set(Z, Moa(t, Z));
        const te = t.getAgentHeader(Z);
        te !== void 0 && f.current.delete(Z), o(ee => te === void 0 ? {
          ...ee,
          loadRevision: ee.loadRevision + 1
        } : Doa(ee, Z, te));
      }).catch(() => {
        u.current.get(Z) === t && u.current.delete(Z);
      });
    }
  }, H = [t, r, s.headersById], i[21] = t, i[22] = s.headersById, i[23] = r, i[24] = F, i[25] = H) : (F = i[24], H = i[25]), fJp(F, H);
  let B, G;
  i[26] !== t || i[27] !== r ? (B = () => {
    if (!t) return;
    const Z = new Set(r),
      X = (Q, te) => {
        const ee = p.current.get(Q),
          ne = Moa(t, Q);
        if (ee !== void 0 && ee.repository === ne.repository && ee.revision === ne.revision) return;
        p.current.set(Q, ne);
        const oe = t.getAgentHeader(Q),
          ce = f.current.get(Q) === t;
        oe === void 0 && (ce || te && ee?.repository === t) ? f.current.set(Q, t) : f.current.delete(Q), o(le => oe === void 0 ? hGy(le, Q) : le.headersById.get(Q) === oe ? le : Doa(le, Q, oe));
      },
      K = t.onDidChangeCloudSubagentHeaderIdentity(Q => {
        Z.has(Q) && X(Q, !0);
      });
    for (const Q of Z) p.current.has(Q) && X(Q, !1);
    return () => K.dispose();
  }, G = [t, r], i[26] = t, i[27] = r, i[28] = B, i[29] = G) : (B = i[28], G = i[29]), mAt(B, G);
  let j, q;
  i[30] !== t || i[31] !== s.headersById || i[32] !== r ? (j = () => {
    const Z = c.current;
    if (!t || Z === void 0) return;
    const X = new Set(r);
    for (const [K, Q] of [...Z]) {
      const te = s.headersById.get(K);
      (!X.has(K) || te === void 0 || Q.header !== te) && Z.deleteAndDispose(K);
    }
    for (const K of X) {
      const Q = s.headersById.get(K);
      if (Q === void 0 || Z.has(K)) continue;
      const te = () => {
          const ne = yJp(Q);
          o(oe => {
            const ce = oe.fieldsById.get(K);
            if (ce !== void 0 && pGy(ce, ne)) return oe;
            const le = new Map(oe.fieldsById);
            le.set(K, ne);
            const ue = ce?.status === ne.status ? oe.statusById : new Map(oe.statusById).set(K, ne.status);
            return {
              ...oe,
              fieldsById: le,
              statusById: ue
            };
          });
        },
        ee = new dGy(Q);
      ee.add(Q.environment.onChange(te)), ee.add(Q.status.onChange(te)), ee.add(Q.subtitle.onChange(te)), ee.add(Q.name.onChange(te)), ee.add(Q.lastUpdatedAt.onChange(te)), Q.hasPendingInteraction !== void 0 && ee.add(Q.hasPendingInteraction.onChange(te)), Q.pinnedWorkerOffline !== void 0 && ee.add(Q.pinnedWorkerOffline.onChange(te)), Z.set(K, ee), te();
    }
  }, q = [t, r, s.headersById], i[30] = t, i[31] = s.headersById, i[32] = r, i[33] = j, i[34] = q) : (j = i[33], q = i[34]), mAt(j, q);
  let z;
  i[35] === Symbol.for("react.memo_cache_sentinel") ? (z = () => {
    const Z = c.current;
    if (Z !== void 0) return () => Z.clearAndDisposeAll();
  }, i[35] = z) : z = i[35];
  let Y;
  return i[36] !== t ? (Y = [t], i[36] = t, i[37] = Y) : Y = i[37], mAt(z, Y), t ? s : bJp;
}
I(), bu(), a9(), d0();
import { c as gGy } from "./react-runtime/react/esm-compiler-runtime-production.js";
I(), Dir(), a9();
import { c as fGy } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as vGy, useSyncExternalStore as _Gy } from "./react-runtime/react/esm-index-production.js";
function SJp(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
  return !0;
}
function bGy(e, t) {
  return e.length !== t.length ? !1 : e.every((n, i) => n.repoPath === t[i]?.repoPath && n.repoUrl === t[i]?.repoUrl && n.activeBranchName === t[i]?.activeBranchName);
}
function yGy(e) {
  const t = e?.trackedGitRepos.value ?? [];
  return {
    repoUrls: RNe(t),
    transportRepoUrls: e?.transportRepoUrls?.value ?? [],
    activeBranchLabels: BM_(t),
    primaryActiveBranchName: Z0_(t),
    repos: t.map(n => ({
      repoPath: n.repoPath,
      repoUrl: n.repoUrl.value?.trim() || void 0,
      activeBranchName: n.activeBranchName.value?.trim() || void 0
    }))
  };
}
function kJp(e) {
  const t = fGy(4),
    n = vGy(void 0);
  let i;
  t[0] !== e ? (i = a => {
    if (!e) return SGy;
    const c = e.trackedGitRepos.onChange(a),
      l = e.transportRepoUrls?.onChange(a),
      u = NM_(e.trackedGitRepos, a);
    return () => {
      c.dispose(), l?.dispose(), u.dispose();
    };
  }, t[0] = e, t[1] = i) : i = t[1];
  const r = i;
  let s;
  t[2] !== e ? (s = () => {
    const a = yGy(e),
      c = n.current;
    return c && c.activeBranchLabels === a.activeBranchLabels && c.primaryActiveBranchName === a.primaryActiveBranchName && SJp(c.repoUrls, a.repoUrls) && SJp(c.transportRepoUrls, a.transportRepoUrls) && bGy(c.repos, a.repos) ? c : (n.current = a, a);
  }, t[2] = e, t[3] = s) : s = t[3];
  const o = s;
  return _Gy(r, o, o);
}
function SGy() {}
I(), I(), Ec(), I(), mne(), I();
import { c as kGy } from "./react-runtime/react/esm-compiler-runtime-production.js";
I(), Mn(), nt(), Tu();
var Poa = vn("glassPathService"),
  Loa = class {
    constructor(e) {
      this._pathService = e;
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
    userHome(e) {
      return this._pathService.userHome(e);
    }
    get resolvedUserHome() {
      return this._pathService.resolvedUserHome;
    }
  };
Loa = re([C(0, ql)], Loa), un(Poa, Loa, 1);
function wGy() {
  const e = kGy(2),
    t = b0(Poa);
  let n;
  e: {
    if (!t) {
      n = void 0;
      break e;
    }
    let i;
    e[0] !== t ? (i = t.userHome({
      preferLocal: !0
    }), e[0] = t, e[1] = i) : i = e[1];
    const r = i;
    n = r.fsPath || r.path;
  }
  return n;
}
I();
function CGy(e, ...t) {
  let n;
  for (const i of t) n = i;
  return e;
}
I(), ga(), ut(), Kw(), a9(), fB(), I(), I(), Yno(), I(), Rp(), Yno();
var TGy = ["desktop", "web", "mobile", "slack", "linear", "scm", "cli", "sand", "setup", "sdk", "automations", "api", "bugbot_autofix", "qabot_frontend", "local", "internal"],
  CQ = {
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
  };
function wJp(e) {
  switch (e) {
    case Rc.EDITOR:
    case Rc.GLASS:
    case Rc.CLOUD_META_AGENT:
    case Rc.MAIN_BOT:
    case Rc.AS_SUBAGENT_FROM_LOCAL:
      return "desktop";
    case Rc.SAND_CODING_SUBAGENT:
    case Rc.GROK_BOT:
      return "sand";
    case Rc.AS_SUBAGENT_FROM_CLOUD:
    case Rc.AS_SIDE_CHAT_FROM_CLOUD:
      return "internal";
    case Rc.ENVIRONMENT_SETUP_WEB:
    case Rc.ENVIRONMENT_SETUP_GLASS:
    case Rc.ENVIRONMENT_SETUP_ONBOARDING_AUTO:
      return "setup";
    case Rc.GRIND_WEB:
    case Rc.WEBSITE:
    case Rc.CLOUD_ONBOARDING_WEB:
    case Rc.CHANGE_MONITOR_ONBOARDING_WEB:
    case Rc.UNSPECIFIED:
    case void 0:
    case Rc.GRAPHITE_CHAT_WEB:
    case Rc.GRAPHITE_FULL_SELF_DRIVING:
    case Rc.FULL_SELF_DRIVING:
    case Rc.TEAMS:
    case Rc.JIRA:
      return "web";
    case Rc.IOS_APP:
      return "mobile";
    case Rc.AUTOMATIONS:
      return "automations";
    case Rc.API:
      return "api";
    case Rc.SDK:
      return "sdk";
    case Rc.CLI:
      return "cli";
    case Rc.SLACK:
      return "slack";
    case Rc.LINEAR:
      return "linear";
    case Rc.GITHUB:
    case Rc.GITLAB:
    case Rc.BITBUCKET:
    case Rc.ORIGIN:
      return "scm";
    case Rc.BUGBOT_AUTOFIX:
    case Rc.GITHUB_CI_AUTOFIX:
      return "bugbot_autofix";
    case Rc.QABOT_FRONTEND:
      return "qabot_frontend";
    case Rc.LOCAL:
      return "local";
    default:
      {
        const t = e;
        return "web";
      }
  }
}
var CyC = (() => {
    const e = Object.fromEntries(TGy.map(t => [t, []]));
    for (const t of Object.values(Rc)) typeof t == "number" && t !== Rc.UNSPECIFIED && e[wJp(t)].push(t);
    return e;
  })(),
  CJp = {
    desktop: Q$.DESKTOP,
    sand: Q$.SAND,
    web: Q$.WEB,
    mobile: Q$.MOBILE,
    slack: Q$.SLACK,
    linear: Q$.LINEAR,
    scm: Q$.SCM,
    cli: Q$.CLI,
    setup: Q$.SETUP,
    sdk: Q$.SDK,
    automations: Q$.AUTOMATIONS,
    api: Q$.API,
    bugbot_autofix: Q$.BUGBOT_AUTOFIX,
    qabot_frontend: Q$.QABOT_FRONTEND,
    local: Q$.LOCAL,
    internal: Q$.INTERNAL
  },
  TyC = new Map(Object.keys(CJp).map(e => [CJp[e], e]));
I(), Rp();
function EGy(e) {
  return e === Rc.WEBSITE || e === Rc.CLOUD_ONBOARDING_WEB || e === Rc.CHANGE_MONITOR_ONBOARDING_WEB || e === "WEBSITE" || e === "CLOUD_ONBOARDING_WEB" || e === "CHANGE_MONITOR_ONBOARDING_WEB";
}
mi(), Rp(), $$o(), I(), Sc();
var IGy = ["needs_attention", "error", "unread_only", "running", "draft", "done"],
  xGy = ["source:desktop", "source:mobile", "source:web", "source:cli", "source:sand", "source:setup", "source:slack", "source:linear", "source:scm", "source:third_party", "source:sdk", "source:api", "source:automations", "source:bugbot_autofix", "source:qabot_frontend", "source:local"],
  AGy = ["sdk", "automations", "api", "bugbot_autofix", "qabot_frontend", "local"],
  RGy = xGy.filter(e => !AGy.some(t => e === `source:${t}`)),
  MGy = "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z",
  DGy = "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z",
  PGy = ["M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z", "M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z", "M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z", "M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z"],
  hkr = {
    "source:desktop": {
      label: CQ.desktop,
      icon: "laptop"
    },
    "source:sand": {
      label: CQ.sand,
      brandIcon: {
        viewBox: q8s,
        paths: [z8s],
        fillRule: "evenodd"
      }
    },
    "source:web": {
      label: CQ.web,
      icon: "window"
    },
    "source:mobile": {
      label: CQ.mobile,
      icon: "device-mobile"
    },
    "source:slack": {
      label: CQ.slack,
      brandIcon: {
        viewBox: "0 0 127 127",
        paths: PGy
      }
    },
    "source:linear": {
      label: CQ.linear,
      brandIcon: {
        viewBox: "0 0 24 24",
        paths: [DGy]
      }
    },
    "source:scm": {
      label: CQ.scm,
      icon: "source-control"
    },
    "source:cli": {
      label: CQ.cli,
      icon: "terminal"
    },
    "source:third_party": {
      label: "Claude Code",
      brandIcon: {
        viewBox: "0 0 24 24",
        paths: [MGy],
        fillRule: "evenodd"
      }
    },
    "source:setup": {
      label: CQ.setup,
      icon: "cog"
    },
    "source:sdk": {
      label: CQ.sdk,
      icon: "brackets-curly"
    },
    "source:automations": {
      label: CQ.automations,
      icon: "robot"
    },
    "source:api": {
      label: CQ.api,
      icon: "code"
    },
    "source:bugbot_autofix": {
      label: CQ.bugbot_autofix,
      icon: "bugbot"
    },
    "source:qabot_frontend": {
      label: CQ.qabot_frontend,
      icon: "robot"
    },
    "source:local": {
      label: CQ.local,
      icon: "laptop"
    },
    "source:internal": {
      label: CQ.internal,
      icon: "server"
    }
  };
function TJp(e) {
  switch (e.source) {
    case "local":
    case "draft":
      return "source:desktop";
    case "claude-code":
      return "source:third_party";
    case "cloud":
      return OGy(e.cloudSource);
    default:
      {
        const t = e.source;
        return "source:desktop";
      }
  }
}
function LGy(e) {
  switch (e) {
    case Rc.GITHUB:
      return "GitHub";
    case Rc.GITLAB:
      return "GitLab";
    case Rc.BITBUCKET:
      return "Bitbucket";
    default:
      return hkr["source:scm"].label;
  }
}
function NGy(e) {
  const t = TJp(e);
  return t === "source:scm" ? LGy(e.cloudSource) : hkr[t].label;
}
function OGy(e) {
  return `source:${wJp(e)}`;
}
var EJp = ["git:draft", "git:open", "git:merged", "git:closed", "git:none"],
  EyC = [...IGy, ...EJp],
  FGy = ["running", "draft", "done", "needs_attention", "error", "unread_only", "cloud", "local", ...EJp, ...RGy],
  BGy = {
    workspace: !1,
    environment: "auto",
    branch: !1,
    environmentIcon: !0,
    timestamp: !0,
    source: !1,
    prState: !0
  },
  IyC = {
    groupBy: "repository",
    sortAgentsBy: "updated",
    sortGroupsBy: "manual",
    filter: {
      show: [...FGy]
    },
    subtitle: {
      ...BGy
    },
    compact: !0,
    sectionOrderByGroupBy: {},
    collapsedSectionIdsByGroupBy: {},
    removedSectionIds: []
  },
  Noa = {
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
      label: Gwn,
      placeholderContent: "",
      showsAgentSelector: !1,
      editorPanelType: "none"
    }
  },
  xyC = [Noa["new-agent"], Noa.marketplace],
  AyC = [Noa.back];
I(), Il(), lc(), fB(), D2e();
var UGy = /^tmp-[0-9a-f]{16}$/,
  IJp = "origin::";
function xJp(e) {
  return UGy.test(e);
}
function $Gy(e) {
  const t = e.trim();
  if (!t) return !1;
  const n = t.lastIndexOf("/"),
    i = n >= 0 ? t.slice(n + 1) : t;
  return xJp(i);
}
var AJp = new ug(512);
function HGy(e) {
  const t = AJp.get(e);
  if (t !== void 0) return t ?? void 0;
  const n = WGy(e);
  return AJp.set(e, n ?? null), n;
}
function WGy(e) {
  const t = ICt(e);
  if (t !== void 0) return t.name;
  const n = NFh(e)?.name;
  if (n !== void 0) return n;
  if (!e.startsWith(IJp)) return;
  const i = e.slice(IJp.length),
    r = i.lastIndexOf("/");
  if (!(r <= 0 || r === i.length - 1)) return i.slice(r + 1);
}
function Ooa(e, t) {
  switch (t) {
    case yHe.AGENT_TEMP:
      return !0;
    case yHe.STANDARD:
    case yHe.CURSOR_MARKETPLACE:
    case yHe.ORIGIN_NATIVE_CURSOR_MARKETPLACE:
      return !1;
    case yHe.UNSPECIFIED:
    case void 0:
      break;
    default:
      return t;
  }
  const n = HGy(e);
  return n !== void 0 && xJp(n);
}
I(), aT(), ga(), ut(), Kw(), I(), Mn(), nt(), di(), di();
var pkr = vn("glassWorkspaceContextService"),
  mkr = class {
    constructor(e) {
      this._workspaceContextService = e;
    }
    get vscodeService() {
      return this._workspaceContextService;
    }
    get isDisposed() {
      return this._workspaceContextService.isDisposed;
    }
    get onDidChangeWorkspaceName() {
      return this._workspaceContextService.onDidChangeWorkspaceName;
    }
    get onDidChangeWorkspaceFolders() {
      return this._workspaceContextService.onDidChangeWorkspaceFolders;
    }
    getWorkspace() {
      return this._workspaceContextService.getWorkspace();
    }
    getWorkspaceFolder(e) {
      return this._workspaceContextService.getWorkspaceFolder(e);
    }
    asRelativePath(e, t) {
      return this._workspaceContextService.asRelativePath(e, t);
    }
    resolveRelativePath(e, t) {
      return this._workspaceContextService.resolveRelativePath(e, t);
    }
    isInsideWorkspace(e) {
      return this._workspaceContextService.isInsideWorkspace(e);
    }
  };
mkr = re([C(0, ei)], mkr), un(pkr, mkr, 1), fB(), d0(), I(), aT(), hi(), Qt(), N2(), z3o(), a9(), I(), di(), fB();
function GGy(e) {
  return hp(e) ? e.uri.authority.split("+")[0] === "attached-container" : !1;
}
function jGy(e) {
  if (e.targetEnvironment.type !== "new" || e.targetEnvironment.environment.usePrivateWorker !== !0) return !1;
  if (e.targetEnvironment.environment.privateWorkspaceIdentifier !== void 0) return !0;
  const t = e.environment.value;
  return !(fee(t) || F8(t) || GGy(t));
}
function VGy(e) {
  return e.source === "cloud" && jGy(e);
}
function RJp(e) {
  if (!VGy(e)) return;
  const t = (e.targetEnvironment.type === "new" ? e.targetEnvironment.environment.privateWorkspaceIdentifier : void 0) ?? (!fee(e.environment.value) && !F8(e.environment.value) ? e.environment.value : void 0);
  if (!(t === void 0 || fee(t) || F8(t))) return t;
}
I(), d0();
function qGy(e) {
  return e.privateWorkerId?.value ?? (e.targetEnvironment.type === "new" ? e.targetEnvironment.environment.selectedPrivateWorkerId : void 0);
}
function MJp(e, t) {
  const n = qGy(e);
  return n !== void 0 && t.getAllMetadata().some(i => i.workerId?.trim() === n);
}
AYt(), Wbe(), nXh(), d0(), I(), Sc(), Su(), SF(), W1h(), pEe(), Eit(), s$e(), Jhe(), UR(), I(), A_(), Jhe(), I(), Rp(), M$e(), a9(), I(), pFo(), I(), I(), fB(), I(), M$e(), a9(), I(), Il(), aT(), hi(), ga(), qn(), Kw(), RTt(), N2(), M$e(), Wbe(), fB(), d0();
import "./react-runtime/react/esm-index-production.js";
I(), I(), RTt(), Wbe(), I(), I(), A_(), hi(), qn(), Kw(), RTt(), a9(), Wbe(), fB(), dB(), d0(), I(), A_(), hi(), voe(), AF(), di();
function DJp(e) {
  return HWt(e) !== void 0;
}
function PJp(e, t) {
  return e.scheme === ft.vscodeRemote && yR(e.authority) ? "cloud" : t;
}
function zGy(e, t) {
  const n = t?.cursorOpenSource ?? "window_open";
  if (Bph(e)) return t?.removeMode ? void 0 : {
    action: t?.addMode ? "add_folder" : "open_folder",
    source: n,
    workspaceKind: PJp(e.folderUri, "single_folder"),
    isRemote: DJp(e.folderUri)
  };
  if (!t?.addMode && !t?.removeMode && nQi(e)) return {
    action: "open_workspace",
    source: n,
    workspaceKind: PJp(e.workspaceUri, "workspace_file"),
    isRemote: DJp(e.workspaceUri)
  };
}
function KGy(e, t, n) {
  try {
    for (const i of e) {
      const r = zGy(i, t);
      r && n(r);
    }
  } catch {}
}
I(), hi(), ga(), Qt(), N2(), Wbe(), I(), t_(), I(), fm(), Su();
var YGy = "Start from scratch";
function gkr() {
  return Ho ? "This PC" : Di ? "This Mac" : "This Computer";
}
function XGy(e) {
  return hp(e) && QLe(e.uri);
}
function ZGy(e) {
  return typeof e == "object" && e !== null;
}
function fkr(e, t) {
  const n = e[t];
  return typeof n == "string" ? n : void 0;
}
function QGy(e, t) {
  const n = e[t];
  return typeof n == "boolean" ? n : void 0;
}
function JGy(e) {
  if (e === void 0) return;
  if (e.type === "new") return e.environment;
  const t = e.environment;
  if (!ZGy(t)) return;
  const n = fkr(t, "logicalEnvironmentId"),
    i = fkr(t, "logicalEnvironmentName"),
    r = fkr(t, "name"),
    s = fkr(t, "cloudTargetKey"),
    o = QGy(t, "noRepoCloud");
  if (!(n === void 0 && i === void 0 && r === void 0 && s === void 0 && o === void 0)) return {
    ...(n !== void 0 ? {
      logicalEnvironmentId: n
    } : {}),
    ...(i !== void 0 ? {
      logicalEnvironmentName: i
    } : {}),
    ...(r !== void 0 ? {
      name: r
    } : {}),
    ...(s !== void 0 ? {
      cloudTargetKey: s
    } : {}),
    ...(o !== void 0 ? {
      noRepoCloud: o
    } : {})
  };
}
function ejy(e) {
  const t = e.logicalEnvironmentName?.trim() || e.name?.trim() || void 0;
  if (!(t !== void 0 && $Gy(t))) return t;
}
function tjy(e) {
  const t = JGy(e);
  if (t !== void 0) return ejy(t);
}
var LJp = "ssh-remote+",
  Ben = "wsl+",
  njy = 512,
  gAt = new Map();
function fAt(e, t) {
  return gAt.size >= njy && gAt.delete(gAt.keys().next().value), gAt.set(e, t), t;
}
function ijy(e) {
  if (!(!/^[0-9a-fA-F]+$/.test(e) || e.length % 2 !== 0)) try {
    const t = [];
    for (let n = 0; n < e.length; n += 2) t.push(parseInt(e.substring(n, n + 2), 16));
    return String.fromCharCode(...t);
  } catch {
    return;
  }
}
function NJp(e) {
  const t = i => {
      try {
        const r = JSON.parse(i);
        return typeof r == "object" && r !== null ? r : void 0;
      } catch {
        return;
      }
    },
    n = ijy(e);
  return t(e) ?? (n ? t(n) : void 0);
}
function rjy(e, t) {
  const n = NJp(e);
  if (n) for (const i of t) {
    const r = n[i];
    if (typeof r == "string" && r) return r;
  }
}
function sjy(e) {
  const t = NJp(e);
  if (!t) return;
  const n = typeof t.hostName == "string" && t.hostName || typeof t.host == "string" && t.host;
  if (!n) return;
  const i = t.port,
    r = typeof i == "string" ? i.trim() : void 0,
    s = typeof i == "number" && Number.isInteger(i) && i > 0 ? String(i) : r !== void 0 && /^[0-9]+$/.test(r) && Number(r) > 0 ? r : void 0,
    o = s ? `${n}:${s}` : n,
    a = typeof t.user == "string" ? t.user : void 0;
  return a ? `${a}@${o}` : o;
}
function ojy(e) {
  if (!e.includes("%")) return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function OJp(e) {
  const t = ojy(e);
  return (sjy(t) ?? t).trim() || void 0;
}
function FJp(e) {
  if (!e) return;
  const t = e.indexOf(LJp);
  if (t < 0) return;
  const n = e.slice(t + LJp.length);
  if (n) return OJp(n);
}
function ajy(e) {
  if (!e.startsWith(Ben) && !e.includes(`@${Ben}`)) return;
  const t = e.indexOf(Ben);
  if (t < 0) return;
  const n = e.slice(t + Ben.length),
    i = n.indexOf("@");
  return (i >= 0 ? n.slice(0, i) : n).trim() || void 0;
}
function cjy(e) {
  const t = OJp(e) ?? e,
    n = t.lastIndexOf("@");
  return n >= 0 ? t.substring(n + 1) : t;
}
function ljy(e) {
  const t = rjy(e, ["containerName", "localDocker", "volumeName"]);
  if (t) {
    if (t.startsWith("/") || t.includes("/")) {
      const n = t.split("/").filter(Boolean);
      return n[n.length - 1] || t;
    }
    return t;
  }
  return e.length > 20 ? `${e.substring(0, 20)}...` : e;
}
function sVn(e) {
  const t = e?.trim() ?? "",
    n = gAt.get(t);
  if (n !== void 0) return gAt.delete(t), gAt.set(t, n), n;
  if (!t) return fAt(t, {
    type: "local"
  });
  const i = yR(t);
  if (i) return fAt(t, {
    type: "background-agent",
    bcId: i
  });
  if (t.startsWith("dev-container+")) {
    const o = t.substring(14),
      a = ljy(o);
    return fAt(t, {
      type: "dev-container",
      name: a
    });
  }
  const r = ajy(t);
  if (r !== void 0) return fAt(t, {
    type: "remote-wsl",
    host: r
  });
  if (t.startsWith(Ben) || t.includes(`@${Ben}`)) return fAt(t, {
    type: "remote-wsl",
    host: "WSL"
  });
  const s = FJp(t);
  if (s) {
    const o = cjy(s);
    return fAt(t, {
      type: "remote-ssh",
      host: o
    });
  }
  return fAt(t, {
    type: "remote-ssh",
    host: t
  });
}
function ujy(e) {
  let t;
  if (hp(e) ? t = e.uri : mk(e) && (t = e.configPath), !t || t.scheme !== ft.vscodeRemote) return !1;
  const n = t.authority;
  return yR(n) || n.startsWith("dev-container+") ? !1 : FJp(n) !== void 0;
}
I(), hi(), I();
var djy = "No Repo",
  LyC = {
    type: "workspace",
    id: `workspace:${p$.id}`,
    name: djy,
    workspaceIdentifier: p$
  },
  NyC = {
    type: "workspace",
    id: `workspace:${p$.id}`,
    name: YGy,
    workspaceIdentifier: p$
  },
  BJp = "display-waves",
  Foa = "laptop",
  OyC = 5 * 6e4;
I(), Il(), Kw(), AYt(), I(), hi(), Qt(), j5n();
function hjy(e, t) {
  return XGy(e) || t?.type === "worktree";
}
function UJp(e) {
  return hjy(e.environment.value, e.location?.value);
}
I(), I(), cit(), cit();
function pjy(e) {
  return e.targetEnvironment.type === "new" && e.targetEnvironment.environment.usePrivateWorker === !0;
}
function Boa(e) {
  if (e.source !== "cloud" || e.targetEnvironment.type !== "new") return !1;
  const t = e.targetEnvironment.environment;
  return t.usePrivateWorker === !0 && b9n(t) === void 0;
}
I(), a9(), d0();
function Uoa(e, t) {
  if (e?.environment !== void 0 && !(e.targetEnvironment.type === "existing" && !$oa(e.environment.value) && !$oa(e.targetEnvironment.environment))) return HJp({
    header: e,
    isRemote: !!Jte(t, e.environment.value),
    workspaceMetadataService: t
  }).icon ?? Foa;
}
function mjy(e, t) {
  return e !== void 0 && t !== void 0 && e !== t;
}
function gjy(e, t, n) {
  const i = Uoa(e, n),
    r = Uoa(t, n);
  return mjy(i, r) ? i : void 0;
}
function fjy(e) {
  if (e.placement !== "same_vm") return e.placement === "new_vm" ? (e.childHeader === void 0 ? void 0 : Uoa(e.childHeader, e.workspaceMetadataService)) ?? "cloud" : e.childHeader === void 0 ? void 0 : gjy(e.childHeader, e.rootHeader, e.workspaceMetadataService);
}
function $oa(e) {
  return hp(e) || mk(e);
}
function vjy(e) {
  const t = e.targetEnvironment.type === "new" ? b9n(e.targetEnvironment.environment) : void 0;
  return t !== void 0 ? `Pool: ${t}` : $Jp(e).qualifierSuffix;
}
function $Jp(e) {
  return Boa(e) ? {
    inlineLabel: "Remote Control",
    tooltip: "Remote Control Agent",
    qualifierSuffix: "Remote Control"
  } : {
    inlineLabel: "Self-hosted",
    tooltip: "Self-hosted Agent",
    qualifierSuffix: "Self-hosted"
  };
}
function HJp(e) {
  const t = _jy(e);
  return e.forProjectSidebarRow === !0 ? t.icon === "cloud" ? {
    ...t,
    icon: void 0
  } : t : e.showLocalEnvironmentIcon === !0 && t.icon === void 0 && e.header.source !== "claude-code" ? {
    ...t,
    icon: Foa
  } : t;
}
function _jy(e) {
  if (e.header.targetEnvironment.type === "new" && e.header.targetEnvironment.environment.usePrivateWorker === !0) {
    const t = e.header.targetEnvironment.environment.privateWorkspaceIdentifier ?? (F8(e.header.environment.value) ? void 0 : e.header.environment.value),
      n = t !== void 0 ? sVn(Jte(e.workspaceMetadataService, t)) : void 0;
    if (e.privateWorkerDisplay === "workspace" && t !== void 0) return n?.type === "remote-ssh" ? {
      icon: "server",
      tooltip: n.host,
      inlineLabel: n.host
    } : n?.type === "remote-wsl" || n?.type === "dev-container" ? {
      icon: "server",
      tooltip: "Remote"
    } : {
      icon: void 0,
      tooltip: gkr()
    };
    const i = $Jp(e.header);
    if (Boa(e.header) && (n === void 0 || n.type === "local")) return {
      icon: BJp,
      tooltip: i.tooltip
    };
    if (n === void 0) return {
      icon: "device-desktop",
      tooltip: i.tooltip,
      inlineLabel: i.inlineLabel
    };
    const r = n.type === "local" ? "device-desktop" : bjy(n),
      s = n.type === "remote-ssh" || n.type === "remote-wsl" ? `${n.host} (${i.qualifierSuffix})` : n.type === "dev-container" ? `${n.name} (${i.qualifierSuffix})` : i.inlineLabel;
    return {
      icon: r,
      tooltip: s,
      inlineLabel: s
    };
  }
  if (UJp(e.header)) return {
    icon: "fork",
    tooltip: "Worktree"
  };
  if (e.header.source === "claude-code") return {
    icon: void 0,
    tooltip: "Claude Code"
  };
  if (F8(e.header.environment.value) || e.header.source === "cloud" && !$oa(e.header.environment.value)) return {
    icon: "cloud",
    tooltip: "Cloud Agent"
  };
  if (e.isRemote) {
    const t = e.header.environment.value ? sVn(Jte(e.workspaceMetadataService, e.header.environment.value)) : void 0,
      n = t?.type === "remote-ssh" ? t.host : void 0;
    return {
      icon: "server",
      tooltip: n ?? "Remote",
      inlineLabel: n
    };
  }
  return {
    icon: void 0,
    tooltip: gkr()
  };
}
function bjy(e) {
  return e.type === "remote-ssh" || e.type === "remote-wsl" || e.type === "dev-container" ? "server" : Foa;
}
var yjy = {
  getMetadata: () => {}
};
function WJp(e, t) {
  return t ? Let(e, t) : e;
}
function GJp(e, t, n) {
  const i = t.trim();
  i.length !== 0 && e.push({
    id: "folder",
    icon: "folder",
    text: WJp(i, n),
    copyText: i,
    secondaryText: k("glass.agentMetadataTooltip.local", "Local")
  });
}
function Sjy(e) {
  if (!e?.trim()) return !1;
  const {
    type: t
  } = sVn(e);
  return t === "remote-ssh" || t === "remote-wsl" || t === "dev-container";
}
function kjy(e) {
  if (!hp(e)) return;
  const t = e.uri.fsPath || e.uri.path;
  return t && du(t) || void 0;
}