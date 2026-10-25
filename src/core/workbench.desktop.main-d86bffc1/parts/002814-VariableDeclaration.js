var M7S = class {
  constructor(e, t, n, i, r, s) {
    this.remoteRequestContextExecutor = e, this.composerHandle = t, this.instantiationService = n, this.composerModesService = i, this.composerEffectiveAllowlistService = r, this.resolveSearchConversationsEnabled = s;
  }
  async execute(e, t, n) {
    var i = [];
    try {
      const a = Cva(i, qv(e.withName("composerRequestContextExecute"))).ctx,
        c = this.remoteRequestContextExecutor.execute(a, t, n),
        l = this.collectPrefetchedFileContents(a),
        u = this.resolveDebugModeConfig();
      l.then(void 0, () => {}), u.then(void 0, () => {});
      const h = await c;
      if (h.result.case !== "success") return h;
      const [p, g] = await Promise.all([l, u]),
        f = h.result.value.requestContext,
        v = this.composerHandle.data,
        b = f !== void 0 && v.subagentInfo?.parentComposerId === void 0 && this.resolveSearchConversationsEnabled();
      let y = f?.tools;
      if (y) {
        const z = this.instantiationService.invokeFunction(Z => Z.get(Co)),
          Y = _Ne(z.applicationUserPersistentStorage.lastBrowserConnectionMode);
        y = y.filter(Z => {
          const X = Z.providerIdentifier;
          if (Y === "none") {
            if (X === uH || X === qte) return !1;
          } else return X !== uH;
          return !0;
        });
      }
      const w = this.composerHandle.data.hooksAdditionalContext,
        x = this.instantiationService.invokeFunction(z => z.get(U8)).getConfiguredSteps(),
        A = new XNn({
          configuredSteps: x
        }),
        M = t5h(e) ? void 0 : this.composerHandle.data.recentlyAddedPlugin,
        D = M ? new ZNn({
          displayName: M.displayName,
          description: M.description ?? "",
          skills: M.skills?.map(z => ({
            name: z.name,
            description: z.description ?? ""
          })) ?? [],
          subagents: M.subagents?.map(z => ({
            name: z.name,
            description: z.description ?? ""
          })) ?? [],
          hooks: M.hooks?.map(z => ({
            name: z.name,
            description: z.description ?? ""
          })) ?? [],
          rules: M.rules?.map(z => ({
            name: z.name,
            description: z.description ?? ""
          })) ?? [],
          commands: M.commands?.map(z => ({
            name: z.name,
            description: z.description ?? ""
          })) ?? [],
          mcpServers: M.mcpServers ?? []
        }) : void 0;
      M && this.composerHandle.setData("recentlyAddedPlugin", null);
      const L = this.instantiationService.invokeFunction(z => z.get($f)),
        F = Cva(i, L.getAgent(this.composerHandle.composerId))?.branchActions?.branchAncestryCache?.value,
        H = f?.gitRepos ?? [],
        B = R7S(H, F),
        G = this.composerModesService.getComposerFullAutoRun(this.composerHandle.composerId) && !this.composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode();
      let j = f?.env ?? new x8e();
      G && (j = new x8e({
        ...j,
        sandboxEnabled: !1
      })), nHh(j, this.composerModesService, this.composerHandle.composerId);
      const q = new DG({
        ...f,
        env: j,
        gitRepos: B,
        tools: y,
        debugModeConfig: g,
        fileContents: p,
        hooksAdditionalContext: w,
        hooksConfig: A,
        recentlyAddedPlugin: D,
        searchConversationsEnabled: b
      });
      return new zNn({
        result: {
          case: "success",
          value: new KNn({
            requestContext: q
          })
        }
      });
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      CSm(i, r, s);
    }
  }
  async resolveDebugModeConfig() {
    if (this.composerHandle.data.unifiedMode !== "debug") return;
    const {
        debugServerService: e,
        environmentService: t
      } = this.instantiationService.invokeFunction(r => ({
        debugServerService: r.get(s1r),
        environmentService: r.get(nr)
      })),
      n = Iir(this.composerHandle.data.composerId),
      i = await e.getConfig({
        sessionId: n,
        surface: kva(t.isGlass)
      });
    if (i) return new IGt({
      logPath: i.logPath,
      serverEndpoint: i.externalUrl,
      sessionId: n
    });
  }
  async collectPrefetchedFileContents(e) {
    var t = [];
    try {
      const r = Cva(t, qv(e.withName("collectPrefetchedFileContents"))),
        s = performance.now(),
        o = this.composerHandle.data,
        {
          environmentService: a,
          composerFileService: c,
          composerDataService: l,
          pathService: u,
          metricsService: h
        } = this.instantiationService.invokeFunction(x => ({
          environmentService: x.get(nr),
          composerFileService: x.get(pz),
          composerDataService: x.get(Qs),
          pathService: x.get(ql),
          metricsService: x.get(yp)
        })),
        p = a.remoteAuthority !== void 0;
      let g = 0,
        f = 0,
        v = 0,
        b = 0,
        y = 0,
        w = 0;
      const E = x => {
        r.span.setAttribute("fileCount", g), r.span.setAttribute("prefetchedCount", f), r.span.setAttribute("skippedLargeCount", v), r.span.setAttribute("failedCount", b), r.span.setAttribute("totalBytes", y), r.span.setAttribute("largestFileBytes", w), r.span.setAttribute("remote", p), r.span.setAttribute("outcome", x);
        const A = {
          remote: p ? "true" : "false"
        };
        h.distribution({
          stat: "composer.submitChat.prefetchFileContentsMs",
          value: performance.now() - s,
          tags: A
        }), h.distribution({
          stat: "composer.submitChat.prefetchFileCount",
          value: g,
          tags: A
        }), h.distribution({
          stat: "composer.submitChat.prefetchTotalBytes",
          value: y,
          tags: A
        });
      };
      try {
        const x = l.getLastHumanBubble(this.composerHandle),
          A = ESm({
            fileStatePaths: Object.keys(o.conversationState.fileStatesV2),
            fileSelectionUris: (x?.context?.fileSelections ?? []).map(L => Ae.revive(L.uri)),
            toLocalUri: L => rN(Ae.file(L), a.remoteAuthority, u.defaultUriScheme)
          });
        if (g = A.length, A.length === 0) return E("completed"), {};
        const M = await Promise.all(A.map(async L => {
            try {
              const O = await c.stat({
                uri: L,
                composerData: o
              });
              if (O.size > TSm) {
                v++, this.instantiationService.invokeFunction(H => H.get(gb)).warn(`[ComposerRequestContextExecutor] Skipping prefetch for large file: ${L.fsPath} (${O.size} bytes, limit: ${TSm} bytes)`);
                return;
              }
              const F = await c.readFile({
                uri: L,
                composerData: o
              });
              return f++, y += F.value.byteLength, w = Math.max(w, F.value.byteLength), [L.fsPath, F.value.toString()];
            } catch {
              b++;
              return;
            }
          })),
          D = {};
        for (const L of M) {
          if (!L) continue;
          const [O, F] = L;
          D[O] = F;
        }
        return E("completed"), D;
      } catch (x) {
        E("error");
        const A = Jmo(x);
        throw r.span.recordException(x instanceof Error ? x : new Error(A)), r.span.setStatus({
          code: 2,
          message: A
        }), x;
      }
    } catch (r) {
      var n = r,
        i = !0;
    } finally {
      CSm(t, n, i);
    }
  }
};
rl(), Ui(), Qt(), Tu(), I(), ej(), Zbe();
function D7S(e) {
  return e === "none" ? [qte, uH] : [uH];
}
function P7S(e) {
  return !e.isWorktree && (!e.isGlass || e.glassWorkspaceLspEnabled);
}
function L7S(e) {
  return e.isGlass && e.featureEnabled && e.settingEnabled && !e.motionReduced;
}
function N7S(e) {
  return e ? !1 : void 0;
}
function O7S(e) {
  return new Drr({
    ...(e.smartModeClassifierAutoModeEnabled !== void 0 ? {
      smartModeClassifierAutoModeEnabled: e.smartModeClassifierAutoModeEnabled
    } : {}),
    disabledTeamRules: [...(e.disabledTeamRules ?? [])],
    adminCommandDenylist: new vLo({
      values: [...(e.adminCommandDenylist ?? [])]
    }),
    ...(e.commitAttributionMessage !== void 0 ? {
      commitAttributionMessage: e.commitAttributionMessage
    } : {}),
    ...(e.prAttributionMessage !== void 0 ? {
      prAttributionMessage: e.prAttributionMessage
    } : {}),
    ...(e.mountedAgentStores !== void 0 ? {
      mountedAgentStores: new _Lo({
        values: [...e.mountedAgentStores]
      })
    } : {}),
    ...(e.webSearchEnabled !== void 0 ? {
      webSearchEnabled: e.webSearchEnabled
    } : {}),
    ...(e.webFetchEnabled !== void 0 ? {
      webFetchEnabled: e.webFetchEnabled
    } : {}),
    ...(e.readLintsEnabled !== void 0 ? {
      readLintsEnabled: e.readLintsEnabled
    } : {}),
    ...(e.searchConversationsEnabled !== void 0 ? {
      searchConversationsEnabled: e.searchConversationsEnabled
    } : {}),
    appendedRules: [...(e.appendedRules ?? [])],
    filteredBrowserMcpProviderIds: [...(e.filteredBrowserMcpProviderIds ?? [])],
    ...(e.gitRepoBranchAncestry !== void 0 ? {
      gitRepoBranchAncestry: new bLo({
        repoPath: e.gitRepoBranchAncestry.repoPath,
        currentBranch: e.gitRepoBranchAncestry.currentBranch,
        isAncestor: e.gitRepoBranchAncestry.isAncestor
      })
    } : {}),
    ...(e.adminPermissionsAutoRun !== void 0 ? {
      adminPermissionsAutoRun: e.adminPermissionsAutoRun
    } : {}),
    ...(e.userPermissionsAutoRun !== void 0 ? {
      userPermissionsAutoRun: e.userPermissionsAutoRun
    } : {}),
    ...(e.projectPermissionsAutoRun !== void 0 ? {
      projectPermissionsAutoRun: e.projectPermissionsAutoRun
    } : {}),
    ...(e.hooksConfig !== void 0 ? {
      hooksConfig: e.hooksConfig
    } : {}),
    ...(e.hooksAdditionalContext !== void 0 ? {
      hooksAdditionalContext: e.hooksAdditionalContext
    } : {}),
    ...(e.debugModeConfig !== void 0 ? {
      debugModeConfig: e.debugModeConfig
    } : {}),
    ...(e.recentlyAddedPlugin !== void 0 ? {
      recentlyAddedPlugin: e.recentlyAddedPlugin
    } : {}),
    prefetchFileUris: [...(e.prefetchFileUris ?? [])],
    ...(e.sandboxEnabled !== void 0 ? {
      sandboxEnabled: e.sandboxEnabled
    } : {})
  });
}
var xSm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  ASm = e => {
    throw TypeError(e);
  },
  F7S = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && ASm("Object expected");
      var i, r;
      n && (i = t[xSm("asyncDispose")]), i === void 0 && (i = t[xSm("dispose")], n && (r = i)), typeof i != "function" && ASm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  B7S = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  RSm = new H2o();
