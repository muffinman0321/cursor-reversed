function ppC(t) {
  if (t === void 0) return new Map();
  try {
    const e = JSON.parse(t);
    if (typeof e != "object" || e === null || !("projects" in e) || !Array.isArray(e.projects)) return new Map();
    const n = new Map();
    for (const i of e.projects) if (!(typeof i != "object" || i === null || !("parentAgentId" in i) || typeof i.parentAgentId != "string" || i.parentAgentId.trim().length === 0 || !("subagentIds" in i)) && (n.set(i.parentAgentId, hpC(i.subagentIds, whc)), n.size >= khc)) break;
    return n;
  } catch {
    return new Map();
  }
}
function n6s({
  glassProjectsEnabled: t,
  isProjectAgent: e,
  openStateService: n,
  parentAgentId: i,
  subagentId: r
}) {
  !t || !e || n.open({
    parentAgentId: i,
    subagentId: r
  });
}
var khc,
  whc,
  i6s,
  vee,
  Chc,
  Thc,
  r6s,
  s6s,
  xce = L({
    "glass-project-subagent-open-state-service.js"() {
      "use strict";

      E(), ho(), qt(), Ve(), Un(), kt(), F_(), fu(), khc = 32, whc = 100, i6s = [], vee = gl("glassProjectSubagentOpenStateService"), Chc = gl("glassAgentSubagentOpenStateService"), Thc = class extends at {
        constructor(t, e) {
          super(), this.storageService = t, this.storageKey = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.openIdsByParentAgentId = new Map(this.readPersistedState());
          const n = t.onDidChangeValue(qo.APPLICATION, e, this._store);
          this._register(n(() => this.replaceOpenState(this.readPersistedState())));
        }
        getOpenSubagentIds(t) {
          return this.openIdsByParentAgentId.get(t) ?? i6s;
        }
        open({
          parentAgentId: t,
          subagentId: e
        }) {
          const n = new Map(this.readPersistedState()),
            i = n.get(t) ?? i6s;
          if (i.includes(e)) {
            n.delete(t), n.set(t, i), this.persist(n), this.replaceOpenState(n);
            return;
          }
          for (n.delete(t), n.set(t, [...i, e].slice(-whc)); n.size > khc;) {
            const r = n.keys().next().value;
            if (r === void 0) break;
            n.delete(r);
          }
          this.persist(n), this.replaceOpenState(n);
        }
        close({
          parentAgentId: t,
          subagentId: e
        }) {
          const n = new Map(this.readPersistedState()),
            i = n.get(t) ?? i6s;
          if (!i.includes(e)) {
            this.replaceOpenState(n);
            return;
          }
          const r = i.filter(s => s !== e);
          r.length === 0 ? n.delete(t) : n.set(t, r), this.persist(n), this.replaceOpenState(n);
        }
        readPersistedState() {
          return ppC(this.storageService.get(this.storageKey, qo.APPLICATION));
        }
        replaceOpenState(t) {
          const e = new Set([...this.openIdsByParentAgentId.keys(), ...t.keys()]);
          for (const n of e) {
            const i = this.openIdsByParentAgentId.get(n),
              r = t.get(n);
            dm(i, r) || (r === void 0 ? this.openIdsByParentAgentId.delete(n) : this.openIdsByParentAgentId.set(n, r), this._onDidChange.fire({
              parentAgentId: n
            }));
          }
        }
        persist(t) {
          const e = {
            projects: Array.from(t, ([n, i]) => ({
              parentAgentId: n,
              subagentIds: i
            }))
          };
          this.storageService.store(this.storageKey, JSON.stringify(e), qo.APPLICATION, qg.MACHINE);
        }
      }, r6s = class extends Thc {
        constructor(t) {
          super(t, Uh.PROJECT_SUBAGENT_OPEN_STATE);
        }
      }, r6s = Ae([F(0, Vu)], r6s), s6s = class extends Thc {
        constructor(t) {
          super(t, Uh.AGENT_SUBAGENT_OPEN_STATE);
        }
      }, s6s = Ae([F(0, Vu)], s6s), Cn(vee, r6s, 1, 1), Cn(Chc, s6s, 1, 1);
    }
  }),
  o6s = L({
    "use-cloud-subagent-header-revision.react.js"() {
      "use strict";

      E(), R$g();
    }
  });
function PYe(t) {
  return {
    subscribe: (e, n) => {
      const i = t(e);
      return i ? [i.onChange(n)] : [];
    },
    read: e => t(e)?.value
  };
}
function mpC(t, e) {
  return Ehc.flatMap(n => n.subscribe(t, e));
}
var OYv,
  FYv,
  BYv,
  Ehc,
  UYv = L({
    "sidebar-projection-invalidation.js"() {
      "use strict";

      E(), vb(), eme(), OYv = {
        subscribe: (t, e) => [ni0(t.trackedGitRepos, e)],
        read: t => [Fk(t.trackedGitRepos.value).join("\0"), t.trackedGitRepos.value.map(e => e.activeBranchName.value ?? "").join("\0")].join("")
      }, FYv = 6e4, BYv = {
        subscribe: (t, e) => [t.lastUpdatedAt.onChange(e)],
        read: t => Math.floor(t.lastUpdatedAt.value / FYv)
      }, Ehc = [PYe(t => t.isArchived), PYe(t => t.status), PYe(t => t.environment), PYe(t => t.hasUnreadMessages), PYe(t => t.prUrl), PYe(t => t.isProject), PYe(t => t.sharedProjectRootId), OYv, BYv, PYe(t => t.location), PYe(t => t.privateWorkerId), PYe(t => t.privateWorkerDisplayName)];
    }
  });
