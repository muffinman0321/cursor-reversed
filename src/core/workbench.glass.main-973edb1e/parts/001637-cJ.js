function cJ(t) {
  if (t.scope === "legacy" && t.syncEligibility === "server-safe") return;
  const e = jqm(t.kind, t.identifier);
  if (!e) return;
  const n = $qm(t.scopeId);
  if (!(t.syncEligibility === "server-safe" && n !== void 0 && FCi(n))) return {
    kind: t.kind,
    scope: t.scope,
    id: e,
    ...(n !== void 0 ? {
      scopeId: n
    } : {}),
    syncEligibility: t.syncEligibility
  };
}
function P0k(t) {
  return t === "skill" || t === "command" || t === "subagent" || t === "action" || t === "mode" || t === "model";
}
function M0k(t) {
  return t === "builtin" || t === "user" || t === "workspace" || t === "team" || t === "plugin" || t === "managed" || t === "legacy";
}
function Hqm(t) {
  return `${hts}${JSON.stringify([t.kind, t.scope, t.scopeId ?? null, t.id])}`;
}
function Qot(t) {
  return Hqm(t);
}
function D0k(t) {
  if (!t.startsWith(hts)) return;
  let e;
  try {
    e = JSON.parse(t.slice(hts.length));
  } catch {
    return;
  }
  if (!Array.isArray(e) || e.length !== 4) return;
  const [n, i, r, s] = e;
  if (!P0k(n) || !M0k(i) || r !== null && typeof r != "string" || typeof s != "string" || jqm(n, s) !== s) return;
  const o = r === null ? void 0 : r;
  if (o !== void 0 && $qm(o) !== o) return;
  const a = {
    kind: n,
    scope: i,
    id: s,
    ...(o !== void 0 ? {
      scopeId: o
    } : {})
  };
  return Hqm(a) === t ? a : void 0;
}
function jCi(t) {
  return D0k(t) !== void 0;
}
function N0k(t) {
  if (!(t.syncEligibility !== "server-safe" || t.scope === "legacy") && !(t.scopeId !== void 0 && FCi(t.scopeId))) return Qot(t);
}
function Wqm(t) {
  if (t === void 0) return {
    syncEligible: !1
  };
  const e = N0k(t) !== void 0,
    n = t.scope === "workspace" && t.scopeId !== void 0 ? cts(t.scopeId) : void 0,
    i = t.scopeId !== void 0 && FCi(t.scopeId) ? void 0 : Qot(t);
  return {
    ...(i !== void 0 ? {
      slashSubjectKey: i
    } : {}),
    syncEligible: e,
    ...(n !== void 0 ? {
      repoScopeId: n
    } : {})
  };
}
function iTt(t) {
  if (t === void 0) return;
  const e = t.kind;
  switch (e) {
    case "skill":
    case "command":
    case "subagent":
      return {
        kind: e,
        ...Wqm(t)
      };
    default:
      return;
  }
}
function nQa(t) {
  return t?.trim() ? "server-safe" : "local-only";
}
function Pqe(t) {
  const e = cts(t.repoScopeId);
  if (e !== void 0) return {
    scopeId: e,
    syncEligibility: "server-safe"
  };
  const n = t.localFolderPath?.trim();
  return n ? {
    scopeId: n,
    syncEligibility: "local-only"
  } : {
    scopeId: void 0,
    syncEligibility: "local-only"
  };
}
function dts(t) {
  switch (t.skillSource) {
    case "builtin":
      return cJ({
        kind: "skill",
        scope: "managed",
        identifier: t.skillId,
        syncEligibility: "server-safe"
      });
    case "plugin":
      return cJ({
        kind: "skill",
        scope: "plugin",
        identifier: t.skillId,
        scopeId: tQa({
          pluginId: t.pluginId,
          pluginName: t.plugin,
          marketplaceId: t.marketplaceId,
          marketplace: t.marketplace
        }),
        syncEligibility: nQa(t.pluginId)
      });
    case "workspace":
      {
        const e = Pqe({
          repoScopeId: t.repoScopeId,
          localFolderPath: t.localFolderPath
        });
        return cJ({
          kind: "skill",
          scope: "workspace",
          identifier: t.skillId,
          scopeId: e.scopeId,
          syncEligibility: e.syncEligibility
        });
      }
    case "user":
    case "claude":
      return cJ({
        kind: "skill",
        scope: "user",
        identifier: t.skillId,
        syncEligibility: "local-only"
      });
    default:
      return;
  }
}
function Gqm(t) {
  if (t.source === "global" || t.origin === "built-in") return cJ({
    kind: "command",
    scope: "builtin",
    identifier: t.commandName,
    syncEligibility: "server-safe"
  });
  if (t.source === "team") return cJ({
    kind: "command",
    scope: "team",
    identifier: t.commandName,
    syncEligibility: "server-safe"
  });
  if (t.source === "plugin" || t.pluginId || t.plugin) return cJ({
    kind: "command",
    scope: "plugin",
    identifier: t.commandName,
    scopeId: tQa({
      pluginId: t.pluginId,
      pluginName: t.plugin,
      marketplaceId: t.marketplaceId,
      marketplace: t.marketplace
    }),
    syncEligibility: nQa(t.pluginId)
  });
  if (t.source === "project") {
    const e = Pqe({
      repoScopeId: t.repoScopeId,
      localFolderPath: t.localFolderPath
    });
    return cJ({
      kind: "command",
      scope: "workspace",
      identifier: t.commandName,
      scopeId: e.scopeId,
      syncEligibility: e.syncEligibility
    });
  }
  return cJ({
    kind: "command",
    scope: "user",
    identifier: t.commandName,
    syncEligibility: "local-only"
  });
}
function qqm(t) {
  const e = t.subagentName ?? t.subagentType,
    n = t.subagentSource?.trim().toLowerCase();
  if (n === "plugin" || t.pluginId || t.plugin) return cJ({
    kind: "subagent",
    scope: "plugin",
    identifier: e,
    scopeId: tQa({
      pluginId: t.pluginId,
      pluginName: t.plugin,
      marketplaceId: t.marketplaceId,
      marketplace: t.marketplace
    }),
    syncEligibility: nQa(t.pluginId)
  });
  if (n === "workspace" || t.repoScopeId || t.localFolderPath) {
    const i = Pqe({
      repoScopeId: t.repoScopeId,
      localFolderPath: t.localFolderPath
    });
    return cJ({
      kind: "subagent",
      scope: "workspace",
      identifier: e,
      scopeId: i.scopeId,
      syncEligibility: i.syncEligibility
    });
  }
  return n === "builtin" || t.subagentType !== void 0 && t.subagentType !== "custom" && !n ? cJ({
    kind: "subagent",
    scope: "managed",
    identifier: e,
    syncEligibility: "server-safe"
  }) : cJ({
    kind: "subagent",
    scope: "user",
    identifier: e,
    syncEligibility: "local-only"
  });
}
var iQa,
  hts,
  L0k = L({
    "slash-item-identity.ts"() {
      "use strict";

      E(), Ves(), iQa = /\.(md|mdc|markdown|txt)$/i, hts = "slash:v1:";
    }
  });
