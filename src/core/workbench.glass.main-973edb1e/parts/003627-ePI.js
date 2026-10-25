function ePI(t) {
  const {
      services: e,
      isGlass: n,
      selectedProjects: i,
      workspaceTargets: r
    } = t,
    {
      analyticsService: s,
      commandService: o,
      cursorAuthenticationService: a,
      cursorCredsService: l,
      mcpToolServiceClient: c,
      prettyDialogService: u,
      editorService: d,
      experimentService: h,
      hostedMcpPlacementService: p,
      labelService: f,
      logService: g,
      mcpConfigService: _,
      mcpInstallationService: b,
      mcpService: y,
      mcpWellKnownDetectionService: S,
      metricsService: k,
      notificationService: w,
      openerService: T,
      structuredLogService: I,
      workbenchEnvironmentService: A,
      workspaceContextService: P
    } = e,
    M = () => P.getWorkspace().id,
    {
      workspaceLabelById: N,
      workspaceMcpConfigPathById: O
    } = _Nt(() => wRI(r, on => f.getUriLabel(on)), [r, f]),
    U = _Nt(() => CRI({
      folders: P.getWorkspace().folders,
      workspaceTargets: r,
      folderToKey: on => y.folderToKey(on)
    }), [P, r, y]),
    {
      isVisibleServer: j
    } = _Nt(() => UGk(n), [n]),
    $ = on => j(on) && on.accountManaged !== "user",
    H = su((on, Xt) => {
      s.trackEvent("primitive.manage_action", {
        location: "customize",
        primitiveKind: Xt?.primitiveKind ?? "mcp",
        action: on
      });
    }),
    [W, z] = $$n(0),
    [K, G] = $$n(0),
    [Y, Q] = $$n(0),
    X = su((on, Xt) => [on.onDidInitialize(() => z(vn => vn + 1)), on.onSettingsChanged(() => G(vn => vn + 1)), on.onDidChangeServerStatus(() => Q(vn => vn + 1)), on.onDidChangeMcpSnapshots(() => G(vn => vn + 1)), Xt.onDidChangeSelection(() => G(vn => vn + 1))]),
    ee = su(on => y2I(on, on !== void 0 ? f.getHostLabel(Mt.vscodeRemote, on) : void 0)),
    {
      serviceEntries: te,
      workspaceEntriesVersion: ie,
      getManagedEntries: re
    } = J2I({
      services: e,
      isGlass: n,
      workspaceTargets: r,
      selectedProjects: i,
      subscribeEntryEvents: X,
      environmentForAuthority: ee
    });
  Yeu(() => {
    const on = S.onDidResolveIcons(() => Q(Xt => Xt + 1));
    return () => on.dispose();
  }, [S]);
  const se = on => on.isInitialized() || on.allServers().length > 0,
    oe = _Nt(() => {
      if (!se(y)) return !1;
      if (!n || i.length === 0 || i.every(on => on.id === M())) return !0;
      for (const on of i) {
        if (on.id === M()) continue;
        const Xt = re().get(on.id);
        if (Xt === void 0) return !1;
        if (!Xt.failed && (Xt.entry === void 0 || !se(Xt.entry.mcpService))) return !1;
      }
      return !0;
    }, [W, K, ie, n, i]),
    le = _Nt(() => new nvv(), []),
    [ce, ae] = $$n(0);
  Yeu(() => {
    const on = le.subscribeToAnyChange(() => ae(Xt => Xt + 1));
    return () => {
      on(), le.dispose();
    };
  }, [le]);
  const de = (on, Xt) => QAs({
      scopeId: on.connectScopeId,
      serverIdentifier: Xt.server.identifier
    }),
    ue = on => TEf({
      status: void 0,
      isConnecting: !0,
      isExchangingToken: on.isExchangingToken,
      authUrlOpened: on.authUrlOpened
    }),
    pe = bMv(h, "mcp_customize_add_server", !0),
    me = z2I({
      services: e,
      isGlass: n,
      enabled: n || pe
    }),
    fe = on => VRI(me.cloudSlotsByServerName.get(on.server.name.trim().toLowerCase()) ?? []),
    be = (on, Xt) => {
      const vn = on.find(Hn => gQ(Hn.accountKey) === gQ(Xt.accountLabel));
      return vn !== void 0 && vn.phase === "online" ? {
        hasValidToken: vn.hasValidToken
      } : void 0;
    },
    ge = (on, Xt) => {
      const vn = Xt.map(Hn => be(on, Hn)).filter(Hn => Hn !== void 0);
      return vn.length === 0 ? void 0 : {
        hasValidToken: vn.some(Hn => Hn.hasValidToken)
      };
    },
    _e = (on, Xt) => {
      if (!$Zs(Xt)) return;
      const vn = $RI(Xt);
      return on.find(Hn => Hn.accountKey === vn);
    },
    Ee = Q2I({
      services: e,
      isGlass: n
    }),
    ye = on => n2I(Ee.snapshot, on),
    Te = (on, Xt, vn = {}) => pe && g2I(on) ? v2I({
      listed: on,
      member: Xt,
      ...(vn.accountRow === !0 ? {
        accountRow: !0
      } : {}),
      isUpdating: Ee.updatingPlacementRows.has(on.rowServerIdentifier),
      errorDetail: Ee.placementErrors.get(on.rowServerIdentifier)
    }) : void 0,
    Ce = (on, Xt) => ({
      ...on,
      ...(Xt.placement === void 0 ? {} : {
        placement: Xt.placement
      }),
      ...(Xt.runLocally === void 0 ? {} : {
        runLocally: Xt.runLocally,
        runsLocallyByOverride: Xt.runLocally.state === "override"
      }),
      ...(pe ? {
        compactEnvironments: !0
      } : {})
    }),
    De = (on, Xt) => {
      const vn = t2I(Xt);
      if (vn !== void 0) return on.find(Hn => Hn.serverIdentifier === vn);
    },
    Re = (on, Xt) => on.scope === "user" && on.isActiveSource && Xt.isPrimary && !Xt.isRemoteWorkspaceEntry && on.server.type === "streamableHttp" && on.server.placement === void 0 && $pe(on.server) === "user",
    Me = on => ({
      cloudSlots: (me.cloudSlotsByServerName.get(on.name.trim().toLowerCase()) ?? []).filter(Xt => Xt.serverId === on.id),
      hostedRows: l2I(Ee.snapshot, on.url)
    }),
    Fe = A.remoteAuthority === void 0,
    we = on => {
      const Xt = KZs(Ee.snapshot, on.url),
        vn = te.find(Bn => Bn.isPrimary),
        Rn = Fe && on.enabled && Xt?.placement === "client" && Xt.source === "local_override" ? vn?.mcpService.allServers().find(Bn => Bn.accountManaged === "user" && Bn.identifier === Xt.rowServerIdentifier) : void 0;
      return vn === void 0 || Rn === void 0 ? void 0 : {
        entry: vn,
        server: Rn
      };
    },
    $e = (on, Xt) => {
      const vn = lt(on, Xt);
      return vn === void 0 ? void 0 : we(vn);
    },
    Le = on => {
      const {
          entry: Xt,
          server: vn
        } = on,
        Hn = Xt.mcpService,
        Rn = QAs({
          scopeId: Xt.connectScopeId,
          serverIdentifier: vn.identifier
        }),
        Bn = le.isActive(Rn) ? le.getState(Rn) : void 0,
        {
          tools: Hi,
          reads: vi,
          writes: nr
        } = ctu(Hn, vn, Hn.toolsCache()[vn.identifier] ?? []);
      return {
        status: Hn.statusCache()[vn.identifier] ?? c4b,
        ...(Bn !== void 0 ? {
          connectProgressLabel: ue(Bn),
          authUrlOpened: Bn.authUrlOpened,
          isExchangingToken: Bn.isExchangingToken
        } : {}),
        tools: Hi,
        toolGroups: {
          reads: vi,
          writes: nr
        },
        toolGroupPolicy: Hn.getUserToolGroupPolicy(vn)
      };
    },
    qe = bMv(h, "dedupe_mcp_servers", !0),
    Ue = _Nt(() => {
      const on = te,
        Xt = on.map(Hn => ({
          entryId: Hn.entryId,
          workspaceId: Hn.workspaceId,
          ...(Hn.isPrimary ? {
            projectOwnerWorkspaceIdByProjectPath: U
          } : {}),
          environment: Hn.environment,
          isPrimary: Hn.isPrimary,
          isRemoteWorkspaceEntry: Hn.isRemoteWorkspaceEntry,
          dedupeGroups: ORI({
            mcpDedupeEnabled: qe,
            mcpConfigService: Hn.mcpConfigService
          }),
          effectiveServers: Hn.mcpService.allServers()
        }));
      return {
        rows: E2I({
          entries: Xt,
          isManageableServer: $,
          isVisibleServer: j
        }),
        entriesById: new Map(on.map(Hn => [Hn.entryId, Hn]))
      };
    }, [te, W, K, qe, U]),
    [Pe, Oe] = $$n(() => new Map()),
    Je = PFb(new _AI());
  Yeu(() => {
    Oe(on => {
      const Xt = [...on].filter(([Hn, Rn]) => me.accountServers.some(Bn => Bn.id === Hn && Bn.enabled === Rn));
      if (Xt.length === 0) return on;
      const vn = new Map(on);
      for (const [Hn] of Xt) vn.delete(Hn);
      return vn;
    });
  }, [me.accountServers]);
  const it = _Nt(() => pe ? P2I(me.accountServers, Ue.rows).map(on => {
      const Xt = Pe.get(on.id);
      return Xt === void 0 ? on : {
        ...on,
        enabled: Xt
      };
    }) : [], [pe, me.accountServers, Ue, Pe]),
    rt = (on, Xt) => {
      const vn = [];
      for (const Hn of on.environments) {
        const Rn = Xt.get(Hn.entryId);
        Rn !== void 0 && vn.push({
          presence: Hn,
          entry: Rn
        });
      }
      return vn;
    },
    Ke = (on, Xt, vn) => {
      const Hn = on.flatMap(({
          presence: Hi
        }, vi) => Hi.server.identifier === vn ? [vi] : []),
        Bn = Hn.find(Hi => on[Hi].presence.environment.kind === "local") ?? (Hn.length === 1 ? Hn[0] : void 0);
      return Bn === void 0 ? void 0 : Xt[Bn]?.status.type;
    },
    nt = (on, Xt) => {
      const vn = Xt.mcpService.statusCache()[on.server.identifier] ?? c4b,
        Hn = de(Xt, on),
        Rn = le.isActive(Hn) ? le.getState(Hn) : void 0,
        Bn = G2I(on.server, {
          statusCache: () => Xt.mcpService.statusCache(),
          isServerBlocked: Hi => Xt.mcpService.isServerBlocked(Hi),
          isConnectFlowActive: () => Rn !== void 0
        }) === "needsAttention";
      return {
        presence: on,
        status: vn,
        needsAttention: Bn,
        isBlocked: Xt.mcpService.isServerBlocked(on.server),
        blockedMessage: Xt.mcpService.getServerBlockMessage(on.server),
        isConnecting: Rn !== void 0,
        authUrlOpened: Rn?.authUrlOpened,
        isExchangingToken: Rn?.isExchangingToken,
        connectProgressLabel: Rn !== void 0 ? ue(Rn) : void 0
      };
    },
    ze = _Nt(() => {
      const {
          rows: on,
          entriesById: Xt
        } = Ue,
        vn = new Map(),
        Hn = [];
      for (const Rn of on) {
        const Bn = Xt.get(Rn.entryId);
        if (Bn === void 0) continue;
        const Hi = rt(Rn, Xt),
          vi = Hi.map(({
            presence: gs,
            entry: zs
          }) => nt(gs, zs));
        let nr = S.getPreResolvedIconDataUri(Rn.server.identifier);
        nr === void 0 && (vn.has(Rn.server.name) || vn.set(Rn.server.name, S.getServerIcon(Rn.server.name)), nr = vn.get(Rn.server.name));
        const $i = fe(Rn),
          mi = ye(Rn),
          _r = Rn.isActiveSource ? otu(Ee.snapshot, Rn) : void 0,
          rs = _r === void 0 ? void 0 : Te(_r.listed, _r.member),
          As = _r === void 0 || rs !== void 0 ? void 0 : GFb({
            listed: _r.listed,
            member: _r.member,
            machineStatus: Ke(Hi, vi, _r.member.identifier),
            dashboardSlotNeedsAuth: $i.some(gs => gs.phase === "needsAuth"),
            grant: ge($i, mi),
            isUpdating: Ee.updatingPlacementRows.has(_r.listed.rowServerIdentifier),
            errorDetail: Ee.placementErrors.get(_r.listed.rowServerIdentifier)
          }),
          Wr = A2I({
            row: Rn,
            owningMcpService: Bn.mcpService,
            envInfos: vi,
            reloadablePresences: Hi.map(({
              presence: gs,
              entry: zs
            }) => ovv(zs.mcpService, gs.server)),
            cloud: $i.length > 0 ? $i.map(gs => {
              const zs = WZs(gs.serverId, gs.accountKey);
              return {
                state: gs,
                isRechecking: me.recheckingKeys.has(zs) || me.awaitingProbeKeys.has(zs)
              };
            }) : void 0,
            cloudCatalogPending: me.cloudCatalogPending,
            hosted: mi.length > 0 ? mi.map(gs => ({
              row: gs,
              isRefreshing: Ee.refreshingIdentifiers.has(gs.serverIdentifier),
              grant: be($i, gs),
              rowKind: _r?.listed.rowKind,
              account: stu($i, gs)
            })) : void 0,
            hostedListing: _r !== void 0,
            iconUrl: nr,
            ownerWorkspaceLabel: Rn.ownerWorkspaceId === void 0 ? void 0 : N.get(Rn.ownerWorkspaceId),
            ownerWorkspaceMcpConfigPath: Rn.ownerWorkspaceId === void 0 ? void 0 : O.get(Rn.ownerWorkspaceId)
          }),
          Ji = Ce(Wr, {
            placement: As,
            runLocally: rs
          });
        Hn.push(pe && Re(Rn, Bn) ? {
          ...Ji,
          canMoveToAccount: !0
        } : Ji);
      }
      for (const Rn of it) {
        const {
            cloudSlots: Bn,
            hostedRows: Hi
          } = Me(Rn),
          vi = S.getServerIcon(Rn.name),
          nr = Rn.enabled ? KZs(Ee.snapshot, Rn.url) : void 0,
          $i = nr === void 0 ? void 0 : Te(nr, {}, {
            accountRow: !0
          }),
          mi = nr?.source === "local_override" ? we(Rn) : void 0,
          _r = nr === void 0 || $i !== void 0 ? void 0 : U2I({
            listed: nr,
            dashboardSlotNeedsAuth: Bn.some(As => As.phase === "needsAuth"),
            grant: ge(Bn, Hi),
            isUpdating: Ee.updatingPlacementRows.has(nr.rowServerIdentifier),
            errorDetail: Ee.placementErrors.get(nr.rowServerIdentifier)
          }),
          rs = W2I({
            server: Rn,
            cloud: Bn.map(As => {
              const Wr = WZs(As.serverId, As.accountKey);
              return {
                state: As,
                isRechecking: me.recheckingKeys.has(Wr) || me.awaitingProbeKeys.has(Wr)
              };
            }),
            hosted: Hi.map(As => ({
              row: As,
              isRefreshing: Ee.refreshingIdentifiers.has(As.serverIdentifier),
              grant: be(Bn, As),
              account: stu(Bn, As)
            })),
            hostedListing: nr !== void 0,
            cloudCatalogPending: me.cloudCatalogPending,
            ...(nr?.placement === "client" ? {
              clientPlacement: {
                source: nr.source
              }
            } : {}),
            ...(mi !== void 0 ? {
              local: Le(mi)
            } : {}),
            runsAccountServers: Fe,
            iconUrl: vi,
            manageUrl: l.getMcpDashboardUrl()
          });
        Hn.push(Ce(rs, {
          placement: _r,
          runLocally: $i
        }));
      }
      return Hn;
    }, [Ue, it, pe, Y, ce, me.cloudSlotsByServerName, me.recheckingKeys, me.awaitingProbeKeys, me.cloudCatalogPending, Ee.snapshot, Ee.refreshingIdentifiers, Ee.updatingPlacementRows, Ee.placementErrors, N, O]),
    ct = on => {
      const {
          rows: Xt,
          entriesById: vn
        } = Ue,
        Hn = Xt.find(Bn => Bn.rowId === on);
      if (Hn === void 0) return;
      const Rn = vn.get(Hn.entryId);
      if (Rn !== void 0) return {
        row: Hn,
        entry: Rn,
        entriesById: vn
      };
    },
    ht = su(async on => {
      const Xt = await eAI(await c.client(), on);
      return Xt.kind === "added" && (TAf({
        name: Xt.name,
        url: on.url
      }), QPe()), Xt;
    }),
    xe = su(async on => {
      const Xt = ct(on);
      if (Xt === void 0 || !pe || !Re(Xt.row, Xt.entry)) return;
      const {
          row: vn,
          entry: Hn
        } = Xt,
        Rn = JxI(vn.server, M4e.CUSTOMIZE_MOVE_LOCAL);
      if ("error" in Rn) {
        w.error(Rn.error);
        return;
      }
      const Bn = vn.displayName ?? vn.server.name;
      if ((await u.openDialog({
        title: `Move ${Bn} to your Cursor account?`,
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
      H("move-to-account");
      let vi;
      try {
        vi = await ht(Rn.request);
      } catch ($i) {
        g.error("[CustomizeEditor] Moving an MCP server to the Cursor account failed", $i instanceof Error ? $i.message : String($i)), w.error("Could not move the MCP server to your Cursor account.");
        return;
      }
      const nr = tAI(vi);
      if (!nr.removeLocal) {
        nr.severity === "error" ? w.error(nr.message) : w.info(nr.message);
        return;
      }
      try {
        await Hn.mcpService.removeServer(vn.server);
      } catch ($i) {
        g.error("[CustomizeEditor] Removing a moved MCP server from mcp.json failed", $i instanceof Error ? $i.message : String($i)), w.warn(`"${nr.accountName}" is in your Cursor account, but Cursor could not remove it from ~/.cursor/mcp.json. Remove it there so it does not run twice.`);
      }
    }),
    lt = (on, Xt) => D2I({
      servers: it,
      rowId: on,
      action: Xt,
      log: g,
      metrics: k
    }),
    He = on => {
      QPe(), p.refresh(on, {
        fresh: !0,
        force: !0
      });
    },
    Ne = async on => {
      try {
        return (await (await a.dashboardClient()).getMcpServerUsageSummary({
          teamScope: !1,
          serverIds: [BigInt(on)]
        })).summaries.find(Hn => Number(Hn.serverId) === on)?.automationCount;
      } catch (Xt) {
        g.warn("[CustomizeEditor] Could not read the account MCP server usage; confirming without the automation count", Xt instanceof Error ? Xt.message : String(Xt));
        return;
      }
    },
    tt = su(async on => {
      const Xt = lt(on, "remove_from_account");
      if (Xt === void 0) return !1;
      const vn = aAI({
        name: Xt.name,
        automationCount: await Ne(Xt.id)
      });
      if ((await u.openDialog({
        title: vn.title,
        message: vn.message,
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
      H("delete");
      try {
        const Rn = await sAI(await c.client(), {
          serverId: Xt.id,
          surface: M4e.CUSTOMIZE
        });
        return w.info(lAI(Xt.name, Rn)), He("customize_mcp_removed"), !0;
      } catch (Rn) {
        return g.error("[CustomizeEditor] Removing an MCP server from the Cursor account failed", Rn instanceof Error ? Rn.message : String(Rn)), w.error(Ueu(Rn, `Could not remove ${Xt.name} from your Cursor account.`)), uFb(Rn) ? (He("customize_mcp_remove_not_found"), !0) : !1;
      }
    }),
    ot = async (on, Xt) => {
      const vn = lt(on, "toggle_enabled");
      if (vn === void 0 || vn.enabled === Xt) return;
      s.trackEvent("mcp.settings.server_toggle", {
        toggledOn: Xt,
        location: "customize"
      }), H("toggle");
      const Hn = Rn => Oe(Bn => {
        const Hi = new Map(Bn);
        return Rn === void 0 ? Hi.delete(vn.id) : Hi.set(vn.id, Rn), Hi;
      });
      Hn(Xt), await Je.current.enqueue(vn.id, async Rn => {
        try {
          await vAI(await c.client(), {
            serverId: vn.id,
            enabled: Xt,
            surface: M4e.CUSTOMIZE
          }), He("customize_mcp_toggled");
        } catch (Bn) {
          if (g.error("[CustomizeEditor] Turning an account MCP server on or off failed", Bn instanceof Error ? Bn.message : String(Bn)), !Rn()) return;
          Hn(void 0), w.error(Ueu(Bn, Xt ? `Could not turn on ${vn.name}.` : `Could not turn off ${vn.name}.`)), uFb(Bn) && He("customize_mcp_toggle_not_found");
        }
      });
    },
    [gt, pt] = $$n(),
    mt = PFb(0),
    bt = su(() => {
      mt.current++, pt(void 0);
    }),
    It = su(async on => {
      const Xt = lt(on, "edit_in_account");
      if (Xt === void 0) return;
      const vn = ++mt.current,
        Hn = () => vn === mt.current;
      let Rn;
      try {
        const vi = await (await a.dashboardClient()).getMcpConfig({
          teamScope: !1,
          redactSecrets: !0
        });
        Rn = JFb(Xt, lps(vi.configJson), vi.serverMetadataByName);
      } catch (Hi) {
        g.error("[CustomizeEditor] Could not read the account MCP config to edit a server", Hi instanceof Error ? Hi.message : String(Hi));
      }
      if (!Hn()) return;
      if (Rn === void 0) {
        w.error(`Could not read ${Xt.name} from your Cursor account. Try again, or edit it on cursor.com.`);
        return;
      }
      const Bn = await Ne(Xt.id);
      Hn() && (H("edit"), pt(cAI({
        serverId: Xt.id,
        name: Xt.name,
        stored: Rn,
        automationCount: Bn
      })));
    }),
    Et = su(async on => {
      const Xt = await fAI(await c.client(), on);
      if (Xt.kind === "updated") {
        const vn = gAI(Xt);
        vn !== void 0 && w.info(vn), He("customize_mcp_updated");
      }
      return Xt;
    }),
    Tt = (on, Xt) => {
      const vn = ct(on);
      if (vn !== void 0) return {
        cloudSlots: fe(vn.row),
        hostedRows: ye(vn.row)
      };
      const Hn = lt(on, Xt);
      return Hn === void 0 ? void 0 : Me(Hn);
    },
    Gt = (on, Xt) => rt(on.row, on.entriesById).find(({
      presence: vn
    }) => vn.environmentRowId === Xt),
    jt = async (on, Xt) => {
      try {
        const vn = await on.getConfigFileUri(Xt);
        A.isGlass === !0 ? await o.executeCommand(Wbe, {
          uri: vn.toJSON()
        }) : await d.openEditor({
          resource: vn,
          options: {
            pinned: !0
          }
        });
      } catch (vn) {
        g.error("[CustomizeEditor] Failed to open MCP server config file", vn instanceof Error ? vn.message : String(vn)), w.error("Could not open MCP server configuration.");
      }
    },
    Ft = su(async on => {
      if (xmt(on)) {
        H("open"), await T.open(l.getMcpDashboardUrl(), {
          openExternal: !0
        });
        return;
      }
      const Xt = ct(on);
      return Xt !== void 0 && H("open"), jt(Xt?.entry.mcpService ?? y, Xt?.row.server);
    }),
    Wt = su(async (on, Xt) => {
      if (xmt(on)) {
        H("open"), await T.open(l.getMcpDashboardUrl(), {
          openExternal: !0
        });
        return;
      }
      const vn = ct(on),
        Hn = vn?.row.sourceServers.find(Rn => Rn.identifier === Xt);
      return vn !== void 0 && H("open"), jt(vn?.entry.mcpService ?? y, Hn ?? vn?.row.server);
    }),
    nn = su(async on => {
      const Xt = lt(on, "add_to_computer");
      if (Xt === void 0) return;
      H("add-to-computer");
      let vn;
      try {
        const Hi = await (await a.dashboardClient()).getMcpConfig({
          teamScope: !1,
          redactSecrets: !1
        });
        vn = JFb(Xt, lps(Hi.configJson), Hi.serverMetadataByName);
      } catch (Bn) {
        g.warn("[CustomizeEditor] Could not read the account MCP config; staging the URL only", Bn instanceof Error ? Bn.message : String(Bn));
      }
      const Hn = j2I(Xt, vn, Kyd),
        Rn = $2I(Hn.droppedSecrets);
      b.updateProposedServer(TAI({
        name: Xt.name,
        config: Hn.config,
        ...(Rn === void 0 ? {} : {
          note: Rn
        })
      }));
    }),
    tn = su((on, Xt, vn) => {
      if (xmt(on)) {
        ot(on, vn);
        return;
      }
      const Hn = ct(on);
      if (Hn === void 0) {
        g.error("[CustomizeEditor] MCP source toggle skipped: row not found");
        return;
      }
      const {
          row: Rn,
          entry: Bn
        } = Hn,
        Hi = Rn.sourceServers.find(rs => rs.identifier === Xt);
      if (Hi === void 0) {
        g.error("[CustomizeEditor] MCP source toggle skipped: source server not found");
        return;
      }
      const vi = Bn.mcpService,
        nr = ye(Rn).length > 0 ? PAi(vi) : vi,
        $i = Zeu(Hi),
        mi = Rn.sourceServers.filter(rs => Zeu(rs) === $i && !nr.isServerBlocked(rs));
      if (mi.length === 0) return;
      if (Rn.group !== void 0 && vn) {
        const rs = new Set(Rn.group.selectedServerIdentifiers),
          As = mi.filter(Wr => !rs.has(Wr.identifier));
        if (As.length > 0) {
          for (const Wr of As) rs.add(Wr.identifier);
          Bn.mcpConfigService.setMCPSelection({
            groupId: Rn.group.groupId,
            serverIdentifiers: Array.from(rs)
          });
        }
      }
      const _r = mi.filter(rs => nr.isServerEnabled(rs) !== vn);
      if (_r.length !== 0) {
        s.trackEvent("mcp.settings.server_toggle", {
          toggledOn: vn,
          location: "customize"
        }), H("toggle");
        for (const rs of _r) vi.setServerEnabled(rs, vn);
      }
    }),
    gn = su(on => {
      if (xmt(on)) {
        const Hi = lt(on, "toggle_enabled");
        Hi !== void 0 && ot(on, !Hi.enabled);
        return;
      }
      const Xt = ct(on);
      if (Xt === void 0) {
        g.error("[CustomizeEditor] MCP toggle skipped: row not found");
        return;
      }
      const {
          row: vn,
          entry: Hn
        } = Xt,
        Rn = ye(vn).length > 0 ? PAi(Hn.mcpService) : Hn.mcpService;
      if (Rn.isServerBlocked(vn.server)) return;
      const Bn = vn.isActiveSource && Rn.isServerEnabled(vn.server);
      tn(on, vn.server.identifier, !Bn);
    }),
    Tn = (on, Xt) => {
      P1w({
        serverIdentifier: Xt.server.identifier,
        services: {
          mcpService: on.mcpService,
          openerService: T,
          notificationService: w,
          metricsService: k,
          analyticsService: s,
          structuredLogService: I
        },
        connectUiState: le,
        scopeId: on.connectScopeId,
        metricsSource: "customize_ui",
        onError: vn => {
          g.error("[CustomizeEditor] MCP authenticate flow failed", vn instanceof Error ? vn.message : String(vn)), w.error("Could not start MCP authentication.");
        }
      });
    },
    In = su(on => {
      const Xt = lt(on, "authenticate");
      if (Xt !== void 0) {
        const vi = we(Xt);
        if (vi !== void 0) {
          Tn(vi.entry, vi);
          return;
        }
        const {
            cloudSlots: nr,
            hostedRows: $i
          } = Me(Xt),
          mi = $i.find(rs => rs.status === "needsAuth");
        if (mi !== void 0) {
          Ee.authenticate(mi);
          return;
        }
        const _r = nr.find(rs => rs.phase === "needsAuth");
        _r !== void 0 && me.authenticate(_r);
        return;
      }
      const vn = ct(on);
      if (vn === void 0) return;
      const Hn = ye(vn.row);
      if (Hn.length > 0) {
        const vi = Hn.find(nr => nr.status === "needsAuth") ?? Hn[0];
        Ee.authenticate(vi);
        return;
      }
      const Rn = rt(vn.row, vn.entriesById),
        Bn = Rn.find(({
          presence: vi,
          entry: nr
        }) => nt(vi, nr).needsAttention);
      if (Bn !== void 0) {
        Tn(Bn.entry, Bn.presence);
        return;
      }
      const Hi = fe(vn.row).find(vi => vi.phase === "needsAuth" && vi.authUrl !== void 0);
      if (Hi !== void 0) {
        me.authenticate(Hi);
        return;
      }
      Rn[0] !== void 0 && Tn(Rn[0].entry, Rn[0].presence);
    }),
    en = su(async (on, Xt) => {
      if (dtu(Xt)) {
        const Bn = $e(on, "authenticate");
        Bn !== void 0 && Tn(Bn.entry, Bn);
        return;
      }
      const vn = Tt(on, "authenticate");
      if (vn === void 0) return;
      if (yQi(Xt)) {
        const Bn = De(vn.hostedRows, Xt);
        Bn !== void 0 && (await Ee.authenticate(Bn));
        return;
      }
      if ($Zs(Xt)) {
        const Bn = _e(vn.cloudSlots, Xt);
        Bn !== void 0 && (await me.authenticate(Bn));
        return;
      }
      const Hn = ct(on);
      if (Hn === void 0) return;
      const Rn = Gt(Hn, Xt);
      Rn !== void 0 && Tn(Rn.entry, Rn.presence);
    }),
    wn = (on, Xt) => {
      D1w({
        serverIdentifier: Xt.server.identifier,
        mcpService: on.mcpService,
        connectUiState: le,
        scopeId: on.connectScopeId
      });
    },
    fn = su(on => {
      if (xmt(on)) {
        const vn = $e(on, "authenticate");
        vn !== void 0 && wn(vn.entry, vn);
        return;
      }
      const Xt = ct(on);
      if (Xt !== void 0) for (const {
        presence: vn,
        entry: Hn
      } of rt(Xt.row, Xt.entriesById)) le.isActive(de(Hn, vn)) && wn(Hn, vn);
    }),
    xn = su((on, Xt) => {
      if (dtu(Xt)) {
        const Rn = $e(on, "authenticate");
        Rn !== void 0 && wn(Rn.entry, Rn);
        return;
      }
      const vn = ct(on);
      if (vn === void 0) return;
      const Hn = Gt(vn, Xt);
      Hn !== void 0 && wn(Hn.entry, Hn.presence);
    }),
    di = (on, Xt) => N1w(on.mcpService, Xt.server, {
      onError: vn => {
        g.error("[CustomizeEditor] MCP logout failed", vn instanceof Error ? vn.message : String(vn)), w.error("Could not log out of MCP server.");
      }
    }),
    Vn = su(on => {
      const Xt = ct(on),
        vn = Xt === void 0 ? $e(on, "logout") : void 0;
      if (vn !== void 0) {
        di(vn.entry, vn);
        return;
      }
      const Hn = Tt(on, "logout");
      if (Hn === void 0) return;
      const Rn = Xt === void 0 ? [] : rt(Xt.row, Xt.entriesById).map(({
          presence: Hi,
          entry: vi
        }) => di(vi, Hi)),
        Bn = a2I(Hn);
      for (const Hi of Bn.cloudSlots) Rn.push(me.logout(Hi));
      for (const Hi of Bn.hostedRows) Rn.push(Ee.logout(Hi));
      Promise.all(Rn);
    }),
    Ti = su(on => {
      if (xmt(on)) {
        const Rn = $e(on, "retry");
        Rn !== void 0 && Cfl({
          server: Rn.server,
          mcpService: Rn.entry.mcpService,
          instantiationService: e.instantiationService,
          commandService: o,
          isGlass: A.isGlass === !0,
          workspaceId: Rn.entry.workspaceId,
          glassRevealAsTab: !0
        });
        return;
      }
      const Xt = ct(on);
      if (Xt === void 0) {
        g.error("[CustomizeEditor] MCP show output skipped: row not found");
        return;
      }
      const vn = rt(Xt.row, Xt.entriesById),
        Hn = vn.find(({
          presence: Rn,
          entry: Bn
        }) => Bn.mcpService.statusCache()[Rn.server.identifier]?.type === "error") ?? vn.find(({
          entry: Rn
        }) => Rn.entryId === Xt.row.entryId) ?? vn[0];
      Hn !== void 0 && Cfl({
        server: Hn.presence.server,
        mcpService: Hn.entry.mcpService,
        instantiationService: e.instantiationService,
        commandService: o,
        isGlass: A.isGlass === !0,
        workspaceId: Hn.entry.workspaceId,
        glassRevealAsTab: !0
      });
    }),
    hi = su(async (on, Xt) => {
      if (dtu(Xt)) {
        const Bn = $e(on, "logout");
        Bn !== void 0 && (await di(Bn.entry, Bn));
        return;
      }
      const vn = Tt(on, "logout");
      if (vn === void 0) return;
      if (yQi(Xt)) {
        const Bn = De(vn.hostedRows, Xt);
        Bn !== void 0 && (await Ee.logout(Bn));
        return;
      }
      if ($Zs(Xt)) {
        const Bn = _e(vn.cloudSlots, Xt);
        Bn !== void 0 && (await me.logout(Bn));
        return;
      }
      const Hn = ct(on);
      if (Hn === void 0) return;
      const Rn = Gt(Hn, Xt);
      Rn !== void 0 && (await di(Rn.entry, Rn.presence));
    }),
    Ai = su((on, Xt) => {
      const vn = Tt(on, "retry");
      if (vn === void 0) return;
      if (yQi(Xt)) {
        const Rn = De(vn.hostedRows, Xt);
        Rn !== void 0 && (H("retry"), Ee.retry(Rn));
        return;
      }
      if (!$Zs(Xt)) return;
      const Hn = _e(vn.cloudSlots, Xt);
      Hn !== void 0 && (H("retry"), me.retry(Hn));
    }),
    Ci = su((on, Xt) => {
      const vn = ct(on);
      if (vn === void 0) {
        const nr = $e(on, "toggle_enabled");
        nr !== void 0 && (H("toggle", {
          primitiveKind: "tool"
        }), avv(nr.entry.mcpService, nr.server, Xt, {
          openConfigFile: () => {}
        }));
        return;
      }
      const {
        row: Hn,
        entry: Rn
      } = vn;
      H("toggle", {
        primitiveKind: "tool"
      });
      const Bn = ye(Hn),
        vi = (Bn.find(nr => nr.accountLabel === "default") ?? Bn[0])?.tools.find(nr => nr.name === Xt)?.annotations;
      avv(Rn.mcpService, Hn.server, Xt, {
        annotations: vi,
        openConfigFile: nr => {
          jt(Rn.mcpService, nr);
        }
      });
    }),
    un = su((on, Xt, vn) => {
      const Hn = ct(on),
        Rn = Hn === void 0 ? $e(on, "toggle_enabled") : {
          entry: Hn.entry,
          server: Hn.row.server
        };
      Rn !== void 0 && (H("toggle", {
        primitiveKind: "tool"
      }), Rn.entry.mcpService.setUserToolGroupPolicy(Rn.server, Xt, vn));
    }),
    Ln = su(on => {
      const Xt = ct(on),
        vn = Xt === void 0 ? $e(on, "retry") : void 0,
        Hn = Xt !== void 0 ? rt(Xt.row, Xt.entriesById) : vn !== void 0 ? [{
          presence: vn,
          entry: vn.entry
        }] : [];
      if (Xt === void 0 && vn === void 0) return;
      const Rn = Hn.filter(({
        presence: Hi,
        entry: vi
      }) => ovv(vi.mcpService, Hi.server));
      if (Rn.length === 0) {
        w.warn("Enable this MCP server before reloading it.");
        return;
      }
      s.trackEvent("mcp.settings.server_reload", {
        location: "customize"
      }), H("reload");
      const Bn = Xt === void 0 ? [] : fe(Xt.row);
      for (const Hi of new Set(Bn.map(vi => vi.serverId))) me.refreshServer(Hi);
      for (const {
        presence: Hi,
        entry: vi
      } of Rn) L1w(vi.mcpService, Hi.server, {
        onDisabled: () => {
          w.warn("Enable this MCP server before reloading it.");
        },
        onError: nr => {
          g.error("[CustomizeEditor] MCP reload failed", nr instanceof Error ? nr.message : String(nr)), w.error("Could not reload MCP server.");
        }
      });
    }),
    Jn = su((on, Xt) => {
      const vn = Tt(on, "add_account")?.cloudSlots[0];
      vn === void 0 || !vn.canAddAccount || me.addAccount(vn, Xt);
    }),
    Pi = ({
      rowId: on,
      environmentId: Xt,
      action: vn
    }) => {
      const Hn = Tt(on, vn);
      if (Hn === void 0) return;
      if (yQi(Xt)) {
        const Bn = De(Hn.hostedRows, Xt),
          Hi = Bn === void 0 ? void 0 : stu(Hn.cloudSlots, Bn);
        return Hi === void 0 ? void 0 : {
          cloudSlot: Hi,
          hosted: Bn
        };
      }
      const Rn = _e(Hn.cloudSlots, Xt);
      return Rn === void 0 ? void 0 : {
        cloudSlot: Rn,
        hosted: void 0
      };
    },
    Mi = su(async (on, Xt) => {
      const vn = Pi({
        rowId: on,
        environmentId: Xt,
        action: "remove_account"
      });
      if (vn === void 0) return;
      const {
        cloudSlot: Hn,
        hosted: Rn
      } = vn;
      ttu({
        canAddAccount: Hn.canAddAccount
      }) && (await me.removeAccount(Hn), Rn !== void 0 && (await Ee.retry(Rn)));
    }),
    $n = su(async (on, Xt, vn) => {
      const Hn = Pi({
        rowId: on,
        environmentId: Xt,
        action: "rename_account"
      });
      if (Hn === void 0) return;
      const {
        cloudSlot: Rn,
        hosted: Bn
      } = Hn;
      ntu({
        canAddAccount: Rn.canAddAccount
      }) && (await me.renameAccount(Rn, vn), Bn !== void 0 && (await Ee.retry(Bn)));
    }),
    Nn = on => {
      const Xt = ct(on);
      return Xt === void 0 ? void 0 : otu(Ee.snapshot, Xt.row);
    },
    Gn = (on, Xt) => {
      if (xmt(on)) {
        const Rn = lt(on, Xt),
          Bn = Rn === void 0 ? void 0 : KZs(Ee.snapshot, Rn.url);
        return Rn === void 0 || Bn === void 0 ? void 0 : {
          listed: Bn,
          serverName: Rn.name,
          hasLocalEntry: !1
        };
      }
      const vn = ct(on),
        Hn = vn === void 0 ? void 0 : otu(Ee.snapshot, vn.row);
      return vn === void 0 || Hn === void 0 ? void 0 : {
        listed: Hn.listed,
        serverName: vn.row.displayName ?? vn.row.server.name,
        hasLocalEntry: !0
      };
    },
    Ei = async (on, Xt) => {
      const vn = Gn(on, "set_placement");
      vn !== void 0 && (await Ee.setPlacement(vn.listed, Xt, {
        serverName: vn.serverName,
        hasLocalEntry: vn.hasLocalEntry,
        onConfirmed: () => H("toggle")
      }));
    },
    Pn = su((on, Xt) => Ei(on, Xt)),
    An = su(on => Ei(on, "undecided")),
    zn = su(async (on, Xt) => {
      const vn = Gn(on, "set_placement");
      vn !== void 0 && (H("toggle"), await Ee.setRunLocally(vn.listed, Xt));
    }),
    kn = su(async on => {
      const Xt = Gn(on, "sign_in_on_server");
      Xt !== void 0 && (await Ee.signInOnServer(Xt.listed));
    }),
    Di = su(async on => {
      const Xt = ct(on),
        vn = Nn(on);
      Xt === void 0 || vn === void 0 || (H("open"), await jt(Xt.entry.mcpService, vn.member));
    });
  return {
    mcpManageServers: ze,
    isMcpInitialized: oe,
    accountMcpEnabled: pe,
    addAccountMcpServer: ht,
    moveMcpServerToAccount: xe,
    removeAccountMcpServer: tt,
    editAccountMcpServer: It,
    accountMcpEditTarget: gt,
    closeAccountMcpEdit: bt,
    updateAccountMcpServer: Et,
    openMcpServerConfig: Ft,
    authenticateMcpServer: In,
    cancelMcpAuth: fn,
    logoutMcpServer: Vn,
    showMcpOutput: Ti,
    reloadMcpServer: Ln,
    toggleMcpTool: Ci,
    setMcpToolGroupPolicy: un,
    toggleMcpServerEnabled: gn,
    addAccountMcpServerToComputer: nn,
    openMcpServerSource: Wt,
    toggleMcpServerSource: tn,
    authenticateMcpEnvironment: en,
    cancelMcpAuthEnvironment: xn,
    logoutMcpEnvironment: hi,
    retryMcpEnvironment: Ai,
    addCloudMcpAccount: Jn,
    removeCloudMcpAccount: Mi,
    renameCloudMcpAccount: $n,
    setMcpPlacement: Pn,
    resetMcpPlacement: An,
    setMcpRunLocally: zn,
    signInMcpOnServer: kn,
    openMcpPlacementDeclaration: Di
  };
}