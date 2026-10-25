function QEw(t, e = {}, n = {}) {
  const i = new Map();
  for (const r of t) {
    const s = Rkv(r.gitEnterpriseUuid, n),
      o = Jut(s);
    let a = i.get(o);
    a === void 0 && (a = {
      installation: s,
      repos: []
    }, i.set(o, a));
    const l = r.name.indexOf("/");
    a.repos.push({
      owner: l === -1 ? "" : r.name.slice(0, l),
      name: l === -1 ? r.name : r.name.slice(l + 1),
      htmlUrl: r.url.includes("://") ? r.url : `https://${r.url}`,
      repoNodeId: r.scmRepoNodeId ?? ""
    });
  }
  for (const r of Object.keys(e)) i.has(r) || i.set(r, {
    installation: ZEw(r, n),
    repos: []
  });
  return [...i.entries()].map(([r, s]) => ({
    installation: s.installation,
    githubUsernames: [],
    repoResponses: [{
      repos: s.repos
    }, ...(e[r] ?? []).map(o => ({
      repos: [],
      installationId: BigInt(o),
      hasMoreRepos: !0
    }))]
  }));
}
function ZEw(t, e) {
  return XFi.find(n => Jut(n) === t) ?? Rkv(t, e);
}
function Rkv(t, e) {
  if (t === void 0) {
    for (const r of XFi) if (r.id === "github.com") return r;
    throw new Error("github.com is missing from STATIC_SCM_PROVIDER_INSTALLATIONS");
  }
  const n = XFi.find(r => r.gitEnterpriseUuid === t);
  if (n !== void 0) return n;
  const i = Object.hasOwn(e, t) ? e[t] : void 0;
  return i !== void 0 ? S2s({
    uuid: t,
    hostname: i
  }, "bitbucket", "all") : {
    id: t,
    provider: "github",
    gitEnterpriseUuid: t,
    repositoryFetchMode: "paged"
  };
}
function JEw(t, e, n) {
  const i = new Map(n.map(l => [Jut(l.installation), l])),
    r = [];
  let s, o;
  for (const [l, c] of e.entries()) {
    const u = t[l];
    if (c.status === "fulfilled" && c.value.status === "success") {
      r.push({
        installation: u,
        githubUsernames: c.value.githubUsernames,
        repoResponses: c.value.repoResponses
      });
      continue;
    }
    const d = c.status === "rejected" ? c.reason : new Error(`${u.id} repository access failed`);
    o ??= d, VFi(u) && (s = d);
    const h = i.get(Jut(u));
    h !== void 0 && r.push({
      ...h,
      installation: u
    });
  }
  const a = new Set(t.map(l => Jut(l)));
  for (const l of n) a.has(Jut(l.installation)) || r.push(l);
  return {
    partitions: r,
    githubDotcomError: s,
    firstError: o
  };
}
async function eIw(t) {
  const [e, n] = await Promise.all([nIw(t), iIw(t)]);
  return [...XFi, ...e.map(i => S2s(i, "github", "paged")), ...n.map(i => S2s(i, "gitlab", "all"))];
}
async function tIw(t) {
  return (await rIw(t)).map(e => S2s(e, "bitbucket", "all"));
}
function S2s(t, e, n) {
  return {
    id: t.hostname !== "" ? t.hostname : t.uuid,
    provider: e,
    gitEnterpriseUuid: t.uuid,
    repositoryFetchMode: n
  };
}
async function iZl(t) {
  try {
    return ((await t()) ?? []).filter(e => e.uuid !== "");
  } catch {
    return [];
  }
}
function nIw(t) {
  return iZl(async () => (await t.listGithubEnterpriseApps?.(new lWa()))?.apps);
}
function iIw(t) {
  return iZl(async () => (await t.listGitlabEnterpriseInstances?.(new cWa()))?.instances);
}
function rIw(t) {
  return iZl(() => aV(async e => (await t.listBitbucketServerInstances?.(new uWa(), {
    signal: e
  }))?.instances, tZl(nZl)));
}
function sIw(t, e) {
  return VFi(t) || e.githubConnected ? !1 : !e.installations.some(n => (n.repos?.length ?? 0) > 0);
}
function oIw(t) {
  const e = new Map();
  for (const n of t) for (const i of n.repoResponses) for (const r of i.repos) r.htmlUrl !== "" && e.set(r.htmlUrl, n.installation.provider);
  return e;
}
function k2s(t, e) {
  if (t.repositoryFetchMode !== "all") return;
  const n = e.map(s => s.accessError).filter(s => s !== void 0 && s !== ""),
    i = n.find(s => !Okv.has(s));
  if (i !== void 0) throw new C2s(`${t.id} repository access failed: ${i}`);
  const r = n[0];
  if (r !== void 0) throw new Error(`${t.id} repository access failed: ${r}`);
}
async function Pkv(t, e, n, i) {
  const r = new Rx(KFi),
    s = await Promise.allSettled(n.map(l => r.queue(async () => {
      if (!l.hasMoreRepos) return {
        repos: l.repos ?? [],
        accessError: l.accessError,
        installationId: l.installationId
      };
      const c = await t.fetchAllInstallationRepos(new Uwi({
        installationId: l.installationId,
        totalPages: l.totalPages,
        includeAllTeamOwnedRepos: i?.includeTeamOwnedRepos,
        gheApplication: e.gitEnterpriseUuid
      }), i?.signal === void 0 ? void 0 : {
        signal: i.signal
      });
      return k2s(e, [c]), {
        repos: c.repos,
        accessError: c.accessError,
        installationId: l.installationId,
        hasMoreRepos: c.hasMoreRepos
      };
    }))),
    o = s.find(l => l.status === "rejected" && l.reason instanceof C2s);
  if (o !== void 0) throw o.reason;
  const a = s.find(l => l.status === "rejected");
  if (a !== void 0) throw a.reason;
  return s.flatMap(l => l.status === "fulfilled" ? [l.value] : []);
}
async function aIw(t, e, n, i) {
  return i?.expandIncomplete === "installation-pages" ? lIw(t, n, e.gitEnterpriseUuid, i) : Pkv(t, e, n.map(r => ({
    installationId: r,
    hasMoreRepos: !0,
    repos: []
  })), i);
}
async function lIw(t, e, n, i) {
  if (t.getInstallationRepos === void 0) throw new Error("getInstallationRepos is required to page incomplete installations");
  const r = t.getInstallationRepos,
    s = i?.signal === void 0 ? void 0 : {
      signal: i.signal
    },
    o = new Rx(KFi);
  return Promise.all(e.map(a => o.queue(async () => {
    const l = [];
    let c = w2s,
      u = !1;
    for (let d = 0; d < Lkv && !i?.shouldAbort?.(); d++) {
      const h = await r(new Bwi({
        installationId: a,
        startPage: c,
        pageSize: sZl,
        gheApplication: n
      }), s);
      if (i?.shouldAbort?.() || (l.push(...h.repos), u = h.hasMore, !h.hasMore)) break;
      c += 1;
    }
    return {
      repos: l,
      installationId: a,
      hasMoreRepos: u
    };
  })));
}
async function cIw(t, e, n, i) {
  const r = [],
    s = [];
  for (const a of n) {
    if (a.hasMoreRepos) {
      s.push(a.installationId);
      continue;
    }
    r.push({
      repos: a.repos ?? [],
      accessError: a.accessError,
      installationId: a.installationId
    });
  }
  if (s.length === 0) return r;
  const o = await aIw(t, e, s, i);
  return [...r, ...o];
}
function Mkv(t) {
  return {
    repos: [],
    installationId: t,
    hasMoreRepos: !0
  };
}
async function uIw(t, e, n, i, r) {
  const s = t.getInstallationRepos;
  if (s === void 0) throw new Error("getInstallationRepos is required to probe installation repo counts");
  const o = r?.signal === void 0 ? void 0 : {
      signal: r.signal
    },
    a = new Rx(KFi);
  return Promise.all(n.map(l => a.queue(async () => {
    const c = l.repos ?? [];
    if (c.length > i) return Mkv(l.installationId);
    if (!l.hasMoreRepos) return {
      repos: c,
      accessError: l.accessError,
      installationId: l.installationId
    };
    const u = await s(new Bwi({
      installationId: l.installationId,
      startPage: w2s,
      pageSize: i + 1,
      gheApplication: e.gitEnterpriseUuid
    }), o);
    return k2s(e, [u]), u.repos.length > i || u.hasMore ? Mkv(l.installationId) : {
      repos: u.repos,
      accessError: u.accessError,
      installationId: l.installationId
    };
  })));
}
async function Dkv(t, e, n) {
  const i = n?.signal === void 0 ? void 0 : {
      signal: n.signal
    },
    r = await t.getGithubInstallations(new zqt({
      includeTeamOwnedRepos: n?.includeTeamOwnedRepos,
      gheApplication: e.gitEnterpriseUuid
    }), i);
  if (sIw(e, r)) return {
    status: "access-lost",
    installation: e,
    connected: !1,
    repoResponses: []
  };
  try {
    k2s(e, r.installations);
    const s = n?.searchOnlyAboveRepoCount,
      o = s !== void 0 ? await uIw(t, e, r.installations, s, n) : e.repositoryFetchMode === "all" ? await Pkv(t, e, r.installations, n) : await cIw(t, e, r.installations, n);
    return k2s(e, o), {
      status: "success",
      installation: e,
      connected: r.githubConnected,
      githubUsernames: VFi(e) ? r.githubUsernames : [],
      repoResponses: o
    };
  } catch (s) {
    if (s instanceof C2s) return {
      status: "access-lost",
      installation: e,
      connected: !1,
      repoResponses: []
    };
    throw s;
  }
}
function rZl(t) {
  const e = new Set();
  for (const n of t.repoResponses) n.hasMoreRepos === !0 && n.installationId !== void 0 && e.add(n.installationId);
  return [...e];
}
async function dIw(t, e, n, i) {
  const r = t.getInstallationRepos;
  if (r === void 0) return [];
  const s = i?.signal === void 0 ? void 0 : {
      signal: i.signal
    },
    o = new Rx(KFi);
  return (await Promise.all(e.flatMap(l => rZl(l).map(c => o.queue(async () => {
    const u = new Bwi({
      installationId: c,
      startPage: w2s,
      pageSize: sZl,
      gheApplication: l.installation.gitEnterpriseUuid,
      search: n
    });
    if (!HOn(l.installation)) {
      const d = await r(u, s);
      return {
        installation: l.installation,
        repos: d.repos
      };
    }
    try {
      const d = await aV(h => r(u, {
        signal: h
      }), tZl(xkv, i?.signal));
      return {
        installation: l.installation,
        repos: d.repos
      };
    } catch (d) {
      if (i?.signal?.aborted) throw d;
      return i?.logService?.warn("cloud_environment_template", "Bitbucket Data Center repo search failed", Ikv(l.installation.id, d)), {
        installation: l.installation,
        repos: []
      };
    }
  }))))).filter(l => l.repos.length > 0);
}
async function Nkv(t, e) {
  const n = e?.bitbucketServerHosts === "list" ? tIw(t) : Promise.resolve([]),
    i = await eIw(t);
  if (e?.shouldAbort?.()) return {
    providers: i,
    results: [],
    partitions: e.previous ?? [],
    githubDotcomError: void 0,
    firstError: void 0
  };
  const [r, s] = await Promise.all([Promise.allSettled(i.map(c => Dkv(t, c, e))), hIw(t, n, e)]),
    o = [...i, ...s.providers],
    a = [...r, ...s.results],
    l = e?.bitbucketServerHosts === "drop-restored" ? (e.previous ?? []).filter(c => !HOn(c.installation)) : e?.previous ?? [];
  return {
    providers: o,
    results: a,
    ...JEw(o, a, l)
  };
}
async function hIw(t, e, n) {
  const i = await e;
  if (i.length === 0 || n?.shouldAbort?.()) return {
    providers: [],
    results: []
  };
  const r = await Promise.allSettled(i.map(s => aV(o => Dkv(t, s, {
    ...n,
    signal: o
  }), tZl(nZl, n?.signal))));
  return {
    providers: i,
    results: r
  };
}
var KFi,
  w2s,
  sZl,
  Lkv,
  Okv,
  YFi,
  XFi,
  C2s,
  T2s = L({
    "scmProviderInstallations.js"() {
      "use strict";

      E(), _a(), Xn(), Kg(), Mu(), Akv(), KFi = 8, w2s = 1, sZl = 100, Lkv = 200, Okv = new Set(["rate-limited"]), YFi = 20, XFi = [{
        id: "github.com",
        provider: "github",
        repositoryFetchMode: "paged"
      }, {
        id: "gitlab.com",
        provider: "gitlab",
        gitEnterpriseUuid: tSr,
        repositoryFetchMode: "all"
      }, {
        id: "bitbucket.org",
        provider: "bitbucket",
        gitEnterpriseUuid: nSr,
        repositoryFetchMode: "all"
      }, {
        id: "dev.azure.com",
        provider: "azure-devops",
        gitEnterpriseUuid: cLo,
        repositoryFetchMode: "all"
      }], C2s = class extends Error {};
    }
  });
