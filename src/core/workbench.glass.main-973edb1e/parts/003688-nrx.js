function nrx(t, e, n) {
  if (t.source !== "draft") return !0;
  if (t.isArchived.value || lN(t.id) || wds(t.id)) return !1;
  const i = t.hasBeenInSidebar?.value === !0;
  return !i && trx(t) ? !1 : !(n?.draftIdsInAnyTileset?.has(t.id) ?? !1) || i ? !0 : e.showTileDrafts;
}
HX(), CEe(), zO(), E(), Alt(), O_(), Bh(), put(), E(), M1v();
function irx(t) {
  return P1v(t.cloudSource);
}
Fb(), mm(), zO(), y4n(), eHg(), E();
function EGb(t) {
  return t.headers.length > 0 || t.projects.length > 0;
}
function Rsu(t, e) {
  return e.some(n => t.has(n));
}
function IGb(t) {
  return U$g.every(e => t.has(e));
}
function rrx(t) {
  return cZt.every(e => t.has(e));
}
function srx(t, e) {
  const n = uKe.filter(o => xFs(o, e)),
    i = Rsu(t, n),
    r = n.every(o => t.has(o)),
    s = DAt.some(o => !uKe.includes(o) && xFs(o, e) && t.has(o));
  return i && !r || s;
}
function orx(t, e) {
  return _b(t.environment.value) ? "cloud" : Bvc(c_(N0(e, t.environment.value)));
}
function arx(t) {
  return lS(t) ? Bvc(c_(t.remoteAuthority)) : "cloud";
}
function lrx(t, e) {
  return t.status.value === "in_progress" || t.status.value === "needs_attention" ? !0 : t.hasUnreadMessages.value && e(t).status !== "merged";
}
var crx = {
  merged: "git:merged",
  closed: "git:closed",
  draft: "git:draft",
  open: "git:open"
};
function urx(t, e) {
  const {
    prUrl: n,
    status: i
  } = e(t);
  return n ? i === void 0 ? "git:open" : crx[i] : "git:none";
}
function Psu({
  sections: t,
  hiddenAgentIds: e,
  filterSettings: n,
  draftPolicy: i,
  draftMembership: r,
  workspaceMetadataService: s,
  pinnedAgentIds: o,
  keepVisibleAgentIds: a,
  sourceFilterAvailability: l = rBl,
  agentPrPeeker: c = bPn
}) {
  const u = sl_(t, s),
    d = new Set(ol_(n.show, u)),
    h = new Set(AFs(n.show, l)),
    p = Rsu(d, aZt),
    f = Rsu(d, cZt),
    g = d.has("archived") || p && !IGb(d) || f && !rrx(d) || srx(d, l);
  let _ = t;
  e.size > 0 && (_ = _.map(k => ({
    ...k,
    headers: k.headers.filter(w => !e.has(w.id))
  })));
  const b = k => {
      if (!nrx(k, i, r)) return !1;
      if (d.has("archived")) return k.isArchived.value === !0;
      if (k.isArchived.value) return !1;
      const w = J$g(k),
        I = d.has("unread_only") && lrx(k, c);
      if (p && !IGb(d) && !d.has(w) && !I) return !1;
      const A = orx(k, s);
      if (!d.has(A) || f && !jf(k) && !d.has(urx(k, c))) return !1;
      const P = aOi(k);
      return !!h.has(P);
    },
    y = k => irx(k) ? !1 : o?.has(k.id) || b(k) ? !0 : a?.has(k.id) === !0,
    S = k => d.has("archived") || g ? !1 : d.has(arx(k));
  return _.map(k => {
    const w = t7l(k.headers).filter(y);
    return {
      ...k,
      headers: w,
      projects: k.projects.filter(S)
    };
  }).filter(EGb);
}
E(), WA(), FO(), QDe(), KV(), Yn();
import { c as drx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as hrx } from "./react-runtime/react/esm-index-production.js";
E(), zo(), yy(), Gl(), S_(), Sd(), Alt(), O_(), IIt(), vb(), E(), Bh(), vb();
function Msu(t, e) {
  if (t.source !== "cloud" && t.source !== "draft" || t.targetEnvironment.type !== "new" || t.targetEnvironment.environment.usePrivateWorker !== !0) return;
  const n = t.targetEnvironment.environment,
    i = tlt(n);
  if (i !== void 0) return {
    kind: "pool",
    poolName: i
  };
  const r = t.privateWorkerId?.value?.trim() || void 0,
    s = r ?? (n.selectedPrivateWorkerId?.trim() || void 0);
  if (s === void 0 || Epl(e.getAllMetadata()).has(s)) return;
  const o = r !== void 0 ? t.privateWorkerDisplayName?.value?.trim() : n.selectedPrivateWorkerDisplayName?.trim() || n.selectedPrivateWorkerCanonicalName?.trim();
  return {
    kind: "machine",
    workerId: s,
    displayName: o || void 0
  };
}
Bh(), vBe(), BX(), kme(), pBe(), HX(), eee(), Afc(), mm(), zO(), E(), _a(), mm();
var Dsu = ", ";
function prx(t) {
  return t.includes(Dsu) ? t.split(Dsu).map(e => e.trim()).filter(e => e.length > 0) : [t];
}
function mrx(t) {
  return prx(t).map(e => {
    const n = Y1d(e.trim());
    return n === void 0 ? {
      kind: "plain",
      text: e
    } : {
      kind: "repo",
      text: e,
      owner: n.owner,
      repoName: n.name
    };
  });
}
function frx(t) {
  const e = new Map(),
    n = new Set();
  for (const i of t) for (const r of i) {
    if (r.kind !== "repo" || n.has(r.repoName)) continue;
    const s = e.get(r.repoName);
    if (s === void 0) {
      e.set(r.repoName, r.owner);
      continue;
    }
    s !== r.owner && n.add(r.repoName);
  }
  return n;
}
function grx(t, e) {
  return t.kind !== "repo" || e.has(t.repoName) ? t.text : t.repoName;
}
function xGb(t) {
  const e = t.map(mrx),
    n = frx(e);
  return e.map(i => i.map(r => grx(r, n)).join(Dsu));
}
function vrx(t, e) {
  return t.map((n, i) => {
    const r = e[i] ?? n.displayName;
    return r === n.displayName ? n : {
      ...n,
      displayName: r
    };
  });
}
function AGb(t) {
  const e = [],
    n = [];
  for (const [s, o] of t.entries()) xHg(o.id) || (e.push(s), n.push(o.displayName));
  const i = xGb(n),
    r = t.map(s => s.displayName);
  for (const [s, o] of e.entries()) {
    const a = i[s];
    a !== void 0 && (r[o] = a);
  }
  return vrx(t, r);
}
Kie(), E(), vBl();
function Yeo(t) {
  return `__status_${t}__`;
}
var Nsu = [{
    key: "needs_attention",
    label: "Needs Attention",
    sectionIcon: "exclamation-circle",
    fullVisibility: !0
  }, {
    key: "error",
    label: "Error",
    sectionIcon: "x-circle",
    fullVisibility: !0
  }, {
    key: "in_progress",
    label: "Working",
    sectionIcon: {
      element: "dot-grid-loader"
    },
    fullVisibility: !0
  }, {
    key: "source:draft",
    label: "Draft",
    sectionIcon: "circle-dashed"
  }, {
    key: "done",
    label: "Done",
    sectionIcon: "check-circle"
  }],
  _rx = new Set(Nsu.filter(t => t.fullVisibility).map(t => Yeo(t.key)));
