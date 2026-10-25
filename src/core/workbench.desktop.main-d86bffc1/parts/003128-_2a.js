function _2a(e, t, n) {
  switch (t) {
    case "skill":
      return {
        ...e,
        skills: n
      };
    case "rule":
      return {
        ...e,
        rules: n
      };
    case "mcp":
      return {
        ...e,
        mcps: n
      };
    case "subagent":
      return {
        ...e,
        subagents: n
      };
    case "command":
      return {
        ...e,
        commands: n
      };
  }
}
function BHk(e, t) {
  switch (t) {
    case "skill":
      return e.skills;
    case "rule":
      return e.rules;
    case "mcp":
      return e.mcps;
    case "subagent":
      return e.subagents;
    case "command":
      return e.commands;
  }
}
async function UHk(e, t) {
  switch (t) {
    case "skill":
      return await e.getSkillDescriptors();
    case "rule":
      return await e.getRuleDescriptors();
    case "mcp":
      return await e.getMcpDescriptors();
    case "subagent":
      return await e.getSubagentDescriptors();
    case "command":
      return await e.getCommandDescriptors();
  }
}
function $Hk(e) {
  return e.scopePolicy === "project" ? `workspace:${encodeURIComponent(e.serviceKey)}:${e.sourceId}` : e.sourceId;
}
function QUm(e) {
  const {
      services: t,
      isGlass: n,
      registerAsCacheClearTarget: i,
      disabled: r
    } = e,
    {
      primitiveSourceService: s,
      primitiveSourceServiceTarget: o,
      logService: a,
      workspaceContextService: c,
      workspaceCollectionService: l
    } = t,
    u = UTa(e.selectedProjects),
    [h, p] = f2a(QJn),
    [g, f] = f2a(QFe),
    [v, b] = f2a(QFe),
    y = pDt(s),
    w = pDt(0),
    E = pDt(!1),
    x = pDt(new Map()),
    A = pDt(new Map()),
    M = pDt(new Map()),
    D = pDt(c.getWorkspace().id);
  ZUm(() => (E.current = !1, () => {
    E.current = !0;
  }), []);
  const L = Rl(() => {
      const q = QJn(),
        z = QFe(),
        Y = QFe(),
        Z = new Map(),
        X = [...M.current.entries()];
      for (const K of v2a) {
        const Q = [];
        for (const [, te] of X) for (const ee of BHk(te.descriptors, K)) {
          Q.push(ee);
          const ne = x.current.get(ee.id);
          Z.set(ee.id, ne ?? {
            service: te.service,
            sourceId: ee.id
          });
        }
        Object.assign(q, _2a(q, K, Q)), z[K] = X.length > 0 && X.every(([, te]) => te.loadState[K]), Y[K] = X.some(([, te]) => te.loadFailures[K]);
      }
      x.current = Z, p(q), f(z), b(Y);
    }),
    O = Rl((q, z, Y, Z, X, K) => {
      const Q = w.current,
        te = `${q}:${X}`,
        ee = (A.current.get(te) ?? 0) + 1;
      A.current.set(te, ee);
      const ne = M.current.get(q);
      ne !== void 0 && ne.loadFailures[X] && (ne.loadFailures = {
        ...ne.loadFailures,
        [X]: !1
      }, L()), UHk(z, X).then(ce => {
        if (!E.current && !Z() && Q === w.current && ee === A.current.get(te)) {
          const le = M.current.get(q);
          if (le === void 0) return;
          const ue = q4m(ce, K, de => de.scope).map(de => {
            const pe = $Hk({
              serviceKey: q,
              sourceId: de.id,
              scopePolicy: K
            });
            if (x.current.set(pe, {
              service: z,
              sourceId: de.id
            }), K !== "project") return de;
            const fe = Y?.displayName,
              me = Y?.id;
            return {
              ...de,
              id: pe,
              ownerWorkspaceId: me,
              ownerWorkspaceLabel: fe,
              sourceLabel: de.sourceLabel ?? Y?.subtitle ?? Y?.displayName
            };
          });
          le.descriptors = _2a(le.descriptors, X, ue), le.loadState = {
            ...le.loadState,
            [X]: !0
          }, le.loadFailures = {
            ...le.loadFailures,
            [X]: !1
          }, L();
        }
      }).catch(ce => {
        if (!E.current && !Z() && Q === w.current && ee === A.current.get(te)) {
          const le = M.current.get(q);
          le !== void 0 && (le.descriptors = _2a(le.descriptors, X, []), le.loadState = {
            ...le.loadState,
            [X]: !1
          }, le.loadFailures = {
            ...le.loadFailures,
            [X]: !0
          }, L()), a.error("[CustomizeEditor] Failed to load primitive sources:", ce);
        }
      });
    });
  ZUm(() => {
    if (r) return;
    const q = c.getWorkspace().id,
      z = n && u.length > 0 ? u.map(oe => oe.id).join("\0") : q;
    z !== D.current && (D.current = z, w.current++, M.current.clear(), x.current = new Map(), p(QJn()), f(QFe()), b(QFe()), y.current = s);
    let Y = !1;
    const Z = [],
      X = [],
      K = [],
      Q = () => Y,
      te = n && u.length > 0 ? u : [],
      ee = (oe, ce, le, ue) => {
        if (!Y) {
          M.current.set(oe, {
            service: ce,
            descriptors: QJn(),
            loadState: QFe(),
            loadFailures: QFe()
          }), i && X.push(o.pushTarget(ce)), y.current = ce, Z.push(ce.onDidChangeSkillDescriptors(() => O(oe, ce, le, Q, "skill", ue)), ce.onDidChangeRuleDescriptors(() => O(oe, ce, le, Q, "rule", ue)), ce.onDidChangeMcpDescriptors(() => O(oe, ce, le, Q, "mcp", ue)), ce.onDidChangeSubagentDescriptors(() => O(oe, ce, le, Q, "subagent", ue)), ce.onDidChangeCommandDescriptors(() => O(oe, ce, le, Q, "command", ue)));
          for (const de of v2a) O(oe, ce, le, Q, de, ue);
        }
      },
      ne = oe => {
        const ce = QFe(),
          le = QFe();
        for (const ue of v2a) ce[ue] = !0, le[ue] = !0;
        M.current.set(oe, {
          service: s,
          descriptors: QJn(),
          loadState: ce,
          loadFailures: le
        }), L();
      };
    if (!n || te.length === 0) ee(q, s, void 0, "all");else {
      ee(`${q}:global`, s, void 0, "global");
      for (const oe of te) {
        if (oe.workspaceIdentifier.id === q) {
          ee(oe.id, s, oe, "project");
          continue;
        }
        l.createWorkspaceReference(oe.workspaceIdentifier, P1.Customizations).then(ce => {
          if (Y) {
            ce.dispose();
            return;
          }
          K.push(ce);
          const ue = ce.object.instantiationService.invokeFunction(de => de.get(wGe));
          ee(oe.id, ue, oe, "project");
        }).catch(ce => {
          Y || (ne(oe.id), a.error("[CustomizeEditor] Failed to resolve primitive source workspace:", ce));
        });
      }
    }
    return L(), () => {
      Y = !0;
      for (const oe of X) oe.dispose();
      for (const oe of Z) oe.dispose();
      for (const oe of K) oe.dispose();
    };
  }, [u, n, r]);
  const F = q => x.current.get(q) ?? {
      service: y.current,
      sourceId: q
    },
    H = Rl((q, z) => {
      const Y = F(q);
      Y.service.openPrimitiveDescriptor(Y.sourceId, z);
    }),
    B = Rl((q, z) => {
      const Y = F(q);
      return Y.service.deletePrimitiveDescriptor(Y.sourceId, z);
    }),
    G = Rl(q => {
      const z = new Map();
      for (const Y of q) {
        const Z = F(Y.primitiveId),
          X = z.get(Z.service) ?? [];
        X.push({
          primitiveId: Z.sourceId,
          primitiveKind: Y.primitiveKind
        }), z.set(Z.service, X);
      }
      for (const [Y, Z] of z) Y.resolvePrimitiveDescriptorAuthorship(Z);
    }),
    j = Rl((q, z) => {
      const Y = F(q);
      Y.service.setTeamRulePrimitiveEnabled(Y.sourceId, z);
    });
  return {
    descriptors: h,
    loadState: g,
    loadFailures: v,
    openPrimitiveDescriptor: H,
    deletePrimitiveDescriptor: B,
    resolvePrimitiveDescriptorAuthorship: G,
    setTeamRulePrimitiveEnabled: j
  };
}
I(), mg();
import { useEffect as HHk, useMemo as _on, useState as JUm } from "./react-runtime/react/esm-index-production.js";
function WHk(e) {
  const {
      services: t,
      isGlass: n
    } = e,
    {
      projectService: i,
      workspaceCollectionService: r,
      workspaceContextService: s,
      workspacesService: o,
      gitContextService: a
    } = t,
    c = _rn(s.onDidChangeWorkspaceFolders, s.onDidChangeWorkspaceName),
    [l, u] = JUm(() => i.settingsWorkspaceProjects.value),
    [h, p] = JUm(() => n ? r.getMaterializedWorkspaceIdentifiers() : []);
  HHk(() => {
    if (!n) return;
    const A = i.settingsWorkspaceProjects.onChange(D => {
        u(D);
      }),
      M = r.onDidChangeMaterializedWorkspaceIdentifiers(D => {
        p(D);
      });
    return () => {
      A.dispose(), M.dispose();
    };
  }, [n, i, r]);
  const g = yb({
      queryKey: [...ZI.all, "workspaceFolders", s.getWorkspace().id, c],
      queryFn: async () => {
        const A = s.getWorkspace();
        return N8k({
          folders: A.folders,
          resolveWorkspaceIdentifier: M => o.getSingleFolderWorkspaceIdentifier(M)
        });
      }
    }).data,
    f = _on(() => n ? B8k(l, h) : [], [n, l, h]),
    v = yb({
      queryKey: [...ZI.all, "glassWorkspaceTargetsWorktreeMetadata", f.map(A => [A.id, A.repoUrls?.join("|") ?? ""])],
      queryFn: () => H8k(f, a),
      enabled: n
    }).data,
    b = _on(() => {
      if (n) return v ?? f;
      const A = new Map();
      for (const M of g ?? []) A.set(M.id, M);
      return [...A.values()];
    }, [n, v, f, g]),
    y = _on(() => b.map(A => ({
      id: A.id,
      displayName: A.displayName,
      subtitle: A.subtitle
    })), [b]),
    w = _on(() => K8k(b), [b]),
    E = _on(() => w.map(A => ({
      id: A.id,
      displayName: A.displayName
    })), [w]),
    x = _on(() => {
      const A = new Map();
      for (const M of b) A.set(M.id, M);
      return A;
    }, [b]);
  return {
    workspaceFoldersVersion: c,
    localProjects: b,
    localProjectTargets: y,
    projectInstallTargets: w,
    projectInstallTargetOptions: E,
    localProjectsById: x
  };
}
import { jsx as NL, jsxs as VRr } from "./react-runtime/react/esm-jsx-runtime-production.js";
hXt();
var GHk = "ide_customize_callout";
function jHk({
  currentAuthId: e,
  services: t
}) {
  const {
      analyticsService: n,
      cursorCredsService: i,
      experimentRefreshService: r,
      experimentService: s,
      openerService: o,
      storageService: a
    } = t,
    c = _Uk({
      isSignedIn: e.length > 0
    }),
    l = Xtb(r, e, c),
    u = Qtb(s, "customize_grok_bot_callout", "enabled", c && l, e),
    [h, p] = flt(() => a.getBoolean(O4m, -1, !1)),
    g = Rl(() => {
      n.trackEvent("grok_bot.download.clicked", {
        source: "customize"
      }), o.open(cUk({
        source: GHk
      }, {
        backendUrl: i.getBackendUrl()
      }), {
        openExternal: !0
      });
    }),
    f = Rl(() => {
      a.store(O4m, !0, -1, 0), p(!0);
    });
  return bUk({
    experimentEnabled: u,
    dismissed: h
  }) ? NL(RNa, {
    action: {
      label: "Get Grok Bot",
      onClick: g
    },
    ariaLabel: "Meet Grok Bot",
    description: "AI teammates you can give real work to",
    leading: NL(lEu, {
      "aria-hidden": "true",
      overflow: "visible",
      size: 24,
      title: ""
    }),
    onDismiss: f,
    title: "Meet Grok Bot"
  }) : null;
}
function VHk(e) {
  return NL(O$o, {
    client: H4m,
    children: NL(qHk, {
      ...e
    })
  });
}
function qHk({
  services: e,
  defaultUsageAgentHeader: t,
  breadcrumbNode: n,
  onCustomizeViewChange: i,
  onNavigateToViewChange: r,
  viewHandleRef: s
}) {
  const {
      adminSettingsService: o,
      analyticsService: a,
      clipboardService: c,
      configurationService: l,
      cursorAuthenticationService: u,
      cursorCredsService: h,
      experimentService: p,
      instantiationService: g,
      labelService: f,
      mcpInstallationService: v,
      notificationService: b,
      pluginsProviderService: y,
      skillPublicationService: w,
      workbenchEnvironmentService: E,
      workspaceCollectionService: x,
      workspaceContextService: A
    } = e,
    M = E.isGlass === !0,
    D = Z4(() => ({
      workspaceIdentifier: A.getWorkspace(),
      displayName: "Workbench",
      instantiationService: g
    }), [g, A]),
    L = Z4(() => Dhr(u), [u]),
    O = kxe(p, "sharepoint_team_connector"),
    F = Z4(() => R8k({
      authService: u,
      refreshPluginCache: () => y.refreshMarketplacePlugins(L),
      requestPluginsRefresh: () => y.requestPluginsRefresh(),
      sharepointConnectEnabled: O
    }), [u, y, L, O]),
    H = Z4(() => P8k(u), [u]),
    B = _rn(u.onDidChangeTeamIds, u.onDidChangeAccessToken),
    G = u.getCurrentAuthId() ?? "",
    [j, q] = flt(() => o.getCached());
  xRr(() => {
    const Gi = o.onDidChange(q);
    return () => Gi.dispose();
  }, [o]);
  const [z, Y] = flt(void 0);
  xRr(() => {
    let Gi = !1;
    const bs = () => {
      u.getScopedDashboardProfile().then(Fa => {
        Gi || Y(Fa.numericId);
      }).catch(() => {
        Gi || Y(void 0);
      });
    };
    bs();
    const qo = u.onDidChangeAccessToken(bs);
    return () => {
      Gi = !0, qo.dispose();
    };
  }, [u]);
  const Z = Z4(() => `team:${u.getTeamId() ?? "none"}:auth:${B}`, [u, B]),
    X = Z4(() => u.getTeamId() ? j.allowUserLocalPluginImports !== !1 : !0, [j, B, u]),
    K = kxe(p, "team_marketplace_mcps"),
    Q = kxe(p, "marketplace_origin_distribution"),
    te = kxe(p, "customize_page_leaderboard_enabled"),
    ee = kxe(p, "customize_manage_scope_multiselect"),
    ne = kxe(p, "customize_hooks_execution_log_detail"),
    oe = kxe(p, "customize_global_search"),
    ce = kxe(p, "customize_plugin_detail_mcp_management"),
    le = kxe(p, "publish_user_skills"),
    ue = w8k(e).data ?? void 0,
    de = T8k(e).data,
    pe = E8k(e, !0).data,
    fe = C8k(e).data === !0,
    [me, Ce] = flt(0);
  xRr(() => {
    const Gi = l.onDidChangeConfiguration(bs => {
      bs.affectsConfiguration(sYe) && Ce(qo => qo + 1);
    });
    return () => Gi.dispose();
  }, [l]);
  const ye = Z4(() => {
      if (!M) return;
      const Gi = eUk(new Swr(l), !0);
      return nUk(Gi);
    }, [me, M, l]),
    ke = Z4(() => M ? g.invokeFunction(Gi => Gi.get(M4m)) : void 0, [M, g]),
    Re = Z4(() => M ? g.invokeFunction(Gi => Gi.get(B8)) : void 0, [M, g]),
    Ne = Z4(() => M ? g.invokeFunction(Gi => Gi.get($f)) : void 0, [M, g]),
    Ke = WHk({
      services: e,
      isGlass: M
    }),
    {
      workspaceFoldersVersion: qe,
      localProjects: je,
      localProjectTargets: it,
      projectInstallTargets: Ge,
      projectInstallTargetOptions: Xe,
      localProjectsById: Be
    } = Ke,
    [dt, et] = flt(void 0),
    [Qe, lt] = flt(void 0),
    [xe, rt] = flt(void 0),
    Ue = R4m(Rl(Gi => {
      if (Re === void 0) return () => {};
      const bs = Re.onDidChangeActiveAgentId(() => Gi());
      return () => bs.dispose();
    }), Rl(() => Re?.getActiveAgentId()), () => {}),
    mt = _rn(Ne === void 0 ? void 0 : Gi => Ne.agents.onChange(Gi)),
    at = Z4(() => Ue === void 0 ? void 0 : Ne?.getAgentHeader(Ue), [Ue, mt, Ne]),
    Je = t ?? at,
    ht = Je?.id,
    [Ot, Tt] = flt(0);
  xRr(() => {
    if (Je === void 0) return;
    const Gi = [Je.environment.onChange(() => Tt(bs => bs + 1)), Je.trackedGitRepos.onChange(() => Tt(bs => bs + 1)), Je.location?.onChange(() => Tt(bs => bs + 1))];
    return () => {
      for (const bs of Gi) bs?.dispose();
    };
  }, [Je]);
  const Wt = _rn(ke?.onDidChangeActiveWorkspace),
    Ht = Z4(() => G8k({
      agentHeader: Je,
      activeWorkspaceIdentifier: ke?.getActiveWorkspaceIdentifier()
    }), [Je, Ot, Wt, ke]),
    Pt = M || it.length > 0,
    Kt = Pt ? xe : void 0,
    gt = _rn(ke?.onDidChangePreferredWorkspace),
    st = Z4(() => dt !== void 0 && je.some(Gi => Gi.id === dt) && (ht === void 0 || Qe === ht) ? dt : M && ht !== void 0 ? nUm({
      targets: je,
      candidates: Ht
    }) : z8k({
      targets: je,
      candidates: M ? Ht : void 0,
      preferredWorkspaceIdentifier: M ? ke?.getPreferredWorkspaceIdentifier() : void 0,
      isCurrentWorkspace: Gi => A.isCurrentWorkspace(Gi)
    }), [M, je, dt, Qe, ht, Ht, ke, A, gt]),
    tt = UTa(Z4(() => id((Kt ?? []).map(Gi => Be.get(Gi))), [Kt, Be])),
    St = UTa(Z4(() => st === void 0 ? [] : id([Be.get(st)]), [st, Be])),
    kt = QUm({
      services: e,
      isGlass: M,
      selectedProjects: tt,
      registerAsCacheClearTarget: !0
    }),
    bt = QUm({
      services: e,
      isGlass: M,
      selectedProjects: St,
      registerAsCacheClearTarget: !1,
      disabled: !M
    }),
    Bt = M ? bt : kt,
    Xt = SHk({
      services: e,
      isGlass: M,
      grpcProvider: L,
      allowUserLocalPluginImports: X,
      projectInstallTargets: Ge,
      localProjectsById: Be
    }),
    tn = nHk({
      services: e,
      grpcProvider: L,
      manageTeamMarketplaceClient: F
    }),
    ln = le && $Ta({
      teamId: u.getTeamId(),
      marketplaces: Xt.cachedMarketplaces,
      isTeamPluginsAdmin: fe
    }) === "allowed",
    an = I8k(e).data ?? void 0,
    pn = x8k(e).data ?? void 0,
    In = Z4(() => {
      const Gi = A.getWorkspace(),
        bs = f.getWorkspaceLabel(Gi, {
          verbose: 0
        }).trim();
      return bs.length > 0 ? bs : Gi.folders.length > 1 ? "Current Workspace" : Gi.folders[0]?.name;
    }, [qe, A, f]),
    Nn = A8k(e, qe).data,
    Ln = Z4(() => {
      const Gi = Nn?.repoOwner?.trim(),
        bs = Nn?.repoName?.trim();
      return Gi && bs ? `${Gi}/${bs}` : bs || In;
    }, [Nn, In]),
    Ni = FHk({
      services: e,
      userEmail: an,
      workspaceName: In,
      enablePluginDetailMcpManagement: ce,
      installedPluginIdSet: Xt.installedPluginIdSet,
      saveInstallVariables: Xt.saveInstallVariables
    }),
    Hi = Rl((Gi, bs, qo) => {
      a.trackEvent("primitive.manage_action", {
        location: "customize",
        primitiveKind: Gi,
        action: bs,
        ...(qo?.scope !== void 0 ? {
          scope: qo.scope
        } : {})
      });
    }),
    {
      manage: Qn,
      knowledgeBaseUserRuleDescriptors: Bn,
      accountMcpAdd: Ti,
      accountMcpEdit: cr
    } = tHk({
      services: e,
      isGlass: M,
      manageProjects: tt,
      localProjects: je,
      managePrimitiveDescriptorSource: kt,
      trackPrimitiveManageAction: Hi
    });
  oLm(p, "customize_hooks_execution_log_detail", (Qn.hookExecutionLog?.length ?? 0) > 0);
  const _r = kt.descriptors.skills,
    Qr = Xt.installedUiPlugins,
    {
      pendingPublications: Dr,
      runningOperations: si
    } = lLm(w),
    Pr = Z4(() => lUk({
      skillDescriptors: _r,
      installedPlugins: Qr,
      currentUserId: z,
      pendingPublications: Dr,
      runningOperations: si
    }), [_r, Qr, z, Dr, si]),
    Tr = Z4(() => NL(KUn, {
      services: {
        workspace: D,
        workspaceCollectionService: x
      },
      children: NL(aUk, {})
    }), [D, x]),
    wr = Z4(() => ({
      ...kt.descriptors,
      rules: [...Bn, ...kt.descriptors.rules],
      skills: Pr
    }), [kt.descriptors, Bn, Pr]),
    gs = Z4(() => ({
      ...Bt.descriptors,
      rules: [...Bn, ...Bt.descriptors.rules]
    }), [Bt.descriptors, Bn]),
    Er = Rl((Gi, bs) => {
      Hi(bs, "open"), kt.openPrimitiveDescriptor(Gi, bs);
    }),
    so = Rl((Gi, bs) => {
      Hi(bs, "open"), Bt.openPrimitiveDescriptor(Gi, bs);
    }),
    ss = Rl(async Gi => {
      Hi("skill", "publish"), await w.publishSkill({
        skill: Gi
      });
    }),
    ra = Rl(async Gi => {
      const bs = Gi.pluginId;
      if (bs === void 0) {
        b.error("This skill is not linked to a published plugin, so it cannot be synced.");
        return;
      }
      Hi("skill", "sync"), await w.syncSkill({
        skill: Gi,
        pluginId: bs
      });
    }),
    Vo = Rl(async Gi => {
      const bs = Gi.pluginId;
      if (bs === void 0) {
        b.error("This skill is not linked to a published plugin, so it cannot be unpublished.");
        return;
      }
      Hi("skill", "unpublish"), await w.unpublishSkill({
        skill: Gi,
        pluginId: bs
      });
    }),
    li = Rl(Gi => {
      const bs = Gi.pluginId;
      if (bs === void 0) {
        b.error("This skill is not linked to a published plugin, so it has no link to copy.");
        return;
      }
      Hi("skill", "copy-link"), NTa({
        clipboardService: c,
        notificationService: b,
        link: LTa({
          websiteUrl: h.getWebsiteUrl(),
          pluginId: bs
        })
      });
    }),
    gr = Rl(Gi => {
      e.commandService.executeCommand("workbench.action.openBrowserEditor", {
        url: Gi
      });
    }),
    es = Rl(Gi => {
      c.writeText(Gi);
    }),
    Ra = Rl(Gi => {
      Bt.resolvePrimitiveDescriptorAuthorship(Gi);
    }),
    _c = Rl(Gi => {
      et(Gi), lt(ht);
    }),
    ji = Rl(Gi => {
      rt(Gi);
    }),
    hr = te && j.marketplaceLeaderboardDisabled !== !0;
  return VRr(lH.Provider, {
    allMarketplacePlugins: Xt.allMarketplacePlugins ?? [],
    configuredVariablesByPluginId: Xt.configuredVariablesByPluginId,
    contentMaxWidth: ye,
    copyToClipboard: es,
    enabledInstallScopesByPluginId: Xt.enabledInstallScopesByPluginId,
    extensionPluginIds: Xt.extensionPluginIdSet,
    hasLoadedMarketplacePlugins: Xt.hasLoadedMarketplacePlugins,
    hasTeam: u.getTeamId() !== void 0,
    hasTeamConfiguredVariablesByPluginId: Xt.hasTeamConfiguredVariablesByPluginId,
    importedPluginIds: Xt.importedPluginIdSet,
    installModeByPluginId: Xt.installModeByPluginId,
    installedPluginIdSet: Xt.installedPluginIdSet,
    installedPlugins: Xt.installedUiPlugins,
    installedProjectIdsByPluginId: Xt.installedPluginProjectIds,
    isLoadingInstalls: Xt.isLoadingInstalls,
    localProjects: Xe,
    marketplaces: Xt.cachedMarketplaces,
    onAddMarketplace: tn.handleAddMarketplace,
    onAddPluginFromLocalRepo: X ? tn.handleAddPluginFromLocalRepo : void 0,
    onCopySkillLink: le ? li : void 0,
    onInstall: Xt.handleInstall,
    onInstallToProject: Xt.handleInstallToProject,
    onOpenDocsUrl: gr,
    onOpenPrimitiveSource: Er,
    onPickLocalFolder: X ? tn.handlePickLocalFolder : void 0,
    onPublishSkill: ln ? ss : void 0,
    onSelectedUsageWorkspaceChange: M ? _c : void 0,
    onSyncSkill: le ? ra : void 0,
    onUninstall: Xt.handleUninstall,
    onUninstallFromProject: Xt.handleUninstallFromProject,
    onUninstallScope: Xt.handleUninstallScope,
    onUnpublishSkill: le ? Vo : void 0,
    pluginsByMarketplaceId: Xt.cachedPluginsByMarketplaceId,
    primaryInstallScopeByPluginId: Xt.primaryInstallScopeByPluginId,
    primitiveDescriptorLoadFailures: kt.loadFailures,
    primitiveDescriptorLoadState: kt.loadState,
    primitiveDescriptors: wr,
    selectedUsageWorkspaceId: st,
    teamDisplayName: ue,
    teamInstallCountByPluginId: Xt.teamPluginPopularity.installCountByPluginId,
    teamPinnedPlugins: Xt.teamPinnedPlugins,
    usageWorkspaceOptions: Pt ? it : void 0,
    userDisplayName: pn,
    userLocalPluginIds: Xt.localPluginIdSet,
    workspaceName: Ln,
    children: [NL(JUk, {
      mcpInstallationService: v
    }), NL(xUk, {
      onOpenChange: Ti.onOpenChange,
      onSubmit: Ti.submit,
      open: Ti.open
    }), NL(zUk, {
      onClose: cr.close,
      onSubmit: cr.submit,
      target: cr.target
    }), VRr(lH.Root, {
      children: [NL(lH.Controller, {
        banner: NL(jHk, {
          currentAuthId: G,
          services: e
        }),
        breadcrumbSlot: n ?? null,
        handleRef: s,
        onSelectedManageWorkspaceChange: Pt ? ji : void 0,
        onViewChange: i,
        registerNavigate: r,
        usageCacheKey: Z
      }), NL(lH.Browse, {
        children: hr ? NL(lH.Leaderboard, {
          fetchTeamPrimitiveUsage: H,
          onOpenUsagePrimitiveSource: so,
          resolvePrimitiveDescriptorAuthorship: Ra,
          usagePrimitiveDescriptorLoadFailures: Bt.loadFailures,
          usagePrimitiveDescriptorLoadState: Bt.loadState,
          usagePrimitiveDescriptors: gs,
          children: M ? NL(lH.Leaderboard.WorkspaceSelector, {}) : null
        }) : null
      }), VRr(lH.Manage, {
        port: Qn,
        skillsBanner: Tr,
        children: [ee ? null : NL(lH.Manage.SingleScope, {}), ne ? NL(lH.Manage.HookLogDetails, {}) : null]
      }), NL(lH.Detail, {
        port: Ni,
        children: M ? NL(lH.Detail.GlassChrome, {}) : null
      }), oe ? NL(lH.GlobalSearch, {}) : null, VRr(lH.TeamMarketplace, {
        client: F,
        directoryGroups: de ?? [],
        onAfterDelete: tn.handleAfterDeleteTeamMarketplace,
        children: [fe ? NL(lH.TeamMarketplace.Admin, {}) : null, K ? NL(lH.TeamMarketplace.McpAuthoring, {}) : null, NL(lH.TeamMarketplace.AccessGrants, {
          organizationGroups: pe ?? []
        }), Q ? NL(lH.TeamMarketplace.OriginDistribution, {}) : null, le ? NL(lH.TeamMarketplace.UserPublish, {}) : null]
      })]
    })]
  });
}
function zHk(e, t, n) {
  const i = vUk(t),
    r = e.ownerDocument.createElement("div");
  r.style.height = "100%", r.style.width = "100%", e.appendChild(r);
  const s = {
      node: null,
      emitter: new be()
    },
    o = {
      current: null
    };
  function a() {
    const h = R4m(p => {
      const g = s.emitter.event(p);
      return () => g.dispose();
    }, () => s.node);
    return NL(VHk, {
      breadcrumbNode: h,
      onCustomizeViewChange: n?.onCustomizeViewChange,
      onNavigateToViewChange: n?.onNavigateToViewChange,
      services: i,
      viewHandleRef: o
    });
  }
  const c = Ii(e),
    l = HG.get(c) ?? c.document.body,
    u = Y4k.createRoot(r);
  return u.render(NL(i8, {
    root: l,
    children: NL(a, {})
  })), {
    dispose: () => {
      queueMicrotask(() => {
        u.unmount(), r.remove(), s.emitter.dispose();
      });
    },
    setBreadcrumbPortalNode: h => {
      s.node = h, s.emitter.fire();
    },
    focusSearch: () => {
      o.current?.focusSearch();
    }
  };
}
var e8m = "workbench.editor.customize",
  KHk = "workbench.editor.customize.input",
  YHk = "cursor-customize",
  XHk = Fi("customize-editor-label-icon", Oe.extensions, "Icon of the customize editor label."),
  b2a = class I7a extends p0 {
    get typeId() {
      return I7a.ID;
    }
    get resource() {
      return Ae.from({
        scheme: YHk,
        path: "cursor/customize"
      });
    }
    matches(t) {
      return super.matches(t) ? !0 : t instanceof I7a;
    }
    getName() {
      return "Customize";
    }
    getIcon() {
      return XHk;
    }
  };
