var Gfl,
  MEt,
  DEt,
  NEt = L({
    "cachedRequest.js"() {
      "use strict";

      E(), bi(), Wfl(), Gfl = 6e4, MEt = class {
        constructor(t) {
          this.activeRequests = new Set(), this.generation = 0, this.disposed = !1, this.cacheTtlMs = t.cacheTtlMs, this.timeoutMs = t.timeoutMs, this.now = t._testing?.now ?? Date.now, this.createTimeoutSignal = t._testing?.createTimeoutSignal ?? (i => AbortSignal.timeout(i));
          const e = t.defaultBackoffMs;
          if (e !== void 0 && (!Number.isFinite(e) || e <= 0)) throw new RangeError("defaultBackoffMs must be a finite, positive number");
          const n = e ?? Gfl;
          if (this.getErrorBackoffMs = t.getErrorBackoffMs ?? (i => $fl(i, {
            defaultDelayMs: n,
            nowMs: this.now()
          })), !Number.isFinite(this.cacheTtlMs) || this.cacheTtlMs < 0) throw new RangeError("cacheTtlMs must be a finite, non-negative number");
          if (!Number.isFinite(this.timeoutMs) || this.timeoutMs <= 0) throw new RangeError("timeoutMs must be a finite, positive number");
        }
        async get(t, e = {}) {
          if (e.signal?.throwIfAborted(), this.disposed) throw new Error("CachedRequest has been disposed");
          const n = e.cache !== !1,
            i = e.forceRefresh === !0,
            r = this.cached;
          if (n && !i && r !== void 0 && this.now() - r.fetchedAtMs < this.cacheTtlMs) return r.value;
          if (n) {
            const a = this.blocked;
            if (a !== void 0) {
              if (this.now() < a.retryAtMs) throw a.error;
              this.blocked = void 0;
            }
          }
          const s = e.coalesceKey;
          if (n && this.inFlight !== void 0 && this.inFlight.coalesceKey === s && (!i || this.inFlight.isForced)) return this.waitForRequest(this.inFlight, e.signal);
          n && this.inFlight !== void 0 && this.generation++;
          const o = this.startRequest(t, {
            generation: this.generation,
            isForced: i,
            coalesceKey: s,
            useCache: n
          });
          return n && (this.inFlight = o), this.waitForRequest(o, e.signal);
        }
        hasFreshValue() {
          return this.cached !== void 0 && this.now() - this.cached.fetchedAtMs < this.cacheTtlMs;
        }
        hasActiveRequests() {
          return this.activeRequests.size > 0;
        }
        invalidate(t = {}) {
          if (this.generation++, this.cached = void 0, this.blocked = void 0, this.inFlight = void 0, t.abortInFlight === !0) for (const e of this.activeRequests) CAf(e.controller, "Cached request invalidated");
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.invalidate({
            abortInFlight: !0
          }));
        }
        startRequest(t, e) {
          const n = new AbortController(),
            i = AbortSignal.any([n.signal, this.createTimeoutSignal(this.timeoutMs)]);
          let r;
          try {
            r = t(i);
          } catch (a) {
            r = Promise.reject(a);
          }
          const s = wAf(r, i),
            o = {
              promise: s,
              controller: n,
              generation: e.generation,
              isForced: e.isForced,
              coalesceKey: e.coalesceKey,
              waiterCount: 0,
              settled: !1
            };
          return this.activeRequests.add(o), s.then(a => {
            !this.disposed && o.generation === this.generation && (this.blocked = void 0, e.useCache && (this.cached = {
              value: a,
              fetchedAtMs: this.now()
            })), this.finishRequest(o);
          }, a => {
            const l = this.getErrorBackoffMs?.(a);
            e.useCache && !this.disposed && o.generation === this.generation && l !== void 0 && Number.isFinite(l) && l > 0 && (this.blocked = {
              error: a,
              retryAtMs: this.now() + l
            }), this.finishRequest(o);
          }), o;
        }
        finishRequest(t) {
          t.settled = !0, this.activeRequests.delete(t), this.inFlight === t && (this.inFlight = void 0);
        }
        async waitForRequest(t, e) {
          t.waiterCount++;
          try {
            return await wAf(t.promise, e);
          } finally {
            t.waiterCount--, t.waiterCount === 0 && !t.settled && (this.inFlight === t && (this.inFlight = void 0, this.generation++), CAf(t.controller, "Cached request has no active waiters"));
          }
        }
      }, DEt = class {
        constructor(t) {
          if (this.configuration = t, this.requests = new Map(), this.activeRequests = new Set(), this.disposed = !1, !Number.isInteger(t.maxEntries) || t.maxEntries <= 0) throw new RangeError("maxEntries must be a positive integer");
          this.maxEntries = t.maxEntries;
        }
        async get(t, e, n = {}) {
          if (this.disposed) throw new Error("KeyedCachedRequest has been disposed");
          let i = this.requests.get(t);
          i === void 0 ? (i = new MEt(this.configuration), this.requests.set(t, i)) : (this.requests.delete(t), this.requests.set(t, i));
          const r = i.get(e, n);
          i.hasActiveRequests() && this.activeRequests.add(i), this.trimIdleRequests();
          try {
            return await r;
          } finally {
            i.hasActiveRequests() || this.activeRequests.delete(i), this.trimIdleRequests();
          }
        }
        invalidateAll(t = {}) {
          for (const e of this.requests.values()) e.invalidate(t);
        }
        dispose() {
          if (!this.disposed) {
            this.disposed = !0;
            for (const t of this.requests.values()) t.dispose();
            this.requests.clear(), this.activeRequests.clear();
          }
        }
        trimIdleRequests() {
          if (!(this.requests.size <= this.maxEntries) && !(this.activeRequests.size >= this.maxEntries)) for (const [t, e] of this.requests) {
            if (this.requests.size <= this.maxEntries) break;
            e.hasActiveRequests() || (this.requests.delete(t), this.activeRequests.delete(e), e.dispose());
          }
        }
      };
    }
  });
