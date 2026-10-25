function jPI(t) {
  const {
      services: e,
      isGlass: n,
      projectInstallTargets: i,
      localProjectsById: r,
      allMarketplacePlugins: s,
      getProjectInstallKey: o
    } = t,
    {
      analyticsService: a,
      fileService: l,
      logService: c,
      pluginsProviderService: u,
      telemetryService: d,
      workspaceCollectionService: h,
      workspaceContextService: p
    } = e,
    [f, g] = gtu(() => new Map()),
    [_, b] = gtu(() => new Map()),
    [y, S] = gtu(() => new Map()),
    k = BPI(() => {
      const K = f,
        G = _,
        Y = y;
      if (G.size === 0 && Y.size === 0) return K;
      const Q = new Map();
      for (const [X, ee] of K) Q.set(X, new Set(ee));
      for (const [X, ee] of G) {
        const te = Q.get(X) ?? new Set();
        for (const ie of ee) te.add(ie);
        Q.set(X, te);
      }
      for (const [X, ee] of Y) {
        const te = Q.get(X);
        if (te) {
          for (const ie of ee) te.delete(ie);
          te.size === 0 && Q.delete(X);
        }
      }
      return Q;
    }, [f, _, y]),
    w = jo(i),
    T = jo(r),
    I = jo(s),
    A = K => {
      const G = new Map();
      for (const Y of K) {
        const Q = DNi(Y);
        Q && G.set(Q, Y.id);
      }
      return G;
    },
    P = async (K, G) => {
      const Y = new Map(),
        Q = await Promise.allSettled(K.map(async X => {
          if (!Kl(X.workspaceIdentifier)) return;
          const ee = st.joinPath(X.workspaceIdentifier.uri, ".cursor", "settings.json");
          let te;
          try {
            te = (await l.readFile(ee)).value.toString();
          } catch {
            return;
          }
          let ie;
          try {
            ie = VT(te);
          } catch (se) {
            Sr(se);
            return;
          }
          if (!ie || typeof ie != "object" || !("plugins" in ie) || !ie.plugins || typeof ie.plugins != "object") return;
          const re = ie.plugins;
          for (const [se, oe] of Object.entries(re)) {
            if (oe.enabled !== !0 || oe.gitUrl) continue;
            const le = G.get(se);
            if (!le) continue;
            const ce = Y.get(le) ?? new Set();
            ce.add(X.id), Y.set(le, ce);
          }
        }));
      for (const X of Q) X.status === "rejected" && Sr(X.reason);
      return Y;
    },
    M = UPI(0),
    N = K => {
      b(G => {
        const Y = new Map();
        for (const [Q, X] of G) {
          const ee = K.get(Q),
            te = new Set();
          for (const ie of X) ee?.has(ie) || te.add(ie);
          te.size > 0 && Y.set(Q, te);
        }
        return Y;
      }), S(G => {
        const Y = new Map();
        for (const [Q, X] of G) {
          const ee = K.get(Q),
            te = new Set();
          for (const ie of X) ee?.has(ie) && te.add(ie);
          te.size > 0 && Y.set(Q, te);
        }
        return Y;
      });
    },
    O = su(async () => {
      const K = ++M.current,
        G = w.current,
        Y = I.current;
      if (Y === void 0) return;
      if (Y.length === 0 || G.length === 0) {
        if (K === M.current) {
          const ee = new Map();
          g(ee), N(ee);
        }
        return;
      }
      const Q = A(Y),
        X = await P(G, Q);
      K === M.current && (g(X), N(X));
    });
  ftu(() => {
    O().then(void 0, Sr);
  }, [i, s, O]), ftu(() => {
    const K = u.onDidPluginsChange(() => {
      O().then(void 0, Sr);
    });
    return () => K.dispose();
  }, [u, O]), ftu(() => RAI(() => {
    M.current++, g(new Map()), b(new Map()), S(new Map());
  }), []);
  const U = su(({
      pluginId: K,
      projectId: G
    }) => {
      b(Y => {
        const Q = new Map(Y),
          X = new Set(Q.get(K) ?? []);
        return X.add(G), Q.set(K, X), Q;
      }), S(Y => {
        const Q = new Map(Y),
          X = Q.get(K);
        if (X) {
          const ee = new Set(X);
          ee.delete(G), ee.size === 0 ? Q.delete(K) : Q.set(K, ee);
        }
        return Q;
      });
    }),
    j = su(({
      pluginId: K,
      projectId: G
    }) => {
      S(Y => {
        const Q = new Map(Y),
          X = new Set(Q.get(K) ?? []);
        return X.add(G), Q.set(K, X), Q;
      }), b(Y => {
        const Q = new Map(Y),
          X = Q.get(K);
        if (X) {
          const ee = new Set(X);
          ee.delete(G), ee.size === 0 ? Q.delete(K) : Q.set(K, ee);
        }
        return Q;
      });
    }),
    $ = async (K, G) => {
      const Y = DNi(K),
        Q = await h.createWorkspaceReference(G, Oc.Customizations);
      try {
        const ee = Q.object.instantiationService.invokeFunction(te => te.get(Gx));
        await ee.installProjectPlugin({
          type: "first-party",
          key: Y
        }), MNi(ee);
      } finally {
        Q.dispose();
      }
    },
    H = su(async (K, G) => {
      const Y = o(K.id) ?? DNi(K),
        Q = await h.createWorkspaceReference(G, Oc.Customizations);
      try {
        const ee = Q.object.instantiationService.invokeFunction(te => te.get(Gx));
        await ee.removeProjectPlugin(Y), MNi(ee);
      } finally {
        Q.dispose();
      }
    }),
    W = su(async (K, G) => {
      const Y = T.current.get(G);
      if (!Y) throw new Error(`Project "${G}" is no longer available`);
      if (!qeu(Y)) {
        c.warn("[CustomizeEditor] Skipped project plugin install: selected workspace does not support project scope");
        return;
      }
      U({
        pluginId: K.id,
        projectId: G
      });
      try {
        await $(K, Y.workspaceIdentifier), NNi({
          isGlass: n,
          workspaceCollectionService: h,
          workspaceContextService: p,
          plugin: K,
          scope: "project",
          loggerName: "CustomizeEditor"
        }), a.trackEvent("marketplace.plugin_install", {
          pluginName: K.name,
          scope: "project",
          location: "customize"
        });
      } catch (Q) {
        throw j({
          pluginId: K.id,
          projectId: G
        }), aAt({
          telemetryService: d,
          surface: "marketplace_editor",
          operation: "install",
          scope: "project",
          pluginId: K.id
        }), Q;
      }
    }),
    z = su(async (K, G) => {
      const Y = T.current.get(G);
      if (!Y) throw new Error(`Project "${G}" is no longer available`);
      if (!qeu(Y)) {
        c.warn("[CustomizeEditor] Skipped project plugin uninstall: selected workspace does not support project scope");
        return;
      }
      j({
        pluginId: K.id,
        projectId: G
      });
      try {
        await H(K, Y.workspaceIdentifier), NNi({
          isGlass: n,
          workspaceCollectionService: h,
          workspaceContextService: p,
          plugin: K,
          scope: "project",
          loggerName: "CustomizeEditor"
        }), a.trackEvent("marketplace.plugin_scope_removed", {
          pluginName: K.name,
          scope: "project",
          location: "customize"
        });
      } catch (Q) {
        throw U({
          pluginId: K.id,
          projectId: G
        }), aAt({
          telemetryService: d,
          surface: "marketplace_editor",
          operation: "uninstall",
          scope: "project",
          pluginId: K.id
        }), Q;
      }
    });
  return {
    installedPluginProjectIds: k,
    markProjectInstalled: U,
    markProjectUninstalled: j,
    installPluginToProject: W,
    uninstallPluginFromProject: z,
    removeProjectPluginOnWorkspace: H,
    refreshCrossProjectInstalledPlugins: O
  };
}
E(), xh(), hr(), Mu(), CQt(), jbe(), TQt();
function S4b(t) {
  return xF(new aL(t.plugin)).id;
}
function $PI(t, e, n, i) {
  const r = [...(t ?? [])],
    s = r.findIndex(a => S4b(a) === e.id);
  if (s === -1) return [...r, {
    plugin: oVk(e),
    scopes: [n],
    configuredVariables: i
  }];
  const o = r[s];
  return o.scopes.includes(n) || (r[s] = {
    ...o,
    scopes: [...o.scopes, n]
  }), r;
}
function HPI(t, e, n) {
  const i = [];
  for (const r of t ?? []) {
    if (S4b(r) !== e) {
      i.push(r);
      continue;
    }
    const s = r.scopes.filter(o => o !== n);
    s.length > 0 && i.push({
      ...r,
      scopes: s
    });
  }
  return i;
}
function WPI(t, e) {
  const {
      analyticsService: n,
      cursorAuthenticationService: i,
      pluginsProviderService: r,
      workbenchEnvironmentService: s,
      workspaceCollectionService: o,
      workspaceContextService: a
    } = t,
    l = o0(),
    c = async (f, g) => {
      const _ = j$n(),
        b = $P.effectiveInstalls(f);
      if (await l.cancelQueries({
        queryKey: b
      }), _ !== j$n()) return {
        installsKey: b,
        teamId: f,
        previous: void 0,
        epoch: _
      };
      const y = l.getQueryData(b);
      return l.setQueryData(b, S => g(S)), {
        installsKey: b,
        teamId: f,
        previous: y,
        epoch: _
      };
    },
    u = f => {
      f !== void 0 && f.epoch === j$n() && l.setQueryData(f.installsKey, f.previous);
    },
    d = f => {
      f !== void 0 && f.epoch !== j$n() || (l.invalidateQueries({
        queryKey: $P.installs()
      }), l.invalidateQueries({
        queryKey: $P.teamSections(f?.teamId)
      }));
    },
    h = _T({
      mutationFn: async ({
        plugin: f,
        scope: g,
        teamId: _,
        variables: b
      }) => {
        const y = BigInt(f.id);
        if (g === "team") {
          if (_ === void 0) throw new Error("Cannot install to the team scope without an active team.");
          return (await e.installTeamPlugin({
            teamId: _,
            pluginId: y
          })).install?.plugin;
        }
        return (await e.installUserPlugin({
          pluginId: y,
          variables: b ? _h.fromJson(b) : void 0
        })).install?.plugin;
      },
      onMutate: ({
        plugin: f,
        scope: g,
        teamId: _,
        variables: b
      }) => c(_, y => $PI(y, f, g, b)),
      onError: (f, g, _) => u(_),
      onSuccess: (f, {
        plugin: g,
        scope: _,
        teamId: b
      }, y) => {
        y.epoch !== j$n() || i.getTeamId() !== b ? r.notifyPluginsChangedWithoutRefetch() : f ? (r.upsertInstalledPluginInCache({
          plugin: xF(f),
          sources: [_]
        }), r.notifyPluginsChangedWithoutRefetch()) : (r.allowNextEmptyInstalledSnapshot(), r.notifyPluginsChanged()), NNi({
          isGlass: s.isGlass,
          workspaceCollectionService: o,
          workspaceContextService: a,
          plugin: g,
          scope: _,
          loggerName: "CustomizeEditor"
        }), n.trackEvent("marketplace.plugin_install", {
          pluginName: g.name,
          scope: _,
          location: "customize"
        });
      },
      onSettled: (f, g, _, b) => d(b)
    }),
    p = _T({
      mutationFn: async ({
        plugin: f,
        scope: g,
        teamId: _
      }) => {
        if (g === "project") {
          const y = DNi(f);
          await r.removeProjectPlugin(y);
          return;
        }
        const b = BigInt(f.id);
        if (g === "team") {
          if (_ === void 0) throw new Error("Cannot remove a team-scope install without an active team.");
          await e.uninstallTeamPlugin({
            teamId: _,
            pluginId: b
          });
        } else await e.uninstallUserPlugin({
          pluginId: b
        });
      },
      onMutate: ({
        plugin: f,
        scope: g,
        teamId: _
      }) => c(_, b => HPI(b, f.id, g)),
      onError: (f, g, _) => u(_),
      onSuccess: (f, {
        plugin: g,
        scope: _,
        teamId: b
      }, y) => {
        y.epoch !== j$n() || i.getTeamId() !== b ? r.notifyPluginsChangedWithoutRefetch() : _ === "project" ? (r.allowNextEmptyInstalledSnapshot(), r.notifyPluginsChanged()) : (r.removeInstalledPluginSourceFromCache(g.id, _), r.notifyPluginsChangedWithoutRefetch()), NNi({
          isGlass: s.isGlass,
          workspaceCollectionService: o,
          workspaceContextService: a,
          plugin: g,
          scope: _,
          loggerName: "CustomizeEditor"
        }), n.trackEvent("marketplace.plugin_scope_removed", {
          pluginName: g.name,
          scope: _,
          location: "customize"
        });
      },
      onSettled: (f, g, _, b) => d(b)
    });
  return {
    installCloudScope: async f => {
      await h.mutateAsync({
        ...f,
        teamId: i.getTeamId()
      });
    },
    removeScope: async f => {
      await p.mutateAsync({
        ...f,
        teamId: i.getTeamId()
      });
    },
    isMutating: h.isPending || p.isPending
  };
}
var GPI = t => t?.loadedPlugins,
  qPI = t => t?.importedExternalPlugins,
  zPI = [],
  VPI = [];