b2a.ID = KHk, b2a.EditorID = e8m;
var JJn = b2a,
  JFe = class extends jx {
    constructor(e, t, n, i) {
      super(JFe.ID, e, t, n), this.instantiationService = i, this._inputDisposable = this._register(new on()), this._navigate = new $p();
    }
    createEditor(e) {}
    async setInput(e, t, n, i) {
      await super.setInput(e, t, n, i);
      const r = this.getContainer();
      if (!r) return;
      const s = t?.initialView;
      s !== void 0 && this.navigateToView(s), this._rendering || (r.tabIndex = 0, r.setAttribute("role", "document"), r.style.outline = "none", r.style.background = "var(--glass-chat-surface-background, var(--cursor-bg-chrome))", this._rendering = zHk(r, this.instantiationService, {
        onNavigateToViewChange: o => {
          o !== void 0 && this._navigate.complete(o);
        }
      })), this._lastLayout && this._rendering?.layout && this._rendering.layout(this._lastLayout), this._inputDisposable.value = e.onWillDispose(() => {
        this._rendering?.dispose(), this._rendering = void 0, this._navigate.cancel(), this._navigate = new $p();
      });
    }
    navigateToView(e) {
      this._navigate.p.then(t => t(e), () => {});
    }
    clearInput() {
      super.clearInput();
    }
    focus() {
      super.focus(), this._rendering?.focus?.(), this.getContainer()?.focus();
    }
    focusSearch() {
      this._rendering?.focusSearch?.();
    }
    layout(e) {
      this._lastLayout = e, this._rendering?.layout?.(e);
    }
    dispose() {
      this._rendering?.dispose(), this._rendering = void 0, this._inputDisposable.clear(), this._navigate.cancel(), super.dispose();
    }
  };
