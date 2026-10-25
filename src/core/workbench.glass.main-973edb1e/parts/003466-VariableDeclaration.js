var asI = class {
  constructor(t, e, n, i, r, s) {
    this.remoteRequestContextExecutor = t, this.composerHandle = e, this.instantiationService = n, this.composerModesService = i, this.composerEffectiveAllowlistService = r, this.resolveSearchConversationsEnabled = s;
  }
  async execute(t, e, n) {
    var i = [];
    try {
      const a = WGc(i, Oy(t.withName("composerRequestContextExecute"))).ctx,
        l = this.remoteRequestContextExecutor.execute(a, e, n),
        c = this.collectPrefetchedFileContents(a),
        u = this.resolveDebugModeConfig();
      c.then(void 0, () => {}), u.then(void 0, () => {});
      const d = await l;
      if (d.result.case !== "success") return d;
      const [h, p] = await Promise.all([c, u]),
        f = d.result.value.requestContext,
        g = this.composerHandle.data,
        _ = f !== void 0 && g.subagentInfo?.parentComposerId === void 0 && this.resolveSearchConversationsEnabled();
      let b = f?.tools;
      if (b) {
        const H = this.instantiationService.invokeFunction(z => z.get(ia)),
          W = mze(H.applicationUserPersistentStorage.lastBrowserConnectionMode);
        b = b.filter(z => {
          const K = z.providerIdentifier;
          if (W === "none") {
            if (K === bX || K === jpe) return !1;
          } else return K !== bX;
          return !0;
        });
      }
      const y = this.composerHandle.data.hooksAdditionalContext,
        k = this.instantiationService.invokeFunction(H => H.get(PV)).getConfiguredSteps(),
        w = new qsi({
          configuredSteps: k
        }),
        T = xDf(t) ? void 0 : this.composerHandle.data.recentlyAddedPlugin,
        I = T ? new zsi({
          displayName: T.displayName,
          description: T.description ?? "",
          skills: T.skills?.map(H => ({
            name: H.name,
            description: H.description ?? ""
          })) ?? [],
          subagents: T.subagents?.map(H => ({
            name: H.name,
            description: H.description ?? ""
          })) ?? [],
          hooks: T.hooks?.map(H => ({
            name: H.name,
            description: H.description ?? ""
          })) ?? [],
          rules: T.rules?.map(H => ({
            name: H.name,
            description: H.description ?? ""
          })) ?? [],
          commands: T.commands?.map(H => ({
            name: H.name,
            description: H.description ?? ""
          })) ?? [],
          mcpServers: T.mcpServers ?? []
        }) : void 0;
      T && this.composerHandle.setData("recentlyAddedPlugin", null);
      const A = this.instantiationService.invokeFunction(H => H.get(oa)),
        M = WGc(i, A.getAgent(this.composerHandle.composerId))?.branchActions?.branchAncestryCache?.value,
        N = f?.gitRepos ?? [],
        O = osI(N, M),
        U = this.composerModesService.getComposerFullAutoRun(this.composerHandle.composerId) && !this.composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode();
      let j = f?.env ?? new jtt();
      U && (j = new jtt({
        ...j,
        sandboxEnabled: !1
      })), M4f(j, this.composerModesService, this.composerHandle.composerId);
      const $ = new hZ({
        ...f,
        env: j,
        gitRepos: O,
        tools: b,
        debugModeConfig: p,
        fileContents: h,
        hooksAdditionalContext: y,
        hooksConfig: w,
        recentlyAddedPlugin: I,
        searchConversationsEnabled: _
      });
      return new Hsi({
        result: {
          case: "success",
          value: new Wsi({
            requestContext: $
          })
        }
      });
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      iRb(i, r, s);
    }
  }
  async resolveDebugModeConfig() {
    if (this.composerHandle.data.unifiedMode !== "debug") return;
    const {
        debugServerService: t,
        environmentService: e
      } = this.instantiationService.invokeFunction(r => ({
        debugServerService: r.get(hXs),
        environmentService: r.get(cs)
      })),
      n = gds(this.composerHandle.data.composerId),
      i = await t.getConfig({
        sessionId: n,
        surface: $Gc(e.isGlass)
      });
    if (i) return new Ygn({
      logPath: i.logPath,
      serverEndpoint: i.externalUrl,
      sessionId: n
    });
  }
  async collectPrefetchedFileContents(t) {
    var e = [];
    try {
      const r = WGc(e, Oy(t.withName("collectPrefetchedFileContents"))),
        s = performance.now(),
        o = this.composerHandle.data,
        {
          environmentService: a,
          composerFileService: l,
          composerDataService: c,
          pathService: u,
          metricsService: d
        } = this.instantiationService.invokeFunction(k => ({
          environmentService: k.get(cs),
          composerFileService: k.get(xG),
          composerDataService: k.get(no),
          pathService: k.get(yd),
          metricsService: k.get(Mh)
        })),
        h = a.remoteAuthority !== void 0;
      let p = 0,
        f = 0,
        g = 0,
        _ = 0,
        b = 0,
        y = 0;
      const S = k => {
        r.span.setAttribute("fileCount", p), r.span.setAttribute("prefetchedCount", f), r.span.setAttribute("skippedLargeCount", g), r.span.setAttribute("failedCount", _), r.span.setAttribute("totalBytes", b), r.span.setAttribute("largestFileBytes", y), r.span.setAttribute("remote", h), r.span.setAttribute("outcome", k);
        const w = {
          remote: h ? "true" : "false"
        };
        d.distribution({
          stat: "composer.submitChat.prefetchFileContentsMs",
          value: performance.now() - s,
          tags: w
        }), d.distribution({
          stat: "composer.submitChat.prefetchFileCount",
          value: p,
          tags: w
        }), d.distribution({
          stat: "composer.submitChat.prefetchTotalBytes",
          value: b,
          tags: w
        });
      };
      try {
        const k = c.getLastHumanBubble(this.composerHandle),
          w = sRb({
            fileStatePaths: Object.keys(o.conversationState.fileStatesV2),
            fileSelectionUris: (k?.context?.fileSelections ?? []).map(A => st.revive(A.uri)),
            toLocalUri: A => A6(st.file(A), a.remoteAuthority, u.defaultUriScheme)
          });
        if (p = w.length, w.length === 0) return S("completed"), {};
        const T = await Promise.all(w.map(async A => {
            try {
              const P = await l.stat({
                uri: A,
                composerData: o
              });
              if (P.size > rRb) {
                g++, this.instantiationService.invokeFunction(N => N.get(ES)).warn(`[ComposerRequestContextExecutor] Skipping prefetch for large file: ${A.fsPath} (${P.size} bytes, limit: ${rRb} bytes)`);
                return;
              }
              const M = await l.readFile({
                uri: A,
                composerData: o
              });
              return f++, b += M.value.byteLength, y = Math.max(y, M.value.byteLength), [A.fsPath, M.value.toString()];
            } catch {
              _++;
              return;
            }
          })),
          I = {};
        for (const A of T) {
          if (!A) continue;
          const [P, M] = A;
          I[P] = M;
        }
        return S("completed"), I;
      } catch (k) {
        S("error");
        const w = aZa(k);
        throw r.span.recordException(k instanceof Error ? k : new Error(w)), r.span.setStatus({
          code: 2,
          message: w
        }), k;
      }
    } catch (r) {
      var n = r,
        i = !0;
    } finally {
      iRb(e, n, i);
    }
  }
};
Hl(), Rr(), Sn(), sh(), E(), I$(), jCe();
function lsI(t) {
  return t === "none" ? [jpe, bX] : [bX];
}
function csI(t) {
  return !t.isWorktree && (!t.isGlass || t.glassWorkspaceLspEnabled);
}
function usI(t) {
  return t.isGlass && t.featureEnabled && t.settingEnabled && !t.motionReduced;
}
function dsI(t) {
  return t ? !1 : void 0;
}
function hsI(t) {
  return new Fhs({
    ...(t.smartModeClassifierAutoModeEnabled !== void 0 ? {
      smartModeClassifierAutoModeEnabled: t.smartModeClassifierAutoModeEnabled
    } : {}),
    disabledTeamRules: [...(t.disabledTeamRules ?? [])],
    adminCommandDenylist: new Sbl({
      values: [...(t.adminCommandDenylist ?? [])]
    }),
    ...(t.commitAttributionMessage !== void 0 ? {
      commitAttributionMessage: t.commitAttributionMessage
    } : {}),
    ...(t.prAttributionMessage !== void 0 ? {
      prAttributionMessage: t.prAttributionMessage
    } : {}),
    ...(t.mountedAgentStores !== void 0 ? {
      mountedAgentStores: new kbl({
        values: [...t.mountedAgentStores]
      })
    } : {}),
    ...(t.webSearchEnabled !== void 0 ? {
      webSearchEnabled: t.webSearchEnabled
    } : {}),
    ...(t.webFetchEnabled !== void 0 ? {
      webFetchEnabled: t.webFetchEnabled
    } : {}),
    ...(t.readLintsEnabled !== void 0 ? {
      readLintsEnabled: t.readLintsEnabled
    } : {}),
    ...(t.searchConversationsEnabled !== void 0 ? {
      searchConversationsEnabled: t.searchConversationsEnabled
    } : {}),
    appendedRules: [...(t.appendedRules ?? [])],
    filteredBrowserMcpProviderIds: [...(t.filteredBrowserMcpProviderIds ?? [])],
    ...(t.gitRepoBranchAncestry !== void 0 ? {
      gitRepoBranchAncestry: new wbl({
        repoPath: t.gitRepoBranchAncestry.repoPath,
        currentBranch: t.gitRepoBranchAncestry.currentBranch,
        isAncestor: t.gitRepoBranchAncestry.isAncestor
      })
    } : {}),
    ...(t.adminPermissionsAutoRun !== void 0 ? {
      adminPermissionsAutoRun: t.adminPermissionsAutoRun
    } : {}),
    ...(t.userPermissionsAutoRun !== void 0 ? {
      userPermissionsAutoRun: t.userPermissionsAutoRun
    } : {}),
    ...(t.projectPermissionsAutoRun !== void 0 ? {
      projectPermissionsAutoRun: t.projectPermissionsAutoRun
    } : {}),
    ...(t.hooksConfig !== void 0 ? {
      hooksConfig: t.hooksConfig
    } : {}),
    ...(t.hooksAdditionalContext !== void 0 ? {
      hooksAdditionalContext: t.hooksAdditionalContext
    } : {}),
    ...(t.debugModeConfig !== void 0 ? {
      debugModeConfig: t.debugModeConfig
    } : {}),
    ...(t.recentlyAddedPlugin !== void 0 ? {
      recentlyAddedPlugin: t.recentlyAddedPlugin
    } : {}),
    prefetchFileUris: [...(t.prefetchFileUris ?? [])],
    ...(t.sandboxEnabled !== void 0 ? {
      sandboxEnabled: t.sandboxEnabled
    } : {})
  });
}
var aRb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  lRb = t => {
    throw TypeError(t);
  },
  psI = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && lRb("Object expected");
      var i, r;
      n && (i = e[aRb("asyncDispose")]), i === void 0 && (i = e[aRb("dispose")], n && (r = i)), typeof i != "function" && lRb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  msI = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  cRb = new Q1l();
