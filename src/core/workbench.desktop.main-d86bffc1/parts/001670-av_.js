function av_(e, t) {
  if (e.kind !== t.kind) return !1;
  switch (e.kind) {
    case "browse":
      return !0;
    case "manage":
      return t.kind === "manage" && e.tab === t.tab && e.scope === t.scope;
    case "detail":
      return t.kind === "detail" && e.pluginId === t.pluginId && KCo(e.returnTo) === KCo(t.returnTo);
  }
}
function YCo(e) {
  if (e.kind === "user" || e.kind === "team" || e.kind === "workspace") return e;
  if (uNe(e)) return {
    kind: "user"
  };
  if (Q0t(e)) return {
    kind: "team"
  };
  const t = zoe(e)[0];
  return t === void 0 ? {
    kind: "user"
  } : {
    kind: "workspace",
    id: t
  };
}
function cv_(e) {
  if (e.leaderboardCategory === "plugins") return e.teamDisplayName?.trim() || void 0;
  if (e.workspaceScopeEnabled) return e.selectedWorkspaceDisplayName?.trim() || void 0;
}
function lv_(e) {
  return `${e.kind}:${e.dateRange}`;
}
function YSh(e) {
  return e.trim().toLowerCase();
}
function uv_(e, t) {
  return `${e}:${YSh(t)}`;
}
function dv_(e) {
  const t = e.publisher?.logoUrl?.trim();
  return t !== void 0 && t.length !== 0;
}
function hv_(e) {
  const t = new Map();
  for (const n of e) {
    const i = [n.name, ...(n.aliases ?? [])];
    for (const r of i) {
      const s = YSh(r);
      if (s.length === 0) continue;
      const o = `${n.kind}:${s}`,
        a = t.get(o);
      a ? a.push(n) : t.set(o, [n]);
    }
  }
  return t;
}
function XSh(e) {
  return e === void 0 ? [] : [...e.skills, ...e.mcps, ...e.subagents, ...e.commands];
}
function ZSh(e, t) {
  return `${e}:${t}`;
}
function pv_(e) {
  const t = e.sourceLookup.get(uv_(e.kind, e.row.primitiveName))?.filter(i => i.isWorkspaceViewable === !0) ?? [];
  if (t.length === 0) return;
  const n = e.plugin;
  if (n !== void 0) {
    const i = u => {
        if (u.length === 1) return u[0];
        const h = u.filter(p => p.ownerWorkspaceId === void 0);
        return h.length === 1 ? h[0] : void 0;
      },
      r = t.filter(u => u.pluginId !== void 0 && u.pluginId === n.id),
      s = i(r);
    if (s !== void 0) return s;
    const o = n.marketplace?.id,
      a = o === void 0 ? void 0 : o.toString(),
      c = t.filter(u => u.pluginId === void 0 && u.marketplaceId !== void 0 && u.marketplaceId === a),
      l = i(c);
    if (l !== void 0) return l;
  }
  return t.length === 1 ? t[0] : void 0;
}
function mv_(e, t, n, i, r) {
  const s = [];
  for (const o of e) {
    const a = n.get(o.pluginId),
      c = t === "skill" ? {
        humanCount: o.humanCount,
        agentCount: o.agentCount
      } : {},
      l = pv_({
        row: o,
        kind: t,
        plugin: a,
        sourceLookup: i
      });
    if (l === void 0) continue;
    const u = r !== void 0 ? {
        sourceId: l.id,
        onRowClick: () => r(l.id, t)
      } : {
        sourceId: l.id
      },
      h = a?.publisher?.displayName,
      p = l?.authorship ?? h ?? l?.sourceLabel,
      g = l?.authorship === void 0 && h !== void 0 && h.trim().length !== 0,
      f = a !== void 0 && g && dv_(a) ? AG(a, 20) : void 0;
    if (!a) {
      if (o.pluginId !== "0") continue;
      s.push({
        id: `${o.pluginId}:${o.primitiveName}`,
        name: o.primitiveName,
        creator: p,
        creatorVisual: f,
        usageCount: o.usageCount,
        ...c,
        ...u
      });
      continue;
    }
    s.push({
      id: `${o.pluginId}:${o.primitiveName}`,
      name: o.primitiveName,
      creator: p,
      creatorVisual: f,
      usageCount: o.usageCount,
      ...c,
      ...u
    });
  }
  return s;
}
function gv_(e) {
  const t = (e.pageNumber - 1) * e.pageSize,
    n = t + e.pageSize,
    i = e.rows.length >= n,
    r = e.candidateHasMore && !e.streamComplete;
  return {
    rows: e.rows.slice(t, n),
    hasMore: e.rows.length > n || r,
    needsMoreCandidates: !i && r,
    rankOffset: t
  };
}
function fv_(e) {
  const t = NJi(3),
    n = e.primitiveUsageCacheKey ?? "default";
  let i;
  return t[0] !== e || t[1] !== n ? (i = Nb(vv_, {
    ...e
  }, n), t[0] = e, t[1] = n, t[2] = i) : i = t[2], i;
}