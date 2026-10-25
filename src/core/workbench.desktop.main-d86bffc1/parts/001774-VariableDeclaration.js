var oMo,
  W1t,
  xit,
  G1t = W({
    "cachedRequest.js"() {
      "use strict";

      I(), ii(), sMo(), oMo = 6e4, W1t = class {
        constructor(e) {
          this.activeRequests = new Set(), this.generation = 0, this.disposed = !1, this.cacheTtlMs = e.cacheTtlMs, this.timeoutMs = e.timeoutMs, this.now = e._testing?.now ?? Date.now, this.createTimeoutSignal = e._testing?.createTimeoutSignal ?? (i => AbortSignal.timeout(i));
          const t = e.defaultBackoffMs;
          if (t !== void 0 && (!Number.isFinite(t) || t <= 0)) throw new RangeError("defaultBackoffMs must be a finite, positive number");
          const n = t ?? oMo;
          if (this.getErrorBackoffMs = e.getErrorBackoffMs ?? (i => iMo(i, {
            defaultDelayMs: n,
            nowMs: this.now()
          })), !Number.isFinite(this.cacheTtlMs) || this.cacheTtlMs < 0) throw new RangeError("cacheTtlMs must be a finite, non-negative number");
          if (!Number.isFinite(this.timeoutMs) || this.timeoutMs <= 0) throw new RangeError("timeoutMs must be a finite, positive number");
        }
        async get(e, t = {}) {
          if (t.signal?.throwIfAborted(), this.disposed) throw new Error("CachedRequest has been disposed");
          const n = t.cache !== !1,
            i = t.forceRefresh === !0,
            r = this.cached;
          if (n && !i && r !== void 0 && this.now() - r.fetchedAtMs < this.cacheTtlMs) return r.value;
          if (n) {
            const a = this.blocked;
            if (a !== void 0) {
              if (this.now() < a.retryAtMs) throw a.error;
              this.blocked = void 0;
            }
          }
          const s = t.coalesceKey;
          if (n && this.inFlight !== void 0 && this.inFlight.coalesceKey === s && (!i || this.inFlight.isForced)) return this.waitForRequest(this.inFlight, t.signal);
          n && this.inFlight !== void 0 && this.generation++;
          const o = this.startRequest(e, {
            generation: this.generation,
            isForced: i,
            coalesceKey: s,
            useCache: n
          });
          return n && (this.inFlight = o), this.waitForRequest(o, t.signal);
        }
        hasFreshValue() {
          return this.cached !== void 0 && this.now() - this.cached.fetchedAtMs < this.cacheTtlMs;
        }
        hasActiveRequests() {
          return this.activeRequests.size > 0;
        }
        invalidate(e = {}) {
          if (this.generation++, this.cached = void 0, this.blocked = void 0, this.inFlight = void 0, e.abortInFlight === !0) for (const t of this.activeRequests) CNh(t.controller, "Cached request invalidated");
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.invalidate({
            abortInFlight: !0
          }));
        }
        startRequest(e, t) {
          const n = new AbortController(),
            i = AbortSignal.any([n.signal, this.createTimeoutSignal(this.timeoutMs)]);
          let r;
          try {
            r = e(i);
          } catch (a) {
            r = Promise.reject(a);
          }
          const s = wNh(r, i),
            o = {
              promise: s,
              controller: n,
              generation: t.generation,
              isForced: t.isForced,
              coalesceKey: t.coalesceKey,
              waiterCount: 0,
              settled: !1
            };
          return this.activeRequests.add(o), s.then(a => {
            !this.disposed && o.generation === this.generation && (this.blocked = void 0, t.useCache && (this.cached = {
              value: a,
              fetchedAtMs: this.now()
            })), this.finishRequest(o);
          }, a => {
            const c = this.getErrorBackoffMs?.(a);
            t.useCache && !this.disposed && o.generation === this.generation && c !== void 0 && Number.isFinite(c) && c > 0 && (this.blocked = {
              error: a,
              retryAtMs: this.now() + c
            }), this.finishRequest(o);
          }), o;
        }
        finishRequest(e) {
          e.settled = !0, this.activeRequests.delete(e), this.inFlight === e && (this.inFlight = void 0);
        }
        async waitForRequest(e, t) {
          e.waiterCount++;
          try {
            return await wNh(e.promise, t);
          } finally {
            e.waiterCount--, e.waiterCount === 0 && !e.settled && (this.inFlight === e && (this.inFlight = void 0, this.generation++), CNh(e.controller, "Cached request has no active waiters"));
          }
        }
      }, xit = class {
        constructor(e) {
          if (this.configuration = e, this.requests = new Map(), this.activeRequests = new Set(), this.disposed = !1, !Number.isInteger(e.maxEntries) || e.maxEntries <= 0) throw new RangeError("maxEntries must be a positive integer");
          this.maxEntries = e.maxEntries;
        }
        async get(e, t, n = {}) {
          if (this.disposed) throw new Error("KeyedCachedRequest has been disposed");
          let i = this.requests.get(e);
          i === void 0 ? (i = new W1t(this.configuration), this.requests.set(e, i)) : (this.requests.delete(e), this.requests.set(e, i));
          const r = i.get(t, n);
          i.hasActiveRequests() && this.activeRequests.add(i), this.trimIdleRequests();
          try {
            return await r;
          } finally {
            i.hasActiveRequests() || this.activeRequests.delete(i), this.trimIdleRequests();
          }
        }
        invalidateAll(e = {}) {
          for (const t of this.requests.values()) t.invalidate(e);
        }
        dispose() {
          if (!this.disposed) {
            this.disposed = !0;
            for (const e of this.requests.values()) e.dispose();
            this.requests.clear(), this.activeRequests.clear();
          }
        }
        trimIdleRequests() {
          if (!(this.requests.size <= this.maxEntries) && !(this.activeRequests.size >= this.maxEntries)) for (const [e, t] of this.requests) {
            if (this.requests.size <= this.maxEntries) break;
            t.hasActiveRequests() || (this.requests.delete(e), this.activeRequests.delete(t), t.dispose());
          }
        }
      };
    }
  });
