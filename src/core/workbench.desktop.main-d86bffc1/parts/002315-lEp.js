function lEp(e) {
  const {
      navigate: t,
      onAutomationRunOpened: n,
      source: i,
      visibleWorkflowUuids: r,
      resolveWorkflowName: s,
      buildReturnView: o,
      extraPageResetDeps: a,
      slackChannelNames: c,
      showTriggerColumn: l,
      modalWorkflowName: u
    } = e,
    h = Bdb(),
    p = h.useCancelAutomationRun(),
    g = h.useRetryAutomationRun(),
    f = Fdb("automations_retry_button"),
    [v, b] = Ust(""),
    [y, w] = Ust(""),
    E = Udb(""),
    [x, A] = Ust([]),
    [M, D] = Ust([]),
    [L, O] = Ust([]),
    [F, H] = Ust(1),
    [B, G] = Ust(null),
    j = R_p(uEp),
    q = Fst(lt => {
      if (b(lt), E.current === lt) {
        j.cancel();
        return;
      }
      j.trigger(() => {
        E.current = lt, w(lt);
      }).catch(Vr);
    }, [j]),
    z = Bst(() => {
      const lt = [...i.rawRunsWithWorkflow],
        xe = r === void 0 ? lt : Pdb(lt, r);
      return s === void 0 ? xe : xe.map(rt => ({
        ...rt,
        workflowName: s(rt)
      }));
    }, [s, i.rawRunsWithWorkflow, r]),
    Y = Bst(() => ({
      triggerTypes: x,
      actionFilters: M,
      runStatuses: L,
      searchQuery: y
    }), [M, y, L, x]),
    Z = Bst(() => z.map(lt => lt.runVm), [z]),
    X = Bst(() => {
      const lt = new Map();
      for (const xe of z) lt.set(xe.runVm.uuid, xe.workflowName);
      return lt;
    }, [z]),
    K = Bst(() => {
      const lt = Odb(Z, Y, X),
        xe = new Set();
      for (const rt of lt) xe.add(rt.uuid);
      return z.filter(rt => xe.has(rt.runVm.uuid));
    }, [Z, z, Y, X]),
    Q = x.length > 0 || M.length > 0 || L.length > 0 || y !== "",
    te = Ndb({
      filteredRuns: K,
      isFullyLoaded: i.isFullyLoaded
    }),
    ee = i.serverSummary.windows,
    ne = te.windows,
    oe = Bst(() => Q ? ne.map(lt => ({
      key: lt.key,
      succeeded: lt.succeeded ?? 0,
      failed: lt.failed ?? 0
    })) : ee, [ne, Q, ee]),
    ce = Q ? !i.isFullyLoaded : i.serverSummary.isLoading,
    le = oe.find(lt => lt.key === "24h"),
    ue = oe.find(lt => lt.key === "7d"),
    de = JSON.stringify(a ?? []),
    [pe, fe] = Ust({
      debouncedSearchQuery: y,
      triggerTypes: x,
      actionFilters: M,
      runStatuses: L,
      resetDepsKey: de
    }),
    me = pe.debouncedSearchQuery !== y || pe.triggerTypes !== x || pe.actionFilters !== M || pe.runStatuses !== L || pe.resetDepsKey !== de;
  me && fe({
    debouncedSearchQuery: y,
    triggerTypes: x,
    actionFilters: M,
    runStatuses: L,
    resetDepsKey: de
  });
  const Ce = Math.max(1, Math.ceil(K.length / O$n)),
    ye = me ? 1 : Math.min(F, Ce);
  ye !== F && H(ye);
  const ke = Bst(() => {
      const lt = (ye - 1) * O$n;
      return K.slice(lt, lt + O$n).map(xe => ({
        id: xe.runVm.uuid,
        runVm: xe.runVm,
        workflowName: xe.workflowName,
        workflowUuid: xe.workflowUuid
      }));
    }, [ye, K]),
    Re = Mdb({
      onFailedRun: G,
      onOpenedRun: n
    }),
    Ne = Rdb({
      onOpenedRun: n
    }),
    Ke = Fst(lt => {
      Re(lt.runVm, {
        returnView: o(),
        workflowName: lt.workflowName,
        workflowUuid: lt.workflowUuid,
        runLabel: lt.workflowName || "Run"
      });
    }, [o, Re]),
    qe = Fst(lt => {
      lt.workflowUuid !== "" && t({
        kind: "edit",
        automationId: lt.workflowUuid
      });
    }, [t]),
    je = Fst(lt => {
      p.mutate(lt.runVm.backgroundComposerId);
    }, [p]),
    it = h.toast,
    Ge = Fst(async lt => {
      if (g.isPending) return !1;
      let xe;
      try {
        xe = (await g.mutateAsync(lt.runVm.uuid)).backgroundComposerId;
      } catch (Ue) {
        const mt = Ue instanceof Error ? Ue.message : "Failed to retry automation run";
        return it.error(mt), !1;
      }
      return (await Ne(xe, {
        returnView: o(),
        workflowName: lt.workflowName,
        workflowUuid: lt.workflowUuid,
        runLabel: lt.workflowName || "Run"
      })) || it.success("Retry started. Check the run history for the new run."), !0;
    }, [g, Ne, o, it]),
    Xe = Fst(lt => {
      Ge(lt);
    }, [Ge]),
    Be = Ldb({
      onSelectRun: Ke,
      onEditAutomation: qe,
      onCancel: je,
      onRetry: f ? Xe : void 0,
      slackChannelNames: c,
      showTriggerColumn: l
    }),
    dt = Fst(() => {
      A([]), D([]), O([]);
    }, []),
    et = Fst(() => G(null), []),
    Qe = Bst(() => {
      if (!f || B === null) return null;
      const lt = B;
      return {
        onClick: async () => {
          (await Ge({
            id: lt.uuid,
            runVm: lt,
            workflowName: u(lt),
            workflowUuid: lt.automationId
          })) && G(null);
        },
        isPending: g.isPending
      };
    }, [B, Ge, u, f, g.isPending]);
  return {
    columns: Be,
    tableData: ke,
    pagination: {
      currentPage: ye,
      totalPages: Ce,
      pageSize: O$n,
      totalItems: K.length,
      onPageChange: H
    },
    filters: {
      localSearchQuery: v,
      setLocalSearchQuery: q,
      triggerTypes: x,
      setTriggerTypes: A,
      actionFilters: M,
      setActionFilters: D,
      runStatuses: L,
      setRunStatuses: O,
      clearAll: dt
    },
    summary: {
      last24h: le,
      last7d: ue,
      isLoading: ce
    },
    isRunsLoading: i.isRunsLoading,
    allRunsFlatCount: Z.length,
    handleSelectRun: Ke,
    retryButtonEnabled: f,
    retryRunIsPending: g.isPending,
    failedRun: B,
    clearFailedRun: et,
    modalRetryProps: Qe
  };
}
var uEp,
  O$n,
  dEp = W({
    "use-run-history-surface.react.js"() {
      "use strict";

      I(), ii(), M_p(), Ddb(), uEp = 300, O$n = 25;
    }
  });