function zqm(t, e) {
  return Number.isFinite(t) && t > 0 ? t : e;
}
function $Ci(t, e) {
  return Number.isFinite(t) && t >= 0 ? t : e;
}
function Vqm(t, e) {
  return Number.isInteger(t) && t >= 0 ? t : e;
}
function O0k(t, e) {
  if (t === void 0) return e;
  const n = [...new Set(t.filter(i => Number.isInteger(i) && i >= 0))].sort((i, r) => i - r);
  return n.length > 0 ? n : e;
}
function Kqm(t) {
  if (t === void 0) return aG;
  const e = sQa.get(t);
  if (e !== void 0) return e;
  const n = {
    halfLifeMs: zqm(t.halfLifeMs ?? aG.halfLifeMs, aG.halfLifeMs),
    teamPseudoCountCap: $Ci(t.teamPseudoCountCap ?? aG.teamPseudoCountCap, aG.teamPseudoCountCap),
    teamMinSampleCount: $Ci(t.teamMinSampleCount ?? aG.teamMinSampleCount, aG.teamMinSampleCount),
    teamMinScore: $Ci(t.teamMinScore ?? aG.teamMinScore, aG.teamMinScore),
    discoveryPersonalRecencyWindowMs: $Ci(t.discoveryPersonalRecencyWindowMs ?? aG.discoveryPersonalRecencyWindowMs, aG.discoveryPersonalRecencyWindowMs),
    policy: t.policy ?? aG.policy,
    visibleItemCount: Vqm(t.visibleItemCount ?? aG.visibleItemCount, aG.visibleItemCount),
    discoverySlotIndices: O0k(t.discoverySlotIndices, aG.discoverySlotIndices),
    protectedTopCount: Vqm(t.protectedTopCount ?? aG.protectedTopCount, aG.protectedTopCount),
    maxDiscoveryScoreDeficit: t.maxDiscoveryScoreDeficit === Number.POSITIVE_INFINITY ? Number.POSITIVE_INFINITY : $Ci(t.maxDiscoveryScoreDeficit ?? aG.maxDiscoveryScoreDeficit, aG.maxDiscoveryScoreDeficit),
    discoverySeed: t.discoverySeed ?? aG.discoverySeed
  };
  return sQa.set(t, n), n;
}
function F0k(t) {
  return Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : 0;
}
function Yqm(t) {
  return t !== void 0 && Number.isInteger(t) && t >= 0 ? t : void 0;
}
function B0k(t, e, n = pts) {
  const i = t?.counters.selected ?? 0,
    r = t?.lastAt.selectedAtMs;
  if (!(i > 0) || r === void 0) return 0;
  const s = zqm(n, pts),
    o = Math.max(0, e - r);
  return i * .5 ** (o / s);
}
function U0k(t, e) {
  const n = t.evidence.teamPrior;
  return t.syncEligibility !== "server-safe" || n === void 0 || !Number.isFinite(n.sampleCount) || n.sampleCount < e.teamMinSampleCount ? 0 : F0k(n.score);
}
function Xqm(t, e, n) {
  const i = B0k(t.evidence.local, e, n.halfLifeMs),
    r = Yqm(t.evidence.legacyMruRank),
    s = i === 0 && r !== void 0 ? 1 / (r + 1) : 0,
    o = U0k(t, n),
    a = n.teamPseudoCountCap * o;
  return {
    personalEvidence: i,
    localEvidence: i,
    legacyEvidence: s,
    teamShare: o,
    teamPseudoCount: a
  };
}
function j0k(t, e, n) {
  const i = t.evidence.local,
    r = i?.counters.selected ?? 0,
    s = i?.lastAt.selectedAtMs;
  return r > 0 && (s === void 0 || Math.max(0, e - s) <= n.discoveryPersonalRecencyWindowMs) || Yqm(t.evidence.legacyMruRank) !== void 0;
}
function Qqm(t, e, n, i, r) {
  return r.skillsOnly && t.subjectKind !== "skill" ? !1 : t.syncEligibility === "server-safe" && !t.isPinned && !j0k(t, i, n) && e.teamShare >= n.teamMinScore && (t.evidence.teamPrior?.sampleCount ?? 0) >= n.teamMinSampleCount;
}
function $0k(t, e, n, i) {
  return Qqm(t, e, n, i, {
    skillsOnly: !0
  });
}
function H0k(t, e, n) {
  const i = Kqm(n),
    r = Xqm(t, e, i);
  return Qqm(t, r, i, e, {
    skillsOnly: !1
  });
}
function W0k(t, e, n) {
  return t.isPinned ? "pinned" : e.personalEvidence > 0 ? n.policy !== "strict_tiers" && e.teamPseudoCount > e.personalEvidence ? "team_boosted_personal" : "local_usage" : e.legacyEvidence > 0 ? "legacy_mru" : e.teamPseudoCount > 0 ? "team_prior" : "static_fallback";
}
function G0k(t, e, n) {
  const i = Xqm(t, e, n),
    r = n.policy === "strict_tiers" ? i.localEvidence > 0 ? i.localEvidence : i.legacyEvidence > 0 ? i.legacyEvidence : i.teamPseudoCount : i.personalEvidence + i.legacyEvidence + i.teamPseudoCount;
  return {
    candidate: t,
    decision: {
      item: t.item,
      subjectKey: t.subjectKey,
      score: r > 0 ? Math.log2(1 + r) : 0,
      reason: W0k(t, i, n),
      personalEvidence: i.personalEvidence,
      teamPseudoCount: i.teamPseudoCount,
      teamShare: i.teamShare,
      discoveryEligible: $0k(t, i, n, e),
      discoveryInserted: !1,
      isPinned: t.isPinned
    }
  };
}
function Zqm(t) {
  switch (t) {
    case "pinned":
      return 6;
    case "local_usage":
      return 5;
    case "legacy_mru":
      return 4;
    case "team_prior":
      return 3;
    case "team_boosted_personal":
      return 1;
    case "team_discovery_slot":
      return 1;
    case "static_fallback":
      return 0;
    default:
      return t;
  }
}
function q0k(t, e, n, i) {
  if (t.decision.isPinned !== e.decision.isPinned) return Number(e.decision.isPinned) - Number(t.decision.isPinned);
  if (i.policy === "strict_tiers") {
    const a = Zqm(e.decision.reason) - Zqm(t.decision.reason);
    if (a !== 0) return a;
  }
  const r = e.decision.score - t.decision.score;
  if (r !== 0) return r;
  const s = t.decision.personalEvidence > 0,
    o = e.decision.personalEvidence > 0;
  return s !== o ? Number(o) - Number(s) : n.compareFallback({
    first: t.candidate,
    second: e.candidate
  });
}
function Jqm(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1) e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function z0k(t, e) {
  return t.filter(n => n.decision.discoveryEligible).sort((n, i) => {
    const r = i.decision.teamShare - n.decision.teamShare;
    return r !== 0 ? r : Jqm(`${e.discoverySeed}\0${n.candidate.subjectKey}`) - Jqm(`${e.discoverySeed}\0${i.candidate.subjectKey}`);
  });
}
function V0k(t, e, n, i) {
  if (n < i.protectedTopCount || n >= i.visibleItemCount || n >= t.length) return !1;
  const r = t[n];
  return r === void 0 || r.decision.isPinned ? !1 : e.decision.score + i.maxDiscoveryScoreDeficit >= r.decision.score;
}
function K0k(t, e) {
  if (e.policy !== "floating_team_slots") return [...t];
  const n = z0k(t, e);
  if (n.length === 0) return [...t];
  let i = [...t];
  const r = [...n];
  let s = -1;
  for (const o of e.discoverySlotIndices) {
    if (r.length === 0) break;
    for (let a = 0; a < r.length; a++) {
      const l = r[a],
        c = i.indexOf(l);
      if (c >= 0 && c < e.visibleItemCount) {
        i = i.map(p => p === l ? {
          ...p,
          decision: {
            ...p.decision,
            reason: "team_discovery_slot",
            discoveryInserted: !0
          }
        } : p), s = Math.max(s, c), r.splice(a, 1);
        break;
      }
      const u = i.findIndex(p => !p.decision.isPinned),
        d = u === -1 ? i.length : u,
        h = Math.max(o, e.protectedTopCount, d, s + 1);
      if (V0k(i, l, h, e)) {
        i = i.filter(p => p !== l), i.splice(h, 0, {
          ...l,
          decision: {
            ...l.decision,
            reason: "team_discovery_slot",
            discoveryInserted: !0
          }
        }), s = h, r.splice(a, 1);
        break;
      }
    }
  }
  return i;
}
function Y0k(t) {
  const e = Kqm(t.config),
    n = t.candidates.map(s => G0k(s, t.nowMs, e)).sort((s, o) => q0k(s, o, t, e)),
    i = K0k(n, e),
    r = new Map(n.map((s, o) => [s.candidate.subjectKey, o]));
  return {
    policyId: ezm,
    policyVersion: rQa,
    evidenceRevision: t.evidenceRevision,
    decidedAtMs: t.nowMs,
    ordered: i.map((s, o) => ({
      ...s.decision,
      baseRank: r.get(s.candidate.subjectKey) ?? o,
      finalRank: o
    }))
  };
}
var ezm,
  rQa,
  pts,
  tzm,
  nzm,
  izm,
  rzm,
  aG,
  sQa,
  X0k = L({
    "slash-ranking.ts"() {
      "use strict";

      E(), ezm = "slash-frecency-team-discovery", rQa = "tray-team-discovery-v2", pts = 10080 * 60 * 1e3, tzm = .8, nzm = 5, izm = .05, rzm = 672 * 60 * 60 * 1e3, aG = {
        halfLifeMs: pts,
        teamPseudoCountCap: tzm,
        teamMinSampleCount: nzm,
        teamMinScore: izm,
        discoveryPersonalRecencyWindowMs: rzm,
        policy: "strict_tiers",
        visibleItemCount: 5,
        discoverySlotIndices: [3, 4],
        protectedTopCount: 3,
        maxDiscoveryScoreDeficit: .25,
        discoverySeed: ""
      }, sQa = new WeakMap();
    }
  });