function oye() {
  aMo.fire();
}
function TNh(e) {
  cMo.fire(e);
}
var aMo,
  l6n,
  cMo,
  ENh,
  Ait = W({
    "cloudMcpServerState.js"() {
      "use strict";

      I(), Ct(), aMo = new be(), l6n = aMo.event, cMo = new be(), ENh = cMo.event;
    }
  });
function lMo(e) {
  return e.enabled && e.type.toLowerCase() !== "stdio" && typeof e.url == "string" && e.url.trim().length > 0;
}
function INh(e) {
  const t = [];
  for (const n of e) lMo(n) && t.push(n.id);
  return t;
}
var Xnr,
  xNh,
  u6n,
  Znr,
  ANh,
  Qnr,
  Jnr,
  Kzt = W({
    "cloudCatalogService.js"() {
      "use strict";

      I(), Sc(), ii(), Ct(), we(), Mn(), nt(), $u(), G1t(), wo(), LNe(), Ait(), Xnr = 5 * 6e4, xNh = 9e4, u6n = 3e4, Znr = 4, ANh = 8, Qnr = Zu("cloudCatalogService"), Jnr = class extends Ee {
        constructor(e) {
          super(), this.cursorAuthenticationService = e, this._mcpServers = this._register(new xit({
            cacheTtlMs: Xnr,
            timeoutMs: u6n,
            maxEntries: Znr
          })), this._pluginLogos = this._register(new xit({
            cacheTtlMs: Xnr,
            timeoutMs: u6n,
            maxEntries: Znr
          })), this._mcpStatuses = this._register(new xit({
            cacheTtlMs: xNh,
            timeoutMs: u6n,
            maxEntries: ANh
          })), this._managedSkills = this._register(new xit({
            cacheTtlMs: Xnr,
            timeoutMs: u6n,
            maxEntries: Znr
          })), this._lastPluginBrandLogosByKey = new Map(), this._onDidInvalidate = this._register(new be()), this.onDidInvalidate = this._onDidInvalidate.event;
          const t = n => {
            n || this.invalidate("all");
          };
          this.cursorAuthenticationService.addLoginChangedListener(t), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(t);
            }
          }), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => {
            this._onDidInvalidate.fire("all");
          })), this._register(l6n(() => {
            this.invalidate("mcp");
          })), this._register(L1t(() => {
            this.invalidate("mcp");
          }));
        }
        async getMcpCatalog(e) {
          this._throwIfSignedOut();
          const t = this._catalogKey(),
            [n, i] = await Promise.all([this._mcpServers.get(t, async r => {
              const o = await (await this._dashboardClientForKey(t, r)).getAvailableMcpServers({}, {
                signal: r
              });
              return this._throwIfCatalogKeyChanged(t), o.servers ?? [];
            }, e), this._readPluginBrandLogos(t, e)]);
          return {
            servers: n,
            pluginBrandLogoByPluginId: i.logos,
            pluginBrandLogosResolved: i.resolved
          };
        }
        async getMcpStatuses(e, t) {
          this._throwIfSignedOut();
          const n = this._catalogKey(),
            i = [...new Set(e.serverIds)].sort((o, a) => o - a),
            r = e.accountKey?.trim(),
            s = r !== void 0 && r.length > 0 ? r : void 0;
          return this._mcpStatuses.get(s === void 0 ? `${n}\0${e.oauthRedirectUri}\0${i.join(",")}` : `${n}\0${e.oauthRedirectUri}\0${i.join(",")}\0${s}`, async o => {
            const c = await (await this._dashboardClientForKey(n, o)).checkHttpMcpStatus({
              serverIds: i,
              oauthRedirectUri: e.oauthRedirectUri,
              ...(s !== void 0 ? {
                accountKey: s
              } : {})
            }, {
              signal: o
            });
            return this._throwIfCatalogKeyChanged(n), c;
          }, t);
        }
        async getManagedSkills(e) {
          this._throwIfSignedOut();
          const t = this._catalogKey();
          return this._managedSkills.get(t, async n => {
            const r = await (await this._dashboardClientForKey(t, n)).getManagedSkills(new Eqi({}), {
              signal: n
            });
            return this._throwIfCatalogKeyChanged(t), r;
          }, e);
        }
        invalidate(e = "all") {
          const t = e === "all";
          (e === "all" || e === "mcp") && (this._mcpServers.invalidateAll({
            abortInFlight: t
          }), this._pluginLogos.invalidateAll({
            abortInFlight: t
          }), this._mcpStatuses.invalidateAll({
            abortInFlight: t
          })), (e === "all" || e === "skills") && this._managedSkills.invalidateAll({
            abortInFlight: t
          }), e === "all" && this._lastPluginBrandLogosByKey.clear(), this._onDidInvalidate.fire(e);
        }
        _catalogKey() {
          const e = this.cursorAuthenticationService.getCurrentAuthId() ?? "",
            t = this.cursorAuthenticationService.getTeamId();
          return `${e}:${t ?? ""}`;
        }
        _throwIfSignedOut() {
          if (!this.cursorAuthenticationService.isAuthenticated()) throw new Error("Cannot read cloud catalog: not authenticated");
        }
        _throwIfCatalogKeyChanged(e) {
          if (this._catalogKey() !== e) throw RCe("Cloud catalog identity changed during fetch");
        }
        async _dashboardClientForKey(e, t) {
          const n = await this.cursorAuthenticationService.dashboardClient();
          return t.throwIfAborted(), this._throwIfCatalogKeyChanged(e), n;
        }
        async _readPluginBrandLogos(e, t) {
          try {
            return {
              logos: await this._pluginLogos.get(e, async i => {
                const r = await this._dashboardClientForKey(e, i),
                  s = await this._fetchPluginBrandLogos(r, e, i);
                return this._throwIfCatalogKeyChanged(e), s;
              }, t),
              resolved: !0
            };
          } catch (n) {
            if (t?.signal?.aborted === !0 || n instanceof DOMException && n.name === "AbortError" || Ia(n)) throw n;
            const r = this._lastPluginBrandLogosByKey.get(e);
            return r !== void 0 ? {
              logos: r,
              resolved: !0
            } : {
              logos: new Map(),
              resolved: !1
            };
          }
        }
        async _fetchPluginBrandLogos(e, t, n) {
          const i = await e.getCloudAgentPluginsSnapshot(new Qlo({
            useReplica: !0
          }), {
            signal: n
          });
          n.throwIfAborted(), this._throwIfCatalogKeyChanged(t);
          const r = new Map();
          for (const s of i.plugins ?? []) {
            const o = s.effectivePlugin?.plugin,
              a = o?.id?.toString();
            if (!o || a === void 0) continue;
            const c = xEi([o]);
            c !== void 0 && r.set(a, c);
          }
          return this._lastPluginBrandLogosByKey.set(t, r), r;
        }
      }, Jnr = re([C(0, Xs)], Jnr), un(Qnr, Jnr, 1, 1);
    }
  });
