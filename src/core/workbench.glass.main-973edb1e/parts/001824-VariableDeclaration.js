var kml,
  sus,
  RAi,
  pEf,
  mEf,
  fEf,
  gEf,
  vEf,
  ous,
  wml,
  _Ef,
  bEf,
  yEf,
  SEf,
  kEf,
  wEf,
  Rze,
  CEf,
  XCe,
  aus,
  EJ = L({
    "hostedMcpPlacementService.js"() {
      "use strict";

      E(), _a(), Aze(), Ns(), Kg(), bi(), qt(), Ve(), ds(), Un(), kt(), Xi(), IXk(), er(), KPe(), Rs(), uat(), bs(), Ype(), bd(), AAi(), jRn(), rp(), kml = "hosted_mcp_routing_enabled", sus = "This server connects from Cursor's servers. Sign in and manage it from Cursor Settings.", RAi = "Checking where this server runs\u2026", pEf = 3e4, mEf = 5 * 6e4, fEf = "mcp.hosted_placement.snapshot", gEf = EXk, vEf = new Set(["poll", "login", "window_focus", "cloud_oauth_completed", "placement_unknown_retry", "mcp_servers_initialized", "mcp_server_reload", "mcp_auth_request", "mcp_auth_completed", "hosted_login_completed", "hosted_login_no_url", "customize_mcp_opened", "customize_mcp_retry", "customize_mcp_logout", "customize_mcp_set_placement", "customize_mcp_set_run_locally", "plus_menu_retry", "client_probe_kick", "client_probe_written", "cloud_mcp_saved"]), ous = "hostedMcpPlacement.lastSnapshot", wml = 1, _Ef = 5 * 6e4, bEf = 15 * 6e4, yEf = 30 * 6e4, SEf = 3e4, kEf = 3 * 6e4, wEf = (() => {
        const t = sml.fields.findJsonName("viewerCanDecide");
        return t !== void 0 && t.kind === "scalar" && t.opt === !0;
      })(), Rze = {
        source: "none",
        rows: [],
        listedRows: [],
        serverPlacedIdentifiers: new Set(),
        serverPlacedUrls: new Set(),
        fetchedAtMs: void 0
      }, CEf = {
        1: "plugin",
        2: "custom",
        3: "team"
      }, XCe = gl("hostedMcpPlacementService"), aus = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this.mcpToolServiceClient = t, this.experimentService = e, this.hostService = n, this.cursorAuthenticationService = i, this.aiConnectRequestService = r, this.storageService = s, this.logService = o, this.metricsService = a, this._onDidChangeSnapshot = this._register(new Ze()), this.onDidChangeSnapshot = this._onDidChangeSnapshot.event, this._snapshot = Rze, this._snapshotKey = hEf(Rze), this._serverPlacedSetKey = uEf(Rze), this._listedPlacementKey = dEf(Rze), this._fetchFlight = this._register(new hJ()), this._poller = this._register(new ei()), this._unknownPlacementRetry = this._register(new ei()), this._unknownPlacementRetryAttempt = 0, this._loginChangedListener = c => this._onDidChangeLogin(c), this._routingEnabled = this._readGate(), this._agentHostRouting = this._routingEnabled && l.isCursorAgentHostEnabled(), this._routingEnabled && !this._agentHostRouting && this.logService.info("[HostedMcpPlacement] routing gate on but this window runs no agent host; server-placed rows dial locally"), this._routingEnabled && this._loadPersistedSnapshot(), this._register(this.experimentService.onDidChangeGates(c => {
            (c.changedGates === void 0 || c.changedGates.has(kml)) && this._applyGate(this._readGate());
          })), this.cursorAuthenticationService.addLoginChangedListener(this._loginChangedListener), this._register({
            dispose: () => this.cursorAuthenticationService.removeLoginChangedListener(this._loginChangedListener)
          }), this._register(rlt(c => {
            c.stage === "completed" && this.refresh("cloud_oauth_completed", {
              force: !0,
              fresh: !0
            });
          })), this._register(this.hostService.onDidChangeFocus(c => {
            c && this._snapshot.rows.some(u => u.status === "needsAuth") && this._focusRefreshDue() && this.refresh("window_focus");
          })), this._syncPoller();
        }
        get snapshot() {
          return this._snapshot;
        }
        isRoutingEnabled() {
          return this._routingEnabled;
        }
        get isPlacementKnown() {
          return !this._routingEnabled || this._snapshot.source !== "none";
        }
        isServerPlaced(t) {
          return this._routingEnabled && Sml(this._snapshot, t);
        }
        serverPlacedRowFor(t) {
          return this._routingEnabled ? AQk(this._snapshot, t) : void 0;
        }
        listedRowFor(t) {
          return this._routingEnabled && t.isHttp ? cEf(this._snapshot, t) : void 0;
        }
        get isAgentHostRouting() {
          return this._routingEnabled && this._agentHostRouting;
        }
        reportAgentHostRouting(t) {
          t !== this._agentHostRouting && (this._agentHostRouting = t, this.logService.info(`[HostedMcpPlacement] agent host reports routing ${t ? "live" : "not live"}; server-placed rows are ${t ? "withheld from" : "released to"} the local MCP process`), this._routingEnabled && this._onDidChangeSnapshot.fire());
        }
        withholdReason(t) {
          if (!(!this.isAgentHostRouting || !t.isHttp || t.declaredPlacement === "client")) return this._snapshot.source === "none" ? "placement_unknown" : Sml(this._snapshot, t) ? "server_placed" : void 0;
        }
        async refresh(t, e) {
          if (this._routingEnabled && (e?.fresh === !0 && this._fetchFlight.invalidate(), !(e?.localHttpRowsKey !== void 0 && e.localHttpRowsKey === this._lastLocalHttpRowsKey && e.force !== !0 && this.isPlacementKnown) && !(e?.force !== !0 && !this._fetchFlight.isInFlight && this._lastFetchStartedAtMs !== void 0 && this._now() - this._lastFetchStartedAtMs < SEf))) try {
            await this._fetchOnce(t), e?.localHttpRowsKey !== void 0 && (this._lastLocalHttpRowsKey = e.localHttpRowsKey);
          } catch (n) {
            Ra(n) || this.logService.warn(`[HostedMcpPlacement] ListMcpTools failed (${t})`, n);
          }
        }
        _focusRefreshDue() {
          return AXk(this._now()) || this._lastFetchStartedAtMs === void 0 || this._now() - this._lastFetchStartedAtMs >= kEf;
        }
        _scheduleUnknownPlacementRetry() {
          if (!this._routingEnabled || this._snapshot.source !== "none" || this._unknownPlacementRetry.value !== void 0) return;
          const t = Math.min(pEf * 2 ** this._unknownPlacementRetryAttempt, mEf);
          this._unknownPlacementRetryAttempt++, this._unknownPlacementRetry.value = this._scheduleTimer(t, () => {
            this._unknownPlacementRetry.clear(), this.refresh("placement_unknown_retry", {
              force: !0
            });
          });
        }
        _clearUnknownPlacementRetry() {
          this._unknownPlacementRetry.clear(), this._unknownPlacementRetryAttempt = 0;
        }
        _scheduleTimer(t, e) {
          const n = Ut.setTimeout(e, t);
          return On(() => Ut.clearTimeout(n));
        }
        _readGate() {
          return this.experimentService.checkFeatureGate(kml, {
            disableExposureLog: !0
          });
        }
        _loadPersistedSnapshot() {
          if (this._snapshot.source !== "none") return;
          const t = xQk(this.storageService.get(ous, -1));
          t !== void 0 && this._replaceSnapshot(t);
        }
        _applyGate(t) {
          t !== this._routingEnabled && (this._routingEnabled = t, this._clearUnknownPlacementRetry(), t ? this._loadPersistedSnapshot() : (this._fetchFlight.invalidate(), this._replaceSnapshot(Rze)), this._syncPoller(), this._onDidChangeSnapshot.fire());
        }
        _onDidChangeLogin(t) {
          if (this._fetchFlight.invalidate(), this._lastFetchStartedAtMs = void 0, this._clearUnknownPlacementRetry(), !t) {
            this.storageService.remove(ous, -1), this._replaceSnapshot(Rze).changed && this._onDidChangeSnapshot.fire();
            return;
          }
          this._poller.value?.resetBackoff(), this.refresh("login", {
            force: !0
          });
        }
        _syncPoller() {
          if (!this._routingEnabled) {
            this._poller.clear();
            return;
          }
          if (this._poller.value !== void 0) return;
          const t = this._createPoller();
          this._poller.value = t, t.start({
            immediate: !0
          });
        }
        _createPoller() {
          return new pX(() => this._fetchOnce("poll"), {
            focusedIntervalMs: _Ef,
            unfocusedIntervalMs: bEf,
            maxIntervalMs: yEf,
            focus: this.hostService,
            isCancellation: Ra,
            onTickError: t => this.logService.warn("[HostedMcpPlacement] ListMcpTools poll failed", t),
            context: Ut
          });
        }
        _now() {
          return Date.now();
        }
        _fetchOnce(t) {
          const e = this._fetchFlight.run(n => this._fetch(n, t));
          return e.catch(n => {
            Ra(n) || this._scheduleUnknownPlacementRetry();
          }), e;
        }
        _recordSnapshotResult(t, e) {
          this.metricsService.increment({
            stat: fEf,
            value: 1,
            tags: {
              result: t,
              source: mQk(e)
            }
          });
        }
        async _fetch(t, e) {
          if (this._lastFetchStartedAtMs = this._now(), await this.aiConnectRequestService.waitForAuthReady(), t.throwIfStale(), !this.cursorAuthenticationService.isAuthenticated()) {
            this._lastFetchStartedAtMs = void 0, this._recordSnapshotResult("skipped:signed_out", e);
            return;
          }
          let n,
            i = !1;
          try {
            const o = await this.mcpToolServiceClient.client();
            t.throwIfStale();
            const a = await o.listMcpTools(new rml({}));
            t.throwIfStale(), n = EQk(a, this._now()), this.logService.trace(`[HostedMcpPlacement] ListMcpTools (${e}): ${n.rows.length} server-placed row(s) of ${n.listedRows.length} listed`);
          } catch (o) {
            if (Ra(o)) throw o;
            if (!gEf(o)) throw this._recordSnapshotResult("failed", e), o;
            t.throwIfStale(), this.logService.info(`[HostedMcpPlacement] ListMcpTools (${e}): hosted MCP is not enabled for this account; every row dials locally`), i = !0, n = {
              ...Rze,
              source: "listing",
              fetchedAtMs: this._now()
            };
          }
          this.storageService.store(ous, IQk(n), -1, 1), this._clearUnknownPlacementRetry();
          const {
            changed: r,
            placementMoved: s
          } = this._replaceSnapshot(n);
          this._recordSnapshotResult(i ? "refused" : s ? "applied" : "unchanged", e), r && this._onDidChangeSnapshot.fire();
        }
        _replaceSnapshot(t) {
          const e = this._snapshot.source,
            n = hEf(t),
            i = uEf(t),
            r = dEf(t),
            s = n !== this._snapshotKey,
            o = i !== this._serverPlacedSetKey || e === "listing" && t.source === "listing" && r !== this._listedPlacementKey;
          return this._snapshot = t, this._snapshotKey = n, this._serverPlacedSetKey = i, this._listedPlacementKey = r, {
            changed: s,
            placementMoved: o
          };
        }
      }, aus = Ae([F(0, CKt), F(1, Pr), F(2, Ec), F(3, ts), F(4, jqe), F(5, yi), F(6, Ni), F(7, Mh), F(8, Sie)], aus), Cn(XCe, aus, 1, 1), us.registerCommand(Xyd, (t, e) => {
        t.get(XCe).reportAgentHostRouting(e?.live === !0);
      });
    }
  });
