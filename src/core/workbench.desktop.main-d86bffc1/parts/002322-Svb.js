function Svb(e, t) {
  const n = Ou(e, Fu),
    i = Ou(e, zs),
    r = Ou(e, Yo),
    s = qi(m0),
    o = qi(D1),
    {
      useInlinePrivateWorker: a
    } = W2e(),
    c = kIt(() => ({
      ...svb,
      persistPrefillWorkflowData: v => exp(v),
      resolvePrefillMcpActions: uvb,
      buildDeploySpecYaml: v => zhb({
        ...v,
        workflowData: vVo(v.workflowData)
      }),
      serializeWorkflowToLegacyJson: vVo,
      writeClipboardText: v => n.writeText(v),
      confirmDeleteAutomation: v => TIp(s, v),
      getAutomationShareUrl: v => new URL(`${vEi}/${encodeURIComponent(v)}`, o.getWebsiteUrl()).toString(),
      getWebhookEndpoint: v => `https://api2.cursor.sh/automations/webhook/${v}`
    }), [n, o, s]),
    l = rxp(() => {
      i.open(Ae.parse(oxp), {
        openExternal: !0
      });
    }, [i]),
    u = npb(),
    h = lfb(e),
    p = kIt(() => ({
      mutateAsync: async v => L$n(await h.mutateAsync({
        ownerId: v.ownerId,
        repoConfig: Zhb(v.repoConfig),
        writeSource: Qhb(v.writeSource),
        reusePolicy: Jhb(v.reusePolicy)
      }))
    }), [h]),
    g = ogb(e),
    f = kIt(() => ({
      mutateAsync: async v => L$n(await g.mutateAsync(v))
    }), [g]);
  return kIt(() => ({
    ActionsSection: v => C9(_vb, {
      ...v,
      workspace: e
    }),
    ChangeOwnerModal: v => C9(Wpb, {
      ...v,
      workspace: e
    }),
    DetailHeader: mvb,
    EnvironmentSection: v => C9(gvb, {
      ...v,
      workspace: e,
      maxMultiRepoSelectionCount: u
    }),
    PlatformTestModal: v => C9(Fmb, {
      ...v,
      workspace: e,
      maxMultiRepoSelectionCount: u
    }),
    PromptsSection: v => C9(yvb, {
      ...v,
      workspace: e
    }),
    RepositoryPickerComponent: v => C9(cvb, {
      ...v,
      onAddRepositoriesClick: l,
      maxMultiRepoSelectionCount: u
    }),
    BranchPickerComponent: v => C9(avb, {
      ...v,
      allowFreeTextBranch: !0
    }),
    GitPrOrgPickerComponent: v => C9(Sfb, {
      ...v,
      workspace: e
    }),
    SlackConversationPickerComponent: nxp,
    MicrosoftTeamsChannelPickerComponent: XIp,
    PRIVATE_WORKER_REPO_ID_PREFIX: sxp,
    resolveOrCreateMultiRepoEnvironment: () => p,
    ensureNoRepoAutomationEnvironment: () => f,
    eventDataBool: v => v,
    eventDataInt: v => v,
    eventDataString: v => v,
    navigateToCreatedAutomation: v => {
      t({
        kind: "edit",
        automationId: v
      });
    },
    getRepositorySelectionKey: hvb,
    shouldHideBranchForPrivateWorker: ({
      useCursordCluster: v
    }) => v,
    platform: c,
    trackEvent: (v, b) => Mpb(r, v, b),
    useAllInstallations: () => {
      const {
        installations: v,
        githubUsernames: b,
        repoUrlToScmProvider: y
      } = ugb(e);
      return {
        installations: kIt(() => v?.map(E => ({
          repos: E.repos.map(x => qTp(x, y.get(x.htmlUrl)))
        })), [v, y]),
        githubUsernames: b,
        repoUrlToScmProvider: y
      };
    },
    useAvailableMcpServers: () => {
      const {
        data: v
      } = Pmr(e);
      return {
        data: v
      };
    },
    useAutomationDashboard: () => {
      const v = txp(),
        b = v.team.teamId ?? null,
        y = v.toast,
        w = qmb(e),
        {
          data: E,
          isLoading: x
        } = B$n({
          teamId: b,
          enabled: b !== null
        }),
        A = rxp(async (D, L) => {
          try {
            return {
              apiKey: (await w.mutateAsync({
                automationId: D,
                ...(L !== void 0 ? {
                  name: L
                } : {})
              })).apiKey
            };
          } catch {
            return y.error("Failed to create webhook API key."), null;
          }
        }, [w, y]),
        M = kIt(() => E === null ? null : {
          backgroundAgentSettings: {
            allowPrivateWorkers: E.allowPrivateWorkers,
            requirePrivateWorkers: E.requirePrivateWorkers
          }
        }, [E]);
      return {
        createAutomationWebhookApiKey: A,
        isCreatingApiKey: w.isPending,
        isCreatingUserApiKey: w.isPending,
        adminSettings: M,
        isLoading: x
      };
    },
    edgeErrorDetail: Yhb,
    useAgentFormState: ivb,
    useLoadEditingAgent: rvb,
    useEditingAgentSlackConversations: (v, b, y) => Qmb(e, v, b, y),
    useGithubUsers: (v, b, y) => ggb(e, v, b, y),
    useHashWorkerDeeplink: () => ({
      hashWorkerId: void 0,
      hashWorkerSelectionError: void 0,
      setHashWorkerSelectionError: () => {},
      clearHashWorkerSelectionError: () => {},
      consumeHashWorkerId: () => {}
    }),
    useInlinePrivateWorker: a,
    useLinearTeams: () => qgb(e),
    useEnvironmentOptions: ({
      enabled: v,
      includeHiddenNoRepoAutomationEnvironment: b,
      selectedEnvironmentPublicId: y
    }) => {
      const {
        environments: w
      } = dVo(e, {
        enabled: v || y !== void 0 && y !== "",
        includeHiddenNoRepoAutomationEnvironment: b
      });
      return {
        environments: kIt(() => w.map(L$n), [w])
      };
    },
    useMcpServerNamesNeedingAuth: (v, b, y, w) => tfb(e, v, b, y, w),
    usePagerDutyServices: v => ofb(e, v),
    useResolveHashWorkerDeeplink: () => {},
    useSentryProjects: v => pfb(e, v),
    useSlackConversationRows: v => QTp(e, {
      enabled: v,
      includePrivate: !0
    }),
    useTeamBackgroundAgentSettings: ({
      teamId: v,
      enabled: b
    }) => {
      const {
        data: y,
        isLoading: w
      } = B$n({
        teamId: v,
        enabled: b
      });
      return {
        data: y,
        isLoading: w
      };
    },
    useUnsavedChangesWarning: WTp,
    useAgentToolValidation: () => Hgb(e)
  }), [r, f, l, u, t, c, p, a, e]);
}
var sxp,
  oxp,
  axp,
  kvb = W({
    "glass-automations-form-deps.react.js"() {
      "use strict";

      I(), Khb(), Sc(), mg(), Qt(), _Ee(), WR(), ea(), sE(), Vw(), Xhb(), epb(), N$n(), G_p(), ipb(), Ec(), my(), wpb(), Ost(), xpb(), xmr(), IIp(), xjo(), Dpb(), Vpb(), kmb(), $mb(), jmb(), rVo(), zmb(), ngb(), agb(), Hmr(), fgb(), kgb(), Pgb(), Ggb(), zgb(), LIp(), Qgb(), ifb(), afb(), ufb(), mfb(), Tjo(), Mmr(), Ifb(), Gfb(), Sjo(), _Vo(), Lp(), lo(), sxp = "private-worker-", oxp = "https://github.com/apps/cursor/installations/new", axp = evb;
    }
  });