function pIw(t) {
  return pMe(t).map(wYt);
}
function mIw(t) {
  const e = new Set();
  for (const n of t ?? []) {
    const i = tf(n);
    i.length > 0 && e.add(i);
  }
  return e;
}
function Fkv(t) {
  return [t.fetchUrl, t.pushUrl].filter(e => e !== void 0 && e.length > 0);
}
function oZl(t, e = {}) {
  const n = mIw(e.cloudEnvironmentRepoUrls);
  let i, r;
  for (const s of t) {
    const o = s.fetchUrl ?? s.pushUrl;
    if (!o || (i ??= o, n.size === 0)) continue;
    const a = Fkv(s).find(l => n.has(tf(l)));
    if (a !== void 0) {
      if (s.name === "origin") return a;
      r ??= a;
    }
  }
  return r ?? i;
}
function Bkv(t) {
  for (const e of t) {
    const n = Fkv(e).find(i => ube(i));
    if (n !== void 0) return n;
  }
}
var aZl = L({
    "workspaceMetadataRemotes.js"() {
      "use strict";

      E(), zo(), S_(), n7();
    }
  }),
  WOn,
  QFi = L({
    "multiRootWorkspaceFileService.js"() {
      "use strict";

      E(), kt(), WOn = gl("multiRootWorkspaceFileService");
    }
  });