function MSm(e) {
  if (!(e.allowInstructions.length === 0 && e.blockInstructions.length === 0)) return new rTe({
    allowInstructions: e.allowInstructions,
    blockInstructions: e.blockInstructions
  });
}
function U7S(e) {
  switch (e) {
    case "self":
      return kLe.SELF;
    case "peer":
      return kLe.PEER;
    case "share":
      return kLe.SHARE;
    case "principal":
      return kLe.PRINCIPAL;
    default:
      return e;
  }
}
async function $7S(e, t, n) {
  try {
    return ((await e.executeCommand(Ums, {
      conversationId: t,
      ...(n ? {
        resume: !0
      } : {})
    }))?.stores ?? []).map(r => new YNn({
      path: r.path,
      kind: U7S(r.kind),
      alias: r.alias,
      readOnly: r.readOnly === !0
    }));
  } catch {
    return;
  }
}
async function H7S(e, t, n) {
  if (!n) {
    RSm.clear();
    return;
  }
  const i = e.getGitWorkspaceCaches(),
    r = i === void 0 ? [] : [...i.values()].map(o => ({
      remoteUrl: o.remoteUrl,
      isOriginBacked: o.isOriginBacked
    })),
    s = t.isAuthenticated();
  try {
    return await sHh({
      repos: r,
      isAuthenticated: s,
      teamId: t.getTeamId(),
      getDashboardClient: () => t.dashboardClient(),
      cache: RSm
    });
  } catch {
    return s ? $2o(r) : void 0;
  }
}
async function W7S(e, t) {
  if (!e.isGlass) return !1;
  try {
    return (await t.executeCommand(Qsr)) ?? !1;
  } catch {
    return !1;
  }
}
async function DSm(e) {
  var t = [];
  try {
    const r = e.ctx ?? Vh(),
      {
        composerHandle: s,
        composerId: o,
        instantiationService: a,
        composerModesService: c,
        composerEffectiveAllowlistService: l
      } = e,
      {
        reactiveStorageService: u,
        storageService: h,
        adminSettingsService: p,
        cursorRulesService: g,
        cursorAuthenticationService: f,
        environmentService: v,
        commandService: b,
        cursorHooksService: y,
        pushRequestContextService: w,
        experimentService: E,
        debugServerService: x,
        agentRepoService: A,
        conversationSearchService: M,
        composerDataService: D,
        pathService: L,
        accessibilityService: O
      } = a.invokeFunction(Ge => {
        let Xe;
        try {
          Xe = Ge.get(FTt);
        } catch {
          Xe = void 0;
        }
        return {
          reactiveStorageService: Ge.get(Co),
          storageService: Ge.get(_n),
          adminSettingsService: Ge.get(kw),
          cursorRulesService: Ge.get(BR),
          cursorAuthenticationService: Ge.get(Xs),
          environmentService: Ge.get(nr),
          commandService: Ge.get(Wn),
          cursorHooksService: Ge.get(U8),
          pushRequestContextService: Ge.get(Iit),
          experimentService: Ge.get(zr),
          debugServerService: Ge.get(s1r),
          agentRepoService: Ge.get($f),
          conversationSearchService: Xe,
          composerDataService: Ge.get(Qs),
          pathService: Ge.get(ql),
          accessibilityService: Ge.get(Cm)
        };
      }),
      F = (() => {
        try {
          return E.checkFeatureGate("enable_forge_source_pr_creation_setting", {
            disableExposureLog: !0
          }) === !0;
        } catch {
          return !1;
        }
      })(),
      H = (() => {
        try {
          return E.checkFeatureGate("admin_command_denylist_enforcement_killswitch", {
            disableExposureLog: !0
          }) === !0;
        } catch {
          return !1;
        }
      })(),
      B = (() => {
        try {
          return E.checkFeatureGate("glass_agent_confetti_cannon", {
            disableExposureLog: !0
          }) === !0;
        } catch {
          return !1;
        }
      })(),
      G = (() => {
        try {
          return r.get(ort)?.resumeAgentStore === !0;
        } catch {
          return !1;
        }
      })(),
      [j, q, z] = await Promise.all([$7S(b, o, G), H7S(w, f, F), W7S(v, b)]),
      Y = g.getTeamRules({
        includeDisabled: !0
      }).filter(Ge => g.isTeamRuleDisabled(Ge.filename)).map(Ge => Ge.filename),
      Z = p.getCached(),
      X = Z.autoReview,
      K = Z.autoRunControls?.enabled === !0 && (Z.autoRunControls.enableSmartAuto ?? Z.autoRunControls.enableRunEverything) === !0,
      Q = X !== void 0 && K ? new rTe({
        allowInstructions: X.allowInstructions,
        blockInstructions: X.blockInstructions
      }) : void 0,
      te = H ? [] : [...(Z.autoRunControls?.adminCommandDenylist?.rules ?? [])],
      ee = (Q?.allowInstructions.length ?? 0) > 0 || (Q?.blockInstructions.length ?? 0) > 0,
      ne = p.isAttributionDisabledByAdmin(),
      oe = !ne && (ph(h, "attributeCommitsToAgent") ?? !0),
      ce = !ne && (ph(h, "attributePRsToAgent") ?? !0),
      le = u.applicationUserPersistentStorage.composerState.isWebSearchToolEnabled3 ?? !0,
      ue = u.applicationUserPersistentStorage.composerState.isWebFetchToolEnabled ?? !0,
      de = P7S({
        isWorktree: !!s.data.gitWorktree,
        isGlass: v.isGlass === !0,
        glassWorkspaceLspEnabled: z
      }),
      pe = _Ne(u.applicationUserPersistentStorage.lastBrowserConnectionMode),
      fe = [];
    q !== void 0 && fe.push(q), L7S({
      isGlass: v.isGlass === !0,
      featureEnabled: B,
      settingEnabled: ph(h, "agentConfettiCannonEnabled") === !0,
      motionReduced: O.isMotionReduced()
    }) && fe.push(W2o);
    const me = s.data.subagentInfo?.parentComposerId === void 0 && (e.resolveSearchConversationsEnabled?.() ?? ISm({
        isLocalMode: Dc.localMode,
        isGlass: v.isGlass === !0,
        isIndexSearchEnabled: () => E.checkFeatureGate("local_agent_transcript_search_in_glass", {
          disableExposureLog: !0
        }),
        isConversationSearchAvailable: () => M?.getAvailability().available ?? !1,
        isToolEnabled: () => E.checkFeatureGate("agent_conversation_search_tool", {
          disableExposureLog: !1
        })
      })),
      Ce = t5h(r) ? void 0 : s.data.recentlyAddedPlugin,
      ye = Ce ? new ZNn({
        displayName: Ce.displayName,
        description: Ce.description ?? "",
        skills: Ce.skills?.map(Ge => ({
          name: Ge.name,
          description: Ge.description ?? ""
        })) ?? [],
        subagents: Ce.subagents?.map(Ge => ({
          name: Ge.name,
          description: Ge.description ?? ""
        })) ?? [],
        hooks: Ce.hooks?.map(Ge => ({
          name: Ge.name,
          description: Ge.description ?? ""
        })) ?? [],
        rules: Ce.rules?.map(Ge => ({
          name: Ge.name,
          description: Ge.description ?? ""
        })) ?? [],
        commands: Ce.commands?.map(Ge => ({
          name: Ge.name,
          description: Ge.description ?? ""
        })) ?? [],
        mcpServers: Ce.mcpServers ?? []
      }) : void 0,
      Re = F7S(t, A.getAgent(s.composerId))?.branchActions?.branchAncestryCache?.value;
    let Ne;
    if (s.data.unifiedMode === "debug") {
      const Ge = Iir(s.data.composerId),
        Xe = await x.getConfig({
          sessionId: Ge,
          surface: kva(v.isGlass)
        });
      Xe && (Ne = new IGt({
        logPath: Xe.logPath,
        serverEndpoint: Xe.externalUrl,
        sessionId: Ge
      }));
    }
    Ce && s.setData("recentlyAddedPlugin", null);
    const Ke = c.getComposerFullAutoRun(o) && !l.shouldPermissionsFileConstrainUnrestrictedMode(),
      qe = N7S(Ke),
      je = D.getLastHumanBubble(s),
      it = A7S({
        fileStatePaths: Object.keys(s.data.conversationState.fileStatesV2),
        fileSelectionUris: (je?.context?.fileSelections ?? []).map(Ge => Ae.revive(Ge.uri)),
        toLocalUri: Ge => rN(Ae.file(Ge), v.remoteAuthority, L.defaultUriScheme)
      });
    return O7S({
      smartModeClassifierAutoModeEnabled: Jsr(c, o),
      disabledTeamRules: Y,
      adminCommandDenylist: te,
      commitAttributionMessage: oe ? "enabled" : void 0,
      prAttributionMessage: ce ? "enabled" : void 0,
      mountedAgentStores: j,
      webSearchEnabled: le,
      webFetchEnabled: ue,
      readLintsEnabled: de,
      searchConversationsEnabled: me,
      appendedRules: fe,
      filteredBrowserMcpProviderIds: D7S(pe),
      gitRepoBranchAncestry: Re == null || Re.repoPath.length === 0 ? void 0 : {
        repoPath: Re.repoPath,
        currentBranch: Re.currentBranch,
        isAncestor: Re.isAncestor
      },
      adminPermissionsAutoRun: Q,
      userPermissionsAutoRun: ee ? void 0 : MSm(l.getPermissionsFileAutoRunInstructions()),
      projectPermissionsAutoRun: ee ? void 0 : MSm(l.getProjectPermissionsFileAutoRunInstructions()),
      hooksConfig: new XNn({
        configuredSteps: y.getConfiguredSteps()
      }),
      hooksAdditionalContext: s.data.hooksAdditionalContext,
      debugModeConfig: Ne,
      recentlyAddedPlugin: ye,
      prefetchFileUris: it,
      sandboxEnabled: qe
    });
  } catch (r) {
    var n = r,
      i = !0;
  } finally {
    B7S(t, n, i);
  }
}
I(), ej();
function PSm({
  smartModeClassifierAutoModeEnabled: e
}) {
  return new Drr({
    smartModeClassifierAutoModeEnabled: e
  });
}
I();
var G7S = "agent_host_own_request_context";
function LSm(e, t) {
  if (!e.isCursorAgentHostEnabled()) return !1;
  try {
    return t.checkFeatureGate(G7S, {
      disableExposureLog: !0
    }) === !0;
  } catch {
    return !1;
  }
}
I(), Ls();
function Tva(e) {
  const t = ry(e);
  if (t.length === 0 || t[0].trim() !== "---") return e;
  let n = -1;
  for (let s = 1; s < t.length; s++) if (t[s].trim() === "---") {
    n = s;
    break;
  }
  if (n === -1) return e;
  const i = t.slice(n + 1),
    r = i.findIndex(s => s.trim() !== "");
  return r === -1 ? "" : i.slice(r).join(`
`);
}
cae(), c5h(), p9(), WI(), I(), Sc();
function j7S(e) {
  if (e.isGlass) {
    if (e.subagentTypeName === XXe && e.parentComposerId !== void 0) return {
      kind: "subagent",
      projectAgentId: e.parentComposerId,
      subagentId: e.composerId
    };
    if (e.isProject) return {
      kind: "parent",
      projectAgentId: e.composerId
    };
  }
}
J6n(), I(), Np(), Md();
function V7S(e) {
  const t = e?.subagentThreads;
  return t instanceof Map ? Object.fromEntries(t) : t === void 0 ? {} : t;
}
pNe(), SF(), c0(), _Kt();
var NSm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  OSm = e => {
    throw TypeError(e);
  },
  gy = (e, t) => (n, i) => t(n, i, e),
  g7 = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && OSm("Object expected");
      var i, r;
      n && (i = t[NSm("asyncDispose")]), i === void 0 && (i = t[NSm("dispose")], n && (r = i)), typeof i != "function" && OSm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  Cj = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  FSm = [];
