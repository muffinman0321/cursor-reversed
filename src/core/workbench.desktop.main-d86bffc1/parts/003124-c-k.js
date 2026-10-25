function c$k(e, t) {
  const n = t?.status,
    i = (() => {
      switch (n?.type) {
        case void 0:
          return "Starting on this computer\u2026";
        case "needsAuth":
          return KJn;
        case "connected":
          return "Connected on this computer";
        case "initializing":
          return "Connecting on this computer\u2026";
        case "degraded":
          return "Degraded on this computer";
        case "error":
          return "Error on this computer";
        case "disconnected":
          return "Not connected on this computer";
      }
    })();
  return {
    id: a2a(e),
    kind: "local",
    label: KJn,
    statusType: n?.type ?? "initializing",
    statusLabel: i,
    canAuthenticate: n?.type === "needsAuth",
    canLogout: n?.type === "connected" || n?.type === "error",
    ...(t?.connectProgressLabel !== void 0 ? {
      connectProgressLabel: t.connectProgressLabel
    } : {}),
    ...(t?.authUrlOpened === !0 && t.isExchangingToken !== !0 ? {
      canReopenAuth: !0
    } : {}),
    ...(n?.type === "error" ? {
      errorDetail: n.error
    } : {})
  };
}
var l$k = "Manage on cursor.com",
  u$k = "Off \xB7 Grok Bot, cloud agents and Cursor's servers don't use it until you turn it back on";