function uRb(t) {
  if (!(t.allowInstructions.length === 0 && t.blockInstructions.length === 0)) return new u6e({
    allowInstructions: t.allowInstructions,
    blockInstructions: t.blockInstructions
  });
}
function fsI(t) {
  switch (t) {
    case "self":
      return z$e.SELF;
    case "peer":
      return z$e.PEER;
    case "share":
      return z$e.SHARE;
    case "principal":
      return z$e.PRINCIPAL;
    default:
      return t;
  }
}
async function gsI(t, e, n) {
  try {
    return ((await t.executeCommand(uNo, {
      conversationId: e,
      ...(n ? {
        resume: !0
      } : {})
    }))?.stores ?? []).map(r => new Gsi({
      path: r.path,
      kind: fsI(r.kind),
      alias: r.alias,
      readOnly: r.readOnly === !0
    }));
  } catch {
    return;
  }
}
async function vsI(t, e, n) {
  if (!n) {
    cRb.clear();
    return;
  }
  const i = t.getGitWorkspaceCaches(),
    r = i === void 0 ? [] : [...i.values()].map(o => ({
      remoteUrl: o.remoteUrl,
      isOriginBacked: o.isOriginBacked
    })),
    s = e.isAuthenticated();
  try {
    return await L4f({
      repos: r,
      isAuthenticated: s,
      teamId: e.getTeamId(),
      getDashboardClient: () => e.dashboardClient(),
      cache: cRb
    });
  } catch {
    return s ? X1l(r) : void 0;
  }
}
async function _sI(t, e) {
  if (!t.isGlass) return !1;
  try {
    return (await e.executeCommand(N2i)) ?? !1;
  } catch {
    return !1;
  }
}
async function dRb(t) {
  var e = [];
  try {
    const r = t.ctx ?? Yp(),
      {
        composerHandle: s,
        composerId: o,
        instantiationService: a,
        composerModesService: l,
        composerEffectiveAllowlistService: c
      } = t,
      {
        reactiveStorageService: u,
        storageService: d,
        adminSettingsService: h,
        cursorRulesService: p,
        cursorAuthenticationService: f,
        environmentService: g,
        commandService: _,
        cursorHooksService: b,
        pushRequestContextService: y,
        experimentService: S,
        debugServerService: k,
        agentRepoService: w,
        conversationSearchService: T,
        composerDataService: I,
        pathService: A,
        accessibilityService: P
      } = a.invokeFunction(ye => {
        let Te;
        try {
          Te = ye.get(Ilt);
        } catch {
          Te = void 0;
        }
        return {
          reactiveStorageService: ye.get(ia),
          storageService: ye.get(yi),
          adminSettingsService: ye.get(fb),
          cursorRulesService: ye.get(SR),
          cursorAuthenticationService: ye.get(ts),
          environmentService: ye.get(cs),
          commandService: ye.get(sr),
          cursorHooksService: ye.get(PV),
          pushRequestContextService: ye.get(PEt),
          experimentService: ye.get(Pr),
          debugServerService: ye.get(hXs),
          agentRepoService: ye.get(oa),
          conversationSearchService: Te,
          composerDataService: ye.get(no),
          pathService: ye.get(yd),
          accessibilityService: ye.get(Q1)
        };
      }),
      M = (() => {
        try {
          return S.checkFeatureGate("enable_forge_source_pr_creation_setting", {
            disableExposureLog: !0
          }) === !0;
        } catch {
          return !1;
        }
      })(),
      N = (() => {
        try {
          return S.checkFeatureGate("admin_command_denylist_enforcement_killswitch", {
            disableExposureLog: !0
          }) === !0;
        } catch {
          return !1;
        }
      })(),
      O = (() => {
        try {
          return S.checkFeatureGate("glass_agent_confetti_cannon", {
            disableExposureLog: !0
          }) === !0;
        } catch {
          return !1;
        }
      })(),
      U = (() => {
        try {
          return r.get(mIt)?.resumeAgentStore === !0;
        } catch {
          return !1;
        }
      })(),
      [j, $, H] = await Promise.all([gsI(_, o, U), vsI(y, f, M), _sI(g, _)]),
      W = p.getTeamRules({
        includeDisabled: !0
      }).filter(ye => p.isTeamRuleDisabled(ye.filename)).map(ye => ye.filename),
      z = h.getCached(),
      K = z.autoReview,
      G = z.autoRunControls?.enabled === !0 && (z.autoRunControls.enableSmartAuto ?? z.autoRunControls.enableRunEverything) === !0,
      Y = K !== void 0 && G ? new u6e({
        allowInstructions: K.allowInstructions,
        blockInstructions: K.blockInstructions
      }) : void 0,
      Q = N ? [] : [...(z.autoRunControls?.adminCommandDenylist?.rules ?? [])],
      X = (Y?.allowInstructions.length ?? 0) > 0 || (Y?.blockInstructions.length ?? 0) > 0,
      ee = h.isAttributionDisabledByAdmin(),
      te = !ee && (Lh(d, "attributeCommitsToAgent") ?? !0),
      ie = !ee && (Lh(d, "attributePRsToAgent") ?? !0),
      re = u.applicationUserPersistentStorage.composerState.isWebSearchToolEnabled3 ?? !0,
      se = u.applicationUserPersistentStorage.composerState.isWebFetchToolEnabled ?? !0,
      oe = csI({
        isWorktree: !!s.data.gitWorktree,
        isGlass: g.isGlass === !0,
        glassWorkspaceLspEnabled: H
      }),
      le = mze(u.applicationUserPersistentStorage.lastBrowserConnectionMode),
      ce = [];
    $ !== void 0 && ce.push($), usI({
      isGlass: g.isGlass === !0,
      featureEnabled: O,
      settingEnabled: Lh(d, "agentConfettiCannonEnabled") === !0,
      motionReduced: P.isMotionReduced()
    }) && ce.push(Z1l);
    const ae = s.data.subagentInfo?.parentComposerId === void 0 && (t.resolveSearchConversationsEnabled?.() ?? oRb({
        isLocalMode: Rl.localMode,
        isGlass: g.isGlass === !0,
        isIndexSearchEnabled: () => S.checkFeatureGate("local_agent_transcript_search_in_glass", {
          disableExposureLog: !0
        }),
        isConversationSearchAvailable: () => T?.getAvailability().available ?? !1,
        isToolEnabled: () => S.checkFeatureGate("agent_conversation_search_tool", {
          disableExposureLog: !1
        })
      })),
      de = xDf(r) ? void 0 : s.data.recentlyAddedPlugin,
      ue = de ? new zsi({
        displayName: de.displayName,
        description: de.description ?? "",
        skills: de.skills?.map(ye => ({
          name: ye.name,
          description: ye.description ?? ""
        })) ?? [],
        subagents: de.subagents?.map(ye => ({
          name: ye.name,
          description: ye.description ?? ""
        })) ?? [],
        hooks: de.hooks?.map(ye => ({
          name: ye.name,
          description: ye.description ?? ""
        })) ?? [],
        rules: de.rules?.map(ye => ({
          name: ye.name,
          description: ye.description ?? ""
        })) ?? [],
        commands: de.commands?.map(ye => ({
          name: ye.name,
          description: ye.description ?? ""
        })) ?? [],
        mcpServers: de.mcpServers ?? []
      }) : void 0,
      me = psI(e, w.getAgent(s.composerId))?.branchActions?.branchAncestryCache?.value;
    let fe;
    if (s.data.unifiedMode === "debug") {
      const ye = gds(s.data.composerId),
        Te = await k.getConfig({
          sessionId: ye,
          surface: $Gc(g.isGlass)
        });
      Te && (fe = new Ygn({
        logPath: Te.logPath,
        serverEndpoint: Te.externalUrl,
        sessionId: ye
      }));
    }
    de && s.setData("recentlyAddedPlugin", null);
    const be = l.getComposerFullAutoRun(o) && !c.shouldPermissionsFileConstrainUnrestrictedMode(),
      ge = dsI(be),
      _e = I.getLastHumanBubble(s),
      Ee = ssI({
        fileStatePaths: Object.keys(s.data.conversationState.fileStatesV2),
        fileSelectionUris: (_e?.context?.fileSelections ?? []).map(ye => st.revive(ye.uri)),
        toLocalUri: ye => A6(st.file(ye), g.remoteAuthority, A.defaultUriScheme)
      });
    return hsI({
      smartModeClassifierAutoModeEnabled: rms(l, o),
      disabledTeamRules: W,
      adminCommandDenylist: Q,
      commitAttributionMessage: te ? "enabled" : void 0,
      prAttributionMessage: ie ? "enabled" : void 0,
      mountedAgentStores: j,
      webSearchEnabled: re,
      webFetchEnabled: se,
      readLintsEnabled: oe,
      searchConversationsEnabled: ae,
      appendedRules: ce,
      filteredBrowserMcpProviderIds: lsI(le),
      gitRepoBranchAncestry: me == null || me.repoPath.length === 0 ? void 0 : {
        repoPath: me.repoPath,
        currentBranch: me.currentBranch,
        isAncestor: me.isAncestor
      },
      adminPermissionsAutoRun: Y,
      userPermissionsAutoRun: X ? void 0 : uRb(c.getPermissionsFileAutoRunInstructions()),
      projectPermissionsAutoRun: X ? void 0 : uRb(c.getProjectPermissionsFileAutoRunInstructions()),
      hooksConfig: new qsi({
        configuredSteps: b.getConfiguredSteps()
      }),
      hooksAdditionalContext: s.data.hooksAdditionalContext,
      debugModeConfig: fe,
      recentlyAddedPlugin: ue,
      prefetchFileUris: Ee,
      sandboxEnabled: ge
    });
  } catch (r) {
    var n = r,
      i = !0;
  } finally {
    msI(e, n, i);
  }
}
E(), I$();
function hRb({
  smartModeClassifierAutoModeEnabled: t
}) {
  return new Fhs({
    smartModeClassifierAutoModeEnabled: t
  });
}
E();
var bsI = "agent_host_own_request_context";
function pRb(t, e) {
  if (!t.isCursorAgentHostEnabled()) return !1;
  try {
    return e.checkFeatureGate(bsI, {
      disableExposureLog: !0
    }) === !0;
  } catch {
    return !1;
  }
}
E(), Da();
function GGc(t) {
  const e = C0(t);
  if (e.length === 0 || e[0].trim() !== "---") return t;
  let n = -1;
  for (let s = 1; s < e.length; s++) if (e[s].trim() === "---") {
    n = s;
    break;
  }
  if (n === -1) return t;
  const i = e.slice(n + 1),
    r = i.findIndex(s => s.trim() !== "");
  return r === -1 ? "" : i.slice(r).join(`
`);
}
JCe(), LDf(), iAt(), t7(), C2(), E(), _a();
function ysI(t) {
  if (t.isGlass) {
    if (t.subagentTypeName === Oke && t.parentComposerId !== void 0) return {
      kind: "subagent",
      projectAgentId: t.parentComposerId,
      subagentId: t.composerId
    };
    if (t.isProject) return {
      kind: "parent",
      projectAgentId: t.composerId
    };
  }
}
zRi(), E(), Ef(), Su();
function SsI(t) {
  const e = t?.subagentThreads;
  return e instanceof Map ? Object.fromEntries(e) : e === void 0 ? {} : e;
}
v4e(), KI(), cI(), w2n();
var mRb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  fRb = t => {
    throw TypeError(t);
  },
  Hk = (t, e) => (n, i) => e(n, i, t),
  CK = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && fRb("Object expected");
      var i, r;
      n && (i = e[mRb("asyncDispose")]), i === void 0 && (i = e[mRb("dispose")], n && (r = i)), typeof i != "function" && fRb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  Wee = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  gRb = [];