function QPe() {
  qfl.fire();
}
function TAf(t) {
  zfl.fire(t);
}
var qfl,
  VAi,
  zfl,
  EAf,
  LEt = L({
    "cloudMcpServerState.js"() {
      "use strict";

      E(), qt(), qfl = new Ze(), VAi = qfl.event, zfl = new Ze(), EAf = zfl.event;
    }
  });
function Vfl(t) {
  return t.enabled && t.type.toLowerCase() !== "stdio" && typeof t.url == "string" && t.url.trim().length > 0;
}
function IAf(t) {
  const e = [];
  for (const n of t) Vfl(n) && e.push(n.id);
  return e;
}
var Ous,
  xAf,
  KAi,
  Fus,
  AAf,
  YAi,
  Bus,
  VRn = L({
    "cloudCatalogService.js"() {
      "use strict";

      E(), _a(), bi(), qt(), Ve(), Un(), kt(), Mu(), NEt(), Rs(), KPe(), LEt(), Ous = 5 * 6e4, xAf = 9e4, KAi = 3e4, Fus = 4, AAf = 8, YAi = gl("cloudCatalogService"), Bus = class extends at {
        constructor(t) {
          super(), this.cursorAuthenticationService = t, this._mcpServers = this._register(new DEt({
            cacheTtlMs: Ous,
            timeoutMs: KAi,
            maxEntries: Fus
          })), this._pluginLogos = this._register(new DEt({
            cacheTtlMs: Ous,
            timeoutMs: KAi,
            maxEntries: Fus
          })), this._mcpStatuses = this._register(new DEt({
            cacheTtlMs: xAf,
            timeoutMs: KAi,
            maxEntries: AAf
          })), this._managedSkills = this._register(new DEt({
            cacheTtlMs: Ous,
            timeoutMs: KAi,
            maxEntries: Fus
          })), this._lastPluginBrandLogosByKey = new Map(), this._onDidInvalidate = this._register(new Ze()), this.onDidInvalidate = this._onDidInvalidate.event;
          const e = n => {
            n || this.invalidate("all");
          };
          this.cursorAuthenticationService.addLoginChangedListener(e), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(e);
            }
          }), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => {
            this._onDidInvalidate.fire("all");
          })), this._register(VAi(() => {
            this.invalidate("mcp");
          })), this._register(rlt(() => {
            this.invalidate("mcp");
          }));
        }
        async getMcpCatalog(t) {
          this._throwIfSignedOut();
          const e = this._catalogKey(),
            [n, i] = await Promise.all([this._mcpServers.get(e, async r => {
              const o = await (await this._dashboardClientForKey(e, r)).getAvailableMcpServers({}, {
                signal: r
              });
              return this._throwIfCatalogKeyChanged(e), o.servers ?? [];
            }, t), this._readPluginBrandLogos(e, t)]);
          return {
            servers: n,
            pluginBrandLogoByPluginId: i.logos,
            pluginBrandLogosResolved: i.resolved
          };
        }
        async getMcpStatuses(t, e) {
          this._throwIfSignedOut();
          const n = this._catalogKey(),
            i = [...new Set(t.serverIds)].sort((o, a) => o - a),
            r = t.accountKey?.trim(),
            s = r !== void 0 && r.length > 0 ? r : void 0;
          return this._mcpStatuses.get(s === void 0 ? `${n}\0${t.oauthRedirectUri}\0${i.join(",")}` : `${n}\0${t.oauthRedirectUri}\0${i.join(",")}\0${s}`, async o => {
            const l = await (await this._dashboardClientForKey(n, o)).checkHttpMcpStatus({
              serverIds: i,
              oauthRedirectUri: t.oauthRedirectUri,
              ...(s !== void 0 ? {
                accountKey: s
              } : {})
            }, {
              signal: o
            });
            return this._throwIfCatalogKeyChanged(n), l;
          }, e);
        }
        async getManagedSkills(t) {
          this._throwIfSignedOut();
          const e = this._catalogKey();
          return this._managedSkills.get(e, async n => {
            const r = await (await this._dashboardClientForKey(e, n)).getManagedSkills(new RJr({}), {
              signal: n
            });
            return this._throwIfCatalogKeyChanged(e), r;
          }, t);
        }
        invalidate(t = "all") {
          const e = t === "all";
          (t === "all" || t === "mcp") && (this._mcpServers.invalidateAll({
            abortInFlight: e
          }), this._pluginLogos.invalidateAll({
            abortInFlight: e
          }), this._mcpStatuses.invalidateAll({
            abortInFlight: e
          })), (t === "all" || t === "skills") && this._managedSkills.invalidateAll({
            abortInFlight: e
          }), t === "all" && this._lastPluginBrandLogosByKey.clear(), this._onDidInvalidate.fire(t);
        }
        _catalogKey() {
          const t = this.cursorAuthenticationService.getCurrentAuthId() ?? "",
            e = this.cursorAuthenticationService.getTeamId();
          return `${t}:${e ?? ""}`;
        }
        _throwIfSignedOut() {
          if (!this.cursorAuthenticationService.isAuthenticated()) throw new Error("Cannot read cloud catalog: not authenticated");
        }
        _throwIfCatalogKeyChanged(t) {
          if (this._catalogKey() !== t) throw xde("Cloud catalog identity changed during fetch");
        }
        async _dashboardClientForKey(t, e) {
          const n = await this.cursorAuthenticationService.dashboardClient();
          return e.throwIfAborted(), this._throwIfCatalogKeyChanged(t), n;
        }
        async _readPluginBrandLogos(t, e) {
          try {
            return {
              logos: await this._pluginLogos.get(t, async i => {
                const r = await this._dashboardClientForKey(t, i),
                  s = await this._fetchPluginBrandLogos(r, t, i);
                return this._throwIfCatalogKeyChanged(t), s;
              }, e),
              resolved: !0
            };
          } catch (n) {
            if (e?.signal?.aborted === !0 || n instanceof DOMException && n.name === "AbortError" || Ra(n)) throw n;
            const r = this._lastPluginBrandLogosByKey.get(t);
            return r !== void 0 ? {
              logos: r,
              resolved: !0
            } : {
              logos: new Map(),
              resolved: !1
            };
          }
        }
        async _fetchPluginBrandLogos(t, e, n) {
          const i = await t.getCloudAgentPluginsSnapshot(new rJr({
            useReplica: !0
          }), {
            signal: n
          });
          n.throwIfAborted(), this._throwIfCatalogKeyChanged(e);
          const r = new Map();
          for (const s of i.plugins ?? []) {
            const o = s.effectivePlugin?.plugin,
              a = o?.id?.toString();
            if (!o || a === void 0) continue;
            const l = Dmn([o]);
            l !== void 0 && r.set(a, l);
          }
          return this._lastPluginBrandLogosByKey.set(e, r), r;
        }
      }, Bus = Ae([F(0, ts)], Bus), Cn(YAi, Bus, 1, 1);
    }
  });