JFe.ID = e8m, JFe = re([C(1, Gr), C(2, _n), C(3, wt)], JFe);
var ZHk = class {
  canSerialize(e) {
    return e instanceof JJn;
  }
  serialize(e) {
    return JSON.stringify({});
  }
  deserialize(e, t) {
    return new JJn();
  }
};
ni(), Uu(), Id(), dn(), sf(), tr(), $i(), ut(), nt(), ms(), I(), ut();
async function QHk(e) {
  const {
      notificationService: t,
      skillMigrationService: n
    } = e,
    {
      storeMounted: i
    } = await n.enableDevForcedOffer();
  if (!i) {
    t.warn(k(5399, null));
    return;
  }
  t.info(k(5400, null));
}
async function JHk(e) {
  await e.skillMigrationService.clearDevForcedOffer(), e.notificationService.info(k(5401, null));
}
Xn(), di(), jr(), OA(), ea(), _Ee(), gKt();
var eWk = "workbench.action.customize.focusSearch";
yn.as(Bh.EditorPane).registerEditorPane(ZS.create(JFe, JFe.ID, "Customize"), [new uc(JJn)]), yn.as(Bh.EditorFactory).registerEditorSerializer(JJn.ID, ZHk);
var tWk = class extends vt {
    constructor() {
      super({
        id: H6n,
        title: {
          value: k(5390, null),
          original: "Open Customize"
        },
        f1: !0
      });
    }
    async run(e, t) {
      const n = e.get(hn);
      e.get(Yo).trackEvent("marketplace.editor_opened", {
        source: t?.source ?? "open_customize_action",
        page_type: "customize"
      });
      const r = {
          pinned: !0,
          revealIfOpened: !0
        },
        s = await n.openEditor(new JJn(), r);
      t?.initialView !== void 0 && s instanceof JFe && s.navigateToView(t.initialView);
    }
  },
  nWk = class extends vt {
    constructor() {
      super({
        id: eWk,
        title: De(5393, "Focus Customize Search"),
        f1: !0,
        precondition: Uv.isEqualTo(JFe.ID),
        keybinding: {
          primary: Me.CtrlCmd | ve.KeyF,
          when: Uv.isEqualTo(JFe.ID),
          weight: 100
        }
      });
    }
    run(e) {
      const t = e.get(hn).activeEditorPane;
      t instanceof JFe && t.focusSearch();
    }
  };