function d6n(e) {
  return e?.startsWith(eir) === !0;
}
function RNh(e) {
  if (e?.startsWith(eir)) try {
    const t = JSON.parse(e.slice(eir.length));
    return typeof t.pluginId != "string" || typeof t.snapshotToken != "string" || typeof t.sourcePath != "string" || t.capabilityType !== UJs.SKILL ? void 0 : {
      pluginId: t.pluginId,
      capabilityType: t.capabilityType,
      snapshotToken: t.snapshotToken,
      sourcePath: t.sourcePath
    };
  } catch {
    return;
  }
}
var eir,
  uMo = W({
    "cloudPluginSkillCommands.js"() {
      "use strict";

      I(), Sc(), Il(), PG(), $u(), a9(), AAh(), eir = "__glass_cloud_plugin_skill__:";
    }
  }),
  MNh,
  gEe,
  DNh,
  PNh,
  LNh,
  NNh,
  ONh,
  FNh,
  BNh,
  dMo,
  UNh,
  $Nh,
  HNh,
  WNh,
  GNh,
  hMo,
  jNh,
  pMo,
  VNh,
  mMo,
  qNh,
  zNh,
  KNh,
  YNh,
  XNh,
  ZNh,
  QNh,
  JNh,
  e2h,
  h6n,
  t2h,
  n2h,
  YG = W({
    "glassCommandIds.js"() {
      "use strict";

      I(), MNh = "openFileInStableTab", gEe = `glass.${MNh}`, DNh = "preloadFileTab", PNh = `glass.${DNh}`, LNh = "retargetFileTabs", NNh = `glass.${LNh}`, ONh = "openAgentPlan", FNh = `glass.${ONh}`, BNh = "resolveWorkspacePathForInlineCode", dMo = `glass.${BNh}`, UNh = "openChangesTab", $Nh = `glass.${UNh}`, HNh = "openPullRequestExternally", WNh = `glass.${HNh}`, GNh = "openCanvasTab", hMo = `glass.${GNh}`, jNh = "newBrowser", pMo = `glass.${jNh}`, VNh = "focusBrowserLocationBar", mMo = `glass.${VNh}`, qNh = "showBrowserFind", zNh = `glass.${qNh}`, KNh = "nextTab", YNh = `glass.${KNh}`, XNh = "previousTab", ZNh = `glass.${XNh}`, QNh = "openAgentInNewWindow", JNh = `glass.${QNh}`, e2h = "insertSelectionIntoGlassComposer", h6n = `glass.${e2h}`, t2h = "resolveProjectTask", n2h = `glass.${t2h}`;
    }
  });