Object.freeze(FSm);
function q7S(e, t) {
  return e && t.length === 0;
}
function Hzn(e) {
  return e !== void 0 && !fee(e);
}
function BSm(e) {
  if (e.hasComposerData) return e.worktreePath ? [e.worktreePath] : e.isPinnedElsewhere ? e.pinnedWorkspacePaths !== void 0 ? [...e.pinnedWorkspacePaths] : void 0 : e.hasFolderPin && e.liveWorkspaceFolderPaths.length === 0 ? e.pinnedWorkspacePaths !== void 0 ? [...e.pinnedWorkspacePaths] : void 0 : [...e.liveWorkspaceFolderPaths];
}
function USm(e) {
  return e instanceof vb || Ia(e) ? !0 : e instanceof Wo ? e.code === ps.Canceled ? !0 : sP(e)?.error === uo.USER_ABORTED_REQUEST : !1;
}
function $Sm(e, t) {
  e instanceof Error && (e.requestId ??= t);
}
function z7S(e) {
  const t = e.requestId;
  return typeof t == "string" && t.length > 0 ? t : void 0;
}
function K7S(e) {
  return e instanceof Wo && sP(e)?.error === uo.EXTENSION_HOST_TIMEOUT;
}
function Y7S() {
  return new Wo("Agent Execution Timed Out", ps.DeadlineExceeded, void 0, [new Mb({
    error: uo.EXTENSION_HOST_TIMEOUT
  })]);
}
function X7S(e, t, n) {
  if (e === void 0) return t;
  const i = hp(e) ? e.uri.fsPath : mk(e) ? n.getMetadata(e)?.paths?.[0]?.uri.fsPath : void 0;
  return i !== void 0 ? Lzi(i) : e.id;
}
function Z7S(e) {
  return e.kind === "subagent" && e.status === "aborted";
}
function Wzn(e) {
  return e?.status === "aborted" && (e.abortReason === "user" || e.abortReason === "remote_control");
}
function Eva(e) {
  if (e) return e.source === "global" ? "built-in" : "external";
}
function Q7S(e) {
  return dYd({
    commandName: e.commandName,
    origin: Eva(e.metadata),
    source: e.metadata?.source,
    pluginId: e.metadata?.pluginId,
    plugin: e.metadata?.pluginName,
    marketplaceId: e.metadata?.marketplaceId,
    marketplace: e.metadata?.marketplace,
    repoScopeId: e.repoScopeId
  });
}
function HSm(e) {
  if (e === void 0) return {};
  const t = $Le({
    repoScopeId: e.repoScopeId,
    localFolderPath: e.path
  });
  return {
    repoScopeId: t.syncEligibility === "server-safe" ? t.scopeId : void 0,
    localFolderPath: t.syncEligibility === "local-only" ? t.scopeId : void 0
  };
}
function J7S(e) {
  return e ? !!e.createdFromBackgroundAgent?.bcId || !!e.pendingBackgroundAgent : !0;
}
function e$S(e) {
  return e?.createdFromBackgroundAgent?.bcId || e?.pendingBackgroundAgent ? "cloud" : "local";
}
function t$S(e, t) {
  return e?.source !== "global" ? !0 : !(!t && e.globalAvailability === Zte.CloudOnly || t && e.globalAvailability === Zte.LocalOnly);
}
var n$S = 5,
  i$S = 1024 * 1024,
  r$S = 1e6,
  s$S = ["PULL_REQUEST_TEMPLATE.md", ".github/PULL_REQUEST_TEMPLATE.md", "docs/PULL_REQUEST_TEMPLATE.md"],
  o$S = ["PULL_REQUEST_TEMPLATE", ".github/PULL_REQUEST_TEMPLATE", "docs/PULL_REQUEST_TEMPLATE"],
  a$S = Pe.object({
    type: Pe.literal("metadata"),
    metadata: Pe.object({
      overview: Pe.string()
    })
  });
