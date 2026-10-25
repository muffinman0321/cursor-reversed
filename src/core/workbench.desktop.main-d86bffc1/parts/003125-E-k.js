function E$k(e) {
  const {
      services: t,
      isGlass: n,
      selectedProjects: i,
      workspaceTargets: r
    } = e,
    {
      analyticsService: s,
      commandService: o,
      cursorAuthenticationService: a,
      cursorCredsService: c,
      mcpToolServiceClient: l,
      prettyDialogService: u,
      editorService: h,
      experimentService: p,
      hostedMcpPlacementService: g,
      labelService: f,
      logService: v,
      mcpConfigService: b,
      mcpInstallationService: y,
      mcpService: w,
      mcpWellKnownDetectionService: E,
      metricsService: x,
      notificationService: A,
      openerService: M,
      structuredLogService: D,
      workbenchEnvironmentService: L,
      workspaceContextService: O
    } = t,
    F = () => O.getWorkspace().id,
    {
      workspaceLabelById: H,
      workspaceMcpConfigPathById: B
    } = blt(() => Y8k(r, xn => f.getUriLabel(xn)), [r, f]),
    G = blt(() => X8k({
      folders: O.getWorkspace().folders,
      workspaceTargets: r,
      folderToKey: xn => w.folderToKey(xn)
    }), [O, r, w]),
    {
      isVisibleServer: j
    } = blt(() => nS_(n), [n]),
    q = xn => j(xn) && xn.accountManaged !== "user",
    z = Rl((xn, An) => {
      s.trackEvent("primitive.manage_action", {
        location: "customize",
        primitiveKind: An?.primitiveKind ?? "mcp",
        action: xn
      });
    }),
    [Y, Z] = von(0),
    [X, K] = von(0),
    [Q, te] = von(0),
    ee = Rl((xn, An) => [xn.onDidInitialize(() => Z(Jn => Jn + 1)), xn.onSettingsChanged(() => K(Jn => Jn + 1)), xn.onDidChangeServerStatus(() => te(Jn => Jn + 1)), xn.onDidChangeMcpSnapshots(() => K(Jn => Jn + 1)), An.onDidChangeSelection(() => K(Jn => Jn + 1))]),
    ne = Rl(xn => q7k(xn, xn !== void 0 ? f.getHostLabel(ft.vscodeRemote, xn) : void 0)),
    {
      serviceEntries: oe,
      workspaceEntriesVersion: ce,
      getManagedEntries: le
    } = T$k({
      services: t,
      isGlass: n,
      workspaceTargets: r,
      selectedProjects: i,
      subscribeEntryEvents: ee,
      environmentForAuthority: ne
    });
  qNa(() => {
    const xn = E.onDidResolveIcons(() => te(An => An + 1));
    return () => xn.dispose();
  }, [E]);
  const ue = xn => xn.isInitialized() || xn.allServers().length > 0,
    de = blt(() => {
      if (!ue(w)) return !1;
      if (!n || i.length === 0 || i.every(xn => xn.id === F())) return !0;
      for (const xn of i) {
        if (xn.id === F()) continue;
        const An = le().get(xn.id);
        if (An === void 0) return !1;
        if (!An.failed && (An.entry === void 0 || !ue(An.entry.mcpService))) return !1;
      }
      return !0;
    }, [Y, X, ce, n, i]),
    pe = blt(() => new XES(), []),
    [fe, me] = von(0);
  qNa(() => {
    const xn = pe.subscribeToAnyChange(() => me(An => An + 1));
    return () => {
      xn(), pe.dispose();
    };
  }, [pe]);
  const Ce = (xn, An) => xCr({
      scopeId: xn.connectScopeId,
      serverIdentifier: An.server.identifier
    }),
    ye = xn => EDh({
      status: void 0,
      isConnecting: !0,
      isExchangingToken: xn.isExchangingToken,
      authUrlOpened: xn.authUrlOpened
    }),
    ke = aLm(p, "mcp_customize_add_server", !0),
    Re = _$k({
      services: t,
      isGlass: n,
      enabled: n || ke
    }),
    Ne = xn => b7k(Re.cloudSlotsByServerName.get(xn.server.name.trim().toLowerCase()) ?? []),
    Ke = (xn, An) => {
      const Jn = xn.find(or => ZH(or.accountKey) === ZH(An.accountLabel));
      return Jn !== void 0 && Jn.phase === "online" ? {
        hasValidToken: Jn.hasValidToken
      } : void 0;
    },
    qe = (xn, An) => {
      const Jn = An.map(or => Ke(xn, or)).filter(or => or !== void 0);
      return Jn.length === 0 ? void 0 : {
        hasValidToken: Jn.some(or => or.hasValidToken)
      };
    },
    je = (xn, An) => {
      if (!DRr(An)) return;
      const Jn = p7k(An);
      return xn.find(or => or.accountKey === Jn);
    },
    it = w$k({
      services: t,
      isGlass: n
    }),
    Ge = xn => x7k(it.snapshot, xn),
    Xe = (xn, An, Jn = {}) => ke && W7k(xn) ? G7k({
      listed: xn,
      member: An,
      ...(Jn.accountRow === !0 ? {
        accountRow: !0
      } : {}),
      isUpdating: it.updatingPlacementRows.has(xn.rowServerIdentifier),
      errorDetail: it.placementErrors.get(xn.rowServerIdentifier)
    }) : void 0,
    Be = (xn, An) => ({
      ...xn,
      ...(An.placement === void 0 ? {} : {
        placement: An.placement
      }),
      ...(An.runLocally === void 0 ? {} : {
        runLocally: An.runLocally,
        runsLocallyByOverride: An.runLocally.state === "override"
      }),
      ...(ke ? {
        compactEnvironments: !0
      } : {})
    }),
    dt = (xn, An) => {
      const Jn = I7k(An);
      if (Jn !== void 0) return xn.find(or => or.serverIdentifier === Jn);
    },
    et = (xn, An) => xn.scope === "user" && xn.isActiveSource && An.isPrimary && !An.isRemoteWorkspaceEntry && xn.server.type === "streamableHttp" && xn.server.placement === void 0 && zte(xn.server) === "user",
    Qe = xn => ({
      cloudSlots: (Re.cloudSlotsByServerName.get(xn.name.trim().toLowerCase()) ?? []).filter(An => An.serverId === xn.id),
      hostedRows: L7k(it.snapshot, xn.url)
    }),
    lt = L.remoteAuthority === void 0,
    xe = xn => {
      const An = URr(it.snapshot, xn.url),
        Jn = oe.find(vi => vi.isPrimary),
        $n = lt && xn.enabled && An?.placement === "client" && An.source === "local_override" ? Jn?.mcpService.allServers().find(vi => vi.accountManaged === "user" && vi.identifier === An.rowServerIdentifier) : void 0;
      return Jn === void 0 || $n === void 0 ? void 0 : {
        entry: Jn,
        server: $n
      };
    },
    rt = (xn, An) => {
      const Jn = St(xn, An);
      return Jn === void 0 ? void 0 : xe(Jn);
    },
    Ue = xn => {
      const {
          entry: An,
          server: Jn
        } = xn,
        or = An.mcpService,
        $n = xCr({
          scopeId: An.connectScopeId,
          serverIdentifier: Jn.identifier
        }),
        vi = pe.isActive($n) ? pe.getState($n) : void 0,
        {
          tools: no,
          reads: oo,
          writes: jo
        } = o2a(or, Jn, or.toolsCache()[Jn.identifier] ?? []);
      return {
        status: or.statusCache()[Jn.identifier] ?? OUm,
        ...(vi !== void 0 ? {
          connectProgressLabel: ye(vi),
          authUrlOpened: vi.authUrlOpened,
          isExchangingToken: vi.isExchangingToken
        } : {}),
        tools: no,
        toolGroups: {
          reads: oo,
          writes: jo
        },
        toolGroupPolicy: or.getUserToolGroupPolicy(Jn)
      };
    },
    mt = aLm(p, "dedupe_mcp_servers", !0),
    at = blt(() => {
      const xn = oe,
        An = xn.map(or => ({
          entryId: or.entryId,
          workspaceId: or.workspaceId,
          ...(or.isPrimary ? {
            projectOwnerWorkspaceIdByProjectPath: G
          } : {}),
          environment: or.environment,
          isPrimary: or.isPrimary,
          isRemoteWorkspaceEntry: or.isRemoteWorkspaceEntry,
          dedupeGroups: c7k({
            mcpDedupeEnabled: mt,
            mcpConfigService: or.mcpConfigService
          }),
          effectiveServers: or.mcpService.allServers()
        }));
      return {
        rows: Q7k({
          entries: An,
          isManageableServer: q,
          isVisibleServer: j
        }),
        entriesById: new Map(xn.map(or => [or.entryId, or]))
      };
    }, [oe, Y, X, mt, G]),
    [Je, ht] = von(() => new Map()),
    Ot = rUm(new GUk());
  qNa(() => {
    ht(xn => {
      const An = [...xn].filter(([or, $n]) => Re.accountServers.some(vi => vi.id === or && vi.enabled === $n));
      if (An.length === 0) return xn;
      const Jn = new Map(xn);
      for (const [or] of An) Jn.delete(or);
      return Jn;
    });
  }, [Re.accountServers]);
  const Tt = blt(() => ke ? i$k(Re.accountServers, at.rows).map(xn => {
      const An = Je.get(xn.id);
      return An === void 0 ? xn : {
        ...xn,
        enabled: An
      };
    }) : [], [ke, Re.accountServers, at, Je]),
    Wt = (xn, An) => {
      const Jn = [];
      for (const or of xn.environments) {
        const $n = An.get(or.entryId);
        $n !== void 0 && Jn.push({
          presence: or,
          entry: $n
        });
      }
      return Jn;
    },
    Ht = (xn, An, Jn) => {
      const or = xn.flatMap(({
          presence: no
        }, oo) => no.server.identifier === Jn ? [oo] : []),
        vi = or.find(no => xn[no].presence.environment.kind === "local") ?? (or.length === 1 ? or[0] : void 0);
      return vi === void 0 ? void 0 : An[vi]?.status.type;
    },
    Pt = (xn, An) => {
      const Jn = An.mcpService.statusCache()[xn.server.identifier] ?? OUm,
        or = Ce(An, xn),
        $n = pe.isActive(or) ? pe.getState(or) : void 0,
        vi = f$k(xn.server, {
          statusCache: () => An.mcpService.statusCache(),
          isServerBlocked: no => An.mcpService.isServerBlocked(no),
          isConnectFlowActive: () => $n !== void 0
        }) === "needsAttention";
      return {
        presence: xn,
        status: Jn,
        needsAttention: vi,
        isBlocked: An.mcpService.isServerBlocked(xn.server),
        blockedMessage: An.mcpService.getServerBlockMessage(xn.server),
        isConnecting: $n !== void 0,
        authUrlOpened: $n?.authUrlOpened,
        isExchangingToken: $n?.isExchangingToken,
        connectProgressLabel: $n !== void 0 ? ye($n) : void 0
      };
    },
    Kt = blt(() => {
      const {
          rows: xn,
          entriesById: An
        } = at,
        Jn = new Map(),
        or = [];
      for (const $n of xn) {
        const vi = An.get($n.entryId);
        if (vi === void 0) continue;
        const no = Wt($n, An),
          oo = no.map(({
            presence: Zc,
            entry: pl
          }) => Pt(Zc, pl));
        let jo = E.getPreResolvedIconDataUri($n.server.identifier);
        jo === void 0 && (Jn.has($n.server.name) || Jn.set($n.server.name, E.getServerIcon($n.server.name)), jo = Jn.get($n.server.name));
        const qs = Ne($n),
          Ba = Ge($n),
          Fc = $n.isActiveSource ? i2a(it.snapshot, $n) : void 0,
          iu = Fc === void 0 ? void 0 : Xe(Fc.listed, Fc.member),
          gh = Fc === void 0 || iu !== void 0 ? void 0 : vUm({
            listed: Fc.listed,
            member: Fc.member,
            machineStatus: Ht(no, oo, Fc.member.identifier),
            dashboardSlotNeedsAuth: qs.some(Zc => Zc.phase === "needsAuth"),
            grant: qe(qs, Ba),
            isUpdating: it.updatingPlacementRows.has(Fc.listed.rowServerIdentifier),
            errorDetail: it.placementErrors.get(Fc.listed.rowServerIdentifier)
          }),
          Kp = t$k({
            row: $n,
            owningMcpService: vi.mcpService,
            envInfos: oo,
            reloadablePresences: no.map(({
              presence: Zc,
              entry: pl
            }) => xhm(pl.mcpService, Zc.server)),
            cloud: qs.length > 0 ? qs.map(Zc => {
              const pl = LRr(Zc.serverId, Zc.accountKey);
              return {
                state: Zc,
                isRechecking: Re.recheckingKeys.has(pl) || Re.awaitingProbeKeys.has(pl)
              };
            }) : void 0,
            cloudCatalogPending: Re.cloudCatalogPending,
            hosted: Ba.length > 0 ? Ba.map(Zc => ({
              row: Zc,
              isRefreshing: it.refreshingIdentifiers.has(Zc.serverIdentifier),
              grant: Ke(qs, Zc),
              rowKind: Fc?.listed.rowKind,
              account: n2a(qs, Zc)
            })) : void 0,
            hostedListing: Fc !== void 0,
            iconUrl: jo,
            ownerWorkspaceLabel: $n.ownerWorkspaceId === void 0 ? void 0 : H.get($n.ownerWorkspaceId),
            ownerWorkspaceMcpConfigPath: $n.ownerWorkspaceId === void 0 ? void 0 : B.get($n.ownerWorkspaceId)
          }),
          na = Be(Kp, {
            placement: gh,
            runLocally: iu
          });
        or.push(ke && et($n, vi) ? {
          ...na,
          canMoveToAccount: !0
        } : na);
      }
      for (const $n of Tt) {
        const {
            cloudSlots: vi,
            hostedRows: no
          } = Qe($n),
          oo = E.getServerIcon($n.name),
          jo = $n.enabled ? URr(it.snapshot, $n.url) : void 0,
          qs = jo === void 0 ? void 0 : Xe(jo, {}, {
            accountRow: !0
          }),
          Ba = jo?.source === "local_override" ? xe($n) : void 0,
          Fc = jo === void 0 || qs !== void 0 ? void 0 : d$k({
            listed: jo,
            dashboardSlotNeedsAuth: vi.some(gh => gh.phase === "needsAuth"),
            grant: qe(vi, no),
            isUpdating: it.updatingPlacementRows.has(jo.rowServerIdentifier),
            errorDetail: it.placementErrors.get(jo.rowServerIdentifier)
          }),
          iu = g$k({
            server: $n,
            cloud: vi.map(gh => {
              const Kp = LRr(gh.serverId, gh.accountKey);
              return {
                state: gh,
                isRechecking: Re.recheckingKeys.has(Kp) || Re.awaitingProbeKeys.has(Kp)
              };
            }),
            hosted: no.map(gh => ({
              row: gh,
              isRefreshing: it.refreshingIdentifiers.has(gh.serverIdentifier),
              grant: Ke(vi, gh),
              account: n2a(vi, gh)
            })),
            hostedListing: jo !== void 0,
            cloudCatalogPending: Re.cloudCatalogPending,
            ...(jo?.placement === "client" ? {
              clientPlacement: {
                source: jo.source
              }
            } : {}),
            ...(Ba !== void 0 ? {
              local: Ue(Ba)
            } : {}),
            runsAccountServers: lt,
            iconUrl: oo,
            manageUrl: c.getMcpDashboardUrl()
          });
        or.push(Be(iu, {
          placement: Fc,
          runLocally: qs
        }));
      }
      return or;
    }, [at, Tt, ke, Q, fe, Re.cloudSlotsByServerName, Re.recheckingKeys, Re.awaitingProbeKeys, Re.cloudCatalogPending, it.snapshot, it.refreshingIdentifiers, it.updatingPlacementRows, it.placementErrors, H, B]),
    gt = xn => {
      const {
          rows: An,
          entriesById: Jn
        } = at,
        or = An.find(vi => vi.rowId === xn);
      if (or === void 0) return;
      const $n = Jn.get(or.entryId);
      if ($n !== void 0) return {
        row: or,
        entry: $n,
        entriesById: Jn
      };
    },
    st = Rl(async xn => {
      const An = await TUk(await l.client(), xn);
      return An.kind === "added" && (TNh({
        name: An.name,
        url: xn.url
      }), oye()), An;
    }),
    tt = Rl(async xn => {
      const An = gt(xn);
      if (An === void 0 || !ke || !et(An.row, An.entry)) return;
      const {
          row: Jn,
          entry: or
        } = An,
        $n = CUk(Jn.server, uEe.CUSTOMIZE_MOVE_LOCAL);
      if ("error" in $n) {
        A.error($n.error);
        return;
      }
      const vi = Jn.displayName ?? Jn.server.name;
      if ((await u.openDialog({
        title: `Move ${vi} to your Cursor account?`,
        message: "It will run on Cursor's servers, so it works on every computer you sign in on and in cloud agents. It is removed from ~/.cursor/mcp.json, and you sign in to it once on Cursor's servers.",
        primaryButton: {
          id: "move",
          label: "Move"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        }
      })) !== "move") return;
      z("move-to-account");
      let oo;
      try {
        oo = await st($n.request);
      } catch (qs) {
        v.error("[CustomizeEditor] Moving an MCP server to the Cursor account failed", qs instanceof Error ? qs.message : String(qs)), A.error("Could not move the MCP server to your Cursor account.");
        return;
      }
      const jo = EUk(oo);
      if (!jo.removeLocal) {
        jo.severity === "error" ? A.error(jo.message) : A.info(jo.message);
        return;
      }
      try {
        await or.mcpService.removeServer(Jn.server);
      } catch (qs) {
        v.error("[CustomizeEditor] Removing a moved MCP server from mcp.json failed", qs instanceof Error ? qs.message : String(qs)), A.warn(`"${jo.accountName}" is in your Cursor account, but Cursor could not remove it from ~/.cursor/mcp.json. Remove it there so it does not run twice.`);
      }
    }),
    St = (xn, An) => s$k({
      servers: Tt,
      rowId: xn,
      action: An,
      log: v,
      metrics: x
    }),
    kt = xn => {
      oye(), g.refresh(xn, {
        fresh: !0,
        force: !0
      });
    },
    bt = async xn => {
      try {
        return (await (await a.dashboardClient()).getMcpServerUsageSummary({
          teamScope: !1,
          serverIds: [BigInt(xn)]
        })).summaries.find(or => Number(or.serverId) === xn)?.automationCount;
      } catch (An) {
        v.warn("[CustomizeEditor] Could not read the account MCP server usage; confirming without the automation count", An instanceof Error ? An.message : String(An));
        return;
      }
    },
    Bt = Rl(async xn => {
      const An = St(xn, "remove_from_account");
      if (An === void 0) return !1;
      const Jn = DUk({
        name: An.name,
        automationCount: await bt(An.id)
      });
      if ((await u.openDialog({
        title: Jn.title,
        message: Jn.message,
        primaryButton: {
          id: "remove",
          label: "Remove",
          type: "danger"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        }
      })) !== "remove") return !1;
      z("delete");
      try {
        const $n = await RUk(await l.client(), {
          serverId: An.id,
          surface: uEe.CUSTOMIZE
        });
        return A.info(PUk(An.name, $n)), kt("customize_mcp_removed"), !0;
      } catch ($n) {
        return v.error("[CustomizeEditor] Removing an MCP server from the Cursor account failed", $n instanceof Error ? $n.message : String($n)), A.error(ONa($n, `Could not remove ${An.name} from your Cursor account.`)), B4m($n) ? (kt("customize_mcp_remove_not_found"), !0) : !1;
      }
    }),
    Xt = async (xn, An) => {
      const Jn = St(xn, "toggle_enabled");
      if (Jn === void 0 || Jn.enabled === An) return;
      s.trackEvent("mcp.settings.server_toggle", {
        toggledOn: An,
        location: "customize"
      }), z("toggle");
      const or = $n => ht(vi => {
        const no = new Map(vi);
        return $n === void 0 ? no.delete(Jn.id) : no.set(Jn.id, $n), no;
      });
      or(An), await Ot.current.enqueue(Jn.id, async $n => {
        try {
          await WUk(await l.client(), {
            serverId: Jn.id,
            enabled: An,
            surface: uEe.CUSTOMIZE
          }), kt("customize_mcp_toggled");
        } catch (vi) {
          if (v.error("[CustomizeEditor] Turning an account MCP server on or off failed", vi instanceof Error ? vi.message : String(vi)), !$n()) return;
          or(void 0), A.error(ONa(vi, An ? `Could not turn on ${Jn.name}.` : `Could not turn off ${Jn.name}.`)), B4m(vi) && kt("customize_mcp_toggle_not_found");
        }
      });
    },
    [tn, ln] = von(),
    an = rUm(0),
    pn = Rl(() => {
      an.current++, ln(void 0);
    }),
    In = Rl(async xn => {
      const An = St(xn, "edit_in_account");
      if (An === void 0) return;
      const Jn = ++an.current,
        or = () => Jn === an.current;
      let $n;
      try {
        const oo = await (await a.dashboardClient()).getMcpConfig({
          teamScope: !1,
          redactSecrets: !0
        });
        $n = EUm(An, asr(oo.configJson), oo.serverMetadataByName);
      } catch (no) {
        v.error("[CustomizeEditor] Could not read the account MCP config to edit a server", no instanceof Error ? no.message : String(no));
      }
      if (!or()) return;
      if ($n === void 0) {
        A.error(`Could not read ${An.name} from your Cursor account. Try again, or edit it on cursor.com.`);
        return;
      }
      const vi = await bt(An.id);
      or() && (z("edit"), ln(LUk({
        serverId: An.id,
        name: An.name,
        stored: $n,
        automationCount: vi
      })));
    }),
    Nn = Rl(async xn => {
      const An = await $Uk(await l.client(), xn);
      if (An.kind === "updated") {
        const Jn = HUk(An);
        Jn !== void 0 && A.info(Jn), kt("customize_mcp_updated");
      }
      return An;
    }),
    Ln = (xn, An) => {
      const Jn = gt(xn);
      if (Jn !== void 0) return {
        cloudSlots: Ne(Jn.row),
        hostedRows: Ge(Jn.row)
      };
      const or = St(xn, An);
      return or === void 0 ? void 0 : Qe(or);
    },
    Ni = (xn, An) => Wt(xn.row, xn.entriesById).find(({
      presence: Jn
    }) => Jn.environmentRowId === An),
    Hi = async (xn, An) => {
      try {
        const Jn = await xn.getConfigFileUri(An);
        L.isGlass === !0 ? await o.executeCommand(gEe, {
          uri: Jn.toJSON()
        }) : await h.openEditor({
          resource: Jn,
          options: {
            pinned: !0
          }
        });
      } catch (Jn) {
        v.error("[CustomizeEditor] Failed to open MCP server config file", Jn instanceof Error ? Jn.message : String(Jn)), A.error("Could not open MCP server configuration.");
      }
    },
    Qn = Rl(async xn => {
      if (Hje(xn)) {
        z("open"), await M.open(c.getMcpDashboardUrl(), {
          openExternal: !0
        });
        return;
      }
      const An = gt(xn);
      return An !== void 0 && z("open"), Hi(An?.entry.mcpService ?? w, An?.row.server);
    }),
    Bn = Rl(async (xn, An) => {
      if (Hje(xn)) {
        z("open"), await M.open(c.getMcpDashboardUrl(), {
          openExternal: !0
        });
        return;
      }
      const Jn = gt(xn),
        or = Jn?.row.sourceServers.find($n => $n.identifier === An);
      return Jn !== void 0 && z("open"), Hi(Jn?.entry.mcpService ?? w, or ?? Jn?.row.server);
    }),
    Ti = Rl(async xn => {
      const An = St(xn, "add_to_computer");
      if (An === void 0) return;
      z("add-to-computer");
      let Jn;
      try {
        const no = await (await a.dashboardClient()).getMcpConfig({
          teamScope: !1,
          redactSecrets: !1
        });
        Jn = EUm(An, asr(no.configJson), no.serverMetadataByName);
      } catch (vi) {
        v.warn("[CustomizeEditor] Could not read the account MCP config; staging the URL only", vi instanceof Error ? vi.message : String(vi));
      }
      const or = h$k(An, Jn, Tll),
        $n = p$k(or.droppedSecrets);
      y.updateProposedServer(XUk({
        name: An.name,
        config: or.config,
        ...($n === void 0 ? {} : {
          note: $n
        })
      }));
    }),
    cr = Rl((xn, An, Jn) => {
      if (Hje(xn)) {
        Xt(xn, Jn);
        return;
      }
      const or = gt(xn);
      if (or === void 0) {
        v.error("[CustomizeEditor] MCP source toggle skipped: row not found");
        return;
      }
      const {
          row: $n,
          entry: vi
        } = or,
        no = $n.sourceServers.find(iu => iu.identifier === An);
      if (no === void 0) {
        v.error("[CustomizeEditor] MCP source toggle skipped: source server not found");
        return;
      }
      const oo = vi.mcpService,
        jo = Ge($n).length > 0 ? q9n(oo) : oo,
        qs = YNa(no),
        Ba = $n.sourceServers.filter(iu => YNa(iu) === qs && !jo.isServerBlocked(iu));
      if (Ba.length === 0) return;
      if ($n.group !== void 0 && Jn) {
        const iu = new Set($n.group.selectedServerIdentifiers),
          gh = Ba.filter(Kp => !iu.has(Kp.identifier));
        if (gh.length > 0) {
          for (const Kp of gh) iu.add(Kp.identifier);
          vi.mcpConfigService.setMCPSelection({
            groupId: $n.group.groupId,
            serverIdentifiers: Array.from(iu)
          });
        }
      }
      const Fc = Ba.filter(iu => jo.isServerEnabled(iu) !== Jn);
      if (Fc.length !== 0) {
        s.trackEvent("mcp.settings.server_toggle", {
          toggledOn: Jn,
          location: "customize"
        }), z("toggle");
        for (const iu of Fc) oo.setServerEnabled(iu, Jn);
      }
    }),
    _r = Rl(xn => {
      if (Hje(xn)) {
        const no = St(xn, "toggle_enabled");
        no !== void 0 && Xt(xn, !no.enabled);
        return;
      }
      const An = gt(xn);
      if (An === void 0) {
        v.error("[CustomizeEditor] MCP toggle skipped: row not found");
        return;
      }
      const {
          row: Jn,
          entry: or
        } = An,
        $n = Ge(Jn).length > 0 ? q9n(or.mcpService) : or.mcpService;
      if ($n.isServerBlocked(Jn.server)) return;
      const vi = Jn.isActiveSource && $n.isServerEnabled(Jn.server);
      cr(xn, Jn.server.identifier, !vi);
    }),
    Qr = (xn, An) => {
      ZES({
        serverIdentifier: An.server.identifier,
        services: {
          mcpService: xn.mcpService,
          openerService: M,
          notificationService: A,
          metricsService: x,
          analyticsService: s,
          structuredLogService: D
        },
        connectUiState: pe,
        scopeId: xn.connectScopeId,
        metricsSource: "customize_ui",
        onError: Jn => {
          v.error("[CustomizeEditor] MCP authenticate flow failed", Jn instanceof Error ? Jn.message : String(Jn)), A.error("Could not start MCP authentication.");
        }
      });
    },
    Dr = Rl(xn => {
      const An = St(xn, "authenticate");
      if (An !== void 0) {
        const oo = xe(An);
        if (oo !== void 0) {
          Qr(oo.entry, oo);
          return;
        }
        const {
            cloudSlots: jo,
            hostedRows: qs
          } = Qe(An),
          Ba = qs.find(iu => iu.status === "needsAuth");
        if (Ba !== void 0) {
          it.authenticate(Ba);
          return;
        }
        const Fc = jo.find(iu => iu.phase === "needsAuth");
        Fc !== void 0 && Re.authenticate(Fc);
        return;
      }
      const Jn = gt(xn);
      if (Jn === void 0) return;
      const or = Ge(Jn.row);
      if (or.length > 0) {
        const oo = or.find(jo => jo.status === "needsAuth") ?? or[0];
        it.authenticate(oo);
        return;
      }
      const $n = Wt(Jn.row, Jn.entriesById),
        vi = $n.find(({
          presence: oo,
          entry: jo
        }) => Pt(oo, jo).needsAttention);
      if (vi !== void 0) {
        Qr(vi.entry, vi.presence);
        return;
      }
      const no = Ne(Jn.row).find(oo => oo.phase === "needsAuth" && oo.authUrl !== void 0);
      if (no !== void 0) {
        Re.authenticate(no);
        return;
      }
      $n[0] !== void 0 && Qr($n[0].entry, $n[0].presence);
    }),
    si = Rl(async (xn, An) => {
      if (c2a(An)) {
        const vi = rt(xn, "authenticate");
        vi !== void 0 && Qr(vi.entry, vi);
        return;
      }
      const Jn = Ln(xn, "authenticate");
      if (Jn === void 0) return;
      if (zJn(An)) {
        const vi = dt(Jn.hostedRows, An);
        vi !== void 0 && (await it.authenticate(vi));
        return;
      }
      if (DRr(An)) {
        const vi = je(Jn.cloudSlots, An);
        vi !== void 0 && (await Re.authenticate(vi));
        return;
      }
      const or = gt(xn);
      if (or === void 0) return;
      const $n = Ni(or, An);
      $n !== void 0 && Qr($n.entry, $n.presence);
    }),
    Pr = (xn, An) => {
      JES({
        serverIdentifier: An.server.identifier,
        mcpService: xn.mcpService,
        connectUiState: pe,
        scopeId: xn.connectScopeId
      });
    },
    Tr = Rl(xn => {
      if (Hje(xn)) {
        const Jn = rt(xn, "authenticate");
        Jn !== void 0 && Pr(Jn.entry, Jn);
        return;
      }
      const An = gt(xn);
      if (An !== void 0) for (const {
        presence: Jn,
        entry: or
      } of Wt(An.row, An.entriesById)) pe.isActive(Ce(or, Jn)) && Pr(or, Jn);
    }),
    wr = Rl((xn, An) => {
      if (c2a(An)) {
        const $n = rt(xn, "authenticate");
        $n !== void 0 && Pr($n.entry, $n);
        return;
      }
      const Jn = gt(xn);
      if (Jn === void 0) return;
      const or = Ni(Jn, An);
      or !== void 0 && Pr(or.entry, or.presence);
    }),
    gs = (xn, An) => eIS(xn.mcpService, An.server, {
      onError: Jn => {
        v.error("[CustomizeEditor] MCP logout failed", Jn instanceof Error ? Jn.message : String(Jn)), A.error("Could not log out of MCP server.");
      }
    }),
    Er = Rl(xn => {
      const An = gt(xn),
        Jn = An === void 0 ? rt(xn, "logout") : void 0;
      if (Jn !== void 0) {
        gs(Jn.entry, Jn);
        return;
      }
      const or = Ln(xn, "logout");
      if (or === void 0) return;
      const $n = An === void 0 ? [] : Wt(An.row, An.entriesById).map(({
          presence: no,
          entry: oo
        }) => gs(oo, no)),
        vi = P7k(or);
      for (const no of vi.cloudSlots) $n.push(Re.logout(no));
      for (const no of vi.hostedRows) $n.push(it.logout(no));
      Promise.all($n);
    }),
    so = Rl(xn => {
      if (Hje(xn)) {
        const $n = rt(xn, "retry");
        $n !== void 0 && HRo({
          server: $n.server,
          mcpService: $n.entry.mcpService,
          instantiationService: t.instantiationService,
          commandService: o,
          isGlass: L.isGlass === !0,
          workspaceId: $n.entry.workspaceId,
          glassRevealAsTab: !0
        });
        return;
      }
      const An = gt(xn);
      if (An === void 0) {
        v.error("[CustomizeEditor] MCP show output skipped: row not found");
        return;
      }
      const Jn = Wt(An.row, An.entriesById),
        or = Jn.find(({
          presence: $n,
          entry: vi
        }) => vi.mcpService.statusCache()[$n.server.identifier]?.type === "error") ?? Jn.find(({
          entry: $n
        }) => $n.entryId === An.row.entryId) ?? Jn[0];
      or !== void 0 && HRo({
        server: or.presence.server,
        mcpService: or.entry.mcpService,
        instantiationService: t.instantiationService,
        commandService: o,
        isGlass: L.isGlass === !0,
        workspaceId: or.entry.workspaceId,
        glassRevealAsTab: !0
      });
    }),
    ss = Rl(async (xn, An) => {
      if (c2a(An)) {
        const vi = rt(xn, "logout");
        vi !== void 0 && (await gs(vi.entry, vi));
        return;
      }
      const Jn = Ln(xn, "logout");
      if (Jn === void 0) return;
      if (zJn(An)) {
        const vi = dt(Jn.hostedRows, An);
        vi !== void 0 && (await it.logout(vi));
        return;
      }
      if (DRr(An)) {
        const vi = je(Jn.cloudSlots, An);
        vi !== void 0 && (await Re.logout(vi));
        return;
      }
      const or = gt(xn);
      if (or === void 0) return;
      const $n = Ni(or, An);
      $n !== void 0 && (await gs($n.entry, $n.presence));
    }),
    ra = Rl((xn, An) => {
      const Jn = Ln(xn, "retry");
      if (Jn === void 0) return;
      if (zJn(An)) {
        const $n = dt(Jn.hostedRows, An);
        $n !== void 0 && (z("retry"), it.retry($n));
        return;
      }
      if (!DRr(An)) return;
      const or = je(Jn.cloudSlots, An);
      or !== void 0 && (z("retry"), Re.retry(or));
    }),
    Vo = Rl((xn, An) => {
      const Jn = gt(xn);
      if (Jn === void 0) {
        const jo = rt(xn, "toggle_enabled");
        jo !== void 0 && (z("toggle", {
          primitiveKind: "tool"
        }), Ahm(jo.entry.mcpService, jo.server, An, {
          openConfigFile: () => {}
        }));
        return;
      }
      const {
        row: or,
        entry: $n
      } = Jn;
      z("toggle", {
        primitiveKind: "tool"
      });
      const vi = Ge(or),
        oo = (vi.find(jo => jo.accountLabel === "default") ?? vi[0])?.tools.find(jo => jo.name === An)?.annotations;
      Ahm($n.mcpService, or.server, An, {
        annotations: oo,
        openConfigFile: jo => {
          Hi($n.mcpService, jo);
        }
      });
    }),
    li = Rl((xn, An, Jn) => {
      const or = gt(xn),
        $n = or === void 0 ? rt(xn, "toggle_enabled") : {
          entry: or.entry,
          server: or.row.server
        };
      $n !== void 0 && (z("toggle", {
        primitiveKind: "tool"
      }), $n.entry.mcpService.setUserToolGroupPolicy($n.server, An, Jn));
    }),
    gr = Rl(xn => {
      const An = gt(xn),
        Jn = An === void 0 ? rt(xn, "retry") : void 0,
        or = An !== void 0 ? Wt(An.row, An.entriesById) : Jn !== void 0 ? [{
          presence: Jn,
          entry: Jn.entry
        }] : [];
      if (An === void 0 && Jn === void 0) return;
      const $n = or.filter(({
        presence: no,
        entry: oo
      }) => xhm(oo.mcpService, no.server));
      if ($n.length === 0) {
        A.warn("Enable this MCP server before reloading it.");
        return;
      }
      s.trackEvent("mcp.settings.server_reload", {
        location: "customize"
      }), z("reload");
      const vi = An === void 0 ? [] : Ne(An.row);
      for (const no of new Set(vi.map(oo => oo.serverId))) Re.refreshServer(no);
      for (const {
        presence: no,
        entry: oo
      } of $n) tIS(oo.mcpService, no.server, {
        onDisabled: () => {
          A.warn("Enable this MCP server before reloading it.");
        },
        onError: jo => {
          v.error("[CustomizeEditor] MCP reload failed", jo instanceof Error ? jo.message : String(jo)), A.error("Could not reload MCP server.");
        }
      });
    }),
    es = Rl((xn, An) => {
      const Jn = Ln(xn, "add_account")?.cloudSlots[0];
      Jn === void 0 || !Jn.canAddAccount || Re.addAccount(Jn, An);
    }),
    Ra = ({
      rowId: xn,
      environmentId: An,
      action: Jn
    }) => {
      const or = Ln(xn, Jn);
      if (or === void 0) return;
      if (zJn(An)) {
        const vi = dt(or.hostedRows, An),
          no = vi === void 0 ? void 0 : n2a(or.cloudSlots, vi);
        return no === void 0 ? void 0 : {
          cloudSlot: no,
          hosted: vi
        };
      }
      const $n = je(or.cloudSlots, An);
      return $n === void 0 ? void 0 : {
        cloudSlot: $n,
        hosted: void 0
      };
    },
    _c = Rl(async (xn, An) => {
      const Jn = Ra({
        rowId: xn,
        environmentId: An,
        action: "remove_account"
      });
      if (Jn === void 0) return;
      const {
        cloudSlot: or,
        hosted: $n
      } = Jn;
      QNa({
        canAddAccount: or.canAddAccount
      }) && (await Re.removeAccount(or), $n !== void 0 && (await it.retry($n)));
    }),
    ji = Rl(async (xn, An, Jn) => {
      const or = Ra({
        rowId: xn,
        environmentId: An,
        action: "rename_account"
      });
      if (or === void 0) return;
      const {
        cloudSlot: $n,
        hosted: vi
      } = or;
      JNa({
        canAddAccount: $n.canAddAccount
      }) && (await Re.renameAccount($n, Jn), vi !== void 0 && (await it.retry(vi)));
    }),
    hr = xn => {
      const An = gt(xn);
      return An === void 0 ? void 0 : i2a(it.snapshot, An.row);
    },
    Gi = (xn, An) => {
      if (Hje(xn)) {
        const $n = St(xn, An),
          vi = $n === void 0 ? void 0 : URr(it.snapshot, $n.url);
        return $n === void 0 || vi === void 0 ? void 0 : {
          listed: vi,
          serverName: $n.name,
          hasLocalEntry: !1
        };
      }
      const Jn = gt(xn),
        or = Jn === void 0 ? void 0 : i2a(it.snapshot, Jn.row);
      return Jn === void 0 || or === void 0 ? void 0 : {
        listed: or.listed,
        serverName: Jn.row.displayName ?? Jn.row.server.name,
        hasLocalEntry: !0
      };
    },
    bs = async (xn, An) => {
      const Jn = Gi(xn, "set_placement");
      Jn !== void 0 && (await it.setPlacement(Jn.listed, An, {
        serverName: Jn.serverName,
        hasLocalEntry: Jn.hasLocalEntry,
        onConfirmed: () => z("toggle")
      }));
    },
    qo = Rl((xn, An) => bs(xn, An)),
    Fa = Rl(xn => bs(xn, "undecided")),
    ta = Rl(async (xn, An) => {
      const Jn = Gi(xn, "set_placement");
      Jn !== void 0 && (z("toggle"), await it.setRunLocally(Jn.listed, An));
    }),
    Ss = Rl(async xn => {
      const An = Gi(xn, "sign_in_on_server");
      An !== void 0 && (await it.signInOnServer(An.listed));
    }),
    la = Rl(async xn => {
      const An = gt(xn),
        Jn = hr(xn);
      An === void 0 || Jn === void 0 || (z("open"), await Hi(An.entry.mcpService, Jn.member));
    });
  return {
    mcpManageServers: Kt,
    isMcpInitialized: de,
    accountMcpEnabled: ke,
    addAccountMcpServer: st,
    moveMcpServerToAccount: tt,
    removeAccountMcpServer: Bt,
    editAccountMcpServer: In,
    accountMcpEditTarget: tn,
    closeAccountMcpEdit: pn,
    updateAccountMcpServer: Nn,
    openMcpServerConfig: Qn,
    authenticateMcpServer: Dr,
    cancelMcpAuth: Tr,
    logoutMcpServer: Er,
    showMcpOutput: so,
    reloadMcpServer: gr,
    toggleMcpTool: Vo,
    setMcpToolGroupPolicy: li,
    toggleMcpServerEnabled: _r,
    addAccountMcpServerToComputer: Ti,
    openMcpServerSource: Bn,
    toggleMcpServerSource: cr,
    authenticateMcpEnvironment: si,
    cancelMcpAuthEnvironment: wr,
    logoutMcpEnvironment: ss,
    retryMcpEnvironment: ra,
    addCloudMcpAccount: es,
    removeCloudMcpAccount: _c,
    renameCloudMcpAccount: ji,
    setMcpPlacement: qo,
    resetMcpPlacement: Fa,
    setMcpRunLocally: ta,
    signInMcpOnServer: Ss,
    openMcpPlacementDeclaration: la
  };
}