function oe0({
  source: t,
  targetEnvironmentType: e
}) {
  return t === "cloud" || e === "new";
}
function ae0(t) {
  return t.type === "existing" ? "local" : gpl(t) ? "self-hosted" : "cloud";
}
function KRn(t) {
  return t?.startsWith(QAi) === !0;
}
function le0(t) {
  return t.disabledEnvironments?.includes("cloud") ? !1 : !t.environments || t.environments.length === 0 || t.environments.includes("cloud");
}
function XAi(t) {
  return t.trim().toLowerCase();
}
function RAf(t) {
  const e = t?.trim();
  return e !== void 0 && e.length > 0 ? e : void 0;
}
function ce0(t) {
  const e = RAf(t.displayName) ?? RAf(t.name);
  if (e === void 0) return;
  const n = bwf(t.publisher, !0, e),
    i = Dmn([t]);
  return {
    displayName: e,
    ...(n.displayName === void 0 ? {} : {
      publisherDisplayName: n.displayName
    }),
    ...(i === void 0 ? {} : {
      logoUrl: i
    }),
    ...(n.publishedByCursor ? {
      publishedByCursor: !0
    } : {})
  };
}
function ue0({
  pluginId: t,
  name: e
}) {
  return dts({
    skillId: e,
    skillSource: "plugin",
    pluginId: t
  });
}
function de0(t) {
  return `${QAi}${JSON.stringify(t)}`;
}
function PAf(t) {
  if (t?.startsWith(QAi)) try {
    const e = JSON.parse(t.slice(QAi.length));
    return typeof e.pluginId != "string" || typeof e.snapshotToken != "string" || typeof e.sourcePath != "string" || e.capabilityType !== wTr.SKILL ? void 0 : {
      pluginId: e.pluginId,
      capabilityType: e.capabilityType,
      snapshotToken: e.snapshotToken,
      sourcePath: e.sourcePath
    };
  } catch {
    return;
  }
}
function he0({
  cloudPluginSkillCommands: t,
  slashCommands: e
}) {
  const n = new Set();
  for (const r of e ?? []) n.add(XAi(r.name));
  const i = [];
  for (const r of t) {
    const s = XAi(r.name);
    n.has(s) || (n.add(s), i.push(r));
  }
  return i;
}
function pe0(t, e) {
  const n = [...(t ?? [])],
    i = new Set(n.map(r => XAi(r.label)));
  for (const r of e) {
    const s = XAi(r.name);
    i.has(s) || (i.add(s), n.push({
      id: r.id,
      label: r.displayName ?? r.name,
      commandName: r.displayName ? r.name : void 0,
      description: r.description,
      badgeAppearance: r.badgeAppearance,
      content: r.content
    }));
  }
  return n;
}
async function me0(t, {
  teamId: e,
  useReplica: n = !0,
  signal: i
} = {}) {
  const s = await (await t.dashboardClient()).getCloudAgentPluginsSnapshot(new rJr({
      teamId: e,
      useReplica: n
    }), {
      signal: i
    }),
    o = s.snapshotToken,
    a = [],
    l = new Set();
  for (const c of s.plugins ?? []) {
    const u = c.effectivePlugin?.plugin,
      d = u?.id?.toString();
    if (!(!u || !d)) for (const h of u.skills ?? []) {
      const p = h.name?.trim();
      if (!p || !h.sourcePath || !le0(h)) continue;
      const f = XAi(p);
      if (l.has(f)) continue;
      l.add(f);
      const g = h.description || void 0,
        _ = {
          pluginId: d,
          capabilityType: wTr.SKILL,
          snapshotToken: o,
          sourcePath: h.sourcePath
        };
      a.push({
        id: `plugin-skill-${d}-${p}`,
        name: p,
        description: g,
        content: de0(_),
        type: "skill",
        slashSubject: ue0({
          pluginId: d,
          name: p
        }),
        pluginAttribution: ce0(u),
        pluginCapability: _
      });
    }
  }
  return a;
}
var QAi,
  ZAi = L({
    "cloudPluginSkillCommands.js"() {
      "use strict";

      E(), _a(), zo(), fW(), Mu(), vb(), Swf(), QAi = "__glass_cloud_plugin_skill__:";
    }
  }),
  Kfl,
  Wbe,
  Yfl,
  MAf,
  Xfl,
  DAf,
  Qfl,
  NAf,
  Zfl,
  Jfl,
  egl,
  Uus,
  tgl,
  LAf,
  ngl,
  jus,
  OAf,
  igl,
  rgl,
  sgl,
  ogl,
  agl,
  FAf,
  lgl,
  BAf,
  cgl,
  UAf,
  ugl,
  jAf,
  dgl,
  mle,
  hgl,
  $Af,
  AJ = L({
    "glassCommandIds.js"() {
      "use strict";

      E(), Kfl = "openFileInStableTab", Wbe = `glass.${Kfl}`, Yfl = "preloadFileTab", MAf = `glass.${Yfl}`, Xfl = "retargetFileTabs", DAf = `glass.${Xfl}`, Qfl = "openAgentPlan", NAf = `glass.${Qfl}`, Zfl = "resolveWorkspacePathForInlineCode", Jfl = `glass.${Zfl}`, egl = "openChangesTab", Uus = `glass.${egl}`, tgl = "openPullRequestExternally", LAf = `glass.${tgl}`, ngl = "openCanvasTab", jus = `glass.${ngl}`, OAf = "showOutputChannel", igl = "newBrowser", rgl = `glass.${igl}`, sgl = "focusBrowserLocationBar", ogl = `glass.${sgl}`, agl = "showBrowserFind", FAf = `glass.${agl}`, lgl = "nextTab", BAf = `glass.${lgl}`, cgl = "previousTab", UAf = `glass.${cgl}`, ugl = "openAgentInNewWindow", jAf = `glass.${ugl}`, dgl = "insertSelectionIntoGlassComposer", mle = `glass.${dgl}`, hgl = "resolveProjectTask", $Af = `glass.${hgl}`;
    }
  });
