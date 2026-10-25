i(ftn, "inferScmProviderFromRepositoryUrl");
function rze(r, e) {
  const a = e?.get(r);
  if (a !== void 0) return a;
  const s = W$(r).replace(/\.git$/i, "");
  if (s !== "") {
    for (const [l, u] of e ?? []) if (W$(l).replace(/\.git$/i, "") === s) return u;
  }
}
i(rze, "getMappedScmProvider");
function b0e(r, e) {
  if (S8(r)) return "origin";
  const a = r.htmlUrl?.trim() ?? "";
  return a === "" && r.owner?.trim() && r.name?.trim() ? "github" : (a !== "" ? rze(a, e) : void 0) ?? ftn(a);
}
i(b0e, "resolveRepositoryScmProvider");
function EJr(r, e) {
  return b0e(r, e) ?? "github";
}
i(EJr, "getRepositoryScmProvider");
function htn(r) {
  return !k1e(r);
}
i(htn, "shouldListEnvironmentInRepositoryPicker");
function y0e(r) {
  const e = r.name?.trim();
  if (e !== void 0 && e.length > 0) return e;
  const a = r.repoConfig?.repos ?? [];
  if (a.length === 1) {
    const l = a[0]?.repoUrl ?? "",
      u = v8(l);
    return u.length > 0 ? u : l.length > 0 ? l : "unnamed";
  }
  const s = a.map(l => v8(l.repoUrl) || l.repoUrl || "").filter(l => l.length > 0);
  return EOe(s, "unnamed");
}
i(y0e, "formatEnvironmentPickerBaseLabel");
function gtn(r) {
  const e = r.createdAtMs;
  return e === void 0 || !Number.isFinite(e) || e <= 0 ? Number.POSITIVE_INFINITY : e;
}
i(gtn, "environmentCreatedAtMs");
function AJr(r, e) {
  const a = gtn(r),
    s = gtn(e);
  return a !== s ? a < s : r.id < e.id;
}
i(AJr, "isOlderPickerEnvironment");
function TJr(r) {
  const e = new Map();
  for (const a of r) {
    if (!htn(a)) continue;
    const s = y0e(a),
      l = e.get(s);
    (l === void 0 || AJr(a, l)) && e.set(s, a);
  }
  return [...e.values()];
}
i(TJr, "environmentsForRepositoryPicker");
function $Jr(r) {
  return (r.repoConfig?.repos ?? []).length === 1;
}
i($Jr, "isSingleRepoPickerEnvironment");
function IJr(r) {
  return (r.repoConfig?.repos ?? []).length > 1;
}
i(IJr, "isMultiRepoPickerEnvironment");
function NJr(r) {
  const e = [],
    a = new Set();
  for (const s of r.repoConfig?.repos ?? []) {
    const l = W$(s.repoUrl ?? "");
    l.length === 0 || a.has(l) || (a.add(l), e.push(l));
  }
  return e;
}
i(NJr, "environmentPickerRepoIdentityKeys");
function RJr(r) {
  const e = new Set();
  for (const a of r) if (htn(a) && $Jr(a)) for (const s of NJr(a)) e.add(s);
  return e;
}
i(RJr, "listedEnvironmentRepoIdentityKeys");
function btn(r, e, a) {
  const s = W$(a);
  s.length === 0 || e.has(s) || (e.add(s), r.push(s));
}
i(btn, "addNormalizedRepoIdentityKey");
function MJr(r) {
  const e = [],
    a = new Set(),
    s = $1e(r);
  s.length > 0 && btn(e, a, s);
  const l = r.owner?.trim() ?? "",
    u = r.name?.trim() ?? "";
  return l.length > 0 && u.length > 0 && btn(e, a, `https://github.com/${l}/${u}`), e;
}
i(MJr, "gitRepoIdentityKeys");
function ytn(r, e) {
  return e.size === 0 ? !1 : MJr(r).some(a => e.has(a));
}
i(ytn, "gitRepoMatchesIdentityKeys");
function PJr(r, e) {
  return ytn(r, e);
}
i(PJr, "isGitRepoCoveredByListedEnvironments");
function jJr(r, e, a) {
  const s = a.trim().toLowerCase();
  return s.length === 0 || e.toLowerCase().includes(s) || y0e(r).toLowerCase().includes(s) || r.publicId.toLowerCase().includes(s) ? !0 : (r.repoConfig?.repos ?? []).some(l => v8(l.repoUrl).toLowerCase().includes(s));
}
i(jJr, "environmentMatchesPickerSearch");
function wtn(r, e) {
  const a = r.trim().toLowerCase();
  return a === e ? 3 : a.startsWith(e) ? 2 : a.includes(e) ? 1 : 0;
}
i(wtn, "searchMatchQuality");
function ize(r, e) {
  let a = 0;
  for (const s of r ?? []) a = Math.max(a, wtn(s, e));
  return a;
}
i(ize, "bestSearchMatchQuality");
function LJr(r, e) {
  return {
    primaryName: wtn(r.primaryName, e),
    secondaryName: ize(r.secondaryNames, e),
    fullName: ize(r.fullNames, e),
    owner: ize(r.owners, e)
  };
}
i(LJr, "scoreRepositoryPickerSearchFields");
function DJr(r, e) {
  return e.primaryName - r.primaryName || e.secondaryName - r.secondaryName || e.fullName - r.fullName || e.owner - r.owner;
}
i(DJr, "compareSearchScores");
function aze(r, e, a, s) {
  const l = e.trim().toLowerCase();
  return l.length === 0 ? [...r] : r.map(u => ({
    item: u,
    score: LJr(a(u), l)
  })).sort((u, p) => DJr(u.score, p.score) || s(u.item, p.item)).map(u => u.item);
}
i(aze, "rankRepositoryPickerSearchResults");
var FJr = {
  empty: {
    kLKAdn: "ui-t9g0qb",
    kpe85a: "ui-1jkygx",
    kGO01o: "ui-20eq2h",
    kE3dHu: "ui-1o7kk3e",
    k9WMMc: "ui-2b8uid",
    kGuDYH: "ui-fifm61",
    kMwMTN: "ui-19aaqeu",
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-ehausa",
    $$css: !0
  },
  message: {
    k9WMMc: "ui-2b8uid",
    kGuDYH: "ui-4z9k3i",
    kMwMTN: "ui-19aaqeu",
    $$css: !0
  },
  actions: {
    k1xSpc: "ui-78zum5",
    kjj79g: "ui-l56j7k",
    kLKAdn: "ui-f6zju3",
    kpe85a: "ui-1jkygx",
    kGO01o: "ui-1xlntvz",
    kE3dHu: "ui-1o7kk3e",
    $$css: !0
  }
};
function OJr() {
  return FJr.actions;
}
i(OJr, "automationsRepoPickerEmptyActionsStyleForProps");
function zJr() {
  return FJr.message;
}
i(zJr, "automationsRepoPickerEmptyMessageStyleForProps");
var BJr = {
    base: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-h8yej3",
      kGNEyG: "ui-1cy8zhl",
      kjj79g: "ui-1qughib",
      $$css: !0
    }
  },
  qJr = {
    base: {
      keoZOQ: "ui-r9ek0c",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-1wd3ewq",
      kzqmXN: "ui-w4jnvo",
      kZKoxP: "ui-1qx5ct2",
      $$css: !0
    }
  },
  UJr = {
    base: {
      k7Eaqz: "ui-euugli",
      kUk6DE: "ui-845mor",
      $$css: !0
    }
  },
  GJr = {
    base: {
      keoZOQ: "ui-1om1abp",
      kmuXW: "ui-2lah0s",
      $$css: !0
    }
  },
  WJr = {
    base: {
      km5ZXQ: "ui-15rrun0",
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kUk6DE: "ui-845mor",
      kGNEyG: "ui-1cy8zhl",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  $ji = {
    base: {
      ks0D6T: "ui-193iq5w",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kGuDYH: "ui-4z9k3i",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  Iji = {
    base: {
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      $$css: !0
    }
  },
  HJr = {
    base: {
      kGuDYH: "ui-4z9k3i",
      k63SB2: "ui-20ajya",
      kMwMTN: "ui-1wd3ewq",
      ks0D6T: "ui-193iq5w",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      $$css: !0
    }
  },
  Nji = {
    base: {
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  Rji = {
    base: {
      kLKAdn: "ui-f6zju3",
      kpe85a: "ui-1xpa7k",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-1uhho1l",
      kGuDYH: "ui-1j6dyjg",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  Nee = {
    base: {
      kmuXW: "ui-2lah0s",
      $$css: !0
    }
  },
  Mji = {
    base: {
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      $$css: !0
    }
  },
  Pji = {
    base: {
      k1xSpc: "ui-jp7ctv",
      $$css: !0
    }
  },
  jji = {
    base: {
      kzqmXN: "ui-smyaan",
      kZKoxP: "ui-1kpxq89",
      kmuXW: "ui-2lah0s",
      $$css: !0
    }
  },
  Lji = {
    base: {
      kzQI83: "ui-1c4vz4f",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-dl72j9",
      k7Eaqz: "ui-euugli",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      kGuDYH: "ui-1j6dyjg",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  Dji = {
    base: {
      kzQI83: "ui-1c4vz4f",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-dl72j9",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-17na0u1",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      kGuDYH: "ui-4z9k3i",
      k63SB2: "ui-20ajya",
      $$css: !0
    }
  },
  Fji = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kUk6DE: "ui-845mor",
      kGNEyG: "ui-1pha0wt",
      kOIVth: "ui-pkkfsy",
      k9WMMc: "ui-1yc453h",
      $$css: !0
    }
  };
function Zp(r, e) {
  return Ne({
    rootClass: `ui-${r}`,
    stylexStyles: e,
    className: r
  }).className;
}
i(Zp, "repoAttrs");
var Ree = "No Repository",
  VJr = "Start from scratch";
function _tn({
  allowClearSelection: r,
  disabled: e,
  hasClearHandler: a
}) {
  return r && !e && a;
}
i(_tn, "shouldShowDefaultEnvironmentMenuSelection");
function ZJr({
  allowClearSelection: r,
  disabled: e,
  hasClearHandler: a,
  hasSelectedEnvironment: s,
  hasSelectedRepo: l,
  isNoRepositorySelected: u,
  multiSelect: p
}) {
  return r && !p && !e && a && !u && (l || s);
}
i(ZJr, "shouldShowClearRepositorySelection");
function R8(r) {
  const e = r.owner?.trim() || "",
    a = r.name?.trim() || "";
  return e && a ? `${e}/${a}` : a || e || "Untitled";
}
i(R8, "formatRepoFullName");
function Mee(r) {
  const e = r.owner?.trim() || "",
    a = r.name?.trim() || "";
  return {
    name: a.split("/").at(-1)?.trim() || a || e || "Untitled",
    owner: e
  };
}
i(Mee, "formatRepoNameAndOwner");
function vtn(r, e, a) {
  const {
      name: s
    } = Mee(r),
    l = e ? R8(r) : s;
  return S8(r) ? nFe({
    owner: r.owner,
    name: r.name
  }, e, ktn(r, a)) : l;
}
i(vtn, "formatRepoPickerDisplayName");
function ktn(r, e) {
  return e && r.mirrorGithubNodeId !== void 0 && r.mirrorGithubNodeId !== "";
}
i(ktn, "shouldShowOriginRepoPrefix");
function oze(r, e, a, s) {
  const l = vtn(r, e, s);
  return a === "mirror" ? `${l}${Kji}` : l;
}
i(oze, "formatMirrorAwareDisplayName");
function KJr(r, e) {
  const {
    name: a
  } = Mee(r);
  return S8(r) ? nFe({
    owner: r.owner,
    name: r.name
  }, !1, ktn(r, e)) : a;
}
i(KJr, "formatRepoTriggerLabel");
function XJr(r) {
  const e = r.repoConfig?.repos?.length ?? 0;
  return e === 0 ? "" : e === 1 ? "1 Repo" : `${e} Repos`;
}
i(XJr, "formatEnvironmentRepoSummary");
function YJr(r) {
  const {
      name: e
    } = Mee(r),
    a = w0e(r);
  if (!(!e && !a)) return M4(Iq, {
    children: [a ? Ho(xo, {
      size: "md",
      weight: "regular",
      color: "secondary",
      children: a
    }) : null, e ? Ho(xo, {
      size: "md",
      weight: "regular",
      color: "primary",
      children: e
    }) : null]
  });
}
i(YJr, "formatRepoTooltipContent");
function w0e(r) {
  const {
      owner: e
    } = Mee(r),
    l = (r.name?.trim() || "").split("/").map(u => u.trim()).filter(u => u.length > 0).at(-2) ?? e;
  return S8(r), l;
}
i(w0e, "formatRepoSecondaryText");
var JJr = "Select Repos from the same provider";
function QJr(r) {
  const e = XJr(r),
    a = (r.repoConfig?.repos ?? []).map(s => ({
      key: s.repoUrl || v8(s.repoUrl),
      label: v8(s.repoUrl) || s.repoUrl || ""
    })).filter(s => s.label.length > 0);
  if (!(!e && a.length === 0)) return M4(Iq, {
    children: [e ? Ho(xo, {
      size: "md",
      weight: "regular",
      color: "tertiary",
      children: e
    }) : null, a.map(s => Ho(xo, {
      size: "md",
      weight: "regular",
      color: "primary",
      children: s.label
    }, s.key))]
  });
}
i(QJr, "formatEnvironmentRepoTooltipContent");
function sze(r, e) {
  const a = r != null && typeof r != "string";
  return Ho(CAt, {
    children: a ? Ho(hm, {
      content: r,
      openDelay: 1e3,
      placement: "right",
      sameAxisOnly: !0,
      children: Ho("span", {
        children: e
      })
    }) : e
  });
}
i(sze, "withPickerRowTooltip");
var eQr = "recentRepositories",
  tQr = "recentLogicalEnvironments",
  Oji = 5,
  zji = 5,
  Bji = 5,
  cze = new Intl.Collator(void 0, {
    sensitivity: "base"
  }),
  qji = AOe,
  Uji = hKr,
  Gji = 250,
  Wji = 500,
  nQr = "Self-hosted",
  Hji = "Cursor",
  Vji = [];
function xtn(r) {
  return {
    primaryName: Mee(r.repo).name,
    fullNames: [R8(r.repo)],
    owners: [r.repo.owner]
  };
}
i(xtn, "repoSearchFields");
function Ctn(r, e) {
  const a = (r.repoConfig?.repos ?? []).map(l => v8(l.repoUrl)).filter(l => l.length > 0),
    s = a.map(l => Bq(l));
  return {
    primaryName: e,
    secondaryNames: s.map(l => l.name),
    fullNames: a,
    owners: s.map(l => l.owner)
  };
}
i(Ctn, "environmentSearchFields");
var Zji = ["origin", "github", "gitlab", "azure-devops", "bitbucket"],
  Kji = " (mirror)";
function rQr(r) {
  return S8(r) ? "Synced mirror of the GitHub repository. Set up automations on the GitHub repository." : "Synced mirror of the Origin repository. Set up automations on the Origin repository.";
}
i(rQr, "formatMirrorRowDisabledReason");
function lze(r) {
  const e = new Map();
  for (const a of r) {
    const s = Pee(a.repo),
      l = e.get(s);
    l === void 0 ? e.set(s, [a]) : l.push(a);
  }
  return Zji.flatMap(a => {
    const s = e.get(a);
    return s === void 0 || s.length === 0 ? [] : [{
      key: a,
      title: Fq[a],
      items: s
    }];
  });
}
i(lze, "buildRepoProviderSections");
function Stn(r, e) {
  if (e === void 0) return r;
  const a = new Map();
  return r.filter(s => {
    const l = Pee(s.repo),
      u = e?.[l];
    if (u === void 0) return !0;
    const p = a.get(l) ?? 0;
    return p >= u ? !1 : (a.set(l, p + 1), !0);
  });
}
i(Stn, "limitReposByProvider");
var iQr = [];
function Pee(r) {
  return r.provider ?? EJr(r);
}
i(Pee, "getOptionScmProvider");
function aQr(r, e) {
  return e === void 0 || Pee(r) === e;
}
i(aQr, "repositoryMatchesScmProviderFilter");
function Etn({
  githubRepo: r,
  mirroredOriginRow: e,
  preferredRepoSource: a,
  scmProviderFilter: s
}) {
  return e !== void 0 && (s === "origin" || s === void 0 && a === "origin") ? e : r;
}
i(Etn, "resolveMirroredRepoIdentity");
function Atn(r, e) {
  const a = new Map();
  for (const s of [...r.flatMap(l => l.repos), ...e]) {
    const l = Pf(s.repoNodeId);
    a.has(l) || a.set(l, s);
  }
  return a;
}
i(Atn, "indexGithubReposByPairKey");
function uze(r, e, a) {
  return Ttn(Pf(r), Pf(e), a);
}
i(uze, "repoNodeIdsAreEquivalent");
function Ttn(r, e, a) {
  return r === e || a.get(r) === e;
}
i(Ttn, "pairKeysAreEquivalent");
function $tn(r, e, a) {
  return e && a && !r.checkbox;
}
i($tn, "isRecentsLockedRepoRow");
function oQr(r) {
  return r === "input-change" || r === "input-clear" || r === "input-paste";
}
i(oQr, "isTypedSearchMenuQueryReason");
function Itn(r) {
  const e = CYn(3),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Zp("automations-repo-picker-row-name", Mji.base), e[0] = s) : s = e[0];
  let l;
  return e[1] !== a ? (l = Ho("span", {
    className: s,
    children: a
  }), e[1] = a, e[2] = l) : l = e[2], l;
}
i(Itn, "RepoPickerRowName");
function sQr(r) {
  const e = CYn(27),
    {
      name: a,
      org: s,
      searchTerm: l
    } = r;
  let u;
  e[0] !== a || e[1] !== l ? (u = u6(a, l), e[0] = a, e[1] = l, e[2] = u) : u = e[2];
  const p = u;
  let m, b, g, _, k, x;
  if (e[3] !== p || e[4] !== s || e[5] !== l) {
    x = Symbol.for("react.early_return_sentinel");
    e: {
      const A = s?.trim() ?? "";
      if (A.length === 0) {
        let I;
        e[12] !== p ? (I = Ho(Itn, {
          children: p
        }), e[12] = p, e[13] = I) : I = e[13], x = I;
        break e;
      }
      let $;
      e[14] === Symbol.for("react.memo_cache_sentinel") ? (g = Zp("automations-repo-picker-row-label__text", Fji.base), $ = Zp("automations-repo-picker-row-label__name", Dji.base), e[14] = g, e[15] = $) : (g = e[14], $ = e[15]), e[16] !== p ? (_ = Ho("span", {
        className: $,
        children: p
      }), e[16] = p, e[17] = _) : _ = e[17], k = " ", e[18] === Symbol.for("react.memo_cache_sentinel") ? (m = Zp("automations-repo-picker-row-label__meta", Lji.base), e[18] = m) : m = e[18], b = u6(A, l);
    }
    e[3] = p, e[4] = s, e[5] = l, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x;
  } else m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11];
  if (x !== Symbol.for("react.early_return_sentinel")) return x;
  let C;
  e[19] !== m || e[20] !== b ? (C = Ho("span", {
    className: m,
    children: b
  }), e[19] = m, e[20] = b, e[21] = C) : C = e[21];
  let E;
  return e[22] !== g || e[23] !== _ || e[24] !== k || e[25] !== C ? (E = M4("span", {
    className: g,
    children: [_, k, C]
  }), e[22] = g, e[23] = _, e[24] = k, e[25] = C, e[26] = E) : E = e[26], E;
}
i(sQr, "RepoPickerRepoLabel");
function Ntn(r, e) {
  try {
    const a = localStorage.getItem(r),
      s = a ? JSON.parse(a) : [];
    return Array.isArray(s) ? s.filter(l => typeof l == "object" && l !== null && typeof l[e] == "string") : [];
  } catch {
    return [];
  }
}
i(Ntn, "readStoredRecents");
function dze() {
  return Ntn(eQr, "repoNodeId");
}
i(dze, "getRecentRepos");
function pze() {
  return Ntn(tQr, "environmentId");
}
i(pze, "getRecentEnvironments");
function cQr(r, e) {
  try {
    const a = dze(),
      s = {
        repoNodeId: r.repoNodeId,
        owner: r.owner,
        name: r.name,
        htmlUrl: r.htmlUrl,
        installationId: r.installationId,
        lastUsedAt: Date.now()
      },
      l = Pf(r.repoNodeId),
      u = a.filter(m => {
        const b = Pf(m.repoNodeId);
        return b !== l && b !== e;
      }),
      p = [s, ...u].slice(0, Oji);
    localStorage.setItem(eQr, JSON.stringify(p));
  } catch {}
}
i(cQr, "addRecentRepo");
function lQr(r) {
  try {
    const e = pze(),
      a = {
        environmentId: r.id,
        lastUsedAt: Date.now()
      },
      s = e.filter(u => u.environmentId !== a.environmentId),
      l = [a, ...s].slice(0, zji);
    localStorage.setItem(tQr, JSON.stringify(l));
  } catch {}
}
i(lQr, "addRecentEnvironment");
function Rtn(r, e) {
  return r.lastUsedAt ?? -(e + 1);
}
i(Rtn, "recencyScore");
function uQr(r) {
  const e = new Map();
  if (r === void 0) return e;
  for (const a of r.entries) a.repoFullName && e.set(a.repoFullName, a.commitCount);
  return e;
}
i(uQr, "buildCommitCountsMap");
function dQr(r, e) {
  return r === void 0 ? {
    installations: [],
    githubConnectedOnly: !1,
    gitlabConnectedOnly: !1,
    gitlabConnectedInstanceUuids: []
  } : {
    installations: r.installations,
    githubConnectedOnly: r.githubConnectedOnly ?? e,
    gitlabConnectedOnly: r.gitlabConnectedOnly ?? !1,
    gitlabConnectedInstanceUuids: r.gitlabConnectedInstanceUuids ?? [],
    forceRefreshRepos: r.forceRefreshRepos
  };
}
i(dQr, "projectInstallationsResult");