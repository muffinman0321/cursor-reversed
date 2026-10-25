function MWI(t) {
  const e = siu(67),
    {
      workspace: n,
      compactListTopPadding: i,
      view: r,
      navigate: s,
      updateView: o,
      setListTab: a,
      onAutomationRunOpened: l
    } = t,
    c = W7b(),
    u = miu();
  if (c) {
    let d;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = WR(Rfe, {
      children: WR(pUI, {})
    }), e[0] = d) : d = e[0], d;
  }
  if (u.isPrivacyModeLoading) {
    let d;
    return e[1] === Symbol.for("react.memo_cache_sentinel") ? (d = WR(q7b, {}), e[1] = d) : d = e[1], d;
  }
  if (u.isLegacyPrivacyMode) {
    let d;
    return e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = WR(Rfe, {
      children: WR(Yiu, {})
    }), e[2] = d) : d = e[2], d;
  }
  switch (r.kind) {
    case "local-list":
    case "local-runs":
    case "local-task":
    case "list":
    case "evals-list":
    case "templates":
      {
        const d = i ? "cloud-subpanel" : "page";
        let h, p;
        e[3] !== o ? (h = () => {
          o({
            kind: "evals-new"
          });
        }, p = b => {
          o({
            kind: "evals-settings",
            definitionId: b
          });
        }, e[3] = o, e[4] = h, e[5] = p) : (h = e[4], p = e[5]);
        const f = r.kind === "list" ? r.tab : r.kind === "evals-list" ? "evals" : "mine",
          g = i ? "compact" : "default";
        let _;
        return e[6] !== a || e[7] !== d || e[8] !== h || e[9] !== p || e[10] !== f || e[11] !== g || e[12] !== n ? (_ = WR(Rfe, {
          children: WR(zUb, {
            headerVariant: d,
            onCreateEval: h,
            onSelectEval: p,
            onTabChange: a,
            tab: f,
            topPadding: g,
            workspace: n
          })
        }), e[6] = a, e[7] = d, e[8] = h, e[9] = p, e[10] = f, e[11] = g, e[12] = n, e[13] = _) : _ = e[13], _;
      }
    case "new":
      {
        let d;
        return e[14] !== s || e[15] !== r.prefillKey || e[16] !== r.prefillWorkflowDataJson || e[17] !== r.templateId || e[18] !== n ? (d = WR(Rfe, {
          children: WR(DWI, {
            navigate: s,
            prefillKey: r.prefillKey,
            prefillWorkflowDataJson: r.prefillWorkflowDataJson,
            templateId: r.templateId,
            workspace: n
          })
        }), e[14] = s, e[15] = r.prefillKey, e[16] = r.prefillWorkflowDataJson, e[17] = r.templateId, e[18] = n, e[19] = d) : d = e[19], d;
      }
    case "edit":
    case "view":
      {
        let d;
        return e[20] !== s || e[21] !== r.automationId || e[22] !== n ? (d = WR(Rfe, {
          children: WR(LWI, {
            automationId: r.automationId,
            navigate: s,
            workspace: n
          })
        }), e[20] = s, e[21] = r.automationId, e[22] = n, e[23] = d) : d = e[23], d;
      }
    case "all-runs":
      {
        const d = `${r.automationId ?? "all"}:${r.runFilter ?? "all"}`;
        let h;
        return e[24] !== s || e[25] !== l || e[26] !== d || e[27] !== r.automationId || e[28] !== r.runFilter || e[29] !== n ? (h = WR(Rfe, {
          children: WR(m4I, {
            automationId: r.automationId,
            initialRunFilter: r.runFilter,
            navigate: s,
            onAutomationRunOpened: l,
            workspace: n
          }, d)
        }), e[24] = s, e[25] = l, e[26] = d, e[27] = r.automationId, e[28] = r.runFilter, e[29] = n, e[30] = h) : h = e[30], h;
      }
    case "automation-runs":
      {
        let d;
        return e[31] !== s || e[32] !== l || e[33] !== r.automationId || e[34] !== n ? (d = WR(Rfe, {
          children: WR(j4I, {
            automationId: r.automationId,
            navigate: s,
            onAutomationRunOpened: l,
            workspace: n
          }, r.automationId)
        }), e[31] = s, e[32] = l, e[33] = r.automationId, e[34] = n, e[35] = d) : d = e[35], d;
      }
    case "evals-new":
      {
        let d, h;
        e[36] !== o ? (d = () => {
          o(tru());
        }, h = f => {
          o({
            kind: "evals-settings",
            definitionId: f
          });
        }, e[36] = o, e[37] = d, e[38] = h) : (d = e[37], h = e[38]);
        let p;
        return e[39] !== d || e[40] !== h || e[41] !== n ? (p = WR(Rfe, {
          children: WR(cWI, {
            onBack: d,
            onCreated: h,
            workspace: n
          })
        }), e[39] = d, e[40] = h, e[41] = n, e[42] = p) : p = e[42], p;
      }
    case "evals-settings":
      {
        let d;
        e[43] !== o || e[44] !== r.definitionId ? (d = () => {
          o({
            kind: "evals-runs",
            definitionId: r.definitionId
          });
        }, e[43] = o, e[44] = r.definitionId, e[45] = d) : d = e[45];
        let h;
        return e[46] !== d || e[47] !== r.definitionId || e[48] !== n ? (h = WR(Rfe, {
          children: WR(EWI, {
            definitionId: r.definitionId,
            onOpenRuns: d,
            workspace: n
          }, r.definitionId)
        }), e[46] = d, e[47] = r.definitionId, e[48] = n, e[49] = h) : h = e[49], h;
      }
    case "evals-runs":
      {
        let d;
        e[50] !== o || e[51] !== r.definitionId ? (d = () => {
          o({
            kind: "evals-settings",
            definitionId: r.definitionId
          });
        }, e[50] = o, e[51] = r.definitionId, e[52] = d) : d = e[52];
        let h;
        return e[53] !== d || e[54] !== r.definitionId || e[55] !== n ? (h = WR(Rfe, {
          children: WR(gWI, {
            definitionId: r.definitionId,
            onOpenSettings: d,
            workspace: n
          }, r.definitionId)
        }), e[53] = d, e[54] = r.definitionId, e[55] = n, e[56] = h) : h = e[56], h;
      }
    default:
      {
        const d = i ? "cloud-subpanel" : "page";
        let h, p;
        e[57] !== o ? (h = () => {
          o({
            kind: "evals-new"
          });
        }, p = _ => {
          o({
            kind: "evals-settings",
            definitionId: _
          });
        }, e[57] = o, e[58] = h, e[59] = p) : (h = e[58], p = e[59]);
        const f = i ? "compact" : "default";
        let g;
        return e[60] !== a || e[61] !== d || e[62] !== h || e[63] !== p || e[64] !== f || e[65] !== n ? (g = WR(Rfe, {
          children: WR(zUb, {
            headerVariant: d,
            onCreateEval: h,
            onSelectEval: p,
            onTabChange: a,
            tab: "mine",
            topPadding: f,
            workspace: n
          })
        }), e[60] = a, e[61] = d, e[62] = h, e[63] = p, e[64] = f, e[65] = n, e[66] = g) : g = e[66], g;
      }
  }
}
var teo = null;
function DWI({
  workspace: t,
  templateId: e,
  prefillKey: n,
  prefillWorkflowDataJson: i,
  navigate: r
}) {
  const s = pFI(),
    o = hFI("automations_validate_on_enable"),
    {
      toast: a
    } = s,
    l = Qe(ts),
    c = l.getTeamId(),
    u = yZi({
      teamId: c,
      enabled: c != null
    }),
    d = vFI(fFI(z => {
      const K = l.onDidPotentiallyChangePrivacyMode(() => z());
      return () => K.dispose();
    }, [l]), () => l.granularPrivacyModeRawEnum(), () => l.granularPrivacyModeRawEnum()),
    h = Viu(t),
    p = gFI(!1),
    f = e !== void 0 && e.trim() !== "" ? e : void 0,
    g = RJs(() => Z6I(n, i), [n, i]),
    _ = XJs(),
    b = f !== void 0 && _.has(f),
    y = wUb(t, b ? null : f ?? null),
    S = b ? null : y.data,
    k = b ? !1 : y.isPending,
    w = RJs(() => S == null ? null : njI(S), [S]),
    I = (g.status === "ok" ? g.data : null) ?? w,
    A = f !== void 0 && k,
    P = f !== void 0 && !k && (S == null || w === null),
    M = g.status === "missing" || g.status === "invalid",
    N = P || M,
    O = n !== void 0 || i !== void 0,
    U = c == null ? "private" : u.data?.defaultAutomationScope ?? (u.isLoading ? void 0 : "team_visible"),
    j = RJs(() => f !== void 0 || O ? mFI(I, U) : U === void 0 ? null : v7b({
      scope: U
    }), [f, O, I, U]),
    $ = RJs(() => {
      const z = f !== void 0 || O ? I : v7b();
      return z === null ? void 0 : k7b(z);
    }, [f, O, I]),
    H = o && d !== uu.NO_STORAGE && d !== uu.UNSPECIFIED && !A && !N,
    W = H && j !== null;
  return _7b(() => {
    n === void 0 || n === "" || CJs().removeItem(n);
  }, [n]), _7b(() => {
    if (!W || p.current || j === null) return;
    p.current = !0;
    const z = G => {
      r(G !== null ? {
        kind: "edit",
        automationId: G.automationId
      } : "list");
    };
    if (teo !== null) {
      teo.then(z);
      return;
    }
    const K = (async () => {
      try {
        return await w7b({
          workflowDraft: j,
          options: {
            enabled: !1,
            suppressSuccessToast: !0
          },
          teamId: c,
          createMutation: h,
          toast: a
        });
      } catch {
        return a.error("Failed to create automation"), null;
      } finally {
        teo = null;
      }
    })();
    teo = K, K.then(z);
  }, [W, j, h, r, c, a]), A || H ? WR(z7b, {
    breadcrumbLabel: H ? $ ?? "" : "",
    navigate: r
  }) : WR(Rfe, {
    children: WR(oUb, {
      editingAgent: null,
      navigate: r,
      prefillParseError: N,
      prefillWorkflowData: I,
      workspace: t
    })
  });
}
function NWI(t) {
  return t === void 0 ? "" : t === "" ? "Untitled Automation" : t;
}
function LWI(t) {
  const e = siu(22),
    {
      workspace: n,
      automationId: i,
      navigate: r
    } = t,
    {
      data: s,
      isLoading: o,
      error: a,
      refetch: l
    } = fiu(n, i),
    c = XHI(i);
  let u;
  e: {
    if (s?.kind !== "full") {
      u = null;
      break e;
    }
    let p;
    e[0] !== s.workflow ? (p = y7b(s.workflow), e[0] = s.workflow, e[1] = p) : p = e[1];
    const f = p;
    u = f.access === "full" ? f : null;
  }
  const d = u;
  if (o) {
    let p;
    e[2] !== c ? (p = NWI(c), e[2] = c, e[3] = p) : p = e[3];
    let f;
    return e[4] !== r || e[5] !== p ? (f = WR(z7b, {
      breadcrumbLabel: p,
      navigate: r
    }), e[4] = r, e[5] = p, e[6] = f) : f = e[6], f;
  }
  if (s?.kind === "restricted") {
    let p;
    return e[7] !== s.summary || e[8] !== r ? (p = WR(H4I, {
      automation: s.summary,
      navigate: r
    }), e[7] = s.summary, e[8] = r, e[9] = p) : p = e[9], p;
  }
  if (a !== null && U7b(a)) {
    let p;
    return e[10] === Symbol.for("react.memo_cache_sentinel") ? (p = WR(Rfe, {
      children: WR(Yiu, {})
    }), e[10] = p) : p = e[10], p;
  }
  if (a !== null || d === null) {
    let p;
    e[11] !== r ? (p = () => r("list"), e[11] = r, e[12] = p) : p = e[12];
    let f;
    e[13] !== l ? (f = () => {
      l();
    }, e[13] = l, e[14] = f) : f = e[14];
    let g;
    return e[15] !== p || e[16] !== f ? (g = WR(W4I, {
      message: "Unable to load this automation.",
      onBack: p,
      onRetry: f
    }), e[15] = p, e[16] = f, e[17] = g) : g = e[17], g;
  }
  let h;
  return e[18] !== d || e[19] !== r || e[20] !== n ? (h = WR(Rfe, {
    children: WR(oUb, {
      editingAgent: d,
      navigate: r,
      workspace: n
    })
  }), e[18] = d, e[19] = r, e[20] = n, e[21] = h) : h = e[21], h;
}
E(), AP(), zbe(), iDt();
import { c as JUb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as OWI } from "./react-runtime/react/esm-index-production.js";
Av(), k1(), bYe(), pu(), HM(), e7e(), Yn(), Dp(), Dw(), aYe(), E(), _a(), pu(), Yn(), zWi(), QPt(), yUi(), htn(), BX();
import { c as ejb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as FWI } from "./workbench.anysphere-ui-automations.js";
import { useEffect as BWI, useRef as UWI, useSyncExternalStore as jWI } from "./react-runtime/react/esm-index-production.js";
var IZi = "private-worker-",
  $WI = [],
  HWI = [],
  WWI = [],
  GWI = [],
  tjb = [];
