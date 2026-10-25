function pHk(e) {
  const {
      services: t,
      isGlass: n,
      projectInstallTargets: i,
      localProjectsById: r,
      allMarketplacePlugins: s,
      getProjectInstallKey: o
    } = e,
    {
      analyticsService: a,
      fileService: c,
      logService: l,
      pluginsProviderService: u,
      telemetryService: h,
      workspaceCollectionService: p,
      workspaceContextService: g
    } = t,
    [f, v] = p2a(() => new Map()),
    [b, y] = p2a(() => new Map()),
    [w, E] = p2a(() => new Map()),
    x = dHk(() => {
      const X = f,
        K = b,
        Q = w;
      if (K.size === 0 && Q.size === 0) return X;
      const te = new Map();
      for (const [ee, ne] of X) te.set(ee, new Set(ne));
      for (const [ee, ne] of K) {
        const oe = te.get(ee) ?? new Set();
        for (const ce of ne) oe.add(ce);
        te.set(ee, oe);
      }
      for (const [ee, ne] of Q) {
        const oe = te.get(ee);
        if (oe) {
          for (const ce of ne) oe.delete(ce);
          oe.size === 0 && te.delete(ee);
        }
      }
      return te;
    }, [f, b, w]),
    A = pu(i),
    M = pu(r),
    D = pu(s),
    L = X => {
      const K = new Map();
      for (const Q of X) {
        const te = d7n(Q);
        te && K.set(te, Q.id);
      }
      return K;
    },
    O = async (X, K) => {
      const Q = new Map(),
        te = await Promise.allSettled(X.map(async ee => {
          if (!hp(ee.workspaceIdentifier)) return;
          const ne = Ae.joinPath(ee.workspaceIdentifier.uri, ".cursor", "settings.json");
          let oe;
          try {
            oe = (await c.readFile(ne)).value.toString();
          } catch {
            return;
          }
          let ce;
          try {
            ce = jk(oe);
          } catch (ue) {
            Vr(ue);
            return;
          }
          if (!ce || typeof ce != "object" || !("plugins" in ce) || !ce.plugins || typeof ce.plugins != "object") return;
          const le = ce.plugins;
          for (const [ue, de] of Object.entries(le)) {
            if (de.enabled !== !0 || de.gitUrl) continue;
            const pe = K.get(ue);
            if (!pe) continue;
            const fe = Q.get(pe) ?? new Set();
            fe.add(ee.id), Q.set(pe, fe);
          }
        }));
      for (const ee of te) ee.status === "rejected" && Vr(ee.reason);
      return Q;
    },
    F = hHk(0),
    H = X => {
      y(K => {
        const Q = new Map();
        for (const [te, ee] of K) {
          const ne = X.get(te),
            oe = new Set();
          for (const ce of ee) ne?.has(ce) || oe.add(ce);
          oe.size > 0 && Q.set(te, oe);
        }
        return Q;
      }), E(K => {
        const Q = new Map();
        for (const [te, ee] of K) {
          const ne = X.get(te),
            oe = new Set();
          for (const ce of ee) ne?.has(ce) && oe.add(ce);
          oe.size > 0 && Q.set(te, oe);
        }
        return Q;
      });
    },
    B = Rl(async () => {
      const X = ++F.current,
        K = A.current,
        Q = D.current;
      if (Q === void 0) return;
      if (Q.length === 0 || K.length === 0) {
        if (X === F.current) {
          const ne = new Map();
          v(ne), H(ne);
        }
        return;
      }
      const te = L(Q),
        ee = await O(K, te);
      X === F.current && (v(ee), H(ee));
    });
  h2a(() => {
    B().then(void 0, Vr);
  }, [i, s, B]), h2a(() => {
    const X = u.onDidPluginsChange(() => {
      B().then(void 0, Vr);
    });
    return () => X.dispose();
  }, [u, B]), h2a(() => t8k(() => {
    F.current++, v(new Map()), y(new Map()), E(new Map());
  }), []);
  const G = Rl(({
      pluginId: X,
      projectId: K
    }) => {
      y(Q => {
        const te = new Map(Q),
          ee = new Set(te.get(X) ?? []);
        return ee.add(K), te.set(X, ee), te;
      }), E(Q => {
        const te = new Map(Q),
          ee = te.get(X);
        if (ee) {
          const ne = new Set(ee);
          ne.delete(K), ne.size === 0 ? te.delete(X) : te.set(X, ne);
        }
        return te;
      });
    }),
    j = Rl(({
      pluginId: X,
      projectId: K
    }) => {
      E(Q => {
        const te = new Map(Q),
          ee = new Set(te.get(X) ?? []);
        return ee.add(K), te.set(X, ee), te;
      }), y(Q => {
        const te = new Map(Q),
          ee = te.get(X);
        if (ee) {
          const ne = new Set(ee);
          ne.delete(K), ne.size === 0 ? te.delete(X) : te.set(X, ne);
        }
        return te;
      });
    }),
    q = async (X, K) => {
      const Q = d7n(X),
        te = await p.createWorkspaceReference(K, P1.Customizations);
      try {
        const ne = te.object.instantiationService.invokeFunction(oe => oe.get(mL));
        await ne.installProjectPlugin({
          type: "first-party",
          key: Q
        }), jdr(ne);
      } finally {
        te.dispose();
      }
    },
    z = Rl(async (X, K) => {
      const Q = o(X.id) ?? d7n(X),
        te = await p.createWorkspaceReference(K, P1.Customizations);
      try {
        const ne = te.object.instantiationService.invokeFunction(oe => oe.get(mL));
        await ne.removeProjectPlugin(Q), jdr(ne);
      } finally {
        te.dispose();
      }
    }),
    Y = Rl(async (X, K) => {
      const Q = M.current.get(K);
      if (!Q) throw new Error(`Project "${K}" is no longer available`);
      if (!WNa(Q)) {
        l.warn("[CustomizeEditor] Skipped project plugin install: selected workspace does not support project scope");
        return;
      }
      G({
        pluginId: X.id,
        projectId: K
      });
      try {
        await q(X, Q.workspaceIdentifier), h7n({
          isGlass: n,
          workspaceCollectionService: p,
          workspaceContextService: g,
          plugin: X,
          scope: "project",
          loggerName: "CustomizeEditor"
        }), a.trackEvent("marketplace.plugin_install", {
          pluginName: X.name,
          scope: "project",
          location: "customize"
        });
      } catch (te) {
        throw j({
          pluginId: X.id,
          projectId: K
        }), ast({
          telemetryService: h,
          surface: "marketplace_editor",
          operation: "install",
          scope: "project",
          pluginId: X.id
        }), te;
      }
    }),
    Z = Rl(async (X, K) => {
      const Q = M.current.get(K);
      if (!Q) throw new Error(`Project "${K}" is no longer available`);
      if (!WNa(Q)) {
        l.warn("[CustomizeEditor] Skipped project plugin uninstall: selected workspace does not support project scope");
        return;
      }
      j({
        pluginId: X.id,
        projectId: K
      });
      try {
        await z(X, Q.workspaceIdentifier), h7n({
          isGlass: n,
          workspaceCollectionService: p,
          workspaceContextService: g,
          plugin: X,
          scope: "project",
          loggerName: "CustomizeEditor"
        }), a.trackEvent("marketplace.plugin_scope_removed", {
          pluginName: X.name,
          scope: "project",
          location: "customize"
        });
      } catch (te) {
        throw G({
          pluginId: X.id,
          projectId: K
        }), ast({
          telemetryService: h,
          surface: "marketplace_editor",
          operation: "uninstall",
          scope: "project",
          pluginId: X.id
        }), te;
      }
    });
  return {
    installedPluginProjectIds: x,
    markProjectInstalled: G,
    markProjectUninstalled: j,
    installPluginToProject: Y,
    uninstallPluginFromProject: Z,
    removeProjectPluginOnWorkspace: z,
    refreshCrossProjectInstalledPlugins: B
  };
}
I(), mg(), yi(), $u(), uZt(), Zoe(), KEt();
function KUm(e) {
  return PF(new FM(e.plugin)).id;
}
function mHk(e, t, n, i) {
  const r = [...(e ?? [])],
    s = r.findIndex(a => KUm(a) === t.id);
  if (s === -1) return [...r, {
    plugin: Rw_(t),
    scopes: [n],
    configuredVariables: i
  }];
  const o = r[s];
  return o.scopes.includes(n) || (r[s] = {
    ...o,
    scopes: [...o.scopes, n]
  }), r;
}
function gHk(e, t, n) {
  const i = [];
  for (const r of e ?? []) {
    if (KUm(r) !== t) {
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
function fHk(e, t) {
  const {
      analyticsService: n,
      cursorAuthenticationService: i,
      pluginsProviderService: r,
      workbenchEnvironmentService: s,
      workspaceCollectionService: o,
      workspaceContextService: a
    } = e,
    c = dE(),
    l = async (f, v) => {
      const b = fon(),
        y = ZI.effectiveInstalls(f);
      if (await c.cancelQueries({
        queryKey: y
      }), b !== fon()) return {
        installsKey: y,
        teamId: f,
        previous: void 0,
        epoch: b
      };
      const w = c.getQueryData(y);
      return c.setQueryData(y, E => v(E)), {
        installsKey: y,
        teamId: f,
        previous: w,
        epoch: b
      };
    },
    u = f => {
      f !== void 0 && f.epoch === fon() && c.setQueryData(f.installsKey, f.previous);
    },
    h = f => {
      f !== void 0 && f.epoch !== fon() || (c.invalidateQueries({
        queryKey: ZI.installs()
      }), c.invalidateQueries({
        queryKey: ZI.teamSections(f?.teamId)
      }));
    },
    p = WN({
      mutationFn: async ({
        plugin: f,
        scope: v,
        teamId: b,
        variables: y
      }) => {
        const w = BigInt(f.id);
        if (v === "team") {
          if (b === void 0) throw new Error("Cannot install to the team scope without an active team.");
          return (await t.installTeamPlugin({
            teamId: b,
            pluginId: w
          })).install?.plugin;
        }
        return (await t.installUserPlugin({
          pluginId: w,
          variables: y ? rd.fromJson(y) : void 0
        })).install?.plugin;
      },
      onMutate: ({
        plugin: f,
        scope: v,
        teamId: b,
        variables: y
      }) => l(b, w => mHk(w, f, v, y)),
      onError: (f, v, b) => u(b),
      onSuccess: (f, {
        plugin: v,
        scope: b,
        teamId: y
      }, w) => {
        w.epoch !== fon() || i.getTeamId() !== y ? r.notifyPluginsChangedWithoutRefetch() : f ? (r.upsertInstalledPluginInCache({
          plugin: PF(f),
          sources: [b]
        }), r.notifyPluginsChangedWithoutRefetch()) : (r.allowNextEmptyInstalledSnapshot(), r.notifyPluginsChanged()), h7n({
          isGlass: s.isGlass,
          workspaceCollectionService: o,
          workspaceContextService: a,
          plugin: v,
          scope: b,
          loggerName: "CustomizeEditor"
        }), n.trackEvent("marketplace.plugin_install", {
          pluginName: v.name,
          scope: b,
          location: "customize"
        });
      },
      onSettled: (f, v, b, y) => h(y)
    }),
    g = WN({
      mutationFn: async ({
        plugin: f,
        scope: v,
        teamId: b
      }) => {
        if (v === "project") {
          const w = d7n(f);
          await r.removeProjectPlugin(w);
          return;
        }
        const y = BigInt(f.id);
        if (v === "team") {
          if (b === void 0) throw new Error("Cannot remove a team-scope install without an active team.");
          await t.uninstallTeamPlugin({
            teamId: b,
            pluginId: y
          });
        } else await t.uninstallUserPlugin({
          pluginId: y
        });
      },
      onMutate: ({
        plugin: f,
        scope: v,
        teamId: b
      }) => l(b, y => gHk(y, f.id, v)),
      onError: (f, v, b) => u(b),
      onSuccess: (f, {
        plugin: v,
        scope: b,
        teamId: y
      }, w) => {
        w.epoch !== fon() || i.getTeamId() !== y ? r.notifyPluginsChangedWithoutRefetch() : b === "project" ? (r.allowNextEmptyInstalledSnapshot(), r.notifyPluginsChanged()) : (r.removeInstalledPluginSourceFromCache(v.id, b), r.notifyPluginsChangedWithoutRefetch()), h7n({
          isGlass: s.isGlass,
          workspaceCollectionService: o,
          workspaceContextService: a,
          plugin: v,
          scope: b,
          loggerName: "CustomizeEditor"
        }), n.trackEvent("marketplace.plugin_scope_removed", {
          pluginName: v.name,
          scope: b,
          location: "customize"
        });
      },
      onSettled: (f, v, b, y) => h(y)
    });
  return {
    installCloudScope: async f => {
      await p.mutateAsync({
        ...f,
        teamId: i.getTeamId()
      });
    },
    removeScope: async f => {
      await g.mutateAsync({
        ...f,
        teamId: i.getTeamId()
      });
    },
    isMutating: p.isPending || g.isPending
  };
}
var vHk = e => e?.loadedPlugins,
  _Hk = e => e?.importedExternalPlugins,
  bHk = [],
  yHk = [];
function SHk(e) {
  const {
      services: t,
      isGlass: n,
      grpcProvider: i,
      allowUserLocalPluginImports: r,
      projectInstallTargets: s,
      localProjectsById: o
    } = e,
    {
      analyticsService: a,
      commandService: c,
      cursorAuthenticationService: l,
      logService: u,
      notificationService: h,
      pluginsProviderService: p,
      prettyDialogService: g,
      telemetryService: f
    } = t;
  b8k(t);
  const v = y8k(t, i),
    b = S8k(t),
    y = k8k(t),
    w = fHk(t, i),
    E = b.data,
    x = v.data?.allMarketplacePlugins,
    A = XIr(p.pluginsCache, vHk) ?? bHk,
    M = XIr(p.pluginsCache, _Hk) ?? yHk,
    D = cke(() => x?.map(Ge => {
      const Xe = A.find(Be => qIo(Be, Ge.id, Ge));
      return d2a(Ge, Xe);
    }), [x, A]),
    L = cke(() => iHk(M), [M]),
    O = cke(() => sHk(Uw_(A, {
      includeUserLocal: r,
      includeExtension: !0
    }), L, A), [A, r, L]),
    F = O.userLocalPluginIds,
    H = O.extensionPluginIds,
    B = cke(() => {
      const Ge = new Set(L.map(Xe => Xe.plugin.id));
      for (const Xe of A) Xe.source === "claude-plugin" && Ge.add(Xe.id.trim() || `claude-plugin:${Xe.name}`);
      return Ge;
    }, [L, A]),
    G = cke(() => {
      const Ge = new Map();
      for (const Xe of E ?? []) {
        const Be = PF(new FM(Xe.plugin));
        Ge.has(Be.id) || Ge.set(Be.id, Xe);
      }
      return Ge;
    }, [E]),
    j = pu(F),
    q = pu(H),
    z = pu(B),
    Y = pu(G),
    Z = pu(A),
    X = pu(r),
    K = pu(o),
    Q = Rl(Ge => Y.current.get(Ge)?.projectInstallKey),
    te = pHk({
      services: t,
      isGlass: n,
      projectInstallTargets: s,
      localProjectsById: o,
      allMarketplacePlugins: D,
      getProjectInstallKey: Q
    }),
    ee = te.installedPluginProjectIds,
    ne = pu(ee),
    oe = Rl(Ge => {
      const Xe = t.workspaceContextService.getWorkspace().folders[0]?.uri;
      if (Xe !== void 0) {
        for (const Be of K.current.values()) if (hp(Be.workspaceIdentifier) && xc(Be.workspaceIdentifier.uri, Xe)) {
          te.markProjectUninstalled({
            pluginId: Ge.id,
            projectId: Be.id
          });
          return;
        }
      }
    }),
    ce = cke(() => aHk({
      effectiveInstalledPlugins: E,
      loadedPluginInstalls: O,
      installedPluginProjectIds: ee
    }), [E, O, ee]),
    le = cke(() => cHk({
      effectiveInstalledPlugins: E,
      loadedPluginInstalls: O
    }, A), [E, O, A]),
    ue = cke(() => lHk({
      effectiveInstalledPlugins: E,
      loadedPluginInstalls: O,
      installedPluginProjectIds: ee
    }), [E, O, ee]),
    de = cke(() => uHk({
      effectiveInstalledPlugins: E,
      loadedPluginInstalls: O,
      installedPluginProjectIds: ee
    }), [E, O, ee]),
    pe = cke(() => {
      const Ge = new Map();
      for (const [Xe, Be] of G) Be.installMode !== void 0 && Ge.set(Xe, Be.installMode);
      return Ge;
    }, [G]),
    fe = cke(() => {
      const Ge = new Map();
      for (const [Xe, Be] of G) Be.configuredVariables !== void 0 && Ge.set(Xe, Be.configuredVariables);
      for (const Xe of O.installedPlugins) Xe.configuredVariables !== void 0 && Ge.set(Xe.plugin.id, Xe.configuredVariables);
      return Ge;
    }, [G, O]),
    me = cke(() => {
      const Ge = new Map();
      for (const [Xe, Be] of G) Be.hasTeamConfiguredVariables !== void 0 && Ge.set(Xe, Be.hasTeamConfiguredVariables);
      return Ge;
    }, [G]),
    Ce = Ge => j.current.has(Ge) || q.current.has(Ge),
    ye = async (Ge, Xe) => {
      const Be = Bw_(Ge.id);
      await p.saveLocalPluginVariables(Be, Xe);
      const dt = Z.current,
        et = dt.findIndex(Qe => qIo(Qe, Ge.id));
      if (et !== -1) {
        const Qe = [...dt];
        Qe[et] = {
          ...Qe[et],
          configuredVariables: Xe
        }, p.setCachedPlugins({
          loadedPlugins: Qe
        });
      }
      p.notifyPluginsChangedWithoutRefetch();
    },
    ke = async Ge => {
      if (!X.current) return;
      const Xe = CIh(Ge.id) ?? Ge.name;
      (await g.openDialog({
        primaryButton: {
          id: "remove-local-plugin",
          label: "Remove"
        },
        cancelButton: {
          id: "cancel-remove-local-plugin",
          label: "Cancel"
        },
        title: "Remove local plugin",
        message: `This will permanently delete the folder ~/.cursor/plugins/local/${Xe}. This cannot be undone.`
      })) === "remove-local-plugin" && (await p.removeLocalPlugin(Xe), p.allowNextEmptyInstalledSnapshot(), p.notifyPluginsChanged(), a.trackEvent("marketplace.plugin_uninstall", {
        pluginName: Ge.name,
        scope: "user",
        location: "customize"
      }));
    },
    Re = Rl(async (Ge, Xe, Be) => {
      const {
        variables: dt,
        selectedProjectId: et
      } = Be ?? {};
      if (!Ce(Ge.id)) try {
        if (Xe === "project") {
          if (et !== void 0) {
            await te.installPluginToProject(Ge, et);
            return;
          }
          const Qe = d7n(Ge);
          await p.installProjectPlugin({
            type: "first-party",
            key: Qe
          }), p.allowNextEmptyInstalledSnapshot(), p.notifyPluginsChanged(), a.trackEvent("marketplace.plugin_install", {
            pluginName: Ge.name,
            scope: Xe,
            location: "customize"
          });
          return;
        }
        await w.installCloudScope({
          plugin: Ge,
          scope: Xe,
          variables: dt
        });
      } catch (Qe) {
        throw Xe === "project" && et !== void 0 || ast({
          telemetryService: f,
          surface: "marketplace_editor",
          operation: "install",
          scope: Xe,
          pluginId: Ge.id
        }), Qe;
      }
    }),
    Ne = Rl(async Ge => {
      if (z.current.has(Ge.id)) {
        await c.executeCommand(cR, {
          openTab: LD_(),
          idToScrollTo: Xir,
          highlightStyle: "border"
        });
        return;
      }
      if (j.current.has(Ge.id)) {
        try {
          await ke(Ge);
        } catch (Be) {
          throw ast({
            telemetryService: f,
            surface: "marketplace_editor",
            operation: "uninstall",
            scope: "user",
            pluginId: Ge.id
          }), p7n({
            notificationService: h,
            commandService: c,
            operation: "uninstall",
            pluginDisplayName: Ge.displayName,
            error: Be
          }), Be;
        }
        return;
      }
      if (q.current.has(Ge.id)) return;
      const Xe = Y.current.get(Ge.id);
      if (!Xe) {
        await Ke(Ge);
        return;
      }
      try {
        const Be = new Set($Na(Xe)),
          dt = Iup.filter(Qe => Be.has(Qe));
        dt.length === 0 && dt.push(z4m(Xe));
        for (const Qe of dt) await w.removeScope({
          plugin: Ge,
          scope: Qe
        }), Qe === "project" && oe(Ge);
        const et = ne.current.get(Ge.id);
        if (et && et.size > 0) {
          const Qe = t.workspaceContextService.getWorkspace().id;
          for (const lt of [...et]) if (lt !== Qe) try {
            await te.uninstallPluginFromProject(Ge, lt);
          } catch (xe) {
            u.warn(`[CustomizeEditor] Cross-project uninstall of "${Ge.id}" from project "${lt}" failed`, xe), ast({
              telemetryService: f,
              surface: "marketplace_editor",
              operation: "uninstall",
              scope: "project",
              pluginId: Ge.id
            });
          }
        }
        a.trackEvent("marketplace.plugin_uninstall", {
          pluginName: Ge.name,
          scope: dt.length > 1 ? "multi" : dt[0] ?? "multi",
          location: "customize"
        });
      } catch (Be) {
        throw ast({
          telemetryService: f,
          surface: "marketplace_editor",
          operation: "uninstall",
          scope: "multi",
          pluginId: Ge.id
        }), p7n({
          notificationService: h,
          commandService: c,
          operation: "uninstall",
          pluginDisplayName: Ge.displayName,
          error: Be
        }), Be;
      }
    }),
    Ke = async Ge => {
      const Xe = ne.current.get(Ge.id);
      if (!(!Xe || Xe.size === 0)) try {
        for (const Be of [...Xe]) {
          const dt = K.current.get(Be);
          dt && hp(dt.workspaceIdentifier) && (await te.uninstallPluginFromProject(Ge, Be));
        }
        a.trackEvent("marketplace.plugin_uninstall", {
          pluginName: Ge.name,
          scope: "project",
          location: "customize"
        });
      } catch (Be) {
        throw ast({
          telemetryService: f,
          surface: "marketplace_editor",
          operation: "uninstall",
          scope: "project",
          pluginId: Ge.id
        }), p7n({
          notificationService: h,
          commandService: c,
          operation: "uninstall",
          pluginDisplayName: Ge.displayName,
          error: Be
        }), Be;
      }
    },
    qe = Rl(async (Ge, Xe) => {
      if (!Ce(Ge.id)) try {
        await w.removeScope({
          plugin: Ge,
          scope: Xe
        }), Xe === "project" && oe(Ge);
      } catch (Be) {
        throw ast({
          telemetryService: f,
          surface: "marketplace_editor",
          operation: "uninstall",
          scope: Xe,
          pluginId: Ge.id
        }), p7n({
          notificationService: h,
          commandService: c,
          operation: "uninstall",
          pluginDisplayName: Ge.displayName,
          error: Be
        }), Be;
      }
    }),
    je = Rl(async (Ge, Xe) => {
      if (j.current.has(Ge.id)) {
        await ye(Ge, Xe);
        return;
      }
      q.current.has(Ge.id) || (await i.updateUserPluginInstall({
        pluginId: BigInt(Ge.id),
        variables: rd.fromJson(Xe)
      }), await b.refetch(), p.notifyPluginsChangedWithoutRefetch());
    }),
    it = y.data;
  return {
    allMarketplacePlugins: D,
    cachedPluginsByMarketplaceId: v.data?.pluginsByMarketplaceId,
    cachedMarketplaces: v.data?.marketplaces,
    localPluginIdSet: F,
    extensionPluginIdSet: H,
    importedPluginIdSet: B,
    installedPluginIdSet: ce,
    installedUiPlugins: le,
    primaryInstallScopeByPluginId: ue,
    enabledInstallScopesByPluginId: de,
    installModeByPluginId: pe,
    configuredVariablesByPluginId: fe,
    hasTeamConfiguredVariablesByPluginId: me,
    installedPluginProjectIds: ee,
    teamPluginPopularity: {
      installCountByPluginId: it?.installCountByPluginId ?? new Map()
    },
    teamPinnedPlugins: [...(it?.teamPinnedPlugins ?? [])],
    isLoadingInstalls: b.isPending,
    hasLoadedMarketplacePlugins: v.data !== void 0,
    hasLoadedTeamSections: l.getTeamId() === void 0 || y.data !== void 0,
    isInitialListDataReady: v.data !== void 0 && !b.isPending && (l.getTeamId() === void 0 || y.data !== void 0),
    handleInstall: Re,
    handleUninstall: Ne,
    handleUninstallScope: qe,
    handleInstallToProject: te.installPluginToProject,
    handleUninstallFromProject: te.uninstallPluginFromProject,
    saveInstallVariables: je
  };
}
I(), a_(), mi(), $u(), Qt(), YG(), a6n(), KEt(), Zoe();
import { createElement as kHk, useMemo as m2a, useState as wHk } from "./react-runtime/react/esm-index-production.js";
I(), mi(), ro();
import { useEffect as g2a, useRef as CHk, useState as ZJn } from "./react-runtime/react/esm-index-production.js";
I(), jr(), N_(), CDo(), QG(), VNe(), Vw(), Ks();
var THk = "marketplace_try_in_chat_prompt_ab";
function YUm(e, t, n) {
  const i = `Show me how the ${e} plugin works`;
  if (t !== "marketplace") return i;
  const r = n.getExperimentParam(THk, "group", {
    disableExposureLog: !1
  }) ?? "control";
  let s;
  switch (r) {
    case "control":
      s = i;
      break;
    case "concrete_use_case_prompt":
      s = `Use the ${e} plugin in one concrete, useful way that shows why it's valuable in this workspace.`;
      break;
    default:
      s = r;
  }
  return s;
}
async function EHk(e, t, n, i, r, s) {
  if (r.invokeFunction(c => c.get(nr).isGlass)) {
    await IHk(e, r, s);
    return;
  }
  const a = await t.createComposer({
    ignoreEmptyCheck: !0,
    openInNewTab: !0
  });
  if (a) {
    const c = Tra(e),
      l = r.invokeFunction(u => YUm(c, s, u.get(zr)));
    n.updateComposerData(a.weakHandle, {
      recentlyAddedPlugin: Ejn(e)
    }), i.submitChatMaybeAbortCurrent(a.composerId, l);
  }
}
async function IHk(e, t, n) {
  const i = Ejn(e),
    r = Tra(e);
  await t.invokeFunction(async s => {
    const o = YUm(r, n, s.get(zr)),
      a = s.get($f),
      c = s.get(B8),
      l = s.get(Jy),
      u = s.get(toa),
      h = s.get(dae),
      p = c.getActiveAgentId();
    if (p) {
      const E = a.getAgent(p);
      if (E) try {
        if (E.header.source !== "draft") {
          h.emit({
            type: "selectAgentRequested",
            payload: {
              agentId: E.header.id
            }
          }), E.composerDataHandle.setData("recentlyAddedPlugin", i), await E.submitMessage(o);
          return;
        }
      } finally {
        E.dispose();
      }
    }
    const g = a.getEmptyStateDraft(),
      f = g.composerDataHandle.data,
      v = f.modelConfig ?? l.getModelConfig(f.unifiedMode === "background" ? "background-composer" : "composer"),
      b = f.unifiedMode ?? "agent",
      y = g.header.targetEnvironment;
    (await a.createAgent(o, y, {
      draftId: sne,
      modelConfig: v,
      unifiedMode: b,
      onCreated: E => {
        E.composerDataHandle.setData("recentlyAddedPlugin", i), u.persistEditorPanelVisibility(E.header.id), h.emit({
          type: "selectAgentRequested",
          payload: {
            agentId: E.header.id,
            promoteEmptyStateDraft: !1
          }
        });
      }
    })).dispose();
  });
}
a6n(), I(), a6n(), I(), a6n();
var xHk = 12e4,
  AHk = 45e3;
async function RHk(e) {
  const {
      plugin: t,
      getDescriptors: n,
      setDescriptors: i,
      fetchDescriptors: r,
      mcpService: s,
      openerService: o,
      analyticsService: a,
      notificationService: c,
      onTick: l
    } = e,
    u = Date.now() + xHk;
  try {
    for (; Date.now() < u;) {
      let h = n(),
        p = s.statusCache();
      if (rNh(t, h, p)) {
        l();
        return;
      }
      let g = Knr(t, h, p);
      if (!g) {
        for (let w = 0; w < 75 && Date.now() < u; w++) {
          if (await new Promise(E => setTimeout(E, 200)), l(), h = n(), p = s.statusCache(), rNh(t, h, p)) return;
          if (g = Knr(t, h, p), g) break;
        }
        if (!g) return;
      }
      const f = u - Date.now(),
        v = Math.min(AHk, Math.max(0, f)),
        b = await sNh({
          mcpService: s,
          openerService: o,
          analyticsService: a,
          serverIdentifier: g,
          timeoutMs: v
        }),
        y = await r();
      if (i(y), l(), b !== "connected") {
        c.error(b === "timeout" ? `Authentication timed out for ${t.displayName}. Click Authenticate to continue.` : `Authentication failed for ${t.displayName}. Click Authenticate to try again.`);
        return;
      }
    }
  } catch {
    c.error(`Could not start authentication for ${t.displayName}.`);
  } finally {
    l();
  }
}
async function XUm(e) {
  try {
    const t = await e.fetchDescriptors();
    return e.setDescriptors(t), t;
  } catch {
    return;
  }
}
async function MHk(e) {
  await RHk(e), await XUm(e), e.onTick();
}
var DHk = 420;
function PHk(e, t) {
  return new Set(e).add(t);
}
function LHk(e, t) {
  if (!e.has(t)) return e;
  const n = new Set(e);
  return n.delete(t), n;
}
function NHk(e) {
  const {
      services: t,
      analyticsLocation: n
    } = e,
    {
      analyticsService: i,
      composerChatService: r,
      composerDataService: s,
      composerService: o,
      instantiationService: a,
      mcpService: c,
      notificationService: l,
      openerService: u,
      pluginsProviderService: h
    } = t,
    [p, g] = ZJn([]),
    f = CHk([]),
    v = Rl(Z => {
      f.current = Z, g(Z);
    }),
    b = p,
    [y, w] = ZJn(0),
    [E, x] = ZJn(() => new Set()),
    [A, M] = ZJn(!1),
    [D, L] = ZJn(!1),
    O = Rl(async () => XUm({
      fetchDescriptors: () => h.getPluginMcpServers(),
      setDescriptors: v
    }));
  g2a(() => {
    O();
  }, [e.plugin.id, O]), g2a(() => {
    const Z = c.onDidChangeServerStatus(() => {
      w(X => X + 1);
    });
    return () => Z.dispose();
  }, [c]), g2a(() => {
    x(new Set()), M(!1), L(!1);
  }, [e.plugin.id]);
  const F = pu(e.plugin),
    H = pu(e.isPluginEffectivelyInstalled),
    B = Z => H.current(Z),
    G = Rl(Z => B(Z) ? Knr(Z, f.current, c.statusCache()) !== void 0 : !1),
    j = Rl((Z, X = F.current) => B(X) ? iNh(Z, X, f.current, c.statusCache(), E).status : "unknown"),
    q = Rl((Z, X = F.current) => {
      if (A) return;
      const {
        identifier: K
      } = iNh(Z, X, f.current, c.statusCache(), E);
      !K || E.has(K) || (i.trackEvent("marketplace.plugin_card_authenticate_clicked", {
        ...gx_(X),
        location: "marketplace_detail"
      }), (async () => {
        x(Q => PHk(Q, K)), w(Q => Q + 1);
        try {
          await sNh({
            mcpService: c,
            openerService: u,
            analyticsService: i,
            serverIdentifier: K
          });
        } finally {
          x(Q => LHk(Q, K)), await O(), w(Q => Q + 1);
        }
      })());
    }),
    z = Rl(async (Z = F.current) => {
      i.trackEvent("marketplace.try_in_chat_clicked", {
        pluginName: Z.name,
        location: n
      }), L(!0);
      const X = new Promise(K => rn.setTimeout(K, DHk));
      try {
        await Promise.all([EHk(Z, o, s, r, a, n), X]);
      } finally {
        L(!1);
      }
    }),
    Y = Rl(async (Z = F.current) => {
      if (!(A || D)) {
        if (G(Z)) {
          M(!0), w(X => X + 1);
          try {
            await MHk({
              plugin: Z,
              getDescriptors: () => f.current,
              setDescriptors: v,
              fetchDescriptors: () => h.getPluginMcpServers(),
              mcpService: c,
              openerService: u,
              analyticsService: i,
              notificationService: l,
              onTick: () => w(X => X + 1)
            });
          } finally {
            M(!1), await O(), w(X => X + 1);
          }
          if (G(Z)) return;
        }
        await z(Z);
      }
    });
  return {
    detailMcpAuthPending: A,
    getMcpItemAuthStatus: j,
    handleOpenInChatWithoutAuth: z,
    handleMcpRowAuthenticate: q,
    handleTryInChat: Y,
    tryInChatBusy: D
  };
}
var OHk = {
  authStatusByServerName: new Map(),
  postInstallResolving: !1,
  detailMcpAuthPending: !1,
  tryInChatBusy: !1,
  showRowAuthCtas: !1
};
function FHk(e) {
  const {
      services: t,
      userEmail: n,
      workspaceName: i,
      enablePluginDetailMcpManagement: r,
      installedPluginIdSet: s,
      saveInstallVariables: o
    } = e,
    {
      analyticsService: a,
      commandService: c,
      editorService: l,
      mcpService: u,
      notificationService: h,
      openerService: p,
      pluginsProviderService: g,
      productService: f,
      workbenchEnvironmentService: v
    } = t,
    [b, y] = wHk(void 0),
    w = Rl(Q => {
      y(Q);
    }),
    E = (Q, te) => {
      y(Q), te();
    },
    x = m2a(() => PF(new FM()), []),
    A = pu(s),
    M = Rl(Q => A.current.has(Q.id)),
    D = NHk({
      services: t,
      plugin: b ?? x,
      isPluginEffectivelyInstalled: M,
      analyticsLocation: "marketplace"
    }),
    L = m2a(() => {
      const Q = b;
      if (!Q) return OHk;
      const te = new Map();
      for (const ee of Q.mcpServers) ee.name && te.set(ee.name, D.getMcpItemAuthStatus(ee.name));
      return {
        authStatusByServerName: te,
        postInstallResolving: !1,
        detailMcpAuthPending: D.detailMcpAuthPending,
        tryInChatBusy: D.tryInChatBusy,
        showRowAuthCtas: !0
      };
    }, [b, D]),
    O = Rl(Q => {
      Q && c.executeCommand("workbench.action.openBrowserEditor", {
        url: Q
      });
    }),
    F = async (Q, te, ee) => {
      if (!A.current.has(Q.id)) return !1;
      const ne = Q.name;
      if (!ne) return !1;
      const oe = Q.marketplace?.name,
        ce = [ne];
      oe && oe !== "cursor-public" && ce.unshift(`${ne}@${oe}`);
      const le = await g.getPluginComponentFiles(),
        ue = le.find(ye => ce.some(ke => ye.pluginKey === ke)) ?? le.find(ye => ce.some(ke => ye.pluginName === ke));
      if (!ue) return !1;
      const de = te.path?.replace(/^\.?\//, "").replace(/\\/g, "/"),
        pe = ue.components.find(ye => ye.type !== ee ? !1 : ye.name === te.name ? !0 : de ? ye.filePath.replace(/\\/g, "/").endsWith(`/${de}`) : !1),
        fe = ee === "Hooks" ? ue.components.find(ye => ye.type === "Hooks") : void 0,
        me = pe ?? fe;
      if (!me) return !1;
      const Ce = Ae.file(me.filePath);
      return v.isGlass === !0 ? await c.executeCommand(gEe, {
        uri: Ce.toJSON()
      }) : await l.openEditor({
        resource: Ce,
        options: {
          pinned: !0
        }
      }), !0;
    },
    H = Rl((Q, te, ee) => {
      (async () => {
        if (await F(Q, te, ee)) return;
        const ne = te.sourceUrl?.trim();
        if (ne && X4m(ne)) {
          O(ne);
          return;
        }
        const oe = f8k(Q, te);
        oe && X4m(oe) && O(oe);
      })();
    }),
    B = Rl(async (Q, te) => {
      await o(Q, te);
    }),
    G = Rl(async Q => {
      try {
        await aNh({
          plugin: Q,
          pluginsProviderService: g,
          mcpService: u,
          openerService: p,
          analyticsService: a
        });
      } catch {
        h.error(`Could not start authentication for ${Q.displayName}.`);
      }
    }),
    j = Rl((Q, te) => {
      E(Q, () => D.handleMcpRowAuthenticate(te, Q));
    }),
    q = Rl(Q => {
      E(Q, () => D.handleTryInChat(Q));
    }),
    z = Rl(Q => {
      E(Q, () => D.handleOpenInChatWithoutAuth(Q));
    }),
    Y = Rl((...Q) => {
      const [te, ee] = Q;
      switch (te) {
        case "marketplace.plugin_scope_added":
          a.trackEvent(te, ee);
          return;
        case "marketplace.plugin_install_leadup":
          a.trackEvent(te, ee);
          return;
        default:
          return te;
      }
    }),
    Z = Rl(Q => g8k(Q, f.version)),
    X = Rl(({
      operation: Q,
      pluginDisplayName: te,
      error: ee
    }) => {
      p7n({
        notificationService: h,
        commandService: c,
        operation: Q,
        pluginDisplayName: te,
        error: ee
      });
    }),
    K = Rl(Q => kHk(T__, Q));
  return m2a(() => ({
    renderPluginDetail: K,
    userEmail: n,
    workspaceName: i,
    mcpChatState: L,
    onSelectedPluginChange: w,
    onOpenComponentSource: H,
    onAuthenticateMcpServer: j,
    onTryInChat: q,
    onOpenInChat: z,
    onAnalyticsEvent: Y,
    onNotifyError: X,
    onSaveInstallVariables: B,
    onAuthenticateAfterSave: G,
    getInstallBlockedReason: Z,
    onConfigurePluginMcpServer: r ? (Q, te) => {
      const ee = Q.mcpServers.find(ne => l8k(ne.name, te)) ?? {
        name: te
      };
      H(Q, ee, "MCPs");
    } : void 0
  }), [K, n, i, L, r, w, H, j, q, z, Y, X, B, G, Z]);
}
I();
import { useEffect as ZUm, useRef as pDt, useState as f2a } from "./react-runtime/react/esm-index-production.js";
Yw();
var QJn = () => ({
    skills: [],
    rules: [],
    mcps: [],
    subagents: [],
    commands: []
  }),
  QFe = () => ({
    skill: !1,
    rule: !1,
    mcp: !1,
    subagent: !1,
    command: !1
  }),
  v2a = ["skill", "rule", "mcp", "subagent", "command"];