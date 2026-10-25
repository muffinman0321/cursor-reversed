function UUk(t, e) {
  if (t.kind !== e.kind) return !1;
  switch (t.kind) {
    case "browse":
      return !0;
    case "manage":
      return e.kind === "manage" && t.tab === e.tab && t.scope === e.scope;
    case "detail":
      return e.kind === "detail" && t.pluginId === e.pluginId && Zol(t.returnTo) === Zol(e.returnTo);
  }
}
function Jol(t) {
  if (t.kind === "user" || t.kind === "team" || t.kind === "workspace") return t;
  if (rze(t)) return {
    kind: "user"
  };
  if (DVt(t)) return {
    kind: "team"
  };
  const e = Dbe(t)[0];
  return e === void 0 ? {
    kind: "user"
  } : {
    kind: "workspace",
    id: e
  };
}
function jUk(t) {
  if (t.leaderboardCategory === "plugins") return t.teamDisplayName?.trim() || void 0;
  if (t.workspaceScopeEnabled) return t.selectedWorkspaceDisplayName?.trim() || void 0;
}
function $Uk(t) {
  return `${t.kind}:${t.dateRange}`;
}
function _ff(t) {
  return t.trim().toLowerCase();
}
function HUk(t, e) {
  return `${t}:${_ff(e)}`;
}
function WUk(t) {
  const e = t.publisher?.logoUrl?.trim();
  return e !== void 0 && e.length !== 0;
}
function GUk(t) {
  const e = new Map();
  for (const n of t) {
    const i = [n.name, ...(n.aliases ?? [])];
    for (const r of i) {
      const s = _ff(r);
      if (s.length === 0) continue;
      const o = `${n.kind}:${s}`,
        a = e.get(o);
      a ? a.push(n) : e.set(o, [n]);
    }
  }
  return e;
}
function bff(t) {
  return t === void 0 ? [] : [...t.skills, ...t.mcps, ...t.subagents, ...t.commands];
}
function yff(t, e) {
  return `${t}:${e}`;
}
function qUk(t) {
  const e = t.sourceLookup.get(HUk(t.kind, t.row.primitiveName))?.filter(i => i.isWorkspaceViewable === !0) ?? [];
  if (e.length === 0) return;
  const n = t.plugin;
  if (n !== void 0) {
    const i = u => {
        if (u.length === 1) return u[0];
        const d = u.filter(h => h.ownerWorkspaceId === void 0);
        return d.length === 1 ? d[0] : void 0;
      },
      r = e.filter(u => u.pluginId !== void 0 && u.pluginId === n.id),
      s = i(r);
    if (s !== void 0) return s;
    const o = n.marketplace?.id,
      a = o === void 0 ? void 0 : o.toString(),
      l = e.filter(u => u.pluginId === void 0 && u.marketplaceId !== void 0 && u.marketplaceId === a),
      c = i(l);
    if (c !== void 0) return c;
  }
  return e.length === 1 ? e[0] : void 0;
}
function zUk(t, e, n, i, r) {
  const s = [];
  for (const o of t) {
    const a = n.get(o.pluginId),
      l = e === "skill" ? {
        humanCount: o.humanCount,
        agentCount: o.agentCount
      } : {},
      c = qUk({
        row: o,
        kind: e,
        plugin: a,
        sourceLookup: i
      });
    if (c === void 0) continue;
    const u = r !== void 0 ? {
        sourceId: c.id,
        onRowClick: () => r(c.id, e)
      } : {
        sourceId: c.id
      },
      d = a?.publisher?.displayName,
      h = c?.authorship ?? d ?? c?.sourceLabel,
      p = c?.authorship === void 0 && d !== void 0 && d.trim().length !== 0,
      f = a !== void 0 && p && WUk(a) ? Z8(a, 20) : void 0;
    if (!a) {
      if (o.pluginId !== "0") continue;
      s.push({
        id: `${o.pluginId}:${o.primitiveName}`,
        name: o.primitiveName,
        creator: h,
        creatorVisual: f,
        usageCount: o.usageCount,
        ...l,
        ...u
      });
      continue;
    }
    s.push({
      id: `${o.pluginId}:${o.primitiveName}`,
      name: o.primitiveName,
      creator: h,
      creatorVisual: f,
      usageCount: o.usageCount,
      ...l,
      ...u
    });
  }
  return s;
}
function VUk(t) {
  const e = (t.pageNumber - 1) * t.pageSize,
    n = e + t.pageSize,
    i = t.rows.length >= n,
    r = t.candidateHasMore && !t.streamComplete;
  return {
    rows: t.rows.slice(e, n),
    hasMore: t.rows.length > n || r,
    needsMoreCandidates: !i && r,
    rankOffset: e
  };
}
function KUk(t) {
  const e = ras(3),
    n = t.primitiveUsageCacheKey ?? "default";
  let i;
  return e[0] !== t || e[1] !== n ? (i = YS(YUk, {
    ...t
  }, n), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}