Ye(nWk);
var iWk = class extends vt {
  constructor() {
    super({
      id: w_k,
      title: De(5394, "Open Skill Publishing Logs"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run(e) {
    const n = e.get(nr).isGlass ? e.get(ei).getWorkspace().id : void 0;
    C_k(e.get(c1), e.get(Vk), n);
  }
};
Ye(iWk);
function rWk(e) {
  return Ye(class extends vt {
    constructor() {
      super({
        id: e.commandId,
        title: {
          value: e.label,
          original: e.label
        },
        metadata: {
          description: e.keywords.join(", ")
        },
        f1: !0
      });
    }
    run(t) {
      qNe(t, e.view);
    }
  });
}
var y2a = class extends Ee {
  constructor() {
    super(), this._register(Ye(tWk));
    for (const e of Kir) this._register(rWk(e));
  }
};
y2a.ID = "workbench.contrib.customizeEditorActions", ls(y2a.ID, y2a, ds.AfterRestored);
var eei = class extends Ee {
  constructor(e) {
    super(), e.invokeFunction(t => t.get(wGe));
  }
};
eei.ID = "workbench.contrib.customizePrimitiveSourceWarmup", eei = re([C(0, wt)], eei), ls(eei.ID, eei, ds.Eventually);
var tei = class extends Ee {
  constructor(e) {
    super(), e.resumeFromStoredStatus();
  }
};
tei.ID = "workbench.contrib.skillMigrationResume", tei = re([C(0, Pje)], tei), ls(tei.ID, tei, ds.Eventually);
var sWk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.customize.clearPrimitiveAuthorshipCache",
        title: De(5395, "Clear Primitive Authorship Cache"),
        category: Kn.Developer,
        f1: !0,
        precondition: sy
      });
    }
    run(e) {
      e.get(ARr).resolve(e.get(wGe)).clearAuthorshipCache(), e.get(pi).info(k(5391, null));
    }
  },
  oWk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.customize.clearPrimitiveSourceCache",
        title: De(5396, "Clear Primitive Source Cache"),
        category: Kn.Developer,
        f1: !0,
        precondition: sy
      });
    }
    run(e) {
      e.get(ARr).resolve(e.get(wGe)).clearAllCaches(), e.get(pi).info(k(5392, null));
    }
  },
  aWk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.customize.forceSkillMigrationBanner",
        title: De(5397, "Force Skill Migration Banner"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy)
      });
    }
    async run(e) {
      await QHk({
        notificationService: e.get(pi),
        skillMigrationService: e.get(Pje)
      });
    }
  },
  cWk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.customize.clearForcedSkillMigrationBanner",
        title: De(5398, "Clear Forced Skill Migration Banner"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy)
      });
    }
    async run(e) {
      await JHk({
        notificationService: e.get(pi),
        skillMigrationService: e.get(Pje)
      });
    }
  };
