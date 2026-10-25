function skb(e) {
  const t = xAp(20),
    {
      workspace: n,
      definitionId: i,
      onOpenRuns: r
    } = e,
    s = qi(Xs);
  let o;
  t[0] !== s ? (o = s.getTeamId() ?? void 0, t[0] = s, t[1] = o) : o = t[1];
  const a = o,
    c = ST(V$n);
  let l;
  t[2] !== c || t[3] !== i || t[4] !== a ? (l = {
    definitionId: i,
    teamId: a,
    enabled: c
  }, t[2] = c, t[3] = i, t[4] = a, t[5] = l) : l = t[5];
  const u = Rxp(n, l),
    h = u.data?.definition;
  let p;
  t[6] !== h ? (p = h !== void 0 ? xxp(h) : null, t[6] = h, t[7] = p) : p = t[7];
  const g = p;
  if (!c) {
    let b;
    return t[8] === Symbol.for("react.memo_cache_sentinel") ? (b = Pae(igr, {
      children: Pae($s, {
        color: "tertiary",
        size: "md",
        children: "Customer Evals UI is not enabled for your account."
      })
    }), t[8] = b) : b = t[8], b;
  }
  if (u.isLoading) {
    let b;
    return t[9] === Symbol.for("react.memo_cache_sentinel") ? (b = Pae(igr, {
      children: Pae($s, {
        color: "tertiary",
        size: "sm",
        children: "Loading eval\u2026"
      })
    }), t[9] = b) : b = t[9], b;
  }
  if (u.error instanceof Error && g === null) {
    let b;
    return t[10] !== u.error.message ? (b = Pae(igr, {
      children: Pae($s, {
        color: "red",
        size: "sm",
        children: u.error.message
      })
    }), t[10] = u.error.message, t[11] = b) : b = t[11], b;
  }
  if (h === void 0 || g === null) {
    let b;
    return t[12] === Symbol.for("react.memo_cache_sentinel") ? (b = Pae(igr, {
      children: Pae($s, {
        color: "tertiary",
        size: "sm",
        children: "Eval not found."
      })
    }), t[12] = b) : b = t[12], b;
  }
  const f = u.data?.viewerCanEdit === !0;
  let v;
  return t[13] !== i || t[14] !== g || t[15] !== r || t[16] !== f || t[17] !== a || t[18] !== n ? (v = Pae(okb, {
    canEditSchedule: f,
    definitionId: i,
    loadedDraft: g,
    onOpenRuns: r,
    teamId: a,
    workspace: n
  }, i), t[13] = i, t[14] = g, t[15] = r, t[16] = f, t[17] = a, t[18] = n, t[19] = v) : v = t[19], v;
}
function okb(e) {
  const t = xAp(60),
    {
      canEditSchedule: n,
      workspace: i,
      definitionId: r,
      teamId: s,
      loadedDraft: o,
      onOpenRuns: a
    } = e,
    c = s_b(i, s),
    l = o_b(i, s),
    [u, h] = rgr(o),
    [p, g] = rgr(o),
    [f, v] = rgr(),
    [b, y] = rgr(!1);
  let w;
  t[0] !== s ? (w = {
    teamId: s,
    disableRefetch: !0
  }, t[0] = s, t[1] = w) : w = t[1];
  const E = Jmr(i, w);
  let x;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (x = {
    enabled: !0
  }, t[2] = x) : x = t[2];
  const {
    environments: A,
    isLoading: M
  } = kAp(i, x);
  let D;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (D = {
    enabled: !0
  }, t[3] = D) : D = t[3];
  const L = Omr(s, D);
  let O;
  t[4] !== E.data ? (O = E.data ?? [], t[4] = E.data, t[5] = O) : O = t[5];
  let F;
  t[6] !== O ? (F = xVo(O), t[6] = O, t[7] = F) : F = t[7];
  const H = F;
  let B;
  t[8] !== A ? (B = Axp(A), t[8] = A, t[9] = B) : B = t[9];
  const G = B;
  let j;
  t[10] !== L.data ? (j = L.data ?? [], t[10] = L.data, t[11] = j) : j = t[11];
  let q;
  t[12] !== j ? (q = AVo(j), t[12] = j, t[13] = q) : q = t[13];
  const z = q,
    Y = u.schedule.enabled !== p.schedule.enabled || u.schedule.cron !== p.schedule.cron;
  let Z;
  t[14] !== l.error || t[15] !== f || t[16] !== c.error ? (Z = f ?? Ymr(l.error) ?? Ymr(c.error), t[14] = l.error, t[15] = f, t[16] = c.error, t[17] = Z) : Z = t[17];
  const X = Z;
  let K;
  t[18] !== r || t[19] !== p.schedule.cron || t[20] !== p.schedule.enabled || t[21] !== l ? (K = async () => {
    if (y(!1), v(void 0), p.schedule.enabled) {
      const Ne = nkb(p.schedule.cron);
      if (Ne !== void 0) {
        v(Ne);
        return;
      }
    }
    const Re = await l.mutateAsync({
      definitionId: r,
      scheduleCron: p.schedule.enabled ? p.schedule.cron : void 0
    });
    if (Re.definition !== void 0) {
      const Ne = xxp(Re.definition);
      h(Ne), g(Ne);
    }
    y(!0);
  }, t[18] = r, t[19] = p.schedule.cron, t[20] = p.schedule.enabled, t[21] = l, t[22] = K) : K = t[22];
  const Q = K;
  let te;
  t[23] !== a ? (te = Re => {
    Re === "runs" && a();
  }, t[23] = a, t[24] = te) : te = t[24];
  const ee = p.name || "Eval";
  let ne;
  t[25] !== r || t[26] !== c ? (ne = () => {
    c.mutateAsync({
      definitionId: r
    });
  }, t[25] = r, t[26] = c, t[27] = ne) : ne = t[27];
  let oe;
  t[28] !== ne || t[29] !== c.isPending ? (oe = Pae(Sr, {
    disabled: c.isPending,
    onClick: ne,
    size: "sm",
    variant: "outline",
    leadingIcon: "play",
    children: "Run Eval"
  }), t[28] = ne, t[29] = c.isPending, t[30] = oe) : oe = t[30];
  const ce = !n || !Y || l.isPending;
  let le;
  t[31] !== Q ? (le = () => {
    Q();
  }, t[31] = Q, t[32] = le) : le = t[32];
  const ue = l.isPending ? "Saving\u2026" : "Save Schedule";
  let de;
  t[33] !== ce || t[34] !== le || t[35] !== ue ? (de = Pae(Sr, {
    disabled: ce,
    onClick: le,
    size: "sm",
    variant: "primary",
    children: ue
  }), t[33] = ce, t[34] = le, t[35] = ue, t[36] = de) : de = t[36];
  let pe;
  t[37] !== Y || t[38] !== b ? (pe = b && !Y ? Pae($s, {
    color: "tertiary",
    size: "sm",
    children: "Schedule saved."
  }) : null, t[37] = Y, t[38] = b, t[39] = pe) : pe = t[39];
  let fe;
  t[40] !== de || t[41] !== pe ? (fe = rkb(ikb, {
    children: [de, pe]
  }), t[40] = de, t[41] = pe, t[42] = fe) : fe = t[42];
  let me;
  t[43] === Symbol.for("react.memo_cache_sentinel") ? (me = Re => {
    g(Re), y(!1), v(void 0);
  }, t[43] = me) : me = t[43];
  const Ce = !n;
  let ye;
  t[44] !== H || t[45] !== E.isLoading || t[46] !== p || t[47] !== G || t[48] !== M || t[49] !== X || t[50] !== fe || t[51] !== Ce || t[52] !== L.isLoading || t[53] !== z ? (ye = Pae(ekb, {
    automationOptions: H,
    automationsLoading: E.isLoading,
    draft: p,
    environmentOptions: G,
    environmentsLoading: M,
    errorMessage: X,
    footer: fe,
    onChange: me,
    readOnly: !0,
    scheduleReadOnly: Ce,
    userOptions: z,
    usersLoading: L.isLoading
  }), t[44] = H, t[45] = E.isLoading, t[46] = p, t[47] = G, t[48] = M, t[49] = X, t[50] = fe, t[51] = Ce, t[52] = L.isLoading, t[53] = z, t[54] = ye) : ye = t[54];
  let ke;
  return t[55] !== te || t[56] !== ee || t[57] !== oe || t[58] !== ye ? (ke = Pae(tkb, {
    activeTabId: "details",
    onTabChange: te,
    tabs: AAp,
    title: ee,
    trailing: oe,
    children: ye
  }), t[55] = te, t[56] = ee, t[57] = oe, t[58] = ye, t[59] = ke) : ke = t[59], ke;
}
var AAp,
  akb = W({
    "glass-customer-evals-settings-view.react.js"() {
      "use strict";

      I(), mi(), wo(), uP(), Ec(), q$n(), Fmr(), Xmr(), CAp(), Zmr(), AAp = [{
        id: "details",
        label: "Settings"
      }, {
        id: "runs",
        label: "Run History"
      }];
    }
  });