function fpC(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n],
      r = e[n];
    if (i.source !== r.source || i.branchName !== r.branchName || i.lastInteractionAt !== r.lastInteractionAt) return !1;
  }
  return !0;
}
function gpC(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n],
      r = e[n];
    if (i.source !== r.source || i.repoPath !== r.repoPath || i.repoUrlSource !== r.repoUrlSource || i.repoUrl !== r.repoUrl || i.activeBranchSource !== r.activeBranchSource || i.activeBranch !== r.activeBranch || i.branchesSource !== r.branchesSource || i.branchesValue !== r.branchesValue || !fpC(i.branches, r.branches)) return !1;
  }
  return !0;
}
function vpC(t, e) {
  return !(t instanceof a6s) || !(e instanceof a6s) ? !1 : t.source === e.source && t.value === e.value && gpC(t.repositories, e.repositories);
}
function MYe(t, ...e) {
  return RCs(t, ...e);
}
function _pC(t) {
  return R9i(t, Ehc);
}
function jYv(t) {
  return R9i(t, WYv);
}
function bpC(t) {
  return R9i(t, GYv);
}
function ypC(t) {
  return R9i(t, qYv);
}
var Ihc,
  $Yv,
  xhc,
  Ahc,
  a6s,
  HYv,
  SpC,
  kpC,
  wpC,
  CpC,
  WYv,
  GYv,
  qYv,
  QDe = L({
    "use-header-fields.react.js"() {
      "use strict";

      E(), eme(), vb(), frc(), UYv(), PCs(), frc(), Ihc = "\0", $Yv = "", xhc = {
        subscribe: (t, e) => [t.trackedGitRepos.onChange(e), kvl(t.trackedGitRepos, e)],
        read: t => Fk(t.trackedGitRepos.value).join(Ihc)
      }, Ahc = {
        subscribe: (t, e) => [t.trackedGitRepos.onChange(e), VKt(t.trackedGitRepos, e)],
        read: t => {
          const e = t.trackedGitRepos.value;
          return Fk(e).join(Ihc) + $Yv + SRi(e);
        }
      }, a6s = class {
        constructor(t) {
          this.source = t.trackedGitRepos, this.value = t.trackedGitRepos.value, this.repositories = this.value.map(e => {
            const n = e.branches.value;
            return {
              source: e,
              repoPath: e.repoPath,
              repoUrlSource: e.repoUrl,
              repoUrl: e.repoUrl.value,
              activeBranchSource: e.activeBranchName,
              activeBranch: e.activeBranchName.value,
              branchesSource: e.branches,
              branchesValue: n,
              branches: n.map(i => ({
                source: i,
                branchName: i.branchName,
                lastInteractionAt: i.lastInteractionAt
              }))
            };
          });
        }
      }, HYv = {
        subscribe: (t, e) => [t.trackedGitRepos.onChange(e), VKt(t.trackedGitRepos, e)],
        read: t => new a6s(t),
        isEqual: vpC
      }, SpC = [wL(t => t.isArchived), wL(t => t.status), wL(t => t.environment), wL(t => t.hasUnreadMessages), wL(t => t.prUrl), Ahc, wL(t => t.lastUpdatedAt)], kpC = [wL(t => t.status), wL(t => t.hasUnreadMessages), wL(t => t.environment), xhc, wL(t => t.lastUpdatedAt), wL(t => t.location)], wpC = [wL(t => t.environment), xhc, wL(t => t.lastUpdatedAt)], CpC = [wL(t => t.name), wL(t => t.lastUpdatedAt)], WYv = [wL(t => t.isArchived), wL(t => t.isProject), wL(t => t.sharedProjectRootId), wL(t => t.name), wL(t => t.status), wL(t => t.lastUpdatedAt), wL(t => t.hasUnreadMessages), wL(t => t.prUrl), wL(t => t.environment), Ahc], GYv = [wL(t => t.name), wL(t => t.environment), HYv, wL(t => t.lastUpdatedAt)], qYv = [wL(t => t.lastUpdatedAt)];
    }
  });