function PQk(t) {
  return t === sus || t === RAi;
}
function PAi(t) {
  const e = n => t.isServerBlocked(n) && !PQk(t.getServerBlockMessage(n));
  return {
    isServerBlocked: e,
    isServerEnabled: n => !e(n) && t.isServerEnabledByUser(n)
  };
}
var Cml = L({
  "hostedMcpServiceProbe.js"() {
    "use strict";

    E(), EJ();
  }
});
function Tml(t) {
  const e = t.isConnecting ? t.isExchangingToken ? "exchangingToken" : t.authUrlOpened ? "waitingForCallback" : "connecting" : void 0;
  return aXk({
    status: t.status,
    isEnabled: t.isEnabled,
    isBlocked: t.isBlocked,
    blockedMessage: t.blockedMessage,
    error: t.error,
    healthyLabelMode: t.healthyLabelMode,
    enabledToolCount: t.enabledToolCount,
    promptCount: t.promptCount,
    resourceCount: t.resourceCount,
    connectProgress: e
  });
}
function TEf(t) {
  return Tml(t).detailLabel;
}
var lus = L({
  "mcpStatusLabel.js"() {
    "use strict";

    E(), ERn();
  }
});
async function MQk(t) {
  const {
      loopbackService: e,
      cursorAuthenticationService: n,
      loopbackState: i,
      stateId: r
    } = t,
    s = await e.waitForCallback(i);
  if (s.kind !== "delivered") {
    bAi({
      stateId: r,
      error: s.error ?? "Timed out waiting for the MCP sign-in to finish."
    });
    return;
  }
  if (FTf(r)) {
    bAi({
      stateId: r,
      error: Xcs
    });
    return;
  }
  LTf(r);
  try {
    await (await n.dashboardClient()).completeMcpOAuth(new RZr({
      stateId: r,
      authorizationCode: s.authorizationCode
    })), OTf(r);
  } catch (o) {
    bAi({
      stateId: r,
      error: o instanceof Error ? o.message : "Failed to complete the MCP authentication flow."
    });
  }
}
function DQk(t) {
  try {
    return new URL(t).searchParams.get("redirect_uri") === ctt;
  } catch {
    return !1;
  }
}
function Eml(t) {
  return t?.aborted === !0;
}
async function Iml(t) {
  const {
      loopback: e,
      encodedState: n,
      stateId: i
    } = t,
    r = e !== void 0 && n !== void 0 && i !== void 0 && DQk(t.authUrlToOpen) ? {
      ...e,
      encodedState: n,
      stateId: i
    } : void 0,
    s = t.abortSignal;
  if (Eml(s)) return;
  const o = async () => {
    if (!(await t.open())) throw new Error(IEf);
  };
  if (r === void 0) {
    await o();
    return;
  }
  if ((await r.service.arm(r.encodedState)).kind !== "armed") throw new Error(EEf);
  const l = () => {
    r.service.cancel(r.encodedState);
  };
  if (Eml(s)) {
    l();
    return;
  }
  s?.addEventListener("abort", l, {
    once: !0
  });
  try {
    await o();
  } catch (c) {
    throw s?.removeEventListener("abort", l), await r.service.cancel(r.encodedState), c;
  }
  Eml(s) || MQk({
    loopbackService: r.service,
    cursorAuthenticationService: r.cursorAuthenticationService,
    loopbackState: r.encodedState,
    stateId: r.stateId
  }).finally(() => {
    s?.removeEventListener("abort", l);
  });
}
var EEf,
  IEf,
  xml = L({
    "cloudMcpLoopbackLogin.js"() {
      "use strict";

      E(), _a(), Mu(), KPe(), EEf = "Could not reserve the local sign-in port. Close any other running copies of Cursor and try again.", IEf = "Failed to open the MCP authentication flow.";
    }
  });