function RGb(t, e, n) {
  return t.source === "draft" ? "source:draft" : t.id === n || gBl(t, e) === "unread_only" ? "needs_attention" : t.status.value;
}
E(), zO();
function Xeo(t) {
  return `__source_${t.slice(7)}__`;
}
var brx = [...DAt, "source:internal"],
  PGb = brx.map(t => ({
    key: t,
    label: lZt[t].label
  })),
  MHn = {
    taskScopedWorktreeParentByPath: new Map()
  },
  Lsu = new Map();
function Qeo(t) {
  return `__time_${t}__`;
}
function MGb(t) {
  return Osu.has(t);
}
var yrx = new Set([Qeo("today"), Yeo("source:draft"), Xeo("source:desktop")]);
function Srx(t) {
  const e = t.map(({
    id: n
  }) => n).filter(MGb);
  return e.find(n => yrx.has(n)) ?? e[0];
}
function DGb(t) {
  return `__environment_instance_${sR(t)}__`;
}
function NGb(t) {
  const e = new Map();
  for (const {
    persistenceId: i
  } of t) i !== void 0 && e.set(i, (e.get(i) ?? 0) + 1);
  if (e.size === 0) return [...t];
  const n = new Set(t.map(i => i.id));
  return t.map(i => {
    if (i.persistenceId === void 0 || (e.get(i.persistenceId) ?? 0) <= 1 && !n.has(i.persistenceId)) return i;
    const {
      persistenceId: r,
      ...s
    } = i;
    return s;
  });
}
var krx = ["today", "yesterday"],
  wrx = new Set(krx.map(Qeo)),
  Osu = new Map([...xfc.map(({
    key: t
  }, e) => [Qeo(t), e]), ...Nsu.map(({
    key: t
  }, e) => [Yeo(t), e]), ...PGb.map(({
    key: t
  }, e) => [Xeo(t), e])]);
function Crx(t) {
  return [...t].sort((e, n) => (Osu.get(e.id) ?? Number.MAX_SAFE_INTEGER) - (Osu.get(n.id) ?? Number.MAX_SAFE_INTEGER));
}
var LGb = ["cloud", "local"],
  Trx = new Set(LGb),
  Fsu = [];
