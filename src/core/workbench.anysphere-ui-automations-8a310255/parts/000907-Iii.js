function Iii(r, e) {
  const a = e.trim().toLowerCase();
  if (a.length === 0) return r;
  const s = i(u => u.toLowerCase().includes(a), "matches"),
    l = [];
  for (const u of r) {
    if (s(u.displayName) || s(u.repoLabel)) {
      l.push(u);
      continue;
    }
    const p = u.pools.filter(m => s(m.name));
    p.length > 0 && l.push({
      ...u,
      pools: p
    });
  }
  return l;
}
i(Iii, "filterPoolRepos");
function Nii(r, e) {
  const a = e.trim().toLowerCase();
  return a.length === 0 ? r : r.filter(s => s.name.toLowerCase().includes(a));
}
i(Nii, "filterPoolsByName"), Aa(), Li();
function jrn(r) {
  return r.repos !== void 0 && r.repos.length > 0 ? r.repos : [{
    owner: r.repoOwner,
    name: r.repoName,
    url: r.repoUrl ?? ""
  }];
}
i(jrn, "getPrivateWorkerRepositories");
function Lrn({
  owner: r,
  name: e
}) {
  return r && e ? `${r}/${e}` : e || "Unknown repository";
}
i(Lrn, "formatPrivateWorkerRepository");
function Drn(r) {
  const e = Uvi(4),
    {
      repositories: a
    } = r;
  let s;
  e[0] !== a ? (s = a.map(Rii), e[0] = a, e[1] = s) : s = e[1];
  let l;
  return e[2] !== s ? (l = R$e(Iq, {
    title: "Available repositories",
    children: R$e("ul", {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-1vjc26l ui-6ikm8r ui-1odjw0f ui-1e4zzel ui-exx8yu ui-g31tg3 ui-18d9i69 ui-1uhho1l ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-3ct3a4 ui-67bb7w",
      "aria-label": "Available repositories",
      "data-scrollable-repository-list": !0,
      children: s
    })
  }), e[2] = s, e[3] = l) : l = e[3], l;
}
i(Drn, "PrivateWorkerRepositoriesTooltipContent");
function Rii(r, e) {
  return Gvi("li", {
    className: "ui-78zum5 ui-euugli ui-1pha0wt ui-1qughib ui-1oot3zn",
    children: [R$e("span", {
      className: "ui-euugli ui-j0a0fe ui-19aaqeu",
      children: Lrn(r)
    }), e === 0 ? R$e("span", {
      className: "ui-2lah0s ui-4b2ntj ui-1wm8ruf",
      children: "Primary"
    }) : null]
  }, r.url || `${r.owner}/${r.name}`);
}
i(Rii, "_temp");
var vFi = 320,
  Frn = {
    row: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      $$css: !0
    },
    count: {
      kGuDYH: "ui-y5h43f",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    },
    busy: {
      kzqmXN: "ui-1v4s8kt",
      kZKoxP: "ui-ols6we",
      kaIpWk: "ui-1i4c3av",
      kWkggS: "ui-1ltg9f9",
      $$css: !0
    }
  };