function szm(t) {
  return t.trim().split(/\s+/).filter(Boolean);
}
function Q0k(t) {
  const e = t.trim(),
    n = e[0];
  if (n === '"' || n === "'") {
    const i = e.indexOf(n, 1);
    if (i !== -1) return e.slice(0, i + 1);
  }
  return szm(e)[0];
}
function Z0k(t) {
  const e = Q0k(t);
  if (!e) return !1;
  const i = e.replace(/^["']|["']$/g, "").replaceAll("\\", "/").split("/"),
    r = (i[i.length - 1] ?? "").replace(/\.exe$/i, "").toLowerCase();
  return azm.has(r);
}
function ozm(t, e) {
  if (t.length > e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function J0k(t, e) {
  return t.commandName.localeCompare(e.commandName);
}
function oQa(t) {
  const e = new Set(),
    n = [];
  for (const r of t) {
    const s = r.trim();
    if (!s || e.has(s)) continue;
    e.add(s);
    const o = szm(s),
      a = o[0] ?? s;
    n.push({
      id: s,
      label: s,
      value: s,
      commandName: a,
      tokenCount: o.length,
      indentLevel: 0,
      tokens: o,
      ancestorIds: [s]
    });
  }
  n.sort(J0k);
  for (let r = 0; r < n.length; r++) {
    const s = n[r],
      o = new Set(s.tokens);
    let a,
      l = !1;
    for (let c = 0; c < r; c++) {
      const u = n[c];
      if (u.commandName !== s.commandName || u.tokenCount >= s.tokenCount) continue;
      let d = !0;
      for (const p of u.tokens) if (!o.has(p)) {
        d = !1;
        break;
      }
      if (!d) continue;
      const h = ozm(u.tokens, s.tokens);
      if (a === void 0) {
        a = u, l = h;
        continue;
      }
      if (u.tokenCount > a.tokenCount) {
        a = u, l = h;
        continue;
      }
      u.tokenCount === a.tokenCount && h && !l && (a = u, l = !0);
    }
    a !== void 0 && (s.indentLevel = a.indentLevel + 1, s.ancestorIds = [...a.ancestorIds, s.id]);
  }
  const i = n.filter(r => !n.some(s => s.id !== r.id && s.tokenCount < r.tokenCount && ozm(s.tokens, r.tokens))).map(r => r.id);
  return {
    options: n,
    defaultSelectedOptionIds: i
  };
}
function mts(t) {
  return t.split(" ")[0] ?? t;
}
function ewk(t, e) {
  const n = oQa(t),
    i = [...n.defaultSelectedOptionIds];
  if (!e || e.length === 0) return {
    defaultSelectedOptionIds: i,
    hasClassifierSuggestions: !1
  };
  const r = [],
    s = new Set();
  for (const a of e) {
    const l = n.options.find(d => d.id === a);
    if (l) {
      r.push(l.id), s.add(mts(l.id));
      continue;
    }
    const c = n.options.filter(d => d.id.startsWith(`${a} `) || d.id === a),
      u = n.options.filter(d => a.startsWith(`${d.id} `) || a === d.id);
    if (u.length > 0) {
      const d = u.reduce((h, p) => h.id.length > p.id.length ? h : p);
      r.push(d.id), s.add(mts(d.id));
    } else if (c.length > 0) {
      const d = c.reduce((h, p) => h.id.length < p.id.length ? h : p);
      r.push(d.id), s.add(mts(d.id));
    }
  }
  if (r.length === 0) return {
    defaultSelectedOptionIds: i,
    hasClassifierSuggestions: !1
  };
  const o = i.filter(a => !s.has(mts(a)));
  return {
    defaultSelectedOptionIds: [...new Set([...o, ...r])],
    hasClassifierSuggestions: !0
  };
}
var azm,
  twk = L({
    "terminal-allowlist.ts"() {
      "use strict";

      E(), azm = new Set(["ash", "bash", "csh", "dash", "fish", "ksh", "powershell", "pwsh", "sh", "tcsh", "zsh", "cmd"]);
    }
  });
function nwk() {
  let t = "",
    e = "";
  return {
    shouldSendHostText(n) {
      return n.length > 0 && n !== t && n !== e;
    },
    commitHostText(n) {
      t = n;
    },
    resolveVmText(n) {
      return n.length === 0 || n === t || n === e ? null : (e = n, n);
    }
  };
}
function iwk(t) {
  const e = lzm.find(i => i.code === t.code);
  if (e === void 0) return null;
  const n = t.shiftKey || e.forceShift;
  return {
    keysym: n ? e.keysym - 32 : e.keysym,
    withShift: n
  };
}
var lzm,
  aQa,
  lQa,
  czm,
  rwk = L({
    "vnc-clipboard.ts"() {
      "use strict";

      E(), lzm = [{
        code: "KeyA",
        keysym: 97,
        forceShift: !1
      }, {
        code: "KeyC",
        keysym: 99,
        forceShift: !1
      }, {
        code: "KeyV",
        keysym: 118,
        forceShift: !0
      }, {
        code: "KeyX",
        keysym: 120,
        forceShift: !1
      }, {
        code: "KeyZ",
        keysym: 122,
        forceShift: !1
      }], aQa = 65507, lQa = 65505, czm = [[65511, "MetaLeft"], [65512, "MetaRight"], [65513, "AltLeft"], [65514, "AltRight"], [65515, "SuperLeft"], [65516, "SuperRight"]];
    }
  });
function HCi(t) {
  return t.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
}
function fts(t) {
  let e = encodeURIComponent(t);
  return e = e.replace(/%/g, "_"), e.length > cQa && (e = e.slice(0, cQa)), e;
}
var WCi,
  GCi,
  uzm,
  cQa,
  swk = L({
    "workspace-paths.ts"() {
      "use strict";

      E(), WCi = ".cursor/projects", GCi = "agent-transcripts", uzm = "local-experiment-overrides.json", cQa = 200;
    }
  }),
  zo = L({
    "browser.ts"() {
      E(), NYa(), oyk(), UHm(), fyk(), Syk(), nWm(), Byk(), IHm(), Uyk(), jyk(), Kyk(), Xyk(), e1k(), n1k(), a1k(), d1k(), f1k(), v1k(), _1k(), w1k(), RWm(), C1k(), A1k(), R1k(), O1k(), F1k(), G1k(), z1k(), sSk(), aSk(), cSk(), uSk(), pSk(), fSk(), PXa(), Yes(), tqm(), tkk(), skk(), akk(), ckk(), y0k(), x0k(), Ves(), R0k(), L0k(), X0k(), twk(), rwk(), swk(), T1k();
    }
  }),
  Mqe = L({
    "repoUtils.js"() {
      "use strict";

      E(), zo();
    }
  });
function uQa(t) {
  const e = t.toLowerCase();
  return e === mzm ? qCi : e;
}
function owk(t) {
  return QXa(t);
}
function dzm(t) {
  return k0k(t);
}
function $In(t) {
  try {
    const e = new URL(t),
      n = e.pathname.split("/").filter(Boolean),
      i = e.hostname.toLowerCase(),
      r = n.length >= 4 && n[2] === "pull",
      s = i === "bitbucket.org" && n.length >= 4 && n[2] === "pull-requests";
    if (!r && !s) return;
    const o = Number.parseInt(n[3], 10);
    if (!Number.isFinite(o)) return;
    const a = n[0],
      l = n[1];
    return !pzm.test(i) || !fQa.test(a) || !fQa.test(l) ? void 0 : {
      hostname: i,
      owner: a,
      repo: l,
      prNumber: o
    };
  } catch {
    return;
  }
}
function awk(t) {
  const e = $In(t);
  if (e) return cg(`${e.hostname}/${e.owner}/${e.repo}`);
}
function ap(t) {
  const e = t?.trim();
  if (!e) return "";
  const n = lI(e);
  if (n !== void 0) {
    const o = n.provider === "github" ? qCi : new URL(n.canonicalUrl).hostname,
      a = n.provider === "github" ? "pull" : "pr";
    return `${o}/${n.owner.toLowerCase()}/${n.repo.toLowerCase()}/${a}/${n.prNumber}`;
  }
  const i = $In(e);
  if (!i) return e;
  const r = i.hostname === "bitbucket.org" ? "pull-requests" : "pull";
  return `${uQa(i.hostname)}/${i.owner.toLowerCase()}/${i.repo.toLowerCase()}/${r}/${i.prNumber}`;
}
function lwk(t) {
  const e = t.lastIndexOf("pull");
  if (e >= 2) return t.slice(0, e);
  const n = t.lastIndexOf("merge_requests");
  if (n >= 1) {
    const s = t[n - 1] === "-" ? n - 1 : n;
    if (s >= 1) return t.slice(0, s);
  }
  const i = t.lastIndexOf("pullrequest");
  if (i >= 1) return t.slice(0, i);
  const r = t.lastIndexOf("pull-requests");
  if (r >= 2) return t.slice(0, r);
}
function rTt(t) {
  const e = t?.trim();
  if (!e) return;
  const n = lI(e);
  if (n !== void 0) return Oqm(n);
  try {
    const i = new URL(e),
      r = lwk(i.pathname.split("/").filter(Boolean));
    if (r === void 0 || r.length === 0) return;
    const s = [...r],
      o = s.length - 1;
    s[o] = s[o]?.replace(/\.git$/, "") ?? "";
    const a = s.filter(Boolean).join("/");
    return a ? `${i.protocol}//${i.host}/${a}` : void 0;
  } catch {
    return;
  }
}
function dQa(t) {
  const e = t?.trim();
  if (!e) return;
  const n = LIn(e);
  if (n !== void 0) return n;
  try {
    const i = new URL(e),
      r = i.pathname.split("/").filter(Boolean);
    if (r.length === 0) return;
    const s = [...r],
      o = s.length - 1,
      a = s[o] ?? "";
    s[o] = a.endsWith(".git") ? a.slice(0, -4) : a;
    const l = s.filter(Boolean).join("/");
    if (!l) return;
    const c = uQa(i.hostname),
      u = c === qCi ? l.toLowerCase() : l;
    return `${c}/${u}`;
  } catch {
    return e;
  }
}
function sTt(t, e) {
  const n = dQa(t),
    i = dQa(e);
  return !!(n && i && n === i);
}
function gts(t) {
  const e = EO(t);
  if (e) try {
    const n = new URL(e),
      i = n.pathname.split("/").filter(Boolean);
    return i.length !== 2 || uQa(n.hostname) !== qCi ? void 0 : {
      owner: i[0],
      repo: i[1]
    };
  } catch {
    return;
  }
}
function oTt(t) {
  const e = EO(t);
  if (e) return wbt(e);
}
function cwk(t) {
  const e = EO(t);
  if (e) return oLo(e);
}
function hQa(t) {
  const {
      repoUrl: e,
      selectedMachineName: n,
      includeSharedAssignmentAllowedLabel: i,
      poolName: r
    } = t,
    s = oTt(e);
  if (!s) {
    const c = EO(e),
      u = c ? ` "${c}"` : "";
    throw new Error(`Cannot use private worker: unable to determine repository from remote URL${u}. Please ensure this is a valid Git repository URL.`);
  }
  const o = new hCe({
      key: "repo",
      value: s
    }),
    a = n?.trim();
  if (a) {
    const c = [o, new hCe({
      key: "name",
      value: a
    })];
    return i && c.push(new hCe({
      key: mQa,
      value: "true"
    })), c;
  }
  const l = r?.trim();
  return l && l.length > 0 ? [o, new hCe({
    key: "pool",
    value: l
  })] : [o];
}
function pQa(t) {
  const e = t.selectedMachineName.trim();
  return e ? [new hCe({
    key: "name",
    value: e
  }), new hCe({
    key: mQa,
    value: "true"
  })] : [];
}
function hzm(t) {
  const e = gts(t.repoUrl);
  if (!e) return;
  const n = t.baseBranch.trim(),
    i = t.headBranch.trim();
  if (!n || !i || n === i) return;
  const r = new URL("https://github.com");
  return r.pathname = `/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/compare/${encodeURIComponent(n)}...${encodeURIComponent(i)}`, r.searchParams.set("expand", "1"), r.toString();
}
var mQa,
  pzm,
  fQa,
  qCi,
  mzm,
  nS = L({
    "githubUtils.js"() {
      "use strict";

      E(), _a(), Hu(), Mqe(), zo(), mQa = "cursor.private_worker.shared_assignment_allowed", pzm = /^[a-z0-9.-]+$/, fQa = /^[A-Za-z0-9_.-]+$/, qCi = "github.com", mzm = "www.github.com";
    }
  });
function zCi(t) {
  return t !== void 0 && gzm.has(t);
}
function fzm(t) {
  return zCi(t) || t === Ou.MULTITASK_SPLIT_PRS;
}
function vts(t, e) {
  return `${t}
${e}`;
}
var gzm,
  vzm,
  HIn,
  _zm,
  WIn = L({
    "composerGitActionStatusService.js"() {
      "use strict";

      E(), Xn(), qt(), Ve(), kt(), Un(), Su(), nS(), gzm = new Set([Ou.DIFF_TAB_COMMIT, Ou.DIFF_TAB_COMMIT_AND_PUSH, Ou.DIFF_TAB_PUSH, Ou.DIFF_TAB_CREATE_PR, Ou.DIFF_TAB_FIX_MERGE_CONFLICTS, Ou.DIFF_TAB_CREATE_BRANCH]), vzm = 300 * 1e3, HIn = gl("composerGitActionStatusService"), _zm = class extends at {
        constructor() {
          super(...arguments), this._holds = new Map(), this._releases = this._register(new ua()), this._onDidChangeOngoingGitAction = this._register(new Ze()), this.onDidChangeOngoingGitAction = this._onDidChangeOngoingGitAction.event;
        }
        getOngoingGitAction(t, e) {
          const n = ap(e?.prUrl);
          return (n ? this._holds.get(vts(t, n))?.reason : void 0) ?? this._holds.get(vts(t, ""))?.reason;
        }
        setOngoingGitAction(t, e, n) {
          const i = vts(t, ap(n?.prUrl)),
            r = this._holds.get(i)?.reason !== e;
          this._holds.set(i, {
            composerId: t,
            reason: e
          });
          const s = new Pt();
          this._releases.set(i, s);
          const o = () => this._clearHolds(t, [i]);
          if ($l(o, vzm, s), n?.releaseWhen) {
            const a = n.releaseWhen(o);
            s.isDisposed ? a.dispose() : s.add(a);
          }
          r && this._onDidChangeOngoingGitAction.fire({
            composerId: t
          });
        }
        clearOngoingGitAction(t, e) {
          this._clearHolds(t, [vts(t, ap(e?.prUrl))]);
        }
        clearAllOngoingGitActions(t) {
          this._clearHolds(t, [...this._holds].filter(([, e]) => e.composerId === t).map(([e]) => e));
        }
        _clearHolds(t, e) {
          let n = !1;
          for (const i of e) this._releases.deleteAndDispose(i), n = this._holds.delete(i) || n;
          n && this._onDidChangeOngoingGitAction.fire({
            composerId: t
          });
        }
      }, Cn(HIn, _zm, 1, 1);
    }
  });
function uwk(t) {
  const e = t.search(/\S/);
  if (e === -1) return "";
  const n = t.indexOf(`
`, e);
  return t.slice(e, n === -1 ? t.length : n).trimEnd();
}
function dwk(t, e) {
  return t.length <= e ? t : `${t.slice(0, e).trimEnd()}\u2026`;
}
function hwk(t) {
  const e = t || "";
  if (e.length === 0) return "";
  const n = new Bse();
  n.update(e);
  const i = n.digest(),
    r = GIn.get(i);
  if (r !== void 0) return r;
  const s = e.replace(/<think>(.*?)<\/think>/gs, "$1").replace(/<think>(.*)$/gs, "$1"),
    o = nch({
      value: s
    }).replace(/\s+/g, " ").trim();
  if (GIn.size >= bzm) {
    const a = GIn.keys().next().value;
    a !== void 0 && GIn.delete(a);
  }
  return GIn.set(i, o), o;
}
function VCi(t, e) {
  const n = xes(t ?? ""),
    i = uwk(n);
  if (i.length === 0) return;
  const r = e === void 0 ? i : i.slice(0, e * 8 + 128),
    s = hwk(r);
  if (s.length !== 0) return e === void 0 || s.length <= e ? s : dwk(s, e);
}
var gQa,
  bzm,
  GIn,
  _ts = L({
    "stripMarkdownToPlainText.js"() {
      "use strict";

      E(), zo(), yy(), hci(), gQa = 280, bzm = 256, GIn = new Map();
    }
  });
function lG(t) {
  if (t) try {
    const e = JSON.parse(t),
      n = kzm.safeParse(e);
    return n.success ? n.data : void 0;
  } catch {
    return;
  }
}
function yzm(t) {
  if (!t) return !1;
  try {
    const e = JSON.parse(t);
    return !!e && typeof e == "object" && e.type === "doc" && Array.isArray(e.content);
  } catch {
    return !1;
  }
}
function Szm(t) {
  const e = () => (t.content ?? []).map(Szm).join("");
  switch (t.type) {
    case "text":
      return t.text ?? "";
    case "hardBreak":
      return `
`;
    case "mention":
    case "mentionNode":
      {
        const n = t.attrs?.label;
        return typeof n != "string" || n.length === 0 ? e() : t.attrs?.mentionTypeRaw === "reference" || n.startsWith("@") ? n : `@${n}`;
      }
    case "commandNode":
      {
        const n = t.attrs?.name;
        return typeof n == "string" && n.length > 0 ? `/${n}` : e();
      }
    default:
      return e();
  }
}
function vQa(t) {
  return lG(t)?.content.map(Szm).join(`
`);
}
var _Qa,
  kzm,
  KCi = L({
    "promptInputRichText.js"() {
      "use strict";

      E(), Ng(), _Qa = Ge.lazy(() => Ge.object({
        type: Ge.string().optional(),
        text: Ge.string().optional(),
        attrs: Ge.record(Ge.string(), Ge.unknown()).optional(),
        content: Ge.array(_Qa).optional()
      }).passthrough()), kzm = Ge.object({
        type: Ge.literal("doc"),
        content: Ge.array(_Qa)
      }).passthrough();
    }
  });
function wzm(t, e, n) {
  const i = () => (t.content ?? []).map(r => wzm(r, e, n)).join("");
  switch (t.type) {
    case "text":
      return Array.isArray(t.marks) && t.marks.some(s => s?.type === "code") ? `\`${t.text ?? ""}\`` : t.text ?? "";
    case "hardBreak":
      return `
` + n;
    case "mention":
    case "mentionNode":
      {
        if (e?.skipMentionsAndCommands) return "";
        const r = Pzm.safeParse(t.attrs);
        return r.success ? r.data.rawText && r.data.rawText.length > 0 ? r.data.rawText : r.data.label && r.data.label.length > 0 ? r.data.label : r.data.uuid && r.data.uuid.length > 0 ? `@${r.data.uuid}` : "" : i();
      }
    case "commandNode":
      {
        if (e?.skipMentionsAndCommands) return "";
        const r = Mzm.safeParse(t.attrs);
        return r.success ? r.data.name && r.data.name.length > 0 ? `/${r.data.name}` : "/" : i();
      }
    default:
      return i();
  }
}
function bts(t) {
  return {
    type: "doc",
    content: [{
      type: "paragraph",
      content: t.length > 0 ? [{
        type: "text",
        text: t
      }] : []
    }]
  };
}
function pwk(t) {
  const e = t.split(/\r\n|\r|\n/);
  for (; e.length > 0 && e[0] === "";) e.shift();
  for (; e.length > 0 && e[e.length - 1] === "";) e.pop();
  return e.length === 0 ? bts("") : {
    type: "doc",
    content: e.map(n => ({
      type: "paragraph",
      content: n.length > 0 ? [{
        type: "text",
        text: n
      }] : []
    }))
  };
}
function Czm(t) {
  const e = t.content.at(-1);
  if (e?.type === "paragraph") return e.content ??= [], e;
  const n = {
    type: "paragraph",
    content: []
  };
  return t.content.push(n), n;
}
function yts(t, e) {
  if (e.length === 0) return;
  const n = t.at(-1);
  if (n?.type === "text" && typeof n.text == "string") {
    n.text += e;
    return;
  }
  t.push({
    type: "text",
    text: e
  });
}
function Tzm(t) {
  const e = t.at(-1);
  return e?.type === "text" && typeof e.text == "string" && /\s$/.test(e.text);
}
function bQa(t) {
  return t.type === "text" ? (t.text ?? "").length > 0 : (t.content ?? []).some(bQa);
}
function mwk(t) {
  const e = [...t.content];
  for (; e.length > 0 && e[0]?.type === "paragraph" && !bQa(e[0]);) e.shift();
  for (; e.length > 0 && e.at(-1)?.type === "paragraph" && !bQa(e.at(-1));) e.pop();
  return {
    ...t,
    content: e.length > 0 ? e : [{
      type: "paragraph",
      content: []
    }]
  };
}
function fwk(t) {
  const e = t.name?.trim() ?? "";
  return {
    type: "commandNode",
    attrs: {
      id: e,
      name: e,
      content: t.content ?? ""
    }
  };
}
function gwk(t) {
  const e = t.name?.trim() || "Untitled Agent",
    n = t.agentId?.trim() || e;
  return {
    type: "mentionNode",
    attrs: {
      id: `past-chat:${n}`,
      uuid: `past-chat:${n}`,
      label: `@${e}`,
      rawText: e,
      mentionTypeRaw: "subagent"
    }
  };
}
function Ezm(t) {
  const e = t.trim();
  return {
    type: "mentionNode",
    attrs: {
      id: `subagent:${e}`,
      uuid: `subagent:${e}`,
      label: e,
      rawText: `subagent(${e})`,
      mentionTypeRaw: "subagent"
    }
  };
}
function Izm(t) {
  return t.some(e => e.type && Lzm.has(e.type) ? !0 : Array.isArray(e.children) ? Izm(e.children) : !1);
}
function vwk(t) {
  const e = t.data?.relativeWorkspacePath ?? "",
    n = e.split("/").pop() || e || "code",
    i = t.data?.startLineNumber ?? 1,
    r = t.data?.lines?.length ?? 1,
    s = i + r - 1;
  return `@${n}:${i}${s === i ? "" : `-${s}`}`;
}
function yQa(t) {
  const e = [];
  for (const n of t) switch (n.type) {
    case "text":
      e.push({
        type: "text",
        text: n.text ?? ""
      });
      break;
    case "linebreak":
      e.push({
        type: "hardBreak"
      });
      break;
    case "slash-command":
      e.push(fwk({
        name: n.data?.commandName,
        content: n.data?.commandContent
      }));
      break;
    case "past-chat":
      e.push(gwk({
        agentId: n.data?.agentId,
        name: n.data?.name
      }));
      break;
    case "subagent-pill":
      {
        const i = n.data?.subagentName?.trim() || n.data?.label?.trim();
        i && e.push(Ezm(i));
        break;
      }
    case "code-chunk":
      e.push({
        type: "text",
        text: vwk(n)
      });
      break;
    default:
      Array.isArray(n.children) && e.push(...yQa(n.children));
      break;
  }
  return e;
}
function _wk(t) {
  if (t?.trimStart().startsWith("{")) try {
    const e = JSON.parse(t),
      n = Nzm.safeParse(e);
    if (!n.success) return;
    const i = n.data.root.children;
    if (!Izm(i)) return;
    const r = [];
    for (const s of i) {
      if (s.type === "paragraph") {
        r.push({
          type: "paragraph",
          content: Array.isArray(s.children) ? yQa(s.children) : []
        });
        continue;
      }
      r.push({
        type: "paragraph",
        content: yQa([s])
      });
    }
    return mwk({
      type: "doc",
      content: r
    });
  } catch {
    return;
  }
}
function mzt(t) {
  if (yzm(t)) return t;
  const e = _wk(t);
  return e ? JSON.stringify(e) : t;
}
function Sts(t) {
  const e = dX(t);
  if (e !== void 0) return e;
  if (!t) return;
  const n = mzt(t);
  if (n !== t) {
    const i = dX(n);
    if (i !== void 0) return i;
  }
  if (!t.trimStart().startsWith("{")) return t;
  try {
    const r = JSON.parse(t).root;
    if (r && Array.isArray(r.children)) return SQa(r.children);
  } catch {}
  return t;
}
function dX(t, e) {
  const n = lG(t);
  return n ? xzm(n, e) : void 0;
}
function xzm(t, e) {
  const n = [];
  return Oqr(t, pOa, i => {
    n.push(i.prefix + (i.block ? wzm(i.block, e, i.continuationIndent) : ""));
  }), n.join(`
`);
}
function Azm(t) {
  if (t !== void 0 && !(!t.includes('"mention') && !t.includes('"command'))) return dX(t, {
    skipMentionsAndCommands: !0
  })?.length;
}
function SQa(t) {
  let e = "";
  for (const n of t) {
    if (!n || typeof n != "object") continue;
    const i = n;
    i.type === "text" && typeof i.text == "string" && (e += i.text), Array.isArray(i.children) && (e += SQa(i.children));
  }
  return e;
}
function qIn(t) {
  if ((t.context?.selectedImages?.length ?? 0) > 0 || (t.context?.selectedVideos?.length ?? 0) > 0) return !1;
  const e = t.text ?? "";
  if (e.trim() === "") return !0;
  if (!e.trimStart().startsWith("{")) return e.trim() === "";
  try {
    const i = JSON.parse(e).root;
    if (i && Array.isArray(i.children)) return SQa(i.children).trim() === "";
    const r = dX(e);
    if (r !== void 0) return r.trim() === "";
  } catch {}
  return e.trim() === "";
}
function dbe(t, e) {
  return lG(t) ?? pwk(e);
}
function kts(t, e, n) {
  const i = lG(t) ?? bts(e),
    r = Czm(i),
    s = r.content ?? (r.content = []);
  s.length > 0 && !Tzm(s) && yts(s, " ");
  for (const o of n) s.push({
    type: "mentionNode",
    attrs: {
      id: o.id,
      uuid: o.uuid,
      label: o.label,
      rawText: o.rawText,
      plainText: o.plainText,
      mentionType: o.mentionType,
      mentionTypeRaw: o.mentionTypeRaw,
      chipIcon: o.chipIcon,
      secondaryText: o.secondaryText,
      payload: o.payload
    }
  }), yts(s, " ");
  return JSON.stringify(i);
}
function Rzm(t, e) {
  const n = e.trim();
  if (!n) return t;
  const i = lG(t);
  if (!i) return t;
  const r = Czm(i),
    s = r.content ?? (r.content = []);
  return s.length > 0 && !Tzm(s) && yts(s, " "), yts(s, n), JSON.stringify(i);
}