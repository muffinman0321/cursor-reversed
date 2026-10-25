function dMI(t, e) {
  switch (e) {
    case "skill":
      return t.skills;
    case "rule":
      return t.rules;
    case "mcp":
      return t.mcps;
    case "subagent":
      return t.subagents;
    case "command":
      return t.commands;
  }
}
async function hMI(t, e) {
  switch (e) {
    case "skill":
      return await t.getSkillDescriptors();
    case "rule":
      return await t.getRuleDescriptors();
    case "mcp":
      return await t.getMcpDescriptors();
    case "subagent":
      return await t.getSubagentDescriptors();
    case "command":
      return await t.getCommandDescriptors();
  }
}
function pMI(t) {
  return t.scopePolicy === "project" ? `workspace:${encodeURIComponent(t.serviceKey)}:${t.sourceId}` : t.sourceId;
}
function T4b(t) {
  const {
      services: e,
      isGlass: n,
      registerAsCacheClearTarget: i,
      disabled: r
    } = t,
    {
      primitiveSourceService: s,
      primitiveSourceServiceTarget: o,
      logService: a,
      workspaceContextService: l,
      workspaceCollectionService: c
    } = e,
    u = Ync(t.selectedProjects),
    [d, h] = btu(TQi),
    [p, f] = btu(UQe),
    [g, _] = btu(UQe),
    b = kon(s),
    y = kon(0),
    S = kon(!1),
    k = kon(new Map()),
    w = kon(new Map()),
    T = kon(new Map()),
    I = kon(l.getWorkspace().id);
  C4b(() => (S.current = !1, () => {
    S.current = !0;
  }), []);
  const A = su(() => {
      const $ = TQi(),
        H = UQe(),
        W = UQe(),
        z = new Map(),
        K = [...T.current.entries()];
      for (const G of ytu) {
        const Y = [];
        for (const [, Q] of K) for (const X of dMI(Q.descriptors, G)) {
          Y.push(X);
          const ee = k.current.get(X.id);
          z.set(X.id, ee ?? {
            service: Q.service,
            sourceId: X.id
          });
        }
        Object.assign($, Stu($, G, Y)), H[G] = K.length > 0 && K.every(([, Q]) => Q.loadState[G]), W[G] = K.some(([, Q]) => Q.loadFailures[G]);
      }
      k.current = z, h($), f(H), _(W);
    }),
    P = su(($, H, W, z, K, G) => {
      const Y = y.current,
        Q = `${$}:${K}`,
        X = (w.current.get(Q) ?? 0) + 1;
      w.current.set(Q, X);
      const ee = T.current.get($);
      ee !== void 0 && ee.loadFailures[K] && (ee.loadFailures = {
        ...ee.loadFailures,
        [K]: !1
      }, A()), hMI(H, K).then(ie => {
        if (!S.current && !z() && Y === y.current && X === w.current.get(Q)) {
          const re = T.current.get($);
          if (re === void 0) return;
          const se = bFb(ie, G, oe => oe.scope).map(oe => {
            const le = pMI({
              serviceKey: $,
              sourceId: oe.id,
              scopePolicy: G
            });
            if (k.current.set(le, {
              service: H,
              sourceId: oe.id
            }), G !== "project") return oe;
            const ce = W?.displayName,
              ae = W?.id;
            return {
              ...oe,
              id: le,
              ownerWorkspaceId: ae,
              ownerWorkspaceLabel: ce,
              sourceLabel: oe.sourceLabel ?? W?.subtitle ?? W?.displayName
            };
          });
          re.descriptors = Stu(re.descriptors, K, se), re.loadState = {
            ...re.loadState,
            [K]: !0
          }, re.loadFailures = {
            ...re.loadFailures,
            [K]: !1
          }, A();
        }
      }).catch(ie => {
        if (!S.current && !z() && Y === y.current && X === w.current.get(Q)) {
          const re = T.current.get($);
          re !== void 0 && (re.descriptors = Stu(re.descriptors, K, []), re.loadState = {
            ...re.loadState,
            [K]: !1
          }, re.loadFailures = {
            ...re.loadFailures,
            [K]: !0
          }, A()), a.error("[CustomizeEditor] Failed to load primitive sources:", ie);
        }
      });
    });
  C4b(() => {
    if (r) return;
    const $ = l.getWorkspace().id,
      H = n && u.length > 0 ? u.map(te => te.id).join("\0") : $;
    H !== I.current && (I.current = H, y.current++, T.current.clear(), k.current = new Map(), h(TQi()), f(UQe()), _(UQe()), b.current = s);
    let W = !1;
    const z = [],
      K = [],
      G = [],
      Y = () => W,
      Q = n && u.length > 0 ? u : [],
      X = (te, ie, re, se) => {
        if (!W) {
          T.current.set(te, {
            service: ie,
            descriptors: TQi(),
            loadState: UQe(),
            loadFailures: UQe()
          }), i && K.push(o.pushTarget(ie)), b.current = ie, z.push(ie.onDidChangeSkillDescriptors(() => P(te, ie, re, Y, "skill", se)), ie.onDidChangeRuleDescriptors(() => P(te, ie, re, Y, "rule", se)), ie.onDidChangeMcpDescriptors(() => P(te, ie, re, Y, "mcp", se)), ie.onDidChangeSubagentDescriptors(() => P(te, ie, re, Y, "subagent", se)), ie.onDidChangeCommandDescriptors(() => P(te, ie, re, Y, "command", se)));
          for (const oe of ytu) P(te, ie, re, Y, oe, se);
        }
      },
      ee = te => {
        const ie = UQe(),
          re = UQe();
        for (const se of ytu) ie[se] = !0, re[se] = !0;
        T.current.set(te, {
          service: s,
          descriptors: TQi(),
          loadState: ie,
          loadFailures: re
        }), A();
      };
    if (!n || Q.length === 0) X($, s, void 0, "all");else {
      X(`${$}:global`, s, void 0, "global");
      for (const te of Q) {
        if (te.workspaceIdentifier.id === $) {
          X(te.id, s, te, "project");
          continue;
        }
        c.createWorkspaceReference(te.workspaceIdentifier, Oc.Customizations).then(ie => {
          if (W) {
            ie.dispose();
            return;
          }
          G.push(ie);
          const se = ie.object.instantiationService.invokeFunction(oe => oe.get(WKe));
          X(te.id, se, te, "project");
        }).catch(ie => {
          W || (ee(te.id), a.error("[CustomizeEditor] Failed to resolve primitive source workspace:", ie));
        });
      }
    }
    return A(), () => {
      W = !0;
      for (const te of K) te.dispose();
      for (const te of z) te.dispose();
      for (const te of G) te.dispose();
    };
  }, [u, n, r]);
  const M = $ => k.current.get($) ?? {
      service: b.current,
      sourceId: $
    },
    N = su(($, H) => {
      const W = M($);
      W.service.openPrimitiveDescriptor(W.sourceId, H);
    }),
    O = su(($, H) => {
      const W = M($);
      return W.service.deletePrimitiveDescriptor(W.sourceId, H);
    }),
    U = su($ => {
      const H = new Map();
      for (const W of $) {
        const z = M(W.primitiveId),
          K = H.get(z.service) ?? [];
        K.push({
          primitiveId: z.sourceId,
          primitiveKind: W.primitiveKind
        }), H.set(z.service, K);
      }
      for (const [W, z] of H) W.resolvePrimitiveDescriptorAuthorship(z);
    }),
    j = su(($, H) => {
      const W = M($);
      W.service.setTeamRulePrimitiveEnabled(W.sourceId, H);
    });
  return {
    descriptors: d,
    loadState: p,
    loadFailures: g,
    openPrimitiveDescriptor: N,
    deletePrimitiveDescriptor: O,
    resolvePrimitiveDescriptorAuthorship: U,
    setTeamRulePrimitiveEnabled: j
  };
}
E(), xh(), bce();
import { useEffect as mMI, useMemo as H$n, useState as E4b } from "./react-runtime/react/esm-index-production.js";
function fMI(t) {
  const {
      services: e,
      isGlass: n
    } = t,
    {
      projectService: i,
      workspaceCollectionService: r,
      workspaceContextService: s,
      workspacesService: o,
      gitContextService: a
    } = e,
    l = I6n(s.onDidChangeWorkspaceFolders, s.onDidChangeWorkspaceName),
    [c, u] = E4b(() => i.settingsWorkspaceProjects.value),
    [d, h] = E4b(() => n ? r.getMaterializedWorkspaceIdentifiers() : []);
  mMI(() => {
    if (!n) return;
    const w = i.settingsWorkspaceProjects.onChange(I => {
        u(I);
      }),
      T = r.onDidChangeMaterializedWorkspaceIdentifiers(I => {
        h(I);
      });
    return () => {
      w.dispose(), T.dispose();
    };
  }, [n, i, r]);
  const p = em({
      queryKey: [...$P.all, "workspaceFolders", s.getWorkspace().id, l],
      queryFn: async () => {
        const w = s.getWorkspace();
        return cRI({
          folders: w.folders,
          resolveWorkspaceIdentifier: T => o.getSingleFolderWorkspaceIdentifier(T)
        });
      }
    }).data,
    f = H$n(() => n ? hRI(c, d) : [], [n, c, d]),
    g = em({
      queryKey: [...$P.all, "glassWorkspaceTargetsWorktreeMetadata", f.map(w => [w.id, w.repoUrls?.join("|") ?? ""])],
      queryFn: () => fRI(f, a),
      enabled: n
    }).data,
    _ = H$n(() => {
      if (n) return g ?? f;
      const w = new Map();
      for (const T of p ?? []) w.set(T.id, T);
      return [...w.values()];
    }, [n, g, f, p]),
    b = H$n(() => _.map(w => ({
      id: w.id,
      displayName: w.displayName,
      subtitle: w.subtitle
    })), [_]),
    y = H$n(() => kRI(_), [_]),
    S = H$n(() => y.map(w => ({
      id: w.id,
      displayName: w.displayName
    })), [y]),
    k = H$n(() => {
      const w = new Map();
      for (const T of _) w.set(T.id, T);
      return w;
    }, [_]);
  return {
    workspaceFoldersVersion: l,
    localProjects: _,
    localProjectTargets: b,
    projectInstallTargets: y,
    projectInstallTargetOptions: S,
    localProjectsById: k
  };
}
import { jsx as M5, jsxs as eJs } from "./react-runtime/react/esm-jsx-runtime-production.js";
fMi();
var gMI = "ide_customize_callout";
function vMI({
  currentAuthId: t,
  services: e
}) {
  const {
      analyticsService: n,
      cursorCredsService: i,
      experimentRefreshService: r,
      experimentService: s,
      openerService: o,
      storageService: a
    } = e,
    l = VxI({
      isSignedIn: t.length > 0
    }),
    c = vuv(r, t, l),
    u = Xuw(s, "customize_grok_bot_callout", "enabled", l && c, t),
    [d, h] = fNt(() => a.getBoolean(lFb, -1, !1)),
    p = su(() => {
      n.trackEvent("grok_bot.download.clicked", {
        source: "customize"
      }), o.open(oFb({
        source: gMI
      }, {
        backendUrl: i.getBackendUrl()
      }), {
        openExternal: !0
      });
    }),
    f = su(() => {
      a.store(lFb, !0, -1, 0), h(!0);
    });
  return KxI({
    experimentEnabled: u,
    dismissed: d
  }) ? M5(KDs, {
    action: {
      label: "Get Grok Bot",
      onClick: p
    },
    ariaLabel: "Meet Grok Bot",
    description: "AI teammates you can give real work to",
    leading: M5(VVr, {
      "aria-hidden": "true",
      overflow: "visible",
      size: 24,
      title: ""
    }),
    onDismiss: f,
    title: "Meet Grok Bot"
  }) : null;
}
function I4b(t) {
  return M5(kCs, {
    client: pFb,
    children: M5(_MI, {
      ...t
    })
  });
}
function _MI({
  services: t,
  defaultUsageAgentHeader: e,
  breadcrumbNode: n,
  onCustomizeViewChange: i,
  onNavigateToViewChange: r,
  viewHandleRef: s
}) {
  const {
      adminSettingsService: o,
      analyticsService: a,
      clipboardService: l,
      configurationService: c,
      cursorAuthenticationService: u,
      cursorCredsService: d,
      experimentService: h,
      instantiationService: p,
      labelService: f,
      mcpInstallationService: g,
      notificationService: _,
      pluginsProviderService: b,
      skillPublicationService: y,
      workbenchEnvironmentService: S,
      workspaceCollectionService: k,
      workspaceContextService: w
    } = t,
    T = S.isGlass === !0,
    I = wq(() => ({
      workspaceIdentifier: w.getWorkspace(),
      displayName: "Workbench",
      instantiationService: p
    }), [p, w]),
    A = wq(() => mNn(u), [u]),
    P = $Be(h, "sharepoint_team_connector"),
    M = wq(() => rRI({
      authService: u,
      refreshPluginCache: () => b.refreshMarketplacePlugins(A),
      requestPluginsRefresh: () => b.requestPluginsRefresh(),
      sharepointConnectEnabled: P
    }), [u, b, A, P]),
    N = wq(() => aRI(u), [u]),
    O = I6n(u.onDidChangeTeamIds, u.onDidChangeAccessToken),
    U = u.getCurrentAuthId() ?? "",
    [j, $] = fNt(() => o.getCached());
  FZs(() => {
    const Gn = o.onDidChange($);
    return () => Gn.dispose();
  }, [o]);
  const [H, W] = fNt(void 0);
  FZs(() => {
    let Gn = !1;
    const Ei = () => {
      u.getScopedDashboardProfile().then(An => {
        Gn || W(An.numericId);
      }).catch(() => {
        Gn || W(void 0);
      });
    };
    Ei();
    const Pn = u.onDidChangeAccessToken(Ei);
    return () => {
      Gn = !0, Pn.dispose();
    };
  }, [u]);
  const z = wq(() => `team:${u.getTeamId() ?? "none"}:auth:${O}`, [u, O]),
    K = wq(() => u.getTeamId() ? j.allowUserLocalPluginImports !== !1 : !0, [j, O, u]),
    G = $Be(h, "team_marketplace_mcps"),
    Y = $Be(h, "marketplace_origin_distribution"),
    Q = $Be(h, "customize_page_leaderboard_enabled"),
    X = $Be(h, "customize_manage_scope_multiselect"),
    ee = $Be(h, "customize_hooks_execution_log_detail"),
    te = $Be(h, "customize_global_search"),
    ie = $Be(h, "customize_plugin_detail_mcp_management"),
    re = $Be(h, "publish_user_skills"),
    se = QAI(t).data ?? void 0,
    oe = JAI(t).data,
    le = eRI(t, !0).data,
    ce = ZAI(t).data === !0,
    [ae, de] = fNt(0);
  FZs(() => {
    const Gn = c.onDidChangeConfiguration(Ei => {
      Ei.affectsConfiguration(e6e) && de(Pn => Pn + 1);
    });
    return () => Gn.dispose();
  }, [c]);
  const ue = wq(() => {
      if (!T) return;
      const Gn = u6v(new u5i(c), !0);
      return Y$w(Gn);
    }, [ae, T, c]),
    pe = wq(() => T ? p.invokeFunction(Gn => Gn.get($me)) : void 0, [T, p]),
    me = wq(() => T ? p.invokeFunction(Gn => Gn.get(Jp)) : void 0, [T, p]),
    fe = wq(() => T ? p.invokeFunction(Gn => Gn.get(oa)) : void 0, [T, p]),
    be = fMI({
      services: t,
      isGlass: T
    }),
    {
      workspaceFoldersVersion: ge,
      localProjects: _e,
      localProjectTargets: Ee,
      projectInstallTargets: ye,
      projectInstallTargetOptions: Te,
      localProjectsById: Ce
    } = be,
    [De, Re] = fNt(void 0),
    [Me, Fe] = fNt(void 0),
    [we, $e] = fNt(void 0),
    Le = nFb(su(Gn => {
      if (me === void 0) return () => {};
      const Ei = me.onDidChangeActiveAgentId(() => Gn());
      return () => Ei.dispose();
    }), su(() => me?.getActiveAgentId()), () => {}),
    qe = I6n(fe === void 0 ? void 0 : Gn => fe.agents.onChange(Gn)),
    Ue = wq(() => Le === void 0 ? void 0 : fe?.getAgentHeader(Le), [Le, qe, fe]),
    Pe = e ?? Ue,
    Oe = Pe?.id,
    [Je, it] = fNt(0);
  FZs(() => {
    if (Pe === void 0) return;
    const Gn = [Pe.environment.onChange(() => it(Ei => Ei + 1)), Pe.trackedGitRepos.onChange(() => it(Ei => Ei + 1)), Pe.location?.onChange(() => it(Ei => Ei + 1))];
    return () => {
      for (const Ei of Gn) Ei?.dispose();
    };
  }, [Pe]);
  const rt = I6n(pe?.onDidChangeActiveWorkspace),
    Ke = wq(() => vRI({
      agentHeader: Pe,
      activeWorkspaceIdentifier: pe?.getActiveWorkspaceIdentifier()
    }), [Pe, Je, rt, pe]),
    nt = T || Ee.length > 0,
    ze = nt ? we : void 0,
    ct = I6n(pe?.onDidChangePreferredWorkspace),
    ht = wq(() => De !== void 0 && _e.some(Gn => Gn.id === De) && (Oe === void 0 || Me === Oe) ? De : T && Oe !== void 0 ? AFb({
      targets: _e,
      candidates: Ke
    }) : SRI({
      targets: _e,
      candidates: T ? Ke : void 0,
      preferredWorkspaceIdentifier: T ? pe?.getPreferredWorkspaceIdentifier() : void 0,
      isCurrentWorkspace: Gn => w.isCurrentWorkspace(Gn)
    }), [T, _e, De, Me, Oe, Ke, pe, w, ct]),
    xe = Ync(wq(() => xm((ze ?? []).map(Gn => Ce.get(Gn))), [ze, Ce])),
    lt = Ync(wq(() => ht === void 0 ? [] : xm([Ce.get(ht)]), [ht, Ce])),
    He = T4b({
      services: t,
      isGlass: T,
      selectedProjects: xe,
      registerAsCacheClearTarget: !0
    }),
    Ne = T4b({
      services: t,
      isGlass: T,
      selectedProjects: lt,
      registerAsCacheClearTarget: !1,
      disabled: !T
    }),
    tt = T ? Ne : He,
    ot = KPI({
      services: t,
      isGlass: T,
      grpcProvider: A,
      allowUserLocalPluginImports: K,
      projectInstallTargets: ye,
      localProjectsById: Ce
    }),
    gt = API({
      services: t,
      grpcProvider: A,
      manageTeamMarketplaceClient: M
    }),
    pt = re && Znc({
      teamId: u.getTeamId(),
      marketplaces: ot.cachedMarketplaces,
      isTeamPluginsAdmin: ce
    }) === "allowed",
    mt = tRI(t).data ?? void 0,
    bt = nRI(t).data ?? void 0,
    It = wq(() => {
      const Gn = w.getWorkspace(),
        Ei = f.getWorkspaceLabel(Gn, {
          verbose: 0
        }).trim();
      return Ei.length > 0 ? Ei : Gn.folders.length > 1 ? "Current Workspace" : Gn.folders[0]?.name;
    }, [ge, w, f]),
    Et = iRI(t, ge).data,
    Tt = wq(() => {
      const Gn = Et?.repoOwner?.trim(),
        Ei = Et?.repoName?.trim();
      return Gn && Ei ? `${Gn}/${Ei}` : Ei || It;
    }, [Et, It]),
    Gt = uMI({
      services: t,
      userEmail: mt,
      workspaceName: It,
      enablePluginDetailMcpManagement: ie,
      installedPluginIdSet: ot.installedPluginIdSet,
      saveInstallVariables: ot.saveInstallVariables
    }),
    jt = su((Gn, Ei, Pn) => {
      a.trackEvent("primitive.manage_action", {
        location: "customize",
        primitiveKind: Gn,
        action: Ei,
        ...(Pn?.scope !== void 0 ? {
          scope: Pn.scope
        } : {})
      });
    }),
    {
      manage: Ft,
      knowledgeBaseUserRuleDescriptors: Wt,
      accountMcpAdd: nn,
      accountMcpEdit: tn
    } = xPI({
      services: t,
      isGlass: T,
      manageProjects: xe,
      localProjects: _e,
      managePrimitiveDescriptorSource: He,
      trackPrimitiveManageAction: jt
    });
  _Mv(h, "customize_hooks_execution_log_detail", (Ft.hookExecutionLog?.length ?? 0) > 0);
  const gn = He.descriptors.skills,
    Tn = ot.installedUiPlugins,
    {
      pendingPublications: In,
      runningOperations: en
    } = wMv(y),
    wn = wq(() => UxI({
      skillDescriptors: gn,
      installedPlugins: Tn,
      currentUserId: H,
      pendingPublications: In,
      runningOperations: en
    }), [gn, Tn, H, In, en]),
    fn = wq(() => M5($It, {
      services: {
        workspace: I,
        workspaceCollectionService: k
      },
      children: M5(BxI, {})
    }), [I, k]),
    xn = wq(() => ({
      ...He.descriptors,
      rules: [...Wt, ...He.descriptors.rules],
      skills: wn
    }), [He.descriptors, Wt, wn]),
    di = wq(() => ({
      ...tt.descriptors,
      rules: [...Wt, ...tt.descriptors.rules]
    }), [tt.descriptors, Wt]),
    Vn = su((Gn, Ei) => {
      jt(Ei, "open"), He.openPrimitiveDescriptor(Gn, Ei);
    }),
    Ti = su((Gn, Ei) => {
      jt(Ei, "open"), tt.openPrimitiveDescriptor(Gn, Ei);
    }),
    hi = su(async Gn => {
      jt("skill", "publish"), await y.publishSkill({
        skill: Gn
      });
    }),
    Ai = su(async Gn => {
      const Ei = Gn.pluginId;
      if (Ei === void 0) {
        _.error("This skill is not linked to a published plugin, so it cannot be synced.");
        return;
      }
      jt("skill", "sync"), await y.syncSkill({
        skill: Gn,
        pluginId: Ei
      });
    }),
    Ci = su(async Gn => {
      const Ei = Gn.pluginId;
      if (Ei === void 0) {
        _.error("This skill is not linked to a published plugin, so it cannot be unpublished.");
        return;
      }
      jt("skill", "unpublish"), await y.unpublishSkill({
        skill: Gn,
        pluginId: Ei
      });
    }),
    un = su(Gn => {
      const Ei = Gn.pluginId;
      if (Ei === void 0) {
        _.error("This skill is not linked to a published plugin, so it has no link to copy.");
        return;
      }
      jt("skill", "copy-link"), Onc({
        clipboardService: l,
        notificationService: _,
        link: Lnc({
          websiteUrl: d.getWebsiteUrl(),
          pluginId: Ei
        })
      });
    }),
    Ln = su(Gn => {
      t.commandService.executeCommand("workbench.action.openBrowserEditor", {
        url: Gn
      });
    }),
    Jn = su(Gn => {
      l.writeText(Gn);
    }),
    Pi = su(Gn => {
      tt.resolvePrimitiveDescriptorAuthorship(Gn);
    }),
    Mi = su(Gn => {
      Re(Gn), Fe(Oe);
    }),
    $n = su(Gn => {
      $e(Gn);
    }),
    Nn = Q && j.marketplaceLeaderboardDisabled !== !0;
  return eJs(_X.Provider, {
    allMarketplacePlugins: ot.allMarketplacePlugins ?? [],
    configuredVariablesByPluginId: ot.configuredVariablesByPluginId,
    contentMaxWidth: ue,
    copyToClipboard: Jn,
    enabledInstallScopesByPluginId: ot.enabledInstallScopesByPluginId,
    extensionPluginIds: ot.extensionPluginIdSet,
    hasLoadedMarketplacePlugins: ot.hasLoadedMarketplacePlugins,
    hasTeam: u.getTeamId() !== void 0,
    hasTeamConfiguredVariablesByPluginId: ot.hasTeamConfiguredVariablesByPluginId,
    importedPluginIds: ot.importedPluginIdSet,
    installModeByPluginId: ot.installModeByPluginId,
    installedPluginIdSet: ot.installedPluginIdSet,
    installedPlugins: ot.installedUiPlugins,
    installedProjectIdsByPluginId: ot.installedPluginProjectIds,
    isLoadingInstalls: ot.isLoadingInstalls,
    localProjects: Te,
    marketplaces: ot.cachedMarketplaces,
    onAddMarketplace: gt.handleAddMarketplace,
    onAddPluginFromLocalRepo: K ? gt.handleAddPluginFromLocalRepo : void 0,
    onCopySkillLink: re ? un : void 0,
    onInstall: ot.handleInstall,
    onInstallToProject: ot.handleInstallToProject,
    onOpenDocsUrl: Ln,
    onOpenPrimitiveSource: Vn,
    onPickLocalFolder: K ? gt.handlePickLocalFolder : void 0,
    onPublishSkill: pt ? hi : void 0,
    onSelectedUsageWorkspaceChange: T ? Mi : void 0,
    onSyncSkill: re ? Ai : void 0,
    onUninstall: ot.handleUninstall,
    onUninstallFromProject: ot.handleUninstallFromProject,
    onUninstallScope: ot.handleUninstallScope,
    onUnpublishSkill: re ? Ci : void 0,
    pluginsByMarketplaceId: ot.cachedPluginsByMarketplaceId,
    primaryInstallScopeByPluginId: ot.primaryInstallScopeByPluginId,
    primitiveDescriptorLoadFailures: He.loadFailures,
    primitiveDescriptorLoadState: He.loadState,
    primitiveDescriptors: xn,
    selectedUsageWorkspaceId: ht,
    teamDisplayName: se,
    teamInstallCountByPluginId: ot.teamPluginPopularity.installCountByPluginId,
    teamPinnedPlugins: ot.teamPinnedPlugins,
    usageWorkspaceOptions: nt ? Ee : void 0,
    userDisplayName: bt,
    userLocalPluginIds: ot.localPluginIdSet,
    workspaceName: Tt,
    children: [M5(xAI, {
      mcpInstallationService: g
    }), M5(iAI, {
      onOpenChange: nn.onOpenChange,
      onSubmit: nn.submit,
      open: nn.open
    }), M5(kAI, {
      onClose: tn.close,
      onSubmit: tn.submit,
      target: tn.target
    }), eJs(_X.Root, {
      children: [M5(_X.Controller, {
        banner: M5(vMI, {
          currentAuthId: U,
          services: t
        }),
        breadcrumbSlot: n ?? null,
        handleRef: s,
        onSelectedManageWorkspaceChange: nt ? $n : void 0,
        onViewChange: i,
        registerNavigate: r,
        usageCacheKey: z
      }), M5(_X.Browse, {
        children: Nn ? M5(_X.Leaderboard, {
          fetchTeamPrimitiveUsage: N,
          onOpenUsagePrimitiveSource: Ti,
          resolvePrimitiveDescriptorAuthorship: Pi,
          usagePrimitiveDescriptorLoadFailures: tt.loadFailures,
          usagePrimitiveDescriptorLoadState: tt.loadState,
          usagePrimitiveDescriptors: di,
          children: T ? M5(_X.Leaderboard.WorkspaceSelector, {}) : null
        }) : null
      }), eJs(_X.Manage, {
        port: Ft,
        skillsBanner: fn,
        children: [X ? null : M5(_X.Manage.SingleScope, {}), ee ? M5(_X.Manage.HookLogDetails, {}) : null]
      }), M5(_X.Detail, {
        port: Gt,
        children: T ? M5(_X.Detail.GlassChrome, {}) : null
      }), te ? M5(_X.GlobalSearch, {}) : null, eJs(_X.TeamMarketplace, {
        client: M,
        directoryGroups: oe ?? [],
        onAfterDelete: gt.handleAfterDeleteTeamMarketplace,
        children: [ce ? M5(_X.TeamMarketplace.Admin, {}) : null, G ? M5(_X.TeamMarketplace.McpAuthoring, {}) : null, M5(_X.TeamMarketplace.AccessGrants, {
          organizationGroups: le ?? []
        }), Y ? M5(_X.TeamMarketplace.OriginDistribution, {}) : null, re ? M5(_X.TeamMarketplace.UserPublish, {}) : null]
      })]
    })]
  });
}
function bMI(t, e, n) {
  const i = aFb(e),
    r = t.ownerDocument.createElement("div");
  r.style.height = "100%", r.style.width = "100%", t.appendChild(r);
  const s = {
      node: null,
      emitter: new Ze()
    },
    o = {
      current: null
    };
  function a() {
    const d = nFb(h => {
      const p = s.emitter.event(h);
      return () => p.dispose();
    }, () => s.node);
    return M5(I4b, {
      breadcrumbNode: d,
      onCustomizeViewChange: n?.onCustomizeViewChange,
      onNavigateToViewChange: n?.onNavigateToViewChange,
      services: i,
      viewHandleRef: o
    });
  }
  const l = Qr(t),
    c = pV.get(l) ?? l.document.body,
    u = NxI.createRoot(r);
  return u.render(M5(mF, {
    root: c,
    children: M5(a, {})
  })), {
    dispose: () => {
      queueMicrotask(() => {
        u.unmount(), r.remove(), s.emitter.dispose();
      });
    },
    setBreadcrumbPortalNode: d => {
      s.node = d, s.emitter.fire();
    },
    focusSearch: () => {
      o.current?.focusSearch();
    }
  };
}
var x4b = "workbench.editor.customize",
  yMI = "workbench.editor.customize.input",
  SMI = "cursor-customize",
  kMI = Xa("customize-editor-label-icon", yt.extensions, "Icon of the customize editor label."),
  ktu = class ebu extends MA {
    get typeId() {
      return ebu.ID;
    }
    get resource() {
      return st.from({
        scheme: SMI,
        path: "cursor/customize"
      });
    }
    matches(e) {
      return super.matches(e) ? !0 : e instanceof ebu;
    }
    getName() {
      return "Customize";
    }
    getIcon() {
      return kMI;
    }
  };