Ye(sWk), Ye(oWk), Ye(aWk), Ye(cWk), I(), Hr(), ut(), ni(), wm(), pr(), W0(), Id(), Nc(), $i(), I();
var t8m = "workbench.action.openAutomationsEditor",
  lWk = "ide_automations_tab_no_search";
I(), Si(), ii(), we(), Qt(), nt(), Vn(), hh(), us(), BA(), Bx(), hlr(), mEt(), v0(), hXt();
var n8m = "workbench.editor.automations",
  uWk = "workbench.editor.automations.input",
  dWk = "cursor-automations",
  hWk = Fi("automations-editor-label-icon", Oe.robot, "Icon of the automations editor label."),
  S2a = class x7a extends p0 {
    get typeId() {
      return x7a.ID;
    }
    get resource() {
      return Ae.from({
        scheme: dWk,
        path: "cursor/automations"
      });
    }
    matches(t) {
      return super.matches(t) ? !0 : t instanceof x7a;
    }
    getName() {
      return "Automations";
    }
    getIcon() {
      return hWk;
    }
  };
S2a.ID = uWk, S2a.EditorID = n8m;
var nei = S2a,
  ylt = class extends jx {
    constructor(e, t, n, i, r) {
      super(ylt.ID, e, t, n), this.instantiationService = i, this.workbenchWorkspaceInstanceService = r, this._rendering = this._register(new on()), this._inputDisposable = this._register(new on());
    }
    createEditor(e) {}
    async setInput(e, t, n, i) {
      await super.setInput(e, t, n, i);
      const r = this.getContainer();
      if (r) {
        if (!this._rendering.value) {
          r.tabIndex = 0, r.setAttribute("role", "document"), r.style.outline = "none", r.style.background = "var(--glass-chat-surface-background, var(--cursor-bg-chrome))";
          const s = r.ownerDocument.createElement("div");
          s.className = "automations-editor-host", s.style.display = "flex", s.style.flexDirection = "column", s.style.height = "100%", s.style.width = "100%", r.appendChild(s);
          let o,
            a = !1;
          this._rendering.value = en(() => {
            a = !0, this._saveHandler = void 0, o?.dispose(), s.remove();
          }), Promise.resolve().then(() => (Hkb(), WAp)).then(({
            IdeAutomationsPanel: c
          }) => {
            a || (o = SG_(c, {
              workspace: this.workbenchWorkspaceInstanceService.workbenchWorkspace,
              setSaveHandler: l => {
                this._saveHandler = l;
              }
            }, s, this.instantiationService));
          }, Vr);
        }
        this._inputDisposable.value = e.onWillDispose(() => this._rendering.clear());
      }
    }
    save() {
      this._saveHandler?.();
    }
    focus() {
      super.focus(), this.getContainer()?.focus();
    }
    layout(e) {}
  };
