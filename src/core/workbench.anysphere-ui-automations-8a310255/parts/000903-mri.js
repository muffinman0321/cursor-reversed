function mri(r) {
  const e = svi(57),
    {
      isOpen: a,
      automationId: s,
      teamId: l,
      currentOwnerUserId: u,
      onClose: p,
      members: m,
      isLoadingMembers: b,
      membersError: g,
      isSubmitting: _,
      onReassignOwner: k
    } = r,
    [x, C] = OYn(""),
    [E, A] = OYn(null),
    $ = cvi(null),
    {
      toast: I
    } = L0();
  let R;
  if (e[0] !== u || e[1] !== m || e[2] !== x) {
    const ge = x.trim().toLowerCase();
    R = m.filter(we => we.userId !== u && pri(we, ge)), e[0] = u, e[1] = m, e[2] = x, e[3] = R;
  } else R = e[3];
  const M = R;
  let P;
  e[4] !== M || e[5] !== E ? (P = E === null ? null : M.find(ge => ge.userId === E) ?? null, e[4] = M, e[5] = E, e[6] = P) : P = e[6];
  const j = P,
    L = j !== null && !_;
  if (!a) return null;
  let z;
  e[7] !== p ? (z = i(() => {
    C(""), A(null), p();
  }, "t3"), e[7] = p, e[8] = z) : z = e[8];
  const B = z;
  let F;
  e[9] !== _ || e[10] !== B ? (F = i(() => {
    _ || B();
  }, "t4"), e[9] = _, e[10] = B, e[11] = F) : F = e[11];
  const q = F;
  let H;
  e[12] !== s || e[13] !== k || e[14] !== B || e[15] !== j || e[16] !== I ? (H = i(async () => {
    if (j !== null) try {
      await k({
        automationId: s,
        newOwnerUserId: j.userId
      }), I.success(`Owner changed to ${j.displayName}`), B();
    } catch (ge) {
      const we = ge;
      I.error(dri(we));
    }
  }, "t5"), e[12] = s, e[13] = k, e[14] = B, e[15] = j, e[16] = I, e[17] = H) : H = e[17];
  const Z = H;
  let V;
  e[18] !== q ? (V = i(ge => {
    ge || q();
  }, "t6"), e[18] = q, e[19] = V) : V = e[19];
  let K;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (K = Eb(rd.Header, {
    title: "Change owner",
    description: "Transfer this automation to another team member.",
    children: Eb(rd.Close, {})
  }), e[20] = K) : K = e[20];
  const X = l === void 0 || _;
  let J;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (J = i(ge => C(ge.target.value), "t9"), e[21] = J) : J = e[21];
  let te;
  e[22] !== x || e[23] !== X ? (te = Eb(B$, {
    "aria-label": "Search team members",
    disabled: X,
    onChange: J,
    placeholder: "Search members",
    ref: $,
    value: x
  }), e[22] = x, e[23] = X, e[24] = te) : te = e[24];
  let ne;
  e[25] !== M || e[26] !== b || e[27] !== _ || e[28] !== x || e[29] !== j?.userId || e[30] !== l ? (ne = l === void 0 ? Eb(rd.ListRow, {
    label: Eb(xo, {
      color: "secondary",
      children: "No team found for this automation."
    }),
    multiline: !0
  }) : b ? Eb(rd.ListRow, {
    label: Eb(xo, {
      color: "secondary",
      children: "Loading members..."
    }),
    multiline: !0
  }) : M.length === 0 ? Eb(rd.ListRow, {
    label: Eb(xo, {
      color: "secondary",
      children: x.trim() === "" ? "No eligible members" : "No members found"
    }),
    multiline: !0
  }) : M.map(ge => {
    const we = j?.userId === ge.userId;
    return Eb(rd.ListRow, {
      disabled: _,
      label: C$e("span", {
        className: "ui-euugli ui-78zum5 ui-dt5ytf ui-1cy8zhl ui-137clkk",
        children: [Eb(xo, {
          color: "primary",
          size: "md",
          truncate: !0,
          children: ge.displayName
        }), ge.email !== void 0 && ge.email.trim() !== "" ? Eb(xo, {
          color: "tertiary",
          size: "sm",
          truncate: !0,
          children: ge.email
        }) : null]
      }),
      multiline: !0,
      onClick: () => A(ge.userId),
      selected: we,
      trailing: we ? Eb(Mn, {
        color: "secondary",
        name: "check",
        size: "sm"
      }) : null
    }, ge.userId);
  }), e[25] = M, e[26] = b, e[27] = _, e[28] = x, e[29] = j?.userId, e[30] = l, e[31] = ne) : ne = e[31];
  let ie;
  e[32] !== ne ? (ie = Eb(rd.List, {
    "aria-label": "Team members",
    selectable: !0,
    children: ne
  }), e[32] = ne, e[33] = ie) : ie = e[33];
  let W;
  e[34] !== g ? (W = g !== null ? Eb("div", {
    className: "ui-vqhhvk",
    children: Eb(xo, {
      color: "red",
      size: "sm",
      children: "Failed to load team members."
    })
  }) : null, e[34] = g, e[35] = W) : W = e[35];
  let oe;
  e[36] !== te || e[37] !== ie || e[38] !== W ? (oe = Eb(rd.Content, {
    children: C$e("div", {
      className: "ui-78zum5 ui-dt5ytf ui-1oot3zn",
      children: [te, ie, W]
    })
  }), e[36] = te, e[37] = ie, e[38] = W, e[39] = oe) : oe = e[39];
  let le;
  e[40] !== q || e[41] !== _ ? (le = Eb($a, {
    disabled: _,
    onClick: q,
    size: "sm",
    variant: "outline",
    children: "Cancel"
  }), e[40] = q, e[41] = _, e[42] = le) : le = e[42];
  const Q = !L;
  let ce;
  e[43] !== Z ? (ce = i(() => void Z(), "t17"), e[43] = Z, e[44] = ce) : ce = e[44];
  const de = _ ? "Changing..." : "Change owner";
  let pe;
  e[45] !== Q || e[46] !== ce || e[47] !== de ? (pe = Eb($a, {
    disabled: Q,
    onClick: ce,
    size: "sm",
    variant: "secondary",
    children: de
  }), e[45] = Q, e[46] = ce, e[47] = de, e[48] = pe) : pe = e[48];
  let ye;
  e[49] !== le || e[50] !== pe ? (ye = C$e(rd.Footer, {
    children: [le, pe]
  }), e[49] = le, e[50] = pe, e[51] = ye) : ye = e[51];
  let ue;
  return e[52] !== a || e[53] !== oe || e[54] !== ye || e[55] !== V ? (ue = C$e(rd, {
    "aria-label": "Change owner",
    initialFocus: $,
    onOpenChange: V,
    open: a,
    size: "lg",
    children: [K, oe, ye]
  }), e[52] = a, e[53] = oe, e[54] = ye, e[55] = V, e[56] = ue) : ue = e[56], ue;
}
i(mri, "ChangeOwnerModal"), Aa(), Li();
var CDi = {
  base: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-11twubx",
    k7Eaqz: "ui-euugli",
    $$css: !0
  }
};
function fri() {
  return CDi.base;
}
i(fri, "automationsEnvironmentHeaderStyleForProps");
var SDi = {
  base: {
    kMwMTN: "ui-r0puq2",
    $$css: !0
  }
};
function hri() {
  return SDi.base;
}
i(hri, "automationsHeaderTargetButtonLabelWarningStyleForProps");
var EDi = 260;
function gri({
  workflowGitRepo: r,
  workflowGitBranch: e,
  onBranchSelect: a,
  readOnly: s
}) {
  const l = L0(),
    [u, p] = pvi(""),
    [m] = p0e(u, 200),
    b = r?.htmlUrl ?? "",
    g = dvi(() => r !== void 0 && d1e(r.repoNodeId) ? {
      owner: r.owner,
      name: r.name
    } : void 0, [r]),
    {
      data: _
    } = l.useRepositoryBranches({
      repoUrl: b,
      search: m,
      originRepoIdentifier: g
    }),
    k = _?.branches ?? [],
    x = k.find(M => M.isDefault),
    C = k.filter(M => !M.isDefault),
    E = x?.name ?? _?.defaultBranch,
    A = e === "" && E !== void 0;
  uvi(() => {
    A && E && a(E);
  }, [A, E, b, a]);
  const $ = e !== "" ? e : E ?? (_ === void 0 ? "\u2026" : "Select a branch"),
    I = [];
  x != null && I.push({
    id: "default",
    title: "Default",
    items: [x.name]
  }), C.length > 0 && I.push({
    id: "branches",
    title: x != null ? "Branches" : void 0,
    items: C.map(M => M.name)
  });
  const R = m ? "No branches found" : b === "" ? "Select a repository first" : "Loading branches...";
  return sme(mn.Root, {
    filteredItems: I,
    groups: I,
    inputValue: u,
    mode: "selection",
    onInputValueChange: p,
    onOpenChange: M => {
      M || p("");
    },
    onValueChange: M => {
      M != null && a(M);
    },
    value: e === "" ? null : e,
    children: [Kk(mn.Trigger, {
      disabled: s,
      children: sme($a, {
        "aria-label": $,
        disabled: s,
        size: "sm",
        variant: "text",
        children: [$, Kk(Mn, {
          name: "chevron-down",
          size: "base",
          color: "tertiary"
        })]
      })
    }), sme(mn.Content, {
      "aria-label": "Select branch",
      maxHeight: "min(340px, calc(100vh - 14rem))",
      width: EDi,
      children: [Kk(mn.Input, {
        "aria-label": "Search branches",
        placeholder: "Search branches..."
      }), Kk(mn.List, {
        children: I.map(M => Kk(mn.Section, {
          group: M,
          title: M.title ?? null,
          children: P => Kk(mn.Item, {
            value: P,
            trailing: Kk(mn.ItemIndicator, {}),
            children: P
          }, P)
        }, M.id))
      }), k.length === 0 ? Kk(mn.EmptyState, {
        children: R
      }) : null]
    })]
  });
}
i(gri, "HeaderBranchPicker");
function bri(r) {
  const e = lvi(117),
    {
      readOnly: a,
      environmentOnly: s,
      defaultEnvironmentSelectionEnabled: l,
      isNoRepositorySelected: u,
      inlinePrivateWorkerState: p,
      workflowGitRepo: m,
      selectedWorkflowEnvironmentId: b,
      workflowMultiRepos: g,
      isWorkflowMultiRepoSelectionActive: _,
      workflowEnvironments: k,
      onWorkflowGitRepoChange: x,
      onWorkflowEnvironmentSelect: C,
      onSelectMultipleWorkflowRepos: E,
      onSelectSingleWorkflowRepo: A,
      onWorkflowMultiRepoSelect: $,
      onWorkflowMultiRepoDeselect: I,
      onClearWorkflowTarget: R,
      includeTeamOwnedRepos: M,
      teamScopeOnly: P,
      getMultiRepoSelectionDisabledReason: j,
      RepositoryDropdownComponent: L,
      PrivateWorkerProviderDropdownComponent: z,
      hasGitTrigger: B,
      hasNonGitTrigger: F,
      workflowRepoHasError: q,
      workflowGitBranch: H,
      onWorkflowGitBranchChange: Z,
      hideBranch: V,
      cloudEnvironments: K,
      selectedCloudEnvironmentId: X,
      onSelectCloudEnvironment: J,
      onSelectNoEnvironment: te,
      isNoEnvironmentSelected: ne,
      onAddEnvironmentClick: ie,
      onRepositoryPickerOpenChange: W
    } = r,
    oe = a === void 0 ? !1 : a,
    le = s === void 0 ? !1 : s,
    Q = l === void 0 ? !1 : l,
    ce = u === void 0 ? !1 : u;
  let de, pe, ye, ue, ge, we, Ce, Ae, Se, je, He, Ue, et, ut;
  if (e[0] !== b || e[1] !== F || e[2] !== q || e[3] !== V || e[4] !== g || e[5] !== _ || e[6] !== M || e[7] !== P || e[8] !== B || e[9] !== k || e[10] !== m) {
    et = g === void 0 ? [] : g, we = _ === void 0 ? !1 : _, ge = M === void 0 ? !1 : M, He = P === void 0 ? !1 : P, pe = B === void 0 ? !1 : B, ye = F === void 0 ? !1 : F, ut = q === void 0 ? !1 : q, ue = V === void 0 ? !1 : V;
    let Hn;
    e[25] !== b || e[26] !== k ? (Hn = k?.find(Dr => Dr.id === b || Dr.publicId === b), e[25] = b, e[26] = k, e[27] = Hn) : Hn = e[27], Ce = Hn;
    let Gt;
    e[28] !== Ce?.name ? (Gt = Ce?.name?.trim(), e[28] = Ce?.name, e[29] = Gt) : Gt = e[29];
    const vn = Gt;
    Ae = vn !== void 0 && vn !== "", Se = Ce?.repoConfig?.repos?.length ?? 0;
    let On;
    e[30] !== Se ? (On = Se > 1 ? H$(Se) : void 0, e[30] = Se, e[31] = On) : On = e[31];
    const Bn = On;
    let pr;
    e[32] !== m ? (pr = m !== void 0 ? Yy(`${m.owner}/${m.name}`) : "Select environment", e[32] = m, e[33] = pr) : pr = e[33];
    const on = pr;
    let zn;
    e[34] !== on || e[35] !== Ce || e[36] !== Ae || e[37] !== vn || e[38] !== Bn ? (zn = Ae ? vn : Bn !== void 0 ? Bn : Ce !== void 0 ? y0e(Ce) : on, e[34] = on, e[35] = Ce, e[36] = Ae, e[37] = vn, e[38] = Bn, e[39] = zn) : zn = e[39];
    const gn = zn,
      Ke = et.length;
    Ue = et.map(wee);
    let $r;
    e[40] !== gn || e[41] !== we || e[42] !== Ke ? ($r = we ? Ke > 0 ? H$(Ke) : "Select repos" : gn, e[40] = gn, e[41] = we, e[42] = Ke, e[43] = $r) : $r = e[43], de = $r, je = we ? et.map(wri).join(", ") : Bn !== void 0 && !Ae ? J1e(Ce) || Bn : void 0, e[0] = b, e[1] = F, e[2] = q, e[3] = V, e[4] = g, e[5] = _, e[6] = M, e[7] = P, e[8] = B, e[9] = k, e[10] = m, e[11] = de, e[12] = pe, e[13] = ye, e[14] = ue, e[15] = ge, e[16] = we, e[17] = Ce, e[18] = Ae, e[19] = Se, e[20] = je, e[21] = He, e[22] = Ue, e[23] = et, e[24] = ut;
  } else de = e[11], pe = e[12], ye = e[13], ue = e[14], ge = e[15], we = e[16], Ce = e[17], Ae = e[18], Se = e[19], je = e[20], He = e[21], Ue = e[22], et = e[23], ut = e[24];
  const nt = je,
    Ve = Ce !== void 0 && !Ae && Se > 1 && E !== void 0,
    Ie = m !== void 0 || Ce !== void 0 || we,
    De = ce,
    Ze = pe && !ye,
    at = De ? Ree : Ie ? de : Ze ? "Repository from Git Trigger" : "Select repository",
    Me = Ze ? "Runs on the repository that triggers the automation. Select a multi-repo environment to give the agent access to other repositories as well." : pe && ye ? "Required because some of your triggers (Slack, cron, etc.) don't run on a specific repository. Git triggers will still use their own repo unless this is set to a multi-repo environment." : void 0,
    We = De ? void 0 : Ie ? nt : Me,
    re = Ze ? "Repository from Git Trigger" : Ree,
    Je = Ze ? Me : void 0,
    rt = Ze ? "github" : "home",
    lt = ce || Ze && !Ie,
    Fe = ut && !Ie && !De,
    ze = !oe && x !== void 0,
    Re = (Q || Ze) && R !== void 0,
    vt = m === void 0 ? b : void 0,
    Rt = m,
    ht = p.showControls && (le || Ie && !De) && z !== void 0,
    wt = !le && !ue && !we && Rt !== void 0 && !De && Z !== void 0;
  let dn;
  e[44] !== at || e[45] !== We || e[46] !== E || e[47] !== Ve || e[48] !== Fe ? (dn = i(function (Gt) {
    const {
        ref: vn,
        onClick: On,
        isOpen: Bn,
        disabled: pr
      } = Gt,
      on = pr === void 0 ? !1 : pr;
    return sme($a, {
      ref: vn,
      type: "button",
      variant: "text",
      size: "sm",
      disabled: on,
      onClick: () => {
        if (!on) {
          if (Ve) {
            E(), setTimeout(On, 0);
            return;
          }
          On();
        }
      },
      title: We,
      "aria-expanded": Bn,
      children: [Fe ? Kk("span", {
        className: Ne({
          rootClass: "ui-automations-header-target-button__label--warning",
          stylexStyles: hri(),
          className: "automations-header-target-button__label--warning"
        }).className,
        children: at
      }) : at, Kk(Mn, {
        name: "chevron-down",
        size: "base",
        color: Fe ? "yellow" : "tertiary"
      })]
    });
  }, "renderHeaderTargetTrigger"), e[44] = at, e[45] = We, e[46] = E, e[47] = Ve, e[48] = Fe, e[49] = dn) : dn = e[49];
  const Vt = dn;
  let bn;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (bn = Ne({
    rootClass: "ui-automations-environment-header",
    stylexStyles: fri(),
    className: "automations-environment-header"
  }), e[50] = bn) : bn = e[50];
  let St;
  e[51] !== L || e[52] !== ze || e[53] !== Re || e[54] !== rt || e[55] !== lt || e[56] !== re || e[57] !== Je || e[58] !== le || e[59] !== j || e[60] !== at || e[61] !== ge || e[62] !== Ze || e[63] !== we || e[64] !== R || e[65] !== W || e[66] !== E || e[67] !== A || e[68] !== C || e[69] !== Z || e[70] !== x || e[71] !== I || e[72] !== $ || e[73] !== Vt || e[74] !== vt || e[75] !== He || e[76] !== k || e[77] !== m || e[78] !== Ue || e[79] !== et ? (St = !le && (L !== void 0 && ze ? Kk(L, {
    environmentTargetsOnly: Ze,
    selectedRepo: m,
    multiSelect: we,
    selectedRepos: we ? Ue : void 0,
    onRepoSelect: Hn => {
      we ? $?.(Hn) : (x(Hn), Z?.(""));
    },
    onRepoDeselect: I,
    allowClearSelection: Re,
    isNoRepositorySelected: lt,
    onClearSelection: R,
    clearSelectionLabel: re,
    clearSelectionIconName: rt,
    clearSelectionTooltip: Je,
    getRepoDisabledReason: j === void 0 ? void 0 : Hn => j(et, Hn),
    onSelectMultipleRepositories: E,
    onSelectSingleRepository: A,
    environments: k,
    selectedEnvironmentId: vt,
    onEnvironmentSelect: C,
    placeholderText: at,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: ge,
    teamScopeOnly: He,
    renderTrigger: Vt,
    onOpenChange: W
  }) : Vt({
    onClick: yri,
    isOpen: !1,
    disabled: !0
  })), e[51] = L, e[52] = ze, e[53] = Re, e[54] = rt, e[55] = lt, e[56] = re, e[57] = Je, e[58] = le, e[59] = j, e[60] = at, e[61] = ge, e[62] = Ze, e[63] = we, e[64] = R, e[65] = W, e[66] = E, e[67] = A, e[68] = C, e[69] = Z, e[70] = x, e[71] = I, e[72] = $, e[73] = Vt, e[74] = vt, e[75] = He, e[76] = k, e[77] = m, e[78] = Ue, e[79] = et, e[80] = St) : St = e[80];
  let qt;
  e[81] !== Rt || e[82] !== Z || e[83] !== oe || e[84] !== wt || e[85] !== H ? (qt = wt ? Kk(gri, {
    workflowGitRepo: Rt,
    workflowGitBranch: H ?? "",
    onBranchSelect: Z,
    readOnly: oe
  }) : null, e[81] = Rt, e[82] = Z, e[83] = oe, e[84] = wt, e[85] = H, e[86] = qt) : qt = e[86];
  let fn;
  e[87] !== z || e[88] !== K || e[89] !== ne || e[90] !== ie || e[91] !== J || e[92] !== te || e[93] !== p.handleDisablePrivateWorker || e[94] !== p.handleSelectPool || e[95] !== p.handleSelectWorker || e[96] !== p.onSelectSelfHosted || e[97] !== p.poolRepos || e[98] !== p.poolReposLoadError || e[99] !== p.poolReposLoading || e[100] !== p.privateWorkerName || e[101] !== p.privateWorkerWorkspacePath || e[102] !== p.privateWorkers || e[103] !== p.recentPrivateWorkers || e[104] !== p.repoLessPools || e[105] !== p.requirePrivateWorkers || e[106] !== p.selectedPool || e[107] !== p.showSelfHostedOption || e[108] !== p.useCursordCluster || e[109] !== oe || e[110] !== X || e[111] !== ht ? (fn = ht ? Kk(z, {
    useCursordCluster: p.useCursordCluster,
    selectedPrivateWorkerName: p.privateWorkerName,
    selectedPrivateWorkerWorkspacePath: p.privateWorkerWorkspacePath,
    requirePrivateWorkers: p.requirePrivateWorkers,
    showSelfHostedOption: p.showSelfHostedOption,
    privateWorkers: p.privateWorkers,
    recentPrivateWorkers: p.recentPrivateWorkers,
    onDisablePrivateWorkerMode: p.handleDisablePrivateWorker,
    onSelectSelfHosted: p.onSelectSelfHosted,
    onSelectWorker: p.handleSelectWorker,
    poolRepos: p.poolRepos,
    repoLessPools: p.repoLessPools,
    poolReposLoading: p.poolReposLoading,
    poolReposLoadError: p.poolReposLoadError,
    selectedPool: p.selectedPool,
    onSelectPool: p.handleSelectPool,
    readOnly: oe,
    cloudEnvironments: K,
    selectedCloudEnvironmentId: X,
    onSelectCloudEnvironment: J,
    onSelectNoEnvironment: te,
    isNoEnvironmentSelected: ne,
    onAddEnvironmentClick: ie
  }) : null, e[87] = z, e[88] = K, e[89] = ne, e[90] = ie, e[91] = J, e[92] = te, e[93] = p.handleDisablePrivateWorker, e[94] = p.handleSelectPool, e[95] = p.handleSelectWorker, e[96] = p.onSelectSelfHosted, e[97] = p.poolRepos, e[98] = p.poolReposLoadError, e[99] = p.poolReposLoading, e[100] = p.privateWorkerName, e[101] = p.privateWorkerWorkspacePath, e[102] = p.privateWorkers, e[103] = p.recentPrivateWorkers, e[104] = p.repoLessPools, e[105] = p.requirePrivateWorkers, e[106] = p.selectedPool, e[107] = p.showSelfHostedOption, e[108] = p.useCursordCluster, e[109] = oe, e[110] = X, e[111] = ht, e[112] = fn) : fn = e[112];
  let Rn;
  return e[113] !== St || e[114] !== qt || e[115] !== fn ? (Rn = sme("div", {
    className: bn.className,
    children: [St, qt, fn]
  }), e[113] = St, e[114] = qt, e[115] = fn, e[116] = Rn) : Rn = e[116], Rn;
}
i(bri, "EnvironmentSection");
function yri() {}
i(yri, "_temp2");
function wri(r) {
  return `${r.owner}/${r.name}`;
}
i(wri, "_temp");
var I3 = {};
Qr(I3, {
  Arrow: () => Fri,
  Backdrop: () => Eri,
  Group: () => Uri,
  GroupLabel: () => Gri,
  Icon: () => Cri,
  Item: () => Pri,
  ItemIndicator: () => jri,
  ItemText: () => Dri,
  Label: () => vri,
  List: () => Mri,
  Popup: () => Iri,
  Portal: () => Sri,
  Positioner: () => Tri,
  Root: () => _ri,
  ScrollDownArrow: () => zri,
  ScrollUpArrow: () => Bri,
  Separator: () => jDi,
  Trigger: () => kri,
  Value: () => xri
}), _C(), b1(), OT(), Co(), yc(), Ol();
var urn = yY.createContext(void 0);
urn.displayName = "SelectRootContext";
var drn = yY.createContext(void 0);
drn.displayName = "SelectRootPropsContext";
var prn = yY.createContext(void 0);
prn.displayName = "SelectFloatingContext";
function dv() {
  const r = yY.useContext(urn);
  if (r === void 0) throw new Error("Base UI: SelectRootContext is missing. Select parts must be placed within <Select.Root>.");
  return r;
}
i(dv, "useSelectRootContext");
function P0e() {
  const r = yY.useContext(drn);
  if (r === void 0) throw new Error("Base UI: SelectRootPropsContext is missing. Select parts must be placed within <Select.Root>.");
  return r;
}
i(P0e, "useSelectRootPropsContext");
function mrn() {
  const r = yY.useContext(prn);
  if (r === void 0) throw new Error("Base UI: SelectFloatingContext is missing. Select parts must be placed within <Select.Root>.");
  return r;
}
i(mrn, "useSelectFloatingContext");
var ADi = {
  id: i(r => r.id, "id"),
  labelId: i(r => r.labelId, "labelId"),
  modal: i(r => r.modal, "modal"),
  items: i(r => r.items, "items"),
  itemToStringLabel: i(r => r.itemToStringLabel, "itemToStringLabel"),
  isItemEqualToValue: i(r => r.isItemEqualToValue, "isItemEqualToValue"),
  value: i(r => r.value, "value"),
  hasSelectedValue: i(r => {
    const {
      value: e,
      multiple: a,
      itemToStringValue: s
    } = r;
    return e == null ? !1 : a && Array.isArray(e) ? e.length > 0 : d6(e, s) !== "";
  }, "hasSelectedValue"),
  hasNullItemLabel: i((r, e) => e ? NJt(r.items) : !1, "hasNullItemLabel"),
  open: i(r => r.open, "open"),
  mounted: i(r => r.mounted, "mounted"),
  forceMount: i(r => r.forceMount, "forceMount"),
  transitionStatus: i(r => r.transitionStatus, "transitionStatus"),
  openMethod: i(r => r.openMethod, "openMethod"),
  activeIndex: i(r => r.activeIndex, "activeIndex"),
  selectedIndex: i(r => r.selectedIndex, "selectedIndex"),
  isActive: i((r, e) => r.activeIndex === e, "isActive"),
  isSelected: i((r, e) => {
    const a = r.isItemEqualToValue,
      s = r.value;
    return r.multiple ? Array.isArray(s) && s.some(l => A3(e, l, a)) : A3(e, s, a);
  }, "isSelected"),
  isSelectedByFocus: i((r, e) => r.selectedIndex === e, "isSelectedByFocus"),
  popupProps: i(r => r.popupProps, "popupProps"),
  triggerProps: i(r => r.triggerProps, "triggerProps"),
  triggerElement: i(r => r.triggerElement, "triggerElement"),
  positionerElement: i(r => r.positionerElement, "positionerElement"),
  listElement: i(r => r.listElement, "listElement"),
  popupSide: i(r => r.popupSide, "popupSide"),
  scrollUpArrowVisible: i(r => r.scrollUpArrowVisible, "scrollUpArrowVisible"),
  scrollDownArrowVisible: i(r => r.scrollDownArrowVisible, "scrollDownArrowVisible"),
  hasScrollArrows: i(r => r.hasScrollArrows, "hasScrollArrows")
};
Hc(), tc();
var YC = 1;
function Dze(r, e) {
  return Math.max(0, r - e);
}
i(Dze, "getMaxScrollOffset");
function j0e(r, e) {
  if (e <= 0) return 0;
  const a = JP(r, 0, e),
    s = a,
    l = e - a,
    u = s <= YC,
    p = l <= YC;
  return u && p ? s <= l ? 0 : e : u ? 0 : p ? e : a;
}
i(j0e, "normalizeScrollOffset"), X_();
function _ri(r) {
  const {
      id: e,
      value: a,
      defaultValue: s = null,
      onValueChange: l,
      open: u,
      defaultOpen: p = !1,
      onOpenChange: m,
      name: b,
      form: g,
      autoComplete: _,
      disabled: k = !1,
      readOnly: x = !1,
      required: C = !1,
      modal: E = !0,
      actionsRef: A,
      inputRef: $,
      onOpenChangeComplete: I,
      items: R,
      multiple: M = !1,
      itemToStringLabel: P,
      itemToStringValue: j,
      isItemEqualToValue: L = aOe,
      highlightItemOnHover: z = !0,
      children: B
    } = r,
    {
      clearErrors: F
    } = g8(),
    {
      setDirty: q,
      setTouched: H,
      setFocused: Z,
      validityData: V,
      setFilled: K,
      name: X,
      disabled: J,
      validation: te,
      validationMode: ne
    } = Bg(),
    ie = z$({
      id: e
    }),
    W = J || k,
    oe = X ?? b,
    [le, Q] = c3({
      controlled: a,
      default: M ? s ?? w0 : s,
      name: "Select",
      state: "value"
    }),
    [ce, de] = c3({
      controlled: u,
      default: p,
      name: "Select",
      state: "open"
    }),
    pe = Rg.useRef([]),
    ye = Rg.useRef([]),
    ue = Rg.useRef(null),
    ge = Rg.useRef(null),
    we = Rg.useRef(0),
    Ce = Rg.useRef(null),
    Ae = Rg.useRef([]),
    Se = Rg.useRef(!1),
    je = Rg.useRef(null),
    He = Rg.useRef(null),
    Ue = Rg.useRef({
      allowSelectedMouseUp: !1,
      allowUnselectedMouseUp: !1,
      dragY: 0
    }),
    et = Rg.useRef(!1),
    ut = Rg.useRef(le),
    {
      mounted: nt,
      setMounted: Ve,
      transitionStatus: Ie
    } = xw(ce),
    {
      openMethod: De,
      triggerProps: Ze
    } = $De(ce),
    Ge = Km(() => new Eq({
      id: ie,
      labelId: void 0,
      modal: E,
      multiple: M,
      itemToStringLabel: P,
      itemToStringValue: j,
      isItemEqualToValue: L,
      value: le,
      open: ce,
      mounted: nt,
      transitionStatus: Ie,
      items: R,
      forceMount: !1,
      openMethod: null,
      activeIndex: null,
      selectedIndex: null,
      popupProps: yl,
      triggerProps: yl,
      triggerElement: null,
      positionerElement: null,
      listElement: null,
      popupSide: null,
      scrollUpArrowVisible: !1,
      scrollDownArrowVisible: !1,
      hasScrollArrows: !1
    }, {
      setValue: ec,
      setOpen: ec,
      handleScrollArrowVisibility: ec,
      onOpenChangeComplete: ec,
      listRef: pe,
      popupRef: ue,
      scrollHandlerRef: ge,
      scrollArrowsMountedCountRef: we,
      valueRef: Ce,
      valuesRef: Ae,
      labelsRef: ye,
      typingRef: Se,
      selectionRef: Ue,
      firstItemTextRef: je,
      selectedItemTextRef: He,
      alignItemWithTriggerActiveRef: et,
      initialValueRef: ut
    }, ADi)).current,
    at = Ge.useState("activeIndex"),
    Me = Ge.useState("selectedIndex"),
    We = Ge.useState("triggerElement"),
    re = Ge.useState("positionerElement"),
    Je = ZHt(De),
    rt = De ?? Je,
    lt = Rg.useMemo(() => M ? "" : d6(le, j), [M, le, j]),
    Fe = Rg.useMemo(() => M && Array.isArray(le) ? le.map(on => d6(on, j)) : d6(le, j), [M, le, j]),
    ze = rf(We),
    Re = Hr(() => Fe);
  XQ(ze, ie, le, Re, !W, b);
  const vt = M ? Array.isArray(le) && le.length > 0 : le != null && lt !== "";
  Lr(() => {
    K(vt);
  }, [vt, K]), Lr(i(function () {
    const zn = hee(Ae.current, le, L, M);
    zn === null && (He.current = null), !ce && Ge.set("selectedIndex", zn);
  }, "syncSelectedIndex"), [M, ce, le, L, Ge]), r6(le, () => {
    F(oe), q(TJt(le, V.initialValue, L)), te.change(le);
  });
  const Rt = Hr((on, zn) => {
      m?.(on, zn), !zn.isCanceled && (de(on), !on && (zn.reason === fr.focusOut || zn.reason === fr.outsidePress) && (H(!0), Z(!1), ne === "onBlur" && te.commit(le)));
    }),
    ht = Hr(() => {
      Ve(!1), Ge.update({
        activeIndex: null,
        openMethod: null,
        scrollUpArrowVisible: !1,
        scrollDownArrowVisible: !1
      }), I?.(!1);
    });
  jb({
    enabled: !A,
    open: ce,
    ref: ue,
    onComplete() {
      ce || ht();
    }
  }), Rg.useImperativeHandle(A, () => ({
    unmount: ht
  }), [ht]);
  const wt = Hr((on, zn) => {
      l?.(on, zn), !zn.isCanceled && Q(on);
    }),
    dn = Hr(on => {
      const zn = Dze(on.scrollHeight, on.clientHeight),
        gn = j0e(on.scrollTop, zn),
        Ke = gn > 0,
        $r = gn < zn;
      Ge.set("scrollUpArrowVisible", Ke), Ge.set("scrollDownArrowVisible", $r);
    }),
    Vt = MHt({
      open: ce,
      onOpenChange: Rt,
      elements: {
        reference: We,
        floating: re
      }
    }),
    bn = FQ(Vt, {
      enabled: !W,
      event: "mousedown"
    }),
    St = OQ(Vt),
    qt = lDe(Vt, {
      enabled: !W,
      listRef: pe,
      activeIndex: at,
      selectedIndex: Me,
      disabledIndices: w0,
      onNavigate(on) {
        on === null && !ce || Ge.set("activeIndex", on);
      },
      focusItemOnHover: z
    }),
    fn = uDe(Vt, {
      enabled: !W && (ce || !x && !M),
      listRef: ye,
      activeIndex: at,
      selectedIndex: Me,
      disabledIndices: i(on => kDe(pe.current[on]), "disabledIndices"),
      onMatch(on) {
        ce ? Ge.set("activeIndex", on) : wt(Ae.current[on], Yi(fr.none));
      },
      onTyping(on) {
        Se.current = on;
      }
    }),
    Rn = Rg.useMemo(() => Xh(fn.reference, qt.reference, St.reference, bn.reference, Ze), [bn.reference, fn.reference, qt.reference, St.reference, Ze]),
    Hn = Rg.useMemo(() => Xh(Sbe, fn.floating, qt.floating, St.floating), [fn.floating, qt.floating, St.floating]),
    Gt = qt.item ?? yl;
  Ge.useContextCallback("setValue", wt), Ge.useContextCallback("setOpen", Rt), Ge.useContextCallback("handleScrollArrowVisibility", dn), Ge.useContextCallback("onOpenChangeComplete", I), kJt(() => {
    Ge.update({
      popupProps: Hn,
      triggerProps: Rn
    });
  }), Ge.useSyncedValues({
    id: ie,
    modal: E,
    multiple: M,
    value: le,
    open: ce,
    mounted: nt,
    transitionStatus: Ie,
    popupProps: Hn,
    triggerProps: Rn,
    items: R,
    itemToStringLabel: P,
    itemToStringValue: j,
    isItemEqualToValue: L,
    openMethod: rt
  });
  const vn = Rg.useMemo(() => ({
      disabled: W,
      readOnly: x,
      required: C,
      multiple: M,
      highlightItemOnHover: z,
      itemProps: Gt
    }), [W, x, C, M, z, Gt]),
    On = J_($, te.inputRef),
    Bn = M ? void 0 : oe,
    pr = Rg.useMemo(() => !M || !Array.isArray(le) || !oe ? null : le.map(on => {
      const zn = d6(on, j);
      return A$e("input", {
        type: "hidden",
        form: g,
        name: oe,
        value: zn,
        disabled: W
      }, zn);
    }), [M, le, g, oe, j, W]);
  return mvi(urn.Provider, {
    value: Ge,
    children: [A$e(drn.Provider, {
      value: vn,
      children: A$e(prn.Provider, {
        value: Vt,
        children: B
      })
    }), A$e("input", {
      ...te.getValidationProps(W, {
        onFocus() {
          Ge.state.triggerElement?.focus({
            focusVisible: !0
          });
        },
        onChange(on) {
          if (on.nativeEvent.defaultPrevented || W || x) return;
          const zn = on.currentTarget.value,
            gn = Yi(fr.none, on.nativeEvent);
          function Ke() {
            if (M) return;
            const $r = zn.toLowerCase();
            let Dr = Ae.current.findIndex(Vn => d6(Vn, j).toLowerCase() === $r || KC(Vn, P).toLowerCase() === $r);
            Dr === -1 && (Dr = Ae.current.findIndex((Vn, mr) => {
              const Ji = ye.current[mr];
              return Ji != null && Ji.toLowerCase() === $r;
            }));
            const Hi = Ae.current[Dr];
            Hi != null && wt(Hi, gn);
          }
          i(Ke, "handleChange"), Ge.set("forceMount", !0), queueMicrotask(Ke);
        }
      }),
      id: ie && Bn == null ? `${ie}-hidden-input` : void 0,
      form: g,
      name: Bn,
      autoComplete: _,
      value: lt,
      disabled: W,
      required: C && !(M && vt),
      readOnly: x,
      ref: On,
      style: oe ? jQ : xq,
      tabIndex: -1,
      "aria-hidden": !0,
      suppressHydrationWarning: !0
    }), pr]
  });
}
i(_ri, "SelectRoot"), Gi();
var vri = fvi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = p;
  delete m.id;
  const b = Bg(),
    g = dv(),
    _ = g.useState("triggerElement"),
    k = g.useState("id"),
    x = DJt(k),
    C = UDe({
      id: x,
      fallbackControlId: _?.id ?? k,
      setLabelId(E) {
        const A = typeof E == "function" ? E(g.state.labelId) : E;
        g.set("labelId", A);
      }
    });
  return Ui("div", e, {
    ref: a,
    state: b.state,
    props: [C, p],
    stateAttributesMapping: x3
  });
}, "SelectLabel"));
vri.displayName = "SelectLabel", Gp(), Gi(), X_(), Hc(), tc();
var HAa = MQ.popupOpen,
  VAa = MQ.pressed,
  TDi = "data-popup-side",
  $Di = 400,
  IDi = {
    ...jLe,
    ...x3,
    popupSide: i(r => r ? {
      [TDi]: r
    } : null, "popupSide"),
    value: i(() => null, "value")
  },
  kri = MAt.forwardRef(i(function (e, a) {
    const {
        render: s,
        className: l,
        id: u,
        disabled: p = !1,
        nativeButton: m = !0,
        style: b,
        ...g
      } = e,
      {
        setTouched: _,
        setFocused: k,
        validationMode: x,
        validation: C,
        state: E,
        disabled: A
      } = Bg(),
      {
        labelId: $
      } = Ky(),
      I = dv(),
      {
        readOnly: R,
        required: M,
        disabled: P
      } = P0e(),
      j = A || P || p,
      L = I.useState("open"),
      z = I.useState("mounted"),
      B = I.useState("value"),
      F = I.useState("triggerProps"),
      q = I.useState("positionerElement"),
      H = I.useState("listElement"),
      Z = I.useState("popupSide"),
      V = I.useState("id"),
      K = I.useState("labelId"),
      X = I.useState("hasSelectedValue"),
      J = z && q ? Z : null,
      te = u ?? V,
      ne = FJt($, K);
    z$({
      id: u
    });
    const ie = rf(q),
      W = MAt.useRef(null),
      {
        getButtonProps: oe,
        buttonRef: le
      } = v0({
        disabled: j,
        native: m
      }),
      Q = I.useStateSetter("triggerElement"),
      ce = ef(),
      de = ef(),
      pe = ef();
    MAt.useEffect(() => {
      if (L) return pe.start($Di, () => {
        I.context.selectionRef.current.allowUnselectedMouseUp = !0, I.context.selectionRef.current.allowSelectedMouseUp = !0;
      }), () => {
        pe.clear();
      };
      I.context.selectionRef.current = {
        allowSelectedMouseUp: !1,
        allowUnselectedMouseUp: !1,
        dragY: 0
      }, de.clear();
    }, [L, I, de, pe]);
    const ye = Xh(F, {
        id: te,
        role: "combobox",
        "aria-expanded": L,
        "aria-haspopup": "listbox",
        "aria-controls": L ? H?.id ?? ybe(q)?.id : void 0,
        "aria-labelledby": ne,
        "aria-readonly": R || void 0,
        "aria-required": M || void 0,
        tabIndex: j ? -1 : 0,
        onFocus(we) {
          k(!0), L && I.context.alignItemWithTriggerActiveRef.current && I.context.setOpen(!1, Yi(fr.none, we.nativeEvent)), ce.start(0, () => {
            I.set("forceMount", !0);
          });
        },
        onBlur(we) {
          Fa(q, we.relatedTarget) || (_(!0), k(!1), x === "onBlur" && C.commit(B));
        },
        onMouseDown(we) {
          if (L) return;
          const Ce = wc(we.currentTarget);
          function Ae(Se) {
            if (!W.current) return;
            const je = Se.target;
            Fa(W.current, je) || Fa(ie.current, je) || NDe(Se, W.current) || I.context.setOpen(!1, Yi(fr.cancelOpen, Se));
          }
          i(Ae, "handleMouseUp"), de.start(0, () => {
            Ce.addEventListener("mouseup", Ae, {
              once: !0
            });
          });
        }
      }, g, oe),
      ue = C.getValidationProps(j, ye);
    ue.role = "combobox";
    const ge = {
      ...E,
      open: L,
      disabled: j,
      value: B,
      readOnly: R,
      popupSide: J,
      placeholder: !X
    };
    return Ui("button", e, {
      ref: [a, W, le, Q],
      state: ge,
      stateAttributesMapping: IDi,
      props: ue
    });
  }, "SelectTrigger"));