function JAi(t) {
  return t.startsWith("skill-") ? t.slice(6) : t;
}
function HAf(t) {
  switch (t.type) {
    case "skill":
      return JAi(t.id);
    case "command":
      return t.id.startsWith("command-") ? t.id.slice(8) : t.id.startsWith("mcp-") ? t.id.slice(4) : t.id;
    case "subagent":
      return t.id.startsWith("subagent-") ? t.id.slice(9) : t.id;
    case "mention":
    case "mode":
    case "action":
    case "heading":
    case "divider":
    case void 0:
      return;
    default:
      {
        const e = t.type;
        return;
      }
  }
}
var $us = L({
  "slashCommandSideEffects.js"() {
    "use strict";

    E();
  }
});
function eRi(t, e) {
  switch (e.status) {
    case "opened":
      return;
    case "unavailable":
      t.error(D(4926, null));
      return;
    case "failed":
      t.error(D(4927, null));
      return;
    default:
      return e;
  }
}
var WAf = L({
  "canvasOpenResult.js"() {
    "use strict";

    E(), Lt();
  }
});
function fe0(t) {
  return VAf.includes(t);
}
function AKt(t) {
  return st.from({
    scheme: Mt.cursorAgent,
    authority: t.kind,
    path: t.kind === "cloud" && t.view !== void 0 ? `/${t.id}/${t.view}` : `/${t.id}`
  });
}
function YRn(t) {
  const e = uX(t);
  if (e !== void 0) return e;
  let n;
  try {
    n = st.parse(t);
  } catch {
    return;
  }
  const i = RKt(n);
  if (!(i.kind !== "agent-link" || i.target.kind === "project")) return i.target;
}
function RKt(t) {
  if (t.scheme !== Mt.cursorAgent) return {
    kind: "not-agent-link"
  };
  if (t.fragment) return {
    kind: "malformed-agent-link"
  };
  const e = t.path.split("/").filter(Boolean);
  if (t.query) {
    const r = mgl.exec(t.query)?.[1],
      [s, o] = e;
    return r !== void 0 && t.authority === "project" && e.length === 2 && t.path === `/${e.join("/")}` && s === "notes" && o !== void 0 && AGm(o) ? {
      kind: "agent-link",
      target: {
        kind: "project",
        section: s,
        taskId: o,
        agentId: r
      }
    } : {
      kind: "malformed-agent-link"
    };
  }
  if (e.length !== 1 && e.length !== 2 || t.path !== `/${e.join("/")}`) return {
    kind: "malformed-agent-link"
  };
  const [n, i] = e;
  if (n === void 0) return {
    kind: "malformed-agent-link"
  };
  if (t.authority === "project" && i === void 0 && fe0(n)) return {
    kind: "agent-link",
    target: {
      kind: "project",
      section: n
    }
  };
  if (t.authority === "project" && n === "notes" && i !== void 0 && AGm(i)) return {
    kind: "agent-link",
    target: {
      kind: "project",
      section: n,
      taskId: i
    }
  };
  if (t.authority === "local" && A9t(n) && i === void 0) return {
    kind: "agent-link",
    target: {
      kind: "local",
      id: n
    }
  };
  if (t.authority === "cloud" && pCe(n)) {
    if (i === void 0) return {
      kind: "agent-link",
      target: {
        kind: "cloud",
        id: n
      }
    };
    if (RYa(i)) return {
      kind: "agent-link",
      target: {
        kind: "cloud",
        id: n,
        view: i
      }
    };
  }
  return {
    kind: "malformed-agent-link"
  };
}
function GAf({
  href: t,
  agentId: e
}) {
  if (!t.startsWith(`${Mt.cursorAgent}:`)) return t;
  const n = st.parse(t),
    i = RKt(n);
  return i.kind !== "agent-link" || i.target.kind !== "project" || i.target.taskId === void 0 || !mgl.test(`agent=${e}`) ? t : n.with({
    query: `agent=${e}`
  }).toString(!0);
}
function OEt(t, e = zAf, n) {
  const i = e.endsWith("/") ? e : `${e}/`,
    r = new URL(`agents/${encodeURIComponent(t)}`, i);
  return n !== void 0 && r.searchParams.set("app", n === "changes" ? "code" : "desktop"), r.toString();
}
function pgl(t) {
  return `cursor://anysphere.cursor-deeplink/background-agent?bcId=${encodeURIComponent(t)}`;
}
function qAf(t, e) {
  return t.kind === "cloud" ? OEt(t.id, e, t.view) : t.id;
}
var zAf,
  VAf,
  mgl,
  R2 = L({
    "agentLinks.js"() {
      "use strict";

      E(), zo(), Yi(), Sn(), ta(), zAf = "https://cursor.com", VAf = ["notes", "context"], mgl = /^agent=([\w-]{1,128})$/;
    }
  });