function gMo(e) {
  return e.startsWith("skill-") ? e.slice(6) : e;
}
function i2h(e) {
  switch (e.type) {
    case "skill":
      return gMo(e.id);
    case "command":
      return e.id.startsWith("command-") ? e.id.slice(8) : e.id.startsWith("mcp-") ? e.id.slice(4) : e.id;
    case "subagent":
      return e.id.startsWith("subagent-") ? e.id.slice(9) : e.id;
    case "mention":
    case "mode":
    case "action":
    case "heading":
    case "divider":
    case void 0:
      return;
    default:
      {
        const t = e.type;
        return;
      }
  }
}
var r2h = W({
  "slashCommandSideEffects.js"() {
    "use strict";

    I();
  }
});
function s2h(e, t) {
  switch (t.status) {
    case "opened":
      return;
    case "unavailable":
      e.error(k(4926, null));
      return;
    case "failed":
      e.error(k(4927, null));
      return;
    default:
      return t;
  }
}
var Ox_ = W({
  "canvasOpenResult.js"() {
    "use strict";

    I(), ut();
  }
});
function Fx_(e) {
  return l2h.includes(e);
}
function j1t(e) {
  return Ae.from({
    scheme: ft.cursorAgent,
    authority: e.kind,
    path: e.kind === "cloud" && e.view !== void 0 ? `/${e.id}/${e.view}` : `/${e.id}`
  });
}
function fMo(e) {
  const t = gTe(e);
  if (t !== void 0) return t;
  let n;
  try {
    n = Ae.parse(e);
  } catch {
    return;
  }
  const i = V1t(n);
  if (!(i.kind !== "agent-link" || i.target.kind === "project")) return i.target;
}
function V1t(e) {
  if (e.scheme !== ft.cursorAgent) return {
    kind: "not-agent-link"
  };
  if (e.fragment) return {
    kind: "malformed-agent-link"
  };
  const t = e.path.split("/").filter(Boolean);
  if (e.query) {
    const r = vMo.exec(e.query)?.[1],
      [s, o] = t;
    return r !== void 0 && e.authority === "project" && t.length === 2 && e.path === `/${t.join("/")}` && s === "notes" && o !== void 0 && IKd(o) ? {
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
  if (t.length !== 1 && t.length !== 2 || e.path !== `/${t.join("/")}`) return {
    kind: "malformed-agent-link"
  };
  const [n, i] = t;
  if (n === void 0) return {
    kind: "malformed-agent-link"
  };
  if (e.authority === "project" && i === void 0 && Fx_(n)) return {
    kind: "agent-link",
    target: {
      kind: "project",
      section: n
    }
  };
  if (e.authority === "project" && n === "notes" && i !== void 0 && IKd(i)) return {
    kind: "agent-link",
    target: {
      kind: "project",
      section: n,
      taskId: i
    }
  };
  if (e.authority === "local" && Kbn(n) && i === void 0) return {
    kind: "agent-link",
    target: {
      kind: "local",
      id: n
    }
  };
  if (e.authority === "cloud" && X8e(n)) {
    if (i === void 0) return {
      kind: "agent-link",
      target: {
        kind: "cloud",
        id: n
      }
    };
    if (opo(i)) return {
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
function Bx_({
  href: e,
  agentId: t
}) {
  if (!e.startsWith(`${ft.cursorAgent}:`)) return e;
  const n = Ae.parse(e),
    i = V1t(n);
  return i.kind !== "agent-link" || i.target.kind !== "project" || i.target.taskId === void 0 || !vMo.test(`agent=${t}`) ? e : n.with({
    query: `agent=${t}`
  }).toString(!0);
}
function o2h(e, t = c2h, n) {
  const i = t.endsWith("/") ? t : `${t}/`,
    r = new URL(`agents/${encodeURIComponent(e)}`, i);
  return n !== void 0 && r.searchParams.set("app", n === "changes" ? "code" : "desktop"), r.toString();
}
function a2h(e, t) {
  return e.kind === "cloud" ? o2h(e.id, t, e.view) : e.id;
}
var c2h,
  l2h,
  vMo,
  gH = W({
    "agentLinks.js"() {
      "use strict";

      I(), Il(), hi(), Qt(), eo(), c2h = "https://cursor.com", l2h = ["notes", "context"], vMo = /^agent=([\w-]{1,128})$/;
    }
  });
function BZ(e, t, n = {}) {
  return e.open(t, {
    ...n,
    fromUserGesture: !0,
    reuseExistingUrlTab: !0,
    suppressLocalhostAutoOpenToast: !0
  });
}
var q1t = W({
  "openUserClickedLink.js"() {
    "use strict";

    I();
  }
});
function tir(e, t, n) {
  if (!e.environmentService?.isGlass || !e.commandService) return !1;
  const i = n !== void 0 ? {
    uri: t.toJSON(),
    selection: {
      startLineNumber: n.start,
      startColumn: 1,
      endLineNumber: n.end,
      endColumn: Number.MAX_SAFE_INTEGER
    }
  } : {
    uri: t.toJSON()
  };
  return e.commandService.executeCommand(gEe, i), !0;
}
function _Mo(e, t) {
  const n = e;
  if (n.scheme === "file" && n.path.length > 0) {
    const i = n.path.startsWith("/"),
      r = /^[a-zA-Z]:[\\/]/u.test(n.path);
    if (!i && !r) {
      const s = t.resolveRelativePath(n.path);
      if (s) return s;
    }
  }
  return Ae.from(n);
}
function Ux_(e, t) {
  const n = gcu(e);
  return n === void 0 ? void 0 : _Mo(n, t);
}
function bMo(e, t, n) {
  if (n !== void 0 ? tir(e, t, n) : tir(e, t)) return;
  const i = n !== void 0 ? q3(t, {
    startLineNumber: n.start,
    startColumn: 1,
    endLineNumber: n.end,
    endColumn: 1
  }) : t;
  e.openerService.open(i, {
    fromUserGesture: !0
  });
}
function yMo(e, t, n) {
  const i = fTe(t),
    r = n !== void 0 && (Di ? n.metaKey : n.ctrlKey);
  if (e.environmentService?.isGlass && e.commandService && i !== void 0 && r) {
    e.commandService.executeCommand(WNh, {
      url: i
    });
    return;
  }
  BZ(e.openerService, t, {
    openExternal: r && i9e(t, ft.http, ft.https)
  });
}
function $x_(e, t, n) {
  const i = gTe(t);
  if (i === void 0) return;
  const r = () => {
      BZ(e.openerService, j1t(i));
    },
    {
      commandService: s
    } = e,
    o = n !== void 0 && (Di ? n.metaKey : n.ctrlKey);
  if (!e.environmentService?.isGlass || !s || !o) {
    r();
    return;
  }
  s.executeCommand(JNh, t).catch(() => !1).then(a => {
    a !== !0 && r();
  });
}
function u2h(e, t, n) {
  switch (e.kind) {
    case "noop":
      return;
    case "openWorkspaceFile":
    case "openTerminalTranscript":
      bMo(t, _Mo(e.uri, t.workspaceContextService));
      return;
    case "revealCodeSelection":
      {
        const i = _Mo(e.uri, t.workspaceContextService);
        bMo(t, i, {
          start: e.startLine,
          end: e.endLine
        });
        return;
      }
    case "openBrowserTab":
      yMo(t, e.url, n);
      return;
    case "openDoc":
      e.url && e.url.length > 0 && t.openerService.open(e.url, {
        fromUserGesture: !0
      });
      return;
    case "openCursorRuleFile":
      {
        const i = e.filename.includes("/") ? e.filename : `.cursor/rules/${e.filename}`,
          r = t.workspaceContextService.resolveRelativePath(i);
        r && bMo(t, r);
        return;
      }
    case "openCanvas":
      {
        const {
          canvasMentionProvider: i,
          notificationService: r
        } = t;
        if (i === void 0) {
          s2h(r, {
            status: "unavailable"
          });
          return;
        }
        i.openCanvasReference(e.referenceId).catch(() => ({
          status: "failed"
        })).then(s => {
          s2h(r, s);
        });
        return;
      }
    case "openChat":
      $x_(t, e.agentId, n);
      return;
    default:
      {
        const i = e;
      }
  }
}
function p6n(e) {
  if (e.type === "skill") return {
    kind: "skill",
    filename: gMo(e.id)
  };
  if (e.type === "command" || e.type == null) {
    if (e.id.startsWith("command-")) return {
      kind: "command",
      filename: e.id.slice(8)
    };
    if (e.id.startsWith("mcp-")) return {
      kind: "command",
      filename: e.id.slice(4)
    };
    if (e.type === "command") return {
      kind: "command",
      filename: e.id
    };
  }
}
function Hx_(e) {
  const t = e.replace(/\\/g, "/").replace(/^\/+/, "");
  if (!t) return;
  const n = ".cursor/skills/",
    i = t.indexOf(n);
  if (i !== -1) return t.slice(i);
  const r = KIh(t);
  return r === void 0 ? void 0 : `${n}${r}`;
}
function d2h(e) {
  const t = e.replace(/^[/\\]+|[/\\]+$/g, "");
  if (!(!t || /[/\\]/.test(t) || t.includes("..")) && !t.toLowerCase().endsWith("skill.md")) return t;
}
function Wx_(e) {
  const t = d2h(e.filename);
  if (!t) return;
  const n = Ae.joinPath(e.userHomeUri, ".cursor", "skills", t, "SKILL.md");
  if (n.scheme !== "file" || !e.workspaceContextService) return n;
  const i = e.workspaceContextService.getWorkspace().folders[0];
  return !i || i.uri.scheme === "file" ? n : Ae.from({
    scheme: i.uri.scheme,
    authority: i.uri.authority,
    path: n.path
  });
}
function Gx_(e, t) {
  const n = Hx_(e);
  if (!(!n || !t) && t.getWorkspace().folders.length !== 0) return t.resolveRelativePath(n);
}
function h2h(e) {
  if (!(e.sourceUri === void 0 || e.sourceUri.length === 0)) try {
    return Ae.parse(e.sourceUri, !0);
  } catch {
    return;
  }
}
function p2h(e, t) {
  const n = p6n(e);
  if (!n) return;
  if (n.kind === "skill") {
    if (d6n(e.content)) return;
    const r = h2h(e);
    if (r) return {
      uri: r,
      origin: "resolved"
    };
    const s = t.cursorRulesService.getRuleUriByFilename(n.filename);
    if (s) return {
      uri: s,
      origin: "resolved"
    };
    const o = t.cursorRulesService.getRule(n.filename)?.fullPath;
    if (o && t.workspaceContextService) return {
      uri: t.workspaceContextService.resolveRelativePath(o),
      origin: "resolved"
    };
    if (t.userHomeUri) {
      const c = Wx_({
        filename: n.filename,
        userHomeUri: t.userHomeUri,
        workspaceContextService: t.workspaceContextService
      });
      if (c) return {
        uri: c,
        origin: "fabricated"
      };
    }
    const a = Gx_(n.filename, t.workspaceContextService);
    return a ? {
      uri: a,
      origin: "fabricated"
    } : void 0;
  }
  const i = t.cursorCommandsService.getCommandSourceUri(n.filename);
  return i ? {
    uri: i,
    origin: "resolved"
  } : void 0;
}
function jx_(e, t) {
  return p2h(e, t)?.uri;
}
function Vx_(e, t) {
  const n = p6n(e);
  return n ? n.kind === "skill" ? !d6n(e.content) : t.hasCommandUri(n.filename) : !1;
}
function m2h(e, t) {
  const n = p6n(e);
  if (n) {
    if (n.kind === "skill") {
      if (d6n(e.content)) return;
      const i = h2h(e);
      if (i) {
        if (tir(t, i)) return;
        t.openerService.open(i, {
          fromUserGesture: !0
        });
        return;
      }
      if (t.cursorRulesService.getRuleUriByFilename(n.filename)) {
        t.cursorRulesService.openRule(n.filename);
        return;
      }
      qx_(n.filename, e, t);
      return;
    }
    t.cursorCommandsService.openCommand(n.filename);
  }
}
async function qx_(e, t, n) {
  const i = new We();
  try {
    const r = i.add(new So());
    i.add(nl(() => r.cancel(), g2h));
    try {
      await n.cursorRulesService.getAllRules(r.token);
    } catch {}
    if (n.cursorRulesService.getRuleUriByFilename(e)) {
      n.cursorRulesService.openRule(e);
      return;
    }
    const o = p2h(t, n);
    if (o === void 0 || !(await zx_(n, o)) || tir(n, o.uri)) return;
    n.openerService.open(o.uri, {
      fromUserGesture: !0
    });
  } finally {
    i.dispose();
  }
}
async function zx_(e, t) {
  if (t.origin === "resolved") return !0;
  if (e.fileExists === void 0) return !1;
  try {
    return await e.fileExists(t.uri);
  } catch {
    return !1;
  }
}
var g2h,
  z1t = W({
    "mentionChipActionHandler.js"() {
      "use strict";

      I(), mi(), gn(), Lr(), we(), hi(), qn(), Qt(), uMo(), YG(), r2h(), lo(), Ox_(), Il(), NC(), gH(), q1t(), g2h = 3e3;
    }
  });
function f2h(e) {
  return Btr(e, "cloud");
}
function Kx_(e, t) {
  if (t.length === 0) return e.filter(o => o.type !== "mcp");
  const n = e.findIndex(o => o.type === "mcp"),
    i = e.filter(o => o.type !== "mcp");
  if (n === -1) return [...i, ...t];
  const r = e.slice(0, n).filter(o => o.type !== "mcp"),
    s = e.slice(n).filter(o => o.type !== "mcp");
  return [...r, ...t, ...s];
}
function Yx_(e, t) {
  const n = e.clone();
  return Object.assign(n, t), n;
}
function v2h(e) {
  if (e.isAvailable) return {
    status: "connected",
    isConnected: !0
  };
  if (e.requiresAuth) return {
    status: "needsAuth",
    authorizationUrl: e.authUrl ?? void 0,
    isConnected: !1
  };
  if (e.error) return {
    status: "error",
    isConnected: !1
  };
}
function _2h(e, t, n) {
  if (!e) return;
  let i;
  try {
    i = new URL(e);
  } catch {
    return e;
  }
  const r = i.searchParams.get("state")?.trim();
  if (!r) return e;
  const s = $Ao(r);
  return s ? (HAo(s, t, n), e) : (HAo(r, t, n), i.searchParams.set("state", NMh(r)), i.toString());
}
function Xx_(e) {
  try {
    return e.instantiationService.invokeFunction(t => {
      const n = t.get(nr);
      return n.remoteAuthority === void 0 ? {
        kind: "local"
      } : n.isGlass === !0 && yR(n.remoteAuthority) !== void 0 && kMo.every(i => ris.includes(i)) ? {
        kind: "never"
      } : {
        kind: "remote",
        extensionService: t.get(Ua)
      };
    });
  } catch {
    return {
      kind: "local"
    };
  }
}
async function Zx_(e) {
  await e.activateByEvent("*");
  const t = e.getExtensionsStatus();
  return kMo.some(n => {
    const i = t[n];
    return i?.runningLocation?.kind === 3 && i.activationTimes !== void 0;
  });
}
function b2h(e) {
  const t = Ae.from({
    scheme: ft.cursorWorker,
    authority: e.agentId,
    path: `/${e.item.relativePath}`
  });
  return {
    id: `file:${t.toString()}`,
    label: e.item.label,
    rawText: e.item.relativePath,
    type: "file",
    description: e.item.description,
    payload: {
      case: "fileSelection",
      uri: ape(t.toJSON())
    }
  };
}
async function Qx_(e) {
  return (await e.searchIndex.searchAsync(C1_(e.query), A2h, {
    isAllowed: n => !e.isBlocked(n)
  }, e.cancellationToken)).map(n => b2h({
    agentId: e.agentId,
    item: n
  }));
}
function Jx_(e) {
  if (e.cloudFileItems.length === 0) return [...e.items];
  const t = s => s?.replaceAll("\\", "/").replace(/^\/+/, ""),
    n = new Map();
  for (const s of e.cloudFileItems) {
    const o = t(s.rawText);
    o !== void 0 && !n.has(o) && n.set(o, s);
  }
  const i = new Set(),
    r = [];
  for (const s of e.items) {
    if (s.type === "file") {
      const o = t(s.rawText) ?? "",
        a = n.get(o);
      if (a) {
        r.push(a), i.add(o);
        continue;
      }
    }
    r.push(s);
  }
  for (const s of e.cloudFileItems) {
    const o = t(s.rawText) ?? "";
    i.has(o) || (r.push(s), i.add(o));
  }
  return r;
}
function SMo(e) {
  const t = e.trim();
  let n = t;
  n.startsWith("git@") ? n = "https://" + n.slice(4).replace(":", "/") : n.startsWith("ssh://git@") ? n = "https://" + n.slice(10) : /^[a-z][a-z0-9+.-]*:\/\//i.test(n) || (n = "https://" + n);
  try {
    const i = new URL(n);
    return `${i.hostname}${i.pathname}`.toLowerCase().replace(/\.git$/i, "").replace(/\/+$/, "");
  } catch {
    return t.toLowerCase().replace(/\.git$/i, "").replace(/\/+$/, "");
  }
}
function y2h(e, t, n) {
  return `${e}${encodeURIComponent(t)}.${encodeURIComponent(n)}`;
}
function S2h(e, t) {
  return e.find(n => n.isDefault)?.name ?? e[0]?.name ?? t;
}
function eA_(e, t = "") {
  return {
    branches: e.branches,
    query: t,
    page: e.page ?? 1,
    hasMore: e.hasMore,
    isLoading: !1,
    isLoadingMore: !1,
    isEmptyRepo: e.isEmptyRepo,
    bootstrapBranch: e.bootstrapBranch
  };
}
function tA_(e) {
  return Date.now() - e.fetchedAtMs >= C2h;
}
function nA_(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.name == "string" && t.name.trim().length > 0 && typeof t.selectedAtMs == "number" && Number.isFinite(t.selectedAtMs);
}
function k2h(e, t, n) {
  const i = t?.trim();
  if (!i || !Number.isFinite(n.timestamp)) return;
  const r = e.get(i);
  (!r || n.priority < r.priority || n.priority === r.priority && n.timestamp > r.timestamp) && e.set(i, n);
}