kri.displayName = "SelectTrigger", Gi();
var NDi = {
    value: i(() => null, "value")
  },
  xri = hvi.forwardRef(i(function (e, a) {
    const {
        className: s,
        render: l,
        children: u,
        placeholder: p,
        style: m,
        ...b
      } = e,
      g = dv(),
      _ = g.useState("value"),
      k = g.useState("items"),
      x = g.useState("itemToStringLabel"),
      C = g.useState("hasSelectedValue"),
      E = !C && p != null && u == null,
      A = g.useState("hasNullItemLabel", E),
      $ = {
        value: _,
        placeholder: !C
      };
    let I = null;
    return typeof u == "function" ? I = u(_) : u != null ? I = u : E && !A ? I = p : Array.isArray(_) ? I = RJt(_, k, x) : I = sOe(_, k, x), Ui("span", e, {
      state: $,
      ref: [a, g.context.valueRef],
      props: [{
        children: I
      }, b],
      stateAttributesMapping: NDi
    });
  }, "SelectValue"));
xri.displayName = "SelectValue", Gi();
var Cri = gvi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    g = {
      open: dv().useState("open")
    };
  return Ui("span", e, {
    state: g,
    ref: a,
    props: [{
      "aria-hidden": !0,
      children: "\u25BC"
    }, p],
    stateAttributesMapping: hbe
  });
}, "SelectIcon"));
Cri.displayName = "SelectIcon";
var Sri = bvi.forwardRef(i(function (e, a) {
  const s = dv(),
    l = s.useState("mounted"),
    u = s.useState("forceMount");
  return l || u ? yvi(HLe, {
    ref: a,
    ...e
  }) : null;
}, "SelectPortal"));
Sri.displayName = "SelectPortal", Gi();