function Mii(r) {
  const e = kY(23),
    {
      item: a
    } = r,
    {
      worker: s
    } = a;
  let l;
  e[0] !== s ? (l = Kee(s), e[0] = s, e[1] = l) : l = e[1];
  const u = l;
  let p;
  e[2] !== s ? (p = jrn(s), e[2] = s, e[3] = p) : p = e[3];
  const m = p,
    b = Math.max(0, m.length - 1);
  let g;
  e[4] !== b || e[5] !== m || e[6] !== u ? (g = b > 0 ? () => Vm(Drn, {
    repositories: m
  }) : u, e[4] = b, e[5] = m, e[6] = u, e[7] = g) : g = e[7];
  const _ = g;
  let k, x;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (k = Vm(Mn, {
    name: "device-desktop",
    size: "base",
    color: "tertiary"
  }), x = Vm(mn.ItemIndicator, {}), e[8] = k, e[9] = x) : (k = e[8], x = e[9]);
  let C;
  e[10] !== u ? (C = Vm("span", {
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
    children: u
  }), e[10] = u, e[11] = C) : C = e[11];
  let E;
  e[12] !== b ? (E = b > 0 ? xY("span", {
    className: "ui-2lah0s ui-4b2ntj ui-y5h43f",
    "aria-hidden": !0,
    children: ["+", b]
  }) : null, e[12] = b, e[13] = E) : E = e[13];
  let A;
  e[14] !== C || e[15] !== E ? (A = xY("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-h8yej3 ui-euugli",
    children: [C, E]
  }), e[14] = C, e[15] = E, e[16] = A) : A = e[16];
  let $;
  e[17] !== A || e[18] !== _ ? ($ = Vm(MDe, {
    content: _,
    children: A
  }), e[17] = A, e[18] = _, e[19] = $) : $ = e[19];
  let I;
  return e[20] !== a || e[21] !== $ ? (I = Vm(mn.Item, {
    value: a,
    leading: k,
    trailing: x,
    children: $
  }), e[20] = a, e[21] = $, e[22] = I) : I = e[22], I;
}
i(Mii, "WorkerMenuRow");
function Pii(r) {
  const e = kY(11),
    {
      pool: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ne({
    rootClass: "ui-automations-pw-pool-stats",
    stylexStyles: Frn.row,
    className: "automations-pw-pool-stats"
  }), e[0] = s) : s = e[0];
  const l = s.className;
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = Ne({
    rootClass: "ui-automations-pw-pool-stats__count",
    stylexStyles: Frn.count,
    className: "automations-pw-pool-stats__count"
  }), e[1] = u) : u = e[1];
  let p;
  e[2] !== a.activeWorkers || e[3] !== a.totalWorkers ? (p = xY("span", {
    className: u.className,
    children: [a.activeWorkers, "/", a.totalWorkers]
  }), e[2] = a.activeWorkers, e[3] = a.totalWorkers, e[4] = p) : p = e[4];
  let m;
  e[5] !== a.isBusy ? (m = a.isBusy ? Vm("span", {
    className: Ne({
      rootClass: "ui-automations-pw-pool-stats__busy",
      stylexStyles: Frn.busy,
      className: "automations-pw-pool-stats__busy"
    }).className
  }) : null, e[5] = a.isBusy, e[6] = m) : m = e[6];
  let b;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (b = Vm(mn.ItemIndicator, {}), e[7] = b) : b = e[7];
  let g;
  return e[8] !== p || e[9] !== m ? (g = xY("span", {
    className: l,
    children: [p, m, b]
  }), e[8] = p, e[9] = m, e[10] = g) : g = e[10], g;
}
i(Pii, "PoolOccupancyTrailing");
function jii(r) {
  const e = kY(8),
    {
      item: a
    } = r;
  let s;
  e[0] !== a.pool ? (s = Vm(Pii, {
    pool: a.pool
  }), e[0] = a.pool, e[1] = s) : s = e[1];
  let l;
  e[2] !== a.pool.name ? (l = a.pool.name, e[2] = a.pool.name, e[3] = l) : l = e[3];
  let u;
  return e[4] !== a || e[5] !== s || e[6] !== l ? (u = Vm(mn.Item, {
    value: a,
    trailing: s,
    children: l
  }), e[4] = a, e[5] = s, e[6] = l, e[7] = u) : u = e[7], u;
}
i(jii, "PoolMenuRow");
function Orn(r, e) {
  const a = e.trim().toLowerCase();
  if (a.length === 0) return !0;
  switch (r.type) {
    case "worker":
      {
        const {
          worker: s
        } = r;
        return [Kee(s), Prn({
          ...s,
          workspaceRootPath: s.workspaceRootPath ?? ""
        }), s.workspaceRootPath, s.repoOwner, s.repoName, ...(s.repos?.flatMap(u => [u.owner, u.name, `${u.owner}/${u.name}`]) ?? [])].some(u => u?.toLowerCase().includes(a));
      }
    case "repo-less-pool":
      return Nii([r.pool], e).length > 0;
    case "repo-pool":
      return Iii([{
        ...r.repo,
        pools: [r.pool]
      }], e).length > 0;
    default:
      return r;
  }
}
i(Orn, "remoteMachineMenuItemMatchesQuery");
function Lii(r) {
  switch (r.type) {
    case "worker":
      return `worker:${r.worker.workerId}`;
    case "repo-less-pool":
      return `repo-less-pool:${r.pool.name}`;
    case "repo-pool":
      return `repo-pool:${r.repo.repoLabel}:${r.pool.name}`;
    default:
      return r;
  }
}
i(Lii, "getRemoteMachineMenuItemKey");
function Dii(r) {
  const e = kY(4),
    {
      item: a
    } = r;
  switch (a.type) {
    case "worker":
      {
        let s;
        return e[0] !== a ? (s = Vm(Mii, {
          item: a
        }), e[0] = a, e[1] = s) : s = e[1], s;
      }
    case "repo-less-pool":
    case "repo-pool":
      {
        let s;
        return e[2] !== a ? (s = Vm(jii, {
          item: a
        }), e[2] = a, e[3] = s) : s = e[3], s;
      }
    default:
      return a;
  }
}
i(Dii, "RemoteMachineMenuRow");
function Fii(r, e, a) {
  for (const s of r) for (const l of s.items) switch (l.type) {
    case "worker":
      if (e === Kee(l.worker)) return l;
      break;
    case "repo-less-pool":
      if (a?.repoLabel === "" && a.poolName === l.pool.name) return l;
      break;
    case "repo-pool":
      if (a?.repoLabel === l.repo.repoLabel && a.poolName === l.pool.name) return l;
      break;
    default:
      return l;
  }
  return null;
}
i(Fii, "getSelectedRemoteMachineItem");
function Oii(r) {
  const e = kY(38),
    {
      query: a,
      setQuery: s,
      workerItems: l,
      selectedPrivateWorkerName: u,
      onSelectWorker: p,
      showPools: m,
      poolRepos: b,
      repoLessPools: g,
      poolReposLoading: _,
      poolReposLoadError: k,
      selectedPool: x,
      onSelectPool: C
    } = r;
  let E;
  if (e[0] !== b || e[1] !== g || e[2] !== m || e[3] !== l) {
    if (E = [], l.length > 0) {
      let X;
      e[5] !== l ? (X = l.map(Uii), e[5] = l, e[6] = X) : X = e[6];
      let J;
      e[7] !== X ? (J = {
        id: "workers",
        title: "My Machines",
        items: X
      }, e[7] = X, e[8] = J) : J = e[8], E.push(J);
    }
    if (m && g.length > 0) {
      let X;
      e[9] !== g ? (X = g.map(qii), e[9] = g, e[10] = X) : X = e[10];
      let J;
      e[11] !== X ? (J = {
        id: "repo-less-pools",
        items: X
      }, e[11] = X, e[12] = J) : J = e[12], E.push(J);
    }
    if (m) for (const X of b) X.pools.length !== 0 && E.push({
      id: `repo:${X.repoLabel}`,
      title: X.displayName,
      items: X.pools.map(J => ({
        type: "repo-pool",
        repo: X,
        pool: J
      }))
    });
    e[0] = b, e[1] = g, e[2] = m, e[3] = l, e[4] = E;
  } else E = e[4];
  const A = E;
  let $;
  e[13] !== A || e[14] !== x || e[15] !== u ? ($ = Fii(A, u, x), e[13] = A, e[14] = x, e[15] = u, e[16] = $) : $ = e[16];
  const I = $,
    R = A.some(X => X.items.some(J => Orn(J, a))),
    M = a.trim().length > 0,
    P = m && _ && !R,
    j = m && k;
  let L;
  e[17] !== C || e[18] !== p ? (L = i(X => {
    if (X !== null) e: switch (X.type) {
      case "worker":
        {
          p(X.worker);
          break e;
        }
      case "repo-less-pool":
        {
          C({
            repoUrl: "",
            repoDisplayName: "",
            repoLabel: "",
            poolName: X.pool.name
          });
          break e;
        }
      case "repo-pool":
        {
          C({
            repoUrl: X.repo.repoUrl,
            repoDisplayName: X.repo.displayName,
            repoLabel: X.repo.repoLabel,
            poolName: X.pool.name
          });
          break e;
        }
      default:
        return X;
    }
  }, "t2"), e[17] = C, e[18] = p, e[19] = L) : L = e[19];
  let z;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (z = Vm(mn.Input, {
    placeholder: "Search Remote Machines\u2026",
    "aria-label": "Search remote machines"
  }), e[20] = z) : z = e[20];
  let B;
  e[21] !== A ? (B = Vm(mn.List, {
    children: Vm(mn.ScrollArea, {
      children: A.map(zii)
    })
  }), e[21] = A, e[22] = B) : B = e[22];
  const F = P ? "Loading remote machines\u2026" : j ? "Couldn't load self-hosted pools. Close and reopen this menu to retry." : M ? `No remote machines match \u201C${a}\u201D.` : "No remote machines yet.";
  let q;
  e[23] !== F ? (q = Vm(mn.EmptyState, {
    children: F
  }), e[23] = F, e[24] = q) : q = e[24];
  const H = R && j ? "Couldn't load self-hosted pools. Close and reopen this menu to retry." : null;
  let Z;
  e[25] !== H ? (Z = Vm(mn.Status, {
    children: H
  }), e[25] = H, e[26] = Z) : Z = e[26];
  let V;
  e[27] !== B || e[28] !== q || e[29] !== Z ? (V = xY(mn.SubMenuSearchContent, {
    "aria-label": "Remote Machines",
    width: vFi,
    maxHeight: "320px",
    children: [z, B, q, Z]
  }), e[27] = B, e[28] = q, e[29] = Z, e[30] = V) : V = e[30];
  let K;
  return e[31] !== A || e[32] !== a || e[33] !== I || e[34] !== s || e[35] !== L || e[36] !== V ? (K = Vm(mn.Root, {
    filter: Orn,
    groups: A,
    inputValue: a,
    mode: "selection",
    onInputValueChange: s,
    onValueChange: L,
    value: I,
    children: V
  }), e[31] = A, e[32] = a, e[33] = I, e[34] = s, e[35] = L, e[36] = V, e[37] = K) : K = e[37], K;
}
i(Oii, "RemoteMachinesSubmenuContent");
function zii(r) {
  return Vm(mn.Section, {
    group: r,
    children: Bii
  }, r.id);
}
i(zii, "_temp4");
function Bii(r) {
  return Vm(Dii, {
    item: r
  }, Lii(r));
}
i(Bii, "_temp3");
function qii(r) {
  return {
    type: "repo-less-pool",
    pool: r
  };
}
i(qii, "_temp2");
function Uii(r) {
  return {
    type: "worker",
    worker: r
  };
}
i(Uii, "_temp");
function Gii(r) {
  const e = kY(22),
    {
      value: a,
      useCursordCluster: s,
      selectedPrivateWorkerName: l,
      workerItems: u,
      onSelectWorker: p,
      showPools: m,
      selectedPool: b,
      poolRepos: g,
      repoLessPools: _,
      poolReposLoading: k,
      poolReposLoadError: x,
      onSelectPool: C
    } = r,
    [E, A] = qvi(""),
    $ = s || l !== void 0 || b !== void 0;
  let I;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (I = i(z => {
    z || A("");
  }, "t1"), e[0] = I) : I = e[0];
  let R;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (R = Vm(Mn, {
    name: "display-waves",
    size: "base",
    color: "tertiary"
  }), e[1] = R) : R = e[1];
  let M;
  e[2] !== $ ? (M = $ ? Vm(Mn, {
    name: "check",
    size: "base"
  }) : void 0, e[2] = $, e[3] = M) : M = e[3];
  let P;
  e[4] !== M || e[5] !== a ? (P = Vm(mn.SubMenuTrigger, {
    closeDelay: 80,
    value: a,
    leading: R,
    indicator: M,
    children: "Remote Machines"
  }), e[4] = M, e[5] = a, e[6] = P) : P = e[6];
  let j;
  e[7] !== C || e[8] !== p || e[9] !== g || e[10] !== x || e[11] !== k || e[12] !== E || e[13] !== _ || e[14] !== b || e[15] !== l || e[16] !== m || e[17] !== u ? (j = Vm(Oii, {
    query: E,
    setQuery: A,
    workerItems: u,
    selectedPrivateWorkerName: l,
    onSelectWorker: p,
    showPools: m,
    poolRepos: g,
    repoLessPools: _,
    poolReposLoading: k,
    poolReposLoadError: x,
    selectedPool: b,
    onSelectPool: C
  }), e[7] = C, e[8] = p, e[9] = g, e[10] = x, e[11] = k, e[12] = E, e[13] = _, e[14] = b, e[15] = l, e[16] = m, e[17] = u, e[18] = j) : j = e[18];
  let L;
  return e[19] !== P || e[20] !== j ? (L = xY(mn.SubMenu, {
    contentType: "search",
    onOpenChange: I,
    children: [P, j]
  }), e[19] = P, e[20] = j, e[21] = L) : L = e[21], L;
}
i(Gii, "RemoteMachinesSubmenu");
var kFi = {
  base: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-pkkfsy",
    k7Eaqz: "ui-euugli",
    $$css: !0
  }
};
function Wii() {
  return kFi.base;
}
i(Wii, "automationsPwEnvRowStyleForProps");
var xFi = {
  base: {
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    $$css: !0
  }
};
function Hii() {
  return xFi.base;
}
i(Hii, "automationsPwEnvRowNameStyleForProps");
var CFi = {
  base: {
    kmuXW: "ui-2lah0s",
    kGuDYH: "ui-y5h43f",
    kMwMTN: "ui-4b2ntj",
    kP9fke: "ui-n80e1m",
    $$css: !0
  }
};
function Vii() {
  return CFi.base;
}
i(Vii, "automationsPwEnvRowScopeStyleForProps");
var SFi = {
  base: {
    k1xSpc: "ui-3nfvp2",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-l56j7k",
    kOIVth: "ui-pkkfsy",
    k7Eaqz: "ui-euugli",
    $$css: !0
  }
};
function Zii() {
  return SFi.base;
}
i(Zii, "automationsPwInlineLabelStyleForProps");
var EFi = {
  base: {
    kmuXW: "ui-2lah0s",
    kMwMTN: "ui-1wd3ewq",
    $$css: !0
  }
};
function Kii() {
  return EFi.base;
}
i(Kii, "automationsPwInlineLabelIconStyleForProps");
var AFi = {
  base: {
    k7Eaqz: "ui-euugli",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    $$css: !0
  }
};
function Xii() {
  return AFi.base;
}
i(Xii, "automationsPwInlineLabelTextStyleForProps");
var TFi = [];
function Yii(r) {
  switch (r.type) {
    case "cloud":
      return "Cloud";
    case "remote-machines":
      return "Remote Machines";
    case "self-hosted":
      return "Remote Machines";
    case "no-environment":
      return "No Environment";
    case "cloud-environment":
      return r.environment.name;
    case "add-environment":
      return "Add Environment";
    default:
      return r;
  }
}
i(Yii, "getProviderMenuItemLabel");
function zrn(r) {
  switch (r.type) {
    case "cloud":
    case "remote-machines":
    case "self-hosted":
    case "no-environment":
    case "add-environment":
      return r.type;
    case "cloud-environment":
      return `cloud-environment:${r.environment.publicId}`;
    default:
      return r;
  }
}
i(zrn, "getProviderMenuItemKey");
function Jii(r) {
  const e = VYn(73),
    {
      item: a,
      requirePrivateWorkers: s,
      useCursordCluster: l,
      selectedPrivateWorkerName: u,
      onDisablePrivateWorkerMode: p,
      workerItems: m,
      onSelectWorker: b,
      showSelfHostedOption: g,
      selectedPool: _,
      poolRepos: k,
      repoLessPools: x,
      poolReposLoading: C,
      poolReposLoadError: E,
      onSelectPool: A,
      onSelectSelfHosted: $,
      onSelectNoEnvironment: I,
      isNoEnvironmentSelected: R,
      selectedCloudEnvironmentId: M,
      onSelectCloudEnvironment: P,
      onAddEnvironmentClick: j
    } = r;
  let L;
  e[0] !== a ? (L = zrn(a), e[0] = a, e[1] = L) : L = e[1];
  const z = L;
  switch (a.type) {
    case "cloud":
      {
        let B;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (B = Sp(Mn, {
          name: "cloud",
          size: "base",
          color: "tertiary"
        }), e[2] = B) : B = e[2];
        let F;
        e[3] !== u || e[4] !== l ? (F = !l && !u ? Sp(Mn, {
          name: "check",
          size: "base"
        }) : void 0, e[3] = u, e[4] = l, e[5] = F) : F = e[5];
        let q;
        return e[6] !== a || e[7] !== z || e[8] !== p || e[9] !== s || e[10] !== F ? (q = Sp(mn.Item, {
          value: a,
          disabled: s,
          onSelect: p,
          leading: B,
          trailing: F,
          children: "Cloud"
        }, z), e[6] = a, e[7] = z, e[8] = p, e[9] = s, e[10] = F, e[11] = q) : q = e[11], q;
      }
    case "remote-machines":
      {
        let B;
        return e[12] !== a || e[13] !== z || e[14] !== A || e[15] !== b || e[16] !== k || e[17] !== E || e[18] !== C || e[19] !== x || e[20] !== _ || e[21] !== u || e[22] !== g || e[23] !== l || e[24] !== m ? (B = Sp(Gii, {
          value: a,
          useCursordCluster: l,
          selectedPrivateWorkerName: u,
          workerItems: m,
          onSelectWorker: b,
          showPools: g,
          selectedPool: _,
          poolRepos: k,
          repoLessPools: x,
          poolReposLoading: C,
          poolReposLoadError: E,
          onSelectPool: A
        }, z), e[12] = a, e[13] = z, e[14] = A, e[15] = b, e[16] = k, e[17] = E, e[18] = C, e[19] = x, e[20] = _, e[21] = u, e[22] = g, e[23] = l, e[24] = m, e[25] = B) : B = e[25], B;
      }
    case "self-hosted":
      {
        let B;
        e[26] === Symbol.for("react.memo_cache_sentinel") ? (B = Sp(Mn, {
          name: "server",
          size: "base",
          color: "tertiary"
        }), e[26] = B) : B = e[26];
        let F;
        e[27] !== u || e[28] !== l ? (F = l && !u ? Sp(Mn, {
          name: "check",
          size: "base"
        }) : void 0, e[27] = u, e[28] = l, e[29] = F) : F = e[29];
        let q;
        return e[30] !== a || e[31] !== z || e[32] !== $ || e[33] !== F ? (q = Sp(mn.Item, {
          value: a,
          onSelect: $,
          leading: B,
          trailing: F,
          children: "Remote Machines"
        }, z), e[30] = a, e[31] = z, e[32] = $, e[33] = F, e[34] = q) : q = e[34], q;
      }
    case "no-environment":
      {
        let B;
        e[35] !== I ? (B = i(() => I?.(), "t2"), e[35] = I, e[36] = B) : B = e[36];
        let F;
        e[37] !== R ? (F = R ? Sp(Mn, {
          name: "check",
          size: "base"
        }) : void 0, e[37] = R, e[38] = F) : F = e[38];
        let q;
        return e[39] !== a || e[40] !== z || e[41] !== B || e[42] !== F ? (q = Sp(mn.Item, {
          value: a,
          onSelect: B,
          trailing: F,
          children: "No Environment"
        }, z), e[39] = a, e[40] = z, e[41] = B, e[42] = F, e[43] = q) : q = e[43], q;
      }
    case "cloud-environment":
      {
        const {
            environment: B
          } = a,
          F = !R && M === B.publicId;
        let q;
        e[44] !== B.publicId || e[45] !== P ? (q = i(() => P?.(B.publicId), "t2"), e[44] = B.publicId, e[45] = P, e[46] = q) : q = e[46];
        let H;
        e[47] !== F ? (H = F ? Sp(Mn, {
          name: "check",
          size: "base"
        }) : void 0, e[47] = F, e[48] = H) : H = e[48];
        let Z;
        e[49] === Symbol.for("react.memo_cache_sentinel") ? (Z = Ne({
          rootClass: "ui-automations-pw-env-row",
          stylexStyles: Wii(),
          className: "automations-pw-env-row"
        }), e[49] = Z) : Z = e[49];
        const V = Z.className;
        let K;
        e[50] === Symbol.for("react.memo_cache_sentinel") ? (K = Ne({
          rootClass: "ui-automations-pw-env-row__name",
          stylexStyles: Hii(),
          className: "automations-pw-env-row__name"
        }), e[50] = K) : K = e[50];
        let X;
        e[51] !== B.name || e[52] !== K.className ? (X = Sp("span", {
          className: K.className,
          children: B.name
        }), e[51] = B.name, e[52] = K.className, e[53] = X) : X = e[53];
        let J;
        e[54] === Symbol.for("react.memo_cache_sentinel") ? (J = Ne({
          rootClass: "ui-automations-pw-env-row__scope",
          stylexStyles: Vii(),
          className: "automations-pw-env-row__scope"
        }), e[54] = J) : J = e[54];
        let te;
        e[55] !== B.scope || e[56] !== J.className ? (te = Sp("span", {
          className: J.className,
          children: B.scope
        }), e[55] = B.scope, e[56] = J.className, e[57] = te) : te = e[57];
        let ne;
        e[58] !== Z.className || e[59] !== X || e[60] !== te ? (ne = lme("span", {
          className: V,
          children: [X, te]
        }), e[58] = Z.className, e[59] = X, e[60] = te, e[61] = ne) : ne = e[61];
        let ie;
        return e[62] !== a || e[63] !== z || e[64] !== ne || e[65] !== q || e[66] !== H ? (ie = Sp(mn.Item, {
          value: a,
          onSelect: q,
          trailing: H,
          children: ne
        }, z), e[62] = a, e[63] = z, e[64] = ne, e[65] = q, e[66] = H, e[67] = ie) : ie = e[67], ie;
      }
    case "add-environment":
      {
        let B;
        e[68] === Symbol.for("react.memo_cache_sentinel") ? (B = Sp(Mn, {
          name: "plus",
          size: "base",
          color: "tertiary"
        }), e[68] = B) : B = e[68];
        let F;
        return e[69] !== a || e[70] !== z || e[71] !== j ? (F = Sp(mn.Item, {
          value: a,
          onSelect: j,
          leading: B,
          children: "Add Environment"
        }, z), e[69] = a, e[70] = z, e[71] = j, e[72] = F) : F = e[72], F;
      }
    default:
      return a;
  }
}
i(Jii, "ProviderMenuRow");
function Qii(r) {
  const e = VYn(71),
    {
      useCursordCluster: a,
      selectedPrivateWorkerName: s,
      selectedPrivateWorkerWorkspacePath: l,
      requirePrivateWorkers: u,
      showSelfHostedOption: p,
      privateWorkers: m,
      recentPrivateWorkers: b,
      onDisablePrivateWorkerMode: g,
      onSelectSelfHosted: _,
      onSelectWorker: k,
      poolRepos: x,
      repoLessPools: C,
      poolReposLoading: E,
      poolReposLoadError: A,
      selectedPool: $,
      onSelectPool: I,
      inlineLabel: R,
      hideTriggerIcon: M,
      readOnly: P,
      cloudEnvironments: j,
      selectedCloudEnvironmentId: L,
      onSelectCloudEnvironment: z,
      onSelectNoEnvironment: B,
      isNoEnvironmentSelected: F,
      onAddEnvironmentClick: q
    } = r,
    H = C === void 0 ? TFi : C,
    Z = E === void 0 ? !1 : E,
    V = A === void 0 ? !1 : A,
    K = M === void 0 ? !1 : M,
    X = P === void 0 ? !1 : P,
    J = F === void 0 ? !1 : F;
  let te;
  e: {
    if (!s) {
      te = void 0;
      break e;
    }
    let Me;
    e[0] !== s || e[1] !== l ? (Me = Prn({
      workerId: s,
      displayName: s,
      workspaceRootPath: l ?? Mrn("/workspace")
    }), e[0] = s, e[1] = l, e[2] = Me) : Me = e[2], te = Me;
  }
  const ne = te;
  let ie;
  e[3] !== m ? (ie = new Map(m.map(rai)), e[3] = m, e[4] = ie) : ie = e[4];
  const W = ie;
  let oe;
  if (e[5] !== b || e[6] !== W) {
    oe = [];
    for (const Me of b) {
      const We = W.get(Me.workerId);
      We !== void 0 && oe.push(We);
    }
    e[5] = b, e[6] = W, e[7] = oe;
  } else oe = e[7];
  const le = oe;
  let Q;
  e[8] !== le ? (Q = new Set(le.map(nai)), e[8] = le, e[9] = Q) : Q = e[9];
  const ce = Q;
  let de;
  e[10] !== m || e[11] !== ce ? (de = [...m].filter(Me => !ce.has(Me.workerId)).sort(tai), e[10] = m, e[11] = ce, e[12] = de) : de = e[12];
  const pe = de;
  let ye;
  e[13] !== pe || e[14] !== le ? (ye = [...le, ...pe], e[13] = pe, e[14] = le, e[15] = ye) : ye = e[15];
  const ue = ye,
    ge = ue.length > 0 || p && I !== void 0,
    we = p && I === void 0,
    Ce = !a && j !== void 0 && j.length > 0;
  let Ae;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (Ae = {
    type: "cloud"
  }, e[16] = Ae) : Ae = e[16];
  let Se;
  if (e[17] !== ge || e[18] !== we) {
    const Me = [Ae];
    if (ge) {
      let We;
      e[20] === Symbol.for("react.memo_cache_sentinel") ? (We = {
        type: "remote-machines"
      }, e[20] = We) : We = e[20], Me.push(We);
    }
    if (we) {
      let We;
      e[21] === Symbol.for("react.memo_cache_sentinel") ? (We = {
        type: "self-hosted"
      }, e[21] = We) : We = e[21], Me.push(We);
    }
    Se = {
      id: "provider",
      items: Me
    }, e[17] = ge, e[18] = we, e[19] = Se;
  } else Se = e[19];
  let je;
  if (e[22] !== j || e[23] !== q || e[24] !== Ce || e[25] !== Se) {
    if (je = [Se], Ce && j !== void 0) {
      let Me;
      e[27] === Symbol.for("react.memo_cache_sentinel") ? (Me = {
        type: "no-environment"
      }, e[27] = Me) : Me = e[27];
      let We;
      if (e[28] !== j || e[29] !== q) {
        if (We = [Me, ...j.map(eai)], q !== void 0) {
          let Je;
          e[31] === Symbol.for("react.memo_cache_sentinel") ? (Je = {
            type: "add-environment"
          }, e[31] = Je) : Je = e[31], We.push(Je);
        }
        e[28] = j, e[29] = q, e[30] = We;
      } else We = e[30];
      let re;
      e[32] !== We ? (re = {
        id: "environment",
        title: "Environment",
        items: We
      }, e[32] = We, e[33] = re) : re = e[33], je.push(re);
    }
    e[22] = j, e[23] = q, e[24] = Ce, e[25] = Se, e[26] = je;
  } else je = e[26];
  const He = je,
    Ue = s ? "device-desktop" : a ? "server" : "cloud",
    et = ne ?? (a ? "Pool" : "Cursor Cloud");
  let ut;
  e[34] !== K || e[35] !== Ue || e[36] !== R || e[37] !== X || e[38] !== et ? (ut = R ? Sp(Rs, {
    label: lme("span", {
      className: Ne({
        rootClass: "ui-automations-pw-inline-label",
        stylexStyles: Zii(),
        className: "automations-pw-inline-label"
      }).className,
      children: [!K && Sp(Mn, {
        name: Ue,
        size: 13,
        className: Ne({
          rootClass: "ui-automations-pw-inline-label__icon",
          stylexStyles: Kii(),
          className: "automations-pw-inline-label__icon"
        }).className
      }), Sp("span", {
        className: Ne({
          rootClass: "ui-automations-pw-inline-label__text",
          stylexStyles: Xii(),
          className: "automations-pw-inline-label__text"
        }).className,
        children: R
      })]
    }),
    hideChevron: X,
    tooltip: et,
    disabled: X
  }) : lme($a, {
    type: "button",
    variant: "text",
    size: "sm",
    title: et,
    "data-prevent-editor-focus": !0,
    children: [Sp(Mn, {
      name: Ue,
      size: "base",
      color: "secondary"
    }), Sp(Mn, {
      name: "chevron-down",
      size: 11,
      color: "tertiary"
    })]
  }), e[34] = K, e[35] = Ue, e[36] = R, e[37] = X, e[38] = et, e[39] = ut) : ut = e[39];
  const nt = ut;
  if (X) return nt;
  let Ve;
  e[40] !== nt ? (Ve = Sp(mn.Trigger, {
    children: nt
  }), e[40] = nt, e[41] = Ve) : Ve = e[41];
  let Ie;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (Ie = Sp(mn.Input, {
    "aria-label": "Search compute providers",
    placeholder: "Search compute providers\u2026"
  }), e[42] = Ie) : Ie = e[42];
  let De;
  e[43] !== J || e[44] !== q || e[45] !== g || e[46] !== z || e[47] !== B || e[48] !== I || e[49] !== _ || e[50] !== k || e[51] !== ue || e[52] !== x || e[53] !== V || e[54] !== Z || e[55] !== He || e[56] !== H || e[57] !== u || e[58] !== L || e[59] !== $ || e[60] !== s || e[61] !== p || e[62] !== a ? (De = Sp(mn.List, {
    children: Sp(mn.ScrollArea, {
      children: He.map(Me => Sp(mn.Section, {
        group: Me,
        children: We => Sp(Jii, {
          item: We,
          requirePrivateWorkers: u,
          useCursordCluster: a,
          selectedPrivateWorkerName: s,
          onDisablePrivateWorkerMode: g,
          workerItems: ue,
          onSelectWorker: k,
          showSelfHostedOption: p,
          selectedPool: $,
          poolRepos: x,
          repoLessPools: H,
          poolReposLoading: Z,
          poolReposLoadError: V,
          onSelectPool: I,
          onSelectSelfHosted: _,
          onSelectNoEnvironment: B,
          isNoEnvironmentSelected: J,
          selectedCloudEnvironmentId: L,
          onSelectCloudEnvironment: z,
          onAddEnvironmentClick: q
        }, zrn(We))
      }, Me.id))
    })
  }), e[43] = J, e[44] = q, e[45] = g, e[46] = z, e[47] = B, e[48] = I, e[49] = _, e[50] = k, e[51] = ue, e[52] = x, e[53] = V, e[54] = Z, e[55] = He, e[56] = H, e[57] = u, e[58] = L, e[59] = $, e[60] = s, e[61] = p, e[62] = a, e[63] = De) : De = e[63];
  let Ze;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? (Ze = Sp(mn.EmptyState, {
    children: "No compute providers match."
  }), e[64] = Ze) : Ze = e[64];
  let Ge;
  e[65] !== De ? (Ge = lme(mn.Content, {
    "aria-label": "Compute provider",
    placement: "bottom-start",
    width: AOe,
    children: [Ie, De, Ze]
  }), e[65] = De, e[66] = Ge) : Ge = e[66];
  let at;
  return e[67] !== He || e[68] !== Ve || e[69] !== Ge ? (at = lme(mn.Root, {
    groups: He,
    itemToStringLabel: Yii,
    mode: "action",
    children: [Ve, Ge]
  }), e[67] = He, e[68] = Ve, e[69] = Ge, e[70] = at) : at = e[70], at;
}
i(Qii, "PrivateWorkerProviderDropdown");
function eai(r) {
  return {
    type: "cloud-environment",
    environment: r
  };
}
i(eai, "_temp4");
function tai(r, e) {
  return e.connectedAtMs - r.connectedAtMs;
}
i(tai, "_temp3");
function nai(r) {
  return r.workerId;
}
i(nai, "_temp2");
function rai(r) {
  return [r.workerId, r];
}
i(rai, "_temp");
var mv;
(function (r) {
  r[r.UNSPECIFIED = 0] = "UNSPECIFIED", r[r.STANDARD = 1] = "STANDARD", r[r.GRIND = 2] = "GRIND";
})(mv || (mv = {}));
var $Fi = new Set(["default", "premium", "auto-low", "auto-medium", "auto-high"]);
function Brn(r) {
  return r === void 0 || r === mv.UNSPECIFIED ? mv.STANDARD : r;
}
i(Brn, "normalizeCloudAgentEffortMode");
function qrn({
  displayName: r,
  modelId: e
}) {
  const a = r?.trim();
  return a && a.length > 0 ? a : e;
}
i(qrn, "getDisplayNameOrModelId");
function B0e(r) {
  const e = r.cloudAgentEffortModes !== void 0 && r.cloudAgentEffortModes.length > 0 ? r.cloudAgentEffortModes : [r.cloudAgentEffortMode],
    a = [];
  return e.forEach(s => {
    const l = Brn(s);
    a.includes(l) || a.push(l);
  }), a.length > 0 ? a : [mv.STANDARD];
}
i(B0e, "getSupportedEffortModes");
function Urn(r) {
  const e = B0e(r);
  return e.includes(mv.STANDARD) ? mv.STANDARD : e[0] ?? mv.STANDARD;
}
i(Urn, "getPrimaryEffortMode");
function iai(r, e) {
  const a = {},
    s = e?.excludeRoutedModels === !0 ? r.filter(I => I.visibleInRoutedModelView !== !0 && !$Fi.has(I.name)) : r;
  s.forEach(I => {
    const R = I.cloudMigrateToModel?.trim();
    R && a[I.name] === void 0 && (a[I.name] = R);
  });
  const l = s.filter(I => !I.cloudMigrateToModel?.trim()),
    u = i(I => {
      const R = new Set();
      return I.filter(M => R.has(M.name) ? !1 : (R.add(M.name), !0)).map(M => ({
        id: M.name,
        displayName: qrn({
          displayName: M.clientDisplayName,
          modelId: M.name
        }),
        cloudAgentEffortMode: Urn(M),
        cloudAgentEffortModes: B0e(M),
        requiresDataRetention: M.requiresDataRetention,
        reasonForZdrConsentBlock: M.reasonForZdrConsentBlock
      }));
    }, "toModelOptionsByName"),
    p = i(I => {
      const R = new Set();
      return I.flatMap(M => {
        const P = qrn({
            displayName: M.clientDisplayName,
            modelId: M.name
          }),
          j = B0e(M);
        return j.flatMap(L => {
          const z = `${M.name}:${L}`;
          return R.has(z) ? [] : (R.add(z), [{
            id: M.name,
            displayName: P,
            cloudAgentEffortMode: L,
            cloudAgentEffortModes: j,
            requiresDataRetention: M.requiresDataRetention,
            reasonForZdrConsentBlock: M.reasonForZdrConsentBlock
          }]);
        });
      });
    }, "toModelOptionsByNameAndEffort"),
    m = u(l),
    b = u(s),
    g = p(l),
    _ = g.filter(I => I.cloudAgentEffortMode === mv.STANDARD),
    k = g.filter(I => I.cloudAgentEffortMode === mv.GRIND),
    x = new Map(),
    C = new Map();
  for (const I of l) {
    const R = x.get(I.name),
      M = Urn(I),
      P = C.get(I.name);
    (R === void 0 || P === mv.GRIND && M === mv.STANDARD) && (x.set(I.name, I), C.set(I.name, M));
  }
  const E = [...x.values()];
  E.forEach((I, R) => {
    I.namedModelSectionIndex === void 0 && (I.namedModelSectionIndex = R);
  });
  const A = new Map();
  for (const I of l) {
    if (!B0e(I).includes(mv.GRIND)) continue;
    const R = x.get(I.name);
    R && A.set(I.name, R);
  }
  const $ = [...A.values()];
  return {
    parameterizedModels: E,
    longRunningParameterizedModels: $,
    allAvailableModels: m,
    allAvailableAndMigratedModels: b,
    standardModels: _,
    grindModels: k,
    modelMigrations: a
  };
}
i(iai, "processAvailableModels");
function aai(r) {
  return r.map(e => ({
    id: e.id,
    displayName: e.displayName
  }));
}
i(aai, "toAutomationsModelListOptions");
var Vze = {
    UNSPECIFIED: 0,
    ACCENT: 1,
    NEUTRAL: 2,
    SUCCESS: 3,
    WARN: 4,
    DANGER: 5
  },
  IFi = [{
    value: "false"
  }, {
    value: "true"
  }];
