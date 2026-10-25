function iWr(r) {
  const e = Q1i(58),
    {
      defaultAutomationScope: a
    } = r,
    [s, l] = xb("Untitled"),
    [u, p] = xb(""),
    [m, b] = xb(rWr),
    [g, _] = xb(""),
    [k, x] = xb(void 0);
  let C;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (C = [], e[0] = C) : C = e[0];
  const [E, A] = xb(C),
    [$, I] = xb(RYt),
    [R, M] = xb(void 0),
    [P, j] = xb(""),
    [L, z] = xb(void 0),
    [B, F] = xb(a),
    [q, H] = xb(!1),
    Z = q ? B : a,
    [V, K] = xb(!1),
    [X, J] = xb(!1),
    {
      state: te,
      dispatch: ne,
      dispatchRaw: ie
    } = NYt(J),
    [W, oe] = xb(!0);
  let le;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (le = [], e[1] = le) : le = e[1];
  const [Q, ce] = xb(le),
    [de, pe] = xb(!1);
  let ye;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (ye = [], e[2] = ye) : ye = e[2];
  const [ue, ge] = xb(ye),
    [we, Ce] = xb(null);
  let Ae;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (Ae = i(() => J(!1), "t4"), e[3] = Ae) : Ae = e[3];
  const Se = Ae;
  let je;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (je = i(() => J(!0), "t5"), e[4] = je) : je = e[4];
  const He = je;
  let Ue;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (Ue = i(xn => {
    l(xn), J(!0);
  }, "t6"), e[5] = Ue) : Ue = e[5];
  const et = Ue;
  let ut;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (ut = i(xn => {
    p(xn), J(!0);
  }, "t7"), e[6] = ut) : ut = e[6];
  const nt = ut;
  let Ve;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (Ve = i(xn => {
    b(xn), J(!0);
  }, "t8"), e[7] = Ve) : Ve = e[7];
  const Ie = Ve;
  let De;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (De = i((xn, ca) => {
    _(xn), x(ca), J(!0);
  }, "t9"), e[8] = De) : De = e[8];
  const Ze = De;
  let Ge;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (Ge = i((xn, ca) => {
    _(xn), x(ca);
  }, "t10"), e[9] = Ge) : Ge = e[9];
  const at = Ge;
  let Me;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (Me = i(xn => {
    A(xn), J(!0);
  }, "t11"), e[10] = Me) : Me = e[10];
  const We = Me;
  let re;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (re = i(xn => {
    I(xn), J(!0);
  }, "t12"), e[11] = re) : re = e[11];
  const Je = re;
  let rt;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (rt = i(xn => {
    M(xn), J(!0);
  }, "t13"), e[12] = rt) : rt = e[12];
  const lt = rt;
  let Fe;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (Fe = i(xn => {
    j(xn), J(!0);
  }, "t14"), e[13] = Fe) : Fe = e[13];
  const ze = Fe;
  let Re;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (Re = i(xn => {
    z(xn), J(!0);
  }, "t15"), e[14] = Re) : Re = e[14];
  const vt = Re;
  let Rt;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (Rt = i(xn => {
    H(!0), F(xn), J(!0);
  }, "t16"), e[15] = Rt) : Rt = e[15];
  const ht = Rt;
  let wt;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (wt = i(xn => {
    K(xn), J(!0);
  }, "t17"), e[16] = wt) : wt = e[16];
  const dn = wt;
  let Vt;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (Vt = i(xn => {
    oe(xn), J(!0);
  }, "t18"), e[17] = Vt) : Vt = e[17];
  const bn = Vt;
  let St;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (St = i((xn, ca) => {
    ce(pi => ca ? pi.filter(Pr => Pr !== xn) : pi.includes(xn) ? pi : [...pi, xn]), J(!0);
  }, "t19"), e[18] = St) : St = e[18];
  const qt = St;
  let fn;
  e[19] !== ie ? (fn = i(xn => {
    xn.name !== void 0 && l(xn.name), xn.description !== void 0 && p(xn.description), xn.prompts !== void 0 && b(xn.prompts), xn.selectedModel !== void 0 && _(xn.selectedModel), "selectedModelSelection" in xn && x(xn.selectedModelSelection), xn.triggers !== void 0 && A(xn.triggers), xn.workflowActions !== void 0 && I(xn.workflowActions), xn.workflowGitRepo !== void 0 && M(xn.workflowGitRepo), xn.workflowGitBranch !== void 0 && j(xn.workflowGitBranch), xn.automationScope !== void 0 && (H(!0), F(xn.automationScope)), xn.agentOptionsSkipInstall !== void 0 && K(xn.agentOptionsSkipInstall), "selectedWorkflowEnvironmentId" in xn && z(xn.selectedWorkflowEnvironmentId), xn.privateWorker !== void 0 && ie({
      type: "load",
      state: xn.privateWorker
    }), xn.memoryEnabled !== void 0 && oe(xn.memoryEnabled), xn.disabledDefaultTools !== void 0 && ce(xn.disabledDefaultTools);
  }, "t20"), e[19] = ie, e[20] = fn) : fn = e[20];
  const Rn = fn;
  let Hn;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (Hn = i(() => {
    b(aWr), J(!0);
  }, "t21"), e[21] = Hn) : Hn = e[21];
  const Gt = Hn;
  let vn;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (vn = i(xn => {
    b(ca => ca.filter((pi, Pr) => Pr !== xn)), J(!0);
  }, "t22"), e[22] = vn) : vn = e[22];
  const On = vn;
  let Bn;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (Bn = i((xn, ca) => {
    b(pi => pi.map((Pr, qa) => qa === xn ? {
      ...Pr,
      text: ca
    } : Pr)), J(!0);
  }, "t23"), e[23] = Bn) : Bn = e[23];
  const pr = Bn;
  let on;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (on = i((xn, ca) => {
    b(pi => pi.map((Pr, qa) => qa === xn ? {
      ...Pr,
      ...ca
    } : Pr)), J(!0);
  }, "t24"), e[24] = on) : on = e[24];
  const zn = on;
  let gn;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (gn = i((xn, ca) => {
    if (xn === void 0) return;
    const pi = {
      mode: "weekly",
      hourLocal: 9,
      minute: 0,
      dayOfWeek: 1,
      dayOfMonth: 1
    };
    let Pr;
    e: switch (xn) {
      case "every-hour":
        {
          Pr = see({
            expression: wKt()
          });
          break e;
        }
      case "every-day":
        {
          Pr = see({
            expression: tj("every-day", 9, 0, 1, 9, pi)
          });
          break e;
        }
      case "every-week":
        {
          Pr = see({
            expression: tj("every-week", 9, 0, 1, 9, pi)
          });
          break e;
        }
      case "custom":
        {
          Pr = see({
            expression: tj("custom", 9, 0, 1, 9, {
              mode: "monthly",
              hourLocal: 9,
              minute: 0,
              dayOfWeek: 1,
              dayOfMonth: 1
            })
          });
          break e;
        }
      case "git-draft-opened":
        {
          Pr = Oq({
            activityFilter: "draftOpened"
          });
          break e;
        }
      case "git-pr-opened":
        {
          Pr = Oq({
            ignoreDraft: !0,
            activityFilter: "opened"
          });
          break e;
        }
      case "git-pr-pushed":
        {
          Pr = Oq({
            activityFilter: "pushed"
          });
          break e;
        }
      case "git-pr-merged":
        {
          Pr = Oq({
            ignoreDraft: !1,
            onlyOnce: !1,
            activityFilter: "merged"
          });
          break e;
        }
      case "git-pr-commented":
        {
          Pr = Oq({
            ignoreDraft: !1,
            onlyOnce: !1,
            activityFilter: "commented"
          });
          break e;
        }
      case "git-label":
        {
          Pr = vYt();
          break e;
        }
      case "git-push":
        {
          Pr = _Yt();
          break e;
        }
      case "git-ci-completed":
        {
          Pr = CYt();
          break e;
        }
      case "git-issue-comment":
        {
          Pr = kYt();
          break e;
        }
      case "git-pr-review-comment":
        {
          Pr = xYt();
          break e;
        }
      case "git-pr-review-approved":
        {
          Pr = cee({
            onApproved: !0
          });
          break e;
        }
      case "git-pr-review-changes-requested":
        {
          Pr = cee({
            onApproved: !1,
            onChangesRequested: !0
          });
          break e;
        }
      case "git-pr-review-commented":
        {
          Pr = cee({
            onApproved: !1,
            onCommented: !0
          });
          break e;
        }
      case "git-pr-review-any":
        {
          Pr = cee({
            onApproved: !0,
            onChangesRequested: !0,
            onCommented: !0
          });
          break e;
        }
      case "git-review-thread-resolved":
        {
          Pr = S1e({
            onResolved: !0
          });
          break e;
        }
      case "git-review-thread-unresolved":
        {
          Pr = S1e({
            onResolved: !1,
            onUnresolved: !0
          });
          break e;
        }
      case "git-review-thread-any":
        {
          Pr = S1e({
            onResolved: !0,
            onUnresolved: !0
          });
          break e;
        }
      case "git-workflow-run-success":
        {
          Pr = lee({
            conclusion: "success"
          });
          break e;
        }
      case "git-workflow-run-failure":
        {
          Pr = lee({
            conclusion: "failure"
          });
          break e;
        }
      case "git-workflow-run-cancelled":
        {
          Pr = lee({
            conclusion: "cancelled"
          });
          break e;
        }
      case "git-workflow-run-any":
        {
          Pr = lee({
            conclusion: "any"
          });
          break e;
        }
      case "slack-message":
        {
          Pr = SYt({});
          break e;
        }
      case "slack-reaction-added":
        {
          Pr = AYt({});
          break e;
        }
      case "slack-channel-created":
        {
          Pr = EYt({});
          break e;
        }
      case "microsoft-teams-message":
        {
          Pr = TYt();
          break e;
        }
      case "microsoft-teams-channel-created":
        {
          Pr = $Yt();
          break e;
        }
      case "linear-issue-created":
        {
          Pr = E1e({
            eventType: "issue_created"
          });
          break e;
        }
      case "linear-status-changed":
        {
          Pr = E1e({
            eventType: "status_changed"
          });
          break e;
        }
      case "linear-end-of-cycle":
        {
          Pr = E1e({
            eventType: "end_of_cycle"
          });
          break e;
        }
      case "pagerduty-incident-triggered":
        {
          Pr = zq({
            eventType: "incident_triggered"
          });
          break e;
        }
      case "pagerduty-incident-acknowledged":
        {
          Pr = zq({
            eventType: "incident_acknowledged"
          });
          break e;
        }
      case "pagerduty-incident-resolved":
        {
          Pr = zq({
            eventType: "incident_resolved"
          });
          break e;
        }
      case "pagerduty-incident-escalated":
        {
          Pr = zq({
            eventType: "incident_escalated"
          });
          break e;
        }
      case "pagerduty-incident-any":
        {
          Pr = zq({
            eventType: "incident_any"
          });
          break e;
        }
      case "sentry-issue-created":
        {
          Pr = sj({
            eventType: "issue_created"
          });
          break e;
        }
      case "sentry-issue-resolved":
        {
          Pr = sj({
            eventType: "issue_resolved"
          });
          break e;
        }
      case "sentry-issue-assigned":
        {
          Pr = sj({
            eventType: "issue_assigned"
          });
          break e;
        }
      case "sentry-issue-archived":
        {
          Pr = sj({
            eventType: "issue_archived"
          });
          break e;
        }
      case "sentry-issue-unresolved":
        {
          Pr = sj({
            eventType: "issue_unresolved"
          });
          break e;
        }
      case "sentry-issue-any":
        {
          Pr = sj({
            eventType: "issue_any"
          });
          break e;
        }
      case "webhook":
        {
          Pr = IYt();
          break e;
        }
      default:
        {
          const Na = xn;
          throw new Error(`Unknown trigger type: ${Na}`);
        }
    }
    const qa = fYt(xn) && ca?.scmProvider !== void 0 ? {
      ...Pr,
      scmProviderHint: ca.scmProvider
    } : Pr;
    A(Na => [...Na, qa]), J(!0);
  }, "t25"), e[25] = gn) : gn = e[25];
  const Ke = gn;
  let $r;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? ($r = i(xn => {
    A(ca => ca.filter(pi => pi.id !== xn)), J(!0);
  }, "t26"), e[26] = $r) : $r = e[26];
  const Dr = $r;
  let Hi;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (Hi = i((xn, ca) => {
    A(pi => pi.map(Pr => Pr.id === xn ? ca : Pr)), J(!0);
  }, "t27"), e[27] = Hi) : Hi = e[27];
  const Vn = Hi;
  let mr;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (mr = i((xn, ca) => {
    I(pi => xn !== "mcp" && pi.some(qa => oee(qa.action) === xn) ? pi : [...pi, ca ?? C1e(xn)]), J(!0);
  }, "t28"), e[28] = mr) : mr = e[28];
  const Ji = mr;
  let Ca;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (Ca = i(xn => {
    const ca = {
      id: String(xn.id),
      name: xn.name
    };
    I(pi => pi.some(qa => {
      if (qa.action.kind !== "mcp") return !1;
      const Na = qa.action.server;
      return Na?.id !== void 0 ? Na.id === ca.id : Na?.name === xn.name;
    }) ? pi : [...pi, yYt({
      server: ca
    })]), J(!0);
  }, "t29"), e[29] = Ca) : Ca = e[29];
  const fa = Ca;
  let po;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (po = i(xn => {
    I(ca => ca.filter(pi => pi.id !== xn)), J(!0);
  }, "t30"), e[30] = po) : po = e[30];
  const fs = po;
  let to;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (to = i((xn, ca) => {
    I(pi => pi.map(Pr => Pr.id === xn ? ca : Pr)), J(!0);
  }, "t31"), e[31] = to) : to = e[31];
  const Dc = to;
  let Zo;
  e[32] !== a || e[33] !== ie ? (Zo = i(() => {
    l("Untitled"), p(""), b(rWr), _(""), x(void 0), A([]), I(RYt()), M(void 0), j(""), z(void 0), H(!1), F(a), K(!1), ie({
      type: "reset"
    }), oe(!0), ce([]), J(!1);
  }, "t32"), e[32] = a, e[33] = ie, e[34] = Zo) : Zo = e[34];
  const bo = Zo;
  let yo;
  return e[35] !== V || e[36] !== Z || e[37] !== u || e[38] !== Q || e[39] !== ne || e[40] !== X || e[41] !== Rn || e[42] !== W || e[43] !== s || e[44] !== we || e[45] !== te || e[46] !== m || e[47] !== bo || e[48] !== g || e[49] !== k || e[50] !== L || e[51] !== de || e[52] !== ue || e[53] !== E || e[54] !== $ || e[55] !== P || e[56] !== R ? (yo = {
    name: s,
    description: u,
    prompts: m,
    selectedModel: g,
    selectedModelSelection: k,
    showTestModal: de,
    toolPlaceholderIds: ue,
    optimisticEnabled: we,
    triggers: E,
    workflowActions: $,
    workflowGitRepo: R,
    workflowGitBranch: P,
    selectedWorkflowEnvironmentId: L,
    automationScope: Z,
    agentOptionsSkipInstall: V,
    privateWorker: te,
    memoryEnabled: W,
    disabledDefaultTools: Q,
    isDirty: X,
    setName: et,
    setDescription: nt,
    setPrompts: Ie,
    setShowTestModal: pe,
    setSelectedModel: Ze,
    setSelectedModelSilent: at,
    setToolPlaceholderIds: ge,
    setOptimisticEnabled: Ce,
    handleAddPrompt: Gt,
    handleRemovePrompt: On,
    handlePromptChange: pr,
    updatePromptConfig: zn,
    resetForm: bo,
    setTriggers: We,
    setWorkflowActions: Je,
    addTrigger: Ke,
    removeTrigger: Dr,
    updateTrigger: Vn,
    addWorkflowAction: Ji,
    addMcpAction: fa,
    removeWorkflowAction: fs,
    updateWorkflowAction: Dc,
    setWorkflowGitRepo: lt,
    setWorkflowGitBranch: ze,
    setSelectedWorkflowEnvironmentId: vt,
    setAutomationScope: ht,
    setAgentOptionsSkipInstall: dn,
    dispatchPrivateWorker: ne,
    setMemoryEnabled: bn,
    setDefaultToolEnabled: qt,
    loadFormData: Rn,
    markClean: Se,
    markDirty: He
  }, e[35] = V, e[36] = Z, e[37] = u, e[38] = Q, e[39] = ne, e[40] = X, e[41] = Rn, e[42] = W, e[43] = s, e[44] = we, e[45] = te, e[46] = m, e[47] = bo, e[48] = g, e[49] = k, e[50] = L, e[51] = de, e[52] = ue, e[53] = E, e[54] = $, e[55] = P, e[56] = R, e[57] = yo) : yo = e[57], yo;
}
i(iWr, "useAgentFormState");
function aWr(r) {
  return [...r, {
    text: "",
    effortLevel: void 0,
    runMode: "newAgent"
  }];
}
i(aWr, "_temp");
function oWr({
  usePrivateWorker: r,
  teamAllowPrivateWorkers: e
}) {
  return r && e === !1;
}
i(oWr, "isPrivateWorkerDisabledForTeam");
function MYt(r) {
  const e = n0i(19),
    {
      adminSettings: a,
      privateWorkerFormState: s,
      dispatchPrivateWorker: l,
      privateWorkersLabelFilteringEnabled: u,
      teamAllowPrivateWorkers: p
    } = r,
    m = p ?? a?.backgroundAgentSettings?.allowPrivateWorkers,
    b = m === !0,
    g = a?.backgroundAgentSettings?.requirePrivateWorkers === !0 && b === !0;
  let _;
  e[0] !== s.enabled || e[1] !== m ? (_ = oWr({
    usePrivateWorker: s.enabled,
    teamAllowPrivateWorkers: m
  }), e[0] = s.enabled, e[1] = m, e[2] = _) : _ = e[2];
  const k = _;
  let x;
  e[3] !== k || e[4] !== s.enabled || e[5] !== s.poolName || e[6] !== s.poolRepoLabel || e[7] !== s.workerName || e[8] !== s.workspacePath || e[9] !== g || e[10] !== b ? (x = {
    usePrivateWorker: s.enabled,
    privateWorkerName: s.workerName,
    privateWorkerWorkspacePath: s.workspacePath,
    privateWorkerPoolName: s.poolName,
    privateWorkerPoolRepoLabel: s.poolRepoLabel,
    showControls: !0,
    showSelfHostedOption: b,
    requirePrivateWorkers: g,
    privateWorkerDisabledForTeam: k
  }, e[3] = k, e[4] = s.enabled, e[5] = s.poolName, e[6] = s.poolRepoLabel, e[7] = s.workerName, e[8] = s.workspacePath, e[9] = g, e[10] = b, e[11] = x) : x = e[11];
  const C = x;
  let E;
  e[12] !== l ? (E = {
    onSelectCloud: i(() => l({
      type: "selectCloud"
    }), "onSelectCloud"),
    onSelectSelfHosted: i(() => l({
      type: "selectSelfHosted"
    }), "onSelectSelfHosted"),
    onSelectWorker: i((I, R) => l({
      type: "selectWorker",
      name: I,
      workspacePath: R
    }), "onSelectWorker"),
    onSelectPool: i(I => {
      const {
        repoLabel: R,
        poolName: M
      } = I;
      return l({
        type: "selectPool",
        poolName: M,
        poolRepoLabel: R
      });
    }, "onSelectPool")
  }, e[12] = l, e[13] = E) : E = e[13];
  const A = E;
  let $;
  return e[14] !== A || e[15] !== C || e[16] !== u || e[17] !== g ? ($ = {
    privateWorkerConfig: C,
    privateWorkerCallbacks: A,
    requirePrivateWorkers: g,
    privateWorkersLabelFilteringEnabled: u
  }, e[14] = A, e[15] = C, e[16] = u, e[17] = g, e[18] = $) : $ = e[18], $;
}
i(MYt, "useAutomationPrivateWorker"), gB(), B4(), B4();
function jFe(r) {
  const a = r.replace(/\.git$/i, "").replace(/\/+$/, "").split("/").filter(l => l.length > 0);
  if (a.length === 0) return "";
  if (a.length === 1) return a[0] ?? "";
  const s = a.indexOf("_git");
  return s > 0 && s === a.length - 2 ? `${a[s - 1]}/${a[s + 1]}` : `${a[a.length - 2]}/${a[a.length - 1]}`;
}
i(jFe, "repoPathFromSegments");
function v8(r) {
  if (!r) return "";
  const e = r.trim();
  if (e.length === 0) return "";
  if (e.startsWith("git@") && e.includes(":")) return jFe(e.slice(e.indexOf(":") + 1));
  try {
    const a = /^https?:\/\//i.test(e) ? e : `https://${e}`;
    return jFe(new URL(a).pathname);
  } catch {
    return jFe(e);
  }
}
i(v8, "extractRepoSlug");
function Bq(r) {
  const e = v8(r);
  if (e.length === 0) return {
    owner: "",
    name: ""
  };
  const a = e.indexOf("/");
  return a < 0 ? {
    owner: "",
    name: e
  } : {
    owner: e.slice(0, a),
    name: e.slice(a + 1)
  };
}
i(Bq, "splitRepoOwnerAndName");
function sWr(r) {
  let e = r;
  e.startsWith("git@") && e.includes(":") ? e = `https://${e.slice(4).replace(":", "/")}` : /^https?:\/\//i.test(e) || (e = `https://${e}`);
  try {
    const a = new URL(e);
    return a.hostname === "origin.cursor.com" && a.pathname.startsWith("/git/") && a.pathname.toLowerCase().endsWith(".git");
  } catch {
    return !1;
  }
}
i(sWr, "shouldPreserveGitSuffixForWeb");
function T1e(r) {
  const e = r?.trim();
  if (!e) return "";
  const a = e.replace(/\/+$/, ""),
    s = sWr(a) ? a : a.replace(/\.git$/i, "");
  return s.startsWith("git@") && s.includes(":") ? `https://${s.slice(4).replace(":", "/")}` : /^https?:\/\//i.test(s) ? s : !(s.split("/")[0] ?? "").includes(".") && s.split("/").length === 2 ? `https://github.com/${s}` : `https://${s}`;
}
i(T1e, "normalizeRepoUrlForWeb");
function $1e(r) {
  const e = T1e(r.htmlUrl);
  if (e) return e;
  const a = r.owner?.trim(),
    s = r.name?.trim();
  return a && s ? T1e(`${a}/${s}`) : "";
}
i($1e, "getRepositoryUrl");
var cWr = "github.com";
function lWr(r) {
  return `https://${YY}/${r.trim()}`;
}
i(lWr, "buildOriginOrgTargetValue");
function uWr(r) {
  return `https://${cWr}/${r.trim()}`;
}
i(uWr, "buildGithubOrgTargetValue");
function PYt(r) {
  const e = r.trim();
  if (!/^https?:\/\//i.test(e)) return;
  let a;
  try {
    a = new URL(e);
  } catch {
    return;
  }
  const s = a.hostname.toLowerCase(),
    l = a.pathname.split("/").filter(Boolean);
  if (s === YY || s.endsWith(".cursor.com") || s.endsWith(".cursor.sh")) {
    const p = (l[0]?.toLowerCase() === "git" ? l.slice(1) : l)[0]?.trim() ?? "";
    return p === "" ? void 0 : {
      forge: "origin",
      org: p
    };
  }
  if (s === cWr) {
    const u = l[0]?.trim() ?? "";
    return u === "" ? void 0 : {
      forge: "github",
      org: u
    };
  }
}
i(PYt, "parseGitOrgTargetValue");
function jYt(r) {
  return PYt(r)?.org ?? r;
}
i(jYt, "getGitOrgTargetDisplayName");
function LYt(r, e) {
  const a = (r ?? []).map(s => s.trim()).filter(s => s.length > 0);
  return a.length > 0 ? a : typeof e == "string" && e.trim() !== "" ? [e.trim()] : [];
}
i(LYt, "preferRepeated");
function dWr(r) {
  return LYt(r.channels, r.channel);
}
i(dWr, "getChannelsFromConfig");
function pWr(r, e) {
  const a = [];
  for (const {
    trigger: s
  } of r) (s.kind === "slackMessage" || s.kind === "slackReactionAdded") && a.push(...s.channels);
  for (const s of e) s.action.kind === "slack" && a.push(...s.action.channels);
  return [...new Set(a.map(s => s.trim()).filter(s => s.length > 0))];
}
i(pWr, "getSlackConversationIdsFromFormState");
function mWr(r) {
  return LYt(r.repos, r.repo);
}
i(mWr, "getReposFromConfig");
function cj(r) {
  const e = ng(r);
  return e === "git_push" || e === "git_pr" || e === "git_ci_completed" || e === "git_label" || e === "git_issue_comment" || e === "git_pr_review_comment" || e === "git_pr_review" || e === "git_review_thread" || e === "git_workflow_run" ? "git" : e === "slack_channel_created" || e === "slack_reaction_added" ? "slack" : e === "microsoft_teams" || e === "microsoft_teams_channel_created" ? "microsoft_teams" : e === "pagerduty" ? "pagerduty" : e === "sentry" ? "sentry" : e;
}
i(cj, "getDisplayTriggerType");
function ZC(r, e) {
  return !(r.length === 0 || r.length === 1 && e !== void 0 && r[0] === e);
}
i(ZC, "isSpecificPeopleGithubAllowlist");
function LFe(r, e) {
  for (const {
    trigger: a
  } of r) {
    const s = ng(a);
    if (s === "git_pr" || s === "git_push") {
      const l = k8(a);
      if (ZC(l.userAllowlist, e) || ZC(l.commenterAllowlist, e)) return !0;
    }
    if (s === "git_ci_completed") {
      const l = qq(a);
      if (ZC(l.userAllowlist, e)) return !0;
    }
    if (s === "git_label") {
      const l = N1e(a);
      if (ZC(l.userAllowlist, e)) return !0;
    }
    if (s === "git_pr_review" || s === "git_review_thread" || s === "git_workflow_run") {
      const l = s === "git_pr_review" ? R1e(a) : s === "git_review_thread" ? M1e(a) : OFe(a);
      if (ZC(l.userAllowlist, e)) return !0;
    }
    if (s === "git_issue_comment") {
      const l = DFe(a);
      if (ZC(l.commenterAllowlist, e) || ZC(l.userAllowlist, e)) return !0;
    }
    if (s === "git_pr_review_comment") {
      const l = FFe(a);
      if (ZC(l.commenterAllowlist, e) || ZC(l.userAllowlist, e)) return !0;
    }
  }
  return !1;
}
i(LFe, "formTriggersNeedGithubUserSuggestions");
function DYt(r, e) {
  return r.some(a => {
    const s = ng(a.trigger),
      l = cj(a.trigger),
      u = (s === "slack" || s === "slack_channel_created" || s === "slack_reaction_added") && !e.hasSlackAuth,
      p = (s === "microsoft_teams" || s === "microsoft_teams_channel_created") && !e.hasMicrosoftTeamsAuth,
      m = l === "git" && !e.githubConnected,
      b = l === "linear" && !e.linearConnected,
      g = l === "pagerduty" && !e.pagerdutyConnected,
      _ = l === "sentry" && !e.sentryConnected;
    return u || p || m || b || g || _;
  });
}
i(DYt, "hasAnyTriggerNeedingAuth");
var eRi = {
  expression: ""
};
function I1e(r) {
  return r.kind !== "cron" ? eRi : {
    expression: r.expression
  };
}
i(I1e, "getCronTriggerData");
var tRi = {
  eventType: null,
  repos: [],
  orgs: [],
  repo: "",
  branch: "",
  userAllowlist: [],
  commenterAllowlist: [],
  commentContains: "",
  commentContainsIsRegex: !1,
  ignoreDraft: !1,
  onlyOnce: !1,
  prAction: null
};
function k8(r) {
  return r.kind === "gitPullRequest" ? {
    eventType: "pull_request",
    repos: [...r.repos],
    orgs: [...r.orgs],
    repo: "",
    branch: "",
    userAllowlist: [...r.userAllowlist],
    commenterAllowlist: [...r.commenterAllowlist],
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex,
    ignoreDraft: r.ignoreDraftPrs,
    onlyOnce: r.onlyOnce,
    prAction: r.activityFilter ?? null
  } : r.kind === "gitPush" ? {
    eventType: "push",
    repos: [],
    orgs: [],
    repo: r.repos[0] ?? "",
    branch: r.branch,
    userAllowlist: [...r.userAllowlist],
    commenterAllowlist: [],
    commentContains: "",
    commentContainsIsRegex: !1,
    ignoreDraft: !1,
    onlyOnce: !1,
    prAction: null
  } : tRi;
}
i(k8, "getGitTriggerData");
var nRi = {
    repos: [],
    condition: "failure",
    ignoreBaseFailures: !1,
    userAllowlist: [],
    branch: ""
  },
  rRi = {
    repos: [],
    labelName: "",
    onAdded: !0,
    onRemoved: !1,
    pullRequests: !0,
    issues: !0,
    userAllowlist: []
  };
function N1e(r) {
  return r.kind !== "gitLabel" ? rRi : {
    repos: [...r.repos],
    labelName: r.labelName,
    onAdded: r.onAdded,
    onRemoved: r.onRemoved,
    pullRequests: r.pullRequests,
    issues: r.issues,
    userAllowlist: [...r.userAllowlist]
  };
}
i(N1e, "getGitLabelTriggerData");
var iRi = {
  repos: [],
  userAllowlist: [],
  commenterAllowlist: [],
  commentContains: "",
  commentContainsIsRegex: !1
};
function DFe(r) {
  return r.kind !== "gitIssueComment" ? iRi : {
    repos: [...r.repos],
    userAllowlist: [...r.userAllowlist],
    commenterAllowlist: [...r.commenterAllowlist],
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  };
}
i(DFe, "getGitIssueCommentTriggerData");
var aRi = {
  repos: [],
  userAllowlist: [],
  commenterAllowlist: [],
  commentContains: "",
  commentContainsIsRegex: !1
};
function FFe(r) {
  return r.kind !== "gitPullRequestReviewComment" ? aRi : {
    repos: [...r.repos],
    userAllowlist: [...r.userAllowlist],
    commenterAllowlist: [...r.commenterAllowlist],
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  };
}
i(FFe, "getGitPullRequestReviewCommentTriggerData");
var oRi = {
  repos: [],
  userAllowlist: [],
  onApproved: !0,
  onChangesRequested: !1,
  onCommented: !1
};
function R1e(r) {
  return r.kind !== "gitPullRequestReview" ? oRi : {
    repos: [...r.repos],
    userAllowlist: [...r.userAllowlist],
    onApproved: r.onApproved,
    onChangesRequested: r.onChangesRequested,
    onCommented: r.onCommented
  };
}
i(R1e, "getGitPullRequestReviewTriggerData");
var sRi = {
  repos: [],
  userAllowlist: [],
  onResolved: !0,
  onUnresolved: !1
};
function M1e(r) {
  return r.kind !== "gitReviewThread" ? sRi : {
    repos: [...r.repos],
    userAllowlist: [...r.userAllowlist],
    onResolved: r.onResolved,
    onUnresolved: r.onUnresolved
  };
}
i(M1e, "getGitReviewThreadTriggerData");
var cRi = {
  repos: [],
  userAllowlist: [],
  workflowNames: [],
  branch: "",
  conclusion: "any"
};
function OFe(r) {
  return r.kind !== "gitWorkflowRun" ? cRi : {
    repos: [...r.repos],
    userAllowlist: [...r.userAllowlist],
    workflowNames: [...r.workflowNames],
    branch: r.branch,
    conclusion: r.conclusion
  };
}
i(OFe, "getGitWorkflowRunTriggerData");
function qq(r) {
  return r.kind !== "gitCiCompleted" ? nRi : {
    repos: [...r.repos],
    condition: r.condition,
    ignoreBaseFailures: r.ignoreBaseFailures,
    userAllowlist: [...r.userAllowlist],
    branch: r.branch
  };
}
i(qq, "getGitCICompletedTriggerData");
var lRi = {
  channels: [],
  messageContains: "",
  messageContainsIsRegex: !1,
  blockUnauthenticatedSlackUsers: !1,
  topLevelOnly: !0,
  slackCompletionModeUi: "on",
  slackCompletionCustomEmoji: ""
};
function P1e(r) {
  if (r.kind !== "slackMessage") return lRi;
  const e = r.completionReactionCustomEmoji ?? "",
    a = e.startsWith(":") && e.endsWith(":") ? e.slice(1, -1) : e,
    s = r.completionReactionMode === "off" ? "off" : r.completionReactionMode === "custom" ? "custom" : "on";
  return {
    channels: [...r.channels],
    messageContains: r.messageContains,
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: r.topLevelOnly ?? r.messageContains === "",
    slackCompletionModeUi: s,
    slackCompletionCustomEmoji: a
  };
}
i(P1e, "getSlackTriggerData");
var uRi = {
  channels: [],
  emojiName: "",
  blockUnauthenticatedSlackUsers: !1
};
function zFe(r) {
  return r.kind !== "slackReactionAdded" ? uRi : {
    channels: [...r.channels],
    emojiName: r.emojiName,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers
  };
}
i(zFe, "getSlackReactionAddedTriggerData");
var dRi = {
    channelNameContains: ""
  },
  pRi = {
    tenantId: "",
    teamIds: [],
    channelIds: [],
    messageContains: "",
    messageContainsIsRegex: !1,
    blockUnauthenticatedTeamsUsers: !1
  },
  mRi = {
    tenantId: "",
    teamIds: [],
    channelNameContains: ""
  };
function fWr(r) {
  return r.kind !== "microsoftTeamsMessage" ? pRi : {
    tenantId: r.tenantId,
    teamIds: [...r.teamIds],
    channelIds: [...r.channelIds],
    messageContains: r.messageContains,
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedTeamsUsers: r.blockUnauthenticatedTeamsUsers
  };
}
i(fWr, "getMicrosoftTeamsTriggerData");
function hWr(r) {
  return r.kind !== "microsoftTeamsChannelCreated" ? mRi : {
    tenantId: r.tenantId,
    teamIds: [...r.teamIds],
    channelNameContains: r.channelNameContains
  };
}
i(hWr, "getMicrosoftTeamsChannelCreatedTriggerData");
function FYt(r) {
  return r.kind !== "slackChannelCreated" ? dRi : {
    channelNameContains: r.channelNameContains
  };
}
i(FYt, "getSlackChannelCreatedTriggerData");
var fRi = {
  eventType: null,
  projectIds: [],
  teamIds: [],
  statusIds: []
};
function BFe(r) {
  if (r.kind !== "linear") return fRi;
  const e = r.event;
  let a = null,
    s = [];
  return e.kind === "issueCreated" ? a = "issue_created" : e.kind === "statusChanged" ? (a = "status_changed", s = [...e.statusIds]) : e.kind === "endOfCycle" && (a = "end_of_cycle"), {
    eventType: a,
    projectIds: [...r.projectIds],
    teamIds: [...r.teamIds],
    statusIds: s
  };
}
i(BFe, "getLinearTriggerData");
var hRi = {
  eventType: null,
  serviceIds: []
};
function j1e(r) {
  if (r.kind !== "pagerduty") return hRi;
  const e = r.event;
  let a = null;
  return e === "incidentTriggered" ? a = "incident_triggered" : e === "incidentAcknowledged" ? a = "incident_acknowledged" : e === "incidentResolved" ? a = "incident_resolved" : e === "incidentEscalated" ? a = "incident_escalated" : e === "incidentAny" && (a = "incident_any"), {
    eventType: a,
    serviceIds: [...r.serviceIds]
  };
}
i(j1e, "getPagerDutyTriggerData");
var gRi = {
  eventType: null,
  projectIds: []
};
function qFe(r) {
  if (r.kind !== "sentry") return gRi;
  const e = r.event;
  let a = null;
  return e === "issueCreated" ? a = "issue_created" : e === "issueResolved" ? a = "issue_resolved" : e === "issueAssigned" ? a = "issue_assigned" : e === "issueArchived" ? a = "issue_archived" : e === "issueUnresolved" ? a = "issue_unresolved" : e === "issueAny" && (a = "issue_any"), {
    eventType: a,
    projectIds: [...r.projectIds]
  };
}
i(qFe, "getSentryTriggerData");
function gWr(r) {
  return r.prAction === "merged" ? "pr-merged" : r.prAction === "commented" ? "pr-commented" : r.prAction === "opened" ? "pr-opened" : r.prAction === "draftOpened" ? "draft-opened" : r.prAction === "pushed" ? "pr-pushed" : r.ignoreDraft === !1 && r.onlyOnce === !0 ? "draft-opened" : r.ignoreDraft === !0 && r.onlyOnce === !0 ? "pr-opened" : "pr-pushed";
}
i(gWr, "getGitPrSubtype");
function UFe(r) {
  const e = ng(r);
  if (e === "cron") {
    const a = I1e(r),
      s = Pq(a.expression),
      {
        hour: l,
        dayOfWeek: u,
        minute: p
      } = JDe(a.expression),
      m = `${l.toString().padStart(2, "0")}:${p.toString().padStart(2, "0")}`;
    switch (s) {
      case "every-hour":
        return "Every hour";
      case "every-day":
        return `Every day at ${`${l.toString().padStart(2, "0")}:${p.toString().padStart(2, "0")}`} ${VC()}`;
      case "every-week":
        return `Every ${ej[u]} at ${m} ${VC()}`;
      case "custom":
        return "Custom schedule";
    }
  }
  if (e === "git_pr") {
    const a = k8(r),
      s = gWr(a);
    return fKt[s];
  }
  if (e === "git_label") return "Label";
  if (e === "git_push") return "Push";
  if (e === "git_ci_completed") return "Checks completed";
  if (e === "git_issue_comment") return "Issue comment";
  if (e === "git_pr_review_comment") return "PR review comment";
  if (e === "git_pr_review") {
    const a = R1e(r),
      s = [];
    return a.onApproved && s.push("approved"), a.onChangesRequested && s.push("changes requested"), a.onCommented && s.push("commented"), s.length === 1 ? `PR review ${s[0]}` : "PR review submission";
  }
  if (e === "git_review_thread") {
    const a = M1e(r);
    return a.onResolved && !a.onUnresolved ? "Review thread resolved" : !a.onResolved && a.onUnresolved ? "Review thread unresolved" : "Review thread";
  }
  if (e === "git_workflow_run") return "Workflow run completed";
  if (e === "slack") return "New message in channel";
  if (e === "slack_reaction_added") return "Reaction added to message";
  if (e === "microsoft_teams") return "New message in Teams channel";
  if (e === "microsoft_teams_channel_created" || e === "slack_channel_created") return "Channel created";
  if (e === "linear") {
    const a = BFe(r);
    return a.eventType !== null ? l1e[a.eventType] : "Linear event";
  }
  if (e === "webhook") return "Webhook";
  if (e === "pagerduty") {
    const a = j1e(r);
    return a.eventType !== null ? Mq[a.eventType] : "PagerDuty incident";
  }
  if (e === "sentry") {
    const a = qFe(r);
    return a.eventType !== null ? QP[a.eventType] : "Sentry issue";
  }
  return "Invalid trigger";
}
i(UFe, "getTriggerLabel");
function bWr(r) {
  if (!("repos" in r)) return [];
  const e = [],
    a = new Set();
  for (const s of r.repos) {
    const {
      owner: l,
      name: u
    } = Bq(T1e(s));
    if (u === "") continue;
    const p = l === "" ? u : `${l}/${u}`;
    a.has(p) || (a.add(p), e.push({
      owner: l,
      name: u
    }));
  }
  if (e.length > 0) {
    const s = new Map();
    for (const {
      name: l
    } of e) s.set(l, (s.get(l) ?? 0) + 1);
    return e.map(({
      owner: l,
      name: u
    }) => l !== "" && (s.get(u) ?? 0) > 1 ? `${l}/${u}` : u);
  }
  if (r.kind === "gitPullRequest") {
    const s = r.orgs.map(l => jYt(l).trim()).filter(l => l !== "");
    return [...new Set(s)];
  }
  return [];
}
i(bWr, "getTriggerScopeDisplayNames");
var yWr = 2;
function L1e(r) {
  const e = UFe(r),
    a = bWr(r);
  if (a.length === 0) return e;
  const s = a.slice(0, yWr).join(", "),
    l = a.length - yWr;
  return l > 0 ? `${e} in ${s} +${l}` : `${e} in ${s}`;
}
i(L1e, "getTriggerLabelWithScope");
function wWr(r) {
  if (Xir(r)) return "origin";
  let e;
  try {
    e = new URL(r).hostname.toLowerCase();
  } catch {
    return;
  }
  const a = e.startsWith("www.") ? e.slice(4) : e;
  if (a === "github.com" || a.startsWith("github.")) return "github";
  if (a === "gitlab.com" || a.startsWith("gitlab.")) return "gitlab";
  if (a === "bitbucket.org" || a.startsWith("bitbucket.")) return "bitbucket";
  if (a === "dev.azure.com" || a.endsWith(".visualstudio.com")) return "azure-devops";
}
i(wWr, "getScmTriggerProviderForRepoUrl");