Object.freeze(gRb);
function ksI(t, e) {
  return t && e.length === 0;
}
function hKi(t) {
  return t !== void 0 && !bA(t);
}
function vRb(t) {
  if (t.hasComposerData) return t.worktreePath ? [t.worktreePath] : t.isPinnedElsewhere ? t.pinnedWorkspacePaths !== void 0 ? [...t.pinnedWorkspacePaths] : void 0 : t.hasFolderPin && t.liveWorkspaceFolderPaths.length === 0 ? t.pinnedWorkspacePaths !== void 0 ? [...t.pinnedWorkspacePaths] : void 0 : [...t.liveWorkspaceFolderPaths];
}
function _Rb(t) {
  return t instanceof IS || Ra(t) ? !0 : t instanceof Ts ? t.code === tr.Canceled ? !0 : vL(t)?.error === ko.USER_ABORTED_REQUEST : !1;
}
function bRb(t, e) {
  t instanceof Error && (t.requestId ??= e);
}
function wsI(t) {
  const e = t.requestId;
  return typeof e == "string" && e.length > 0 ? e : void 0;
}
function CsI(t) {
  return t instanceof Ts && vL(t)?.error === ko.EXTENSION_HOST_TIMEOUT;
}
function TsI() {
  return new Ts("Agent Execution Timed Out", tr.DeadlineExceeded, void 0, [new Mb({
    error: ko.EXTENSION_HOST_TIMEOUT
  })]);
}
function EsI(t, e, n) {
  if (t === void 0) return e;
  const i = Kl(t) ? t.uri.fsPath : Eh(t) ? n.getMetadata(t)?.paths?.[0]?.uri.fsPath : void 0;
  return i !== void 0 ? HCi(i) : t.id;
}
function IsI(t) {
  return t.kind === "subagent" && t.status === "aborted";
}
function pKi(t) {
  return t?.status === "aborted" && (t.abortReason === "user" || t.abortReason === "remote_control");
}
function qGc(t) {
  if (t) return t.source === "global" ? "built-in" : "external";
}
function xsI(t) {
  return Gqm({
    commandName: t.commandName,
    origin: qGc(t.metadata),
    source: t.metadata?.source,
    pluginId: t.metadata?.pluginId,
    plugin: t.metadata?.pluginName,
    marketplaceId: t.metadata?.marketplaceId,
    marketplace: t.metadata?.marketplace,
    repoScopeId: t.repoScopeId
  });
}
function yRb(t) {
  if (t === void 0) return {};
  const e = Pqe({
    repoScopeId: t.repoScopeId,
    localFolderPath: t.path
  });
  return {
    repoScopeId: e.syncEligibility === "server-safe" ? e.scopeId : void 0,
    localFolderPath: e.syncEligibility === "local-only" ? e.scopeId : void 0
  };
}
function AsI(t) {
  return t ? !!t.createdFromBackgroundAgent?.bcId || !!t.pendingBackgroundAgent : !0;
}
function RsI(t) {
  return t?.createdFromBackgroundAgent?.bcId || t?.pendingBackgroundAgent ? "cloud" : "local";
}
function PsI(t, e) {
  return t?.source !== "global" ? !0 : !(!e && t.globalAvailability === qpe.CloudOnly || e && t.globalAvailability === qpe.LocalOnly);
}
var MsI = 5,
  DsI = 1024 * 1024,
  NsI = 1e6,
  LsI = ["PULL_REQUEST_TEMPLATE.md", ".github/PULL_REQUEST_TEMPLATE.md", "docs/PULL_REQUEST_TEMPLATE.md"],
  OsI = ["PULL_REQUEST_TEMPLATE", ".github/PULL_REQUEST_TEMPLATE", "docs/PULL_REQUEST_TEMPLATE"],
  FsI = Ge.object({
    type: Ge.literal("metadata"),
    metadata: Ge.object({
      overview: Ge.string()
    })
  });