function wie(t, e, n = {}) {
  return t.open(e, {
    ...n,
    fromUserGesture: !0,
    reuseExistingUrlTab: !0,
    suppressLocalhostAutoOpenToast: !0
  });
}
var FEt = L({
  "openUserClickedLink.js"() {
    "use strict";

    E();
  }
});
function Hus(t, e, n) {
  if (!t.environmentService?.isGlass || !t.commandService) return !1;
  const i = n !== void 0 ? {
    uri: e.toJSON(),
    selection: {
      startLineNumber: n.start,
      startColumn: 1,
      endLineNumber: n.end,
      endColumn: Number.MAX_SAFE_INTEGER
    }
  } : {
    uri: e.toJSON()
  };
  return t.commandService.executeCommand(Wbe, i), !0;
}
function fgl(t, e) {
  const n = t;
  if (n.scheme === "file" && n.path.length > 0) {
    const i = n.path.startsWith("/"),
      r = /^[a-zA-Z]:[\\/]/u.test(n.path);
    if (!i && !r) {
      const s = e.resolveRelativePath(n.path);
      if (s) return s;
    }
  }
  return st.from(n);
}
function ge0(t, e) {
  const n = Rxa(t);
  return n === void 0 ? void 0 : fgl(n, e);
}
function ggl(t, e, n) {
  if (n !== void 0 ? Hus(t, e, n) : Hus(t, e)) return;
  const i = n !== void 0 ? PZ(e, {
    startLineNumber: n.start,
    startColumn: 1,
    endLineNumber: n.end,
    endColumn: 1
  }) : e;
  t.openerService.open(i, {
    fromUserGesture: !0
  });
}
function vgl(t, e, n) {
  const i = vCe(e),
    r = n !== void 0 && (vr ? n.metaKey : n.ctrlKey);
  if (t.environmentService?.isGlass && t.commandService && i !== void 0 && r) {
    t.commandService.executeCommand(LAf, {
      url: i
    });
    return;
  }
  wie(t.openerService, e, {
    openExternal: r && Jet(e, Mt.http, Mt.https)
  });
}
function ve0(t, e, n) {
  const i = uX(e);
  if (i === void 0) return;
  const r = () => {
      wie(t.openerService, AKt(i));
    },
    {
      commandService: s
    } = t,
    o = n !== void 0 && (vr ? n.metaKey : n.ctrlKey);
  if (!t.environmentService?.isGlass || !s || !o) {
    r();
    return;
  }
  s.executeCommand(jAf, e).catch(() => !1).then(a => {
    a !== !0 && r();
  });
}
function KAf(t, e, n) {
  switch (t.kind) {
    case "noop":
      return;
    case "openWorkspaceFile":
    case "openTerminalTranscript":
      ggl(e, fgl(t.uri, e.workspaceContextService));
      return;
    case "revealCodeSelection":
      {
        const i = fgl(t.uri, e.workspaceContextService);
        ggl(e, i, {
          start: t.startLine,
          end: t.endLine
        });
        return;
      }
    case "openBrowserTab":
      vgl(e, t.url, n);
      return;
    case "openDoc":
      t.url && t.url.length > 0 && e.openerService.open(t.url, {
        fromUserGesture: !0
      });
      return;
    case "openCursorRuleFile":
      {
        const i = t.filename.includes("/") ? t.filename : `.cursor/rules/${t.filename}`,
          r = e.workspaceContextService.resolveRelativePath(i);
        r && ggl(e, r);
        return;
      }
    case "openCanvas":
      {
        const {
          canvasMentionProvider: i,
          notificationService: r
        } = e;
        if (i === void 0) {
          eRi(r, {
            status: "unavailable"
          });
          return;
        }
        i.openCanvasReference(t.referenceId).catch(() => ({
          status: "failed"
        })).then(s => {
          eRi(r, s);
        });
        return;
      }
    case "openChat":
      ve0(e, t.agentId, n);
      return;
    default:
      {
        const i = t;
      }
  }
}
function tRi(t) {
  if (t.type === "skill") return {
    kind: "skill",
    filename: JAi(t.id)
  };
  if (t.type === "command" || t.type == null) {
    if (t.id.startsWith("command-")) return {
      kind: "command",
      filename: t.id.slice(8)
    };
    if (t.id.startsWith("mcp-")) return {
      kind: "command",
      filename: t.id.slice(4)
    };
    if (t.type === "command") return {
      kind: "command",
      filename: t.id
    };
  }
}
function _e0(t) {
  const e = t.replace(/\\/g, "/").replace(/^\/+/, "");
  if (!e) return;
  const n = ".cursor/skills/",
    i = e.indexOf(n);
  if (i !== -1) return e.slice(i);
  const r = jkf(e);
  return r === void 0 ? void 0 : `${n}${r}`;
}
function YAf(t) {
  const e = t.replace(/^[/\\]+|[/\\]+$/g, "");
  if (!(!e || /[/\\]/.test(e) || e.includes("..")) && !e.toLowerCase().endsWith("skill.md")) return e;
}
function be0(t) {
  const e = YAf(t.filename);
  if (!e) return;
  const n = st.joinPath(t.userHomeUri, ".cursor", "skills", e, "SKILL.md");
  if (n.scheme !== "file" || !t.workspaceContextService) return n;
  const i = t.workspaceContextService.getWorkspace().folders[0];
  return !i || i.uri.scheme === "file" ? n : st.from({
    scheme: i.uri.scheme,
    authority: i.uri.authority,
    path: n.path
  });
}
function ye0(t, e) {
  const n = _e0(t);
  if (!(!n || !e) && e.getWorkspace().folders.length !== 0) return e.resolveRelativePath(n);
}
function XAf(t) {
  if (!(t.sourceUri === void 0 || t.sourceUri.length === 0)) try {
    return st.parse(t.sourceUri, !0);
  } catch {
    return;
  }
}
function QAf(t, e) {
  const n = tRi(t);
  if (!n) return;
  if (n.kind === "skill") {
    if (KRn(t.content)) return;
    const r = XAf(t);
    if (r) return {
      uri: r,
      origin: "resolved"
    };
    const s = e.cursorRulesService.getRuleUriByFilename(n.filename);
    if (s) return {
      uri: s,
      origin: "resolved"
    };
    const o = e.cursorRulesService.getRule(n.filename)?.fullPath;
    if (o && e.workspaceContextService) return {
      uri: e.workspaceContextService.resolveRelativePath(o),
      origin: "resolved"
    };
    if (e.userHomeUri) {
      const l = be0({
        filename: n.filename,
        userHomeUri: e.userHomeUri,
        workspaceContextService: e.workspaceContextService
      });
      if (l) return {
        uri: l,
        origin: "fabricated"
      };
    }
    const a = ye0(n.filename, e.workspaceContextService);
    return a ? {
      uri: a,
      origin: "fabricated"
    } : void 0;
  }
  const i = e.cursorCommandsService.getCommandSourceUri(n.filename);
  return i ? {
    uri: i,
    origin: "resolved"
  } : void 0;
}
function Se0(t, e) {
  return QAf(t, e)?.uri;
}
function ZAf(t, e) {
  const n = tRi(t);
  return n ? n.kind === "skill" ? !KRn(t.content) : e.hasCommandUri(n.filename) : !1;
}
function _gl(t, e) {
  const n = tRi(t);
  if (n) {
    if (n.kind === "skill") {
      if (KRn(t.content)) return;
      const i = XAf(t);
      if (i) {
        if (Hus(e, i)) return;
        e.openerService.open(i, {
          fromUserGesture: !0
        });
        return;
      }
      if (e.cursorRulesService.getRuleUriByFilename(n.filename)) {
        e.cursorRulesService.openRule(n.filename);
        return;
      }
      ke0(n.filename, t, e);
      return;
    }
    e.cursorCommandsService.openCommand(n.filename);
  }
}
async function ke0(t, e, n) {
  const i = new Pt();
  try {
    const r = i.add(new Al());
    i.add($l(() => r.cancel(), JAf));
    try {
      await n.cursorRulesService.getAllRules(r.token);
    } catch {}
    if (n.cursorRulesService.getRuleUriByFilename(t)) {
      n.cursorRulesService.openRule(t);
      return;
    }
    const o = QAf(e, n);
    if (o === void 0 || !(await we0(n, o)) || Hus(n, o.uri)) return;
    n.openerService.open(o.uri, {
      fromUserGesture: !0
    });
  } finally {
    i.dispose();
  }
}
async function we0(t, e) {
  if (e.origin === "resolved") return !0;
  if (t.fileExists === void 0) return !1;
  try {
    return await t.fileExists(e.uri);
  } catch {
    return !1;
  }
}
var JAf,
  BEt = L({
    "mentionChipActionHandler.js"() {
      "use strict";

      E(), Rt(), Xn(), fo(), Ve(), Yi(), Ri(), Sn(), ZAi(), AJ(), $us(), kc(), WAf(), zo(), xw(), R2(), FEt(), JAf = 3e3;
    }
  });