function oai(r) {
  if (r.parameterType?.booleanParameter) return "boolean";
  if (r.parameterType?.enumParameter) return "enum";
}
i(oai, "getParamKind");
function Grn(r) {
  let e;
  if (r.parameterType?.enumParameter) e = r.parameterType.enumParameter.values;else if (r.parameterType?.booleanParameter) e = r.parameterType.booleanParameter.values ?? IFi;else return [];
  return e.some(a => a.blockedByAdminAllowlist === !0) ? e.filter(a => a.blockedByAdminAllowlist !== !0) : e;
}
i(Grn, "getParamValues");
function q0e(r, e) {
  return r.parameterValues.length === e.length && r.parameterValues.every(a => e.find(s => s.id === a.id)?.value === a.value);
}
i(q0e, "paramsMatchVariantExactly");
function Wrn(r, e) {
  return Grn(r).some(a => a.value === e);
}
i(Wrn, "isValueAllowed");
function Hrn(r) {
  return Grn(r)[0]?.value;
}
i(Hrn, "firstAllowedValue");
function U0e(r, e) {
  return r.parameterValues.filter(a => e.some(s => s.id === a.id && s.value === a.value)).length;
}
i(U0e, "countMatchingParams");
var L8 = "speed",
  J$ = "fast",
  sai = "default",
  G0e = "fast",
  Vrn = i(r => r === L8 || r === J$, "isServingTierParamId"),
  NFi = i(r => r.id === L8 ? r.value === G0e : r.id === J$ && (r.value === "true" || r.value === G0e), "isFastServingTierValue"),
  RFi = i(r => r.id === L8 ? r.value === sai || r.value === G0e : r.id === J$ && (r.value === "true" || r.value === "false" || r.value === G0e), "isKnownLeftoverServingTierValue"),
  cai = i(r => {
    const e = new Set();
    for (const s of r.variants) for (const l of s.parameterValues) e.add(l.id);
    if (e.has(J$)) return J$;
    if (e.has(L8)) return L8;
    const a = new Set(r.parameterDefinitions.map(s => s.id));
    if (a.has(J$)) return J$;
    if (a.has(L8)) return L8;
  }, "catalogServingTierKind"),
  MFi = i(r => {
    const e = new Set();
    for (const a of r.variants) for (const s of a.parameterValues) Vrn(s.id) && e.add(s.id);
    return e;
  }, "variantAuthoredServingTierIds"),
  PFi = i((r, e) => {
    const a = cai(r),
      s = e.find(m => m.id === J$),
      l = e.find(m => m.id === L8),
      u = s ?? l;
    if (a === void 0 || u === void 0) return e.map(m => ({
      id: m.id,
      value: m.value
    }));
    const p = NFi(u);
    return [...e.filter(m => !Vrn(m.id)).map(m => ({
      id: m.id,
      value: m.value
    })), a === L8 ? {
      id: L8,
      value: p ? G0e : sai
    } : {
      id: J$,
      value: p ? "true" : "false"
    }];
  }, "remapIncomingServingTierParams");