function KPI(t) {
  const {
      services: e,
      isGlass: n,
      grpcProvider: i,
      allowUserLocalPluginImports: r,
      projectInstallTargets: s,
      localProjectsById: o
    } = t,
    {
      analyticsService: a,
      commandService: l,
      cursorAuthenticationService: c,
      logService: u,
      notificationService: d,
      pluginsProviderService: h,
      prettyDialogService: p,
      telemetryService: f
    } = e;
  VAI(e);
  const g = KAI(e, i),
    _ = YAI(e),
    b = XAI(e),
    y = WPI(e, i),
    S = _.data,
    k = g.data?.allMarketplacePlugins,
    w = WMs(h.pluginsCache, GPI) ?? zPI,
    T = WMs(h.pluginsCache, qPI) ?? VPI,
    I = aNe(() => k?.map(ye => {
      const Te = w.find(Ce => hhl(Ce, ye.id, ye));
      return mtu(ye, Te);
    }), [k, w]),
    A = aNe(() => RPI(T), [T]),
    P = aNe(() => MPI(fVk(w, {
      includeUserLocal: r,
      includeExtension: !0
    }), A, w), [w, r, A]),
    M = P.userLocalPluginIds,
    N = P.extensionPluginIds,
    O = aNe(() => {
      const ye = new Set(A.map(Te => Te.plugin.id));
      for (const Te of w) Te.source === "claude-plugin" && ye.add(Te.id.trim() || `claude-plugin:${Te.name}`);
      return ye;
    }, [A, w]),
    U = aNe(() => {
      const ye = new Map();
      for (const Te of S ?? []) {
        const Ce = xF(new aL(Te.plugin));
        ye.has(Ce.id) || ye.set(Ce.id, Te);
      }
      return ye;
    }, [S]),
    j = jo(M),
    $ = jo(N),
    H = jo(O),
    W = jo(U),
    z = jo(w),
    K = jo(r),
    G = jo(o),
    Y = su(ye => W.current.get(ye)?.projectInstallKey),
    Q = jPI({
      services: e,
      isGlass: n,
      projectInstallTargets: s,
      localProjectsById: o,
      allMarketplacePlugins: I,
      getProjectInstallKey: Y
    }),
    X = Q.installedPluginProjectIds,
    ee = jo(X),
    te = su(ye => {
      const Te = e.workspaceContextService.getWorkspace().folders[0]?.uri;
      if (Te !== void 0) {
        for (const Ce of G.current.values()) if (Kl(Ce.workspaceIdentifier) && Xc(Ce.workspaceIdentifier.uri, Te)) {
          Q.markProjectUninstalled({
            pluginId: ye.id,
            projectId: Ce.id
          });
          return;
        }
      }
    }),
    ie = aNe(() => NPI({
      effectiveInstalledPlugins: S,
      loadedPluginInstalls: P,
      installedPluginProjectIds: X
    }), [S, P, X]),
    re = aNe(() => LPI({
      effectiveInstalledPlugins: S,
      loadedPluginInstalls: P
    }, w), [S, P, w]),
    se = aNe(() => OPI({
      effectiveInstalledPlugins: S,
      loadedPluginInstalls: P,
      installedPluginProjectIds: X
    }), [S, P, X]),
    oe = aNe(() => FPI({
      effectiveInstalledPlugins: S,
      loadedPluginInstalls: P,
      installedPluginProjectIds: X
    }), [S, P, X]),
    le = aNe(() => {
      const ye = new Map();
      for (const [Te, Ce] of U) Ce.installMode !== void 0 && ye.set(Te, Ce.installMode);
      return ye;
    }, [U]),
    ce = aNe(() => {
      const ye = new Map();
      for (const [Te, Ce] of U) Ce.configuredVariables !== void 0 && ye.set(Te, Ce.configuredVariables);
      for (const Te of P.installedPlugins) Te.configuredVariables !== void 0 && ye.set(Te.plugin.id, Te.configuredVariables);
      return ye;
    }, [U, P]),
    ae = aNe(() => {
      const ye = new Map();
      for (const [Te, Ce] of U) Ce.hasTeamConfiguredVariables !== void 0 && ye.set(Te, Ce.hasTeamConfiguredVariables);
      return ye;
    }, [U]),
    de = ye => j.current.has(ye) || $.current.has(ye),
    ue = async (ye, Te) => {
      const Ce = mVk(ye.id);
      await h.saveLocalPluginVariables(Ce, Te);
      const De = z.current,
        Re = De.findIndex(Me => hhl(Me, ye.id));
      if (Re !== -1) {
        const Me = [...De];
        Me[Re] = {
          ...Me[Re],
          configuredVariables: Te
        }, h.setCachedPlugins({
          loadedPlugins: Me
        });
      }
      h.notifyPluginsChangedWithoutRefetch();
    },
    pe = async ye => {
      if (!K.current) return;
      const Te = vkf(ye.id) ?? ye.name;
      (await p.openDialog({
        primaryButton: {
          id: "remove-local-plugin",
          label: "Remove"
        },
        cancelButton: {
          id: "cancel-remove-local-plugin",
          label: "Cancel"
        },
        title: "Remove local plugin",
        message: `This will permanently delete the folder ~/.cursor/plugins/local/${Te}. This cannot be undone.`
      })) === "remove-local-plugin" && (await h.removeLocalPlugin(Te), h.allowNextEmptyInstalledSnapshot(), h.notifyPluginsChanged(), a.trackEvent("marketplace.plugin_uninstall", {
        pluginName: ye.name,
        scope: "user",
        location: "customize"
      }));
    },
    me = su(async (ye, Te, Ce) => {
      const {
        variables: De,
        selectedProjectId: Re
      } = Ce ?? {};
      if (!de(ye.id)) try {
        if (Te === "project") {
          if (Re !== void 0) {
            await Q.installPluginToProject(ye, Re);
            return;
          }
          const Me = DNi(ye);
          await h.installProjectPlugin({
            type: "first-party",
            key: Me
          }), h.allowNextEmptyInstalledSnapshot(), h.notifyPluginsChanged(), a.trackEvent("marketplace.plugin_install", {
            pluginName: ye.name,
            scope: Te,
            location: "customize"
          });
          return;
        }
        await y.installCloudScope({
          plugin: ye,
          scope: Te,
          variables: De
        });
      } catch (Me) {
        throw Te === "project" && Re !== void 0 || aAt({
          telemetryService: f,
          surface: "marketplace_editor",
          operation: "install",
          scope: Te,
          pluginId: ye.id
        }), Me;
      }
    }),
    fe = su(async ye => {
      if (H.current.has(ye.id)) {
        await l.executeCommand(hP, {
          openTab: Ji0(),
          idToScrollTo: $ds,
          highlightStyle: "border"
        });
        return;
      }
      if (j.current.has(ye.id)) {
        try {
          await pe(ye);
        } catch (Ce) {
          throw aAt({
            telemetryService: f,
            surface: "marketplace_editor",
            operation: "uninstall",
            scope: "user",
            pluginId: ye.id
          }), LNi({
            notificationService: d,
            commandService: l,
            operation: "uninstall",
            pluginDisplayName: ye.displayName,
            error: Ce
          }), Ce;
        }
        return;
      }
      if ($.current.has(ye.id)) return;
      const Te = W.current.get(ye.id);
      if (!Te) {
        await be(ye);
        return;
      }
      try {
        const Ce = new Set(Weu(Te)),
          De = oPg.filter(Me => Ce.has(Me));
        De.length === 0 && De.push(yFb(Te));
        for (const Me of De) await y.removeScope({
          plugin: ye,
          scope: Me
        }), Me === "project" && te(ye);
        const Re = ee.current.get(ye.id);
        if (Re && Re.size > 0) {
          const Me = e.workspaceContextService.getWorkspace().id;
          for (const Fe of [...Re]) if (Fe !== Me) try {
            await Q.uninstallPluginFromProject(ye, Fe);
          } catch (we) {
            u.warn(`[CustomizeEditor] Cross-project uninstall of "${ye.id}" from project "${Fe}" failed`, we), aAt({
              telemetryService: f,
              surface: "marketplace_editor",
              operation: "uninstall",
              scope: "project",
              pluginId: ye.id
            });
          }
        }
        a.trackEvent("marketplace.plugin_uninstall", {
          pluginName: ye.name,
          scope: De.length > 1 ? "multi" : De[0] ?? "multi",
          location: "customize"
        });
      } catch (Ce) {
        throw aAt({
          telemetryService: f,
          surface: "marketplace_editor",
          operation: "uninstall",
          scope: "multi",
          pluginId: ye.id
        }), LNi({
          notificationService: d,
          commandService: l,
          operation: "uninstall",
          pluginDisplayName: ye.displayName,
          error: Ce
        }), Ce;
      }
    }),
    be = async ye => {
      const Te = ee.current.get(ye.id);
      if (!(!Te || Te.size === 0)) try {
        for (const Ce of [...Te]) {
          const De = G.current.get(Ce);
          De && Kl(De.workspaceIdentifier) && (await Q.uninstallPluginFromProject(ye, Ce));
        }
        a.trackEvent("marketplace.plugin_uninstall", {
          pluginName: ye.name,
          scope: "project",
          location: "customize"
        });
      } catch (Ce) {
        throw aAt({
          telemetryService: f,
          surface: "marketplace_editor",
          operation: "uninstall",
          scope: "project",
          pluginId: ye.id
        }), LNi({
          notificationService: d,
          commandService: l,
          operation: "uninstall",
          pluginDisplayName: ye.displayName,
          error: Ce
        }), Ce;
      }
    },
    ge = su(async (ye, Te) => {
      if (!de(ye.id)) try {
        await y.removeScope({
          plugin: ye,
          scope: Te
        }), Te === "project" && te(ye);
      } catch (Ce) {
        throw aAt({
          telemetryService: f,
          surface: "marketplace_editor",
          operation: "uninstall",
          scope: Te,
          pluginId: ye.id
        }), LNi({
          notificationService: d,
          commandService: l,
          operation: "uninstall",
          pluginDisplayName: ye.displayName,
          error: Ce
        }), Ce;
      }
    }),
    _e = su(async (ye, Te) => {
      if (j.current.has(ye.id)) {
        await ue(ye, Te);
        return;
      }
      $.current.has(ye.id) || (await i.updateUserPluginInstall({
        pluginId: BigInt(ye.id),
        variables: _h.fromJson(Te)
      }), await _.refetch(), h.notifyPluginsChangedWithoutRefetch());
    }),
    Ee = b.data;
  return {
    allMarketplacePlugins: I,
    cachedPluginsByMarketplaceId: g.data?.pluginsByMarketplaceId,
    cachedMarketplaces: g.data?.marketplaces,
    localPluginIdSet: M,
    extensionPluginIdSet: N,
    importedPluginIdSet: O,
    installedPluginIdSet: ie,
    installedUiPlugins: re,
    primaryInstallScopeByPluginId: se,
    enabledInstallScopesByPluginId: oe,
    installModeByPluginId: le,
    configuredVariablesByPluginId: ce,
    hasTeamConfiguredVariablesByPluginId: ae,
    installedPluginProjectIds: X,
    teamPluginPopularity: {
      installCountByPluginId: Ee?.installCountByPluginId ?? new Map()
    },
    teamPinnedPlugins: [...(Ee?.teamPinnedPlugins ?? [])],
    isLoadingInstalls: _.isPending,
    hasLoadedMarketplacePlugins: g.data !== void 0,
    hasLoadedTeamSections: c.getTeamId() === void 0 || b.data !== void 0,
    isInitialListDataReady: g.data !== void 0 && !_.isPending && (c.getTeamId() === void 0 || b.data !== void 0),
    handleInstall: me,
    handleUninstall: fe,
    handleUninstallScope: ge,
    handleInstallToProject: Q.installPluginToProject,
    handleUninstallFromProject: Q.uninstallPluginFromProject,
    saveInstallVariables: _e
  };
}
E(), lp(), Rt(), Mu(), Sn(), AJ(), qAi(), TQt(), jbe();
import { createElement as YPI, useMemo as vtu, useState as XPI } from "./react-runtime/react/esm-index-production.js";
bce(), E(), Rt(), Ns();
import { useEffect as _tu, useRef as QPI, useState as CQi } from "./react-runtime/react/esm-index-production.js";
E(), ao(), ul(), Eds(), gv(), jTe(), glt(), PRl(), qf(), bs();
var ZPI = "marketplace_try_in_chat_prompt_ab";
function k4b(t, e, n) {
  const i = `Show me how the ${t} plugin works`;
  if (e !== "marketplace") return i;
  const r = n.getExperimentParam(ZPI, "group", {
    disableExposureLog: !1
  }) ?? "control";
  let s;
  switch (r) {
    case "control":
      s = i;
      break;
    case "concrete_use_case_prompt":
      s = `Use the ${t} plugin in one concrete, useful way that shows why it's valuable in this workspace.`;
      break;
    default:
      s = r;
  }
  return s;
}
async function JPI(t, e, n, i, r, s) {
  if (r.invokeFunction(l => l.get(cs).isGlass)) {
    await eMI(t, r, s);
    return;
  }
  const a = await e.createComposer({
    ignoreEmptyCheck: !0,
    openInNewTab: !0
  });
  if (a) {
    const l = mks(t),
      c = r.invokeFunction(u => k4b(l, s, u.get(Pr)));
    n.updateComposerData(a.weakHandle, {
      recentlyAddedPlugin: XMe(t)
    }), i.submitChatMaybeAbortCurrent(a.composerId, c);
  }
}
async function eMI(t, e, n) {
  const i = XMe(t),
    r = mks(t);
  await e.invokeFunction(async s => {
    const o = k4b(r, n, s.get(Pr)),
      a = s.get(oa),
      l = s.get(Jp),
      c = s.get(Om),
      u = s.get(s1s),
      d = s.get(nTe),
      h = l.getActiveAgentId();
    if (h) {
      const S = a.getAgent(h);
      if (S) try {
        if (S.header.source !== "draft") {
          d.emit({
            type: "selectAgentRequested",
            payload: {
              agentId: S.header.id
            }
          }), S.composerDataHandle.setData("recentlyAddedPlugin", i), await S.submitMessage(o);
          return;
        }
      } finally {
        S.dispose();
      }
    }
    const p = a.getEmptyStateDraft(),
      f = p.composerDataHandle.data,
      g = f.modelConfig ?? c.getModelConfig(f.unifiedMode === "background" ? "background-composer" : "composer"),
      _ = f.unifiedMode ?? "agent",
      b = p.header.targetEnvironment;
    (await a.createAgent(o, b, {
      draftId: uh,
      modelConfig: g,
      unifiedMode: _,
      onCreated: S => {
        S.composerDataHandle.setData("recentlyAddedPlugin", i), u.persistEditorPanelVisibility(S.header.id), d.emit({
          type: "selectAgentRequested",
          payload: {
            agentId: S.header.id,
            promoteEmptyStateDraft: !1
          }
        });
      }
    })).dispose();
  });
}
qAi(), E(), qAi(), E(), qAi();
var tMI = 12e4,
  nMI = 45e3;