import { c as FVo } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsGate as ckb, useAutomationsRuntime as lkb } from "./workbench.anysphere-ui-automations.js";
import { applyDefaultAutomationScopeToDraft as ukb, getDefaultWorkflowData as RAp } from "./workbench.anysphere-ui-automations.js";
import { useCallback as dkb, useEffect as MAp, useMemo as sgr, useRef as hkb, useSyncExternalStore as pkb } from "./react-runtime/react/esm-index-production.js";
import { jsx as pE } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mkb(e) {
  if (e === "list") return {
    kind: "list",
    tab: "mine"
  };
  if (e === "templates") return {
    kind: "templates"
  };
  switch (e.kind) {
    case "new":
      {
        const t = Zfb(e.prefillKey);
        return {
          kind: "new",
          templateId: e.templateId,
          prefillKey: e.prefillKey,
          ...(t !== void 0 ? {
            prefillWorkflowDataJson: t
          } : {})
        };
      }
    case "edit":
      return {
        kind: "edit",
        automationId: e.automationId
      };
    case "view":
      return {
        kind: "view",
        automationId: e.automationId
      };
    case "all-runs":
      return {
        kind: "all-runs",
        automationId: e.automationId,
        runFilter: e.runFilter
      };
    case "automation-runs":
      return {
        kind: "automation-runs",
        automationId: e.automationId
      };
    case "automation-filter-runs":
      return {
        kind: "automation-runs",
        automationId: e.automationId
      };
    default:
      {
        const t = e;
        throw new Error(`Unexpected automations nav target: ${JSON.stringify(t)}`);
      }
  }
}
function DAp() {
  return {
    kind: "list",
    tab: "evals"
  };
}
function gkb(e) {
  return e.kind === "evals-list" ? DAp() : e;
}
function fkb(e) {
  const t = FVo(6);
  let n;
  t[0] !== e ? (n = pE(vkb, {
    ...e
  }), t[0] = e, t[1] = n) : n = t[1];
  let i;
  return t[2] !== e.navigate || t[3] !== e.workspace || t[4] !== n ? (i = pE(oyb, {
    navigate: e.navigate,
    workspace: e.workspace,
    children: n
  }), t[2] = e.navigate, t[3] = e.workspace, t[4] = n, t[5] = i) : i = t[5], i;
}
function vkb(e) {
  const t = FVo(67),
    {
      workspace: n,
      compactListTopPadding: i,
      view: r,
      navigate: s,
      updateView: o,
      setListTab: a,
      onAutomationRunOpened: c
    } = e,
    l = yEp(),
    u = bEp();
  if (l) {
    let h;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = pE(_ne, {
      children: pE($vb, {})
    }), t[0] = h) : h = t[0], h;
  }
  if (u.isPrivacyModeLoading) {
    let h;
    return t[1] === Symbol.for("react.memo_cache_sentinel") ? (h = pE(kEp, {}), t[1] = h) : h = t[1], h;
  }
  if (u.isLegacyPrivacyMode) {
    let h;
    return t[2] === Symbol.for("react.memo_cache_sentinel") ? (h = pE(_ne, {
      children: pE(TVo, {})
    }), t[2] = h) : h = t[2], h;
  }
  switch (r.kind) {
    case "local-list":
    case "local-runs":
    case "local-task":
    case "list":
    case "evals-list":
    case "templates":
      {
        const h = i ? "cloud-subpanel" : "page";
        let p, g;
        t[3] !== o ? (p = () => {
          o({
            kind: "evals-new"
          });
        }, g = y => {
          o({
            kind: "evals-settings",
            definitionId: y
          });
        }, t[3] = o, t[4] = p, t[5] = g) : (p = t[4], g = t[5]);
        const f = r.kind === "list" ? r.tab : r.kind === "evals-list" ? "evals" : "mine",
          v = i ? "compact" : "default";
        let b;
        return t[6] !== a || t[7] !== h || t[8] !== p || t[9] !== g || t[10] !== f || t[11] !== v || t[12] !== n ? (b = pE(_ne, {
          children: pE(yAp, {
            headerVariant: h,
            onCreateEval: p,
            onSelectEval: g,
            onTabChange: a,
            tab: f,
            topPadding: v,
            workspace: n
          })
        }), t[6] = a, t[7] = h, t[8] = p, t[9] = g, t[10] = f, t[11] = v, t[12] = n, t[13] = b) : b = t[13], b;
      }
    case "new":
      {
        let h;
        return t[14] !== s || t[15] !== r.prefillKey || t[16] !== r.prefillWorkflowDataJson || t[17] !== r.templateId || t[18] !== n ? (h = pE(_ne, {
          children: pE(_kb, {
            navigate: s,
            prefillKey: r.prefillKey,
            prefillWorkflowDataJson: r.prefillWorkflowDataJson,
            templateId: r.templateId,
            workspace: n
          })
        }), t[14] = s, t[15] = r.prefillKey, t[16] = r.prefillWorkflowDataJson, t[17] = r.templateId, t[18] = n, t[19] = h) : h = t[19], h;
      }
    case "edit":
    case "view":
      {
        let h;
        return t[20] !== s || t[21] !== r.automationId || t[22] !== n ? (h = pE(_ne, {
          children: pE(ykb, {
            automationId: r.automationId,
            navigate: s,
            workspace: n
          })
        }), t[20] = s, t[21] = r.automationId, t[22] = n, t[23] = h) : h = t[23], h;
      }
    case "all-runs":
      {
        const h = `${r.automationId ?? "all"}:${r.runFilter ?? "all"}`;
        let p;
        return t[24] !== s || t[25] !== c || t[26] !== h || t[27] !== r.automationId || t[28] !== r.runFilter || t[29] !== n ? (p = pE(_ne, {
          children: pE(Vdb, {
            automationId: r.automationId,
            initialRunFilter: r.runFilter,
            navigate: s,
            onAutomationRunOpened: c,
            workspace: n
          }, h)
        }), t[24] = s, t[25] = c, t[26] = h, t[27] = r.automationId, t[28] = r.runFilter, t[29] = n, t[30] = p) : p = t[30], p;
      }
    case "automation-runs":
      {
        let h;
        return t[31] !== s || t[32] !== c || t[33] !== r.automationId || t[34] !== n ? (h = pE(_ne, {
          children: pE(bhb, {
            automationId: r.automationId,
            navigate: s,
            onAutomationRunOpened: c,
            workspace: n
          }, r.automationId)
        }), t[31] = s, t[32] = c, t[33] = r.automationId, t[34] = n, t[35] = h) : h = t[35], h;
      }
    case "evals-new":
      {
        let h, p;
        t[36] !== o ? (h = () => {
          o(DAp());
        }, p = f => {
          o({
            kind: "evals-settings",
            definitionId: f
          });
        }, t[36] = o, t[37] = h, t[38] = p) : (h = t[37], p = t[38]);
        let g;
        return t[39] !== h || t[40] !== p || t[41] !== n ? (g = pE(_ne, {
          children: pE(WSb, {
            onBack: h,
            onCreated: p,
            workspace: n
          })
        }), t[39] = h, t[40] = p, t[41] = n, t[42] = g) : g = t[42], g;
      }
    case "evals-settings":
      {
        let h;
        t[43] !== o || t[44] !== r.definitionId ? (h = () => {
          o({
            kind: "evals-runs",
            definitionId: r.definitionId
          });
        }, t[43] = o, t[44] = r.definitionId, t[45] = h) : h = t[45];
        let p;
        return t[46] !== h || t[47] !== r.definitionId || t[48] !== n ? (p = pE(_ne, {
          children: pE(skb, {
            definitionId: r.definitionId,
            onOpenRuns: h,
            workspace: n
          }, r.definitionId)
        }), t[46] = h, t[47] = r.definitionId, t[48] = n, t[49] = p) : p = t[49], p;
      }
    case "evals-runs":
      {
        let h;
        t[50] !== o || t[51] !== r.definitionId ? (h = () => {
          o({
            kind: "evals-settings",
            definitionId: r.definitionId
          });
        }, t[50] = o, t[51] = r.definitionId, t[52] = h) : h = t[52];
        let p;
        return t[53] !== h || t[54] !== r.definitionId || t[55] !== n ? (p = pE(_ne, {
          children: pE(YSb, {
            definitionId: r.definitionId,
            onOpenSettings: h,
            workspace: n
          }, r.definitionId)
        }), t[53] = h, t[54] = r.definitionId, t[55] = n, t[56] = p) : p = t[56], p;
      }
    default:
      {
        const h = i ? "cloud-subpanel" : "page";
        let p, g;
        t[57] !== o ? (p = () => {
          o({
            kind: "evals-new"
          });
        }, g = b => {
          o({
            kind: "evals-settings",
            definitionId: b
          });
        }, t[57] = o, t[58] = p, t[59] = g) : (p = t[58], g = t[59]);
        const f = i ? "compact" : "default";
        let v;
        return t[60] !== a || t[61] !== h || t[62] !== p || t[63] !== g || t[64] !== f || t[65] !== n ? (v = pE(_ne, {
          children: pE(yAp, {
            headerVariant: h,
            onCreateEval: p,
            onSelectEval: g,
            onTabChange: a,
            tab: "mine",
            topPadding: f,
            workspace: n
          })
        }), t[60] = a, t[61] = h, t[62] = p, t[63] = g, t[64] = f, t[65] = n, t[66] = v) : v = t[66], v;
      }
  }
}
function _kb({
  workspace: e,
  templateId: t,
  prefillKey: n,
  prefillWorkflowDataJson: i,
  navigate: r
}) {
  const s = lkb(),
    o = ckb("automations_validate_on_enable"),
    {
      toast: a
    } = s,
    c = qi(Xs),
    l = c.getTeamId(),
    u = B$n({
      teamId: l,
      enabled: l != null
    }),
    h = pkb(dkb(Z => {
      const X = c.onDidPotentiallyChangePrivacyMode(() => Z());
      return () => X.dispose();
    }, [c]), () => c.granularPrivacyModeRawEnum(), () => c.granularPrivacyModeRawEnum()),
    p = bVo(e),
    g = hkb(!1),
    f = t !== void 0 && t.trim() !== "" ? t : void 0,
    v = sgr(() => Xfb(n, i), [n, i]),
    b = Qmr(),
    y = f !== void 0 && b.has(f),
    w = Nxp(e, y ? null : f ?? null),
    E = y ? null : w.data,
    x = y ? !1 : w.isPending,
    A = sgr(() => E == null ? null : __b(E), [E]),
    D = (v.status === "ok" ? v.data : null) ?? A,
    L = f !== void 0 && x,
    O = f !== void 0 && !x && (E == null || A === null),
    F = v.status === "missing" || v.status === "invalid",
    H = O || F,
    B = n !== void 0 || i !== void 0,
    G = l == null ? "private" : u.data?.defaultAutomationScope ?? (u.isLoading ? void 0 : "team_visible"),
    j = sgr(() => f !== void 0 || B ? ukb(D, G) : G === void 0 ? null : RAp({
      scope: G
    }), [f, B, D, G]),
    q = sgr(() => {
      const Z = f !== void 0 || B ? D : RAp();
      return Z === null ? void 0 : BTp(Z);
    }, [f, B, D]),
    z = o && h !== bl.NO_STORAGE && h !== bl.UNSPECIFIED && !L && !H,
    Y = z && j !== null;
  return MAp(() => {
    n === void 0 || n === "" || jmr().removeItem(n);
  }, [n]), MAp(() => {
    if (!Y || g.current || j === null) return;
    g.current = !0;
    const Z = K => {
      r(K !== null ? {
        kind: "edit",
        automationId: K.automationId
      } : "list");
    };
    if (K$n !== null) {
      K$n.then(Z);
      return;
    }
    const X = (async () => {
      try {
        return await UTp({
          workflowDraft: j,
          options: {
            enabled: !1,
            suppressSuccessToast: !0
          },
          teamId: l,
          createMutation: p,
          toast: a
        });
      } catch {
        return a.error("Failed to create automation"), null;
      } finally {
        K$n = null;
      }
    })();
    K$n = X, X.then(Z);
  }, [Y, j, p, r, l, a]), L || z ? pE(wEp, {
    breadcrumbLabel: z ? q ?? "" : "",
    navigate: r
  }) : pE(_ne, {
    children: pE(pxp, {
      editingAgent: null,
      navigate: r,
      prefillParseError: H,
      prefillWorkflowData: D,
      workspace: e
    })
  });
}
function bkb(e) {
  return e === void 0 ? "" : e === "" ? "Untitled Automation" : e;
}
function ykb(e) {
  const t = FVo(22),
    {
      workspace: n,
      automationId: i,
      navigate: r
    } = e,
    {
      data: s,
      isLoading: o,
      error: a,
      refetch: c
    } = Ljo(n, i),
    l = ASb(i);
  let u;
  e: {
    if (s?.kind !== "full") {
      u = null;
      break e;
    }
    let g;
    t[0] !== s.workflow ? (g = OTp(s.workflow), t[0] = s.workflow, t[1] = g) : g = t[1];
    const f = g;
    u = f.access === "full" ? f : null;
  }
  const h = u;
  if (o) {
    let g;
    t[2] !== l ? (g = bkb(l), t[2] = l, t[3] = g) : g = t[3];
    let f;
    return t[4] !== r || t[5] !== g ? (f = pE(wEp, {
      breadcrumbLabel: g,
      navigate: r
    }), t[4] = r, t[5] = g, t[6] = f) : f = t[6], f;
  }
  if (s?.kind === "restricted") {
    let g;
    return t[7] !== s.summary || t[8] !== r ? (g = pE(khb, {
      automation: s.summary,
      navigate: r
    }), t[7] = s.summary, t[8] = r, t[9] = g) : g = t[9], g;
  }
  if (a !== null && mEp(a)) {
    let g;
    return t[10] === Symbol.for("react.memo_cache_sentinel") ? (g = pE(_ne, {
      children: pE(TVo, {})
    }), t[10] = g) : g = t[10], g;
  }
  if (a !== null || h === null) {
    let g;
    t[11] !== r ? (g = () => r("list"), t[11] = r, t[12] = g) : g = t[12];
    let f;
    t[13] !== c ? (f = () => {
      c();
    }, t[13] = c, t[14] = f) : f = t[14];
    let v;
    return t[15] !== g || t[16] !== f ? (v = pE(whb, {
      message: "Unable to load this automation.",
      onBack: g,
      onRetry: f
    }), t[15] = g, t[16] = f, t[17] = v) : v = t[17], v;
  }
  let p;
  return t[18] !== h || t[19] !== r || t[20] !== n ? (p = pE(_ne, {
    children: pE(pxp, {
      editingAgent: h,
      navigate: r,
      workspace: n
    })
  }), t[18] = h, t[19] = r, t[20] = n, t[21] = p) : p = t[21], p;
}
var K$n,
  Skb = W({
    "cursor-automations-cloud-panel.react.js"() {
      "use strict";

      I(), $I(), wo(), Ec(), $Tp(), qdb(), yhb(), Chb(), Nvb(), Hvb(), Cxp(), ISb(), sAp(), $xp(), Njo(), RSb(), yVo(), Mmr(), MVo(), rQt(), RVo(), _Vo(), QIp(), Rjo(), VSb(), JSb(), akb(), K$n = null;
    }
  });