function zGc(t, e, n) {
  return typeof t == "string" && t.length > 0 && t !== e ? mzt(t) : mzt(n ?? t ?? e);
}
function BsI(t) {
  switch (t) {
    case "shell":
      return Zgn.SHELL;
    case "subagent":
      return Zgn.SUBAGENT;
    default:
      return t;
  }
}
function UsI(t) {
  switch (t) {
    case "success":
      return cyt.SUCCESS;
    case "error":
      return cyt.ERROR;
    case "aborted":
      return cyt.ABORTED;
    default:
      return t;
  }
}
function jsI(t, e) {
  const n = wAk(t.reason),
    i = t.notificationContext === "user_driven_interactive_child" ? x$o.USER_DRIVEN_INTERACTIVE_CHILD : void 0;
  return new RTr({
    taskId: t.taskId,
    kind: BsI(t.kind),
    status: UsI(t.status),
    title: t.title,
    detail: t.detail,
    outputPath: t.outputPath,
    threadId: e,
    subagentId: t.subagentId,
    toolCallId: t.toolCallId,
    ...(n !== void 0 ? {
      reason: n
    } : {}),
    ...(i !== void 0 ? {
      notificationContext: i
    } : {})
  });
}
function $sI(t) {
  return t.map(n => {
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
function HsI(t) {
  let e;
  return () => (e !== void 0 || (e = t()), e);
}
function WsI(t, e, n, i, r, s, o, a, l, c, u, d) {
  const h = n.invokeFunction(P => {
      try {
        return P.get(Ilt);
      } catch {
        return;
      }
    }),
    p = () => oRb({
      isLocalMode: Rl.localMode,
      isGlass: u.isGlass === !0,
      isIndexSearchEnabled: () => c.checkFeatureGate("local_agent_transcript_search_in_glass", {
        disableExposureLog: !0
      }),
      isConversationSearchAvailable: () => h?.getAvailability().available ?? !1,
      isToolEnabled: () => c.checkFeatureGate("agent_conversation_search_tool", {
        disableExposureLog: !1
      })
    }),
    f = (P, M, N, O) => {
      if (!r.getComposerData(P)) return;
      const j = nTi(P, $ => r.getHandleIfLoaded($));
      r.updateComposerData(j, {
        trackedGitRepos: Hae(M, N, O, j.data.trackedGitRepos)
      });
    },
    g = async P => {
      const M = r.getHandleIfLoaded(t);
      if (!M) return;
      const N = o.resolveRelativePath(P),
        O = s.getRepository(N)?.provider.rootUri?.fsPath;
      if (!O) return;
      const U = await i.getCurrentBranch({
        cwd: O
      }).catch(() => {});
      !U || U === "HEAD" || f(M, O, U, Date.now());
    },
    _ = async P => {
      const M = r.getHandleIfLoaded(t);
      if (!M) return;
      const N = s.repositories[Symbol.iterator]().next().value,
        O = (P ? s.getRepository(o.resolveRelativePath(P))?.provider.rootUri?.fsPath : void 0) ?? N?.provider.rootUri?.fsPath;
      if (!O) return;
      const U = await i.getCurrentBranch({
        cwd: O
      }).catch(() => {});
      !U || U === "HEAD" || f(M, O, U, Date.now());
    },
    b = P => {
      const M = P.parsingResult;
      return M && !M.parsingFailed && M.executableCommands.length > 0 ? M.executableCommands.some(N => {
        if (N.name !== "git") return !1;
        let O = !1;
        for (const U of N.args) {
          if (O) {
            O = !1;
            continue;
          }
          if (U.value === "-C" || U.value === "-c" || U.value === "--git-dir" || U.value === "--work-tree" || U.value === "--namespace") {
            O = !0;
            continue;
          }
          if (!U.value.startsWith("-")) return U.value === "checkout";
        }
        return !1;
      }) : /(?:^|[;&|]\s*)git\s+checkout(?:\s|$)/.test(P.command.trimStart());
    },
    T = [[gPe, {
      async execute(P, M, N) {
        const O = r.getHandleIfLoaded(t);
        return O ? new asI(e.get(gPe), O, n, a, l, p).execute(P, M, N) : e.get(gPe).execute(P, M, N);
      }
    }], [gxn, {
      execute: async (P, M, N) => {
        const O = await e.get(gxn).execute(P, M, N);
        return b(M) && _(M.workingDirectory).catch(() => {}), O;
      }
    }], [Uzt, {
      execute: async function* (P, M, N) {
        try {
          const O = e.get(Uzt).execute(P, M, N);
          for await (const U of O) yield U;
        } finally {
          b(M) && _(M.workingDirectory).catch(() => {});
        }
      }
    }], [vxn, {
      execute: async (P, M, N) => {
        const O = await e.get(vxn).execute(P, M, N);
        return M.path && g(M.path).catch(U => {
          d.debug("[composer] Failed to update branch tracking after write execution:", U);
        }), O;
      }
    }]],
    I = new ZJa(e, T),
    A = e.agentHostSessionOptionsBase === void 0 ? void 0 : {
      ...e.agentHostSessionOptionsBase,
      requestContextHandler: async (P, M) => {
        const [N, O] = Yp().withCancel(),
          U = M.onCancellationRequested(() => O());
        M.isCancellationRequested && O();
        try {
          if (n.invokeFunction(H => pRb(H.get(Sie), H.get(Pr)))) {
            const H = r.getHandleIfLoaded(t);
            return H === void 0 ? void 0 : (await dRb({
              ctx: N,
              composerHandle: H,
              composerId: t,
              instantiationService: n,
              composerModesService: a,
              composerEffectiveAllowlistService: l,
              resolveSearchConversationsEnabled: p
            })).toBinary();
          }
          const $ = await I.get(gPe).execute(N, Utt.fromBinary(P));
          if ($.result.case !== "success" || $.result.value.requestContext === void 0) throw new Error(`Failed to build request context: ${$.result.case}`);
          return $.result.value.requestContext.toBinary();
        } finally {
          U.dispose(), O();
        }
      }
    };
  return {
    dispose: () => e.dispose(),
    get(P) {
      return I.get(P);
    },
    entries: () => I.entries(),
    cancelByToolCallId: async P => {
      await e.cancelByToolCallId(P);
    },
    waitForInFlightToolCalls: () => e.waitForInFlightToolCalls(),
    waitForOtherInFlightToolCalls: P => e.waitForOtherInFlightToolCalls(P),
    waitingForMachine: e.waitingForMachine,
    get agentHostSessionOptionsBase() {
      if (A === void 0) return;
      const P = w3f({
        composerId: t,
        composer: r.loadedComposers.byId[t],
        getComposer: M => r.loadedComposers.byId[M]
      });
      return P === void 0 ? A : {
        ...A,
        owningProject: P
      };
    }
  };
}
function SRb(t) {
  return new toi({
    ...t,
    status: c6e.PAUSED,
    ...H2k(t, Date.now())
  });
}
function GsI(t) {
  return new toi({
    ...t,
    status: c6e.ACTIVE,
    idleContinuationsWithoutToolCalls: 0,
    ...$2k(t, Date.now())
  });
}
function qsI(t, e) {
  const n = t.goalState;
  if (n === void 0 || n.goalId !== e.baselineGoalId || n.status !== e.baselineStatus) return;
  if (e.nextGoalState === void 0) return new mg({
    ...t,
    goalState: void 0
  });
  const i = n.clone();
  return e.nextGoalState.objective !== e.baselineObjective && (i.objective = e.nextGoalState.objective), e.nextGoalState.status !== e.baselineStatus && (i.status = e.nextGoalState.status, i.activeDurationMs = e.nextGoalState.activeDurationMs, i.lastAccruedAtMs = e.nextGoalState.lastAccruedAtMs), new mg({
    ...t,
    goalState: i
  });
}