async function Aml(t) {
  const e = new URL(t.authUrl);
  let n = !1;
  try {
    const o = new URL(t.serverUrl);
    n = e.protocol === "http:" && (o.protocol === "http:" || o.protocol === "https:") && Rml.has(o.hostname) && Rml.has(e.hostname);
  } catch {
    n = !1;
  }
  if (e.protocol !== "https:" && !n) throw new Error("Only HTTPS authentication URLs are supported unless the MCP server is running on the loopback host.");
  const i = e.searchParams.get("state")?.trim();
  let r = t.authUrl,
    s;
  return t.rewriteStateForDeepLink && i !== void 0 && i.length > 0 && (s = NTf(i), e.searchParams.set("state", s), r = e.toString(), dml(i, t.serverId, t.serverUrl)), await Iml({
    authUrlToOpen: r,
    loopback: t.loopback,
    encodedState: s,
    stateId: i,
    abortSignal: t.abortSignal,
    open: async () => {
      let o;
      return n ? (al().open(r, "_blank", "noopener"), o = !0) : o = await t.openerService.open(r, {
        openExternal: !0,
        skipValidation: !0
      }), o && i !== void 0 && i.length > 0 && xXk(i), o;
    }
  }), {
    stateId: i,
    openedUrl: r
  };
}
var Rml,
  xEf = L({
    "cloudMcpAuthUrl.js"() {
      "use strict";

      E(), _a(), qn(), xml(), KPe(), Rml = new Set([new URL(ctt).hostname, "127.0.0.1"]);
    }
  });