function fIw(t) {
  cZl === void 0 && (cZl = t);
}
function gIw() {
  return cZl ?? !1;
}
function E2s() {
  return !La && !gIw();
}
function vIw(t, e) {
  return Die.getValue(e) === !0 ? t.getValue("zenMode.showTabs") === "none" : t.getValue("workbench.editor.showTabs") === "none";
}
function lZl(t, e = jkv) {
  if (!E2s()) return "show";
  const n = t.get(ZFi, -1);
  return n === "show" || n === "hide" ? n : e;
}
function Ukv(t, e) {
  E2s() && t.store(ZFi, e, -1, 0);
}
function _Iw(t, e) {
  if (!E2s()) return "show";
  const n = t.get(ZFi, -1);
  return n === "hide" || n === "show" ? n : (Ukv(t, e), e);
}
var ZFi,
  jkv,
  cZl,
  I2s = L({
    "noTitlebarLayoutPreference.js"() {
      "use strict";

      E(), Ri(), ug(), ZFi = "cursor/noTitlebarLayout.visibility", jkv = "hide";
    }
  });
function $kv(t) {
  return t.replace(/\r\n/g, `
`).replace(/\r/g, `
`);
}
function bIw(t) {
  const e = t.trimStart();
  if (!e.startsWith(">")) return t;
  const n = e.slice(1);
  return n.startsWith(" ") ? n.slice(1) : n;
}
function yIw(t) {
  const e = t.trim();
  return /^-\s+\*\*[^*]+?\*\*:\s*$/.test(e);
}
function SIw(t) {
  return t.trimStart().startsWith("- ");
}
function kIw(t) {
  return /^[ \t]{2,}-\s+/.test(t);
}
function wIw(t) {
  return t.replace(/\s+$/, "");
}
function CIw(t) {
  const n = $kv(t).split(`
`),
    i = [];
  for (const c of n) {
    const u = c.replace(/\s+$/, "");
    if (u.trim() === "") {
      i.push(u);
      continue;
    }
    const d = u.trimStart();
    if (d.startsWith(">")) {
      i.push(u);
      continue;
    }
    const h = d;
    let p = i.length - 1;
    for (; p >= 0 && i[p].trim() === "";) p--;
    if (p < 0) {
      i.push(`> ${h}`);
      continue;
    }
    i[p] = `${i[p].replace(/\s+$/, "")} ${h}`;
  }
  const r = i.map(c => {
      const u = bIw(c);
      return c.trimStart().startsWith(">") && u.trim() === "" ? "" : u;
    }),
    s = r.findIndex(c => c.trim() !== "");
  if (s !== -1) {
    const u = r[s].trim().match(/^\[\!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s+(.*))?$/i);
    if (u) {
      const d = u[1].toUpperCase(),
        h = u[2]?.trim();
      r[s] = `**${uZl[d] ?? d}**`;
      const p = [""];
      h && p.push(h), r.splice(s + 1, 0, ...p);
    }
  }
  const o = [];
  let a = !1;
  for (const c of r) {
    const u = c.trim();
    if (u === "") {
      o.push("");
      continue;
    }
    if (yIw(c)) {
      a = !0, o.push(u);
      continue;
    }
    if (SIw(c)) {
      const d = wIw(c);
      a && !kIw(d) ? o.push(`  ${d.trimStart()}`) : o.push(d);
      continue;
    }
    o.push(c.trimEnd());
  }
  return o.map(c => c.trim() === "" ? ">" : `> ${c}`).join(`
`).trim();
}
function TIw(t) {
  const e = t.split(`
`),
    n = [];
  let i = 0;
  for (; i < e.length;) {
    const r = e[i],
      s = r.trimStart();
    if (s.startsWith(">")) {
      const a = s.slice(1).trim().match(/^\[\!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s+(.*))?$/i);
      if (a) {
        const l = a[1].toUpperCase(),
          c = a[2]?.trim();
        n.push(`> **${uZl[l] ?? l}**`), n.push(">"), c && n.push(`> ${c}`), i++;
        continue;
      }
    }
    n.push(r), i++;
  }
  return n.join(`
`);
}
function Hkv(t) {
  let e = $kv(t),
    n = !1;
  for (;;) {
    const i = Wkv.exec(e);
    if (!i || i.index === void 0) break;
    const r = i.index,
      s = r + i[0].length,
      o = e.slice(s),
      a = Gkv.exec(o);
    if (!a || a.index === void 0) {
      e = `${e.slice(0, r)}${e.slice(s)}`, n = !0;
      break;
    }
    const l = s + a.index,
      c = l + a[0].length,
      u = e.slice(s, l),
      d = CIw(u);
    e = `${e.slice(0, r)}
${d}
${e.slice(c)}`;
  }
  return n || (e = TIw(e)), e;
}
var uZl,
  Wkv,
  Gkv,
  qkv = L({
    "markdownUtils.js"() {
      "use strict";

      E(), uZl = {
        NOTE: "Note",
        TIP: "Tip",
        IMPORTANT: "Important",
        WARNING: "Warning",
        CAUTION: "Caution"
      }, Wkv = /(?:<!--|&lt;!--)\s*CURSOR_SUMMARY\s*(?:-->|--&gt;)/i, Gkv = /(?:<!--|&lt;!--)\s*\/\s*CURSOR_SUMMARY\s*(?:-->|--&gt;)/i;
    }
  });