ylt.ID = n8m, ylt = re([C(1, Gr), C(2, _n), C(3, wt), C(4, YUn)], ylt);
var pWk = class {
  canSerialize(e) {
    return e instanceof nei;
  }
  serialize(e) {
    return JSON.stringify({});
  }
  deserialize(e, t) {
    return new nei();
  }
};
yn.as(Bh.EditorPane).registerEditorPane(ZS.create(ylt, ylt.ID, "Automations"), [new uc(nei)]), yn.as(Bh.EditorFactory).registerEditorSerializer(nei.ID, pWk);
var mWk = class extends vt {
  constructor() {
    super({
      id: t8m,
      title: De(4833, "Open Automations")
    });
  }
  async run(e) {
    await e.get(hn).openEditor(new nei(), {
      pinned: !0,
      revealIfOpened: !0
    });
  }
};
Ye(mWk);
var gWk = class extends vt {
  constructor() {
    super({
      id: "workbench.action.automationsEditor.save",
      title: De(4834, "Save Automation"),
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyS,
        weight: 201,
        when: Uv.isEqualTo(ylt.ID)
      }
    });
  }
  run(e) {
    const t = e.get(hn).activeEditorPane;
    t instanceof ylt && t.save();
  }
};
Ye(gWk), I(), I(), nt(), DI(), we(), pr(), I(), Ve(), _0(), xo(), eo(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), RA(), Si(), qn(), Ar(), Yy(), hh(), ho(), Jw(), b_();