function DHn(t, e, n, i) {
  const r = [...n].sort((s, o) => {
    const a = o.lastUpdatedAt.value - s.lastUpdatedAt.value;
    return a !== 0 ? a : s.id.localeCompare(o.id);
  });
  return {
    id: t,
    ...(i?.persistenceId !== void 0 && i.persistenceId !== t ? {
      persistenceId: i.persistenceId
    } : {}),
    displayName: e,
    ...(i?.subtitle !== void 0 ? {
      subtitle: i.subtitle
    } : {}),
    isOpen: !1,
    kind: "synthetic",
    headers: r,
    projects: [],
    ...(i?.sectionIcon !== void 0 ? {
      sectionIcon: i.sectionIcon
    } : {})
  };
}
function Erx(t) {
  return t.headers.length === 0 && t.projects.some(e => lS(e) && Eh(e.workspaceIdentifier));
}
function Irx(t) {
  const e = new Set();
  for (const n of t) {
    for (const i of n.headers) e.add(i.environment.value.id);
    for (const i of n.projects) lS(i) && e.add(i.workspaceIdentifier.id);
  }
  return e;
}
function xrx(t, e, n) {
  if (n === "status" || n === "environment" || n === "time" || n === "source") return [...t];
  const i = Irx(t),
    r = e.filter(s => Erx(s) ? s.projects.some(o => lS(o) && Eh(o.workspaceIdentifier) && !i.has(o.workspaceIdentifier.id)) : !1);
  return r.length === 0 ? [...t] : [...t, ...r];
}
function Arx(t, e) {
  const n = Msu(t, e);
  if (n !== void 0) {
    const r = OGb(n);
    return {
      key: r.keyPrefix,
      label: r.label,
      icon: r.icon
    };
  }
  if (_b(t.environment.value)) return {
    key: "cloud",
    label: "Cloud",
    icon: "cloud"
  };
  const i = c_(N0(e, t.environment.value));
  switch (i.type) {
    case "background-agent":
      return {
        key: "cloud",
        label: "Cloud",
        icon: "cloud"
      };
    case "local":
    case "dev-container":
      return {
        key: "local",
        label: UX(),
        icon: gBe
      };
    case "remote-ssh":
      {
        const r = i.host.trim();
        return r.length > 0 ? {
          key: `ssh:${r}`,
          label: r,
          icon: "server"
        } : {
          key: "remote",
          label: "Remote",
          icon: "server"
        };
      }
    case "remote-wsl":
      {
        const r = i.host.trim();
        return r.length > 0 ? {
          key: `wsl:${r}`,
          label: r,
          icon: "server"
        } : {
          key: "remote",
          label: "Remote",
          icon: "server"
        };
      }
    default:
      return i;
  }
}
function OGb(t) {
  if (t.kind === "pool") return {
    keyPrefix: `pool:${t.poolName}`,
    label: t.poolName,
    subtitle: `Pool: ${t.poolName}`,
    icon: "server"
  };
  const e = sj0(t.displayName ?? t.workerId);
  return {
    keyPrefix: `machine:${e.toLowerCase()}`,
    label: e,
    subtitle: e,
    icon: fBe
  };
}
function FGb(t, e = new Map(), n = Rrx) {
  const i = [...new Set(t.map(PG).map(r => {
    const s = e.get(r);
    return s === void 0 ? r : n(s);
  }).filter(r => r.length > 0))].sort();
  return i.length > 0 ? i.join("|") : void 0;
}
function XNt(t) {
  if (Kl(t)) return t.uri.fsPath;
  if (Eh(t)) return t.configPath.fsPath;
}
function Xon(t) {
  return Yu(t) || t;
}
function Rrx(t) {
  return t.groupingKey;
}
function Prx(t) {
  return t.stableGroupingKey;
}
function Mrx(t, e) {
  return t.get(PG(e));
}
function Drx({
  repoKey: t,
  targetKey: e,
  targetCloudKey: n
}) {
  return t !== void 0 ? `cloud:repo:${t}:target:${n ?? "default"}` : e !== void 0 ? `cloud:target:${e}` : "cloud:no-repo";
}
function Nrx(t) {
  return PBl(t.targetEnvironment);
}
function BGb(t) {
  return d7l(t) ? MOi(t) ? fBe : "device-desktop" : "cloud";
}
var Lrx = new Set(["cloud", fBe, "device-desktop"]);
function Bsu(t) {
  return typeof t == "string" && Lrx.has(t);
}
function Orx(t, e) {
  return t === void 0 ? e : t !== e && Bsu(t) && Bsu(e) ? "cloud" : t;
}
function Usu(t, e, n = Nrx) {
  const i = Fk(t.trackedGitRepos.value),
    r = hBe(i);
  if (i.length > 0 && r.length === 0 || VCs(t.targetEnvironment, i)) return {
    key: "cloud:no-repo",
    label: SZt,
    sectionIcon: "cloud"
  };
  const s = ONn(t.targetEnvironment),
    o = n(t);
  if (o !== void 0) return {
    key: `cloud:logical:${o}`,
    label: s || (r.length > 0 ? TOi(r).map(FC).join(", ") : SZt),
    sectionIcon: qAt(r) ? uOi : BGb(t)
  };
  const a = FGb(r, e),
    l = FGb(r, e, Prx),
    c = t.targetEnvironment.type === "new" ? t.targetEnvironment.environment : void 0,
    u = c === void 0 ? void 0 : `${c.cloudTargetKey}:${c.id}`,
    d = EHg(t.targetEnvironment),
    h = d !== void 0 && IHg(d, r),
    p = r.map(y => Mrx(e, y)).find(y => y !== void 0),
    f = y => Drx({
      repoKey: y,
      targetKey: u,
      targetCloudKey: h ? void 0 : d
    }),
    g = f(a),
    _ = f(l);
  let b;
  return r.length > 1 ? b = s || TOi(r).map(FC).join(", ") : s ? b = s : r[0] !== void 0 ? b = FC(p?.labelRepoUrl ?? r[0]) : b = SZt, {
    key: g,
    ...(_ !== g ? {
      persistenceKey: _
    } : {}),
    label: b,
    sectionIcon: qAt(r) ? uOi : BGb(t)
  };
}
function UGb(t, e, n, i) {
  if (e !== void 0) {
    const s = n.taskScopedWorktreeParentByPath.get(e);
    if (s !== void 0) return {
      via: "path",
      path: s
    };
  }
  if (!Sme(t)) return;
  const r = fKe(t);
  if (r.id !== t.environment.value.id) {
    const s = XNt(r);
    if (s !== void 0) return {
      via: "logical",
      path: s,
      environment: r
    };
  }
  for (const s of Fk(t.trackedGitRepos.value)) {
    const o = i.get(tf(s));
    if (o !== void 0) return {
      via: "path",
      path: o
    };
  }
}
function Zeo({
  header: t,
  localPath: e,
  locationGroupingInfo: n,
  repoUrlToSourcePath: i,
  displayName: r,
  keyPrefix: s,
  subtitle: o
}) {
  const a = UGb(t, e, n, i);
  if (a !== void 0) {
    const l = `${s}:path:${a.path}`,
      c = o !== void 0 ? {
        subtitle: o
      } : {};
    switch (a.via) {
      case "logical":
        return {
          key: l,
          label: Eh(a.environment) ? RF(a.environment) : Xon(a.path),
          sectionIcon: IOi(a.environment),
          ...c
        };
      case "path":
        return {
          key: l,
          label: Xon(a.path),
          sectionIcon: RNn,
          ...c
        };
      default:
        return a;
    }
  }
  return {
    key: e === void 0 ? `${s}:home` : `${s}:path:${e}`,
    label: e === void 0 || Eh(t.environment.value) ? r : Xon(e),
    sectionIcon: IOi(t.environment.value),
    ...(o !== void 0 ? {
      subtitle: o
    } : {})
  };
}
function Frx(t, e) {
  const n = new Map();
  for (const i of t) {
    const r = i.environment.value;
    if (_b(r) || Sme(i) || Msu(i, e) !== void 0) continue;
    const s = XNt(r);
    if (s !== void 0) for (const o of Fk(i.trackedGitRepos.value)) {
      const a = tf(o);
      a.length === 0 || n.has(a) || n.set(a, s);
    }
  }
  return n;
}
function Brx({
  header: t,
  locationGroupingInfo: e,
  repoUrlToSourcePath: n,
  associationByRepoKey: i,
  workspaceMetadataService: r,
  resolveLogicalEnvironmentKey: s
}) {
  if (mut(t)) return {
    key: VAt,
    label: cTs,
    sectionIcon: "cloud"
  };
  const o = Msu(t, r);
  if (o !== void 0) {
    const u = OGb(o),
      d = _b(t.environment.value) ? void 0 : XNt(t.environment.value),
      h = d === void 0 ? Usu(t, i, s) : Zeo({
        header: t,
        localPath: d,
        locationGroupingInfo: MHn,
        repoUrlToSourcePath: new Map(),
        displayName: Xon(d),
        keyPrefix: u.keyPrefix
      });
    return {
      key: d === void 0 ? `${u.keyPrefix}:${h.key}` : h.key,
      label: h.label,
      subtitle: u.subtitle,
      sectionIcon: u.icon
    };
  }
  if (_b(t.environment.value)) return Usu(t, i, s);
  if (z$g(fKe(t))) return {
    key: "cloud:no-repo",
    label: SZt,
    sectionIcon: "cloud"
  };
  const a = RF(t.environment.value, r.getMetadata(t.environment.value)?.configPath),
    l = XNt(t.environment.value),
    c = c_(N0(r, t.environment.value));
  switch (c.type) {
    case "background-agent":
      return Usu(t, i, s);
    case "local":
      return Zeo({
        header: t,
        localPath: l,
        locationGroupingInfo: e,
        repoUrlToSourcePath: n,
        displayName: a,
        keyPrefix: "local"
      });
    case "dev-container":
      return {
        key: `dev-container:${t.environment.value.id}`,
        label: `${a} (${c.name})`,
        sectionIcon: IOi(t.environment.value)
      };
    case "remote-ssh":
      {
        const u = c.host.trim();
        return Zeo({
          header: t,
          localPath: l,
          locationGroupingInfo: e,
          repoUrlToSourcePath: n,
          displayName: a,
          keyPrefix: `ssh:${u}`,
          ...(u.length > 0 ? {
            subtitle: u
          } : {})
        });
      }
    case "remote-wsl":
      {
        const u = c.host.trim();
        return Zeo({
          header: t,
          localPath: l,
          locationGroupingInfo: e,
          repoUrlToSourcePath: n,
          displayName: a,
          keyPrefix: `wsl:${u}`,
          ...(u.length > 0 ? {
            subtitle: u
          } : {})
        });
      }
    default:
      return c;
  }
}
function Urx(t, e) {
  const n = new Map();
  for (const s of t) {
    const o = Arx(s, e),
      a = n.get(o.key);
    a ? a.headers.push(s) : n.set(o.key, {
      label: o.label,
      icon: o.icon,
      headers: [s]
    });
  }
  const i = [];
  for (const s of LGb) {
    const o = n.get(s);
    o && o.headers.length > 0 && i.push(DHn(`__environment_${s}__`, o.label, o.headers, {
      sectionIcon: o.icon
    }));
  }
  const r = Array.from(n.entries()).filter(([s]) => !Trx.has(s)).sort(([, s], [, o]) => s.label.localeCompare(o.label));
  for (const [s, o] of r) o.headers.length > 0 && i.push(DHn(`__environment_${s}__`, o.label, o.headers, {
    sectionIcon: o.icon
  }));
  return i;
}
var jrx = [];
function $rx({
  headers: t,
  locationGroupingInfo: e,
  workspaceMetadataService: n,
  mirrorSourceForgeByRepoKey: i,
  catalogMirrorPairs: r
}) {
  const s = Frx(t, n),
    o = $Gb(n, i, r),
    a = kWg(t),
    l = new Map();
  for (const c of t) {
    const u = Brx({
        header: c,
        locationGroupingInfo: e,
        repoUrlToSourcePath: s,
        associationByRepoKey: o,
        workspaceMetadataService: n,
        resolveLogicalEnvironmentKey: a
      }),
      d = l.get(u.key);
    d ? (d.headers.push(c), d.subtitle === void 0 && (d.subtitle = u.subtitle), d.sectionIcon = Orx(d.sectionIcon, u.sectionIcon)) : l.set(u.key, {
      label: u.label,
      subtitle: u.subtitle,
      headers: [c],
      sectionIcon: u.sectionIcon,
      persistenceKey: u.persistenceKey
    });
  }
  return [...l.entries()].map(([c, u]) => {
    const d = DHn(DGb(c), u.label, u.headers, {
      ...(u.sectionIcon !== void 0 ? {
        sectionIcon: u.sectionIcon
      } : {}),
      ...(u.subtitle !== void 0 ? {
        subtitle: u.subtitle
      } : {}),
      ...(u.persistenceKey !== void 0 ? {
        persistenceId: DGb(u.persistenceKey)
      } : {})
    });
    return {
      section: d,
      lastUpdatedAt: r7l(d)
    };
  }).sort((c, u) => {
    const d = u.lastUpdatedAt - c.lastUpdatedAt;
    return d !== 0 ? d : c.section.displayName.localeCompare(u.section.displayName);
  }).map(({
    section: c
  }) => c);
}
function jsu(t) {
  const e = new Map();
  for (const n of t) n.retentionPolicy === "permanent" || n.sourceRepoRootPath === void 0 || n.sourceRepoRootPath === n.path || e.set(n.path, n.sourceRepoRootPath);
  return e.size === 0 ? MHn : {
    taskScopedWorktreeParentByPath: e
  };
}
function Hrx(t, e) {
  const n = t.taskScopedWorktreeParentByPath,
    i = e.taskScopedWorktreeParentByPath;
  if (n.size !== i.size) return !1;
  for (const [r, s] of n) if (i.get(r) !== s) return !1;
  return !0;
}
function jGb(t, e, n) {
  const i = Ov0(e);
  if (i === void 0) return;
  const r = {
    groupingKey: i,
    stableGroupingKey: PG(e.githubRepoUrl),
    labelRepoUrl: e.githubRepoUrl
  };
  for (const s of [e.githubRepoUrl, e.originRepoUrl]) {
    const o = PG(s);
    o.length !== 0 && (!n && t.has(o) || t.set(o, r));
  }
}
function $Gb(t, e, n) {
  const i = new Map();
  for (const r of n) jGb(i, r, !1);
  for (const r of t.getAllMetadata?.() ?? []) for (const s of r.trackedGitRepos) {
    const o = PPn(s),
      a = o.find(c => !ube(c)),
      l = o.find(ube);
    a === void 0 || l === void 0 || jGb(i, {
      githubRepoUrl: a,
      originRepoUrl: l,
      mirrorSourceForge: e.get(PG(l)),
      checkoutProven: !0
    }, !0);
  }
  return i;
}
function Wrx({
  section: t,
  association: e,
  repoKeys: n,
  localPath: i
}) {
  return e !== void 0 ? FC(e.labelRepoUrl) : i !== void 0 && n.length === 1 && ube(n[0]) ? Xon(i) : t.displayName;
}
function HGb(t) {
  return `repo:${t}`;
}
function Grx({
  sections: t,
  locationGroupingInfo: e,
  workspaceMetadataService: n,
  mirrorSourceForgeByRepoKey: i,
  catalogMirrorPairs: r
}) {
  const s = $Gb(n, i, r),
    o = new Map(),
    a = [];
  for (const y of t) {
    if (y.id === EOi || xHg(y.id)) {
      a.push(y.id), o.set(y.id, y);
      continue;
    }
    const S = y.headers.flatMap(M => Fk(M.trackedGitRepos.value)),
      k = TPi({
        repoUrls: S
      }, []),
      w = k.length === 1 ? s.get(k[0]) : void 0,
      T = w?.groupingKey ?? y.id,
      I = o.get(T),
      A = y.headers.filter(M => !_b(M.environment.value)).map(M => XNt(M.environment.value)).find(M => M !== void 0),
      P = Wrx({
        section: y,
        association: w,
        repoKeys: k,
        localPath: A
      });
    if (I === void 0) {
      a.push(T), o.set(T, {
        ...y,
        ...(w !== void 0 ? {
          id: HGb(w.groupingKey),
          ...(w.stableGroupingKey !== w.groupingKey ? {
            persistenceId: HGb(w.stableGroupingKey)
          } : {})
        } : void 0),
        displayName: P
      });
      continue;
    }
    o.set(T, {
      ...I,
      displayName: P,
      isOpen: I.isOpen || y.isOpen,
      headers: [...I.headers, ...y.headers].sort((M, N) => N.lastUpdatedAt.value - M.lastUpdatedAt.value),
      projects: [...I.projects, ...y.projects]
    });
  }
  const l = a.map(y => o.get(y)),
    c = new Map();
  for (const y of l) for (const S of y.headers) {
    const k = S.environment.value;
    if (Sme(S)) continue;
    const w = XNt(k);
    if (w !== void 0) for (const T of Fk(S.trackedGitRepos.value)) {
      const I = tf(T);
      I.length > 0 && !c.has(I) && c.set(I, w);
    }
  }
  const u = new Map(),
    d = [];
  for (const y of l) {
    const S = y.headers.some(w => !Sme(w));
    let k;
    if (!S && y.id !== EOi) for (const w of y.headers) {
      const T = UGb(w, XNt(w.environment.value), e, c)?.path;
      if (T !== void 0) {
        k = T;
        break;
      }
    }
    if (k !== void 0) {
      const w = u.get(k) ?? [];
      w.push(y), u.set(k, w);
    } else d.push(y);
  }
  if (u.size === 0) return l;
  const h = new Map(),
    p = new Map();
  for (let y = 0; y < d.length; y++) {
    const S = d[y];
    for (const k of S.headers) {
      const w = XNt(k.environment.value);
      w !== void 0 && !h.has(w) && h.set(w, y);
      for (const T of Fk(k.trackedGitRepos.value)) {
        const I = tf(T);
        I.length > 0 && !p.has(I) && p.set(I, y);
      }
    }
  }
  const f = new Map();
  for (const [y, S] of c) f.has(S) || f.set(S, y);
  const g = new Set(),
    _ = y => {
      const S = h.get(y);
      if (S !== void 0) return S;
      const k = f.get(y);
      if (k !== void 0) return p.get(k);
    };
  for (const [y, S] of u) {
    const k = _(y);
    if (k === void 0) continue;
    const w = d[k],
      T = [...w.headers, ...S.flatMap(I => I.headers)].sort((I, A) => A.lastUpdatedAt.value - I.lastUpdatedAt.value);
    d[k] = {
      ...w,
      headers: T,
      projects: [...w.projects, ...S.flatMap(I => I.projects)]
    }, g.add(y);
  }
  const b = [...d];
  for (const [y, S] of u) if (!g.has(y)) {
    if (S.length === 1) {
      const k = S[0];
      b.push({
        ...k,
        displayName: Xon(y)
      });
    } else if (S.length > 1) {
      const k = S.flatMap(T => T.headers).sort((T, I) => I.lastUpdatedAt.value - T.lastUpdatedAt.value),
        w = S.flatMap(T => T.projects);
      b.push({
        id: `__repo_merged_${sR(y)}__`,
        displayName: Xon(y),
        isOpen: S.some(T => T.isOpen),
        kind: "synthetic",
        headers: k,
        projects: w
      });
    }
  }
  return b;
}
function qrx({
  filteredSections: t,
  groupBy: e,
  workspaceMetadataService: n,
  locationGroupingInfo: i,
  mirrorSourceForgeByRepoKey: r,
  catalogMirrorPairs: s,
  agentPrPeeker: o,
  heldNeedsAttentionAgentId: a,
  now: l
}) {
  if (e === "repository") return AGb(NGb(Grx({
    sections: t,
    locationGroupingInfo: i,
    workspaceMetadataService: n,
    mirrorSourceForgeByRepoKey: r,
    catalogMirrorPairs: s
  })));
  const c = t.flatMap(u => u.headers);
  if (c.length === 0) return Fsu;
  switch (e) {
    case "workspace":
    case "environmentInstance":
      return AGb(NGb($rx({
        headers: c,
        locationGroupingInfo: i,
        workspaceMetadataService: n,
        mirrorSourceForgeByRepoKey: r,
        catalogMirrorPairs: s
      })));
    case "time":
      return Oi_(c, u => u.lastUpdatedAt.value, l).map(({
        key: u,
        label: d,
        items: h
      }) => DHn(Qeo(u), d, h, {
        sectionIcon: "clock"
      }));
    case "status":
      {
        const u = new Map();
        for (const h of c) {
          const p = RGb(h, o, a),
            f = u.get(p) ?? [];
          f.push(h), u.set(p, f);
        }
        return Nsu.flatMap(({
          key: h,
          label: p,
          sectionIcon: f
        }) => {
          const g = u.get(h);
          return !g || g.length === 0 ? Fsu : [DHn(Yeo(h), p, g, {
            sectionIcon: f
          })];
        });
      }
    case "environment":
      return Urx(c, n);
    case "source":
      {
        const u = new Map();
        for (const d of c) {
          const h = aOi(d),
            p = u.get(h) ?? [];
          p.push(d), u.set(h, p);
        }
        return PGb.flatMap(({
          key: d,
          label: h
        }) => {
          const p = u.get(d);
          return !p || p.length === 0 ? Fsu : [DHn(Xeo(d), h, p)];
        });
      }
    default:
      return e;
  }
}
function WGb({
  filteredSections: t,
  groupBy: e,
  workspaceMetadataService: n,
  locationGroupingInfo: i = MHn,
  mirrorSourceForgeByRepoKey: r = Lsu,
  catalogMirrorPairs: s = jrx,
  agentPrPeeker: o = bPn,
  heldNeedsAttentionAgentId: a,
  now: l = Date.now()
}) {
  return xrx(qrx({
    filteredSections: t,
    groupBy: e,
    workspaceMetadataService: n,
    locationGroupingInfo: i,
    mirrorSourceForgeByRepoKey: r,
    catalogMirrorPairs: s,
    agentPrPeeker: o,
    heldNeedsAttentionAgentId: a,
    now: l
  }), t, e);
}
function $su({
  sortAgentsBy: t = "updated",
  agentPrPeeker: e = bPn,
  ...n
}) {
  return L$0(WGb({
    ...n,
    agentPrPeeker: e
  }), t, e);
}
function zrx(t) {
  return WGb(t).map(e => e.id);
}
function Vrx(t) {
  const e = drx(6),
    n = t === void 0 ? !0 : t,
    i = Qe(JB);
  let r;
  e: {
    if (!n) {
      r = MHn;
      break e;
    }
    let u;
    if (e[0] !== i) {
      const d = i.getWorktreeMetadataSnapshot();
      u = jsu(d), e[0] = i, e[1] = u;
    } else u = e[1];
    r = u;
  }
  const s = r,
    [o, a] = hrx(s);
  let l, c;
  return e[2] !== n || e[3] !== i ? (l = u => {
    if (!n) return;
    const d = async () => {
      try {
        const h = await i.listWorktrees();
        if (u.isDisposed) return;
        const p = jsu(h);
        a(f => Hrx(f, p) ? f : p);
      } catch {
        if (u.isDisposed) return;
        a(MHn);
      }
    };
    d(), u.add(i.onDidCreateWorktree(() => void d())), u.add(i.onDidRemoveWorktree(() => void d())), u.add(i.onDidUpdateWorktreeMetadata(() => void d()));
  }, c = [n, i], e[2] = n, e[3] = i, e[4] = l, e[5] = c) : (l = e[4], c = e[5]), cx(l, c), n ? o : MHn;
}
E(), Ns();
import { useState as Krx } from "./react-runtime/react/esm-index-production.js";
var Yrx = 30,
  Xrx = 160,
  Qrx = .5,
  Zrx = 5,
  Jrx = 2,
  esx = 5,
  GGb = 100;