ktu.ID = yMI, ktu.EditorID = x4b;
var EQi = ktu,
  jQe = class extends xX {
    constructor(t, e, n, i) {
      super(jQe.ID, t, e, n), this.instantiationService = i, this._inputDisposable = this._register(new ei()), this._navigate = new df();
    }
    createEditor(t) {}
    async setInput(t, e, n, i) {
      await super.setInput(t, e, n, i);
      const r = this.getContainer();
      if (!r) return;
      const s = e?.initialView;
      s !== void 0 && this.navigateToView(s), this._rendering || (r.tabIndex = 0, r.setAttribute("role", "document"), r.style.outline = "none", r.style.background = "var(--glass-chat-surface-background, var(--cursor-bg-chrome))", this._rendering = bMI(r, this.instantiationService, {
        onNavigateToViewChange: o => {
          o !== void 0 && this._navigate.complete(o);
        }
      })), this._lastLayout && this._rendering?.layout && this._rendering.layout(this._lastLayout), this._inputDisposable.value = t.onWillDispose(() => {
        this._rendering?.dispose(), this._rendering = void 0, this._navigate.cancel(), this._navigate = new df();
      });
    }
    navigateToView(t) {
      this._navigate.p.then(e => e(t), () => {});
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
    layout(t) {
      this._lastLayout = t, this._rendering?.layout?.(t);
    }
    dispose() {
      this._rendering?.dispose(), this._rendering = void 0, this._inputDisposable.clear(), this._navigate.cancel(), super.dispose();
    }
  };
jQe.ID = x4b, jQe = Ae([F(1, Ul), F(2, yi), F(3, _n)], jQe);
var wMI = class {
  canSerialize(t) {
    return t instanceof EQi;
  }
  serialize(t) {
    return JSON.stringify({});
  }
  deserialize(t, e) {
    return new EQi();
  }
};
ss(), Wm(), ug(), Vi(), A_(), Gs(), $o(), Lt(), kt(), sa(), znc(), pDs(), E(), Lt();
async function A4b(t) {
  const {
      notificationService: e,
      skillMigrationService: n
    } = t,
    {
      storeMounted: i
    } = await n.enableDevForcedOffer();
  if (!i) {
    e.warn(D(5399, null));
    return;
  }
  e.info(D(5400, null));
}
async function R4b(t) {
  await t.skillMigrationService.clearDevForcedOffer(), t.notificationService.info(D(5401, null));
}
Xi(), wr(), ao(), aN(), Qnc(), Ss(), LJt(), zbe(), Vze();
var CMI = "workbench.action.customize.focusSearch";
Ui.as(Vv.EditorPane).registerEditorPane(YD.create(jQe, jQe.ID, "Customize"), [new qp(EQi)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(EQi.ID, wMI);
var TMI = class extends ln {
    constructor() {
      super({
        id: RRi,
        title: {
          value: D(5390, null),
          original: "Open Customize"
        },
        f1: !0
      });
    }
    async run(t, e) {
      const n = t.get(mr);
      t.get(Zr).trackEvent("marketplace.editor_opened", {
        source: e?.source ?? "open_customize_action",
        page_type: "customize"
      });
      const r = {
          pinned: !0,
          revealIfOpened: !0
        },
        s = await n.openEditor(new EQi(), r);
      e?.initialView !== void 0 && s instanceof jQe && s.navigateToView(e.initialView);
    }
  },
  EMI = class extends ln {
    constructor() {
      super({
        id: CMI,
        title: xt(5393, "Focus Customize Search"),
        f1: !0,
        precondition: X4.isEqualTo(jQe.ID),
        keybinding: {
          primary: dt.CtrlCmd | Xe.KeyF,
          when: X4.isEqualTo(jQe.ID),
          weight: 100
        }
      });
    }
    run(t) {
      const e = t.get(mr).activeEditorPane;
      e instanceof jQe && e.focusSearch();
    }
  };
Ht(EMI);
var IMI = class extends ln {
  constructor() {
    super({
      id: Xnc,
      title: xt(5394, "Open Skill Publishing Logs"),
      category: Zi.Developer,
      f1: !0
    });
  }
  run(t) {
    const n = t.get(cs).isGlass ? t.get(kr).getWorkspace().id : void 0;
    o5w(t.get(gA), t.get(KT), n);
  }
};
Ht(IMI);
function xMI(t) {
  return Ht(class extends ln {
    constructor() {
      super({
        id: t.commandId,
        title: {
          value: t.label,
          original: t.label
        },
        metadata: {
          description: t.keywords.join(", ")
        },
        f1: !0
      });
    }
    run(e) {
      O4e(e, t.view);
    }
  });
}
var wtu = class extends at {
  constructor() {
    super(), this._register(Ht(TMI));
    for (const t of y2n) this._register(xMI(t));
  }
};
wtu.ID = "workbench.contrib.customizeEditorActions", Wo(wtu.ID, wtu, Ho.AfterRestored);
var IQi = class extends at {
  constructor(t) {
    super(), t.invokeFunction(e => e.get(WKe));
  }
};
IQi.ID = "workbench.contrib.customizePrimitiveSourceWarmup", IQi = Ae([F(0, _n)], IQi), Wo(IQi.ID, IQi, Ho.Eventually);
var xQi = class extends at {
  constructor(t) {
    super(), t.resumeFromStoredStatus();
  }
};
xQi.ID = "workbench.contrib.skillMigrationResume", xQi = Ae([F(0, UDe)], xQi), Wo(xQi.ID, xQi, Ho.Eventually);
var AMI = class extends ln {
    constructor() {
      super({
        id: "workbench.action.customize.clearPrimitiveAuthorshipCache",
        title: xt(5395, "Clear Primitive Authorship Cache"),
        category: Zi.Developer,
        f1: !0,
        precondition: Sm
      });
    }
    run(t) {
      t.get(BZs).resolve(t.get(WKe)).clearAuthorshipCache(), t.get($r).info(D(5391, null));
    }
  },
  RMI = class extends ln {
    constructor() {
      super({
        id: "workbench.action.customize.clearPrimitiveSourceCache",
        title: xt(5396, "Clear Primitive Source Cache"),
        category: Zi.Developer,
        f1: !0,
        precondition: Sm
      });
    }
    run(t) {
      t.get(BZs).resolve(t.get(WKe)).clearAllCaches(), t.get($r).info(D(5392, null));
    }
  },
  PMI = class extends ln {
    constructor() {
      super({
        id: "workbench.action.customize.forceSkillMigrationBanner",
        title: xt(5397, "Force Skill Migration Banner"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm)
      });
    }
    async run(t) {
      await A4b({
        notificationService: t.get($r),
        skillMigrationService: t.get(UDe)
      });
    }
  },
  MMI = class extends ln {
    constructor() {
      super({
        id: "workbench.action.customize.clearForcedSkillMigrationBanner",
        title: xt(5398, "Clear Forced Skill Migration Banner"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm)
      });
    }
    async run(t) {
      await R4b({
        notificationService: t.get($r),
        skillMigrationService: t.get(UDe)
      });
    }
  };
Ht(AMI), Ht(RMI), Ht(PMI), Ht(MMI), E(), E(), kt(), ED(), Ve(), To(), E(), ut(), nx(), ba(), ta(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), cM(), vs(), Ri(), na(), Xk(), v_(), Vo(), W1(), o_();
var DMI = Ct("<div class=feedback-pane-body><div class=feedback-type-grid></div><textarea class=feedback-textarea></textarea><div class=feedback-screenshot-section><div class=feedback-screenshot-grid>"),
  NMI = Ct("<span class=feedback-error-message>Please describe your feedback"),
  LMI = Ct("<span class=feedback-error-message>Couldn't send. Try again."),
  P4b = Ct("<div class=feedback-pane-footer><div>"),
  OMI = Ct("<div class=feedback-pane-backdrop><div class=feedback-pane-container><div class=feedback-pane-header><div class=feedback-pane-title>Send Feedback</div><div>"),
  FMI = Ct('<div class="feedback-pane-body feedback-success"><div class=feedback-success-icon>\u2713</div><div class=feedback-success-title>Thanks for your feedback!</div><div class=feedback-success-message>Your feedback has been sent to the Cursor team.'),
  BMI = Ct("<div><div class=feedback-type-button-title></div><div class=feedback-type-button-description>"),
  UMI = Ct("<div class=feedback-screenshot-preview><img alt=Screenshot><div>"),
  jMI = Ct("<div class=feedback-screenshot-dropzone>Attach screenshot"),
  $MI = Ct("<input type=file accept=image/*>"),
  M4b = Xa("feedback-close", yt.x, "Icon for closing the feedback pane."),
  D4b = ys(!1),
  N4b = ys(!1);