function EIw() {
  return function (t, e, n) {
    const i = n.value;
    return typeof i == "function" && (n.value = function (...r) {
      const s = this.getAbortSignal();
      if (s.aborted) return Promise.reject(new Mc());
      let o;
      return new Promise((l, c) => {
        o = () => {
          c(new Mc());
        }, s.addEventListener("abort", o, {
          once: !0
        }), Promise.resolve(i.apply(this, r)).then(l, c);
      }).finally(() => {
        o && s.removeEventListener("abort", o);
      });
    }), n;
  };
}
function dZl() {
  return function (t) {
    const e = {
      onStartSubmitChatReturnShouldStop: "start-submit-chat",
      onBeforeSubmitChat: "before-submit-chat",
      onChatStreamFinished: "chat-stream-finished",
      onAfterApply: "after-apply",
      onAcceptAllEdits: "accept-all-edits",
      onComposerDone: "composer-done"
    };
    for (const n of Object.keys(e)) {
      const i = e[n],
        r = Object.getOwnPropertyDescriptor(t.prototype, n);
      if (r && typeof r.value == "function") {
        const s = EIw()(t.prototype, n, r) || r,
          o = s.value;
        s.value = async function (...a) {
          const l = a[0];
          try {
            return await o.apply(this, a);
          } catch (c) {
            throw this.onAborted(), c;
          }
        }, Object.defineProperty(t.prototype, n, s);
      }
    }
  };
}
var hZl = L({
  "composerCapabilityDecorators.js"() {
    "use strict";

    E(), bi();
  }
});
function IIw(t, e) {
  if (t !== void 0) return queueMicrotask(() => {
    e(t === "accepted");
  }), () => {};
}
var xIw = L({
  "toolFormerPendingDecisionUtils.js"() {
    "use strict";

    E();
  }
});
function AIw(t, e) {
  const n = new Map(t.map(r => [r.id, r])),
    i = e.map(r => {
      const s = n.get(r.id),
        o = r.dependencies || [],
        a = s?.dependencies || [];
      return s && s.content === r.content && s.status === r.status && a.length === o.length && a.every((l, c) => l === o[c]) ? s : {
        id: r.id,
        content: r.content,
        status: r.status,
        dependencies: o
      };
    });
  return i.length === t.length && i.every((r, s) => r === t[s]) ? t : i;
}
var RIw = L({
  "todoMergeUtils.js"() {
    "use strict";

    E();
  }
});
function PIw(t) {
  const e = t.trim(),
    n = e.indexOf("_");
  if (n < 0) return;
  const i = e.slice(n + 1);
  if (i.length < pZl) return;
  const r = i.slice(0, pZl);
  if (mZl.test(r)) return r;
}
function fsR(t) {
  return t;
}