function d$k(e) {
  return {
    ...vUm({
      ...e,
      member: {}
    }),
    canMoveToClient: !1,
    noLocalCopy: !0
  };
}
function h$k(e, t, n) {
  const i = {},
    r = [];
  for (const [l, u] of Object.entries(t?.headers ?? {})) u === n ? r.push(l) : i[l] = u;
  const s = t?.auth?.CLIENT_ID?.trim(),
    o = s !== void 0 && s.length > 0,
    a = t?.auth?.CLIENT_SECRET,
    c = o && a !== void 0 && a !== n;
  return a !== void 0 && !c && r.push("Client Secret"), {
    config: {
      url: t?.url ?? e.url,
      ...(Object.keys(i).length > 0 ? {
        headers: i
      } : {}),
      ...(o ? {
        auth: {
          CLIENT_ID: s,
          ...(c ? {
            CLIENT_SECRET: a
          } : {})
        }
      } : {})
    },
    droppedSecrets: r
  };
}
function p$k(e) {
  return e.length === 0 ? void 0 : `Re-enter ${e.length === 1 ? e[0] : `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}`} here. Your Cursor account doesn't send secret values back to this computer.`;
}
function m$k(e) {
  const t = ["needsAuth", "error", "degraded", "initializing", "connected", "disconnected"];
  for (const n of t) if (e.some(i => i.statusType === n)) return n;
  return "disconnected";
}
function g$k(e) {
  const {
      server: t,
      cloud: n,
      hosted: i,
      clientPlacement: r,
      local: s
    } = e,
    o = xUm(t.id);
  let a,
    c,
    l,
    u,
    h = 0;
  const p = t.enabled && r?.source === "local_override",
    g = p && e.runsAccountServers !== !1;
  if (!t.enabled) a = [{
    id: `${o}:off`,
    kind: "cloud",
    label: PRr(void 0, {
      hostedListing: !1
    }),
    statusType: "disconnected",
    statusLabel: u$k,
    canAuthenticate: !1,
    canLogout: !1
  }], c = [], l = void 0, u = !1;else if (g) {
    const v = c$k(o, s);
    a = [v];
    const b = v.statusType === "needsAuth",
      y = v.statusType === "error";
    c = [{
      label: KJn,
      needsAttention: b || y,
      needsAuth: b
    }], l = b ? a$k : y ? v.statusLabel : void 0, u = b, h = s?.tools.filter(w => w.enabled).length ?? 0;
  } else if (p) a = [{
    id: a2a(o),
    kind: "local",
    label: KJn,
    statusType: "disconnected",
    statusLabel: o$k,
    canAuthenticate: !1,
    canLogout: !1
  }], c = [], l = void 0, u = !1;else if (r !== void 0) a = [{
    id: a2a(o),
    kind: "local",
    label: KJn,
    statusType: "degraded",
    statusLabel: AUm,
    canAuthenticate: !1,
    canLogout: !1
  }], c = [{
    label: "This computer",
    needsAttention: !0,
    needsAuth: !1
  }], l = AUm, u = !1;else if (i.length > 0) {
    const v = i.map(w => w.row);
    a = i.map(w => gUm({
      row: w.row,
      isRefreshing: w.isRefreshing,
      grant: w.grant,
      rowKind: w.rowKind,
      account: w.account
    })), c = v.map(w => ({
      label: t2a(w),
      needsAttention: FRr(w),
      needsAuth: w.status === "needsAuth"
    }));
    const b = v.find(FRr);
    l = b === void 0 ? void 0 : BRr(b), u = b?.status === "needsAuth" && Tit(b), h = (v.find(w => w.accountLabel === "default") ?? v[0])?.tools.length ?? 0;
  } else if (n.length > 0) {
    a = n.map(b => ORr({
      phase: b.state.phase,
      hasValidToken: b.state.hasValidToken,
      hasAuthUrl: b.state.authUrl !== void 0,
      error: b.state.error,
      isRechecking: b.isRechecking,
      accountKey: b.state.accountKey,
      canAddAccount: b.state.canAddAccount,
      hostedListing: e.hostedListing
    })), c = n.map(b => ({
      label: PRr(b.state.accountKey, {
        hostedListing: e.hostedListing
      }),
      needsAttention: XNa(b.state.phase),
      needsAuth: b.state.phase === "needsAuth"
    }));
    const v = n.find(b => XNa(b.state.phase));
    l = v === void 0 ? void 0 : v.state.phase === "needsAuth" ? "Needs authentication" : v.state.error ?? "Error", u = v?.state.phase === "needsAuth";
  } else a = [ORr({
    phase: "idle",
    hasValidToken: !1,
    hasAuthUrl: !1,
    isRechecking: e.cloudCatalogPending,
    hostedListing: e.hostedListing
  })], c = [], l = void 0, u = !1;
  const f = c.some(v => v.needsAttention);
  return {
    id: o,
    name: t.name,
    iconUrl: e.iconUrl,
    needsAttention: f,
    statusSummary: s2a(c),
    statusLabel: f ? l : void 0,
    attentionAction: f && u ? "authenticate" : void 0,
    toolCount: h,
    resourceCount: 0,
    ...(g && s !== void 0 ? {
      tools: s.tools,
      toolGroups: s.toolGroups,
      toolGroupPolicy: s.toolGroupPolicy
    } : {}),
    enabled: t.enabled,
    scope: "user",
    canLogout: a.some(v => v.canLogout),
    canReload: g && s !== void 0,
    canAddCloudAccount: t.enabled && r === void 0 && i.length === 0 && n.some(v => v.state.canAddAccount),
    canAddToComputer: t.enabled && r !== void 0,
    canRemoveFromAccount: !0,
    canEditInAccount: !0,
    configureModel: {
      identifier: o,
      name: t.name,
      type: "streamableHttp",
      url: t.url,
      isEnabled: t.enabled,
      statusType: m$k(a),
      iconDataUri: e.iconUrl,
      sources: [{
        id: o,
        kind: "user",
        label: "Your Cursor account",
        description: l$k,
        descriptionFilePath: e.manageUrl,
        isSelected: !0,
        isEnabled: t.enabled,
        canToggleEnabled: !0
      }],
      environments: TUm(a)
    }
  };
}
Sc(), TNo(), I();
function f$k(e, t) {
  if (t.isConnectFlowActive?.(e.identifier) === !0) return "needsAttention";
  const n = t.statusCache()[e.identifier];
  return t.isServerBlocked(e) || n?.type === "needsAuth" || n?.type === "error" || n?.type === "degraded" ? "needsAttention" : "installed";
}
Inr(), I();
import { useEffect as v$k, useRef as dDt, useState as YJn } from "./react-runtime/react/esm-index-production.js";
I(), DDh(), c6n(), LNe(), Ait(), c6n(), Kzt();
function _$k(e) {
  const {
      services: t,
      isGlass: n,
      enabled: i
    } = e,
    {
      cloudCatalogService: r,
      cloudMcpOAuthLoopbackService: s,
      cursorAuthenticationService: o,
      hostService: a,
      logService: c,
      notificationService: l,
      openerService: u,
      productService: h
    } = t,
    [p, g] = YJn(() => new Map()),
    [f, v] = YJn(() => new Set()),
    [b, y] = YJn(() => new Set()),
    [w, E] = YJn(() => i && o.isAuthenticated()),
    [x, A] = YJn([]),
    M = dDt(!1),
    D = dDt(i);
  D.current = i;
  const L = dDt(0),
    O = dDt(p);
  O.current = p;
  const F = dDt(!1),
    H = dDt(new Set()),
    B = dDt([]),
    G = Rl(async Q => {
      const te = ++L.current,
        ee = Q?.invalidate === !0 ? !1 : Q?.forceRefresh === !0;
      if (!i || !o.isAuthenticated()) {
        F.current = !1, H.current = new Set(), B.current = [], g(new Map()), A([]), y(new Set()), E(!1);
        return;
      }
      F.current || E(!0), Q?.showChecking === !0 && y(ce => pUm(ce, O.current)), Q?.invalidate === !0 && r.invalidate("mcp");
      const ne = Date.now(),
        oe = ee ? {
          forceRefresh: !0
        } : void 0;
      try {
        const le = {
          servers: (await r.getMcpCatalog(oe)).servers
        };
        if (M.current || te !== L.current) return;
        const ue = Date.now() - ne,
          de = (le.servers ?? []).map(uNh),
          pe = de.flatMap(it => it.type === "streamableHttp" && typeof it.url == "string" && it.url.trim().length > 0 ? [{
            ...it,
            url: it.url
          }] : []),
          fe = pe.filter(it => it.enabled);
        c.info(`[CustomizeEditor] Cloud MCP catalog fetched in ${ue}ms (${fe.length} HTTP server(s) of ${de.length})`), F.current = !0, B.current = fe, A(_7k(pe));
        const me = S7k(fe),
          Ce = new Set([...O.current.keys(), ...H.current]),
          ye = new Map();
        for (const [it, Ge] of me) Ce.has(it) || ye.set(it, Ge);
        if (ye.size > 0) {
          for (const it of ye.keys()) H.current.add(it);
          g(it => {
            if (te !== L.current) return it;
            let Ge = !1;
            const Xe = new Map(it);
            for (const [Be, dt] of ye) Xe.has(Be) || (Xe.set(Be, dt), Ge = !0);
            return Ge ? Xe : it;
          }), y(it => te === L.current ? pUm(it, ye) : it);
        }
        E(!1);
        const ke = H1t(h.urlProtocol, s.isEnabled()),
          Re = INh(de),
          Ne = [...(Re.length > 0 ? [{
            accountKey: void 0,
            serverIds: Re
          }] : []), ...aUm(fe).filter(it => it.accountKey !== void 0)],
          Ke = Date.now();
        fe.length > 0 && c.info(`[CustomizeEditor] Cloud MCP status probe started (${fe.length} HTTP server(s), ${Ne.length} group(s))`);
        const {
          ok: qe,
          failed: je
        } = Ne.length === 0 ? {
          ok: [],
          failed: []
        } : await lUm({
          groups: Ne,
          probe: it => {
            const Ge = cUm(it);
            return r.getMcpStatuses({
              serverIds: Ge.serverIds,
              oauthRedirectUri: ke,
              ...(Ge.accountKey !== void 0 ? {
                accountKey: Ge.accountKey
              } : {})
            }, oe);
          }
        });
        for (const {
          group: it,
          error: Ge
        } of je) c.warn("[CustomizeEditor] Cloud MCP status probe failed", it.accountKey ?? "unscoped", Ge instanceof Error ? Ge.message : String(Ge));
        if (M.current || te !== L.current) return;
        fe.length > 0 && c.info(`[CustomizeEditor] Cloud MCP status probe finished in ${Date.now() - Ke}ms (${qe.length} group(s) ok, ${je.length} failed)`), H.current = new Set(), g(dUm({
          servers: fe,
          ok: qe.map(({
            group: it,
            statusResponse: Ge
          }) => ({
            group: it,
            statuses: Ge.statuses
          })),
          failed: je
        })), y(new Set());
      } catch (ce) {
        if (c.warn(`[CustomizeEditor] Failed to load cloud MCP environment state after ${Date.now() - ne}ms`, ce instanceof Error ? ce.message : String(ce)), !M.current && te === L.current) {
          E(!1);
          const le = H.current;
          H.current = new Set(), y(new Set()), le.size > 0 && g(ue => {
            let de = !1;
            const pe = new Map(ue);
            for (const fe of le) pe.delete(fe) && (de = !0);
            return de ? pe : ue;
          });
        }
      }
    });
  v$k(() => {
    M.current = !1;
    const Q = () => {
      G();
    };
    o.addLoginChangedListener(Q);
    const te = L1t(oe => {
        oe.stage === "completed" && G();
      }),
      ee = l6n(() => {
        G();
      }),
      ne = a.onDidChangeFocus(oe => {
        oe && G({
          forceRefresh: !0
        });
      });
    return G(), () => {
      M.current = !0, o.removeLoginChangedListener(Q), te.dispose(), ee.dispose(), ne.dispose();
    };
  }, [o, i, a, G]);
  const j = Rl(async Q => {
      try {
        let te = Q.authUrl?.trim();
        if (te === void 0 || te.length === 0) {
          const ee = v7k({
            canAddAccount: Q.canAddAccount,
            accountKey: Q.accountKey
          });
          te = (await r.getMcpStatuses({
            serverIds: [Q.serverId],
            oauthRedirectUri: H1t(h.urlProtocol, s.isEnabled()),
            ...(ee !== void 0 ? {
              accountKey: ee
            } : {})
          }, {
            forceRefresh: !0
          })).statuses[0]?.authUrl?.trim();
        }
        if (te === void 0 || te.length === 0) throw new Error("Authentication URL unavailable for this MCP server.");
        await MDh({
          authUrl: te,
          serverUrl: Q.url,
          serverId: Q.serverId,
          openerService: u,
          rewriteStateForDeepLink: !0,
          loopback: {
            service: s,
            cursorAuthenticationService: o
          }
        });
      } catch (te) {
        l.error(te instanceof Error ? te.message : "Failed to open the MCP authentication flow.");
      }
    }),
    q = Rl(async Q => {
      if (!D.current) return;
      const te = B.current.find(le => le.id === Q);
      if (te === void 0) {
        await G({
          forceRefresh: !0
        });
        return;
      }
      const ee = aUm([te]),
        ne = NRr(te).map(le => LRr(te.id, le.accountKey));
      v(le => {
        const ue = new Set(le);
        for (const de of ne) ue.add(de);
        return ue;
      });
      const oe = H1t(h.urlProtocol, s.isEnabled()),
        ce = Date.now();
      c.info(`[CustomizeEditor] Cloud MCP status probe started for server ${te.id} (${ee.length} group(s))`);
      try {
        const {
          ok: le,
          failed: ue
        } = await lUm({
          groups: ee,
          probe: de => {
            const pe = cUm(de);
            return r.getMcpStatuses({
              serverIds: pe.serverIds,
              oauthRedirectUri: oe,
              ...(pe.accountKey !== void 0 ? {
                accountKey: pe.accountKey
              } : {})
            }, {
              forceRefresh: !0
            });
          }
        });
        for (const {
          group: de,
          error: pe
        } of ue) c.warn("[CustomizeEditor] Cloud MCP status probe failed", de.accountKey ?? "unscoped", pe instanceof Error ? pe.message : String(pe));
        if (M.current || !D.current) return;
        c.info(`[CustomizeEditor] Cloud MCP status probe finished for server ${te.id} in ${Date.now() - ce}ms (${le.length} group(s) ok, ${ue.length} failed)`), g(de => y7k(de, {
          server: te,
          ok: le.map(({
            group: pe,
            statusResponse: fe
          }) => ({
            group: pe,
            statuses: fe.statuses
          })),
          failed: ue
        }));
      } finally {
        v(le => {
          const ue = new Set(le);
          for (const de of ne) ue.delete(de);
          return ue;
        });
      }
    }),
    z = Rl(async Q => {
      await q(Q.serverId);
    }),
    Y = Rl(async Q => {
      try {
        await mUm({
          cursorAuthenticationService: o,
          serverUrl: Q.url,
          isGlass: n,
          accountKey: Q.accountKey
        }), oye(), await G();
      } catch (te) {
        l.error(te instanceof Error ? te.message : "Failed to log out of MCP server.");
      }
    }),
    Z = Rl(async (Q, te) => {
      const ee = d7k(te);
      if (ee !== void 0) try {
        const oe = (await r.getMcpStatuses({
          serverIds: [Q.serverId],
          oauthRedirectUri: H1t(h.urlProtocol, s.isEnabled()),
          accountKey: ee
        }, {
          forceRefresh: !0
        })).statuses[0];
        await j({
          ...Q,
          accountKey: ee,
          authUrl: oe?.authUrl,
          hasValidToken: oe?.hasValidToken ?? !1,
          phase: oe !== void 0 ? uUm(oe) : "needsAuth",
          error: oe?.error,
          canAddAccount: !0
        }), oye(), await G();
      } catch (ne) {
        l.error(ne instanceof Error ? ne.message : "Failed to add an MCP account.");
      }
    }),
    X = Rl(async Q => {
      try {
        await w7k({
          cursorAuthenticationService: o,
          serverId: Q.serverId,
          accountKey: Q.accountKey
        }), oye(), await G();
      } catch (te) {
        throw l.error(te instanceof Error ? te.message : "Failed to remove MCP account."), te;
      }
    }),
    K = Rl(async (Q, te) => {
      try {
        await C7k({
          cursorAuthenticationService: o,
          serverId: Q.serverId,
          accountKey: Q.accountKey,
          newAccountKey: te
        }), oye(), await G();
      } catch (ee) {
        throw l.error(ee instanceof Error ? ee.message : "Failed to rename MCP account."), ee;
      }
    });
  return {
    cloudSlotsByServerName: p,
    recheckingKeys: f,
    awaitingProbeKeys: b,
    cloudCatalogPending: w,
    accountServers: x,
    authenticate: j,
    logout: Y,
    retry: z,
    refreshCloud: G,
    refreshServer: q,
    addAccount: Z,
    removeAccount: X,
    renameAccount: K
  };
}
I(), z9n(), KG();
import { useEffect as b$k, useMemo as y$k, useState as WRr } from "./react-runtime/react/esm-index-production.js";
I(), fm(), PNe(), GS();
var XFe = {
  precondition_failed: "Cursor's servers could not make this move right now.",
  declared: "This server's configuration declares where it runs. Edit the placement field to change it.",
  grok: "Grok connectors always run on Cursor's servers.",
  not_implemented: "Placement changes are not available on this backend yet.",
  reset_unavailable: "Cursor's servers can't reset placement yet. Try again after the next update.",
  run_locally_unavailable: "Cursor's servers can't run this server locally yet. Try again after the next update.",
  forbidden: "Only a team MCP admin can do this.",
  not_found: "Cursor's servers no longer list this server.",
  hold_release_failed: "Moved to this machine, but the local sign-in could not be released yet; it will be on the next check."
};
async function MUm(e) {
  const {
    row: t,
    placement: n,
    deps: i
  } = e;
  let r;
  try {
    const o = await (await i.mcpToolServiceClient.client()).setMcpServerPlacement(new P9n({
      serverIdentifier: t.rowServerIdentifier,
      placement: k$k(n),
      source: hnr.MANUAL
    }));
    r = DUm(o, n);
  } catch (s) {
    r = PUm(s, n);
  }
  if (r.kind === "updated" && n === "client") try {
    await i.grantMigrationService.releaseHoldsForRow({
      rowServerIdentifier: t.rowServerIdentifier,
      url: t.url
    });
  } catch (s) {
    r = {
      ...r,
      warning: `${XFe.hold_release_failed} ${Rg(s)}`
    };
  }
  return await i.placementService.refresh(e.refreshReason ?? "customize_mcp_set_placement", {
    force: !0,
    fresh: !0
  }), r;
}
async function S$k(e) {
  const {
    row: t,
    on: n,
    deps: i
  } = e;
  let r;
  try {
    const o = await (await i.mcpToolServiceClient.client()).setMcpServerPlacement(new P9n({
        serverIdentifier: t.rowServerIdentifier,
        localOverride: n ? pnr.SET : pnr.CLEAR
      })),
      a = DUm(o, n ? "client" : "undecided");
    r = a.kind === "updated" ? {
      kind: "updated"
    } : a;
  } catch (s) {
    r = s instanceof Wo && s.code === ps.InvalidArgument ? {
      kind: "refused",
      reason: "run_locally_unavailable",
      message: XFe.run_locally_unavailable
    } : PUm(s);
  }
  if (r.kind === "updated" && n) try {
    await i.grantMigrationService.releaseHoldsForRow({
      rowServerIdentifier: t.rowServerIdentifier,
      url: t.url
    });
  } catch (s) {
    r = {
      ...r,
      warning: `${XFe.hold_release_failed} ${Rg(s)}`
    };
  }
  return await i.placementService.refresh("customize_mcp_set_run_locally", {
    force: !0,
    fresh: !0
  }), r;
}
function DUm(e, t) {
  switch (e.outcome.case) {
    case "updated":
      return {
        kind: "updated",
        placement: t
      };
    case "preconditionFailed":
      {
        const n = e.outcome.value.detail.trim();
        return {
          kind: "refused",
          reason: "precondition_failed",
          message: n.length > 0 ? n : XFe.precondition_failed
        };
      }
    case "rejectedDeclaredPlacement":
      return {
        kind: "refused",
        reason: "declared",
        message: XFe.declared
      };
    case "rejectedGrokRow":
      return {
        kind: "refused",
        reason: "grok",
        message: XFe.grok
      };
    case "notImplemented":
      return {
        kind: "refused",
        reason: "not_implemented",
        message: XFe.not_implemented
      };
    default:
      return {
        kind: "refused",
        reason: "failed",
        message: "Cursor's servers did not answer."
      };
  }
}
function k$k(e) {
  switch (e) {
    case "server":
      return rye.SERVER;
    case "client":
      return rye.CLIENT;
    case "undecided":
      return rye.UNDECIDED;
  }
}
function PUm(e, t) {
  if (e instanceof Wo) {
    if (e.code === ps.InvalidArgument && t === "undecided") return {
      kind: "refused",
      reason: "reset_unavailable",
      message: XFe.reset_unavailable
    };
    if (e.code === ps.PermissionDenied) return {
      kind: "refused",
      reason: "forbidden",
      message: XFe.forbidden
    };
    if (e.code === ps.NotFound) return {
      kind: "refused",
      reason: "not_found",
      message: XFe.not_found
    };
  }
  return {
    kind: "refused",
    reason: "failed",
    message: Rg(e)
  };
}
function w$k(e) {
  const {
      services: t,
      isGlass: n
    } = e,
    {
      cloudMcpOAuthLoopbackService: i,
      cursorAuthenticationService: r,
      hostedMcpPlacementService: s,
      logService: o,
      mcpGrantMigrationService: a,
      mcpToolServiceClient: c,
      notificationService: l,
      openerService: u,
      prettyDialogService: h,
      productService: p
    } = t,
    [g, f] = WRr(() => s.isRoutingEnabled() ? s.snapshot : NNe),
    [v, b] = WRr(() => new Set()),
    [y, w] = WRr(() => new Set()),
    [E, x] = WRr(() => new Map());
  b$k(() => {
    const q = () => {
        const Y = s.isRoutingEnabled() ? s.snapshot : NNe;
        f(Y), x(Z => {
          if (Z.size === 0) return Z;
          const X = new Map();
          for (const [K, Q] of Z) {
            const te = Y.listedRows.find(ee => ee.rowServerIdentifier === K);
            te !== void 0 && te.placement === Q.placement && X.set(K, Q);
          }
          return X.size === Z.size ? Z : X;
        });
      },
      z = s.onDidChangeSnapshot(q);
    return q(), s.refresh("customize_mcp_opened"), () => {
      z.dispose();
    };
  }, [s]);
  const A = Rl(async (q, z) => {
      try {
        await PDh({
          row: q,
          userRequested: z?.userRequested,
          services: {
            cursorAuthenticationService: r,
            cloudMcpOAuthLoopbackService: i,
            openerService: u,
            productService: p
          }
        });
      } catch (Y) {
        let Z = Y instanceof Error ? Y.message : "Failed to open the MCP authentication flow.";
        if (Y instanceof rRo && z?.userRequested === !0) {
          const X = await cE_({
            row: q,
            placementService: s
          });
          if (X === "server") {
            o.info("[CustomizeEditor] Hosted MCP sign-in minted no URL; the row now runs on Cursor's servers"), l.info(BDh);
            return;
          }
          o.warn(`[CustomizeEditor] Hosted MCP sign-in minted no URL; the row reads ${X}`), Z = lE_(Y, X);
        }
        o.error("[CustomizeEditor] Hosted MCP sign-in failed to start", Z), l.error(Z);
      }
    }),
    M = Rl(async q => {
      b(z => {
        const Y = new Set(z);
        return Y.add(q.serverIdentifier), Y;
      });
      try {
        await s.refresh("customize_mcp_retry", {
          force: !0
        });
      } finally {
        b(z => {
          const Y = new Set(z);
          return Y.delete(q.serverIdentifier), Y;
        });
      }
    }),
    D = Rl(async q => {
      try {
        await dE_({
          row: q,
          deleteGrant: ({
            serverUrl: z,
            accountKey: Y
          }) => mUm({
            cursorAuthenticationService: r,
            serverUrl: z,
            isGlass: n,
            accountKey: Y
          }),
          placementService: s
        });
      } catch (z) {
        o.error("[CustomizeEditor] Hosted MCP logout failed", z instanceof Error ? z.message : String(z)), l.error(z instanceof Error ? z.message : "Failed to log out of MCP server.");
      }
    }),
    L = Rl(async (q, z) => {
      w(Y => new Set(Y).add(q.rowServerIdentifier)), x(Y => {
        if (!Y.has(q.rowServerIdentifier)) return Y;
        const Z = new Map(Y);
        return Z.delete(q.rowServerIdentifier), Z;
      });
      try {
        const Y = await z();
        Y.kind === "refused" ? (o.warn(`[CustomizeEditor] Hosted MCP placement change refused (${Y.reason})`), x(Z => new Map(Z).set(q.rowServerIdentifier, {
          message: Y.message,
          placement: q.placement
        }))) : Y.warning !== void 0 && (o.warn(`[CustomizeEditor] Hosted MCP placement moved but the local grant hold stayed: ${Y.warning}`), l.warn(Y.warning));
      } finally {
        w(Y => {
          const Z = new Set(Y);
          return Z.delete(q.rowServerIdentifier), Z;
        });
      }
    }),
    O = {
      mcpToolServiceClient: c,
      grantMigrationService: a,
      placementService: s
    },
    F = (q, z) => L(q, () => MUm({
      row: q,
      placement: z,
      deps: O
    })),
    H = Rl(async (q, z, Y) => {
      const Z = _Um({
        listed: q,
        target: z,
        serverName: Y?.serverName ?? "",
        hasLocalEntry: Y?.hasLocalEntry
      });
      Z !== void 0 && (await h.openDialog(bUm(Z))) !== r2a || (Y?.onConfirmed?.(), await F(q, z));
    }),
    B = Rl((q, z) => L(q, () => S$k({
      row: q,
      on: z,
      deps: O
    }))),
    G = Rl(async q => {
      await A(j7k(q), {
        userRequested: q.placement === "client"
      });
    }),
    j = y$k(() => new Map([...E].map(([q, z]) => [q, z.message])), [E]);
  return {
    snapshot: g,
    refreshingIdentifiers: v,
    authenticate: A,
    logout: D,
    retry: M,
    updatingPlacementRows: y,
    placementErrors: j,
    setPlacement: H,
    setRunLocally: B,
    signInOnServer: G
  };
}
I();
import { useEffect as GRr, useMemo as LUm, useRef as C$k, useState as NUm } from "./react-runtime/react/esm-index-production.js";
f4n(), NA(), jr(), Yw();
function T$k(e) {
  const {
      services: t,
      isGlass: n,
      workspaceTargets: i,
      selectedProjects: r,
      subscribeEntryEvents: s,
      environmentForAuthority: o
    } = e,
    {
      logService: a,
      mcpConfigService: c,
      mcpProcessSnapshotFanoutService: l,
      mcpService: u,
      workbenchEnvironmentService: h,
      workspaceCollectionService: p,
      workspaceContextService: g
    } = t,
    f = C$k(new Map()),
    [v, b] = NUm(0),
    y = LUm(() => {
      const L = o(h.remoteAuthority);
      return {
        entryId: g.getWorkspace().id,
        workspaceId: g.getWorkspace().id,
        environment: L,
        isPrimary: !0,
        isRemoteWorkspaceEntry: !1,
        connectScopeId: Zda,
        mcpService: u,
        mcpConfigService: c
      };
    }, [o, h, g, u, c]);
  GRr(() => {
    const L = s(u, c);
    return () => {
      for (const O of L) O.dispose();
    };
  }, [s, u, c]);
  const [w, E] = NUm(() => n ? p.getMaterializedWorkspaceIdentifiers().map(L => L.id) : []);
  GRr(() => {
    if (!n) return;
    const L = p.onDidChangeMaterializedWorkspaceIdentifiers(O => E(O.map(F => F.id)));
    return () => L.dispose();
  }, [n, p]);
  const x = Rl(L => {
      L.disposed = !0;
      for (const O of L.subscriptions) O.dispose();
      L.subscriptions = [], L.fanoutRegistration?.dispose(), L.fanoutRegistration = void 0, L.reference?.dispose(), L.reference = void 0, L.entry = void 0, b(O => O + 1);
    }),
    A = Rl(async (L, O) => {
      try {
        const F = await p.createWorkspaceReference(O.workspaceIdentifier, P1.Mcp);
        if (L.disposed) {
          F.dispose();
          return;
        }
        L.reference = F;
        const {
          scopedService: H,
          scopedConfigService: B,
          remoteAuthority: G
        } = F.object.instantiationService.invokeFunction(q => ({
          scopedService: q.get($0),
          scopedConfigService: q.get($Kt),
          remoteAuthority: q.get(nr).remoteAuthority
        }));
        if (L.fanoutRegistration = l.registerWorkspaceMcpService(O.id, H), L.subscriptions = s(H, B), await H.whenInitialized, L.disposed) return;
        const j = o(G);
        L.entry = {
          entryId: O.id,
          workspaceId: O.id,
          environment: j,
          isPrimary: !1,
          isRemoteWorkspaceEntry: j.kind === "remote",
          connectScopeId: `workspace:${O.id}`,
          mcpService: H,
          mcpConfigService: B
        }, b(q => q + 1);
      } catch (F) {
        a.error("[CustomizeEditor] Failed to resolve MCP workspace for aggregate view", F instanceof Error ? F.message : String(F)), L.disposed || (L.failed = !0, b(H => H + 1));
      }
    });
  GRr(() => {
    if (!n) return;
    const L = f.current,
      O = new Set(w),
      F = new Set(r.map(G => G.id)),
      H = g.getWorkspace().id,
      B = Z8k({
        workspaceTargets: i,
        hostWorkspaceId: H,
        materializedIds: O,
        selectedIds: F,
        stickyIds: L
      });
    for (const [G, j] of L) B.has(G) || (x(j), L.delete(G));
    for (const [G, j] of B) {
      const q = L.get(G);
      if (q !== void 0 && !q.failed) continue;
      q?.failed && (x(q), L.delete(G));
      const Y = {
        disposed: !1,
        failed: !1,
        reference: void 0,
        fanoutRegistration: void 0,
        subscriptions: [],
        entry: void 0
      };
      L.set(G, Y), A(Y, j);
    }
  }, [n, i, w, r, g, x, A]), GRr(() => {
    const L = f.current;
    return () => {
      for (const O of L.values()) x(O);
      L.clear();
    };
  }, [x]);
  const M = Rl(() => f.current);
  return {
    serviceEntries: LUm(() => {
      const L = [y];
      for (const O of f.current.values()) O.entry !== void 0 && L.push(O.entry);
      return L;
    }, [y, v]),
    workspaceEntriesVersion: v,
    getManagedEntries: M
  };
}
var OUm = {
  type: "disconnected"
};