function njb(t) {
  const e = t?.trim() ?? "";
  return e.length === 0 ? "/workspace" : e.replace(/\/+$/, "");
}
function qWI(t) {
  return {
    workerId: t.workerId,
    repoOwner: t.repoOwner,
    repoName: t.repoName,
    repoUrl: t.repoUrl,
    workspaceRootPath: njb(t.workspaceRootPath),
    connectedAtMs: t.connectedAtMs,
    userId: t.userId,
    teamId: t.teamId,
    serviceAccountId: t.serviceAccountId,
    isInUse: t.isInUse,
    activeBcId: t.activeBcId,
    labels: t.labels,
    displayName: t.displayName
  };
}
function zWI(t) {
  const e = new Map();
  for (const n of [...t].sort((i, r) => i.workerId.localeCompare(r.workerId))) {
    const i = n.repoOwner.trim(),
      r = n.repoName.trim();
    if (i.length === 0 || r.length === 0) continue;
    const s = `${i.toLowerCase()}/${r.toLowerCase()}`;
    e.has(s) || e.set(s, n);
  }
  return [...e.values()].map(n => {
    const i = n.repoOwner.trim(),
      r = n.repoName.trim();
    return {
      owner: i,
      name: r,
      htmlUrl: aLo({
        repoOwner: i,
        repoName: r,
        repoUrl: n.repoUrl
      }),
      repoNodeId: `${IZi}${n.workerId}`,
      installationId: "0",
      archived: !1
    };
  });
}
function VWI(t) {
  const [e, ...n] = t.repoLabel.split("/"),
    i = n.join("/");
  if (!(!e || !i)) return {
    owner: e,
    name: i,
    htmlUrl: t.repoUrl,
    repoNodeId: `${IZi}pool:${e}/${i}`,
    installationId: "0",
    archived: !1
  };
}
function KWI(t) {
  if (t.showControls) return t.privateWorkerName !== void 0 ? t.privateWorkerName : t.privateWorkerPoolName !== void 0 ? `Pool: ${t.privateWorkerPoolName}` : t.privateWorkerDisabledForTeam ? "Self-hosted" : t.useCursordCluster ? "Pool" : "Cursor Cloud";
}
function YWI() {
  const t = ejb(6),
    e = Qe(Kin);
  let n;
  t[0] !== e ? (n = s => {
    const o = e.onDidChangeRecentPrivateWorkers(s);
    return () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  let i;
  t[2] !== e ? (i = () => e.getRecentPrivateWorkers(), t[2] = e, t[3] = i) : i = t[3];
  let r;
  return t[4] !== e ? (r = () => e.getRecentPrivateWorkers(), t[4] = e, t[5] = r) : r = t[5], jWI(n, i, r);
}
function XWI(t) {
  const e = ejb(61),
    {
      workflowGitRepo: n,
      workflowGitBranch: i,
      onWorkflowGitRepoChange: r,
      onWorkflowGitBranchChange: s,
      privateWorkerConfig: o,
      privateWorkerCallbacks: a,
      readOnlyWorker: l,
      forceLoadPrivateWorkers: c
    } = t,
    u = c === void 0 ? !1 : c,
    {
      usePrivateWorker: d,
      privateWorkerName: h,
      privateWorkerWorkspacePath: p,
      privateWorkerPoolName: f,
      privateWorkerPoolRepoLabel: g,
      showControls: _,
      showSelfHostedOption: b,
      requirePrivateWorkers: y,
      privateWorkerDisabledForTeam: S
    } = o,
    {
      onSelectCloud: k,
      onSelectSelfHosted: w,
      onSelectWorker: T,
      onSelectPool: I
    } = a,
    A = FWI(),
    P = Qe(Kin),
    M = YWI(),
    N = XPt(),
    O = _l("skip_github_app_for_private_worker"),
    U = UWI(null),
    j = d || y,
    $ = b && !S,
    H = !l && $ && (_ || j || N.shouldLoadPrivateWorkers || u),
    {
      workers: W,
      isLoading: z
    } = dtn(H);
  let K;
  e[0] !== W ? (K = W.map(qWI), e[0] = W, e[1] = K) : K = e[1];
  const G = K;
  let Y;
  e[2] !== $ || e[3] !== H ? (Y = {
    instanceMenuOpen: H,
    selfHostedAvailable: $
  }, e[2] = $, e[3] = H, e[4] = Y) : Y = e[4];
  const {
    repos: Q,
    repoLessPools: X,
    isLoading: ee,
    loadError: te
  } = Pu_(Y);
  let ie, re;
  e[5] !== i || e[6] !== n ? (ie = () => {
    n?.repoNodeId?.startsWith(IZi) !== !0 && (U.current = {
      repo: n,
      branch: i
    });
  }, re = [i, n], e[5] = i, e[6] = n, e[7] = ie, e[8] = re) : (ie = e[7], re = e[8]), BWI(ie, re);
  let se;
  e[9] !== k || e[10] !== s || e[11] !== r || e[12] !== n?.repoNodeId ? (se = () => {
    if (k(), n?.repoNodeId?.startsWith(IZi) === !0 && r !== void 0) {
      const Pe = U.current;
      r(Pe?.repo), s?.(Pe?.branch ?? "");
    }
  }, e[9] = k, e[10] = s, e[11] = r, e[12] = n?.repoNodeId, e[13] = se) : se = e[13], n?.repoNodeId;
  const oe = se;
  let le;
  e[14] !== T || e[15] !== s || e[16] !== r || e[17] !== P ? (le = Pe => {
    if (r === void 0 || s === void 0) return;
    const Oe = {
      owner: Pe.repoOwner,
      name: Pe.repoName,
      htmlUrl: aLo(Pe),
      repoNodeId: `${IZi}${Pe.workerId}`,
      installationId: "0",
      archived: !1
    };
    r(Oe), s(""), T(mOi(Pe), njb(Pe.workspaceRootPath)), P.addRecentPrivateWorker(mBe(Pe));
  }, e[14] = T, e[15] = s, e[16] = r, e[17] = P, e[18] = le) : le = e[18];
  const ce = le;
  let ae;
  e[19] !== I || e[20] !== s || e[21] !== r || e[22] !== A.toast ? (ae = Pe => {
    if (r === void 0 || s === void 0) return;
    if (Pe.repoLabel === "") {
      r(void 0), s(""), I?.({
        repoUrl: "",
        repoDisplayName: "",
        repoLabel: "",
        poolName: Pe.poolName
      });
      return;
    }
    const Oe = VWI(Pe);
    if (Oe === void 0) {
      A.toast.error(`Could not select pool: worker repo label "${Pe.repoLabel}" is not in owner/name format.`);
      return;
    }
    r(Oe), s(""), I?.(Pe);
  }, e[19] = I, e[20] = s, e[21] = r, e[22] = A.toast, e[23] = ae) : ae = e[23];
  const de = ae,
    ue = $ ? G : $WI,
    pe = $ ? M : HWI,
    me = $ ? Q : WWI,
    fe = $ ? X : GWI,
    be = ue.length > 0 || pe.length > 0,
    ge = _ || be || S,
    _e = ge && $;
  let Ee;
  e[24] !== h ? (Ee = h !== void 0 && h.trim() !== "", e[24] = h, e[25] = Ee) : Ee = e[25];
  const ye = Ee;
  let Te;
  e[26] !== f || e[27] !== g ? (Te = f !== void 0 && g !== void 0 ? {
    repoLabel: g,
    poolName: f
  } : void 0, e[26] = f, e[27] = g, e[28] = Te) : Te = e[28];
  const Ce = Te,
    De = H && (j || A.integrationAuth.githubConnected === !1 && O);
  let Re;
  e[29] !== De || e[30] !== ue ? (Re = De ? zWI(ue) : tjb, e[29] = De, e[30] = ue, e[31] = Re) : Re = e[31];
  const Me = Re;
  let Fe;
  e[32] !== ge || e[33] !== S || e[34] !== h || e[35] !== f || e[36] !== j ? (Fe = KWI({
    showControls: ge,
    privateWorkerDisabledForTeam: S,
    privateWorkerName: h,
    privateWorkerPoolName: f,
    useCursordCluster: j
  }), e[32] = ge, e[33] = S, e[34] = h, e[35] = f, e[36] = j, e[37] = Fe) : Fe = e[37];
  const we = Fe,
    $e = $ && H ? ee : !1,
    Le = $ && H ? te : !1,
    qe = $ && z;
  let Ue;
  return e[38] !== Me || e[39] !== ge || e[40] !== _e || e[41] !== oe || e[42] !== de || e[43] !== ce || e[44] !== we || e[45] !== ye || e[46] !== w || e[47] !== S || e[48] !== h || e[49] !== p || e[50] !== y || e[51] !== Ce || e[52] !== $e || e[53] !== Le || e[54] !== qe || e[55] !== j || e[56] !== me || e[57] !== ue || e[58] !== pe || e[59] !== fe ? (Ue = {
    useCursordCluster: j,
    showControls: ge,
    showSelfHostedOption: _e,
    requirePrivateWorkers: y,
    privateWorkerDisabledForTeam: S,
    privateWorkerName: h,
    privateWorkerWorkspacePath: p,
    privateWorkers: ue,
    recentPrivateWorkers: pe,
    poolRepos: me,
    repoLessPools: fe,
    poolReposLoading: $e,
    poolReposLoadError: Le,
    selectedPool: Ce,
    handleDisablePrivateWorker: oe,
    onSelectSelfHosted: w,
    handleSelectWorker: ce,
    handleSelectPool: de,
    inlineLabel: we,
    isPrivateWorkersLoading: qe,
    isPrivateWorkersFetching: !1,
    isSpecificMachineSelected: ye,
    additionalReposForDropdown: Me
  }, e[38] = Me, e[39] = ge, e[40] = _e, e[41] = oe, e[42] = de, e[43] = ce, e[44] = we, e[45] = ye, e[46] = w, e[47] = S, e[48] = h, e[49] = p, e[50] = y, e[51] = Ce, e[52] = $e, e[53] = Le, e[54] = qe, e[55] = j, e[56] = me, e[57] = ue, e[58] = pe, e[59] = fe, e[60] = Ue) : Ue = e[60], Ue;
}
var QWI = ({
  privateWorkerConfig: t
}) => ({
  useCursordCluster: t.usePrivateWorker || t.requirePrivateWorkers,
  isSpecificMachineSelected: t.privateWorkerName !== void 0 && t.privateWorkerName.trim() !== "",
  additionalReposForDropdown: tjb
});
E();
import { c as ijb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { buildOriginRepoPickerRow as ZWI } from "./workbench.anysphere-ui-automations.js";
import { useEffect as JWI } from "./react-runtime/react/esm-index-production.js";
zYe();
var eGI = [];
function tGI(t) {
  const e = ijb(19);
  let n;
  e[0] !== t.enabled || e[1] !== t.search ? (n = {
    enabled: t.enabled,
    search: t.search
  }, e[0] = t.enabled, e[1] = t.search, e[2] = n) : n = e[2];
  const i = vc_(n),
    r = i.fetchNextPage,
    s = t.search ?? "";
  let o;
  e[3] !== i.canFetchNextPage || e[4] !== i.loadedPageCount || e[5] !== s ? (o = b_c({
    search: s,
    canFetchNextPage: i.canFetchNextPage,
    loadedPageCount: i.loadedPageCount
  }), e[3] = i.canFetchNextPage, e[4] = i.loadedPageCount, e[5] = s, e[6] = o) : o = e[6];
  const a = o;
  let l, c;
  e[7] !== r || e[8] !== a ? (l = () => {
    a && r();
  }, c = [r, a], e[7] = r, e[8] = a, e[9] = l, e[10] = c) : (l = e[9], c = e[10]), JWI(l, c);
  let u;
  e[11] !== i.data ? (u = i.data.length === 0 ? eGI : i.data.map(nGI), e[11] = i.data, e[12] = u) : u = e[12];
  const d = u;
  let h;
  return e[13] !== d || e[14] !== i.error || e[15] !== i.isFetching || e[16] !== i.isLoading || e[17] !== i.refetch ? (h = {
    data: d,
    isLoading: i.isLoading,
    isFetching: i.isFetching,
    error: i.error,
    refetch: i.refetch
  }, e[13] = d, e[14] = i.error, e[15] = i.isFetching, e[16] = i.isLoading, e[17] = i.refetch, e[18] = h) : h = e[18], h;
}
function nGI(t) {
  return {
    repo: ZWI(t.owner, t.name),
    mirrorGithubNodeId: t.mirrorGithubNodeId,
    mirrorSourceForge: t.mirrorSourceForge
  };
}
function iGI(t) {
  const e = ijb(5),
    n = tGI(t);
  let i;
  e[0] !== n.data ? (i = n.data?.map(GFI), e[0] = n.data, e[1] = i) : i = e[1];
  const r = i;
  let s;
  return e[2] !== r || e[3] !== n ? (s = TZi(n, r), e[2] = r, e[3] = n, e[4] = s) : s = e[4], s;
}
gF_();
import { jsx as rGI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sGI(t) {
  const e = JUb(2),
    {
      enabled: n,
      onSave: i
    } = t;
  vEe(vRl, n);
  let r;
  return e[0] !== n ? (r = {
    enabled: n
  }, e[0] = n, e[1] = r) : r = e[1], du("automationsSaveRequested", i, r), null;
}
function oGI({
  workspace: t,
  children: e
}) {
  const {
      authId: n,
      email: i,
      numericId: r
    } = fN(),
    s = Qe(hEe),
    o = _l(T2t),
    a = Qe(ll),
    l = ji(t, iu),
    c = JBe(),
    u = OWI(() => ({
      account: {
        authId: n,
        email: i,
        numericId: r
      },
      creationSource: Hat.GLASS_UI,
      githubConnect: {
        directConnectEnabled: o,
        startGithubConnectFlow: d => s.startGithubConnectFlow(d)
      },
      openCloudAgent: async d => (await fF_(l, d)) !== void 0,
      openCustomize: d => {
        zds(a, d);
      },
      openPrivacyModeSettings: () => {
        c({
          openTab: "general",
          scrollToSettingsLabelFullText: "Privacy Mode"
        });
      },
      SaveShortcut: sGI,
      useInlinePrivateWorker: XWI,
      usePlatformTestPrivateWorkerState: QWI,
      useAdditionalRepositoryOptions: iGI
    }), [n, a, l, o, i, s, r, c]);
  return rGI(pF_, {
    value: u,
    children: e
  });
}
function aGI(t) {
  const e = JUb(10),
    {
      view: n,
      navigate: i,
      updateView: r,
      prettyDialogService: s
    } = t;
  let o;
  e[0] !== n ? (o = ZUb(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  vEe(KDi, a);
  let l;
  e[2] !== a || e[3] !== i || e[4] !== s || e[5] !== r || e[6] !== n ? (l = async () => {
    if (a && !(eru(n) && !(await $8e(s)))) {
      if (RWI(n)) {
        r(tru());
        return;
      }
      i("list");
    }
  }, e[2] = a, e[3] = i, e[4] = s, e[5] = r, e[6] = n, e[7] = l) : l = e[7];
  const c = l;
  let u;
  return e[8] !== a ? (u = {
    enabled: a
  }, e[8] = a, e[9] = u) : u = e[9], du("automationsBackRequested", c, u), null;
}
import { jsx as ZQe, jsxs as mHn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lGI({
  canShowScheduledPanel: t,
  cloudEnabled: e,
  panelKind: n,
  scheduledPanelEnabled: i
}) {
  return n === "cloud" && !e && i ? "scheduled" : n === "scheduled" && !t && e ? "cloud" : n;
}
var nru = {
    kind: "list",
    tab: "mine"
  },
  neo = "cloud";
function cGI(t) {
  const e = zOI(80),
    {
      workspace: n,
      toolbarPortalTargets: i,
      onAutomationRunOpened: r
    } = t,
    s = ENt().available,
    o = _l(lMe),
    a = yb(ehs, s && o),
    l = o && (!s || a),
    c = s && o && a;
  let u;
  e[0] !== s || e[1] !== l ? (u = () => {
    const Ce = neo === "scheduled" && l ? "scheduled" : s ? "cloud" : "scheduled";
    return neo = Ce, Ce;
  }, e[0] = s, e[1] = l, e[2] = u) : u = e[2];
  const [d, h] = hZi(u),
    p = Qe(SEe),
    f = Qe(r0);
  vEe(gRl, !0);
  const [g, _] = hZi(dGI),
    [b, y] = hZi(),
    [S, k] = hZi(!1),
    w = l || o && S,
    T = KOI(g),
    [I, A] = hZi(0);
  let P;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (P = Ce => {
    neo = Ce, h(Ce);
  }, e[3] = P) : P = e[3];
  const M = P;
  let N;
  e[4] !== p ? (N = (Ce, De) => {
    const Re = AWI(Ce);
    nru = Re, T.current = Re, _(Re), De?.recordNavigation !== !1 && p.pushAutomationsStep(Re);
  }, e[4] = p, e[5] = N) : N = e[5];
  const O = N;
  let U;
  e[6] !== O ? (U = Ce => {
    Ce === "cloud" && (y(void 0), k(!1)), M(Ce), O(Ce === "scheduled" ? {
      kind: "local-list"
    } : {
      kind: "list",
      tab: "mine"
    }, {
      recordNavigation: !1
    });
  }, e[6] = O, e[7] = U) : U = e[7];
  const j = U;
  let $;
  e[8] !== d || e[9] !== f || e[10] !== j ? ($ = async Ce => {
    Ce !== d && ((d === "scheduled" || d === "cloud" && eru(T.current)) && !(await $8e(f)) || j(Ce));
  }, e[8] = d, e[9] = f, e[10] = j, e[11] = $) : $ = e[11];
  const H = $,
    W = lGI({
      canShowScheduledPanel: w,
      cloudEnabled: s,
      panelKind: d,
      scheduledPanelEnabled: l
    });
  W !== d && (W === "cloud" && (y(void 0), k(!1)), h(W), _(W === "scheduled" ? {
    kind: "local-list"
  } : {
    kind: "list",
    tab: "mine"
  }));
  let z, K;
  e[12] !== d || e[13] !== g ? (z = () => {
    neo = d, nru = g, T.current = g;
  }, K = [d, g], e[12] = d, e[13] = g, e[14] = z, e[15] = K) : (z = e[14], K = e[15]), Ynu(z, K);
  let G;
  e[16] !== O ? (G = Ce => {
    O(xWI(Ce));
  }, e[16] = O, e[17] = G) : G = e[17];
  const Y = G;
  let Q;
  e[18] !== O ? (Q = Ce => {
    O({
      kind: "list",
      tab: Ce
    });
  }, e[18] = O, e[19] = Q) : Q = e[19];
  const X = Q;
  let ee, te;
  e[20] !== s || e[21] !== p || e[22] !== o || e[23] !== l || e[24] !== O ? (ee = () => {
    const Ce = () => {
      const Re = p.peekPendingAutomationsNavigation();
      if (Re !== void 0) {
        if (CFn(Re.view)) {
          const Me = Re.localScheduledTaskDraft !== void 0;
          if (!l && !(o && Me)) return;
        } else if (!s) return;
        if (p.consumePendingAutomationsNavigation() === Re) {
          if (CFn(Re.view)) {
            const Me = Re.localScheduledTaskDraft !== void 0;
            M("scheduled"), y(Re.localScheduledTaskDraft), k(Me);
          } else y(void 0), k(!1), Re.targetPanel === "cloud" && M("cloud");
          O(Re.view, {
            recordNavigation: Re.recordNavigation
          });
        }
      }
    };
    Ce();
    const De = p.onDidRequestAutomationsNavigation(Ce);
    return () => {
      De.dispose();
    };
  }, te = [s, p, o, l, M, O], e[20] = s, e[21] = p, e[22] = o, e[23] = l, e[24] = O, e[25] = ee, e[26] = te) : (ee = e[25], te = e[26]), Ynu(ee, te);
  let ie, re;
  e[27] !== p || e[28] !== d || e[29] !== f ? (ie = () => {
    const Ce = p.registerBeforeHistoryNavigationHandler(async () => d === "scheduled" || eru(T.current) ? $8e(f) : !0);
    return () => {
      Ce.dispose();
    };
  }, re = [p, d, f], e[27] = p, e[28] = d, e[29] = f, e[30] = ie, e[31] = re) : (ie = e[30], re = e[31]), Ynu(ie, re);
  let se;
  e[32] !== Y || e[33] !== f || e[34] !== O || e[35] !== g ? (se = ZQe(aGI, {
    navigate: Y,
    prettyDialogService: f,
    updateView: O,
    view: g
  }), e[32] = Y, e[33] = f, e[34] = O, e[35] = g, e[36] = se) : se = e[36];
  let oe;
  e[37] !== c || e[38] !== Y || e[39] !== r || e[40] !== X || e[41] !== O || e[42] !== g || e[43] !== n ? (oe = ZQe(PWI, {
    compactListTopPadding: c,
    navigate: Y,
    onAutomationRunOpened: r,
    setListTab: X,
    updateView: O,
    view: g,
    workspace: n
  }), e[37] = c, e[38] = Y, e[39] = r, e[40] = X, e[41] = O, e[42] = g, e[43] = n, e[44] = oe) : oe = e[44];
  let le;
  e[45] !== se || e[46] !== oe || e[47] !== n ? (le = mHn(oGI, {
    workspace: n,
    children: [se, oe]
  }), e[45] = se, e[46] = oe, e[47] = n, e[48] = le) : le = e[48];
  const ce = le;
  let ae;
  e[49] !== g ? (ae = ZUb(g), e[49] = g, e[50] = ae) : ae = e[50];
  const de = ae;
  let ue;
  e[51] !== de || e[52] !== c || e[53] !== d || e[54] !== f || e[55] !== H || e[56] !== O ? (ue = c && !de ? mHn(X2e, {
    "aria-label": "Automation Location",
    onValueChange: Ce => {
      (Ce === "cloud" || Ce === "scheduled") && H(Ce);
    },
    size: "md",
    value: d,
    variant: "compact",
    children: [ZQe(X2e.Item, {
      value: "cloud",
      children: mHn("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy",
        children: [ZQe($t, {
          "aria-hidden": !0,
          name: "cloud",
          size: "sm"
        }), ZQe("span", {
          children: "Cloud"
        })]
      })
    }), ZQe(X2e.Item, {
      onClick: () => {
        d === "scheduled" && (async () => (await $8e(f)) && (y(void 0), k(!1), O({
          kind: "local-list"
        }, {
          recordNavigation: !1
        }), A(uGI)))();
      },
      value: "scheduled",
      children: mHn("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy",
        children: [ZQe($t, {
          "aria-hidden": !0,
          name: "clock",
          size: "sm"
        }), ZQe("span", {
          children: "Local Tasks"
        })]
      })
    })]
  }) : null, e[51] = de, e[52] = c, e[53] = d, e[54] = f, e[55] = H, e[56] = O, e[57] = ue) : ue = e[57];
  const pe = ue;
  let me;
  e[58] !== pe || e[59] !== i ? (me = pe && !i ? ZQe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1nhvcw1 glass-h8yej3 glass-9f619 glass-t9g0qb glass-1o9oefx glass-12cwn27 glass-18d9i69 glass-1cc8a3a glass-7icpo7",
    children: pe
  }) : null, e[58] = pe, e[59] = i, e[60] = me) : me = e[60];
  const fe = me;
  let be;
  e[61] !== i ? (be = i ? {
    kind: "split",
    leading: i.leading,
    trailing: i.trailing
  } : null, e[61] = i, e[62] = be) : be = e[62];
  const ge = be;
  let _e;
  e[63] !== pe || e[64] !== i ? (_e = pe && i ? YOI(pe, i.leading) : null, e[63] = pe, e[64] = i, e[65] = _e) : _e = e[65];
  let Ee;
  e[66] !== ce || e[67] !== b || e[68] !== d || e[69] !== I || e[70] !== O || e[71] !== g ? (Ee = d === "scheduled" ? ZQe(dFI, {
    initialCreatePrefill: b?.prefill,
    initialShowAllRuns: g.kind === "local-runs",
    initialTab: g.kind === "local-task" ? g.tab : void 0,
    initialTaskId: g.kind === "local-task" ? g.taskId : void 0,
    onExitRunHistory: () => {
      O({
        kind: "local-list"
      });
    },
    onExitTaskView: Ce => {
      y(void 0), Ce === "closed" && k(!1), O({
        kind: "local-list"
      });
    },
    onOpenRunHistory: () => {
      O({
        kind: "local-runs"
      });
    },
    onOpenTaskView: Ce => {
      O({
        kind: "local-task",
        taskId: Ce,
        tab: "details"
      });
    }
  }, `${I}:${b ? `local-draft:${b.requestId}` : g.kind === "local-task" ? `${g.taskId}:${g.tab}` : g.kind === "local-runs" ? "local-runs" : "local-list"}`) : ce, e[66] = ce, e[67] = b, e[68] = d, e[69] = I, e[70] = O, e[71] = g, e[72] = Ee) : Ee = e[72];
  let ye;
  e[73] !== fe || e[74] !== Ee ? (ye = mHn("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-2lwn1j glass-euugli glass-dt5ytf glass-6ikm8r glass-10wlt62",
    children: [fe, Ee]
  }), e[73] = fe, e[74] = Ee, e[75] = ye) : ye = e[75];
  let Te;
  return e[76] !== _e || e[77] !== ye || e[78] !== ge ? (Te = mHn(VOI.Provider, {
    value: ge,
    children: [_e, ye]
  }), e[76] = _e, e[77] = ye, e[78] = ge, e[79] = Te) : Te = e[79], Te;
}
function uGI(t) {
  return t + 1;
}
function dGI() {
  return nru;
}
Jbe(), fK(), zO(), E(), KTe(), nrn();
import { c as rjb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { use as sjb } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), Jbe(), Yn(), GGs(), ytb(), zie();
import { c as xZi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as hGI, Suspense as pGI, use as mGI, useState as fGI } from "./react-runtime/react/esm-index-production.js";
import { createPortal as gGI } from "./react-runtime/react-dom/esm-index-production.js";
E(), qt(), Ve(), Un(), kt(), fu(), wtb();
var Fon = gl("glassMainBotServiceOwner"),
  iru = class extends at {
    constructor(t, e) {
      super(), this.instantiationService = t, this.storageService = e, this.onDidChangeRememberedConversation = sn.signal(e.onDidChangeValue(qo.APPLICATION, vGi, this._store));
    }
    serviceFrom(t) {
      return this.chatServiceFrom(t);
    }
    chatServiceFrom(t) {
      return t.mainBotConversationsFor(this.instantiationService);
    }
    get rememberedConversation() {
      return DtE(this.storageService);
    }
  };
iru = Ae([F(0, _n), F(1, Vu)], iru), Cn(Fon, iru, 1, 1);
import { jsx as H8e, Fragment as vGI, jsxs as _GI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ojb = hGI(void 0);
function bGI(t) {
  const e = t.createElement("div");
  return e.className = "glass-jp7ctv", e;
}
function yGI(t) {
  const e = xZi(8),
    {
      visible: n
    } = t,
    i = Qe(Fon);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = HGs(), e[0] = r) : r = e[0];
  const s = mGI(r),
    {
      MainBotChat: o
    } = s;
  let a;
  e[1] !== s || e[2] !== i ? (a = i.chatServiceFrom(s), e[1] = s, e[2] = i, e[3] = a) : a = e[3];
  let l;
  return e[4] !== o || e[5] !== a || e[6] !== n ? (l = H8e(o, {
    service: a,
    visible: n
  }), e[4] = o, e[5] = a, e[6] = n, e[7] = l) : l = e[7], l;
}
function SGI() {
  const t = xZi(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = H8e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
    "data-component": "main-bot-pane-loading",
    children: H8e(iJ, {
      ariaLabel: `Loading ${ok}`
    })
  }), t[0] = e) : e = t[0], e;
}
function kGI(t) {
  const e = xZi(7),
    {
      error: n,
      reset: i,
      retry: r,
      retrying: s
    } = t;
  let o;
  e[0] !== i || e[1] !== r ? (o = () => {
    r().then(i);
  }, e[0] = i, e[1] = r, e[2] = o) : o = e[2];
  const a = o,
    l = n?.message ?? `${ok} could not load`;
  let c;
  return e[3] !== a || e[4] !== s || e[5] !== l ? (c = H8e(btb, {
    component: "main-bot-pane-load-failed",
    message: l,
    onRetry: a,
    retrying: s
  }), e[3] = a, e[4] = s, e[5] = l, e[6] = c) : c = e[6], c;
}
function wGI(t) {
  const e = xZi(9),
    {
      retry: n,
      retrying: i,
      visible: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = u => H8e(kGI, {
    ...u,
    retry: n,
    retrying: i
  }), e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = H8e(SGI, {}), e[3] = a) : a = e[3];
  let l;
  e[4] !== r ? (l = H8e(pGI, {
    fallback: a,
    children: H8e(yGI, {
      visible: r
    })
  }), e[4] = r, e[5] = l) : l = e[5];
  let c;
  return e[6] !== o || e[7] !== l ? (c = H8e(UJ, {
    boundaryName: "main-bot-pane",
    fallback: o,
    children: l
  }), e[6] = o, e[7] = l, e[8] = c) : c = e[8], c;
}
function CGI(t) {
  const e = xZi(15),
    {
      children: n,
      kept: i,
      retry: r,
      retrying: s,
      visible: o
    } = t,
    [a, l] = fGI(null);
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = g => l(_ => _ ?? g), e[0] = c) : c = e[0];
  let u;
  e[1] !== a ? (u = {
    element: a,
    adopt: c
  }, e[1] = a, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== n || e[4] !== d ? (h = H8e(ojb, {
    value: d,
    children: n
  }), e[3] = n, e[4] = d, e[5] = h) : h = e[5];
  let p;
  e[6] !== a || e[7] !== i || e[8] !== r || e[9] !== s || e[10] !== o ? (p = a !== null && i ? gGI(H8e(wGI, {
    retry: r,
    retrying: s,
    visible: o
  }), a) : null, e[6] = a, e[7] = i, e[8] = r, e[9] = s, e[10] = o, e[11] = p) : p = e[11];
  let f;
  return e[12] !== h || e[13] !== p ? (f = _GI(vGI, {
    children: [h, p]
  }), e[12] = h, e[13] = p, e[14] = f) : f = e[14], f;
}
import { jsx as ajb } from "./react-runtime/react/esm-jsx-runtime-production.js";