function Iva(e, t, n) {
  return typeof e == "string" && e.length > 0 && e !== t ? MCt(e) : MCt(n ?? e ?? t);
}
function c$S(e) {
  switch (e) {
    case "shell":
      return MGt.SHELL;
    case "subagent":
      return MGt.SUBAGENT;
    default:
      return e;
  }
}
function l$S(e) {
  switch (e) {
    case "success":
      return htt.SUCCESS;
    case "error":
      return htt.ERROR;
    case "aborted":
      return htt.ABORTED;
    default:
      return e;
  }
}
function u$S(e, t) {
  const n = NJv(e.reason),
    i = e.notificationContext === "user_driven_interactive_child" ? reo.USER_DRIVEN_INTERACTIVE_CHILD : void 0;
  return new xGi({
    taskId: e.taskId,
    kind: c$S(e.kind),
    status: l$S(e.status),
    title: e.title,
    detail: e.detail,
    outputPath: e.outputPath,
    threadId: t,
    subagentId: e.subagentId,
    toolCallId: e.toolCallId,
    ...(n !== void 0 ? {
      reason: n
    } : {}),
    ...(i !== void 0 ? {
      notificationContext: i
    } : {})
  });
}
function d$S(e) {
  return e.map(n => {
    const i = n.title?.trim(),
      r = n.taskId?.trim(),
      s = i !== void 0 && i.length > 0 ? i : void 0,
      o = r !== void 0 && r.length > 0 ? r : void 0;
    if (!(s === void 0 && o === void 0)) return {
      ...(s !== void 0 ? {
        title: s
      } : {}),
      ...(o !== void 0 ? {
        taskId: o
      } : {})
    };
  }).filter(n => n !== void 0)[0];
}
function h$S(e) {
  let t;
  return () => (t !== void 0 || (t = e()), t);
}
function p$S(e, t, n, i, r, s, o, a, c, l, u, h) {
  const p = n.invokeFunction(O => {
      try {
        return O.get(FTt);
      } catch {
        return;
      }
    }),
    g = () => ISm({
      isLocalMode: Dc.localMode,
      isGlass: u.isGlass === !0,
      isIndexSearchEnabled: () => l.checkFeatureGate("local_agent_transcript_search_in_glass", {
        disableExposureLog: !0
      }),
      isConversationSearchAvailable: () => p?.getAvailability().available ?? !1,
      isToolEnabled: () => l.checkFeatureGate("agent_conversation_search_tool", {
        disableExposureLog: !1
      })
    }),
    f = (O, F, H, B) => {
      if (!r.getComposerData(O)) return;
      const j = EFn(O, q => r.getHandleIfLoaded(q));
      r.updateComposerData(j, {
        trackedGitRepos: Ytt(F, H, B, j.data.trackedGitRepos)
      });
    },
    v = async O => {
      const F = r.getHandleIfLoaded(e);
      if (!F) return;
      const H = o.resolveRelativePath(O),
        B = s.getRepository(H)?.provider.rootUri?.fsPath;
      if (!B) return;
      const G = await i.getCurrentBranch({
        cwd: B
      }).catch(() => {});
      !G || G === "HEAD" || f(F, B, G, Date.now());
    },
    b = async O => {
      const F = r.getHandleIfLoaded(e);
      if (!F) return;
      const H = s.repositories[Symbol.iterator]().next().value,
        B = (O ? s.getRepository(o.resolveRelativePath(O))?.provider.rootUri?.fsPath : void 0) ?? H?.provider.rootUri?.fsPath;
      if (!B) return;
      const G = await i.getCurrentBranch({
        cwd: B
      }).catch(() => {});
      !G || G === "HEAD" || f(F, B, G, Date.now());
    },
    y = O => {
      const F = O.parsingResult;
      return F && !F.parsingFailed && F.executableCommands.length > 0 ? F.executableCommands.some(H => {
        if (H.name !== "git") return !1;
        let B = !1;
        for (const G of H.args) {
          if (B) {
            B = !1;
            continue;
          }
          if (G.value === "-C" || G.value === "-c" || G.value === "--git-dir" || G.value === "--work-tree" || G.value === "--namespace") {
            B = !0;
            continue;
          }
          if (!G.value.startsWith("-")) return G.value === "checkout";
        }
        return !1;
      }) : /(?:^|[;&|]\s*)git\s+checkout(?:\s|$)/.test(O.command.trimStart());
    },
    M = [[Ibe, {
      async execute(O, F, H) {
        const B = r.getHandleIfLoaded(e);
        return B ? new M7S(t.get(Ibe), B, n, a, c, g).execute(O, F, H) : t.get(Ibe).execute(O, F, H);
      }
    }], [TVt, {
      execute: async (O, F, H) => {
        const B = await t.get(TVt).execute(O, F, H);
        return y(F) && b(F.workingDirectory).catch(() => {}), B;
      }
    }], [d0t, {
      execute: async function* (O, F, H) {
        try {
          const B = t.get(d0t).execute(O, F, H);
          for await (const G of B) yield G;
        } finally {
          y(F) && b(F.workingDirectory).catch(() => {});
        }
      }
    }], [EVt, {
      execute: async (O, F, H) => {
        const B = await t.get(EVt).execute(O, F, H);
        return F.path && v(F.path).catch(G => {
          h.debug("[composer] Failed to update branch tracking after write execution:", G);
        }), B;
      }
    }]],
    D = new b_o(t, M),
    L = t.agentHostSessionOptionsBase === void 0 ? void 0 : {
      ...t.agentHostSessionOptionsBase,
      requestContextHandler: async (O, F) => {
        const [H, B] = Vh().withCancel(),
          G = F.onCancellationRequested(() => B());
        F.isCancellationRequested && B();
        try {
          if (n.invokeFunction(z => LSm(z.get(rpe), z.get(zr)))) {
            const z = r.getHandleIfLoaded(e);
            return z === void 0 ? void 0 : (await DSm({
              ctx: H,
              composerHandle: z,
              composerId: e,
              instantiationService: n,
              composerModesService: a,
              composerEffectiveAllowlistService: c,
              resolveSearchConversationsEnabled: g
            })).toBinary();
          }
          const q = await D.get(Ibe).execute(H, I8e.fromBinary(O));
          if (q.result.case !== "success" || q.result.value.requestContext === void 0) throw new Error(`Failed to build request context: ${q.result.case}`);
          return q.result.value.requestContext.toBinary();
        } finally {
          G.dispose(), B();
        }
      }
    };
  return {
    dispose: () => t.dispose(),
    get(O) {
      return D.get(O);
    },
    entries: () => D.entries(),
    cancelByToolCallId: async O => {
      await t.cancelByToolCallId(O);
    },
    waitForInFlightToolCalls: () => t.waitForInFlightToolCalls(),
    waitForOtherInFlightToolCalls: O => t.waitForOtherInFlightToolCalls(O),
    waitingForMachine: t.waitingForMachine,
    get agentHostSessionOptionsBase() {
      if (L === void 0) return;
      const O = K5h({
        composerId: e,
        composer: r.loadedComposers.byId[e],
        getComposer: F => r.loadedComposers.byId[F]
      });
      return O === void 0 ? L : {
        ...L,
        owningProject: O
      };
    }
  };
}
function WSm(e) {
  return new s2n({
    ...e,
    status: iTe.PAUSED,
    ...en_(e, Date.now())
  });
}
function m$S(e) {
  return new s2n({
    ...e,
    status: iTe.ACTIVE,
    idleContinuationsWithoutToolCalls: 0,
    ...Jt_(e, Date.now())
  });
}
function g$S(e, t) {
  const n = e.goalState;
  if (n === void 0 || n.goalId !== t.baselineGoalId || n.status !== t.baselineStatus) return;
  if (t.nextGoalState === void 0) return new ig({
    ...e,
    goalState: void 0
  });
  const i = n.clone();
  return t.nextGoalState.objective !== t.baselineObjective && (i.objective = t.nextGoalState.objective), t.nextGoalState.status !== t.baselineStatus && (i.status = t.nextGoalState.status, i.activeDurationMs = t.nextGoalState.activeDurationMs, i.lastAccruedAtMs = t.nextGoalState.lastAccruedAtMs), new ig({
    ...e,
    goalState: i
  });
}