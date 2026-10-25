var QAo,
  Cnr,
  V9n,
  mDh,
  gDh,
  fDh,
  vDh,
  _Dh,
  Tnr,
  JAo,
  bDh,
  yDh,
  SDh,
  kDh,
  wDh,
  CDh,
  NNe,
  TDh,
  spe,
  Enr,
  KG = W({
    "hostedMcpPlacementService.js"() {
      "use strict";

      I(), Sc(), PNe(), ro(), Ov(), ii(), Ct(), we(), wi(), Mn(), nt(), Xn(), eT_(), Vn(), LNe(), wo(), g7e(), Ks(), dEe(), Ul(), j9n(), $zt(), Tp(), QAo = "hosted_mcp_routing_enabled", Cnr = "This server connects from Cursor's servers. Sign in and manage it from Cursor Settings.", V9n = "Checking where this server runs\u2026", mDh = 3e4, gDh = 5 * 6e4, fDh = "mcp.hosted_placement.snapshot", vDh = J1_, _Dh = new Set(["poll", "login", "window_focus", "cloud_oauth_completed", "placement_unknown_retry", "mcp_servers_initialized", "mcp_server_reload", "mcp_auth_request", "mcp_auth_completed", "hosted_login_completed", "hosted_login_no_url", "customize_mcp_opened", "customize_mcp_retry", "customize_mcp_logout", "customize_mcp_set_placement", "customize_mcp_set_run_locally", "plus_menu_retry", "client_probe_kick", "client_probe_written", "cloud_mcp_saved"]), Tnr = "hostedMcpPlacement.lastSnapshot", JAo = 1, bDh = 5 * 6e4, yDh = 15 * 6e4, SDh = 30 * 6e4, kDh = 3e4, wDh = 3 * 6e4, CDh = (() => {
        const e = LAo.fields.findJsonName("viewerCanDecide");
        return e !== void 0 && e.kind === "scalar" && e.opt === !0;
      })(), NNe = {
        source: "none",
        rows: [],
        listedRows: [],
        serverPlacedIdentifiers: new Set(),
        serverPlacedUrls: new Set(),
        fetchedAtMs: void 0
      }, TDh = {
        1: "plugin",
        2: "custom",
        3: "team"
      }, spe = Zu("hostedMcpPlacementService"), Enr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this.mcpToolServiceClient = e, this.experimentService = t, this.hostService = n, this.cursorAuthenticationService = i, this.aiConnectRequestService = r, this.storageService = s, this.logService = o, this.metricsService = a, this._onDidChangeSnapshot = this._register(new be()), this.onDidChangeSnapshot = this._onDidChangeSnapshot.event, this._snapshot = NNe, this._snapshotKey = pDh(NNe), this._serverPlacedSetKey = dDh(NNe), this._listedPlacementKey = hDh(NNe), this._fetchFlight = this._register(new MTe()), this._poller = this._register(new on()), this._unknownPlacementRetry = this._register(new on()), this._unknownPlacementRetryAttempt = 0, this._loginChangedListener = l => this._onDidChangeLogin(l), this._routingEnabled = this._readGate(), this._agentHostRouting = this._routingEnabled && c.isCursorAgentHostEnabled(), this._routingEnabled && !this._agentHostRouting && this.logService.info("[HostedMcpPlacement] routing gate on but this window runs no agent host; server-placed rows dial locally"), this._routingEnabled && this._loadPersistedSnapshot(), this._register(this.experimentService.onDidChangeGates(l => {
            (l.changedGates === void 0 || l.changedGates.has(QAo)) && this._applyGate(this._readGate());
          })), this.cursorAuthenticationService.addLoginChangedListener(this._loginChangedListener), this._register({
            dispose: () => this.cursorAuthenticationService.removeLoginChangedListener(this._loginChangedListener)
          }), this._register(L1t(l => {
            l.stage === "completed" && this.refresh("cloud_oauth_completed", {
              force: !0,
              fresh: !0
            });
          })), this._register(this.hostService.onDidChangeFocus(l => {
            l && this._snapshot.rows.some(u => u.status === "needsAuth") && this._focusRefreshDue() && this.refresh("window_focus");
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
        isServerPlaced(e) {
          return this._routingEnabled && ZAo(this._snapshot, e);
        }
        serverPlacedRowFor(e) {
          return this._routingEnabled ? nE_(this._snapshot, e) : void 0;
        }
        listedRowFor(e) {
          return this._routingEnabled && e.isHttp ? uDh(this._snapshot, e) : void 0;
        }
        get isAgentHostRouting() {
          return this._routingEnabled && this._agentHostRouting;
        }
        reportAgentHostRouting(e) {
          e !== this._agentHostRouting && (this._agentHostRouting = e, this.logService.info(`[HostedMcpPlacement] agent host reports routing ${e ? "live" : "not live"}; server-placed rows are ${e ? "withheld from" : "released to"} the local MCP process`), this._routingEnabled && this._onDidChangeSnapshot.fire());
        }
        withholdReason(e) {
          if (!(!this.isAgentHostRouting || !e.isHttp || e.declaredPlacement === "client")) return this._snapshot.source === "none" ? "placement_unknown" : ZAo(this._snapshot, e) ? "server_placed" : void 0;
        }
        async refresh(e, t) {
          if (this._routingEnabled && (t?.fresh === !0 && this._fetchFlight.invalidate(), !(t?.localHttpRowsKey !== void 0 && t.localHttpRowsKey === this._lastLocalHttpRowsKey && t.force !== !0 && this.isPlacementKnown) && !(t?.force !== !0 && !this._fetchFlight.isInFlight && this._lastFetchStartedAtMs !== void 0 && this._now() - this._lastFetchStartedAtMs < kDh))) try {
            await this._fetchOnce(e), t?.localHttpRowsKey !== void 0 && (this._lastLocalHttpRowsKey = t.localHttpRowsKey);
          } catch (n) {
            Ia(n) || this.logService.warn(`[HostedMcpPlacement] ListMcpTools failed (${e})`, n);
          }
        }
        _focusRefreshDue() {
          return nT_(this._now()) || this._lastFetchStartedAtMs === void 0 || this._now() - this._lastFetchStartedAtMs >= wDh;
        }
        _scheduleUnknownPlacementRetry() {
          if (!this._routingEnabled || this._snapshot.source !== "none" || this._unknownPlacementRetry.value !== void 0) return;
          const e = Math.min(mDh * 2 ** this._unknownPlacementRetryAttempt, gDh);
          this._unknownPlacementRetryAttempt++, this._unknownPlacementRetry.value = this._scheduleTimer(e, () => {
            this._unknownPlacementRetry.clear(), this.refresh("placement_unknown_retry", {
              force: !0
            });
          });
        }
        _clearUnknownPlacementRetry() {
          this._unknownPlacementRetry.clear(), this._unknownPlacementRetryAttempt = 0;
        }
        _scheduleTimer(e, t) {
          const n = rn.setTimeout(t, e);
          return en(() => rn.clearTimeout(n));
        }
        _readGate() {
          return this.experimentService.checkFeatureGate(QAo, {
            disableExposureLog: !0
          });
        }
        _loadPersistedSnapshot() {
          if (this._snapshot.source !== "none") return;
          const e = tE_(this.storageService.get(Tnr, -1));
          e !== void 0 && this._replaceSnapshot(e);
        }
        _applyGate(e) {
          e !== this._routingEnabled && (this._routingEnabled = e, this._clearUnknownPlacementRetry(), e ? this._loadPersistedSnapshot() : (this._fetchFlight.invalidate(), this._replaceSnapshot(NNe)), this._syncPoller(), this._onDidChangeSnapshot.fire());
        }
        _onDidChangeLogin(e) {
          if (this._fetchFlight.invalidate(), this._lastFetchStartedAtMs = void 0, this._clearUnknownPlacementRetry(), !e) {
            this.storageService.remove(Tnr, -1), this._replaceSnapshot(NNe).changed && this._onDidChangeSnapshot.fire();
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
          const e = this._createPoller();
          this._poller.value = e, e.start({
            immediate: !0
          });
        }
        _createPoller() {
          return new qq(() => this._fetchOnce("poll"), {
            focusedIntervalMs: bDh,
            unfocusedIntervalMs: yDh,
            maxIntervalMs: SDh,
            focus: this.hostService,
            isCancellation: Ia,
            onTickError: e => this.logService.warn("[HostedMcpPlacement] ListMcpTools poll failed", e),
            context: rn
          });
        }
        _now() {
          return Date.now();
        }
        _fetchOnce(e) {
          const t = this._fetchFlight.run(n => this._fetch(n, e));
          return t.catch(n => {
            Ia(n) || this._scheduleUnknownPlacementRetry();
          }), t;
        }
        _recordSnapshotResult(e, t) {
          this.metricsService.increment({
            stat: fDh,
            value: 1,
            tags: {
              result: e,
              source: HT_(t)
            }
          });
        }
        async _fetch(e, t) {
          if (this._lastFetchStartedAtMs = this._now(), await this.aiConnectRequestService.waitForAuthReady(), e.throwIfStale(), !this.cursorAuthenticationService.isAuthenticated()) {
            this._lastFetchStartedAtMs = void 0, this._recordSnapshotResult("skipped:signed_out", t);
            return;
          }
          let n,
            i = !1;
          try {
            const o = await this.mcpToolServiceClient.client();
            e.throwIfStale();
            const a = await o.listMcpTools(new PAo({}));
            e.throwIfStale(), n = JT_(a, this._now()), this.logService.trace(`[HostedMcpPlacement] ListMcpTools (${t}): ${n.rows.length} server-placed row(s) of ${n.listedRows.length} listed`);
          } catch (o) {
            if (Ia(o)) throw o;
            if (!vDh(o)) throw this._recordSnapshotResult("failed", t), o;
            e.throwIfStale(), this.logService.info(`[HostedMcpPlacement] ListMcpTools (${t}): hosted MCP is not enabled for this account; every row dials locally`), i = !0, n = {
              ...NNe,
              source: "listing",
              fetchedAtMs: this._now()
            };
          }
          this.storageService.store(Tnr, eE_(n), -1, 1), this._clearUnknownPlacementRetry();
          const {
            changed: r,
            placementMoved: s
          } = this._replaceSnapshot(n);
          this._recordSnapshotResult(i ? "refused" : s ? "applied" : "unchanged", t), r && this._onDidChangeSnapshot.fire();
        }
        _replaceSnapshot(e) {
          const t = this._snapshot.source,
            n = pDh(e),
            i = dDh(e),
            r = hDh(e),
            s = n !== this._snapshotKey,
            o = i !== this._serverPlacedSetKey || t === "listing" && e.source === "listing" && r !== this._listedPlacementKey;
          return this._snapshot = e, this._snapshotKey = n, this._serverPlacedSetKey = i, this._listedPlacementKey = r, {
            changed: s,
            placementMoved: o
          };
        }
      }, Enr = re([C(0, F1t), C(1, zr), C(2, ec), C(3, Xs), C(4, YLe), C(5, _n), C(6, Gn), C(7, yp), C(8, rpe)], Enr), un(spe, Enr, 1, 1), xi.registerCommand(Ill, (e, t) => {
        e.get(spe).reportAgentHostRouting(t?.live === !0);
      });
    }
  });
function rE_(e) {
  return e === Cnr || e === V9n;
}
function q9n(e) {
  const t = n => e.isServerBlocked(n) && !rE_(e.getServerBlockMessage(n));
  return {
    isServerBlocked: t,
    isServerEnabled: n => !t(n) && e.isServerEnabledByUser(n)
  };
}
var eRo = W({
  "hostedMcpServiceProbe.js"() {
    "use strict";

    I(), KG();
  }
});
function tRo(e) {
  const t = e.isConnecting ? e.isExchangingToken ? "exchangingToken" : e.authUrlOpened ? "waitingForCallback" : "connecting" : void 0;
  return B1_({
    status: e.status,
    isEnabled: e.isEnabled,
    isBlocked: e.isBlocked,
    blockedMessage: e.blockedMessage,
    error: e.error,
    healthyLabelMode: e.healthyLabelMode,
    enabledToolCount: e.enabledToolCount,
    promptCount: e.promptCount,
    resourceCount: e.resourceCount,
    connectProgress: t
  });
}
function EDh(e) {
  return tRo(e).detailLabel;
}
var Inr = W({
  "mcpStatusLabel.js"() {
    "use strict";

    I(), C9n();
  }
});
async function sE_(e) {
  const {
      loopbackService: t,
      cursorAuthenticationService: n,
      loopbackState: i,
      stateId: r
    } = e,
    s = await t.waitForCallback(i);
  if (s.kind !== "delivered") {
    L9n({
      stateId: r,
      error: s.error ?? "Timed out waiting for the MCP sign-in to finish."
    });
    return;
  }
  if (BMh(r)) {
    L9n({
      stateId: r,
      error: gnr
    });
    return;
  }
  OMh(r);
  try {
    await (await n.dashboardClient()).completeMcpOAuth(new AVi({
      stateId: r,
      authorizationCode: s.authorizationCode
    })), FMh(r);
  } catch (o) {
    L9n({
      stateId: r,
      error: o instanceof Error ? o.message : "Failed to complete the MCP authentication flow."
    });
  }
}
function oE_(e) {
  try {
    return new URL(e).searchParams.get("redirect_uri") === A6e;
  } catch {
    return !1;
  }
}
function nRo(e) {
  return e?.aborted === !0;
}
async function IDh(e) {
  const {
      loopback: t,
      encodedState: n,
      stateId: i
    } = e,
    r = t !== void 0 && n !== void 0 && i !== void 0 && oE_(e.authUrlToOpen) ? {
      ...t,
      encodedState: n,
      stateId: i
    } : void 0,
    s = e.abortSignal;
  if (nRo(s)) return;
  const o = async () => {
    if (!(await e.open())) throw new Error(ADh);
  };
  if (r === void 0) {
    await o();
    return;
  }
  if ((await r.service.arm(r.encodedState)).kind !== "armed") throw new Error(xDh);
  const c = () => {
    r.service.cancel(r.encodedState);
  };
  if (nRo(s)) {
    c();
    return;
  }
  s?.addEventListener("abort", c, {
    once: !0
  });
  try {
    await o();
  } catch (l) {
    throw s?.removeEventListener("abort", c), await r.service.cancel(r.encodedState), l;
  }
  nRo(s) || sE_({
    loopbackService: r.service,
    cursorAuthenticationService: r.cursorAuthenticationService,
    loopbackState: r.encodedState,
    stateId: r.stateId
  }).finally(() => {
    s?.removeEventListener("abort", c);
  });
}
var xDh,
  ADh,
  RDh = W({
    "cloudMcpLoopbackLogin.js"() {
      "use strict";

      I(), Sc(), $u(), LNe(), xDh = "Could not reserve the local sign-in port. Close any other running copies of Cursor and try again.", ADh = "Failed to open the MCP authentication flow.";
    }
  });
async function MDh(e) {
  const t = new URL(e.authUrl);
  let n = !1;
  try {
    const o = new URL(e.serverUrl);
    n = t.protocol === "http:" && (o.protocol === "http:" || o.protocol === "https:") && iRo.has(o.hostname) && iRo.has(t.hostname);
  } catch {
    n = !1;
  }
  if (t.protocol !== "https:" && !n) throw new Error("Only HTTPS authentication URLs are supported unless the MCP server is running on the loopback host.");
  const i = t.searchParams.get("state")?.trim();
  let r = e.authUrl,
    s;
  return e.rewriteStateForDeepLink && i !== void 0 && i.length > 0 && (s = NMh(i), t.searchParams.set("state", s), r = t.toString(), HAo(i, e.serverId, e.serverUrl)), await IDh({
    authUrlToOpen: r,
    loopback: e.loopback,
    encodedState: s,
    stateId: i,
    abortSignal: e.abortSignal,
    open: async () => {
      let o;
      return n ? (ua().open(r, "_blank", "noopener"), o = !0) : o = await e.openerService.open(r, {
        openExternal: !0,
        skipValidation: !0
      }), o && i !== void 0 && i.length > 0 && tT_(i), o;
    }
  }), {
    stateId: i,
    openedUrl: r
  };
}
var iRo,
  DDh = W({
    "cloudMcpAuthUrl.js"() {
      "use strict";

      I(), Sc(), Jt(), RDh(), LNe(), iRo = new Set([new URL(A6e).hostname, "127.0.0.1"]);
    }
  });
function Tit(e) {
  return e.servedBy !== NG.GROK && e.url.trim().length > 0;
}
function aE_(e) {
  const t = e.status.error?.trim();
  if (t !== void 0 && t.length > 0) return t;
  switch (e.probeReason) {
    case "team_admin_required":
      return ONe.teamAdminRequired;
    case "awaiting_confirmation":
      return ONe.awaitingConfirmation;
    case "grant_not_refreshable":
      return ONe.grantNotRefreshable;
    case "refresh_unavailable_on_mcp_tool":
      return ONe.refreshUnavailable;
    case "registration_unavailable":
      return ONe.registrationUnavailable;
  }
  return e.status.isAvailable === !0 ? e.status.hasValidToken === !0 ? ONe.alreadySignedIn : ONe.noSignInNeeded : e.status.requiresAuth === !0 ? ONe.noUrlMinted : e.probeReason !== void 0 && ["dns", "refused", "tls", "timeout", "http_5xx", "hosted_dial_failures"].includes(e.probeReason) ? ONe.unreachable : FDh;
}
async function cE_(e) {
  await e.placementService.refresh("hosted_login_no_url", {
    force: !0,
    fresh: !0
  });
  const {
      listedRows: t
    } = e.placementService.snapshot,
    n = e.row.normalizedUrl;
  return (t.find(r => r.rowServerIdentifier === e.row.rowServerIdentifier) ?? (n === void 0 ? void 0 : t.find(r => r.servedBy !== NG.GROK && r.normalizedUrl === n)))?.placement ?? "unlisted";
}
function lE_(e, t) {
  return e.status.isAvailable === !0 && e.status.hasValidToken !== !0 && (e.status.error ?? "").length === 0 && t === "client" ? UDh : e.message;
}
async function uE_(e) {
  const {
    dashboardClient: t,
    row: n,
    oauthRedirectUri: i
  } = e;
  if (!Tit(n)) throw new Error(`${Hzt} to keep using this connector.`);
  const s = (await t.checkHttpMcpStatus({
    serverIds: [],
    serverIdentifiers: [n.serverIdentifier],
    oauthRedirectUri: i,
    ...(e.userRequested === !0 ? {
      forceReauth: !0
    } : {})
  })).statuses.find(a => a.serverIdentifier === n.serverIdentifier);
  if (s === void 0) throw new Error($Dh);
  if (s.servedBy === NG.GROK) throw new Error(`${Hzt} to keep using this connector.`);
  const o = s.authUrl?.trim();
  if (o === void 0 || o.length === 0) throw new rRo(s, n.probeReason);
  return {
    authUrl: o,
    serverId: s.id > 0 ? s.id : void 0
  };
}
async function PDh(e) {
  const {
    row: t,
    services: n
  } = e;
  if (!Tit(t)) throw new Error(`${Hzt} to keep using this connector.`);
  const i = await n.cursorAuthenticationService.dashboardClient(),
    r = await uE_({
      dashboardClient: i,
      row: t,
      oauthRedirectUri: n.cloudMcpOAuthLoopbackService.isEnabled() ? A6e : egs(n.productService.urlProtocol),
      userRequested: e.userRequested
    }),
    {
      stateId: s,
      openedUrl: o
    } = await MDh({
      authUrl: r.authUrl,
      serverUrl: t.url,
      serverId: r.serverId,
      openerService: n.openerService,
      rewriteStateForDeepLink: !0,
      loopback: {
        service: n.cloudMcpOAuthLoopbackService,
        cursorAuthenticationService: n.cursorAuthenticationService
      },
      abortSignal: e.abortSignal
    });
  return {
    authUrl: o,
    stateId: s,
    serverId: r.serverId
  };
}
async function LDh(e, t, n = jDh) {
  const i = $l(n);
  try {
    return await Promise.race([e.refresh(t, sRo).then(() => "listed"), i.then(() => "timed_out")]);
  } finally {
    i.cancel();
  }
}
async function dE_(e) {
  await e.deleteGrant({
    serverUrl: e.row.url,
    accountKey: e.row.accountLabel
  }), await e.placementService.refresh("customize_mcp_logout", sRo);
}
async function NDh(e) {
  const t = new GDh(e.subscribe),
    n = new AbortController(),
    i = () => n.abort();
  e.abortSignal?.addEventListener("abort", i, {
    once: !0
  }), e.abortSignal?.aborted && n.abort();
  let r;
  try {
    try {
      const o = await PDh({
        row: e.row,
        services: e.services,
        abortSignal: n.signal
      });
      r = o.stateId, e.onOpened?.({
        authUrl: o.authUrl,
        stateId: r
      });
    } catch (o) {
      return {
        kind: "openFailed",
        error: o instanceof Error ? o.message : String(o)
      };
    }
    const s = await t.waitFor({
      stateId: r,
      abortSignal: e.abortSignal,
      isRejected: e.isRejected,
      timeoutMs: e.timeoutMs,
      rejectionPollMs: e.rejectionPollMs
    });
    return (s.kind === "rejected" || s.kind === "aborted" || s.kind === "timeout") && (n.abort(), r !== void 0 && iT_(r)), s;
  } finally {
    e.abortSignal?.removeEventListener("abort", i), t.dispose();
  }
}
async function hE_(e) {
  const t = e.onStateUpdate ?? (() => {});
  t({
    phase: "connecting"
  });
  const n = await NDh({
    row: e.row,
    services: e.services,
    abortSignal: e.abortSignal,
    onOpened: () => t({
      phase: "waitingForAuth"
    }),
    timeoutMs: e.timeoutMs,
    subscribe: e.subscribe
  });
  switch (n.kind) {
    case "completed":
      return await LDh(e.placementService, "hosted_login_completed", e.relistTimeoutMs), t({
        phase: "connected"
      }), {
        success: !0
      };
    case "openFailed":
      {
        const i = `Failed to open authorization URL: ${n.error}`;
        return t({
          phase: "error",
          error: i
        }), {
          success: !1,
          error: i,
          failureKind: "error"
        };
      }
    case "failed":
      return t({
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
        return t({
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
        return t({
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
var ODh,
  Hzt,
  FDh,
  ONe,
  rRo,
  BDh,
  UDh,
  $Dh,
  HDh,
  WDh,
  GDh,
  jDh,
  sRo,
  z9n = W({
    "hostedMcpLogin.js"() {
      "use strict";

      I(), Sc(), $u(), gn(), we(), DDh(), LNe(), ODh = "default", Hzt = "Reconnect in grok.com", FDh = "Authentication URL unavailable for this MCP server.", ONe = {
        teamAdminRequired: "Cursor's servers can already reach this server. A team MCP admin decides where this team's servers run.",
        awaitingConfirmation: "Cursor's servers reached this server once and will check again before running it there. Nothing to sign in to yet.",
        grantNotRefreshable: "Cursor's servers can reach this server, but the sign-in stored there can't be renewed without you, so it keeps running from this machine.",
        refreshUnavailable: "Cursor's servers can reach this server, but can't renew its sign-in, so it keeps running from this machine.",
        registrationUnavailable: "Cursor's servers can reach this server, but can't sign in to it yet, so it keeps running from this machine.",
        alreadySignedIn: "Cursor's servers already hold a sign-in for this server; nothing to sign in to.",
        noSignInNeeded: "This server needs no sign-in on Cursor's servers.",
        unreachable: "Cursor's servers could not reach this server, so there is nothing to sign in to there.",
        noUrlMinted: "Cursor's servers asked for a sign-in but did not provide a sign-in link. Try again in a moment."
      }, rRo = class extends Error {
        constructor(e, t) {
          super(aE_({
            status: e,
            probeReason: t
          })), this.status = e, this.probeReason = t, this.name = "HostedMcpNoAuthUrlError";
        }
      }, BDh = "Now runs on Cursor's servers.", UDh = `This server needs no sign-in, but Cursor's servers did not take it over. Try "Run on Cursor's servers" again; until then it runs from this machine.`, $Dh = "Cursor could not find the account this connector signs in as. Refresh and try again.", HDh = 15 * 6e4, WDh = 500, GDh = class {
        constructor(e = L1t) {
          this.store = new We(), this.events = [], this.listeners = new Set(), this.store.add(e(t => {
            this.events.push(t);
            for (const n of this.listeners) n(t);
          }));
        }
        waitFor(e) {
          const t = r => (e.stateId === void 0 || r.stateId === e.stateId) && r.stage !== "started",
            n = r => r.stage === "completed" ? {
              kind: "completed"
            } : {
              kind: "failed",
              error: r.error ?? "Failed to complete the MCP authentication flow."
            },
            i = this.events.find(t);
          return i !== void 0 ? Promise.resolve(n(i)) : e.abortSignal?.aborted ? Promise.resolve({
            kind: "aborted"
          }) : e.isRejected?.() === !0 ? Promise.resolve({
            kind: "rejected"
          }) : new Promise(r => {
            const s = this.store.add(new We()),
              o = u => {
                this.store.delete(s), r(u);
              },
              a = u => {
                t(u) && o(n(u));
              };
            this.listeners.add(a), s.add({
              dispose: () => this.listeners.delete(a)
            });
            const c = e.abortSignal;
            if (c !== void 0) {
              const u = () => o({
                kind: "aborted"
              });
              c.addEventListener("abort", u, {
                once: !0
              }), s.add({
                dispose: () => c.removeEventListener("abort", u)
              });
            }
            const l = e.isRejected;
            l !== void 0 && s.add(new CI()).cancelAndSet(() => {
              l() && o({
                kind: "rejected"
              });
            }, e.rejectionPollMs ?? WDh), nl(() => o({
              kind: "timeout"
            }), e.timeoutMs ?? HDh, s);
          });
        }
        dispose() {
          this.listeners.clear(), this.store.dispose();
        }
      }, jDh = 5e3, sRo = {
        force: !0,
        fresh: !0
      };
    }
  });
function K9n(e) {
  return Wzt(e).split(/\s+/).filter(t => t.length > 0);
}
function Wzt(e) {
  return e.trim().replace(/^@/, "").toLowerCase();
}
function ope(e, ...t) {
  const n = K9n(e);
  if (n.length === 0) return !0;
  const i = t.map(o => o?.trim().toLowerCase()).filter(o => !!o);
  if (i.length === 0) return !1;
  const r = i[0],
    s = i.slice(1);
  return n.every(o => r !== void 0 && Xvn(r, o) || s.some(a => a.includes(o)));
}
function pE_({
  query: e,
  displayName: t
}) {
  const n = K9n(e),
    [i, r] = n;
  if (i !== "side") return ope(e, t);
  const s = r === "chats" || r !== void 0 && "chat".startsWith(r),
    o = n.slice(s ? 2 : 1);
  return ope(o.join(" "), t);
}
function VDh(e, t) {
  if (e.length === 0) return !0;
  const n = t.toLowerCase();
  return e.every(i => Xvn(n, i) || "canvas".startsWith(i));
}
function mE_({
  query: e,
  displayName: t
}) {
  return VDh(K9n(e), t);
}
function xnr(e, t) {
  if (t.payload?.case === "pastChatSelection") return t.payload.isSideChat === !0 ? pE_({
    query: e,
    displayName: t.label
  }) : ope(e, t.label);
  switch (t.type) {
    case "canvas":
      return mE_({
        query: e,
        displayName: t.label
      });
    case "mcp":
      return ope(e, t.label, t.rawText, t.description, ...(t.searchAliases ?? []));
    case "doc":
      return ope(e, t.label, t.secondaryText);
    case "browser":
      return ope(e, t.label, t.description);
    default:
      return ope(e, t.label, t.description, t.rawText, t.secondaryText);
  }
}
function oRo(e, t) {
  return ope(e, t);
}
function gE_(e) {
  return e.toLowerCase().split(/[^a-z0-9]+/).filter(t => t.length > 0);
}
function fE_(e, t, n, i) {
  return t.startsWith(e) ? 1 : n.some(r => r.startsWith(e)) ? 2 : t.includes(e) || i.some(r => r.includes(e)) ? 3 : 4;
}
function vE_(e, t) {
  const n = K9n(e);
  if (n.length === 0) return 4;
  const i = t.label.trim().toLowerCase(),
    r = gE_(i),
    s = [t.rawText, t.description, t.secondaryText, ...(t.searchAliases ?? [])].map(a => (a ?? "").trim().toLowerCase()).filter(a => a.length > 0);
  let o = 1;
  for (const a of n) {
    const c = fE_(a, i, r, s);
    c > o && (o = c);
  }
  return o;
}
function _E_(e, t) {
  const {
      label: n,
      description: i,
      rawText: r,
      secondaryText: s,
      searchAliases: o
    } = t,
    a = e.trim();
  if (!a) return 0;
  const c = a.split(/\s+/).filter(p => p.length > 0),
    l = [n, i, r, s, ...(o ?? [])].map(p => (p ?? "").trim()).filter(p => p.length > 0);
  if (l.length === 0) return 0;
  const u = l.join(" ");
  let h = 0;
  for (const p of c) {
    const g = p.toLowerCase();
    let f = 0;
    for (const b of l) {
      const y = KZi(b, p, g, !0)[0];
      y > f && (f = y);
    }
    const v = KZi(u, p, g, !0)[0];
    v > f && (f = v), h += f;
  }
  if (h === 0 && c.length > 0) {
    const p = u.toLowerCase();
    for (const g of c) n.toLowerCase().includes(g) ? h += 1e6 : p.includes(g) && (h += 1e5);
  }
  return h;
}
var Eit = W({
  "mentionsQuery.js"() {
    "use strict";

    I(), Ube(), Ls();
  }
});
function qDh(e) {
  return `mcp:${cee(e, 0)}`;
}
function bE_(e) {
  if (!(!e.isEnabled || e.isBlocked)) return e.status === "needsAuth" ? "connect" : e.status === "error" ? "showOutput" : void 0;
}
function yE_(e) {
  if (e.isEnabled) {
    if (e.status === "error") return "retry";
    if (e.status === "needsAuth") return e.authorizationUrl?.trim() ? "connect" : "connectUnavailable";
  }
}
function SE_(e) {
  return e.isEnabled === !1 ? "disabled" : e.status ?? "initializing";
}
function zDh(e, t) {
  const n = wRh(e, t),
    i = w9n(e);
  return {
    label: n,
    rawText: n,
    mcpVisibleName: i,
    searchAliases: i !== e.name ? [e.name] : void 0
  };
}
function kE_(e, t) {
  const n = [],
    i = uAo(e),
    r = dAo(e);
  for (const s of e) {
    const o = SE_(s),
      a = tRo({
        status: o,
        isEnabled: s.isEnabled,
        healthyLabelMode: "ready"
      }),
      c = qDh(s.id),
      l = {
        id: c,
        ...zDh(s, {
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
          serverId: c
        }
      };
    if (xnr(t, l) && (n.push(l), n.length >= QDh)) break;
  }
  return n;
}
function wE_(e) {
  if (!(!e.isEnabled || e.isBlocked)) switch (e.row.status) {
    case "needsAuth":
      return Tit(e.row) ? "connect" : "connectUnavailable";
    case "error":
      return "retry";
    default:
      return;
  }
}
function CE_(e) {
  switch (e) {
    case "connected":
    case "needsAuth":
    case "error":
      return e;
    case "loading":
      return "initializing";
    default:
      {
        const t = e;
        return;
      }
  }
}
function KDh(e, t, n) {
  const i = q9n(e);
  return e.allServers().filter(r => !v1h(r) && !_1h(r) && !b1h(r)).map(r => {
    const s = e.isServerBlocked(r) && !i.isServerBlocked(r),
      o = s ? n?.serverPlacedRowFor(wnr(r)) : void 0,
      a = i.isServerEnabled(r);
    if (o !== void 0) {
      const p = CE_(o.status);
      return {
        id: r.identifier,
        name: r.name,
        displayName: t.getServerDisplayName(r),
        description: t.getServerDescription(r),
        source: ZDh(zte(r)),
        pluginId: r.pluginId,
        iconSrc: YDh(t, r),
        status: p,
        authorizationUrl: void 0,
        isConnected: o.status === "connected",
        isEnabled: a,
        attentionAction: wE_({
          row: o,
          isEnabled: a,
          isBlocked: i.isServerBlocked(r)
        })
      };
    }
    const c = s ? void 0 : e.statusCache()[r.identifier],
      l = c?.type === "connected" || c?.type === "degraded",
      u = EE_(c?.type),
      h = c?.type === "needsAuth" ? c.authorizationUrl : void 0;
    return {
      id: r.identifier,
      name: r.name,
      displayName: t.getServerDisplayName(r),
      description: t.getServerDescription(r),
      source: ZDh(zte(r)),
      pluginId: r.pluginId,
      iconSrc: YDh(t, r),
      status: u,
      authorizationUrl: h,
      isConnected: l,
      isEnabled: a,
      attentionAction: bE_({
        status: u,
        isEnabled: a,
        isBlocked: i.isServerBlocked(r)
      })
    };
  });
}
function YDh(e, t) {
  return e.getPreResolvedIconDataUri(t.identifier) ?? e.getPreResolvedIconDataUri(t.name) ?? e.getServerIcon(t.identifier) ?? e.getServerIcon(t.name);
}
function TE_(e, t = new Map(), n, i) {
  return [...e].sort((r, s) => r.name.localeCompare(s.name)).map(r => {
    const s = t.get(r.id),
      o = XDh(r.id),
      a = r.pluginId?.toString();
    return {
      id: o,
      name: r.name,
      displayName: n?.getServerDisplayNameByName(r.name, a, r.url),
      description: n?.getServerDescriptionByName(r.name, a, r.url),
      source: IE_(r),
      pluginId: a,
      iconSrc: (a !== void 0 ? i?.get(a) : void 0) ?? n?.getServerIcon(r.name),
      status: s?.status,
      authorizationUrl: s?.authorizationUrl,
      isConnected: s?.isConnected,
      isEnabled: r.enabled,
      attentionAction: yE_({
        status: s?.status,
        isEnabled: r.enabled,
        authorizationUrl: s?.authorizationUrl
      })
    };
  });
}
function XDh(e) {
  return `${Anr}${e}`;
}
function Gzt(e) {
  if (!e.startsWith(Anr)) return;
  const t = Number(e.slice(Anr.length));
  return Number.isInteger(t) && t > 0 ? t : void 0;
}
function ZDh(e) {
  switch (e) {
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
      return e;
  }
}
function EE_(e) {
  switch (e) {
    case "connected":
    case "needsAuth":
    case "disconnected":
    case "error":
    case "initializing":
    case "degraded":
      return e;
    case void 0:
      return;
    default:
      {
        const t = e;
        return;
      }
  }
}
function IE_(e) {
  return e.isTeamServer ? "team" : "user";
}
var QDh,
  Anr,
  Y9n = W({
    "plusMenuMcpServerMapping.js"() {
      "use strict";

      I(), C9n(), t_(), j9n(), NA(), eRo(), z9n(), KG(), Inr(), Eit(), QDh = 25, Anr = "cloud:";
    }
  });
function aRo(e) {
  return xE_(e, JDh);
}
function xE_(e, t) {
  let n = e;
  for (const i of t) {
    const r = new RegExp(`<${i}(?:\\s[^>]*)?>[\\s\\S]*?</${i}>`, "gi");
    n = n.replace(r, "");
  }
  return n.replace(/\n{3,}/g, `

`).trim();
}
function AE_(e) {
  const t = Array.from(e.matchAll(/<user_query>([\s\S]*?)<\/user_query>/gi));
  return t.length === 0 ? aRo(e) : t.map(n => aRo(n[1] ?? "")).filter(n => n.length > 0).join(`

`).replace(/\n{3,}/g, `

`).trim();
}
var JDh,
  RE_,
  ePh = W({
    "context-stripping.ts"() {
      "use strict";

      I(), JDh = ["user_info", "project_layout", "rules", "always_applied_workspace_rules", "agent_requestable_workspace_rules", "user_rules", "agent_skills", "available_skills", "cloud_instructions", "cloud_task_instructions", "open_and_recently_viewed_files", "system_reminder", "system-reminder", "instructions_update", "mcp_instructions", "mcp_file_system", "mcp_file_system_servers", "git_status", "agent_transcripts", "cursor_rules_context", "attached_files", "system_notification", "task_notification", "agent_notification"], RE_ = (() => {
        const e = globalThis.Intl?.Segmenter;
        return e ? new e(void 0, {
          granularity: "grapheme"
        }) : void 0;
      })();
    }
  });
function Rnr(e) {
  const t = Nzi(e.conversationId);
  if (e.kind === "subagent" && e.parentConversationId) {
    const n = Nzi(e.parentConversationId);
    return `${vFn}/${n}/subagents/${t}.${e.ext}`;
  }
  return `${vFn}/${t}/${t}.${e.ext}`;
}
function ME_(e) {
  const t = Nzi(e.conversationId);
  return `${vFn}/${t}.${e.ext}`;
}
function tPh(e) {
  const t = e.exts ?? ["jsonl", "txt"],
    n = e.includeLegacy ?? !0,
    i = [],
    r = s => {
      i.includes(s) || i.push(s);
    };
  for (const s of t) r(Rnr({
    conversationId: e.conversationId,
    ext: s,
    kind: e.kind,
    parentConversationId: e.parentConversationId
  })), e.kind === "subagent" && e.parentConversationId && r(Rnr({
    conversationId: e.conversationId,
    ext: s,
    kind: "primary"
  })), n && r(ME_({
    conversationId: e.conversationId,
    ext: s
  }));
  return i;
}