function qGb(t) {
  const e = Math.max(0, t - Xrx),
    n = Math.floor(e / Yrx);
  return Math.max(Zrx, Math.floor(n * Qrx));
}
function zGb(t, e, n) {
  const i = [];
  for (const a of t) for (const l of a.headers) i.push({
    sectionId: a.id,
    lastUpdatedAt: l.lastUpdatedAt.value
  });
  i.sort((a, l) => l.lastUpdatedAt - a.lastUpdatedAt);
  const r = i.slice(0, e),
    s = new Map();
  for (const a of t) s.set(a.id, 0);
  for (const a of r) s.set(a.sectionId, (s.get(a.sectionId) ?? 0) + 1);
  const o = n === "time" ? esx : Jrx;
  for (const a of t) {
    const l = a.headers.length,
      c = Math.min(o, l),
      u = s.get(a.id) ?? 0;
    c > u && s.set(a.id, c);
  }
  if (n === "time") for (const a of t) wrx.has(a.id) && s.set(a.id, Math.min(a.headers.length, GGb));
  if (n === "status") for (const a of t) _rx.has(a.id) && s.set(a.id, Math.min(a.headers.length, GGb));
  return s;
}
function tsx() {
  const [t] = Krx(nsx);
  return t;
}
function nsx() {
  return qGb(Ut.innerHeight);
}
E(), pu(), uee();
import { c as isx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), MCs(), zO(), y4n();
function VGb(t) {
  return t.some(e => aOi(e) === "source:sand");
}
function KGb({
  hasSandAgents: t,
  localSourceGateEnabled: e,
  thirdPartyImportGateEnabled: n,
  thirdPartyImportSettingEnabled: i
}) {
  return {
    showLocal: e,
    showSand: t,
    showThirdParty: n && i
  };
}
function rsx(t, e) {
  return AFs(t, e).flatMap(n => {
    const i = ssx(n);
    return i === void 0 ? [] : [i];
  });
}
function ssx(t) {
  return eBl.find(e => t === `source:${e}`);
}
function YGb() {
  const t = _l("import_cc_conversation"),
    e = _l("import_cc_conversation_default"),
    n = _7("importClaudeCodeAgents", e);
  return t && (n ?? !1);
}
function Jeo(t) {
  const e = isx(6);
  let n;
  e[0] !== t ? (n = VGb(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    r = _l("web.show_local_source_filter"),
    s = YGb();
  let o;
  return e[2] !== i || e[3] !== r || e[4] !== s ? (o = KGb({
    hasSandAgents: i,
    localSourceGateEnabled: r,
    thirdPartyImportGateEnabled: s,
    thirdPartyImportSettingEnabled: !0
  }), e[2] = i, e[3] = r, e[4] = s, e[5] = o) : o = e[5], o;
}
function osx(t, e, n) {
  const i = [],
    r = new Set();
  for (const s of t) {
    const o = e.get(s.id) ?? 0;
    for (const a of s.headers.slice(0, o)) i.push(a), r.add(a.id);
  }
  if (n?.size) for (const s of t) for (const o of s.headers) n.has(o.id) && !r.has(o.id) && (i.push(o), r.add(o.id));
  return i;
}
var asx = [];
function lsx({
  headers: t,
  sidebarSettings: e,
  hiddenAgentIds: n,
  draftPolicy: i = TGb,
  workspaceMetadataService: r,
  windowHeight: s = Ut.innerHeight,
  pinnedAgentIds: o,
  sourceFilterAvailability: a = rBl,
  agentPrPeeker: l
}) {
  if (t.length === 0) return asx;
  const c = Btn(e.groupBy),
    u = s7l(t),
    d = Psu({
      sections: u,
      hiddenAgentIds: n,
      filterSettings: e.filter,
      draftPolicy: i,
      draftMembership: void 0,
      workspaceMetadataService: r,
      pinnedAgentIds: o,
      sourceFilterAvailability: a,
      agentPrPeeker: l
    }),
    h = $su({
      filteredSections: d,
      groupBy: c,
      workspaceMetadataService: r,
      agentPrPeeker: l
    }),
    p = zGb(h, qGb(s), c);
  return osx(h, p, o);
}
function csx(t, e, n, i, r) {
  const s = erx(10),
    o = Qe(tg),
    a = Asu(),
    l = Jeo(t),
    c = A7l();
  let u;
  return s[0] !== c || s[1] !== a || s[2] !== i || s[3] !== t || s[4] !== n || s[5] !== r || s[6] !== e || s[7] !== l || s[8] !== o ? (u = MYe(lsx({
    headers: t,
    sidebarSettings: e,
    hiddenAgentIds: n,
    draftPolicy: a,
    workspaceMetadataService: o,
    windowHeight: Ut.innerHeight,
    pinnedAgentIds: r,
    sourceFilterAvailability: l,
    agentPrPeeker: c
  }), i), s[0] = c, s[1] = a, s[2] = i, s[3] = t, s[4] = n, s[5] = r, s[6] = e, s[7] = l, s[8] = o, s[9] = u) : u = s[9], u;
}
WWi(), E(), put(), HX(), Fb(), zat(), E();
var Hsu = "__projects__",
  QZi = "__pinned_agents__";
E(), gE(), O_(), vb(), i1(), pBe(), BBe(), HX(), vBe(), eee();
function XGb(t) {
  if (t.type !== "repo") return WRt(t);
  const e = hBe(t.repoUrls);
  return JJ(e.length > 0 ? e : t.repoUrls);
}
function usx(t, e) {
  return lS(e) ? !t.has(WRt(e)) : !0;
}
function dsx(t) {
  const e = t.repoUrls;
  if (e === void 0 || e.length === 0) return;
  const n = hBe(e);
  if (n.length !== 0) return JJ(n);
}
function hsx(t) {
  if (t.headers.length === 0 || t.projects.length > 0) return;
  const e = SWg(t.headers),
    n = e(t.headers[0]);
  return n !== void 0 && t.headers.every(i => e(i) === n) ? n : void 0;
}
function psx(t) {
  const e = hsx(t),
    n = t.headers[0];
  if (e === void 0 || n === void 0) return;
  const i = Fk(n.trackedGitRepos.value);
  if (i.length !== 0) return l6n(i, e);
}
function msx(t) {
  const e = t.projects[0];
  if (e) return e.type === "repo" ? e : e.repoUrls && hBe(e.repoUrls).length > 0 ? Rle(e.repoUrls) : APs(e) ? e : void 0;
  const n = t.headers[0];
  if (!n || qNn(n)) return;
  const i = Fk(n.trackedGitRepos.value);
  return i.length > 0 ? Rle(i) : hC(fKe(n));
}
function fsx(t) {
  const e = t.projects[0];
  if (e) return APs(e) ? e : void 0;
  const n = t.headers[0];
  if (!n || qNn(n)) return;
  const i = Fk(n.trackedGitRepos.value),
    r = fKe(n);
  return (_b(r) || Bsu(t.sectionIcon)) && i.length > 0 ? l6n(i, void 0) : hC(r, {
    repoUrls: i
  });
}
function gsx(t, e) {
  const n = psx(t);
  return n !== void 0 ? n : e === "repository" ? msx(t) : fsx(t);
}
function vsx(t, e) {
  if (e.length === 0) return [...t];
  const n = new Set(),
    i = new Set(),
    r = new Set(),
    s = new Set(),
    o = new Set();
  for (const u of e) switch (u.type) {
    case "logicalEnvironment":
      n.add(u.logicalEnvironmentKey);
      break;
    case "cloudBucket":
      r.add(JJ(u.repoUrls));
      break;
    case "repo":
      i.add(JJ(u.repoUrls)), s.add(XGb(u));
      break;
    case "workspace":
      APs(u) && o.add(XGb(u));
      break;
    default:
      QL(u);
  }
  const a = u => {
      if (i.size === 0 && r.size === 0 || yZt(u) !== void 0) return !1;
      const d = Fk(u.trackedGitRepos.value);
      if (d.length === 0) return !1;
      const h = JJ(d);
      return i.has(h) || u.source === "cloud" && r.has(h);
    },
    l = u => o.has(XIv(u)) || a(u),
    c = u => {
      if (!usx(o, u)) return !0;
      const d = dsx(u);
      return d !== void 0 && s.has(d);
    };
  return t.flatMap(u => {
    if (s.has(u.id) || n.has(u.id)) return [];
    const d = {
      ...u,
      headers: u.headers.filter(h => !l(h)),
      projects: u.projects.filter(h => !c(h))
    };
    return EGb(d) ? [d] : [];
  });
}
CEe(), zO(), y4n(), E();
var _sx = [],
  bsx = [];
function ysx(t, e, n) {
  if (!n) return e;
  const i = new Map(e.map(o => [o.id, o])),
    r = new Set(),
    s = [];
  for (const o of t) {
    if (r.has(o.id)) continue;
    const a = i.get(o.id);
    s.push(a ?? {
      ...o,
      headers: _sx,
      projects: bsx,
      isFilterEmpty: !0,
      removalSource: o,
      newAgentTargetSource: o
    }), r.add(o.id);
  }
  for (const o of e) r.has(o.id) || (s.push(o), r.add(o.id));
  return s;
}
IFs(), E(), HX();
function Ssx(t) {
  return t.isFilterEmpty && t.removalSource ? t.removalSource : t;
}
function ksx(t) {
  return r7l(Ssx(t));
}
function wsx(t) {
  return t.map(e => ({
    section: e,
    lastUpdatedAt: ksx(e)
  })).sort((e, n) => {
    const i = n.lastUpdatedAt - e.lastUpdatedAt;
    return i !== 0 ? i : e.section.id.localeCompare(n.section.id);
  }).map(({
    section: e
  }) => e);
}
function Wsu(t, e) {
  return e ? [...t.pinned, ...t.projects, ...t.unpinned] : [...t.projects, ...t.pinned, ...t.unpinned];
}
var Csx = [],
  Tsx = [];
function QGb(t, e, n) {
  return {
    id: t,
    displayName: e,
    isOpen: !1,
    kind: "synthetic",
    headers: [...n],
    projects: []
  };
}
function eto(t, e, n) {
  return Psu({
    sections: e,
    hiddenAgentIds: t.transientState.hiddenAgentIds,
    filterSettings: n?.filterSettings ?? t.settings.filter,
    draftPolicy: t.draftPolicy,
    draftMembership: t.draftMembership,
    workspaceMetadataService: t.workspaceMetadataService,
    pinnedAgentIds: n?.pinnedAgentIds,
    keepVisibleAgentIds: t.transientState.keepVisibleAgentIds,
    sourceFilterAvailability: t.policy.sourceFilterAvailability,
    agentPrPeeker: t.agentPrPeeker
  });
}
function Esx(t, e) {
  return {
    groupBy: e,
    workspaceMetadataService: t.workspaceMetadataService,
    locationGroupingInfo: t.locationGroupingInfo,
    mirrorSourceForgeByRepoKey: t.mirrorSourceForgeByRepoKey,
    catalogMirrorPairs: t.catalogMirrorPairs,
    agentPrPeeker: t.agentPrPeeker,
    heldNeedsAttentionAgentId: t.transientState.heldNeedsAttentionAgentId,
    now: t.now
  };
}
function Isx(t, e) {
  if (e.length === 0) return [...t];
  const n = new Set(e);
  return t.filter(i => {
    const r = mWg(i);
    return r === void 0 || !n.has(r);
  });
}
function xsx(t, e) {
  return e.filter(n => !t.transientState.pinnedAgentIds.has(n.id));
}