function kkb() {
  BVo.clear();
}
var BVo,
  wkb = W({
    "automations-query-client.js"() {
      "use strict";

      I(), mg(), Bv(), BVo = new PZt({
        defaultOptions: {
          queries: {
            staleTime: 3e4,
            refetchOnWindowFocus: !1,
            retry: XE(2)
          }
        }
      });
    }
  });
import { c as PAp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Ckb } from "./react-runtime/react/esm-index-production.js";
import { jsx as Tkb, jsxs as Ekb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ikb() {
  const e = PAp(7),
    {
      workspace: t
    } = SHe(),
    n = qi(Xs),
    i = dE(),
    r = HF(t),
    s = qmr(),
    o = F$n();
  let a, c;
  return e[0] !== n || e[1] !== s.available || e[2] !== r || e[3] !== o || e[4] !== i ? (a = () => {
    const l = () => {
        if (!s.available || !n.isAuthenticated() || !o) return;
        const p = n.getTeamId();
        i.prefetchQuery({
          queryKey: tu.list(p),
          queryFn: g => {
            const {
              signal: f
            } = g;
            return Dxp({
              getClient: r,
              teamId: p,
              signal: f
            });
          },
          staleTime: 1e4
        }), i.prefetchQuery({
          queryKey: bIt.list(void 0),
          queryFn: g => {
            const {
              signal: f
            } = g;
            return Lxp({
              getClient: r,
              signal: f
            });
          },
          staleTime: 3e5
        });
      },
      u = () => {
        kkb(), l();
      };
    l(), n.addLoginChangedListener(u);
    const h = n.onDidChangeTeamIds(u);
    return () => {
      n.removeLoginChangedListener(u), h.dispose();
    };
  }, c = [n, s.available, r, i, o], e[0] = n, e[1] = s.available, e[2] = r, e[3] = o, e[4] = i, e[5] = a, e[6] = c) : (a = e[5], c = e[6]), Ckb(a, c), null;
}
function xkb(e) {
  const t = PAp(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Tkb(Ikb, {}), t[0] = i) : i = t[0];
  let r;
  return t[1] !== n ? (r = Ekb(O$o, {
    client: BVo,
    children: [i, n]
  }), t[1] = n, t[2] = r) : r = t[2], r;
}
var Akb = W({
  "glass-automations-query-provider.react.js"() {
    "use strict";

    I(), mg(), wo(), zmr(), Ec(), L2e(), wkb(), my(), CB(), q$n(), MVo(), rQt();
  }
});
import { c as LAp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Rkb, useContext as Mkb, useEffect as NAp, useMemo as Dkb, useState as Pkb } from "./react-runtime/react/esm-index-production.js";
import { jsx as OAp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Lkb() {
  const e = LAp(4),
    t = qi(Xs),
    n = j7n(),
    [i, r] = Pkb(UVo);
  let s, o;
  return e[0] !== t || e[1] !== n ? (s = () => {
    if (n === "") return;
    let a = !1,
      c;
    const l = u => {
      const h = () => {
        a || (c = setTimeout(() => l(u + 1), Math.min(FAp * 2 ** u, BAp)));
      };
      D_p(t).then(p => {
        if (!a) {
          if (p.authId !== n) {
            h();
            return;
          }
          r({
            authId: n,
            email: p.email,
            numericId: p.numericId
          });
        }
      }, h);
    };
    return l(0), () => {
      a = !0, clearTimeout(c);
    };
  }, o = [t, n], e[0] = t, e[1] = n, e[2] = s, e[3] = o) : (s = e[2], o = e[3]), NAp(s, o), i.authId === n ? i : UVo;
}
function Nkb(e) {
  const t = LAp(5),
    {
      enabled: n,
      onSave: i
    } = e,
    r = Mkb($Vo);
  let s, o;
  return t[0] !== n || t[1] !== i || t[2] !== r ? (s = () => {
    if (!(!n || r === null)) return r(i), () => {
      r(void 0);
    };
  }, o = [n, i, r], t[0] = n, t[1] = i, t[2] = r, t[3] = s, t[4] = o) : (s = t[3], o = t[4]), NAp(s, o), null;
}
function Okb({
  workspace: e,
  setSaveHandler: t,
  children: n
}) {
  const i = Lkb(),
    r = Ou(e, LN),
    s = Ou(e, Wn),
    o = Dkb(() => ({
      account: i,
      creationSource: G7e.IDE_UI,
      githubConnect: {
        directConnectEnabled: !1,
        startGithubConnectFlow: () => Promise.resolve()
      },
      openCloudAgent: async a => {
        try {
          return await r.openComposer({
            type: "background",
            id: a
          }), !0;
        } catch {
          return !1;
        }
      },
      openCustomize: a => {
        M3h(e, a);
      },
      openPrivacyModeSettings: () => {
        s.executeCommand(cR, "general");
      },
      SaveShortcut: Nkb,
      useInlinePrivateWorker: $Ap,
      usePlatformTestPrivateWorkerState: HAp,
      useAdditionalRepositoryOptions: () => UAp
    }), [i, r, s, e]);
  return OAp($Vo.Provider, {
    value: t,
    children: OAp(oEp, {
      value: o,
      children: n
    })
  });
}
var UVo,
  FAp,
  BAp,
  UAp,
  $Ap,
  HAp,
  $Vo,
  Fkb = W({
    "ide-automations-host.react.js"() {
      "use strict";

      I(), Fx(), xo(), wi(), wo(), dpr(), V7n(), Ec(), _Ee(), JG(), Ost(), UVo = {
        authId: "",
        email: "",
        numericId: void 0
      }, FAp = 2e3, BAp = 3e4, UAp = {
        data: [],
        isLoading: !1,
        isFetching: !1,
        error: null,
        refetch: () => Promise.resolve()
      }, $Ap = ({
        privateWorkerConfig: e,
        privateWorkerCallbacks: t
      }) => {
        const {
          usePrivateWorker: n,
          requirePrivateWorkers: i,
          privateWorkerDisabledForTeam: r,
          privateWorkerName: s,
          privateWorkerWorkspacePath: o
        } = e;
        return {
          useCursordCluster: n || i,
          showControls: !1,
          showSelfHostedOption: !1,
          requirePrivateWorkers: i,
          privateWorkerDisabledForTeam: r,
          privateWorkerName: s,
          privateWorkerWorkspacePath: o,
          privateWorkers: [],
          recentPrivateWorkers: [],
          poolRepos: [],
          repoLessPools: [],
          poolReposLoading: !1,
          poolReposLoadError: !1,
          selectedPool: void 0,
          handleDisablePrivateWorker: t.onSelectCloud,
          onSelectSelfHosted: t.onSelectSelfHosted,
          handleSelectWorker: () => {},
          handleSelectPool: () => {},
          inlineLabel: void 0,
          isPrivateWorkersLoading: !1,
          isPrivateWorkersFetching: !1,
          isSpecificMachineSelected: s !== void 0 && s.trim() !== "",
          additionalReposForDropdown: []
        };
      }, HAp = ({
        privateWorkerConfig: e
      }) => ({
        useCursordCluster: e.usePrivateWorker || e.requirePrivateWorkers,
        isSpecificMachineSelected: e.privateWorkerName !== void 0 && e.privateWorkerName.trim() !== "",
        additionalReposForDropdown: []
      }), $Vo = Rkb(null);
    }
  }),
  WAp = {};
rc(WAp, {
  IdeAutomationsPanel: () => Ukb
});
import { c as GAp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Bkb } from "./react-runtime/react/esm-index-production.js";
import { jsx as Wst } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ukb(e) {
  const t = GAp(3),
    {
      workspace: n,
      setSaveHandler: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = Wst(E1n, {
    startZIndex: 10001,
    children: Wst(wEu, {
      children: Wst(xkb, {
        children: Wst(O_p, {
          children: Wst($kb, {
            setSaveHandler: i,
            workspace: n
          })
        })
      })
    })
  }), t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function $kb(e) {
  const t = GAp(11),
    {
      workspace: n,
      setSaveHandler: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    kind: "list",
    tab: "mine"
  }, t[0] = r) : r = t[0];
  const [s, o] = Bkb(r);
  let a;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (a = v => {
    o(gkb(v));
  }, t[1] = a) : a = t[1];
  const c = a;
  let l;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = v => {
    c(mkb(v));
  }, t[2] = l) : l = t[2];
  const u = l;
  let h;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = v => {
    c({
      kind: "list",
      tab: v
    });
  }, t[3] = h) : h = t[3];
  const p = h;
  let g;
  t[4] !== s || t[5] !== n ? (g = Wst("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-h8yej3 glass-2lwn1j glass-euugli glass-6ikm8r glass-10wlt62",
    children: Wst(fkb, {
      compactListTopPadding: !1,
      navigate: u,
      setListTab: p,
      updateView: c,
      view: s,
      workspace: n
    })
  }), t[4] = s, t[5] = n, t[6] = g) : g = t[6];
  let f;
  return t[7] !== i || t[8] !== g || t[9] !== n ? (f = Wst(Okb, {
    setSaveHandler: i,
    workspace: n,
    children: g
  }), t[7] = i, t[8] = g, t[9] = n, t[10] = f) : f = t[10], f;
}
var Hkb = W({
  "ide-automations-panel.react.js"() {
    "use strict";

    I(), mi(), cHo(), Skb(), Akb(), Fkb();
  }
});
I(), I();
var jAp = {};
rc(jAp, {
  BrowserClient: () => XAp,
  SEMANTIC_ATTRIBUTE_SENTRY_OP: () => r1,
  SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN: () => VC,
  SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE: () => yKe,
  SEMANTIC_ATTRIBUTE_SENTRY_SOURCE: () => JL,
  Scope: () => TCe,
  addBreadcrumb: () => v5,
  addEventProcessor: () => O_i,
  addIntegration: () => xmt,
  breadcrumbsIntegration: () => QAp,
  browserApiErrorsIntegration: () => JAp,
  browserProfilingIntegration: () => jRp,
  browserSessionIntegration: () => tRp,
  browserTracingIntegration: () => JCb,
  captureConsoleIntegration: () => Z_i,
  captureEvent: () => Zle,
  captureException: () => Jm,
  captureFeedback: () => ubi,
  captureMessage: () => Efe,
  captureSession: () => Imt,
  chromeStackLineParser: () => zVo,
  consoleLoggingIntegration: () => dbi,
  contextLinesIntegration: () => ACb,
  createConsolaReporter: () => $Jr,
  createTransport: () => GOt,
  createUserFeedbackEnvelope: () => wwb,
  dedupeIntegration: () => Mmt,
  defaultRequestInstrumentationOptions: () => ZVo,
  defaultStackParser: () => KRp,
  endSession: () => Yfn,
  eventFiltersIntegration: () => qOt,
  eventFromException: () => KAp,
  eventFromMessage: () => YAp,
  eventLoopBlockIntegration: () => O0b,
  exceptionFromError: () => cgr,
  extraErrorDataIntegration: () => Q_i,
  featureFlagsIntegration: () => rbi,
  forceLoad: () => oCb,
  functionToStringIntegration: () => Rmt,
  getActiveSpan: () => bM,
  getClient: () => Gu,
  getCurrentScope: () => tv,
  getDefaultIntegrations: () => YRp,
  getGlobalScope: () => Dre,
  getIsolationScope: () => fx,
  getRootSpan: () => _M,
  getSpanDescendants: () => ymt,
  getTraceData: () => Amt,
  globalHandlersIntegration: () => nRp,
  graphqlClientIntegration: () => FCb,
  httpClientIntegration: () => gCb,
  httpContextIntegration: () => aRp,
  inboundFiltersIntegration: () => zOt,
  init: () => XRp,
  instrumentOutgoingRequests: () => kRp,
  instrumentSupabaseClient: () => nvn,
  isEnabled: () => N_i,
  isInitialized: () => MQr,
  lastEventId: () => Kfn,
  linkedErrorsIntegration: () => KVo,
  logger: () => VAp,
  makeRendererTransport: () => zRp,
  moduleMetadataIntegration: () => K_i,
  onLoad: () => aCb,
  parameterize: () => j_i,
  registerWebWorker: () => P0b,
  reportPageLoaded: () => n0b,
  reportingObserverIntegration: () => hCb,
  scopeToMainIntegration: () => qRp,
  setActiveSpanInBrowser: () => i0b,
  setContext: () => L_i,
  setCurrentClient: () => B_i,
  setExtra: () => EQr,
  setExtras: () => TQr,
  setTag: () => zfn,
  setTags: () => IQr,
  setUser: () => xQr,
  showReportDialog: () => cCb,
  spanToJSON: () => nv,
  spanToTraceHeader: () => b_i,
  spotlightBrowserIntegration: () => cRp,
  startBrowserTracingNavigationSpan: () => ERp,
  startBrowserTracingPageLoadSpan: () => TRp,
  startSession: () => Emt,
  supabaseIntegration: () => tbi,
  thirdPartyErrorFilterIntegration: () => ibi,
  updateSpanName: () => KZr,
  webWorkerIntegration: () => M0b,
  withIsolationScope: () => LOt,
  withScope: () => f5,
  zodErrorsIntegration: () => nbi
}), I();
var VAp = {};
rc(VAp, {
  debug: () => qkb,
  error: () => Ykb,
  fatal: () => Xkb,
  fmt: () => V_i,
  info: () => zkb,
  trace: () => Vkb,
  warn: () => Kkb
}), I(), Xu(), I(), Xu(), I();
function Wkb(e) {
  return {
    createUrl: t => `${e}://${t}/sentry_key`,
    urlMatches: function (t, n) {
      return t.startsWith(this.createUrl(n));
    },
    createKey: t => `${e}.${t}`,
    namespace: e
  };
}
var Gkb = "sentry-electron-renderer-id";
function jkb(e) {
  const t = Wkb(e);
  if (window.__SENTRY_IPC__?.[t.namespace]) return window.__SENTRY_IPC__[t.namespace];
  {
    Jr.log("IPC was not configured in preload script, falling back to custom protocol and fetch");
    const n = window.__SENTRY_RENDERER_ID__ = gx(),
      i = {
        [Gkb]: n
      };
    return {
      sendRendererStart: () => {
        fetch(t.createUrl("start"), {
          method: "POST",
          body: "",
          headers: i
        }).catch(() => {
          console.error(`Sentry SDK failed to establish connection with the Electron main process.
  - Ensure you have initialized the SDK in the main process
  - If your renderers use custom sessions, be sure to set 'getSessions' in the main process options
  - If you are bundling your main process code and using Electron < v5, you'll need to manually configure a preload script`);
        });
      },
      sendScope: r => {
        fetch(t.createUrl("scope"), {
          method: "POST",
          body: r,
          headers: i
        }).catch(() => {});
      },
      sendEnvelope: r => {
        fetch(t.createUrl("envelope"), {
          method: "POST",
          body: r,
          headers: i
        }).catch(() => {});
      },
      sendStatus: r => {
        fetch(t.createUrl("status"), {
          method: "POST",
          body: JSON.stringify({
            status: r
          }),
          headers: i
        }).catch(() => {});
      },
      sendStructuredLog: r => {
        fetch(t.createUrl("structured-log"), {
          method: "POST",
          body: JSON.stringify(r),
          headers: i
        }).catch(() => {});
      }
    };
  }
}
var ogr;
function agr(e = Gu()) {
  if (!e) throw new Error("Could not find client, make sure to call Sentry.init before getIPC");
  ogr || (ogr = new WeakMap());
  const t = ogr.get(e);
  if (t) return t;
  const n = e.getOptions().ipcNamespace,
    i = jkb(n);
  return ogr.set(e, i), i.sendRendererStart(), i;
}
Xu();
function mQt(e, t, n, i) {
  const r = Gu();
  WOt({
    level: e,
    message: t,
    attributes: n,
    severityNumber: i
  }, tv(), (s, o) => agr(r).sendStructuredLog(o));
}
function Vkb(e, t) {
  mQt("trace", e, t);
}
function qkb(e, t) {
  mQt("debug", e, t);
}
function zkb(e, t) {
  mQt("info", e, t);
}
function Kkb(e, t) {
  mQt("warn", e, t);
}
function Ykb(e, t) {
  mQt("error", e, t);
}
function Xkb(e, t) {
  mQt("fatal", e, t);
}
I(), I(), Xu(), Xu(), I(), Xu();
var JS = Og,
  HVo = 0;
function qAp() {
  return HVo > 0;
}
function Zkb() {
  HVo++, setTimeout(() => {
    HVo--;
  });
}
function gQt(e, t = {}) {
  function n(r) {
    return typeof r == "function";
  }
  if (!n(e)) return e;
  try {
    const r = e.__sentry_wrapped__;
    if (r) return typeof r == "function" ? r : e;
    if (ROt(e)) return e;
  } catch {
    return e;
  }
  const i = function (...r) {
    try {
      const s = r.map(o => gQt(o, t));
      return e.apply(this, s);
    } catch (s) {
      throw Zkb(), f5(o => {
        o.addEventProcessor(a => (t.mechanism && (vKe(a, void 0, void 0), IW(a, t.mechanism)), a.extra = {
          ...a.extra,
          arguments: r
        }, a)), Jm(s);
      }), s;
    }
  };
  try {
    for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && (i[r] = e[r]);
  } catch {}
  l_i(i, e), EW(e, "__sentry_wrapped__", i);
  try {
    Object.getOwnPropertyDescriptor(i, "name").configurable && Object.defineProperty(i, "name", {
      get() {
        return e.name;
      }
    });
  } catch {}
  return i;
}