async function iMI(t) {
  const {
      plugin: e,
      getDescriptors: n,
      setDescriptors: i,
      fetchDescriptors: r,
      mcpService: s,
      openerService: o,
      analyticsService: a,
      notificationService: l,
      onTick: c
    } = t,
    u = Date.now() + tMI;
  try {
    for (; Date.now() < u;) {
      let d = n(),
        h = s.statusCache();
      if (tAf(e, d, h)) {
        c();
        return;
      }
      let p = Nus(e, d, h);
      if (!p) {
        for (let y = 0; y < 75 && Date.now() < u; y++) {
          if (await new Promise(S => setTimeout(S, 200)), c(), d = n(), h = s.statusCache(), tAf(e, d, h)) return;
          if (p = Nus(e, d, h), p) break;
        }
        if (!p) return;
      }
      const f = u - Date.now(),
        g = Math.min(nMI, Math.max(0, f)),
        _ = await nAf({
          mcpService: s,
          openerService: o,
          analyticsService: a,
          serverIdentifier: p,
          timeoutMs: g
        }),
        b = await r();
      if (i(b), c(), _ !== "connected") {
        l.error(_ === "timeout" ? `Authentication timed out for ${e.displayName}. Click Authenticate to continue.` : `Authentication failed for ${e.displayName}. Click Authenticate to try again.`);
        return;
      }
    }
  } catch {
    l.error(`Could not start authentication for ${e.displayName}.`);
  } finally {
    c();
  }
}
async function w4b(t) {
  try {
    const e = await t.fetchDescriptors();
    return t.setDescriptors(e), e;
  } catch {
    return;
  }
}
async function rMI(t) {
  await iMI(t), await w4b(t), t.onTick();
}
bce();
var sMI = 420;
function oMI(t, e) {
  return new Set(t).add(e);
}
function aMI(t, e) {
  if (!t.has(e)) return t;
  const n = new Set(t);
  return n.delete(e), n;
}
function lMI(t) {
  const {
      services: e,
      analyticsLocation: n
    } = t,
    {
      analyticsService: i,
      composerChatService: r,
      composerDataService: s,
      composerService: o,
      instantiationService: a,
      mcpService: l,
      notificationService: c,
      openerService: u,
      pluginsProviderService: d
    } = e,
    [h, p] = CQi([]),
    f = QPI([]),
    g = su(z => {
      f.current = z, p(z);
    }),
    _ = h,
    [b, y] = CQi(0),
    [S, k] = CQi(() => new Set()),
    [w, T] = CQi(!1),
    [I, A] = CQi(!1),
    P = su(async () => w4b({
      fetchDescriptors: () => d.getPluginMcpServers(),
      setDescriptors: g
    }));
  _tu(() => {
    P();
  }, [t.plugin.id, P]), _tu(() => {
    const z = l.onDidChangeServerStatus(() => {
      y(K => K + 1);
    });
    return () => z.dispose();
  }, [l]), _tu(() => {
    k(new Set()), T(!1), A(!1);
  }, [t.plugin.id]);
  const M = jo(t.plugin),
    N = jo(t.isPluginEffectivelyInstalled),
    O = z => N.current(z),
    U = su(z => O(z) ? Nus(z, f.current, l.statusCache()) !== void 0 : !1),
    j = su((z, K = M.current) => O(K) ? eAf(z, K, f.current, l.statusCache(), S).status : "unknown"),
    $ = su((z, K = M.current) => {
      if (w) return;
      const {
        identifier: G
      } = eAf(z, K, f.current, l.statusCache(), S);
      !G || S.has(G) || (i.trackEvent("marketplace.plugin_card_authenticate_clicked", {
        ...WJk(K),
        location: "marketplace_detail"
      }), (async () => {
        k(Y => oMI(Y, G)), y(Y => Y + 1);
        try {
          await nAf({
            mcpService: l,
            openerService: u,
            analyticsService: i,
            serverIdentifier: G
          });
        } finally {
          k(Y => aMI(Y, G)), await P(), y(Y => Y + 1);
        }
      })());
    }),
    H = su(async (z = M.current) => {
      i.trackEvent("marketplace.try_in_chat_clicked", {
        pluginName: z.name,
        location: n
      }), A(!0);
      const K = new Promise(G => Ut.setTimeout(G, sMI));
      try {
        await Promise.all([JPI(z, o, s, r, a, n), K]);
      } finally {
        A(!1);
      }
    }),
    W = su(async (z = M.current) => {
      if (!(w || I)) {
        if (U(z)) {
          T(!0), y(K => K + 1);
          try {
            await rMI({
              plugin: z,
              getDescriptors: () => f.current,
              setDescriptors: g,
              fetchDescriptors: () => d.getPluginMcpServers(),
              mcpService: l,
              openerService: u,
              analyticsService: i,
              notificationService: c,
              onTick: () => y(K => K + 1)
            });
          } finally {
            T(!1), await P(), y(K => K + 1);
          }
          if (U(z)) return;
        }
        await H(z);
      }
    });
  return {
    detailMcpAuthPending: w,
    getMcpItemAuthStatus: j,
    handleOpenInChatWithoutAuth: H,
    handleMcpRowAuthenticate: $,
    handleTryInChat: W,
    tryInChatBusy: I
  };
}
var cMI = {
  authStatusByServerName: new Map(),
  postInstallResolving: !1,
  detailMcpAuthPending: !1,
  tryInChatBusy: !1,
  showRowAuthCtas: !1
};
function uMI(t) {
  const {
      services: e,
      userEmail: n,
      workspaceName: i,
      enablePluginDetailMcpManagement: r,
      installedPluginIdSet: s,
      saveInstallVariables: o
    } = t,
    {
      analyticsService: a,
      commandService: l,
      editorService: c,
      mcpService: u,
      notificationService: d,
      openerService: h,
      pluginsProviderService: p,
      productService: f,
      workbenchEnvironmentService: g
    } = e,
    [_, b] = XPI(void 0),
    y = su(Y => {
      b(Y);
    }),
    S = (Y, Q) => {
      b(Y), Q();
    },
    k = vtu(() => xF(new aL()), []),
    w = jo(s),
    T = su(Y => w.current.has(Y.id)),
    I = lMI({
      services: e,
      plugin: _ ?? k,
      isPluginEffectivelyInstalled: T,
      analyticsLocation: "marketplace"
    }),
    A = vtu(() => {
      const Y = _;
      if (!Y) return cMI;
      const Q = new Map();
      for (const X of Y.mcpServers) X.name && Q.set(X.name, I.getMcpItemAuthStatus(X.name));
      return {
        authStatusByServerName: Q,
        postInstallResolving: !1,
        detailMcpAuthPending: I.detailMcpAuthPending,
        tryInChatBusy: I.tryInChatBusy,
        showRowAuthCtas: !0
      };
    }, [_, I]),
    P = su(Y => {
      Y && l.executeCommand("workbench.action.openBrowserEditor", {
        url: Y
      });
    }),
    M = async (Y, Q, X) => {
      if (!w.current.has(Y.id)) return !1;
      const ee = Y.name;
      if (!ee) return !1;
      const te = Y.marketplace?.name,
        ie = [ee];
      te && te !== "cursor-public" && ie.unshift(`${ee}@${te}`);
      const re = await p.getPluginComponentFiles(),
        se = re.find(ue => ie.some(pe => ue.pluginKey === pe)) ?? re.find(ue => ie.some(pe => ue.pluginName === pe));
      if (!se) return !1;
      const oe = Q.path?.replace(/^\.?\//, "").replace(/\\/g, "/"),
        le = se.components.find(ue => ue.type !== X ? !1 : ue.name === Q.name ? !0 : oe ? ue.filePath.replace(/\\/g, "/").endsWith(`/${oe}`) : !1),
        ce = X === "Hooks" ? se.components.find(ue => ue.type === "Hooks") : void 0,
        ae = le ?? ce;
      if (!ae) return !1;
      const de = st.file(ae.filePath);
      return g.isGlass === !0 ? await l.executeCommand(Wbe, {
        uri: de.toJSON()
      }) : await c.openEditor({
        resource: de,
        options: {
          pinned: !0
        }
      }), !0;
    },
    N = su((Y, Q, X) => {
      (async () => {
        if (await M(Y, Q, X)) return;
        const ee = Q.sourceUrl?.trim();
        if (ee && wFb(ee)) {
          P(ee);
          return;
        }
        const te = GAI(Y, Q);
        te && wFb(te) && P(te);
      })();
    }),
    O = su(async (Y, Q) => {
      await o(Y, Q);
    }),
    U = su(async Y => {
      try {
        await rAf({
          plugin: Y,
          pluginsProviderService: p,
          mcpService: u,
          openerService: h,
          analyticsService: a
        });
      } catch {
        d.error(`Could not start authentication for ${Y.displayName}.`);
      }
    }),
    j = su((Y, Q) => {
      S(Y, () => I.handleMcpRowAuthenticate(Q, Y));
    }),
    $ = su(Y => {
      S(Y, () => I.handleTryInChat(Y));
    }),
    H = su(Y => {
      S(Y, () => I.handleOpenInChatWithoutAuth(Y));
    }),
    W = su((...Y) => {
      const [Q, X] = Y;
      switch (Q) {
        case "marketplace.plugin_scope_added":
          a.trackEvent(Q, X);
          return;
        case "marketplace.plugin_install_leadup":
          a.trackEvent(Q, X);
          return;
        default:
          return Q;
      }
    }),
    z = su(Y => WAI(Y, f.version)),
    K = su(({
      operation: Y,
      pluginDisplayName: Q,
      error: X
    }) => {
      LNi({
        notificationService: d,
        commandService: l,
        operation: Y,
        pluginDisplayName: Q,
        error: X
      });
    }),
    G = su(Y => YPI(hHk, Y));
  return vtu(() => ({
    renderPluginDetail: G,
    userEmail: n,
    workspaceName: i,
    mcpChatState: A,
    onSelectedPluginChange: y,
    onOpenComponentSource: N,
    onAuthenticateMcpServer: j,
    onTryInChat: $,
    onOpenInChat: H,
    onAnalyticsEvent: W,
    onNotifyError: K,
    onSaveInstallVariables: O,
    onAuthenticateAfterSave: U,
    getInstallBlockedReason: z,
    onConfigurePluginMcpServer: r ? (Y, Q) => {
      const X = Y.mcpServers.find(ee => FAI(ee.name, Q)) ?? {
        name: Q
      };
      N(Y, X, "MCPs");
    } : void 0
  }), [G, n, i, A, r, y, N, j, $, H, W, K, O, U, z]);
}
E(), LJt(), bce();
import { useEffect as C4b, useRef as kon, useState as btu } from "./react-runtime/react/esm-index-production.js";
zd();
var TQi = () => ({
    skills: [],
    rules: [],
    mcps: [],
    subagents: [],
    commands: []
  }),
  UQe = () => ({
    skill: !1,
    rule: !1,
    mcp: !1,
    subagent: !1,
    command: !1
  }),
  ytu = ["skill", "rule", "mcp", "subagent", "command"];
function Stu(t, e, n) {
  switch (e) {
    case "skill":
      return {
        ...t,
        skills: n
      };
    case "rule":
      return {
        ...t,
        rules: n
      };
    case "mcp":
      return {
        ...t,
        mcps: n
      };
    case "subagent":
      return {
        ...t,
        subagents: n
      };
    case "command":
      return {
        ...t,
        commands: n
      };
  }
}