import { AutomationsCompactSearchInput as $db, StatCard as Amr, StickyToolbar as Hdb } from "./workbench.anysphere-ui-automations.js";
import { RunHistoryTable as Wdb, RunsFilterDropdown as Gdb } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsRuntime as jdb } from "./workbench.anysphere-ui-automations.js";
import { useCallback as nQt, useMemo as iQt, useState as hEp } from "./react-runtime/react/esm-index-production.js";
import { jsx as M4, Fragment as pEp, jsxs as $st } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Vdb({
  workspace: e,
  navigate: t,
  initialRunFilter: n = "all",
  automationId: i,
  onAutomationRunOpened: r
}) {
  const s = jdb(),
    o = qi(Xs),
    a = Ou(e, zs),
    c = Ou(e, Yo),
    l = qi(m0),
    u = o.getTeamId();
  fjo(() => c.trackEvent("glass.automations.run_history.page_viewed", {
    page_context: "all_runs",
    ...(i !== void 0 ? {
      automation_id: i
    } : {})
  }));
  const h = tEp(e),
    p = nQt(me => {
      a.open(Ae.parse(me), {
        openExternal: !0
      });
    }, [a]),
    [g, f] = hEp(n),
    [v, b] = hEp(i ?? null),
    {
      data: y,
      isLoading: w
    } = s.useAutomationViews({
      teamId: u
    }),
    E = iQt(() => (y ?? []).filter(me => !(me.access === "full" && me.hidden === !0)), [y]),
    x = s.useRunViewModels({
      automationId: v ?? void 0,
      teamId: u,
      ownerOnly: g === "mine",
      enabled: !w
    }),
    A = s.useRunSummary({
      automationId: v ?? void 0,
      teamId: u,
      ownerOnly: g === "mine"
    }),
    M = iQt(() => {
      const me = new Map();
      for (const Ce of E) me.set(Ce.automationId, Ce.name);
      return me;
    }, [E]),
    D = iQt(() => {
      const me = new Set();
      for (const Ce of E) me.add(Ce.automationId);
      return me;
    }, [E]),
    L = iQt(() => {
      const me = s.user.numericId;
      if (me === void 0) return new Set();
      const Ce = new Set();
      for (const ye of E) ye.access === "full" && ye.ownerUserId === me && Ce.add(ye.automationId);
      return Ce;
    }, [E, s.user.numericId]),
    O = iQt(() => {
      const me = new Set(),
        Ce = [];
      for (const ye of E) me.has(ye.automationId) || (me.add(ye.automationId), Ce.push({
        id: ye.automationId,
        name: ye.name
      }));
      return Ce.sort((ye, ke) => (ye.name || "").localeCompare(ke.name || ""));
    }, [E]),
    F = iQt(() => g === "mine" ? O.filter(me => L.has(me.id)) : O, [L, g, O]),
    H = nQt(() => ({
      kind: "all-runs",
      automationId: v ?? void 0,
      runFilter: g
    }), [v, g]),
    B = nQt(me => M.get(me.workflowUuid) ?? me.workflowName, [M]),
    G = nQt(me => M.get(me.automationId) ?? "", [M]),
    j = lEp({
      navigate: t,
      onAutomationRunOpened: r,
      source: {
        rawRunsWithWorkflow: x.runsWithWorkflow,
        isFullyLoaded: x.isFullyLoaded,
        isRunsLoading: x.isLoading,
        serverSummary: A
      },
      visibleWorkflowUuids: D,
      resolveWorkflowName: B,
      buildReturnView: H,
      extraPageResetDeps: [v, g],
      slackChannelNames: h,
      showTriggerColumn: !1,
      modalWorkflowName: G
    }),
    {
      localSearchQuery: q,
      setLocalSearchQuery: z,
      actionFilters: Y,
      setActionFilters: Z,
      runStatuses: X,
      setRunStatuses: K,
      triggerTypes: Q,
      setTriggerTypes: te,
      clearAll: ee
    } = j.filters,
    ne = z,
    oe = Z,
    ce = K,
    le = te,
    ue = j.clearFailedRun,
    de = nQt(() => {
      b(null), ee();
    }, [ee]),
    pe = nQt(me => M4(Imr, {
      ...me,
      navigate: t,
      prettyDialogService: l
    }), [t, l]),
    fe = j.allRunsFlatCount === 0 ? M4("span", {
      className: "glass-19aaqeu glass-11wthnw glass-20ajya glass-1ja60sm",
      children: "No Runs Yet"
    }) : $st(pEp, {
      children: [M4("span", {
        className: "glass-19aaqeu glass-11wthnw glass-20ajya glass-1ja60sm",
        children: "No Results"
      }), M4("span", {
        className: "glass-4b2ntj glass-11wthnw glass-1ja60sm",
        children: "Try different filters"
      })]
    });
  return $st(pEp, {
    children: [M4(Hdb, {
      children: M4(nwo, {
        LinkComponent: pe,
        currentLabel: "Runs",
        onRootClick: me => {
          me.preventDefault(), t("list");
        }
      })
    }), M4("div", {
      className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-f6mfmo glass-1g325gp glass-1q8uoa4 glass-1hr4iz1",
      children: M4("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
        children: $st("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
          children: [M4(z7s, {
            title: "Runs"
          }), $st("div", {
            className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
            children: [$st("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1oot3zn glass-yab65l glass-1yxiud8",
              children: [M4("div", {
                className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-5cdhqx",
                children: M4(TJe.Root, {
                  onValueChange: f,
                  size: "lg",
                  value: g,
                  children: $st(TJe.List, {
                    "aria-label": "Run ownership",
                    children: [M4(TJe.Item, {
                      value: "mine",
                      children: "Mine"
                    }), M4(TJe.Item, {
                      value: "all",
                      children: "Team"
                    })]
                  })
                })
              }), $st("div", {
                className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
                children: [M4($db, {
                  onSearchChange: ne,
                  placeholder: "Search runs...",
                  searchQuery: q
                }), M4(Gdb, {
                  actionFilters: Y,
                  agents: F,
                  onActionFiltersChange: oe,
                  onAgentChange: b,
                  onClearAll: de,
                  onRunStatusesChange: ce,
                  onTriggerTypesChange: le,
                  runStatuses: X,
                  selectedAgentId: v,
                  triggerTypes: Q
                })]
              })]
            }), $st("div", {
              className: "glass-rvj5dj glass-11klgcs glass-bgc89n glass-jc20aj glass-1oot3zn",
              children: [M4(Amr, {
                label: "Successful \xB7 24h",
                children: j.summary.isLoading ? "\u2014" : (j.summary.last24h?.succeeded ?? 0).toLocaleString()
              }), M4(Amr, {
                label: "Failed \xB7 24h",
                children: j.summary.isLoading ? "\u2014" : (j.summary.last24h?.failed ?? 0).toLocaleString()
              }), M4(Amr, {
                label: "Successful \xB7 7d",
                children: j.summary.isLoading ? "\u2014" : (j.summary.last7d?.succeeded ?? 0).toLocaleString()
              }), M4(Amr, {
                label: "Failed \xB7 7d",
                children: j.summary.isLoading ? "\u2014" : (j.summary.last7d?.failed ?? 0).toLocaleString()
              })]
            }), M4(Wdb, {
              ariaLabel: "Run history",
              columns: j.columns,
              data: j.tableData,
              emptyState: fe,
              isLoading: j.isRunsLoading,
              onRowClick: j.handleSelectRun,
              pagination: j.pagination
            })]
          })]
        })
      })
    }), j.failedRun !== null && M4(rEp, {
      automationId: j.failedRun.automationId,
      navigate: t,
      onClose: ue,
      openExternalHref: p,
      retry: j.modalRetryProps,
      runVm: j.failedRun,
      slackChannelNames: h
    })]
  });
}
var qdb = W({
  "cursor-automations-all-runs-view.react.js"() {
    "use strict";

    I(), a_(), mi(), Qt(), WR(), ea(), wo(), Ec(), vjo(), xmr(), nEp(), sEp(), dEp(), lo();
  }
});
import { c as zdb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { StickyToolbar as Kdb } from "./workbench.anysphere-ui-automations.js";
import { jsx as Ydb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Rmr(e) {
  const t = zdb(8);
  let n;
  t[0] !== e.contentStyle ? (n = [e.contentStyle, Ijo.content], t[0] = e.contentStyle, t[1] = n) : n = t[1];
  let i;
  t[2] !== e.toolbarStyle ? (i = [e.toolbarStyle, Ijo.toolbar], t[2] = e.toolbarStyle, t[3] = i) : i = t[3];
  let r;
  return t[4] !== e || t[5] !== n || t[6] !== i ? (r = Ydb(Bu_, {
    ...e,
    ToolbarComponent: Kdb,
    contentStyle: n,
    toolbarStyle: i
  }), t[4] = e, t[5] = n, t[6] = i, t[7] = r) : r = t[7], r;
}
var Ijo,
  xjo = W({
    "glass-automations-detail-header.react.js"() {
      "use strict";

      I(), a_(), Ijo = {
        content: {
          kLKAdn: "glass-5qhfrr",
          $$css: !0
        },
        toolbar: {
          kWkggS: "glass-7jvje7",
          kt9PQ7: "glass-so031l",
          kfdmCh: "glass-1q0q8m5",
          kL6WhQ: "glass-17fyfba",
          kGVxlE: "glass-r7dp0k",
          k1ekBW: "glass-fagghw",
          kIyJzY: "glass-1mq3mr6",
          kAMwcw: "glass-wji4o3",
          kIr0Dl: "glass-1ahifba",
          $$css: !0
        }
      };
    }
  }),
  Ajo,
  Xdb = W({
    "automations-api-error.js"() {
      "use strict";

      I(), Ajo = class extends Error {
        constructor(e, t) {
          super(e), this.name = "AutomationApiError", this.status = t;
        }
      };
    }
  });
function Zdb(e) {
  return e === bl.NO_STORAGE;
}
function mEp(e) {
  return Qdb(e).includes(gEp);
}
function Qdb(e) {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (e !== null && typeof e == "object") {
    if ("rawMessage" in e && typeof e.rawMessage == "string") return e.rawMessage;
    if ("message" in e && typeof e.message == "string") return e.message;
  }
  return String(e);
}
var gEp,
  Rjo = W({
    "glass-automations-privacy-gating.utils.js"() {
      "use strict";

      I(), $I(), gEp = "Privacy Mode (Legacy)";
    }
  });
function Mjo(e) {
  for (const t of e.listeners) t();
}
function fEp(e, t) {
  t.fetchGeneration += 1;
  const n = t.fetchGeneration;
  if (!e.isAuthenticated()) {
    t.isLoading && (t.isLoading = !1, Mjo(t));
    return;
  }
  t.isLoading = !0, Mjo(t), e.awaitInitialPrivacyModeFetch().finally(() => {
    n === t.fetchGeneration && (t.isLoading = !1, Mjo(t));
  });
}
function Jdb(e, t) {
  if (t.authListenersInstalled) return;
  t.authListenersInstalled = !0;
  const n = () => {
    fEp(e, t);
  };
  e.addLoginChangedListener(n), t.teamIdsListenerDisposable = e.onDidChangeTeamIds(n);
}
function vEp(e) {
  let t = Djo.get(e);
  return t === void 0 && (t = {
    isLoading: e.isAuthenticated(),
    listeners: new Set(),
    fetchGeneration: 0,
    authListenersInstalled: !1,
    teamIdsListenerDisposable: void 0
  }, Djo.set(e, t), Jdb(e, t), fEp(e, t)), t;
}
function ehb(e, t) {
  const n = vEp(e);
  return n.listeners.add(t), () => {
    n.listeners.delete(t);
  };
}
function thb(e) {
  return vEp(e).isLoading;
}
var Djo,
  nhb = W({
    "glass-automations-privacy-loading.store.js"() {
      "use strict";

      I(), Djo = new WeakMap();
    }
  });
import { c as _Ep } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Pjo } from "./react-runtime/react/esm-index-production.js";
function bEp() {
  const e = _Ep(15),
    t = qi(Xs);
  let n;
  e[0] !== t ? (n = h => ehb(t, h), e[0] = t, e[1] = n) : n = e[1];
  let i;
  e[2] !== t ? (i = () => thb(t), e[2] = t, e[3] = i) : i = e[3];
  const r = Pjo(n, i, rhb);
  let s;
  e[4] !== t ? (s = h => {
    const p = t.onDidPotentiallyChangePrivacyMode(() => h());
    return () => p.dispose();
  }, e[4] = t, e[5] = s) : s = e[5];
  let o;
  e[6] !== t ? (o = () => t.granularPrivacyModeRawEnum(), e[6] = t, e[7] = o) : o = e[7];
  const a = Pjo(s, o, ihb);
  let c;
  e[8] !== r || e[9] !== a ? (c = !r && Zdb(a), e[8] = r, e[9] = a, e[10] = c) : c = e[10];
  const l = c;
  let u;
  return e[11] !== l || e[12] !== r || e[13] !== a ? (u = {
    isPrivacyModeLoading: r,
    isLegacyPrivacyMode: l,
    privacyMode: a
  }, e[11] = l, e[12] = r, e[13] = a, e[14] = u) : u = e[14], u;
}
function ihb() {
  return bl.UNSPECIFIED;
}
function rhb() {
  return !0;
}
function yEp() {
  const e = _Ep(4),
    t = qi(Xs);
  let n;
  e[0] !== t ? (n = o => (t.addSubscriptionChangedListener(o), t.addSubscriptionStatusChangedListener(o), t.addLoginChangedListener(o), () => {
    t.removeSubscriptionChangedListener(o), t.removeSubscriptionStatusChangedListener(o), t.removeLoginChangedListener(o);
  }), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => {
    if (!t.isAuthenticated()) return !1;
    const o = t.membershipType();
    return o === Ji.FREE || o === Ji.FREE_TRIAL;
  }, e[2] = t, e[3] = r) : r = e[3];
  const s = r;
  return Pjo(i, s, s);
}
function F$n() {
  const e = yEp(),
    {
      isPrivacyModeLoading: t,
      isLegacyPrivacyMode: n
    } = bEp();
  return !e && !t && !n;
}
var rQt = W({
  "use-glass-automations-privacy-gating.react.js"() {
    "use strict";

    I(), $I(), qp(), wo(), Ec(), Rjo(), nhb();
  }
});
import { c as shb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function HF(e) {
  const t = shb(2),
    n = Ou(e, ju);
  let i;
  return t[0] !== n ? (i = () => n.automationsClient(), t[0] = n, t[1] = i) : i = t[1], i;
}
var CB = W({
  "use-automations-ai-client.react.js"() {
    "use strict";

    I(), eh(), Ec();
  }
});
import { c as ohb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ljo(e, t, n) {
  const i = ohb(9),
    r = HF(e),
    s = F$n();
  let o;
  i[0] !== t ? (o = tu.detail(t ?? ""), i[0] = t, i[1] = o) : o = i[1];
  let a;
  i[2] !== t || i[3] !== r ? (a = async u => {
    const {
      signal: h
    } = u;
    if (t === void 0 || t === "") throw new Ajo("Automation not found", 404);
    const g = await (await r()).getAutomation(new P5n({
      automationId: t
    }), {
      signal: h
    });
    switch (g.result.case) {
      case "workflow":
        return {
          kind: "full",
          workflow: g.result.value
        };
      case "restrictedSummary":
        return {
          kind: "restricted",
          summary: {
            automationId: g.result.value.automationId,
            name: g.result.value.name,
            enabled: g.result.value.enabled,
            ownerName: g.result.value.ownerName
          }
        };
      default:
        throw new Ajo("Automation not found", 404);
    }
  }, i[2] = t, i[3] = r, i[4] = a) : a = i[4];
  const c = s && (n?.enabled ?? !0) && t !== void 0 && t !== "";
  let l;
  return i[5] !== o || i[6] !== a || i[7] !== c ? (l = {
    queryKey: o,
    queryFn: a,
    enabled: c,
    staleTime: 3e4,
    refetchOnWindowFocus: !1,
    retry: !1
  }, i[5] = o, i[6] = a, i[7] = c, i[8] = l) : l = i[8], yb(l);
}
var Njo = W({
  "use-automation-detail-query.react.js"() {
    "use strict";

    I(), mg(), Fx(), Xdb(), my(), rQt(), CB();
  }
});
import { c as ahb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as chb } from "./workbench.anysphere-ui-automations.js";
function B$n(e) {
  const t = ahb(19),
    n = chb(),
    i = qi(ju),
    r = qi(Xs),
    s = n.user.authId,
    o = e.teamId === null || e.teamId === void 0 ? void 0 : e.teamId;
  let a;
  t[0] !== s || t[1] !== o ? (a = tu.teamBackgroundAgentSettings(s, o), t[0] = s, t[1] = o, t[2] = a) : a = t[2];
  let c;
  t[3] !== i || t[4] !== o ? (c = async v => {
    const {
      signal: b
    } = v;
    if (o === void 0) return null;
    const E = (await (await i.dashboardClient()).getTeamBackgroundAgentSettings(new fuo({
      teamId: o
    }), {
      signal: b
    })).settings;
    return E === void 0 ? null : {
      allowPrivateWorkers: E.allowPrivateWorkers,
      requirePrivateWorkers: E.requirePrivateWorkers,
      enableAutomations: E.enableAutomations,
      defaultAutomationScope: E.automationDefaultVisibility === vVi.PRIVATE ? "private" : E.automationDefaultVisibility === vVi.EDITABLE ? "team_editable_user" : "team_visible"
    };
  }, t[3] = i, t[4] = o, t[5] = c) : c = t[5];
  let l;
  t[6] !== r || t[7] !== s || t[8] !== e.enabled || t[9] !== o ? (l = e.enabled && o !== void 0 && r.isAuthenticated() && s !== "", t[6] = r, t[7] = s, t[8] = e.enabled, t[9] = o, t[10] = l) : l = t[10];
  let u;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), t[11] = u) : u = t[11];
  let h;
  t[12] !== a || t[13] !== c || t[14] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, t[12] = a, t[13] = c, t[14] = l, t[15] = h) : h = t[15];
  const p = yb(h),
    g = p.data ?? null;
  let f;
  return t[16] !== p.isLoading || t[17] !== g ? (f = {
    data: g,
    isLoading: p.isLoading
  }, t[16] = p.isLoading, t[17] = g, t[18] = f) : f = t[18], f;
}
var Mmr = W({
  "use-team-background-agent-settings-query.react.js"() {
    "use strict";

    I(), mg(), $u(), eh(), Bv(), wo(), Ec(), my();
  }
});
import { AutomationsCompactSearchInput as lhb } from "./workbench.anysphere-ui-automations.js";
import { RunHistoryTable as uhb, RunsFilterDropdown as dhb } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsGate as hhb, useAutomationsRuntime as phb } from "./workbench.anysphere-ui-automations.js";
import { persistedWorkflowHasBlockingEnableIssues as mhb } from "./workbench.anysphere-ui-automations.js";
import { setPendingEnableRequest as ghb } from "./workbench.anysphere-ui-automations.js";
import { getAutomationPermissions as fhb } from "./workbench.anysphere-ui-automations.js";
import { useCallback as OHe, useMemo as vhb, useState as _hb } from "./react-runtime/react/esm-index-production.js";
import { jsx as X8, jsxs as Hst, Fragment as SEp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bhb({
  workspace: e,
  navigate: t,
  automationId: n,
  onAutomationRunOpened: i
}) {
  const r = phb(),
    s = hhb("automations_validate_on_enable"),
    o = Ou(e, zs),
    a = Ou(e, Yo),
    c = qi(m0),
    l = tEp(e),
    u = r.team.teamId ?? null,
    {
      data: h
    } = B$n({
      teamId: u,
      enabled: u !== null
    });
  fjo(() => a.trackEvent("glass.automations.run_history.page_viewed", {
    page_context: "automation_runs",
    automation_id: n
  }));
  const p = OHe(je => {
      o.open(Ae.parse(je), {
        openExternal: !0
      });
    }, [o]),
    g = Ljo(e, n),
    f = r.useCancelAllAutomationRuns(),
    v = r.useUpdateAutomationFromDraft(),
    [b, y] = _hb(!1),
    w = r.useRunViewModels({
      automationId: n,
      enabled: !0
    }),
    E = r.useRunSummary({
      automationId: n,
      enabled: !1
    }),
    x = g.data?.kind === "full" ? g.data.workflow.workflow?.name : g.data?.kind === "restricted" ? g.data.summary.name : void 0,
    A = vhb(() => w.runsWithWorkflow.some(je => je.runVm.status === "running"), [w.runsWithWorkflow]),
    M = OHe(() => ({
      kind: "automation-runs",
      automationId: n
    }), [n]),
    D = OHe(je => x !== void 0 && x !== "" ? x : je.workflowName, [x]),
    L = OHe(() => x ?? "", [x]),
    O = lEp({
      navigate: t,
      onAutomationRunOpened: i,
      source: {
        rawRunsWithWorkflow: w.runsWithWorkflow,
        isFullyLoaded: w.isFullyLoaded,
        isRunsLoading: w.isLoading,
        serverSummary: E
      },
      resolveWorkflowName: D,
      buildReturnView: M,
      slackChannelNames: l,
      showTriggerColumn: !0,
      modalWorkflowName: L
    }),
    {
      localSearchQuery: F,
      setLocalSearchQuery: H,
      actionFilters: B,
      setActionFilters: G,
      runStatuses: j,
      setRunStatuses: q,
      triggerTypes: z,
      setTriggerTypes: Y,
      clearAll: Z
    } = O.filters,
    X = H,
    K = G,
    Q = q,
    te = Y,
    ee = Z,
    ne = O.clearFailedRun,
    oe = OHe(je => {
      je === "details" && t({
        kind: "edit",
        automationId: n
      });
    }, [n, t]),
    ce = OHe(je => {
      const it = g.data?.kind === "full" ? g.data.workflow.workflow : void 0;
      if (je && s && mhb(it?.workflow !== void 0 ? A$n(it.workflow) : void 0, {
        privateWorkerHidesBranch: !0
      })) {
        ghb(n), t({
          kind: "edit",
          automationId: n
        });
        return;
      }
      v.mutate({
        automationId: n,
        enabled: je
      });
    }, [n, g.data, t, v, s]),
    le = OHe(() => {
      f.mutate(n), y(!1);
    }, [n, f]),
    ue = OHe(je => X8(Imr, {
      ...je,
      navigate: t,
      prettyDialogService: c
    }), [t, c]),
    de = OHe(je => {
      je.preventDefault(), t("list");
    }, [t]);
  if (g.isLoading && g.data === void 0) return null;
  if (g.data?.kind === "restricted") return Hst("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1jlwbde glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687 glass-2b8uid",
    children: [X8(ki, {
      color: "tertiary",
      name: "lock",
      size: 32
    }), X8("span", {
      className: "glass-19aaqeu",
      children: "You don't have access to this automation's run history."
    }), X8(Sr, {
      onClick: () => t("list"),
      variant: "secondary",
      children: "Back to automations"
    })]
  });
  if (g.data?.kind !== "full") return null;
  const pe = g.data,
    fe = pe.workflow.workflow;
  if (fe === void 0) return null;
  const me = fe.name === "" ? "Untitled" : fe.name,
    Ce = f.isPending,
    ye = !A || Ce,
    ke = M$n(pe.workflow),
    Re = r.user.numericId ?? null,
    Ne = ke !== void 0 && ke.access === "full" && Re !== null && ke.ownerUserId === Re,
    {
      canToggleEnabled: Ke
    } = fhb({
      isEditMode: !0,
      scope: ke?.access === "full" ? ke.scope : "private",
      isOwner: Ne,
      isTeamAdmin: r.team.isTeamAdmin === !0,
      isDeployManaged: ke?.access === "full" && ke.managedBy === "deploy",
      isExternallyManaged: h?.enableAutomations === !1
    }),
    qe = O.allRunsFlatCount === 0 ? X8("span", {
      className: "glass-19aaqeu glass-11wthnw glass-20ajya glass-1ja60sm",
      children: "No Runs Yet"
    }) : Hst(SEp, {
      children: [X8("span", {
        className: "glass-19aaqeu glass-11wthnw glass-20ajya glass-1ja60sm",
        children: "No Results"
      }), X8("span", {
        className: "glass-4b2ntj glass-11wthnw glass-1ja60sm",
        children: "Try different filters"
      })]
    });
  return Hst(SEp, {
    children: [X8(Rmr, {
      BreadcrumbLinkComponent: ue,
      activeTab: "runs",
      authorName: pe.workflow.ownerName,
      breadcrumbLabel: "Runs",
      breadcrumbParents: [{
        href: "#",
        label: me,
        onClick: je => {
          je.preventDefault(), t({
            kind: "edit",
            automationId: n
          });
        }
      }],
      enabled: fe.enabled,
      enabledReadOnly: !Ke,
      onBreadcrumbRootClick: de,
      onEnabledChange: Ke ? ce : void 0,
      onTabChange: oe,
      tabTrailingContent: Hst("div", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa",
        children: [X8(lhb, {
          onSearchChange: X,
          placeholder: "Search runs...",
          searchQuery: F
        }), X8(dhb, {
          actionFilters: B,
          onActionFiltersChange: K,
          onClearAll: ee,
          onRunStatusesChange: Q,
          onTriggerTypesChange: te,
          runStatuses: j,
          triggerTypes: z
        })]
      }),
      tabs: [{
        id: "details",
        label: "Settings"
      }, {
        id: "runs",
        label: "Run History"
      }],
      title: me,
      toolbarExtra: X8(Sr, {
        disabled: ye,
        onClick: () => y(!0),
        size: "md",
        variant: "outline",
        leadingIcon: "stop-circle",
        children: Ce ? "Stopping..." : "Stop All Runs"
      })
    }), X8("div", {
      className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-1t8xvyj glass-zofaqt",
      children: X8("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
        children: X8("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
          children: X8("div", {
            className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
            children: X8(uhb, {
              ariaLabel: "Run history",
              columns: O.columns,
              data: O.tableData,
              emptyState: qe,
              isLoading: O.isRunsLoading,
              onRowClick: O.handleSelectRun,
              pagination: O.pagination
            })
          })
        })
      })
    }), O.failedRun !== null && X8(rEp, {
      automationId: O.failedRun.automationId,
      navigate: t,
      onClose: ne,
      openExternalHref: p,
      retry: O.modalRetryProps,
      runVm: O.failedRun,
      slackChannelNames: l
    }), b && Hst(Ql, {
      onOpenChange: je => {
        je || y(!1);
      },
      open: !0,
      size: "sm",
      children: [X8(gMs, {
        title: "Cancel all runs"
      }), Hst(pMs, {
        children: [Hst("p", {
          className: "glass-19aaqeu glass-11wthnw glass-1ja60sm glass-dj266r glass-1yf7rl7 glass-14q74kp glass-j3b58b",
          children: ["Are you sure you want to cancel all in-progress runs for \u201C", me, "\u201D? They will be stopped and marked as failed."]
        }), Hst("div", {
          className: "glass-78zum5 glass-13a6bvl glass-ehausa",
          children: [X8(Sr, {
            onClick: () => y(!1),
            size: "md",
            variant: "outline",
            children: "Go back"
          }), X8(Sr, {
            tone: "danger",
            disabled: Ce,
            onClick: le,
            size: "md",
            variant: "primary",
            children: "Cancel all runs"
          })]
        })]
      })]
    })]
  });
}
var yhb = W({
  "cursor-automations-automation-runs-view.react.js"() {
    "use strict";

    I(), mi(), Qt(), WR(), ea(), Tmr(), R$n(), Ec(), vjo(), xmr(), xjo(), Njo(), nEp(), Mmr(), sEp(), dEp(), lo();
  }
});
import { c as U$n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Upe, jsxs as sQt, Fragment as Shb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _ne(e) {
  const t = U$n(4),
    {
      children: n
    } = e;
  let i, r;
  if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
    const o = {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-dt5ytf glass-1odjw0f"
    };
    i = o, r = ri("automations-panel-scroll", o.className), t[0] = i, t[1] = r;
  } else i = t[0], r = t[1];
  let s;
  return t[2] !== n ? (s = Upe("div", {
    ...i,
    className: r,
    children: n
  }), t[2] = n, t[3] = s) : s = t[3], s;
}
function khb(e) {
  const t = U$n(12),
    {
      automation: n,
      navigate: i
    } = e,
    r = n.name.trim() !== "" ? n.name : "Untitled";
  let s;
  t[0] !== n.enabled || t[1] !== n.name || t[2] !== n.ownerName || t[3] !== r ? (s = Upe(Rmr, {
    authorName: n.ownerName,
    breadcrumbLabel: r,
    enabled: n.enabled,
    enabledReadOnly: !0,
    title: n.name
  }), t[0] = n.enabled, t[1] = n.name, t[2] = n.ownerName, t[3] = r, t[4] = s) : s = t[4];
  let o;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (o = Upe(ki, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "lock",
    size: 32
  }), t[5] = o) : o = t[5];
  let a;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (a = sQt("div", {
    className: "glass-78zum5 glass-1983rqf glass-dt5ytf glass-ehausa",
    children: [Upe($s, {
      size: "md",
      weight: "medium",
      children: "This automation is private"
    }), Upe($s, {
      color: "tertiary",
      size: "sm",
      children: "This automation can only be viewed by the creator and team admins."
    })]
  }), t[6] = a) : a = t[6];
  let c;
  t[7] !== i ? (c = sQt("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1jlwbde glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687 glass-2b8uid",
    children: [o, a, Upe(Sr, {
      onClick: () => i("list"),
      variant: "secondary",
      children: "Back to automations"
    })]
  }), t[7] = i, t[8] = c) : c = t[8];
  let l;
  return t[9] !== s || t[10] !== c ? (l = sQt(_ne, {
    children: [s, c]
  }), t[9] = s, t[10] = c, t[11] = l) : l = t[11], l;
}
function kEp() {
  const e = U$n(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = Upe("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-l56j7k glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687",
    children: Upe(xx, {
      indeterminate: !0,
      size: "sm",
      variant: "ring"
    })
  }), e[0] = t) : t = e[0], t;
}
function wEp(e) {
  const t = U$n(6),
    {
      breadcrumbLabel: n,
      navigate: i
    } = e,
    r = cdb(i);
  let s;
  t[0] !== n || t[1] !== r ? (s = Upe(Rmr, {
    BreadcrumbLinkComponent: r,
    breadcrumbLabel: n
  }), t[0] = n, t[1] = r, t[2] = s) : s = t[2];
  let o;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (o = Upe(kEp, {}), t[3] = o) : o = t[3];
  let a;
  return t[4] !== s ? (a = sQt(Shb, {
    children: [s, o]
  }), t[4] = s, t[5] = a) : a = t[5], a;
}
function whb(e) {
  const t = U$n(12),
    {
      message: n,
      onRetry: i,
      onBack: r
    } = e;
  let s;
  t[0] !== n ? (s = Upe($s, {
    color: "tertiary",
    size: "sm",
    children: n
  }), t[0] = n, t[1] = s) : s = t[1];
  let o;
  t[2] !== i ? (o = Upe(Sr, {
    onClick: i,
    variant: "primary",
    children: "Retry"
  }), t[2] = i, t[3] = o) : o = t[3];
  let a;
  t[4] !== r ? (a = Upe(Sr, {
    onClick: r,
    variant: "secondary",
    children: "Back to automations"
  }), t[4] = r, t[5] = a) : a = t[5];
  let c;
  t[6] !== o || t[7] !== a ? (c = sQt("div", {
    className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-l56j7k glass-ehausa",
    children: [o, a]
  }), t[6] = o, t[7] = a, t[8] = c) : c = t[8];
  let l;
  return t[9] !== s || t[10] !== c ? (l = sQt("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1jlwbde glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687 glass-2b8uid",
    children: [s, c]
  }), t[9] = s, t[10] = c, t[11] = l) : l = t[11], l;
}
var Chb = W({
  "cursor-automations-panel-states.react.js"() {
    "use strict";

    I(), mi(), xmr(), xjo();
  }
});