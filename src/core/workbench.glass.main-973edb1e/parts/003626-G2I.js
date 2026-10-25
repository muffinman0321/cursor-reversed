function G2I(t, e) {
  if (e.isConnectFlowActive?.(t.identifier) === !0) return "needsAttention";
  const n = e.statusCache()[t.identifier];
  return e.isServerBlocked(t) || n?.type === "needsAuth" || n?.type === "error" || n?.type === "degraded" ? "needsAttention" : "installed";
}
lus(), E(), msc(), KPe(), LEt(), zAi(), VRn();
import { useEffect as q2I, useRef as yon, useState as kQi } from "./react-runtime/react/esm-index-production.js";
bce();
function z2I(t) {
  const {
      services: e,
      isGlass: n,
      enabled: i
    } = t,
    {
      cloudCatalogService: r,
      cloudMcpOAuthLoopbackService: s,
      cursorAuthenticationService: o,
      hostService: a,
      logService: l,
      notificationService: c,
      openerService: u,
      productService: d
    } = e,
    [h, p] = kQi(() => new Map()),
    [f, g] = kQi(() => new Set()),
    [_, b] = kQi(() => new Set()),
    [y, S] = kQi(() => i && o.isAuthenticated()),
    [k, w] = kQi([]),
    T = yon(!1),
    I = yon(i);
  I.current = i;
  const A = yon(0),
    P = yon(h);
  P.current = h;
  const M = yon(!1),
    N = yon(new Set()),
    O = yon([]),
    U = su(async Y => {
      const Q = ++A.current,
        X = Y?.invalidate === !0 ? !1 : Y?.forceRefresh === !0;
      if (!i || !o.isAuthenticated()) {
        M.current = !1, N.current = new Set(), O.current = [], p(new Map()), w([]), b(new Set()), S(!1);
        return;
      }
      M.current || S(!0), Y?.showChecking === !0 && b(ie => jFb(ie, P.current)), Y?.invalidate === !0 && r.invalidate("mcp");
      const ee = Date.now(),
        te = X ? {
          forceRefresh: !0
        } : void 0;
      try {
        const re = {
          servers: (await r.getMcpCatalog(te)).servers
        };
        if (T.current || Q !== A.current) return;
        const se = Date.now() - ee,
          oe = (re.servers ?? []).map(Ffl),
          le = oe.flatMap(Ee => Ee.type === "streamableHttp" && typeof Ee.url == "string" && Ee.url.trim().length > 0 ? [{
            ...Ee,
            url: Ee.url
          }] : []),
          ce = le.filter(Ee => Ee.enabled);
        l.info(`[CustomizeEditor] Cloud MCP catalog fetched in ${se}ms (${ce.length} HTTP server(s) of ${oe.length})`), M.current = !0, O.current = ce, w(zRI(le));
        const ae = YRI(ce),
          de = new Set([...P.current.keys(), ...N.current]),
          ue = new Map();
        for (const [Ee, ye] of ae) de.has(Ee) || ue.set(Ee, ye);
        if (ue.size > 0) {
          for (const Ee of ue.keys()) N.current.add(Ee);
          p(Ee => {
            if (Q !== A.current) return Ee;
            let ye = !1;
            const Te = new Map(Ee);
            for (const [Ce, De] of ue) Te.has(Ce) || (Te.set(Ce, De), ye = !0);
            return ye ? Te : Ee;
          }), b(Ee => Q === A.current ? jFb(Ee, ue) : Ee);
        }
        S(!1);
        const pe = llt(d.urlProtocol, s.isEnabled()),
          me = IAf(oe),
          fe = [...(me.length > 0 ? [{
            accountKey: void 0,
            serverIds: me
          }] : []), ...NFb(ce).filter(Ee => Ee.accountKey !== void 0)],
          be = Date.now();
        ce.length > 0 && l.info(`[CustomizeEditor] Cloud MCP status probe started (${ce.length} HTTP server(s), ${fe.length} group(s))`);
        const {
          ok: ge,
          failed: _e
        } = fe.length === 0 ? {
          ok: [],
          failed: []
        } : await OFb({
          groups: fe,
          probe: Ee => {
            const ye = LFb(Ee);
            return r.getMcpStatuses({
              serverIds: ye.serverIds,
              oauthRedirectUri: pe,
              ...(ye.accountKey !== void 0 ? {
                accountKey: ye.accountKey
              } : {})
            }, te);
          }
        });
        for (const {
          group: Ee,
          error: ye
        } of _e) l.warn("[CustomizeEditor] Cloud MCP status probe failed", Ee.accountKey ?? "unscoped", ye instanceof Error ? ye.message : String(ye));
        if (T.current || Q !== A.current) return;
        ce.length > 0 && l.info(`[CustomizeEditor] Cloud MCP status probe finished in ${Date.now() - be}ms (${ge.length} group(s) ok, ${_e.length} failed)`), N.current = new Set(), p(BFb({
          servers: ce,
          ok: ge.map(({
            group: Ee,
            statusResponse: ye
          }) => ({
            group: Ee,
            statuses: ye.statuses
          })),
          failed: _e
        })), b(new Set());
      } catch (ie) {
        if (l.warn(`[CustomizeEditor] Failed to load cloud MCP environment state after ${Date.now() - ee}ms`, ie instanceof Error ? ie.message : String(ie)), !T.current && Q === A.current) {
          S(!1);
          const re = N.current;
          N.current = new Set(), b(new Set()), re.size > 0 && p(se => {
            let oe = !1;
            const le = new Map(se);
            for (const ce of re) le.delete(ce) && (oe = !0);
            return oe ? le : se;
          });
        }
      }
    });
  q2I(() => {
    T.current = !1;
    const Y = () => {
      U();
    };
    o.addLoginChangedListener(Y);
    const Q = rlt(te => {
        te.stage === "completed" && U();
      }),
      X = VAi(() => {
        U();
      }),
      ee = a.onDidChangeFocus(te => {
        te && U({
          forceRefresh: !0
        });
      });
    return U(), () => {
      T.current = !0, o.removeLoginChangedListener(Y), Q.dispose(), X.dispose(), ee.dispose();
    };
  }, [o, i, a, U]);
  const j = su(async Y => {
      try {
        let Q = Y.authUrl?.trim();
        if (Q === void 0 || Q.length === 0) {
          const X = qRI({
            canAddAccount: Y.canAddAccount,
            accountKey: Y.accountKey
          });
          Q = (await r.getMcpStatuses({
            serverIds: [Y.serverId],
            oauthRedirectUri: llt(d.urlProtocol, s.isEnabled()),
            ...(X !== void 0 ? {
              accountKey: X
            } : {})
          }, {
            forceRefresh: !0
          })).statuses[0]?.authUrl?.trim();
        }
        if (Q === void 0 || Q.length === 0) throw new Error("Authentication URL unavailable for this MCP server.");
        await Aml({
          authUrl: Q,
          serverUrl: Y.url,
          serverId: Y.serverId,
          openerService: u,
          rewriteStateForDeepLink: !0,
          loopback: {
            service: s,
            cursorAuthenticationService: o
          }
        });
      } catch (Q) {
        c.error(Q instanceof Error ? Q.message : "Failed to open the MCP authentication flow.");
      }
    }),
    $ = su(async Y => {
      if (!I.current) return;
      const Q = O.current.find(re => re.id === Y);
      if (Q === void 0) {
        await U({
          forceRefresh: !0
        });
        return;
      }
      const X = NFb([Q]),
        ee = GZs(Q).map(re => WZs(Q.id, re.accountKey));
      g(re => {
        const se = new Set(re);
        for (const oe of ee) se.add(oe);
        return se;
      });
      const te = llt(d.urlProtocol, s.isEnabled()),
        ie = Date.now();
      l.info(`[CustomizeEditor] Cloud MCP status probe started for server ${Q.id} (${X.length} group(s))`);
      try {
        const {
          ok: re,
          failed: se
        } = await OFb({
          groups: X,
          probe: oe => {
            const le = LFb(oe);
            return r.getMcpStatuses({
              serverIds: le.serverIds,
              oauthRedirectUri: te,
              ...(le.accountKey !== void 0 ? {
                accountKey: le.accountKey
              } : {})
            }, {
              forceRefresh: !0
            });
          }
        });
        for (const {
          group: oe,
          error: le
        } of se) l.warn("[CustomizeEditor] Cloud MCP status probe failed", oe.accountKey ?? "unscoped", le instanceof Error ? le.message : String(le));
        if (T.current || !I.current) return;
        l.info(`[CustomizeEditor] Cloud MCP status probe finished for server ${Q.id} in ${Date.now() - ie}ms (${re.length} group(s) ok, ${se.length} failed)`), p(oe => KRI(oe, {
          server: Q,
          ok: re.map(({
            group: le,
            statusResponse: ce
          }) => ({
            group: le,
            statuses: ce.statuses
          })),
          failed: se
        }));
      } finally {
        g(re => {
          const se = new Set(re);
          for (const oe of ee) se.delete(oe);
          return se;
        });
      }
    }),
    H = su(async Y => {
      await $(Y.serverId);
    }),
    W = su(async Y => {
      try {
        await $Fb({
          cursorAuthenticationService: o,
          serverUrl: Y.url,
          isGlass: n,
          accountKey: Y.accountKey
        }), QPe(), await U();
      } catch (Q) {
        c.error(Q instanceof Error ? Q.message : "Failed to log out of MCP server.");
      }
    }),
    z = su(async (Y, Q) => {
      const X = URI(Q);
      if (X !== void 0) try {
        const te = (await r.getMcpStatuses({
          serverIds: [Y.serverId],
          oauthRedirectUri: llt(d.urlProtocol, s.isEnabled()),
          accountKey: X
        }, {
          forceRefresh: !0
        })).statuses[0];
        await j({
          ...Y,
          accountKey: X,
          authUrl: te?.authUrl,
          hasValidToken: te?.hasValidToken ?? !1,
          phase: te !== void 0 ? FFb(te) : "needsAuth",
          error: te?.error,
          canAddAccount: !0
        }), QPe(), await U();
      } catch (ee) {
        c.error(ee instanceof Error ? ee.message : "Failed to add an MCP account.");
      }
    }),
    K = su(async Y => {
      try {
        await QRI({
          cursorAuthenticationService: o,
          serverId: Y.serverId,
          accountKey: Y.accountKey
        }), QPe(), await U();
      } catch (Q) {
        throw c.error(Q instanceof Error ? Q.message : "Failed to remove MCP account."), Q;
      }
    }),
    G = su(async (Y, Q) => {
      try {
        await ZRI({
          cursorAuthenticationService: o,
          serverId: Y.serverId,
          accountKey: Y.accountKey,
          newAccountKey: Q
        }), QPe(), await U();
      } catch (X) {
        throw c.error(X instanceof Error ? X.message : "Failed to rename MCP account."), X;
      }
    });
  return {
    cloudSlotsByServerName: h,
    recheckingKeys: f,
    awaitingProbeKeys: _,
    cloudCatalogPending: y,
    accountServers: k,
    authenticate: j,
    logout: W,
    retry: H,
    refreshCloud: U,
    refreshServer: $,
    addAccount: z,
    removeAccount: K,
    renameAccount: G
  };
}
E(), MAi(), EJ();
import { useEffect as V2I, useMemo as K2I, useState as QZs } from "./react-runtime/react/esm-index-production.js";
E(), Gd(), Aze(), nT();
var FQe = {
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
async function r4b(t) {
  const {
    row: e,
    placement: n,
    deps: i
  } = t;
  let r;
  try {
    const o = await (await i.mcpToolServiceClient.client()).setMcpServerPlacement(new _Ai({
      serverIdentifier: e.rowServerIdentifier,
      placement: X2I(n),
      source: zcs.MANUAL
    }));
    r = s4b(o, n);
  } catch (s) {
    r = o4b(s, n);
  }
  if (r.kind === "updated" && n === "client") try {
    await i.grantMigrationService.releaseHoldsForRow({
      rowServerIdentifier: e.rowServerIdentifier,
      url: e.url
    });
  } catch (s) {
    r = {
      ...r,
      warning: `${FQe.hold_release_failed} ${Gg(s)}`
    };
  }
  return await i.placementService.refresh(t.refreshReason ?? "customize_mcp_set_placement", {
    force: !0,
    fresh: !0
  }), r;
}
async function Y2I(t) {
  const {
    row: e,
    on: n,
    deps: i
  } = t;
  let r;
  try {
    const o = await (await i.mcpToolServiceClient.client()).setMcpServerPlacement(new _Ai({
        serverIdentifier: e.rowServerIdentifier,
        localOverride: n ? Vcs.SET : Vcs.CLEAR
      })),
      a = s4b(o, n ? "client" : "undecided");
    r = a.kind === "updated" ? {
      kind: "updated"
    } : a;
  } catch (s) {
    r = s instanceof Ts && s.code === tr.InvalidArgument ? {
      kind: "refused",
      reason: "run_locally_unavailable",
      message: FQe.run_locally_unavailable
    } : o4b(s);
  }
  if (r.kind === "updated" && n) try {
    await i.grantMigrationService.releaseHoldsForRow({
      rowServerIdentifier: e.rowServerIdentifier,
      url: e.url
    });
  } catch (s) {
    r = {
      ...r,
      warning: `${FQe.hold_release_failed} ${Gg(s)}`
    };
  }
  return await i.placementService.refresh("customize_mcp_set_run_locally", {
    force: !0,
    fresh: !0
  }), r;
}
function s4b(t, e) {
  switch (t.outcome.case) {
    case "updated":
      return {
        kind: "updated",
        placement: e
      };
    case "preconditionFailed":
      {
        const n = t.outcome.value.detail.trim();
        return {
          kind: "refused",
          reason: "precondition_failed",
          message: n.length > 0 ? n : FQe.precondition_failed
        };
      }
    case "rejectedDeclaredPlacement":
      return {
        kind: "refused",
        reason: "declared",
        message: FQe.declared
      };
    case "rejectedGrokRow":
      return {
        kind: "refused",
        reason: "grok",
        message: FQe.grok
      };
    case "notImplemented":
      return {
        kind: "refused",
        reason: "not_implemented",
        message: FQe.not_implemented
      };
    default:
      return {
        kind: "refused",
        reason: "failed",
        message: "Cursor's servers did not answer."
      };
  }
}
function X2I(t) {
  switch (t) {
    case "server":
      return VPe.SERVER;
    case "client":
      return VPe.CLIENT;
    case "undecided":
      return VPe.UNDECIDED;
  }
}
function o4b(t, e) {
  if (t instanceof Ts) {
    if (t.code === tr.InvalidArgument && e === "undecided") return {
      kind: "refused",
      reason: "reset_unavailable",
      message: FQe.reset_unavailable
    };
    if (t.code === tr.PermissionDenied) return {
      kind: "refused",
      reason: "forbidden",
      message: FQe.forbidden
    };
    if (t.code === tr.NotFound) return {
      kind: "refused",
      reason: "not_found",
      message: FQe.not_found
    };
  }
  return {
    kind: "refused",
    reason: "failed",
    message: Gg(t)
  };
}
bce();
function Q2I(t) {
  const {
      services: e,
      isGlass: n
    } = t,
    {
      cloudMcpOAuthLoopbackService: i,
      cursorAuthenticationService: r,
      hostedMcpPlacementService: s,
      logService: o,
      mcpGrantMigrationService: a,
      mcpToolServiceClient: l,
      notificationService: c,
      openerService: u,
      prettyDialogService: d,
      productService: h
    } = e,
    [p, f] = QZs(() => s.isRoutingEnabled() ? s.snapshot : Rze),
    [g, _] = QZs(() => new Set()),
    [b, y] = QZs(() => new Set()),
    [S, k] = QZs(() => new Map());
  V2I(() => {
    const $ = () => {
        const W = s.isRoutingEnabled() ? s.snapshot : Rze;
        f(W), k(z => {
          if (z.size === 0) return z;
          const K = new Map();
          for (const [G, Y] of z) {
            const Q = W.listedRows.find(X => X.rowServerIdentifier === G);
            Q !== void 0 && Q.placement === Y.placement && K.set(G, Y);
          }
          return K.size === z.size ? z : K;
        });
      },
      H = s.onDidChangeSnapshot($);
    return $(), s.refresh("customize_mcp_opened"), () => {
      H.dispose();
    };
  }, [s]);
  const w = su(async ($, H) => {
      try {
        await AEf({
          row: $,
          userRequested: H?.userRequested,
          services: {
            cursorAuthenticationService: r,
            cloudMcpOAuthLoopbackService: i,
            openerService: u,
            productService: h
          }
        });
      } catch (W) {
        let z = W instanceof Error ? W.message : "Failed to open the MCP authentication flow.";
        if (W instanceof Pml && H?.userRequested === !0) {
          const K = await LQk({
            row: $,
            placementService: s
          });
          if (K === "server") {
            o.info("[CustomizeEditor] Hosted MCP sign-in minted no URL; the row now runs on Cursor's servers"), c.info(NEf);
            return;
          }
          o.warn(`[CustomizeEditor] Hosted MCP sign-in minted no URL; the row reads ${K}`), z = OQk(W, K);
        }
        o.error("[CustomizeEditor] Hosted MCP sign-in failed to start", z), c.error(z);
      }
    }),
    T = su(async $ => {
      _(H => {
        const W = new Set(H);
        return W.add($.serverIdentifier), W;
      });
      try {
        await s.refresh("customize_mcp_retry", {
          force: !0
        });
      } finally {
        _(H => {
          const W = new Set(H);
          return W.delete($.serverIdentifier), W;
        });
      }
    }),
    I = su(async $ => {
      try {
        await BQk({
          row: $,
          deleteGrant: ({
            serverUrl: H,
            accountKey: W
          }) => $Fb({
            cursorAuthenticationService: r,
            serverUrl: H,
            isGlass: n,
            accountKey: W
          }),
          placementService: s
        });
      } catch (H) {
        o.error("[CustomizeEditor] Hosted MCP logout failed", H instanceof Error ? H.message : String(H)), c.error(H instanceof Error ? H.message : "Failed to log out of MCP server.");
      }
    }),
    A = su(async ($, H) => {
      y(W => new Set(W).add($.rowServerIdentifier)), k(W => {
        if (!W.has($.rowServerIdentifier)) return W;
        const z = new Map(W);
        return z.delete($.rowServerIdentifier), z;
      });
      try {
        const W = await H();
        W.kind === "refused" ? (o.warn(`[CustomizeEditor] Hosted MCP placement change refused (${W.reason})`), k(z => new Map(z).set($.rowServerIdentifier, {
          message: W.message,
          placement: $.placement
        }))) : W.warning !== void 0 && (o.warn(`[CustomizeEditor] Hosted MCP placement moved but the local grant hold stayed: ${W.warning}`), c.warn(W.warning));
      } finally {
        y(W => {
          const z = new Set(W);
          return z.delete($.rowServerIdentifier), z;
        });
      }
    }),
    P = {
      mcpToolServiceClient: l,
      grantMigrationService: a,
      placementService: s
    },
    M = ($, H) => A($, () => r4b({
      row: $,
      placement: H,
      deps: P
    })),
    N = su(async ($, H, W) => {
      const z = qFb({
        listed: $,
        target: H,
        serverName: W?.serverName ?? "",
        hasLocalEntry: W?.hasLocalEntry
      });
      z !== void 0 && (await d.openDialog(zFb(z))) !== atu || (W?.onConfirmed?.(), await M($, H));
    }),
    O = su(($, H) => A($, () => Y2I({
      row: $,
      on: H,
      deps: P
    }))),
    U = su(async $ => {
      await w(_2I($), {
        userRequested: $.placement === "client"
      });
    }),
    j = K2I(() => new Map([...S].map(([$, H]) => [$, H.message])), [S]);
  return {
    snapshot: p,
    refreshingIdentifiers: g,
    authenticate: w,
    logout: I,
    retry: T,
    updatingPlacementRows: b,
    placementErrors: j,
    setPlacement: N,
    setRunLocally: O,
    signInOnServer: U
  };
}
E();
import { useEffect as ZZs, useMemo as a4b, useRef as Z2I, useState as l4b } from "./react-runtime/react/esm-index-production.js";
p2i(), yYl(), I2(), ao(), bce(), zd();
function J2I(t) {
  const {
      services: e,
      isGlass: n,
      workspaceTargets: i,
      selectedProjects: r,
      subscribeEntryEvents: s,
      environmentForAuthority: o
    } = t,
    {
      logService: a,
      mcpConfigService: l,
      mcpProcessSnapshotFanoutService: c,
      mcpService: u,
      workbenchEnvironmentService: d,
      workspaceCollectionService: h,
      workspaceContextService: p
    } = e,
    f = Z2I(new Map()),
    [g, _] = l4b(0),
    b = a4b(() => {
      const A = o(d.remoteAuthority);
      return {
        entryId: p.getWorkspace().id,
        workspaceId: p.getWorkspace().id,
        environment: A,
        isPrimary: !0,
        isRemoteWorkspaceEntry: !1,
        connectScopeId: ZAs,
        mcpService: u,
        mcpConfigService: l
      };
    }, [o, d, p, u, l]);
  ZZs(() => {
    const A = s(u, l);
    return () => {
      for (const P of A) P.dispose();
    };
  }, [s, u, l]);
  const [y, S] = l4b(() => n ? h.getMaterializedWorkspaceIdentifiers().map(A => A.id) : []);
  ZZs(() => {
    if (!n) return;
    const A = h.onDidChangeMaterializedWorkspaceIdentifiers(P => S(P.map(M => M.id)));
    return () => A.dispose();
  }, [n, h]);
  const k = su(A => {
      A.disposed = !0;
      for (const P of A.subscriptions) P.dispose();
      A.subscriptions = [], A.fanoutRegistration?.dispose(), A.fanoutRegistration = void 0, A.reference?.dispose(), A.reference = void 0, A.entry = void 0, _(P => P + 1);
    }),
    w = su(async (A, P) => {
      try {
        const M = await h.createWorkspaceReference(P.workspaceIdentifier, Oc.Mcp);
        if (A.disposed) {
          M.dispose();
          return;
        }
        A.reference = M;
        const {
          scopedService: N,
          scopedConfigService: O,
          remoteAuthority: U
        } = M.object.instantiationService.invokeFunction($ => ({
          scopedService: $.get(Iw),
          scopedConfigService: $.get(G2n),
          remoteAuthority: $.get(cs).remoteAuthority
        }));
        if (A.fanoutRegistration = c.registerWorkspaceMcpService(P.id, N), A.subscriptions = s(N, O), await N.whenInitialized, A.disposed) return;
        const j = o(U);
        A.entry = {
          entryId: P.id,
          workspaceId: P.id,
          environment: j,
          isPrimary: !1,
          isRemoteWorkspaceEntry: j.kind === "remote",
          connectScopeId: `workspace:${P.id}`,
          mcpService: N,
          mcpConfigService: O
        }, _($ => $ + 1);
      } catch (M) {
        a.error("[CustomizeEditor] Failed to resolve MCP workspace for aggregate view", M instanceof Error ? M.message : String(M)), A.disposed || (A.failed = !0, _(N => N + 1));
      }
    });
  ZZs(() => {
    if (!n) return;
    const A = f.current,
      P = new Set(y),
      M = new Set(r.map(U => U.id)),
      N = p.getWorkspace().id,
      O = TRI({
        workspaceTargets: i,
        hostWorkspaceId: N,
        materializedIds: P,
        selectedIds: M,
        stickyIds: A
      });
    for (const [U, j] of A) O.has(U) || (k(j), A.delete(U));
    for (const [U, j] of O) {
      const $ = A.get(U);
      if ($ !== void 0 && !$.failed) continue;
      $?.failed && (k($), A.delete(U));
      const W = {
        disposed: !1,
        failed: !1,
        reference: void 0,
        fanoutRegistration: void 0,
        subscriptions: [],
        entry: void 0
      };
      A.set(U, W), w(W, j);
    }
  }, [n, i, y, r, p, k, w]), ZZs(() => {
    const A = f.current;
    return () => {
      for (const P of A.values()) k(P);
      A.clear();
    };
  }, [k]);
  const T = su(() => f.current);
  return {
    serviceEntries: a4b(() => {
      const A = [b];
      for (const P of f.current.values()) P.entry !== void 0 && A.push(P.entry);
      return A;
    }, [b, g]),
    workspaceEntriesVersion: g,
    getManagedEntries: T
  };
}
bce();
var c4b = {
  type: "disconnected"
};