import { c as bEe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as TpC, useSyncExternalStore as Rhc } from "./react-runtime/react/esm-index-production.js";
function EpC(t, e) {
  if (t === void 0 || jf(t)) return t !== void 0;
  let n = t.subagentParentId?.trim();
  const i = new Set();
  for (let r = 0; n && r < tRn; r++) {
    if (i.has(n)) return !1;
    i.add(n);
    const s = e(n);
    if (s === void 0) return !1;
    if (jf(s)) return !0;
    n = s.subagentParentId?.trim();
  }
  return !1;
}
function Phc() {
  const t = bEe(5),
    e = jh(fb),
    n = jh(ts);
  let i;
  t[0] !== e ? (i = () => typeof e?.isProjectsEnabledForTeam == "function" ? e.isProjectsEnabledForTeam() : !0, t[0] = e, t[1] = i) : i = t[1];
  const r = i;
  let s;
  return t[2] !== e || t[3] !== n ? (s = a => {
    const l = new Pt();
    return e !== void 0 && typeof e.onDidChange == "function" && l.add(e.onDidChange(a)), n !== void 0 && (typeof n.addLoginChangedListener == "function" && (n.addLoginChangedListener(a), l.add(On(() => {
      typeof n.removeLoginChangedListener == "function" && n.removeLoginChangedListener(a);
    }))), typeof n.onDidChangeTeamIds == "function" && l.add(n.onDidChangeTeamIds(a)), typeof n.onDidChangeActiveTeamId == "function" && l.add(n.onDidChangeActiveTeamId(a))), () => l.dispose();
  }, t[2] = e, t[3] = n, t[4] = s) : s = t[4], Rhc(s, r, r);
}
function ZDe() {
  return Phc();
}
function IpC() {
  const t = ZDe(),
    e = _l(POi);
  return t && e;
}
function l6s() {
  const t = ZDe(),
    e = VKv(),
    n = t7e();
  return t && e && !n;
}
function iPt(t) {
  const e = bEe(3),
    n = Gm(t?.isProject);
  let i;
  return e[0] !== t || e[1] !== n ? (i = n === !0 && t !== void 0 && jf(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
function zYv(t) {
  const e = bEe(3),
    n = Gm(t?.isProject);
  let i;
  return e[0] !== t || e[1] !== n ? (i = n === !0 && t !== void 0 && _xi(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
function xpC(t, e, n, i) {
  const r = bEe(8),
    s = iPt(t);
  let o;
  r[0] !== i || r[1] !== e || r[2] !== t?.subagentParentId || r[3] !== n ? (o = d => {
    const h = [];
    let p = [];
    const f = new Set();
    let g = !1;
    const _ = () => {
      for (const S of p) S.dispose();
      p = [];
      const b = new Set();
      let y = t?.subagentParentId?.trim();
      for (let S = 0; y && S < tRn && !b.has(y); S++) {
        b.add(y);
        const k = e(y);
        if (k === void 0) {
          if (i !== void 0 && !f.has(y)) {
            const w = y;
            f.add(w), i(w).then(() => {
              g || (_(), d());
            }, ApC);
          }
          break;
        }
        k.isProject !== void 0 && p.push(k.isProject.onChange(d)), y = k.subagentParentId?.trim();
      }
    };
    if (_(), n !== void 0) {
      const b = n(() => {
        _(), d();
      });
      h.push({
        dispose: b
      });
    }
    return () => {
      g = !0;
      for (const b of p) b.dispose();
      for (const b of h) b.dispose();
    };
  }, r[0] = i, r[1] = e, r[2] = t?.subagentParentId, r[3] = n, r[4] = o) : o = r[4];
  const a = o;
  let l;
  r[5] !== e || r[6] !== t ? (l = () => EpC(t, e), r[5] = e, r[6] = t, r[7] = l) : l = r[7];
  const c = l,
    u = Rhc(a, c, c);
  return s || u;
}
function ApC() {}
function dFn(t) {
  const e = bEe(6),
    n = Qe(oa);
  let i;
  e[0] !== n ? (i = c => n.getAgentHeader(c), e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n ? (s = c => {
    const u = n.onDidLoadAgent(() => {
        c();
      }),
      d = n.agents.onChange(() => {
        c();
      });
    return () => {
      u.dispose(), d.dispose();
    };
  }, e[2] = n, e[3] = s) : s = e[3];
  const o = s;
  let a;
  return e[4] !== n ? (a = c => n.ensureLoadableCloudSubagent(c), e[4] = n, e[5] = a) : a = e[5], xpC(t, r, o, a);
}
function VYv(t) {
  return zl(t?.composerDataHandle, RpC);
}
function RpC(t) {
  return Vgl(t?.data);
}
function KYv(t) {
  const e = bEe(3),
    n = Qe(vee);
  let i;
  return e[0] !== n || e[1] !== t ? (i = {
    openStateService: n,
    parentAgentId: t
  }, e[0] = n, e[1] = t, e[2] = i) : i = e[2], YYv(i);
}
function YYv(t) {
  const e = bEe(6),
    {
      openStateService: n,
      parentAgentId: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = l => {
    const c = n.onDidChange(u => {
      u.parentAgentId === i && l();
    });
    return () => c.dispose();
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  const s = r;
  let o;
  e[3] !== n || e[4] !== i ? (o = () => i === void 0 ? rPt : n.getOpenSubagentIds(i), e[3] = n, e[4] = i, e[5] = o) : o = e[5];
  const a = o;
  return Rhc(s, a, a);
}
function XYv(t) {
  const e = bEe(6),
    n = jh(BC),
    r = Gm(t?.isProject) === !0 && t !== void 0 && jf(t) ? t.id : void 0;
  let s;
  e[0] !== n || e[1] !== r ? (s = c => {
    const u = r === void 0 || n === void 0 ? void 0 : n.subscribeToProjectWorkerMembership(r, c);
    return () => u?.dispose();
  }, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  return e[3] !== n || e[4] !== r ? (a = () => r === void 0 || n === void 0 ? void 0 : n.getProjectWorkerMembership(r), e[3] = n, e[4] = r, e[5] = a) : a = e[5], VO(o, a, tv0);
}
function PpC(t) {
  return XYv(t)?.workerIds ?? rPt;
}
function QYv(t) {
  const e = bEe(8),
    n = PpC(t?.header),
    i = t?.header.conversationState;
  let r;
  e[0] !== i ? (r = h => {
    const p = i?.onChange(h);
    return () => p?.dispose();
  }, e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== i?.value ? (o = () => ROi({
    conversationState: i?.value,
    subagentComposerIds: void 0
  }), e[2] = i?.value, e[3] = o) : o = e[3];
  const l = VO(s, o),
    c = zl(t?.composerDataHandle, MpC);
  let u;
  e[4] !== c || e[5] !== l || e[6] !== n ? (u = [...new Set([...l, ...(c ?? []), ...n])].sort(), e[4] = c, e[5] = l, e[6] = n, e[7] = u) : u = e[7];
  const d = u;
  return d.length === 0 ? rPt : d;
}
function MpC(t) {
  return ROi({
    conversationState: void 0,
    subagentComposerIds: t?.data.subagentComposerIds
  });
}
function ZYv(t, e, n, i) {
  const r = bEe(5),
    s = QYv(t),
    o = Mhc(s, i),
    a = sZt(o, o.length > 0 ? n : void 0, "header");
  let l;
  return r[0] !== e || r[1] !== a.headersById || r[2] !== s || r[3] !== o ? (l = {
    allAgentHeaders: e,
    discoveredCloudSubagentIds: s,
    headersById: a.headersById,
    hydratedIds: o
  }, r[0] = e, r[1] = a.headersById, r[2] = s, r[3] = o, r[4] = l) : l = r[4], eXv(l);
}
function JYv(t, e, n, i) {
  const r = bEe(5),
    s = t?.header.id,
    o = QYv(t),
    a = Mhc(i),
    [l, c] = TpC(rPt),
    u = Mhc(a, l),
    d = sZt(u, u.length > 0 ? n : void 0, "header"),
    h = DpC({
      openIds: a,
      parentAgentId: s,
      getHeader: f => d.headersById.get(f) ?? e.find(g => g.id === f)
    });
  dm(l, h) || c(h);
  let p;
  return r[0] !== e || r[1] !== d.headersById || r[2] !== o || r[3] !== u ? (p = {
    allAgentHeaders: e,
    discoveredCloudSubagentIds: o,
    headersById: d.headersById,
    hydratedIds: u
  }, r[0] = e, r[1] = d.headersById, r[2] = o, r[3] = u, r[4] = p) : p = r[4], eXv(p);
}
function DpC({
  openIds: t,
  parentAgentId: e,
  getHeader: n
}) {
  const i = new Set(t),
    r = new Set();
  for (const s of t) {
    let o = n(s)?.subagentParentId?.trim();
    for (let a = 0; o && a < tRn && !(o === e || i.has(o) || r.has(o)); a++) r.add(o), o = n(o)?.subagentParentId?.trim();
  }
  return r.size === 0 ? rPt : [...r].sort();
}
function Mhc(t, e) {
  const n = bEe(3),
    i = e === void 0 ? rPt : e;
  let r;
  n[0] !== t || n[1] !== i ? (r = ROi({
    conversationState: void 0,
    subagentComposerIds: void 0,
    additionalAgentIds: [...t, ...i]
  }), n[0] = t, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  return s.length === 0 ? rPt : s;
}
function eXv(t) {
  const e = bEe(14),
    {
      allAgentHeaders: n,
      discoveredCloudSubagentIds: i,
      headersById: r,
      hydratedIds: s
    } = t;
  let o;
  e[0] !== r ? (o = f => r.get(f), e[0] = r, e[1] = o) : o = e[1];
  let a;
  e[2] !== n || e[3] !== s || e[4] !== o ? (a = MWg(n, s, o), e[2] = n, e[3] = s, e[4] = o, e[5] = a) : a = e[5];
  const {
    headers: l,
    appendedIds: c
  } = a;
  let u;
  e[6] !== c || e[7] !== i ? (u = i.length === 0 && c.length === 0 ? tXv : new Set([...i, ...c]), e[6] = c, e[7] = i, e[8] = u) : u = e[8];
  const d = u,
    h = P9i(l);
  let p;
  return e[9] !== d || e[10] !== i || e[11] !== h || e[12] !== l ? (p = MYe({
    headers: [...l],
    cloudSubagentIdSet: d,
    discoveredCloudSubagentIds: i
  }, h), e[9] = d, e[10] = i, e[11] = h, e[12] = l, e[13] = p) : p = e[13], p;
}
var rPt,
  tXv,
  IL = L({
    "use-project-agents.react.js"() {
      "use strict";

      E(), ho(), Ve(), BKt(), ul(), vT(), Jy(), Rs(), N0l(), xce(), Fb(), n7e(), o6s(), pu(), QDe(), kd(), i7e(), Yn(), zf(), YG(), rPt = [], tXv = new Set();
    }
  });
import { c as nXv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as NpC, useContext as iXv, useEffect as LpC } from "./react-runtime/react/esm-index-production.js";
function rXv(t) {
  const e = nXv(3),
    n = iXv(O7i);
  let i;
  return e[0] !== n || e[1] !== t ? (i = () => t() || n(), e[0] = n, e[1] = t, e[2] = i) : i = e[2], i;
}
function OpC(t, e, n, i, r, s) {
  const o = nXv(10),
    a = n === void 0 ? Ut : n,
    l = r === void 0 ? !0 : r,
    c = Qe(Sb),
    u = iXv(O7i);
  let d, h;
  o[0] !== c || o[1] !== e || o[2] !== l || o[3] !== s || o[4] !== u || o[5] !== t || o[6] !== a || o[7] !== i ? (d = () => {
    if (!l) return;
    const p = vhC({
      getPromptInput: () => t.current,
      isEditorPanelFocused: () => e.current,
      isActiveElementInScope: s ? f => {
        const g = s.current;
        return g !== null && f !== null && g.contains(f);
      } : void 0,
      isPromptHidden: u,
      targetWindow: a,
      readClipboardText: () => c.readText(),
      tryHandlePasteShortcut: i
    });
    return a.addEventListener("keydown", p), () => a.removeEventListener("keydown", p);
  }, h = [t, e, c, a, i, l, s, u], o[0] = c, o[1] = e, o[2] = l, o[3] = s, o[4] = u, o[5] = t, o[6] = a, o[7] = i, o[8] = d, o[9] = h) : (d = o[8], h = o[9]), LpC(d, h);
}
var O7i,
  Dhc = L({
    "use-prompt-focus-on-type.react.js"() {
      "use strict";

      E(), Ns(), S1(), hhc(), Yn(), O7i = NpC(() => !1);
    }
  });
import { c as FpC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as F7i } from "./react-runtime/react/esm-index-production.js";
function c6s(t, e, n) {
  n.current = !0;
  const r = e.split(`
`).map(s => s.length > 0 ? {
    type: "paragraph",
    content: [{
      type: "text",
      text: s
    }]
  } : {
    type: "paragraph"
  });
  lOa(t, {
    type: "doc",
    content: r
  }), t.commands.focus("end"), n.current = !1;
}
function BpC(t, e) {
  const n = FpC(19),
    i = Qe(Ql),
    r = Qe(no),
    s = F7i(-1),
    o = F7i("");
  let a;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (a = [], n[0] = a) : a = n[0];
  const l = F7i(a),
    c = F7i(!1),
    u = F7i(0);
  let d;
  n[1] !== t ? (d = () => t.current?.editor ?? null, n[1] = t, n[2] = d) : d = n[2];
  const h = d;
  let p;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
    u.current = u.current + 1, s.current = -1, o.current = "", l.current = [];
  }, n[3] = p) : p = n[3];
  const f = p;
  let g;
  n[4] !== e?.composerDataHandle || n[5] !== i || n[6] !== r || n[7] !== h || n[8] !== t ? (g = () => {
    const A = h();
    if (!A) return !1;
    if (s.current === -1) {
      const P = u.current + 1;
      return u.current = P, o.current = t.current?.getText() ?? "", (async () => {
        const M = await oNg({
            composerDataHandle: e?.composerDataHandle,
            composerDataService: r
          }),
          N = M.length > 0 ? M : i.getPreviousPrompts(cAt.COMPOSER);
        if (u.current !== P || N.length === 0) return;
        const O = h();
        O && (l.current = [...N].reverse(), s.current = 0, c6s(O, l.current[s.current], c));
      })(), !0;
    } else if (s.current < l.current.length - 1) s.current = s.current + 1;else return !0;
    return c6s(A, l.current[s.current], c), !0;
  }, n[4] = e?.composerDataHandle, n[5] = i, n[6] = r, n[7] = h, n[8] = t, n[9] = g) : g = n[9];
  const _ = g;
  let b;
  n[10] !== h ? (b = () => {
    const A = h();
    if (!A || s.current === -1) return !1;
    if (s.current > 0) s.current = s.current - 1, c6s(A, l.current[s.current], c);else {
      const P = o.current;
      f(), c6s(A, P, c);
    }
    return !0;
  }, n[10] = h, n[11] = b) : b = n[11];
  const y = b;
  let S;
  n[12] === Symbol.for("react.memo_cache_sentinel") ? (S = () => {
    c.current || s.current !== -1 && f();
  }, n[12] = S) : S = n[12];
  const k = S;
  let w;
  n[13] !== i ? (w = A => {
    f(), i.addToPromptHistory({
      prompt: A,
      commandType: cAt.COMPOSER
    });
  }, n[13] = i, n[14] = w) : w = n[14];
  const T = w;
  let I;
  return n[15] !== y || n[16] !== _ || n[17] !== T ? (I = {
    onCtrlAltArrowUp: _,
    onCtrlAltArrowDown: y,
    handleContentChange: k,
    recordPrompt: T
  }, n[15] = y, n[16] = _, n[17] = T, n[18] = I) : I = n[18], I;
}
var UpC = L({
  "use-prompt-history.react.js"() {
    "use strict";

    E(), Rt(), Hl(), lNg(), jc(), Tks(), Yn();
  }
});
function sXv(t, e) {
  return Math.max(0, e - t.startedAtMs);
}
var B7i,
  oXv,
  U7i = L({
    "menu-access-context-service.js"() {
      "use strict";

      E(), Un(), kt(), B7i = gl("menuAccessContextService"), oXv = class {
        constructor() {
          this.canArmWindowInitialContext = !0, this.pendingContexts = new Map();
        }
        armWindowInitialContext(t, e) {
          if (!this.canArmWindowInitialContext) return;
          this.canArmWindowInitialContext = !1;
          const n = {
            accessContext: "window_initial",
            startedAtMs: e
          };
          return this.initialContext = {
            targetId: t,
            snapshot: n,
            unclaimedMenus: new Set(["slash", "mention"])
          }, n;
        }
        beginContext(t, e, n) {
          const i = {
            accessContext: e,
            startedAtMs: n
          };
          return this.canArmWindowInitialContext = !1, this.initialContext = void 0, this.pendingContexts.set(t, {
            targetId: t,
            snapshot: i,
            unclaimedMenus: new Set(["slash", "mention"])
          }), i;
        }
        clearContext(t) {
          this.pendingContexts.delete(t), this.initialContext?.targetId === t && (this.initialContext = void 0);
        }
        claimContext(t, e) {
          const n = this.pendingContexts.get(t),
            i = this.initialContext?.targetId === t ? this.initialContext : void 0,
            r = n ?? i;
          if (!(r === void 0 || !r.unclaimedMenus.delete(e))) return r.unclaimedMenus.size === 0 && (i !== void 0 ? this.initialContext = void 0 : this.pendingContexts.delete(t)), r.snapshot;
        }
      }, Cn(B7i, oXv, 1, 1);
    }
  });
function jpC(t) {
  return !t.onAction || t.onPasteApply != null;
}
function $pC(t, e) {
  if (!t.startsWith("/")) return null;
  const n = t.slice(1),
    i = n.toLowerCase();
  let r = null,
    s = 0;
  for (const o of e) {
    if (!jpC(o)) continue;
    const a = [o.name, ...(o.searchAliases ?? [])];
    o.displayName && a.push(o.displayName);
    for (const l of a) {
      const c = l.length;
      if (c <= s) continue;
      (n.length === c || /\s/.test(n.charAt(c))) && i.startsWith(l.toLowerCase()) && (r = {
        command: o,
        remainder: n.slice(c)
      }, s = c);
    }
  }
  return r;
}
function HpC(t, e, n) {
  const {
    command: i,
    remainder: r
  } = e;
  if (eOa(t.view), i.onPasteApply) {
    tOa(t.view, r), i.onPasteApply();
    return;
  }
  Dqr(t, i, r.replace(/^\s+/, "")), eOa(t.view), n(i);
}
var WpC = L({
  "pasted-slash-command-utils.js"() {
    "use strict";

    E(), Rt();
  }
});
function GpC(t) {
  return t.forceMicWhileRunning === !0 || t.composerUnifiedMode === "multitask" ? !0 : t.queueDefaultBehavior === "queue" || t.queueDefaultBehavior === "send" || t.queueDefaultBehavior === "steer";
}
var qpC = L({
  "voice-toolbar-follow-up-while-running.js"() {
    "use strict";

    E();
  }
});
function zpC({
  agent: t,
  isReadOnly: e,
  sendFromDraft: n
}) {
  const i = jh(HG),
    r = FFl(),
    s = YFg(),
    o = i !== void 0 && BFg({
      agent: t,
      isReadOnly: e,
      dictationHoldsMic: s,
      createsDraft: n !== void 0
    }),
    a = yb(eDe, o),
    l = yb(LFg, o && t.isDraft && a),
    c = a && (!t.isDraft || l);
  if (!(i === void 0 || !I60({
    enabled: c,
    eligible: o,
    callUp: r
  }))) return () => UFg(i, t, t.isDraft ? n : void 0);
}
var VpC = L({
  "use-realtime-voice-start.react.js"() {
    "use strict";

    E(), pN(), Nc(), WG(), MFl(), oBe();
  }
});
import { c as u6s } from "./react-runtime/react/esm-compiler-runtime-production.js";
function aXv(t) {
  const e = u6s(2),
    {
      agentId: n,
      isActiveSurface: i
    } = t,
    r = jh(HG);
  let s;
  e[0] !== r ? (s = () => r?.getState().phase === "failed", e[0] = r, e[1] = s) : s = e[1];
  const o = s,
    a = Lp(r?.onDidChangeState, o);
  return (VFg(n) || a) && i;
}
function KpC(t) {
  const e = u6s(4),
    {
      agentId: n,
      isActiveSurface: i
    } = t,
    r = jh(HG);
  let s;
  e[0] !== n || e[1] !== i || e[2] !== r ? (s = () => {
    const c = r?.getState() ?? KQt;
    if (!(!i || !HLi(c) || c.agent.agentId === n)) return c.agent.agentId;
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3];
  const o = s,
    a = Lp(r?.onDidChangeState, o),
    l = $y(Nhc(a), iu);
  return a === void 0 ? void 0 : l;
}
function YpC(t) {
  return jAs(Qe(oa), t).name;
}
function Nhc(t) {
  const e = tq(t);
  return s6(e.kind === "ready" ? e.agentReference : void 0, Oc.Composer);
}
function lXv(t) {
  const e = u6s(3),
    n = $y(Nhc(t), dh);
  let i;
  e: {
    if (t === void 0 || n === void 0) {
      i = void 0;
      break e;
    }
    let r;
    e[0] !== t || e[1] !== n ? (r = s => {
      n.openVoiceCallTranscriptTab({
        agentId: t,
        callId: s
      });
    }, e[0] = t, e[1] = n, e[2] = r) : r = e[2], i = r;
  }
  return i;
}
function XpC(t) {
  const e = u6s(7),
    n = Nhc(t),
    i = $y(n, iu),
    r = $y(n, jC),
    s = $y(n, eb);
  let o;
  e: {
    if (i === void 0 || r === void 0 || s === void 0) {
      o = void 0;
      break e;
    }
    let a;
    e[0] !== t || e[1] !== i || e[2] !== r || e[3] !== s ? (a = W_v({
      linkServices: {
        commandService: i,
        environmentService: r,
        openerService: s
      },
      pathOwnerAgentId: t
    }), e[0] = t, e[1] = i, e[2] = r, e[3] = s, e[4] = a) : a = e[4];
    const l = a;
    let c;
    e[5] !== l ? (c = (u, d) => l.open(u, d), e[5] = l, e[6] = c) : c = e[6], o = c;
  }
  return o;
}
var j7i = L({
    "use-glass-realtime-voice.react.js"() {
      "use strict";

      E(), mee(), zd(), o6(), Yn(), ul(), VKl(), w_(), IFi(), Dp(), _I(), Bb(), WG(), oBe(), dx();
    }
  }),
  cXv = {};
fa(cXv, {
  GlassRealtimeVoiceTray: () => ZpC
});
import { jsx as QpC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZpC() {
  const t = ure();
  return QpC(S9g, {
    appearance: t,
    inHeaderTray: !0,
    useOpenTranscript: lXv
  });
}
var JpC = L({
  "glass-realtime-voice-tray.react.js"() {
    "use strict";

    E(), k9g(), X$(), j7i();
  }
});
import { c as emC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as tmC, Suspense as nmC } from "./react-runtime/react/esm-index-production.js";
import { jsx as uXv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function imC() {
  Lhc();
}
function dXv() {
  const t = emC(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = uXv(nmC, {
    fallback: null,
    children: uXv(hXv, {})
  }), t[0] = e) : e = t[0], e;
}
var Lhc,
  hXv,
  Ohc = L({
    "glass-realtime-voice-tray-row.react.js"() {
      "use strict";

      E(), Lhc = () => Promise.resolve().then(() => (JpC(), cXv)), hXv = tmC(async () => ({
        default: (await Lhc()).GlassRealtimeVoiceTray
      }));
    }
  });
import { c as pXv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as rmC } from "./react-runtime/react/esm-index-production.js";
import { jsx as smC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function omC(t, e) {
  const n = pXv(16),
    {
      header: i,
      composerDataHandle: r
    } = t,
    s = zu(i.isArchived),
    o = i.id,
    a = i.source === "draft";
  let l;
  n[0] !== i ? (l = GNn(i), n[0] = i, n[1] = l) : l = n[1];
  const c = i.source === "claude-code",
    u = i.isOwnedByDifferentTeamMember === !0,
    d = s === !0;
  let h;
  n[2] !== e || n[3] !== i.name ? (h = () => e ?? i.name.value, n[2] = e, n[3] = i.name, n[4] = h) : h = n[4];
  let p;
  n[5] !== r ? (p = () => r.data.fullConversationHeadersOnly ?? [], n[5] = r, n[6] = p) : p = n[6];
  let f;
  return n[7] !== i.id || n[8] !== a || n[9] !== l || n[10] !== c || n[11] !== u || n[12] !== d || n[13] !== h || n[14] !== p ? (f = {
    id: o,
    isDraft: a,
    isSubagent: l,
    isClaudeCode: c,
    isOwnedByDifferentTeamMember: u,
    isArchived: d,
    canHold: !0,
    name: h,
    conversation: p
  }, n[7] = i.id, n[8] = a, n[9] = l, n[10] = c, n[11] = u, n[12] = d, n[13] = h, n[14] = p, n[15] = f) : f = n[15], f;
}
function amC(t) {
  const e = pXv(17);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    agentReference: i,
    agentDisplayName: n,
    isReadOnly: r,
    sendDraftByVoice: s,
    isNarrow: o,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = o === void 0 ? !1 : o,
    {
      isExpanded: c,
      variant: u
    } = uk.useContext(),
    d = l && u !== "expanded" && !c,
    h = omC(i, n);
  let p;
  e[7] !== r || e[8] !== s || e[9] !== h ? (p = {
    agent: h,
    isReadOnly: r,
    sendFromDraft: s
  }, e[7] = r, e[8] = s, e[9] = h, e[10] = p) : p = e[10];
  const f = zpC(p),
    g = f !== void 0;
  let _, b;
  e[11] !== g ? (_ = () => {
    g && imC();
  }, b = [g], e[11] = g, e[12] = _, e[13] = b) : (_ = e[12], b = e[13]), rmC(_, b);
  const y = d ? void 0 : f;
  let S;
  return e[14] !== y || e[15] !== a ? (S = smC(dWl, {
    ...a,
    onStartVoiceCall: y
  }), e[14] = y, e[15] = a, e[16] = S) : S = e[16], S;
}
var lmC = L({
  "agent-realtime-voice-action.react.js"() {
    "use strict";

    E(), Rt(), kd(), put(), VpC(), hWl(), Ohc();
  }
});
import { c as mXv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as cmC, use as umC, useEffectEvent as fXv, useLayoutEffect as dmC, useReducer as hmC, useRef as gXv } from "./react-runtime/react/esm-index-production.js";
import { jsx as pmC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mmC(t) {
  return "offsetParent" in t;
}
function Fhc(t) {
  let e = 0,
    n = t;
  for (; n !== null && mmC(n);) e += n.offsetTop, n = n.offsetParent;
  return e;
}
function vXv(t) {
  return t.getClientRects().length > 0 && t.offsetHeight > 0;
}
function fmC(t, e, n) {
  const i = Fhc(t);
  let r = 0,
    s = !1;
  for (const o of n) vXv(o) && (s = !0, r = Math.max(r, i - Fhc(o)));
  return s && e?.isConnected === !0 && vXv(e) && (r = Math.max(r, i - Fhc(e))), r;
}
function gmC({
  root: t,
  header: e,
  covers: n
}) {
  const i = t.getBoundingClientRect();
  return {
    inputHeight: i.bottom - i.top,
    inputWidth: i.width,
    editorWidth: t.querySelector(Bhc)?.getBoundingClientRect().width ?? 0,
    headerCoverHeight: fmC(t, e, n)
  };
}
function vmC(t, e) {
  return e < 0 ? [] : Array.from(t);
}
function _mC(t, e) {
  return t !== null && t.inputHeight === e.inputHeight && t.inputWidth === e.inputWidth && t.editorWidth === e.editorWidth && t.headerCoverHeight === e.headerCoverHeight;
}
function d6s(t) {
  const e = mXv(19),
    {
      children: n,
      getHeaderElement: i,
      hasHeaderContent: r,
      onMeasurement: s,
      rootRef: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = new Set(), e[0] = a) : a = e[0];
  const l = gXv(a),
    c = gXv(null),
    [u, d] = hmC(bmC, 0);
  let h;
  e[1] !== i ? (h = () => i(), e[1] = i, e[2] = h) : h = e[2];
  const p = fXv(h);
  let f;
  e[3] !== s ? (f = I => {
    s(I);
  }, e[3] = s, e[4] = f) : f = e[4];
  const g = fXv(f);
  let _;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = I => {
    const A = l.current,
      P = !A.has(I);
    P && (A.add(I), d());
    let M = !1;
    return () => {
      M || (M = !0, P && A.delete(I) && d());
    };
  }, e[5] = _) : _ = e[5];
  const b = _;
  let y;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    registerCover: b
  }, e[6] = y) : y = e[6];
  const S = y;
  let k;
  e[7] !== p || e[8] !== r || e[9] !== u || e[10] !== g || e[11] !== o ? (k = () => {
    const I = o.current;
    if (!I) return;
    const A = r ? p() : null,
      P = vmC(l.current, u),
      M = () => {
        if (!yDe(I)) return;
        const U = gmC({
          root: I,
          header: A,
          covers: P
        });
        _mC(c.current, U) || (c.current = U, g(U));
      },
      N = new ResizeObserver(M);
    N.observe(I), A && N.observe(A);
    const O = I.querySelector(Bhc);
    O && N.observe(O);
    for (const U of P) N.observe(U);
    return M(), () => N.disconnect();
  }, e[7] = p, e[8] = r, e[9] = u, e[10] = g, e[11] = o, e[12] = k) : k = e[12];
  let w;
  e[13] !== r || e[14] !== u || e[15] !== o ? (w = [r, u, o], e[13] = r, e[14] = u, e[15] = o, e[16] = w) : w = e[16], dmC(k, w);
  let T;
  return e[17] !== n ? (T = pmC(Uhc.Provider, {
    value: S,
    children: n
  }), e[17] = n, e[18] = T) : T = e[18], T;
}
function bmC(t) {
  return t + 1;
}
function _Xv() {
  const t = mXv(2),
    n = umC(Uhc)?.registerCover;
  let i;
  return t[0] !== n ? (i = r => r ? n?.(r) : void 0, t[0] = n, t[1] = i) : i = t[1], i;
}
var bXv,
  Bhc,
  Uhc,
  $7i = L({
    "agent-prompt-header-measurement.react.js"() {
      "use strict";

      E(), KTe(), bXv = {
        inputHeight: 0,
        headerCoverHeight: 0
      }, Bhc = ".ui-prompt-input-editor", Uhc = cmC(null);
    }
  });
import { c as ymC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as SmC } from "./react-runtime/react/esm-index-production.js";
import { jsx as kmC } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yXv,
  wmC = L({
    "agent-prompt-input-editor.react.js"() {
      "use strict";

      E(), Rt(), Fdt(), yXv = SmC(function (e) {
        const n = ymC(9);
        let i, r, s, o;
        n[0] !== e ? ({
          ariaLabelKind: o,
          collapsedVoiceRecordingRootStyle: i,
          isVoiceRecording: r,
          ...s
        } = e, n[0] = e, n[1] = i, n[2] = r, n[3] = s, n[4] = o) : (i = n[1], r = n[2], s = n[3], o = n[4]);
        const a = o === void 0 ? "agent" : o,
          {
            isExpanded: l,
            variant: c
          } = uk.useContext(),
          u = dhC(a),
          h = r && c !== "expanded" && !l ? i : void 0;
        let p;
        return n[5] !== u || n[6] !== s || n[7] !== h ? (p = kmC(uk.Editor, {
          ...s,
          ariaLabel: u,
          rootStyle: h
        }), n[5] = u, n[6] = s, n[7] = h, n[8] = p) : p = n[8], p;
      });
    }
  });
function ftn(t, e) {
  if (t.slashSubject !== void 0) return t;
  const n = cJ({
    kind: e,
    scope: "legacy",
    identifier: t.id,
    syncEligibility: "local-only"
  });
  return n === void 0 ? t : {
    ...t,
    slashSubject: n
  };
}
function SXv(t) {
  switch (t.type) {
    case "skill":
    case "command":
    case "subagent":
    case "mode":
    case "action":
      return ftn(t, t.type);
    case void 0:
      return ftn(t, "command");
    case "mention":
    case "heading":
    case "divider":
      return t;
    default:
      return t.type;
  }
}
var CmC = L({
  "slash-command-ranking.js"() {
    "use strict";

    E(), zo();
  }
});