function IEt(t) {
  return t.servedBy !== aJ.GROK && t.url.trim().length > 0;
}
function NQk(t) {
  const e = t.status.error?.trim();
  if (e !== void 0 && e.length > 0) return e;
  switch (t.probeReason) {
    case "team_admin_required":
      return Pze.teamAdminRequired;
    case "awaiting_confirmation":
      return Pze.awaitingConfirmation;
    case "grant_not_refreshable":
      return Pze.grantNotRefreshable;
    case "refresh_unavailable_on_mcp_tool":
      return Pze.refreshUnavailable;
    case "registration_unavailable":
      return Pze.registrationUnavailable;
  }
  return t.status.isAvailable === !0 ? t.status.hasValidToken === !0 ? Pze.alreadySignedIn : Pze.noSignInNeeded : t.status.requiresAuth === !0 ? Pze.noUrlMinted : t.probeReason !== void 0 && ["dns", "refused", "tls", "timeout", "http_5xx", "hosted_dial_failures"].includes(t.probeReason) ? Pze.unreachable : DEf;
}
async function LQk(t) {
  await t.placementService.refresh("hosted_login_no_url", {
    force: !0,
    fresh: !0
  });
  const {
      listedRows: e
    } = t.placementService.snapshot,
    n = t.row.normalizedUrl;
  return (e.find(r => r.rowServerIdentifier === t.row.rowServerIdentifier) ?? (n === void 0 ? void 0 : e.find(r => r.servedBy !== aJ.GROK && r.normalizedUrl === n)))?.placement ?? "unlisted";
}
function OQk(t, e) {
  return t.status.isAvailable === !0 && t.status.hasValidToken !== !0 && (t.status.error ?? "").length === 0 && e === "client" ? LEf : t.message;
}
async function FQk(t) {
  const {
    dashboardClient: e,
    row: n,
    oauthRedirectUri: i
  } = t;
  if (!IEt(n)) throw new Error(`${$Rn} to keep using this connector.`);
  const s = (await e.checkHttpMcpStatus({
    serverIds: [],
    serverIdentifiers: [n.serverIdentifier],
    oauthRedirectUri: i,
    ...(t.userRequested === !0 ? {
      forceReauth: !0
    } : {})
  })).statuses.find(a => a.serverIdentifier === n.serverIdentifier);
  if (s === void 0) throw new Error(OEf);
  if (s.servedBy === aJ.GROK) throw new Error(`${$Rn} to keep using this connector.`);
  const o = s.authUrl?.trim();
  if (o === void 0 || o.length === 0) throw new Pml(s, n.probeReason);
  return {
    authUrl: o,
    serverId: s.id > 0 ? s.id : void 0
  };
}
async function AEf(t) {
  const {
    row: e,
    services: n
  } = t;
  if (!IEt(e)) throw new Error(`${$Rn} to keep using this connector.`);
  const i = await n.cursorAuthenticationService.dashboardClient(),
    r = await FQk({
      dashboardClient: i,
      row: e,
      oauthRedirectUri: n.cloudMcpOAuthLoopbackService.isEnabled() ? ctt : UNo(n.productService.urlProtocol),
      userRequested: t.userRequested
    }),
    {
      stateId: s,
      openedUrl: o
    } = await Aml({
      authUrl: r.authUrl,
      serverUrl: e.url,
      serverId: r.serverId,
      openerService: n.openerService,
      rewriteStateForDeepLink: !0,
      loopback: {
        service: n.cloudMcpOAuthLoopbackService,
        cursorAuthenticationService: n.cursorAuthenticationService
      },
      abortSignal: t.abortSignal
    });
  return {
    authUrl: o,
    stateId: s,
    serverId: r.serverId
  };
}
async function REf(t, e, n = jEf) {
  const i = pd(n);
  try {
    return await Promise.race([t.refresh(e, Mml).then(() => "listed"), i.then(() => "timed_out")]);
  } finally {
    i.cancel();
  }
}
async function BQk(t) {
  await t.deleteGrant({
    serverUrl: t.row.url,
    accountKey: t.row.accountLabel
  }), await t.placementService.refresh("customize_mcp_logout", Mml);
}
async function PEf(t) {
  const e = new UEf(t.subscribe),
    n = new AbortController(),
    i = () => n.abort();
  t.abortSignal?.addEventListener("abort", i, {
    once: !0
  }), t.abortSignal?.aborted && n.abort();
  let r;
  try {
    try {
      const o = await AEf({
        row: t.row,
        services: t.services,
        abortSignal: n.signal
      });
      r = o.stateId, t.onOpened?.({
        authUrl: o.authUrl,
        stateId: r
      });
    } catch (o) {
      return {
        kind: "openFailed",
        error: o instanceof Error ? o.message : String(o)
      };
    }
    const s = await e.waitFor({
      stateId: r,
      abortSignal: t.abortSignal,
      isRejected: t.isRejected,
      timeoutMs: t.timeoutMs,
      rejectionPollMs: t.rejectionPollMs
    });
    return (s.kind === "rejected" || s.kind === "aborted" || s.kind === "timeout") && (n.abort(), r !== void 0 && RXk(r)), s;
  } finally {
    t.abortSignal?.removeEventListener("abort", i), e.dispose();
  }
}
async function UQk(t) {
  const e = t.onStateUpdate ?? (() => {});
  e({
    phase: "connecting"
  });
  const n = await PEf({
    row: t.row,
    services: t.services,
    abortSignal: t.abortSignal,
    onOpened: () => e({
      phase: "waitingForAuth"
    }),
    timeoutMs: t.timeoutMs,
    subscribe: t.subscribe
  });
  switch (n.kind) {
    case "completed":
      return await REf(t.placementService, "hosted_login_completed", t.relistTimeoutMs), e({
        phase: "connected"
      }), {
        success: !0
      };
    case "openFailed":
      {
        const i = `Failed to open authorization URL: ${n.error}`;
        return e({
          phase: "error",
          error: i
        }), {
          success: !1,
          error: i,
          failureKind: "error"
        };
      }
    case "failed":
      return e({
        phase: "error",
        error: n.error
      }), {
        success: !1,
        error: n.error,
        failureKind: "error"
      };
    case "timeout":
      {
        const i = "Authentication timed out";
        return e({
          phase: "cancelled",
          reason: i
        }), {
          success: !1,
          error: i,
          failureKind: "authTimeout"
        };
      }
    case "rejected":
    case "aborted":
      {
        const i = "Authentication cancelled";
        return e({
          phase: "cancelled",
          reason: i
        }), {
          success: !1,
          error: i,
          failureKind: "cancelled"
        };
      }
  }
}
var MEf,
  $Rn,
  DEf,
  Pze,
  Pml,
  NEf,
  LEf,
  OEf,
  FEf,
  BEf,
  UEf,
  jEf,
  Mml,
  MAi = L({
    "hostedMcpLogin.js"() {
      "use strict";

      E(), _a(), Mu(), Xn(), Ve(), xEf(), KPe(), MEf = "default", $Rn = "Reconnect in grok.com", DEf = "Authentication URL unavailable for this MCP server.", Pze = {
        teamAdminRequired: "Cursor's servers can already reach this server. A team MCP admin decides where this team's servers run.",
        awaitingConfirmation: "Cursor's servers reached this server once and will check again before running it there. Nothing to sign in to yet.",
        grantNotRefreshable: "Cursor's servers can reach this server, but the sign-in stored there can't be renewed without you, so it keeps running from this machine.",
        refreshUnavailable: "Cursor's servers can reach this server, but can't renew its sign-in, so it keeps running from this machine.",
        registrationUnavailable: "Cursor's servers can reach this server, but can't sign in to it yet, so it keeps running from this machine.",
        alreadySignedIn: "Cursor's servers already hold a sign-in for this server; nothing to sign in to.",
        noSignInNeeded: "This server needs no sign-in on Cursor's servers.",
        unreachable: "Cursor's servers could not reach this server, so there is nothing to sign in to there.",
        noUrlMinted: "Cursor's servers asked for a sign-in but did not provide a sign-in link. Try again in a moment."
      }, Pml = class extends Error {
        constructor(t, e) {
          super(NQk({
            status: t,
            probeReason: e
          })), this.status = t, this.probeReason = e, this.name = "HostedMcpNoAuthUrlError";
        }
      }, NEf = "Now runs on Cursor's servers.", LEf = `This server needs no sign-in, but Cursor's servers did not take it over. Try "Run on Cursor's servers" again; until then it runs from this machine.`, OEf = "Cursor could not find the account this connector signs in as. Refresh and try again.", FEf = 15 * 6e4, BEf = 500, UEf = class {
        constructor(t = rlt) {
          this.store = new Pt(), this.events = [], this.listeners = new Set(), this.store.add(t(e => {
            this.events.push(e);
            for (const n of this.listeners) n(e);
          }));
        }
        waitFor(t) {
          const e = r => (t.stateId === void 0 || r.stateId === t.stateId) && r.stage !== "started",
            n = r => r.stage === "completed" ? {
              kind: "completed"
            } : {
              kind: "failed",
              error: r.error ?? "Failed to complete the MCP authentication flow."
            },
            i = this.events.find(e);
          return i !== void 0 ? Promise.resolve(n(i)) : t.abortSignal?.aborted ? Promise.resolve({
            kind: "aborted"
          }) : t.isRejected?.() === !0 ? Promise.resolve({
            kind: "rejected"
          }) : new Promise(r => {
            const s = this.store.add(new Pt()),
              o = u => {
                this.store.delete(s), r(u);
              },
              a = u => {
                e(u) && o(n(u));
              };
            this.listeners.add(a), s.add({
              dispose: () => this.listeners.delete(a)
            });
            const l = t.abortSignal;
            if (l !== void 0) {
              const u = () => o({
                kind: "aborted"
              });
              l.addEventListener("abort", u, {
                once: !0
              }), s.add({
                dispose: () => l.removeEventListener("abort", u)
              });
            }
            const c = t.isRejected;
            c !== void 0 && s.add(new JE()).cancelAndSet(() => {
              c() && o({
                kind: "rejected"
              });
            }, t.rejectionPollMs ?? BEf), $l(() => o({
              kind: "timeout"
            }), t.timeoutMs ?? FEf, s);
          });
        }
        dispose() {
          this.listeners.clear(), this.store.dispose();
        }
      }, jEf = 5e3, Mml = {
        force: !0,
        fresh: !0
      };
    }
  });