function eRf(t) {
  return bcs(t, "cloud");
}
function Ce0(t, e) {
  if (e.length === 0) return t.filter(o => o.type !== "mcp");
  const n = t.findIndex(o => o.type === "mcp"),
    i = t.filter(o => o.type !== "mcp");
  if (n === -1) return [...i, ...e];
  const r = t.slice(0, n).filter(o => o.type !== "mcp"),
    s = t.slice(n).filter(o => o.type !== "mcp");
  return [...r, ...e, ...s];
}
function Te0(t, e) {
  const n = t.clone();
  return Object.assign(n, e), n;
}
function tRf(t) {
  if (t.isAvailable) return {
    status: "connected",
    isConnected: !0
  };
  if (t.requiresAuth) return {
    status: "needsAuth",
    authorizationUrl: t.authUrl ?? void 0,
    isConnected: !1
  };
  if (t.error) return {
    status: "error",
    isConnected: !1
  };
}
function nRf(t, e, n) {
  if (!t) return;
  let i;
  try {
    i = new URL(t);
  } catch {
    return t;
  }
  const r = i.searchParams.get("state")?.trim();
  if (!r) return t;
  const s = Ycs(r);
  return s ? (dml(s, e, n), t) : (dml(r, e, n), i.searchParams.set("state", NTf(r)), i.toString());
}
function Ee0(t) {
  try {
    return t.instantiationService.invokeFunction(e => {
      const n = e.get(cs);
      return n.remoteAuthority === void 0 ? {
        kind: "local"
      } : n.isGlass === !0 && v2(n.remoteAuthority) !== void 0 && ygl.every(i => n4o.includes(i)) ? {
        kind: "never"
      } : {
        kind: "remote",
        extensionService: e.get(nd)
      };
    });
  } catch {
    return {
      kind: "local"
    };
  }
}
async function Ie0(t) {
  await t.activateByEvent("*");
  const e = t.getExtensionsStatus();
  return ygl.some(n => {
    const i = e[n];
    return i?.runningLocation?.kind === 3 && i.activationTimes !== void 0;
  });
}
function iRf(t) {
  const e = st.from({
    scheme: Mt.cursorWorker,
    authority: t.agentId,
    path: `/${t.item.relativePath}`
  });
  return {
    id: `file:${e.toString()}`,
    label: t.item.label,
    rawText: t.item.relativePath,
    type: "file",
    description: t.item.description,
    payload: {
      case: "fileSelection",
      uri: EV(e.toJSON())
    }
  };
}
async function xe0(t) {
  return (await t.searchIndex.searchAsync(qYk(t.query), pRf, {
    isAllowed: n => !t.isBlocked(n)
  }, t.cancellationToken)).map(n => iRf({
    agentId: t.agentId,
    item: n
  }));
}
function Ae0(t) {
  if (t.cloudFileItems.length === 0) return [...t.items];
  const e = s => s?.replaceAll("\\", "/").replace(/^\/+/, ""),
    n = new Map();
  for (const s of t.cloudFileItems) {
    const o = e(s.rawText);
    o !== void 0 && !n.has(o) && n.set(o, s);
  }
  const i = new Set(),
    r = [];
  for (const s of t.items) {
    if (s.type === "file") {
      const o = e(s.rawText) ?? "",
        a = n.get(o);
      if (a) {
        r.push(a), i.add(o);
        continue;
      }
    }
    r.push(s);
  }
  for (const s of t.cloudFileItems) {
    const o = e(s.rawText) ?? "";
    i.has(o) || (r.push(s), i.add(o));
  }
  return r;
}
function bgl(t) {
  const e = t.trim();
  let n = e;
  n.startsWith("git@") ? n = "https://" + n.slice(4).replace(":", "/") : n.startsWith("ssh://git@") ? n = "https://" + n.slice(10) : /^[a-z][a-z0-9+.-]*:\/\//i.test(n) || (n = "https://" + n);
  try {
    const i = new URL(n);
    return `${i.hostname}${i.pathname}`.toLowerCase().replace(/\.git$/i, "").replace(/\/+$/, "");
  } catch {
    return e.toLowerCase().replace(/\.git$/i, "").replace(/\/+$/, "");
  }
}
function rRf(t, e, n) {
  return `${t}${encodeURIComponent(e)}.${encodeURIComponent(n)}`;
}
function sRf(t, e) {
  return t.find(n => n.isDefault)?.name ?? t[0]?.name ?? e;
}
function Re0(t, e = "") {
  return {
    branches: t.branches,
    query: e,
    page: t.page ?? 1,
    hasMore: t.hasMore,
    isLoading: !1,
    isLoadingMore: !1,
    isEmptyRepo: t.isEmptyRepo,
    bootstrapBranch: t.bootstrapBranch
  };
}
function Pe0(t) {
  return Date.now() - t.fetchedAtMs >= lRf;
}
function Me0(t) {
  if (!t || typeof t != "object") return !1;
  const e = t;
  return typeof e.name == "string" && e.name.trim().length > 0 && typeof e.selectedAtMs == "number" && Number.isFinite(e.selectedAtMs);
}
function oRf(t, e, n) {
  const i = e?.trim();
  if (!i || !Number.isFinite(n.timestamp)) return;
  const r = t.get(i);
  (!r || n.priority < r.priority || n.priority === r.priority && n.timestamp > r.timestamp) && t.set(i, n);
}