import { c as wvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bVo(e) {
  const t = wvb(8),
    n = HF(e),
    i = dE(),
    {
      creationSource: r
    } = W2e();
  let s;
  t[0] !== r || t[1] !== n ? (s = async c => {
    const u = await (await n()).createAutomation(new D5n({
      name: c.name,
      description: c.description,
      templateId: c.templateId,
      workflow: c.workflow,
      scope: c.scope,
      managedType: c.managedType,
      enabled: c.enabled,
      ...(c.teamId !== void 0 ? {
        teamId: c.teamId
      } : {}),
      creationSource: c.creationSource ?? r
    }));
    if (u.workflow === void 0) throw new Error("Failed to create automation");
    return u.workflow;
  }, t[0] = r, t[1] = n, t[2] = s) : s = t[2];
  let o;
  t[3] !== i ? (o = c => {
    const l = c.workflow?.automationId;
    l !== void 0 && l !== "" && i.setQueryData(tu.detail(l), {
      kind: "full",
      workflow: c
    }), i.setQueriesData({
      queryKey: tu.lists()
    }, u => u !== void 0 ? [...u, c] : u), i.invalidateQueries({
      queryKey: tu.lists()
    });
  }, t[3] = i, t[4] = o) : o = t[4];
  let a;
  return t[5] !== s || t[6] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, t[5] = s, t[6] = o, t[7] = a) : a = t[7], WN(a);
}
var yVo = W({
  "use-create-automation-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), Ost(), CB();
  }
});
import { c as Cvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cxp(e, t) {
  e.setQueriesData({
    queryKey: tu.lists()
  }, n => n?.filter(i => i.workflow?.automationId !== t));
}
function SVo(e) {
  const t = Cvb(11),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async l => {
    await (await n()).deleteAutomation(new ser({
      automationId: l
    }));
  }, t[0] = n, t[1] = r) : r = t[1];
  let s, o, a;
  t[2] !== i ? (s = async l => {
    await i.cancelQueries({
      queryKey: tu.lists()
    });
    const u = i.getQueriesData({
      queryKey: tu.lists()
    });
    return cxp(i, l), {
      previousWorkflowEntries: u
    };
  }, o = (l, u, h) => {
    if (h?.previousWorkflowEntries !== void 0) for (const [p, g] of h.previousWorkflowEntries) i.setQueryData(p, g);
  }, a = (l, u) => {
    cxp(i, u), i.invalidateQueries({
      queryKey: tu.lists()
    }), i.invalidateQueries({
      queryKey: tu.detail(u)
    });
  }, t[2] = i, t[3] = s, t[4] = o, t[5] = a) : (s = t[3], o = t[4], a = t[5]);
  let c;
  return t[6] !== r || t[7] !== s || t[8] !== o || t[9] !== a ? (c = {
    mutationFn: r,
    onMutate: s,
    onError: o,
    onSuccess: a
  }, t[6] = r, t[7] = s, t[8] = o, t[9] = a, t[10] = c) : c = t[10], WN(c);
}
var kVo = W({
  "use-delete-automation-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), CB();
  }
});
import { c as Tvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Evb(e) {
  const t = Tvb(7),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => {
    const l = await (await n()).updateAutomationAuthoringMode(new Q1o({
      automationId: a.automationId,
      managedBy: a.managedBy,
      ...(a.deployKey !== void 0 ? {
        deployKey: a.deployKey
      } : {})
    }));
    if (l.workflow === void 0) throw new Error("Failed to update automation managed-by");
    return l.workflow;
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = Lmr(i), t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    ...s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var Ivb = W({
  "use-update-automation-managed-by-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), Nmr(), CB();
  }
});
import { c as xvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Avb(e) {
  const t = xvb(7),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => {
    const l = await (await n()).updateAutomation(new qqt({
      automationId: a.automationId,
      name: a.name,
      description: a.description,
      scope: a.scope
    }));
    if (l.workflow === void 0) throw new Error("Failed to update automation metadata");
    return l.workflow;
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = Lmr(i), t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    ...s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var Rvb = W({
  "use-update-automation-metadata-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), Nmr(), CB();
  }
});
import { c as Mvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lxp(e) {
  const t = Mvb(12),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== i ? (r = Lmr(i), t[0] = i, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] !== n ? (o = async l => {
    const h = await (await n()).updateAutomation(new qqt({
      automationId: l.automationId,
      name: l.name,
      description: l.description,
      workflow: l.workflow,
      enabled: l.enabled,
      scope: l.scope,
      managedType: l.managedType
    }));
    if (h.workflow === void 0) throw new Error("Failed to update automation");
    return h.workflow;
  }, t[2] = n, t[3] = o) : o = t[3];
  let a;
  t[4] !== s || t[5] !== i ? (a = async l => {
    const u = await s.onMutate(l);
    if (l.enabled !== void 0) {
      i.setQueriesData({
        queryKey: tu.lists()
      }, p => p?.map(g => g.workflow?.automationId === l.automationId ? new QTe({
        ...g,
        workflow: {
          ...g.workflow,
          enabled: l.enabled
        }
      }) : g));
      const h = u.previousDetail;
      h !== void 0 && (h.kind === "full" ? i.setQueryData(tu.detail(l.automationId), {
        kind: "full",
        workflow: new QTe({
          ...h.workflow,
          workflow: {
            ...h.workflow.workflow,
            enabled: l.enabled
          }
        })
      }) : i.setQueryData(tu.detail(l.automationId), {
        kind: "restricted",
        summary: {
          ...h.summary,
          enabled: l.enabled
        }
      }));
    }
    return u;
  }, t[4] = s, t[5] = i, t[6] = a) : a = t[6];
  let c;
  return t[7] !== s.onError || t[8] !== s.onSuccess || t[9] !== o || t[10] !== a ? (c = {
    mutationFn: o,
    onMutate: a,
    onError: s.onError,
    onSuccess: s.onSuccess
  }, t[7] = s.onError, t[8] = s.onSuccess, t[9] = o, t[10] = a, t[11] = c) : c = t[11], WN(c);
}
var uxp = W({
  "use-update-automation-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), Nmr(), CB();
  }
});
import { c as Dvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { AgentSettingsForm as dxp } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsRuntime as Pvb } from "./workbench.anysphere-ui-automations.js";
import { jsx as hxp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pxp(e) {
  const t = Dvb(44);
  let n, i, r;
  t[0] !== e ? ({
    workspace: r,
    navigate: i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const {
      toast: s
    } = Pvb(),
    o = qi(Xs);
  let a;
  t[4] !== o ? (a = o.getTeamId(), t[4] = o, t[5] = a) : a = t[5];
  const c = a,
    l = Svb(r, i),
    u = bVo(r),
    h = lxp(r),
    p = SVo(r),
    g = Avb(r),
    f = Evb(r);
  let v;
  t[6] !== u || t[7] !== c || t[8] !== s ? (v = (z, Y) => UTp({
    workflowDraft: z,
    options: Y,
    teamId: c,
    createMutation: u,
    toast: s
  }), t[6] = u, t[7] = c, t[8] = s, t[9] = v) : v = t[9];
  const b = v;
  let y;
  t[10] !== c || t[11] !== s || t[12] !== h ? (y = (z, Y) => Zub({
    agentId: z,
    workflowDraft: Y,
    teamId: c,
    updateMutation: h,
    toast: s
  }), t[10] = c, t[11] = s, t[12] = h, t[13] = y) : y = t[13];
  const w = y;
  let E;
  t[14] !== p || t[15] !== i || t[16] !== s ? (E = async z => {
    await Qub({
      agentId: z,
      deleteMutation: p,
      toast: s
    }), i("list");
  }, t[14] = p, t[15] = i, t[16] = s, t[17] = E) : E = t[17];
  const x = E;
  let A;
  t[18] !== h ? (A = (z, Y) => Jub({
    agentId: z,
    enabled: Y,
    updateMutation: h
  }), t[18] = h, t[19] = A) : A = t[19];
  const M = A;
  let D;
  t[20] !== s || t[21] !== g ? (D = (z, Y, Z) => edb({
    agentId: z,
    metadata: Y,
    updateMetadataMutation: g,
    toast: s,
    options: Z
  }), t[20] = s, t[21] = g, t[22] = D) : D = t[22];
  const L = D;
  let O;
  t[23] !== s || t[24] !== f ? (O = (z, Y, Z) => tdb({
    agentId: z,
    managedBy: Y,
    deployKey: Z,
    updateManagedByMutation: f,
    toast: s
  }), t[23] = s, t[24] = f, t[25] = O) : O = t[25];
  const F = O;
  if (n.editingAgent === null) {
    let z;
    return t[26] !== l || t[27] !== n || t[28] !== b || t[29] !== x ? (z = hxp(dxp, {
      ...n,
      confirmDialogAppearance: "prominent",
      consumerDeps: l,
      onCreateAgent: b,
      onDeleteAgent: x,
      onUpdateAgent: Lvb
    }), t[26] = l, t[27] = n, t[28] = b, t[29] = x, t[30] = z) : z = t[30], z;
  }
  const H = n.editingAgent.automationId;
  let B;
  t[31] !== H || t[32] !== i ? (B = z => {
    z === "runs" && i({
      kind: "automation-runs",
      automationId: H
    });
  }, t[31] = H, t[32] = i, t[33] = B) : B = t[33];
  const G = B;
  let j;
  t[34] === Symbol.for("react.memo_cache_sentinel") ? (j = [{
    id: "details",
    label: "Settings"
  }, {
    id: "runs",
    label: "Run History"
  }], t[34] = j) : j = t[34];
  let q;
  return t[35] !== l || t[36] !== n || t[37] !== x || t[38] !== G || t[39] !== M || t[40] !== w || t[41] !== L || t[42] !== F ? (q = hxp(dxp, {
    ...n,
    activeTab: "details",
    confirmDialogAppearance: "prominent",
    consumerDeps: l,
    onDeleteAgent: x,
    onTabChange: G,
    onToggleEnabled: M,
    onUpdateAgent: w,
    onUpdateAgentMetadata: L,
    onUpdateManagedBy: F,
    tabs: j
  }), t[35] = l, t[36] = n, t[37] = x, t[38] = G, t[39] = M, t[40] = w, t[41] = L, t[42] = F, t[43] = q) : q = t[43], q;
}
async function Lvb() {}
var Nvb = W({
  "glass-agent-settings-form.react.js"() {
    "use strict";

    I(), wo(), Ec(), $Tp(), kvb(), yVo(), kVo(), Ivb(), Rvb(), uxp();
  }
});
import { c as Ovb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Fvb({
  legacyAutomationsEnabled: e,
  rolloutEnabled: t
}) {
  return {
    available: arr({
      legacyAutomationsEnabled: e,
      rolloutEnabled: t
    }),
    enabled: t
  };
}
function qmr() {
  const e = Ovb(3),
    t = ST(bKt),
    n = ST(yKt);
  let i;
  return e[0] !== t || e[1] !== n ? (i = Fvb({
    legacyAutomationsEnabled: t,
    rolloutEnabled: n
  }), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
var zmr = W({
  "use-glass-custom-agents-rollout.react.js"() {
    "use strict";

    I(), m9(), uP();
  }
});
import { c as mxp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Kmr, jsxs as Bvb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gxp(e) {
  const t = mxp(6),
    {
      trailing: n
    } = e,
    i = qmr();
  let r;
  t[0] !== i.enabled ? (r = Ovp({
    legacyNewAgentLabel: "New Agent",
    rolloutEnabled: i.enabled
  }), t[0] = i.enabled, t[1] = r) : r = t[1];
  const {
      pageTitle: s
    } = r,
    o = i.enabled ? wVo : vxp;
  let a;
  return t[2] !== s || t[3] !== o || t[4] !== n ? (a = Kmr(z7s, {
    description: o,
    title: s,
    trailing: n
  }), t[2] = s, t[3] = o, t[4] = n, t[5] = a) : a = t[5], a;
}
function fxp(e) {
  const t = mxp(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Kmr(gxp, {}), t[0] = i) : i = t[0];
  let r;
  return t[1] !== n ? (r = Kmr("div", {
    className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-f6mfmo glass-1g325gp glass-1q8uoa4 glass-1hr4iz1",
    children: Kmr("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
      children: Bvb("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
        children: [i, n]
      })
    })
  }), t[1] = n, t[2] = r) : r = t[2], r;
}
var vxp,
  wVo,
  CVo = W({
    "glass-automations-gate-shell.react.js"() {
      "use strict";

      I(), mi(), $$o(), zmr(), vxp = "Automate repetitive tasks with always-on cloud agents that respond to environment triggers.", wVo = "Automate repetitive tasks with always-on agents and configure Cursor's built-in agents for your team.";
    }
  });
import { c as Uvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as _xp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $vb() {
  const e = Uvb(4),
    t = qi(zs);
  let n;
  e[0] !== t ? (n = () => {
    t.open(Ae.parse(bxp), {
      openExternal: !0
    });
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== i ? (r = _xp(fxp, {
    children: _xp(t4, {
      body: yxp,
      cta: {
        label: "Upgrade",
        onClick: i
      }
    })
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
var bxp,
  yxp,
  Hvb = W({
    "glass-automations-free-tier-gate.react.js"() {
      "use strict";

      I(), mi(), Qt(), Ec(), CVo(), lo(), bxp = "https://cursor.com/pricing", yxp = "Upgrade for Automations, unlimited completions, MAX Mode, and more";
    }
  });
import { c as Wvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as j$n, jsxs as Sxp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Gvb(e) {
  return e?.role === cL.OWNER || e?.role === cL.FREE_OWNER;
}
function TVo() {
  const e = Wvb(20),
    {
      teamId: t,
      team: n
    } = F_p(),
    {
      openPrivacyModeSettings: i
    } = W2e(),
    r = qi(zs);
  let s;
  e[0] !== n || e[1] !== t ? (s = t !== void 0 && !Gvb(n), e[0] = n, e[1] = t, e[2] = s) : s = e[2];
  const o = s,
    a = o ? `${EVo}${wxp}` : EVo;
  let c;
  e[3] !== i ? (c = () => {
    i();
  }, e[3] = i, e[4] = c) : c = e[4];
  const l = c;
  let u;
  e[5] !== r ? (u = () => {
    r.open(Ae.parse(kxp), {
      openExternal: !0
    });
  }, e[5] = r, e[6] = u) : u = e[6];
  const h = u;
  let p;
  e[7] !== a ? (p = j$n(t4.Header, {
    children: j$n(t4.Description, {
      children: a
    })
  }), e[7] = a, e[8] = p) : p = e[8];
  let g;
  e[9] !== l || e[10] !== o ? (g = o ? null : j$n(Sr, {
    onClick: l,
    size: "sm",
    variant: "secondary",
    children: "Edit Privacy Settings"
  }), e[9] = l, e[10] = o, e[11] = g) : g = e[11];
  let f;
  e[12] !== h ? (f = j$n(Sr, {
    onClick: h,
    size: "sm",
    variant: "secondary",
    children: "Learn More"
  }), e[12] = h, e[13] = f) : f = e[13];
  let v;
  e[14] !== g || e[15] !== f ? (v = Sxp(t4.Content, {
    children: [g, f]
  }), e[14] = g, e[15] = f, e[16] = v) : v = e[16];
  let b;
  return e[17] !== p || e[18] !== v ? (b = j$n(fxp, {
    children: Sxp(t4.Root, {
      children: [p, v]
    })
  }), e[17] = p, e[18] = v, e[19] = b) : b = e[19], b;
}
var kxp,
  EVo,
  wxp,
  Cxp = W({
    "glass-automations-legacy-privacy-gate.react.js"() {
      "use strict";

      I(), mi(), $u(), Qt(), Ec(), lHo(), CVo(), lo(), Ost(), kxp = "https://cursor.com/docs/cloud-agent/automations", EVo = "Automations use Cloud Agents, which require us to give agents access to your codebase. This is not compatible with Legacy Privacy Mode.", wxp = " Ask a team admin to update your team's privacy setting to use automations.";
    }
  }),
  IVo,
  jvb = W({
    "glassUiThemeTypeMapping.js"() {
      "use strict";

      I(), yC(), IVo = {
        dataThemes: {
          light: ["cursor-light", "light"],
          dark: ["cursor-dark", "dark"]
        },
        classNames: {
          light: ["vscode-light", "light", lN.VS, lN.HC_LIGHT],
          dark: ["vscode-dark", "dark", lN.VS_DARK, lN.HC_BLACK]
        },
        fallback: "dark"
      };
    }
  });
import { CUSTOMER_EVAL_STATIC_METRIC_TOOL_CALL_COUNT as Txp } from "./workbench.anysphere-ui-automations.js";
function Vvb(e) {
  switch (e) {
    case Txp:
      return i7n.TOOL_CALL_COUNT;
  }
  return e;
}
function qvb(e) {
  switch (e) {
    case i7n.TOOL_CALL_COUNT:
      return Txp;
    case i7n.UNSPECIFIED:
      return;
    default:
      throw new Error(`Unsupported customer eval static metric key: ${e}`);
  }
}
var Exp = W({
  "customer-evals-static-metrics.js"() {
    "use strict";

    I(), kUo();
  }
});
function Ymr(e) {
  return e instanceof Error ? e.message : void 0;
}
function Ixp(e) {
  const t = e.trim();
  if (t === "") return;
  const n = Number(t);
  return Number.isFinite(n) ? n : void 0;
}
function xxp(e) {
  const t = e.targetSpec,
    n = t?.source.case === "automation" ? t.source.value?.automationId ?? "" : "",
    i = t?.source.case === "createdByUsers" ? t.source.value?.userIds.map(o => String(o)) ?? [] : [],
    r = e.metrics.flatMap((o, a) => {
      if (o.metric.case !== "judged") return [];
      const c = o.metric.value;
      return c === void 0 ? [] : [{
        clientKey: `${e.customerEvalDefinitionId}-${c.name}-${a}`,
        name: c.name,
        min: String(c.min),
        max: String(c.max),
        prompt: c.prompt
      }];
    }),
    s = e.metrics.flatMap(o => {
      if (o.metric.case !== "static") return [];
      if (o.metric.value === void 0) return [];
      const a = qvb(o.metric.value.key);
      return a === void 0 ? [] : [{
        key: a
      }];
    });
  return {
    name: e.name,
    description: e.description ?? "",
    targetKind: t?.source.case === "createdByUsers" ? "created_by_users" : "automation",
    automationId: n,
    createdByUserIds: i,
    environmentPublicIds: [...e.environmentPublicIds],
    schedule: e.schedule === void 0 ? {
      enabled: !1,
      cron: "0 9 * * *"
    } : {
      enabled: !0,
      cron: e.schedule.cron
    },
    judgedMetrics: r,
    staticMetrics: s
  };
}
function zvb(e, t) {
  const {
      automationLabelById: n,
      userLabelById: i
    } = t,
    r = e.targetSpec?.source.case === "automation" ? e.targetSpec.source.value?.automationId ?? "" : "",
    s = e.targetSpec?.source.case === "createdByUsers" ? e.targetSpec.source.value?.userIds.map(a => {
      const c = String(a);
      return i.get(c) ?? `User ${c}`;
    }) ?? [] : [],
    o = n.get(r);
  return {
    id: e.customerEvalDefinitionId,
    name: e.name,
    description: e.description,
    automationId: r,
    automationLabel: o,
    targetLabel: s.length > 0 ? s.join(", ") : o,
    schedule: e.schedule === void 0 ? {
      enabled: !1,
      cron: "0 9 * * *"
    } : {
      enabled: !0,
      cron: e.schedule.cron
    }
  };
}
function xVo(e) {
  return e.flatMap(t => {
    const n = t.workflow;
    return n === void 0 || n.hidden === !0 ? [] : [{
      id: n.automationId,
      label: n.name || n.automationId,
      description: n.description !== void 0 && n.description.trim() !== "" ? n.description : void 0,
      enabled: n.enabled
    }];
  }).sort((t, n) => t.label.localeCompare(n.label));
}
function Axp(e) {
  return e.filter(t => t.publicId.trim() !== "").map(t => ({
    id: t.publicId,
    label: t.name || t.publicId,
    enabled: !0
  })).sort((t, n) => t.label.localeCompare(n.label));
}
function Kvb(e) {
  const t = e.name.trim(),
    n = e.email.trim();
  return t !== "" && n !== "" ? `${t} (${n})` : t !== "" ? t : n !== "" ? n : `User ${e.id}`;
}
function AVo(e) {
  return e.filter(t => t.isRemoved !== !0 && t.id > 0).map(t => {
    const n = t.email.trim();
    return {
      id: String(t.id),
      label: Kvb(t),
      description: n === "" ? void 0 : n,
      enabled: !0
    };
  }).sort((t, n) => t.label.localeCompare(n.label));
}
var V$n,
  Xmr = W({
    "customer-evals-host-shared.js"() {
      "use strict";

      I(), Exp(), V$n = "customer_evals_ui";
    }
  });
import { c as Yvb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cQt(e) {
  const t = Yvb(2),
    n = qi(ju);
  let i;
  return t[0] !== n ? (i = () => n.customerEvalsClient(), t[0] = n, t[1] = i) : i = t[1], i;
}
var Xvb = W({
  "use-customer-evals-ai-client.react.js"() {
    "use strict";

    I(), eh(), Ec();
  }
});
import { c as lQt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Sne(e) {
  const t = e?.trim();
  return t === "" ? void 0 : t;
}
function Zvb(e) {
  const t = Sne(e.runId),
    n = Sne(e.latestForDefinitionId),
    i = t !== void 0 ? {
      case: "runId",
      value: t
    } : n !== void 0 ? {
      case: "latestForDefinitionId",
      value: n
    } : void 0;
  if (i === void 0) throw new Error("Customer eval run ID or definition ID is required");
  return i;
}
function Qvb(e, t) {
  const n = lQt(10),
    i = cQt(e),
    {
      teamId: r,
      enabled: s
    } = t,
    o = s === void 0 ? !0 : s;
  let a;
  n[0] !== r ? (a = Z8.definitions(r), n[0] = r, n[1] = a) : a = n[1];
  let c;
  n[2] !== i || n[3] !== r ? (c = async h => {
    const {
      signal: p
    } = h;
    return (await i()).listCustomerEvalDefinitions(new yUo({
      ...(r !== void 0 ? {
        teamId: r
      } : {})
    }), {
      signal: p
    });
  }, n[2] = i, n[3] = r, n[4] = c) : c = n[4];
  let l;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (l = XE(2), n[5] = l) : l = n[5];
  let u;
  return n[6] !== o || n[7] !== a || n[8] !== c ? (u = {
    queryKey: a,
    queryFn: c,
    enabled: o,
    staleTime: 3e4,
    refetchOnWindowFocus: !1,
    retry: l
  }, n[6] = o, n[7] = a, n[8] = c, n[9] = u) : u = n[9], yb(u);
}
function Rxp(e, t) {
  const n = lQt(15),
    i = cQt(e),
    {
      definitionId: r,
      teamId: s,
      enabled: o
    } = t,
    a = o === void 0 ? !0 : o;
  let c;
  n[0] !== r || n[1] !== s ? (c = Z8.definition(r, s), n[0] = r, n[1] = s, n[2] = c) : c = n[2];
  let l;
  n[3] !== r || n[4] !== i || n[5] !== s ? (l = async g => {
    const {
      signal: f
    } = g;
    return (await i()).getCustomerEvalDefinition(new _Uo({
      definitionId: r,
      ...(s !== void 0 ? {
        teamId: s
      } : {})
    }), {
      signal: f
    });
  }, n[3] = r, n[4] = i, n[5] = s, n[6] = l) : l = n[6];
  let u;
  n[7] !== r || n[8] !== a ? (u = a && r.trim() !== "", n[7] = r, n[8] = a, n[9] = u) : u = n[9];
  let h;
  n[10] === Symbol.for("react.memo_cache_sentinel") ? (h = XE(2), n[10] = h) : h = n[10];
  let p;
  return n[11] !== c || n[12] !== l || n[13] !== u ? (p = {
    queryKey: c,
    queryFn: l,
    enabled: u,
    staleTime: 3e4,
    refetchOnWindowFocus: !1,
    retry: h
  }, n[11] = c, n[12] = l, n[13] = u, n[14] = p) : p = n[14], yb(p);
}
function Jvb(e, t) {
  const n = lQt(21),
    i = cQt(e),
    {
      definitionId: r,
      teamId: s,
      enabled: o,
      limit: a
    } = t,
    c = o === void 0 ? !0 : o;
  let l, u, h, p;
  n[0] !== r || n[1] !== a || n[2] !== s ? (u = Sne(r), l = u !== void 0, p = F$o, h = l ? Z8.runList(u, s, a) : Z8.runListDisabled(s), n[0] = r, n[1] = a, n[2] = s, n[3] = l, n[4] = u, n[5] = h, n[6] = p) : (l = n[3], u = n[4], h = n[5], p = n[6]);
  let g;
  n[7] !== i || n[8] !== a || n[9] !== u || n[10] !== s ? (g = async w => {
    const {
      pageParam: E,
      signal: x
    } = w;
    if (u === void 0) throw new Error("Customer eval definition ID is required");
    return (await i()).listCustomerEvalRuns(new SUo({
      definitionId: u,
      ...(s !== void 0 ? {
        teamId: s
      } : {}),
      ...(a !== void 0 ? {
        limit: a
      } : {}),
      cursor: typeof E == "string" ? E : void 0
    }), {
      signal: x
    });
  }, n[7] = i, n[8] = a, n[9] = u, n[10] = s, n[11] = g) : g = n[11];
  const f = c && l;
  let v;
  n[12] !== t.refetchInterval || n[13] !== t.refetchUntilRunId ? (v = w => {
    const E = Sne(t.refetchUntilRunId);
    return E === void 0 ? t.refetchInterval ?? !1 : w.state.data?.pages.some(x => x.runs.some(A => A.runId === E)) ? !1 : 1e3;
  }, n[12] = t.refetchInterval, n[13] = t.refetchUntilRunId, n[14] = v) : v = n[14];
  let b;
  n[15] === Symbol.for("react.memo_cache_sentinel") ? (b = XE(2), n[15] = b) : b = n[15];
  let y;
  return n[16] !== h || n[17] !== g || n[18] !== f || n[19] !== v ? (y = {
    queryKey: h,
    queryFn: g,
    enabled: f,
    initialPageParam: void 0,
    getNextPageParam: e_b,
    staleTime: 3e4,
    refetchOnWindowFocus: !1,
    refetchInterval: v,
    retry: b
  }, n[16] = h, n[17] = g, n[18] = f, n[19] = v, n[20] = y) : y = n[20], p(y);
}
function e_b(e) {
  return Sne(e.nextCursor);
}
function t_b(e, t) {
  const n = lQt(9),
    i = cQt(e),
    r = dE();
  let s;
  n[0] !== i || n[1] !== t ? (s = async c => {
    const l = Sne(c.name);
    if (l === void 0) throw new Error("Name is required");
    const u = c.target.kind === "automation" ? Sne(c.target.automationId) : void 0;
    if (c.target.kind === "automation" && u === void 0) throw new Error("Automation is required");
    if (c.target.kind === "created_by_users") {
      const f = c.target.userIds.length > 0,
        v = c.target.userIds.every(r_b);
      if (!f || !v) throw new Error("Select at least one creator");
    }
    if (c.environmentPublicIds.length < 1) throw new Error("At least one environment is required");
    if (c.judgedMetrics.length + (c.staticMetrics?.length ?? 0) < 1) throw new Error("At least one metric is required");
    const h = Sne(c.scheduleCron),
      p = c.target.kind === "automation" ? new r7n({
        source: {
          case: "automation",
          value: new uUo({
            automationId: u ?? ""
          })
        },
        environmentPublicIds: c.environmentPublicIds
      }) : new r7n({
        source: {
          case: "createdByUsers",
          value: new dUo({
            userIds: [...c.target.userIds]
          })
        },
        environmentPublicIds: c.environmentPublicIds
      });
    return (await i()).createCustomerEvalDefinition(new mUo({
      name: l,
      description: Sne(c.description),
      automationId: u,
      environmentPublicIds: c.environmentPublicIds,
      targetSpec: p,
      metrics: [...c.judgedMetrics.map(i_b), ...(c.staticMetrics ?? []).map(n_b)],
      schedule: h === void 0 ? void 0 : new sZt({
        cron: h
      }),
      ...(t !== void 0 ? {
        teamId: t
      } : {})
    }));
  }, n[0] = i, n[1] = t, n[2] = s) : s = n[2];
  let o;
  n[3] !== r || n[4] !== t ? (o = async c => {
    const l = c.definition;
    l !== void 0 && r.setQueryData(Z8.definition(l.customerEvalDefinitionId, t), new bUo({
      definition: l,
      viewerCanEdit: !0
    })), await r.invalidateQueries({
      queryKey: Z8.definitions(t)
    });
  }, n[3] = r, n[4] = t, n[5] = o) : o = n[5];
  let a;
  return n[6] !== s || n[7] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, n[6] = s, n[7] = o, n[8] = a) : a = n[8], WN(a);
}
function n_b(e) {
  return new s7n({
    metric: {
      case: "static",
      value: new pUo({
        key: Vvb(e.key)
      })
    }
  });
}
function i_b(e) {
  return new s7n({
    metric: {
      case: "judged",
      value: new hUo({
        name: e.name,
        min: e.min,
        max: e.max,
        prompt: e.prompt
      })
    }
  });
}
function r_b(e) {
  return Number.isSafeInteger(e) && e > 0;
}
function s_b(e, t) {
  const n = lQt(8),
    i = cQt(e),
    r = dE();
  let s;
  n[0] !== i || n[1] !== t ? (s = async c => {
    const l = Sne(c.definitionId);
    if (l === void 0) throw new Error("Customer eval definition ID is required");
    return (await i()).triggerCustomerEvalRun(new fUo({
      definitionId: l,
      runId: Sne(c.runId),
      ...(t !== void 0 ? {
        teamId: t
      } : {})
    }));
  }, n[0] = i, n[1] = t, n[2] = s) : s = n[2];
  let o;
  n[3] !== r ? (o = c => {
    r.invalidateQueries({
      queryKey: Z8.runListRoot()
    }), Sne(c.runId) === void 0 && r.invalidateQueries({
      queryKey: Z8.runAggregatesRoot()
    });
  }, n[3] = r, n[4] = o) : o = n[4];
  let a;
  return n[5] !== s || n[6] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, n[5] = s, n[6] = o, n[7] = a) : a = n[7], WN(a);
}
function o_b(e, t) {
  const n = lQt(9),
    i = cQt(e),
    r = dE();
  let s;
  n[0] !== i || n[1] !== t ? (s = async c => {
    const l = Sne(c.definitionId);
    if (l === void 0) throw new Error("Customer eval definition ID is required");
    const u = Sne(c.scheduleCron);
    return (await i()).updateCustomerEvalDefinitionSchedule(new gUo({
      definitionId: l,
      schedule: u === void 0 ? void 0 : new sZt({
        cron: u
      }),
      ...(t !== void 0 ? {
        teamId: t
      } : {})
    }));
  }, n[0] = i, n[1] = t, n[2] = s) : s = n[2];
  let o;
  n[3] !== r || n[4] !== t ? (o = (c, l) => {
    r.invalidateQueries({
      queryKey: Z8.definitions(t)
    }), r.invalidateQueries({
      queryKey: Z8.definition(l.definitionId, t)
    });
  }, n[3] = r, n[4] = t, n[5] = o) : o = n[5];
  let a;
  return n[6] !== s || n[7] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, n[6] = s, n[7] = o, n[8] = a) : a = n[8], WN(a);
}
var Z8,
  Zmr = W({
    "use-customer-evals-queries.react.js"() {
      "use strict";

      I(), mg(), kUo(), Bv(), Exp(), Xvb(), Z8 = {
        all: ["customer-evals"],
        definitions: e => [...Z8.all, "definitions", e ?? "personal"],
        definition: (e, t) => [...Z8.all, "definition", e ?? "missing", t ?? "personal"],
        runAggregatesRoot: () => [...Z8.all, "run-aggregates"],
        runAggregates: (e, t) => {
          const n = Zvb(e);
          return [...Z8.runAggregatesRoot(), t ?? "personal", n.case, n.value];
        },
        runAggregatesDisabled: e => [...Z8.runAggregatesRoot(), e ?? "personal", "disabled"],
        runListRoot: () => [...Z8.all, "run-list"],
        runList: (e, t, n) => {
          const i = Sne(e);
          return [...Z8.runListRoot(), t ?? "personal", i ?? "missing", n ?? "default"];
        },
        runListDisabled: e => [...Z8.runListRoot(), e ?? "personal", "disabled"]
      };
    }
  });
import { c as a_b } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Qmr() {
  const e = a_b(2),
    t = ST("new_automation_templates_slack_github_triggers");
  let n;
  if (e[0] !== t) {
    if (n = new Set(), !t) for (const i of Mxp) n.add(i);
    e[0] = t, e[1] = n;
  } else n = e[1];
  return n;
}