function DAi(t) {
  return HRn(t).split(/\s+/).filter(e => e.length > 0);
}
function HRn(t) {
  return t.trim().replace(/^@/, "").toLowerCase();
}
function QCe(t, ...e) {
  const n = DAi(t);
  if (n.length === 0) return !0;
  const i = e.map(o => o?.trim().toLowerCase()).filter(o => !!o);
  if (i.length === 0) return !1;
  const r = i[0],
    s = i.slice(1);
  return n.every(o => r !== void 0 && IMo(r, o) || s.some(a => a.includes(o)));
}
function Dml({
  query: t,
  displayName: e
}) {
  const n = DAi(t),
    [i, r] = n;
  if (i !== "side") return QCe(t, e);
  const s = r === "chats" || r !== void 0 && "chat".startsWith(r),
    o = n.slice(s ? 2 : 1);
  return QCe(o.join(" "), e);
}
function $Ef(t, e) {
  if (t.length === 0) return !0;
  const n = e.toLowerCase();
  return t.every(i => IMo(n, i) || "canvas".startsWith(i));
}
function jQk({
  query: t,
  displayName: e
}) {
  return $Ef(DAi(t), e);
}
function cus(t, e) {
  if (e.payload?.case === "pastChatSelection") return e.payload.isSideChat === !0 ? Dml({
    query: t,
    displayName: e.label
  }) : QCe(t, e.label);
  switch (e.type) {
    case "canvas":
      return jQk({
        query: t,
        displayName: e.label
      });
    case "mcp":
      return QCe(t, e.label, e.rawText, e.description, ...(e.searchAliases ?? []));
    case "doc":
      return QCe(t, e.label, e.secondaryText);
    case "browser":
      return QCe(t, e.label, e.description);
    default:
      return QCe(t, e.label, e.description, e.rawText, e.secondaryText);
  }
}
function Nml(t, e) {
  return QCe(t, e);
}
function $Qk(t) {
  return t.toLowerCase().split(/[^a-z0-9]+/).filter(e => e.length > 0);
}
function HQk(t, e, n, i) {
  return e.startsWith(t) ? 1 : n.some(r => r.startsWith(t)) ? 2 : e.includes(t) || i.some(r => r.includes(t)) ? 3 : 4;
}
function WQk(t, e) {
  const n = DAi(t);
  if (n.length === 0) return 4;
  const i = e.label.trim().toLowerCase(),
    r = $Qk(i),
    s = [e.rawText, e.description, e.secondaryText, ...(e.searchAliases ?? [])].map(a => (a ?? "").trim().toLowerCase()).filter(a => a.length > 0);
  let o = 1;
  for (const a of n) {
    const l = HQk(a, i, r, s);
    l > o && (o = l);
  }
  return o;
}
function GQk(t, e) {
  const {
      label: n,
      description: i,
      rawText: r,
      secondaryText: s,
      searchAliases: o
    } = e,
    a = t.trim();
  if (!a) return 0;
  const l = a.split(/\s+/).filter(h => h.length > 0),
    c = [n, i, r, s, ...(o ?? [])].map(h => (h ?? "").trim()).filter(h => h.length > 0);
  if (c.length === 0) return 0;
  const u = c.join(" ");
  let d = 0;
  for (const h of l) {
    const p = h.toLowerCase();
    let f = 0;
    for (const _ of c) {
      const b = iss(_, h, p, !0)[0];
      b > f && (f = b);
    }
    const g = iss(u, h, p, !0)[0];
    g > f && (f = g), d += f;
  }
  if (d === 0 && l.length > 0) {
    const h = u.toLowerCase();
    for (const p of l) n.toLowerCase().includes(p) ? d += 1e6 : h.includes(p) && (d += 1e5);
  }
  return d;
}
var xEt = L({
  "mentionsQuery.js"() {
    "use strict";

    E(), vJ(), Da();
  }
});
function TKt(t) {
  return `mcp:${Ode(t, 0)}`;
}
function qQk(t) {
  return new Map(t.map(e => [TKt(e.id), e.iconSrc]));
}
function HEf(t) {
  return t === "needsAuth" || t === "error" || t === "disconnected";
}
function zQk(t) {
  return t.isEnabled === !1 ? "enable" : !HEf(t.status) || Mze(t.id) !== void 0 && !t.authorizationUrl?.trim() ? "none" : "connect";
}
function VQk(t) {
  if (!(!t.isEnabled || t.isBlocked)) return t.status === "needsAuth" ? "connect" : t.status === "error" ? "showOutput" : void 0;
}
function KQk(t) {
  if (t.isEnabled) {
    if (t.status === "error") return "retry";
    if (t.status === "needsAuth") return t.authorizationUrl?.trim() ? "connect" : "connectUnavailable";
  }
}
function YQk(t) {
  switch (t) {
    case "connecting":
      return "connecting";
    case "waitingForAuth":
      return "waitingForCallback";
    case "exchangingToken":
      return "exchangingToken";
    case "connected":
    case "error":
    case "cancelled":
      return;
    default:
      return t;
  }
}
function WEf(t) {
  return t.isEnabled === !1 ? "disabled" : t.status ?? "initializing";
}
function GEf(t, e) {
  const n = yCf(t, e),
    i = oAi(t);
  return {
    label: n,
    rawText: n,
    mcpVisibleName: i,
    searchAliases: i !== t.name ? [t.name] : void 0
  };
}
function XQk(t, e) {
  const n = [],
    i = Lpl(t),
    r = Opl(t);
  for (const s of t) {
    const o = WEf(s),
      a = Tml({
        status: o,
        isEnabled: s.isEnabled,
        healthyLabelMode: "ready"
      }),
      l = TKt(s.id),
      c = {
        id: l,
        ...GEf(s, {
          duplicateVisibleNames: i,
          ambiguousVisibleSourceKeys: r
        }),
        type: "mcp",
        description: s.description,
        secondaryText: a.mentionLabel,
        mcpStatusTone: a.mentionTone,
        mcpSource: s.source,
        pluginId: s.pluginId,
        iconSrc: s.iconSrc,
        payload: {
          case: "mcpSelection",
          status: o,
          serverId: l
        }
      };
    if (cus(e, c) && (n.push(c), n.length >= YEf)) break;
  }
  return n;
}
function QQk(t) {
  if (!(!t.isEnabled || t.isBlocked)) switch (t.row.status) {
    case "needsAuth":
      return IEt(t.row) ? "connect" : "connectUnavailable";
    case "error":
      return "retry";
    default:
      return;
  }
}
function ZQk(t) {
  switch (t) {
    case "connected":
    case "needsAuth":
    case "error":
      return t;
    case "loading":
      return "initializing";
    default:
      {
        const e = t;
        return;
      }
  }
}
function qEf(t, e, n) {
  const i = PAi(t);
  return t.allServers().filter(r => !vyf(r) && !_yf(r) && !byf(r)).map(r => {
    const s = t.isServerBlocked(r) && !i.isServerBlocked(r),
      o = s ? n?.serverPlacedRowFor(rus(r)) : void 0,
      a = i.isServerEnabled(r);
    if (o !== void 0) {
      const h = ZQk(o.status);
      return {
        id: r.identifier,
        name: r.name,
        displayName: e.getServerDisplayName(r),
        description: e.getServerDescription(r),
        source: KEf($pe(r)),
        pluginId: r.pluginId,
        iconSrc: zEf(e, r),
        status: h,
        authorizationUrl: void 0,
        isConnected: o.status === "connected",
        isEnabled: a,
        attentionAction: QQk({
          row: o,
          isEnabled: a,
          isBlocked: i.isServerBlocked(r)
        })
      };
    }
    const l = s ? void 0 : t.statusCache()[r.identifier],
      c = l?.type === "connected" || l?.type === "degraded",
      u = nZk(l?.type),
      d = l?.type === "needsAuth" ? l.authorizationUrl : void 0;
    return {
      id: r.identifier,
      name: r.name,
      displayName: e.getServerDisplayName(r),
      description: e.getServerDescription(r),
      source: KEf($pe(r)),
      pluginId: r.pluginId,
      iconSrc: zEf(e, r),
      status: u,
      authorizationUrl: d,
      isConnected: c,
      isEnabled: a,
      attentionAction: VQk({
        status: u,
        isEnabled: a,
        isBlocked: i.isServerBlocked(r)
      })
    };
  });
}
function zEf(t, e) {
  return t.getPreResolvedIconDataUri(e.identifier) ?? t.getPreResolvedIconDataUri(e.name) ?? t.getServerIcon(e.identifier) ?? t.getServerIcon(e.name);
}
function JQk(t, e = new Map(), n, i) {
  return [...t].sort((r, s) => r.name.localeCompare(s.name)).map(r => {
    const s = e.get(r.id),
      o = Lml(r.id),
      a = r.pluginId?.toString();
    return {
      id: o,
      name: r.name,
      displayName: n?.getServerDisplayNameByName(r.name, a, r.url),
      description: n?.getServerDescriptionByName(r.name, a, r.url),
      source: iZk(r),
      pluginId: a,
      iconSrc: (a !== void 0 ? i?.get(a) : void 0) ?? n?.getServerIcon(r.name),
      status: s?.status,
      authorizationUrl: s?.authorizationUrl,
      isConnected: s?.isConnected,
      isEnabled: r.enabled,
      attentionAction: KQk({
        status: s?.status,
        isEnabled: r.enabled,
        authorizationUrl: s?.authorizationUrl
      })
    };
  });
}
function Lml(t) {
  return `${uus}${t}`;
}
function Mze(t) {
  if (!t.startsWith(uus)) return;
  const e = Number(t.slice(uus.length));
  return Number.isInteger(e) && e > 0 ? e : void 0;
}
function eZk(t, e) {
  const n = YCe(e);
  return t.filter(i => i.url !== void 0 && YCe(i.url) === n).map(i => i.identifier);
}
function tZk(t, e, n) {
  const i = e.serverId !== void 0 ? [Lml(e.serverId)] : e.serverUrl !== void 0 ? n?.progressIdsForServerUrl?.(e.serverUrl) ?? [] : Object.keys(t).filter(o => Mze(o) !== void 0 && VEf(t[o]));
  if (i.length === 0) return t;
  const r = {
    ...t
  };
  let s = !1;
  for (const o of i) {
    const a = r[o];
    a !== void 0 && !VEf(a) || (e.stage === "started" ? a !== "exchangingToken" && (r[o] = "exchangingToken", s = !0) : a !== void 0 && (delete r[o], s = !0));
  }
  return s ? r : t;
}
function VEf(t) {
  return t === "openingAuthorization" || t === "exchangingToken";
}
function KEf(t) {
  switch (t) {
    case "dashboard":
      return "team";
    case "account":
      return "user";
    case "project":
      return "workspace";
    case "plugin":
      return "plugin";
    case "extension":
      return "extension";
    case "user":
      return "user";
    default:
      return t;
  }
}
function nZk(t) {
  switch (t) {
    case "connected":
    case "needsAuth":
    case "disconnected":
    case "error":
    case "initializing":
    case "degraded":
      return t;
    case void 0:
      return;
    default:
      {
        const e = t;
        return;
      }
  }
}
function iZk(t) {
  return t.isTeamServer ? "team" : "user";
}
var YEf,
  uus,
  AEt = L({
    "plusMenuMcpServerMapping.js"() {
      "use strict";

      E(), ERn(), yy(), AAi(), I2(), Cml(), MAi(), EJ(), lus(), xEt(), YEf = 25, uus = "cloud:";
    }
  });
function Oml(t) {
  return rZk(t, XEf);
}
function rZk(t, e) {
  let n = t;
  for (const i of e) {
    const r = new RegExp(`<${i}(?:\\s[^>]*)?>[\\s\\S]*?</${i}>`, "gi");
    n = n.replace(r, "");
  }
  return n.replace(/\n{3,}/g, `

`).trim();
}
function sZk(t) {
  const e = Array.from(t.matchAll(/<user_query>([\s\S]*?)<\/user_query>/gi));
  return e.length === 0 ? Oml(t) : e.map(n => Oml(n[1] ?? "")).filter(n => n.length > 0).join(`

`).replace(/\n{3,}/g, `

`).trim();
}