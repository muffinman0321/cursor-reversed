function GsT(t) {
  const e = KTc(145),
    {
      workspace: n
    } = ox(),
    {
      resolvedAgentReference: i
    } = _f(),
    r = Qe(Zr);
  let s;
  e[0] !== i || e[1] !== n ? (s = {
    resolvedAgentReference: i,
    workspace: n
  }, e[0] = i, e[1] = n, e[2] = s) : s = e[2];
  const o = qTc(s),
    a = RTc(i.header.id),
    l = o.header.onCancel,
    c = o.header.onSave,
    u = o.installScript.onChange,
    d = o.startScript.onChange,
    h = o.secrets.onAddSecret,
    p = o.secrets.onDeleteSecret,
    f = o.secrets.onEditSecret,
    g = o.secrets.onManageSettings,
    _ = o.network.onClearMode,
    b = o.network.onManageTeamSettings,
    y = o.network.onManageUserSettings,
    S = o.network.onSaveAllowlist,
    k = o.network.onSelectMode,
    w = o.secrets.editModal.onClose,
    T = o.secrets.editModal.onSave,
    I = o.secrets.addModal.onApplyToReposChange,
    A = o.secrets.addModal.onClose,
    P = o.secrets.addModal.onOpenDocs,
    M = o.secrets.addModal.onPermissionChange,
    N = o.secrets.addModal.onRowsChange,
    O = o.secrets.addModal.onSave,
    U = o.saveModal.onClose,
    j = o.saveModal.onConfirm,
    $ = o.saveModal.onEnvironmentNameChange,
    H = o.saveModal.onTargetChange;
  let W, z;
  e[3] !== r || e[4] !== i.header.id ? (W = () => {
    const Te = i.header.id;
    YTc.has(Te) || (YTc.add(Te), z7s(r, {
      bcId: Te,
      surface: "environment_pane"
    }));
  }, z = [r, i.header.id], e[3] = r, e[4] = i.header.id, e[5] = W, e[6] = z) : (W = e[5], z = e[6]), HsT(W, z);
  let K;
  e[7] !== o.header.environmentName || e[8] !== o.header.installScriptStatusLabel || e[9] !== o.header.latestBuildId || e[10] !== o.header.repositoryLabel || e[11] !== o.header.scopeLabel ? (K = r3(qsT, {
    environmentName: o.header.environmentName,
    repositoryLabel: o.header.repositoryLabel,
    scopeLabel: o.header.scopeLabel,
    installScriptStatusLabel: o.header.installScriptStatusLabel,
    latestBuildId: o.header.latestBuildId
  }), e[7] = o.header.environmentName, e[8] = o.header.installScriptStatusLabel, e[9] = o.header.latestBuildId, e[10] = o.header.repositoryLabel, e[11] = o.header.scopeLabel, e[12] = K) : K = e[12];
  let G;
  e[13] !== o.header.status.tooltipLabel ? (G = r3(to, {
    title: o.header.status.tooltipLabel
  }), e[13] = o.header.status.tooltipLabel, e[14] = G) : G = e[14];
  let Y;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
    0: {
      className: "glass-jwey39 glass-wbbb81 glass-1i4c3av glass-xa9ouo"
    },
    4: {
      className: "glass-jwey39 glass-wbbb81 glass-1i4c3av glass-15xcjd2"
    },
    2: {
      className: "glass-jwey39 glass-wbbb81 glass-1i4c3av glass-1lrqy4w"
    },
    6: {
      className: "glass-jwey39 glass-wbbb81 glass-1i4c3av glass-1lrqy4w"
    },
    1: {
      className: "glass-jwey39 glass-wbbb81 glass-1i4c3av glass-xa9ouo glass-fnztdk glass-mg6eyc glass-4hg4is glass-a4qsjk"
    },
    5: {
      className: "glass-jwey39 glass-wbbb81 glass-1i4c3av glass-15xcjd2 glass-fnztdk glass-mg6eyc glass-4hg4is glass-a4qsjk"
    },
    3: {
      className: "glass-jwey39 glass-wbbb81 glass-1i4c3av glass-1lrqy4w glass-fnztdk glass-mg6eyc glass-4hg4is glass-a4qsjk"
    },
    7: {
      className: "glass-jwey39 glass-wbbb81 glass-1i4c3av glass-1lrqy4w glass-fnztdk glass-mg6eyc glass-4hg4is glass-a4qsjk"
    }
  }, e[15] = Y) : Y = e[15];
  const Q = Y[(o.header.status.tone === "success") << 2 | (o.header.status.tone === "warning") << 1 | !!o.header.status.shouldShimmer << 0];
  let X;
  e[16] !== o.header.status.tone || e[17] !== Q ? (X = r3("span", {
    "aria-hidden": !0,
    "data-tone": o.header.status.tone,
    ...Q
  }), e[16] = o.header.status.tone, e[17] = Q, e[18] = X) : X = e[18];
  let ee;
  e[19] !== o.header.status.shouldShimmer ? (ee = o.header.status.shouldShimmer ? "glass-fnztdk glass-mg6eyc glass-4hg4is glass-a4qsjk" : void 0, e[19] = o.header.status.shouldShimmer, e[20] = ee) : ee = e[20];
  let te;
  e[21] !== o.header.status.label || e[22] !== ee ? (te = r3(Jt, {
    className: ee,
    color: "secondary",
    size: "md",
    children: o.header.status.label
  }), e[21] = o.header.status.label, e[22] = ee, e[23] = te) : te = e[23];
  let ie;
  e[24] !== X || e[25] !== te ? (ie = OEe("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy",
    children: [X, te]
  }), e[24] = X, e[25] = te, e[26] = ie) : ie = e[26];
  let re;
  e[27] !== ie || e[28] !== G ? (re = r3(Cs, {
    content: G,
    placement: "bottom",
    children: ie
  }), e[27] = ie, e[28] = G, e[29] = re) : re = e[29];
  let se;
  e[30] !== l || e[31] !== o.header.isCancelVisible ? (se = o.header.isCancelVisible ? r3(Fn, {
    onClick: l,
    variant: "secondary",
    children: "Cancel"
  }) : null, e[30] = l, e[31] = o.header.isCancelVisible, e[32] = se) : se = e[32];
  let oe;
  e[33] !== c || e[34] !== o.header.isTabSaveButtonDisabled || e[35] !== o.header.isTabSaveButtonVisible || e[36] !== o.header.saveButtonLabel ? (oe = o.header.isTabSaveButtonVisible ? r3(Fn, {
    disabled: o.header.isTabSaveButtonDisabled,
    onClick: c,
    variant: "primary",
    children: o.header.saveButtonLabel
  }) : null, e[33] = c, e[34] = o.header.isTabSaveButtonDisabled, e[35] = o.header.isTabSaveButtonVisible, e[36] = o.header.saveButtonLabel, e[37] = oe) : oe = e[37];
  let le;
  e[38] !== re || e[39] !== se || e[40] !== oe ? (le = r3(yw, {
    buttonSize: "md",
    children: OEe("div", {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-1oot3zn",
      children: [re, se, oe]
    })
  }), e[38] = re, e[39] = se, e[40] = oe, e[41] = le) : le = e[41];
  let ce;
  e[42] !== le || e[43] !== K ? (ce = OEe("div", {
    className: "glass-78zum5 glass-1cy8zhl glass-1qughib glass-1oot3zn glass-1gkbk22 glass-10cfkro glass-1mdop1q glass-193t4r6 glass-178xt8z glass-13fuv20 glass-1aeic0j",
    children: [K, le]
  }), e[42] = le, e[43] = K, e[44] = ce) : ce = e[44];
  const ae = o.installScript.isReadOnly ? "Install script editing will be available when the agent stops running" : "Setup commands for this environment (e.g. `pnpm install`)";
  let de;
  e[45] !== u || e[46] !== o.installScript.errorMessage || e[47] !== o.installScript.isLoading || e[48] !== o.installScript.isReadOnly || e[49] !== o.installScript.isSaving || e[50] !== o.installScript.value || e[51] !== ae ? (de = r3(E2_, {
    errorMessage: o.installScript.errorMessage,
    inputId: "environment-setup-update-script",
    isLoading: o.installScript.isLoading,
    isReadOnly: o.installScript.isReadOnly,
    isSaving: o.installScript.isSaving,
    label: "Install Script",
    onChange: u,
    placeholder: ae,
    value: o.installScript.value
  }), e[45] = u, e[46] = o.installScript.errorMessage, e[47] = o.installScript.isLoading, e[48] = o.installScript.isReadOnly, e[49] = o.installScript.isSaving, e[50] = o.installScript.value, e[51] = ae, e[52] = de) : de = e[52];
  let ue;
  e[53] !== d || e[54] !== o.startScript.isEnabled || e[55] !== o.startScript.isLoading || e[56] !== o.startScript.isReadOnly || e[57] !== o.startScript.isSaving || e[58] !== o.startScript.value ? (ue = o.startScript.isEnabled ? r3(E2_, {
    errorMessage: void 0,
    inputId: "environment-setup-start-script",
    isLoading: o.startScript.isLoading,
    isReadOnly: o.startScript.isReadOnly,
    isSaving: o.startScript.isSaving,
    label: "Start Script",
    onChange: d,
    placeholder: o.startScript.isReadOnly ? "Start script editing will be available when the agent stops running" : "Start commands for this environment (e.g. `pnpm dev`)",
    value: o.startScript.value
  }) : null, e[53] = d, e[54] = o.startScript.isEnabled, e[55] = o.startScript.isLoading, e[56] = o.startScript.isReadOnly, e[57] = o.startScript.isSaving, e[58] = o.startScript.value, e[59] = ue) : ue = e[59];
  let pe;
  e[60] !== o.buildBanner.isAgentRunning || e[61] !== o.buildBanner.isRequesting || e[62] !== o.buildBanner.isVisible || e[63] !== o.buildBanner.onRequestBuild ? (pe = o.buildBanner.isVisible ? OEe("div", {
    role: "status",
    className: "glass-9f619 glass-78zum5 glass-6s0dn4 glass-1qughib glass-1oot3zn glass-h8yej3 glass-15wvsb0 glass-mkeg23 glass-1y0btm7 glass-1cucnr7 glass-1m7fhj7 glass-1xvwvse",
    children: [r3(Jt, {
      color: "secondary",
      size: "md",
      children: "These scripts have not been tested in an environment build."
    }), r3("div", {
      className: "glass-2lah0s",
      children: r3(Fn, {
        disabled: o.buildBanner.isRequesting || o.buildBanner.isAgentRunning,
        onClick: o.buildBanner.onRequestBuild,
        variant: "secondary",
        children: o.buildBanner.isAgentRunning ? "Building..." : o.buildBanner.isRequesting ? "Requesting..." : "Test new build"
      })
    })]
  }) : null, e[60] = o.buildBanner.isAgentRunning, e[61] = o.buildBanner.isRequesting, e[62] = o.buildBanner.isVisible, e[63] = o.buildBanner.onRequestBuild, e[64] = pe) : pe = e[64];
  let me;
  e[65] !== h || e[66] !== p || e[67] !== f || e[68] !== g || e[69] !== o.secrets.deletingSecretId || e[70] !== o.secrets.errorMessage || e[71] !== o.secrets.isLoading || e[72] !== o.secrets.rows ? (me = r3(isT, {
    deletingSecretId: o.secrets.deletingSecretId,
    errorMessage: o.secrets.errorMessage,
    isLoading: o.secrets.isLoading,
    onAddSecret: h,
    onDeleteSecret: p,
    onEditSecret: f,
    onManageSettings: g,
    rows: o.secrets.rows
  }), e[65] = h, e[66] = p, e[67] = f, e[68] = g, e[69] = o.secrets.deletingSecretId, e[70] = o.secrets.errorMessage, e[71] = o.secrets.isLoading, e[72] = o.secrets.rows, e[73] = me) : me = e[73];
  let fe;
  e[74] !== _ || e[75] !== b || e[76] !== y || e[77] !== S || e[78] !== k || e[79] !== o.installScript.isSaving || e[80] !== o.network.allowlist || e[81] !== o.network.errorMessage || e[82] !== o.network.focusRequestVersion || e[83] !== o.network.hasTeam || e[84] !== o.network.inheritedSettingsLabel || e[85] !== o.network.isEnabled || e[86] !== o.network.isLockedByAdmin || e[87] !== o.network.isSaving || e[88] !== o.network.mode || e[89] !== o.network.suggestedDomains || e[90] !== o.network.teamMode ? (fe = o.network.isEnabled ? r3(Yff, {
    allowlist: o.network.allowlist,
    disabled: o.installScript.isSaving,
    errorMessage: o.network.errorMessage,
    focusRequestVersion: o.network.focusRequestVersion,
    hasTeam: o.network.hasTeam,
    inheritedSettingsLabel: o.network.inheritedSettingsLabel,
    isLockedByAdmin: o.network.isLockedByAdmin,
    isSaving: o.network.isSaving,
    mode: o.network.mode,
    onClearMode: _,
    onManageTeamSettings: b,
    onManageUserSettings: y,
    onSaveAllowlist: S,
    onSelectMode: k,
    suggestedDomains: o.network.suggestedDomains,
    teamMode: o.network.teamMode
  }) : null, e[74] = _, e[75] = b, e[76] = y, e[77] = S, e[78] = k, e[79] = o.installScript.isSaving, e[80] = o.network.allowlist, e[81] = o.network.errorMessage, e[82] = o.network.focusRequestVersion, e[83] = o.network.hasTeam, e[84] = o.network.inheritedSettingsLabel, e[85] = o.network.isEnabled, e[86] = o.network.isLockedByAdmin, e[87] = o.network.isSaving, e[88] = o.network.mode, e[89] = o.network.suggestedDomains, e[90] = o.network.teamMode, e[91] = fe) : fe = e[91];
  let be;
  e[92] !== de || e[93] !== ue || e[94] !== pe || e[95] !== me || e[96] !== fe ? (be = OEe("div", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-78zum5 glass-dt5ytf glass-1jlwbde glass-1n6jgo6 glass-ysyzu8",
    children: [de, ue, pe, me, fe]
  }), e[92] = de, e[93] = ue, e[94] = pe, e[95] = me, e[96] = fe, e[97] = be) : be = e[97];
  let ge;
  e[98] !== w || e[99] !== T || e[100] !== o.secrets.addModal.repoOptions || e[101] !== o.secrets.editModal.isOpen || e[102] !== o.secrets.editModal.isSaving || e[103] !== o.secrets.editModal.row || e[104] !== o.secrets.editModal.showBuildSecret ? (ge = r3(ZrT, {
    isOpen: o.secrets.editModal.isOpen,
    isSaving: o.secrets.editModal.isSaving,
    onClose: w,
    onSave: T,
    repoOptions: o.secrets.addModal.repoOptions,
    row: o.secrets.editModal.row,
    showBuildSecret: o.secrets.editModal.showBuildSecret
  }), e[98] = w, e[99] = T, e[100] = o.secrets.addModal.repoOptions, e[101] = o.secrets.editModal.isOpen, e[102] = o.secrets.editModal.isSaving, e[103] = o.secrets.editModal.row, e[104] = o.secrets.editModal.showBuildSecret, e[105] = ge) : ge = e[105];
  let _e;
  e[106] !== M || e[107] !== N || e[108] !== I || e[109] !== A || e[110] !== P || e[111] !== O || e[112] !== o.secrets.addModal.applyToRepos || e[113] !== o.secrets.addModal.environmentName || e[114] !== o.secrets.addModal.errorMessage || e[115] !== o.secrets.addModal.existingSecretNames || e[116] !== o.secrets.addModal.hasTeam || e[117] !== o.secrets.addModal.isOpen || e[118] !== o.secrets.addModal.isSaving || e[119] !== o.secrets.addModal.parsedEntriesCount || e[120] !== o.secrets.addModal.permission || e[121] !== o.secrets.addModal.repoOptions || e[122] !== o.secrets.addModal.rows || e[123] !== o.secrets.addModal.showBuildSecret ? (_e = r3(rgf, {
    applyToRepos: o.secrets.addModal.applyToRepos,
    environmentName: o.secrets.addModal.environmentName,
    errorMessage: o.secrets.addModal.errorMessage,
    existingSecretNames: o.secrets.addModal.existingSecretNames,
    hasTeam: o.secrets.addModal.hasTeam,
    isOpen: o.secrets.addModal.isOpen,
    isSaving: o.secrets.addModal.isSaving,
    onApplyToReposChange: I,
    onClose: A,
    onOpenDocs: P,
    onPermissionChange: M,
    onRowsChange: N,
    onSave: O,
    parsedEntriesCount: o.secrets.addModal.parsedEntriesCount,
    permission: o.secrets.addModal.permission,
    repoOptions: o.secrets.addModal.repoOptions,
    rows: o.secrets.addModal.rows,
    showBuildSecret: o.secrets.addModal.showBuildSecret
  }), e[106] = M, e[107] = N, e[108] = I, e[109] = A, e[110] = P, e[111] = O, e[112] = o.secrets.addModal.applyToRepos, e[113] = o.secrets.addModal.environmentName, e[114] = o.secrets.addModal.errorMessage, e[115] = o.secrets.addModal.existingSecretNames, e[116] = o.secrets.addModal.hasTeam, e[117] = o.secrets.addModal.isOpen, e[118] = o.secrets.addModal.isSaving, e[119] = o.secrets.addModal.parsedEntriesCount, e[120] = o.secrets.addModal.permission, e[121] = o.secrets.addModal.repoOptions, e[122] = o.secrets.addModal.rows, e[123] = o.secrets.addModal.showBuildSecret, e[124] = _e) : _e = e[124];
  let Ee;
  e[125] !== U || e[126] !== j || e[127] !== $ || e[128] !== H || e[129] !== a || e[130] !== o.saveModal.environmentName || e[131] !== o.saveModal.errorMessage || e[132] !== o.saveModal.hasTeam || e[133] !== o.saveModal.isOpen || e[134] !== o.saveModal.isSaving || e[135] !== o.saveModal.isTargetLocked || e[136] !== o.saveModal.repositoryLabel || e[137] !== o.saveModal.target ? (Ee = r3(NTc, {
    environmentName: o.saveModal.environmentName,
    errorMessage: o.saveModal.errorMessage,
    hasTeam: o.saveModal.hasTeam,
    isOpen: o.saveModal.isOpen,
    isSaving: o.saveModal.isSaving,
    isTargetLocked: o.saveModal.isTargetLocked,
    onClose: U,
    onConfirm: j,
    onEnvironmentNameChange: $,
    onTargetChange: H,
    personalScopeNotice: a,
    repositoryLabel: o.saveModal.repositoryLabel,
    target: o.saveModal.target
  }), e[125] = U, e[126] = j, e[127] = $, e[128] = H, e[129] = a, e[130] = o.saveModal.environmentName, e[131] = o.saveModal.errorMessage, e[132] = o.saveModal.hasTeam, e[133] = o.saveModal.isOpen, e[134] = o.saveModal.isSaving, e[135] = o.saveModal.isTargetLocked, e[136] = o.saveModal.repositoryLabel, e[137] = o.saveModal.target, e[138] = Ee) : Ee = e[138];
  let ye;
  return e[139] !== ce || e[140] !== be || e[141] !== ge || e[142] !== _e || e[143] !== Ee ? (ye = OEe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-5yr21d glass-b3r6kr",
    children: [ce, be, ge, _e, Ee]
  }), e[139] = ce, e[140] = be, e[141] = ge, e[142] = _e, e[143] = Ee, e[144] = ye) : ye = e[144], ye;
}
function qsT(t) {
  const e = KTc(31),
    {
      environmentName: n,
      repositoryLabel: i,
      scopeLabel: r,
      installScriptStatusLabel: s,
      latestBuildId: o
    } = t;
  let a;
  e[0] !== i ? (a = {
    icon: "folder",
    label: i,
    prefix: void 0
  }, e[0] = i, e[1] = a) : a = e[1];
  let l;
  e[2] !== r ? (l = r !== void 0 ? [{
    icon: r === "Team" ? "briefcase" : r === "Repository" ? "file-code" : "person",
    label: r,
    prefix: "Scope"
  }] : [], e[2] = r, e[3] = l) : l = e[3];
  let c;
  e[4] !== s ? (c = s !== void 0 ? [{
    icon: "terminal",
    label: s,
    prefix: "Install script"
  }] : [], e[4] = s, e[5] = c) : c = e[5];
  let u;
  e[6] !== o ? (u = o !== void 0 ? [{
    icon: "hammer",
    label: o,
    prefix: "Build"
  }] : [], e[6] = o, e[7] = u) : u = e[7];
  let d;
  e[8] !== a || e[9] !== l || e[10] !== c || e[11] !== u ? (d = [a, ...l, ...c, ...u], e[8] = a, e[9] = l, e[10] = c, e[11] = u, e[12] = d) : d = e[12];
  const h = d;
  let p;
  e[13] !== n ? (p = r3(Jt, {
    color: "primary",
    size: "lg",
    truncate: !0,
    children: n
  }), e[13] = n, e[14] = p) : p = e[14];
  let f;
  e[15] !== r ? (f = r !== void 0 ? OEe("span", {
    className: "glass-78zum5 glass-euugli glass-6s0dn4 glass-pkkfsy",
    children: [r3($t, {
      color: "tertiary",
      name: r === "Team" ? "briefcase" : r === "Repository" ? "file-code" : "person",
      size: "base"
    }), r3(Jt, {
      color: "secondary",
      size: "md",
      truncate: !0,
      children: r
    })]
  }) : null, e[15] = r, e[16] = f) : f = e[16];
  let g;
  e[17] !== p || e[18] !== f ? (g = OEe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli",
    children: [p, f]
  }), e[17] = p, e[18] = f, e[19] = g) : g = e[19];
  const _ = g;
  let b;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (b = r3(Jt, {
    color: "secondary",
    size: "md",
    children: "Environment details"
  }), e[20] = b) : b = e[20];
  let y;
  e[21] !== h ? (y = OEe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [b, r3("div", {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx",
      children: h.map(zsT)
    })]
  }), e[21] = h, e[22] = y) : y = e[22];
  let S;
  e[23] !== _ || e[24] !== y ? (S = r3(vB, {
    "aria-label": "Environment details",
    content: y,
    placement: "bottom-start",
    children: _
  }), e[23] = _, e[24] = y, e[25] = S) : S = e[25];
  let k;
  e[26] !== o ? (k = o !== void 0 ? r3(VsT, {
    buildId: o
  }) : null, e[26] = o, e[27] = k) : k = e[27];
  let w;
  return e[28] !== S || e[29] !== k ? (w = OEe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli",
    children: [S, k]
  }), e[28] = S, e[29] = k, e[30] = w) : w = e[30], w;
}
function zsT(t) {
  return OEe("div", {
    className: "glass-rvj5dj glass-1qpdrs7 glass-6s0dn4 glass-ehausa glass-euugli",
    children: [r3($t, {
      color: "tertiary",
      name: t.icon,
      size: "base"
    }), r3(Jt, {
      color: "primary",
      size: "md",
      truncate: !0,
      children: t.prefix !== void 0 ? OEe(WsT, {
        children: [t.prefix, " ", r3("span", {
          className: "glass-4b2ntj",
          children: t.label
        })]
      }) : t.label
    })]
  }, `${t.prefix ?? "repo"}-${t.label}`);
}
function VsT(t) {
  const e = KTc(14),
    {
      buildId: n
    } = t,
    i = Qe(Sb),
    [r, s] = Yie(2e3);
  let o;
  e[0] !== n || e[1] !== i || e[2] !== s ? (o = () => {
    i.writeText(n), s();
  }, e[0] = n, e[1] = i, e[2] = s, e[3] = o) : o = e[3];
  const a = o;
  let l;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = r3($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "hammer",
    size: "base"
  }), e[4] = l) : l = e[4];
  let c;
  e[5] !== n ? (c = r3("span", {
    title: n,
    className: "glass-euugli glass-16em4ew glass-b3r6kr glass-lyipyv glass-uxw1ft glass-19aaqeu glass-mpsg8l glass-1wm8ruf",
    children: n
  }), e[5] = n, e[6] = c) : c = e[6];
  const u = r ? "Copied" : "Copy build ID",
    d = r ? "check" : "copy";
  let h;
  e[7] !== a || e[8] !== u || e[9] !== d ? (h = r3(co, {
    "aria-label": u,
    tone: "tertiary",
    icon: d,
    onClick: a,
    size: "sm",
    variant: "ghost"
  }), e[7] = a, e[8] = u, e[9] = d, e[10] = h) : h = e[10];
  let p;
  return e[11] !== c || e[12] !== h ? (p = OEe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-euugli",
    children: [l, c, h]
  }), e[11] = c, e[12] = h, e[13] = p) : p = e[13], p;
}
var YTc,
  KsT = L({
    "environment-setup-tab-content.react.js"() {
      "use strict";

      E(), Rt(), lp(), Ss(), Yn(), x$i(), _Be(), r6(), S1(), DTc(), Xg(), LTc(), QrT(), tsT(), osT(), VTc(), YTc = new Set();
    }
  });
function YsT(t, e, n) {
  const {
      podId: i,
      tenantId: r,
      cluster: s,
      networkToken: o
    } = t,
    a = n ? `/${n}` : "/";
  return `wss://${r}-${i}-${e}.${s}.${Y2_}:443${a}?network_token=${o}&resume_lower_s=900&resume_upper_s=18000`;
}
var Y2_,
  a8s,
  X2_,
  XsT = L({
    "vm-websocket-url.js"() {
      "use strict";

      E(), Y2_ = "cursorvm.com", a8s = 26058, X2_ = 6080;
    }
  });
import { useCallback as Vnn, useEffect as A$i, useMemo as QsT, useRef as UMt, useState as R$i } from "./react-runtime/react/esm-index-production.js";
function ZsT(t) {
  return Math.min(J2_ * 2 ** t, eP_);
}
function JsT({
  pod: t,
  enabled: e = !0
}) {
  const [n, i] = R$i(!1),
    [r, s] = R$i(!1),
    [o, a] = R$i(!1),
    [l, c] = R$i(null),
    [u, d] = R$i(0),
    h = UMt(null),
    p = UMt(!1),
    f = UMt(!1),
    g = UMt(null),
    _ = UMt(!1),
    b = UMt(0),
    y = UMt(null),
    S = Vnn(() => {
      y.current !== null && (clearTimeout(y.current), y.current = null);
    }, []),
    k = Vnn(({
      preserveEverConnected: K
    }) => {
      g.current && (clearTimeout(g.current), g.current = null), S(), p.current = !1, f.current = !1, K || (_.current = !1), b.current = 0, a(!1), i(!1), s(!1);
    }, [S]),
    w = oRs(),
    T = e && w,
    I = UMt(T);
  I.current = T;
  const A = t?.podId,
    P = l !== null && l.podId === A ? l.port : a8s,
    N = o ? P === a8s ? X2_ : a8s : P,
    O = QsT(() => t ? YsT(t, N, "websockify") : null, [t, N]),
    U = O === null ? null : `${O}#${u}`,
    j = Vnn(() => {
      if (y.current !== null) return;
      if (b.current >= Z2_) {
        s(!0);
        return;
      }
      const K = b.current;
      b.current = K + 1, y.current = setTimeout(() => {
        y.current = null, f.current = !0, d(G => G + 1);
      }, ZsT(K));
    }, []);
  A$i(() => {
    T || k({
      preserveEverConnected: !1
    });
  }, [T, k]), A$i(() => {
    const K = t?.podId;
    K && h.current !== K && (h.current = K, k({
      preserveEverConnected: !1
    }));
  }, [t?.podId, k]), A$i(() => {
    O || (i(!1), s(!1));
  }, [O]), A$i(() => S, [S]);
  const $ = Vnn(() => {
    if (T) {
      if (_.current) {
        j();
        return;
      }
      !o && !p.current ? (p.current = !0, f.current = !0, a(!0)) : o && s(!0);
    }
  }, [T, o, j]);
  A$i(() => {
    if (T) return U && !n && !r && (g.current = setTimeout($, Q2_)), () => {
      g.current && (clearTimeout(g.current), g.current = null);
    };
  }, [T, U, n, r, $]);
  const H = Vnn(() => {
      I.current && (g.current && (clearTimeout(g.current), g.current = null), S(), f.current = !1, _.current = !0, b.current = 0, A !== void 0 && (c({
        podId: A,
        port: N
      }), a(!1)), i(!0), s(!1));
    }, [S, N, A]),
    W = Vnn(K => {
      if (I.current) {
        if (f.current) {
          f.current = !1;
          return;
        }
        if (i(!1), !r) {
          if (_.current) {
            j();
            return;
          }
          p.current && s(!0);
        }
      }
    }, [r, j]),
    z = Vnn(() => {
      k({
        preserveEverConnected: !0
      });
    }, [k]);
  return {
    vncUrl: O,
    vncScreenKey: U,
    isVncConnected: n,
    hasConnectionFailed: r,
    handleVncConnect: H,
    handleVncDisconnect: W,
    retryConnection: z
  };
}
var Q2_,
  Z2_,
  J2_,
  eP_,
  eoT = L({
    "use-vnc-connection-with-fallback.react.js"() {
      "use strict";

      E(), XsT(), aRs(), Q2_ = 1e4, Z2_ = 5, J2_ = 1e3, eP_ = 8e3;
    }
  });
import { c as toT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as noT, useEffectEvent as ioT, useLayoutEffect as roT, useRef as soT } from "./react-runtime/react/esm-index-production.js";
function tP_(t, e, n) {
  return t.backgroundComposerSyncClient.desktopLease(new PKa({
    ...e,
    action: n
  }));
}
async function ooT(t, e) {
  try {
    const {
      held: n
    } = await tP_(t, e, HJr.ACQUIRE);
    return n ? "held" : "busy";
  } catch (n) {
    if (Ts.from(n).code === tr.Unimplemented) return "unsupported";
    throw n;
  }
}
function aoT(t) {
  const e = toT(15),
    {
      aiService: n,
      bcId: i,
      held: r,
      onLeaseLost: s
    } = t;
  let o;
  e[0] !== s ? (o = () => {
    s();
  }, e[0] = s, e[1] = o) : o = e[1];
  const a = ioT(o),
    l = soT(void 0);
  let c;
  e[2] !== n || e[3] !== i || e[4] !== a ? (c = () => {
    if (i === void 0) return;
    const y = new TWm({
      transport: {
        acquire: S => ooT(n, {
          bcId: i,
          surfaceId: S
        }),
        release: async S => {
          await tP_(n, {
            bcId: i,
            surfaceId: S
          }, HJr.RELEASE);
        }
      },
      ttlMs: Hbd,
      onLost: () => a()
    });
    return y.attach(), l.current = y, () => {
      l.current === y && (l.current = void 0), y.detach();
    };
  }, e[2] = n, e[3] = i, e[4] = a, e[5] = c) : c = e[5];
  let u;
  e[6] !== n || e[7] !== i ? (u = [n, i], e[6] = n, e[7] = i, e[8] = u) : u = e[8], roT(c, u);
  let d;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (d = () => l.current === void 0 ? Promise.resolve("unsupported") : l.current.acquire(), e[9] = d) : d = e[9];
  const h = d;
  let p;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (p = () => l.current?.release(), e[10] = p) : p = e[10];
  const f = p;
  let g, _;
  e[11] !== r ? (g = () => r ? f : void 0, _ = [r, f], e[11] = r, e[12] = g, e[13] = _) : (g = e[12], _ = e[13]), noT(g, _);
  let b;
  return e[14] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    acquire: h,
    release: f
  }, e[14] = b) : b = e[14], b;
}
var loT = L({
  "use-cloud-desktop-lease.react.js"() {
    "use strict";

    E(), _a(), Hu(), zo(), Gd();
  }
});
function coT(t) {
  const e = aHv(t);
  if (e === "AGENT_EXPIRED" || e === "AGENT_ARCHIVED" || e === "WORKFLOW_ERROR") return {
    kind: "expired"
  };
  if (e === "WORKSPACE_ON_COORDINATOR") return {
    kind: "on_coordinator"
  };
  if (e === "MACHINE_NOT_PROVISIONED") return {
    kind: "not_provisioned"
  };
  if (lHv(t)) return {
    kind: "preparing"
  };
  switch (Ts.from(t).code) {
    case tr.Unauthenticated:
      return {
        kind: "forbidden",
        statusCode: 401
      };
    case tr.PermissionDenied:
      return {
        kind: "forbidden",
        statusCode: 403
      };
    case tr.NotFound:
      return {
        kind: "unavailable",
        statusCode: 404
      };
    default:
      return {
        kind: "load_failed"
      };
  }
}
function uoT({
  machineLoadFailure: t,
  hasVncConnectionFailed: e,
  isAgentRunning: n
}) {
  if (!t) return e ? {
    outcome: "failed",
    failureReason: "vnc_connect_failed"
  } : void 0;
  switch (t.kind) {
    case "expired":
      return {
        outcome: "unavailable",
        failureReason: "agent_expired"
      };
    case "on_coordinator":
      return {
        outcome: "unavailable",
        failureReason: "workspace_on_coordinator"
      };
    case "unavailable":
    case "not_provisioned":
      return {
        outcome: n ? "failed" : "unavailable",
        failureReason: "machine_unavailable"
      };
    case "preparing":
      return {
        outcome: "failed",
        failureReason: "preparing_timeout"
      };
    case "forbidden":
      return {
        outcome: "failed",
        failureReason: "permission_denied"
      };
    case "load_failed":
      return {
        outcome: "failed",
        failureReason: "machine_load_failed"
      };
    default:
      return t;
  }
}
function doT(t, e) {
  return e && t < XTc ? QTc : null;
}
function hoT(t, e, n) {
  switch (t.kind) {
    case "forbidden":
    case "expired":
    case "on_coordinator":
      return null;
    case "not_provisioned":
    case "unavailable":
      return doT(e, n);
    case "load_failed":
      return e < nP_ ? iP_ : null;
    case "preparing":
      return e < XTc ? QTc : null;
    default:
      return t;
  }
}
var nP_,
  iP_,
  XTc,
  QTc,
  rP_ = L({
    "machine-load-failure.js"() {
      "use strict";

      E(), Gd(), dHv(), nP_ = 2, iP_ = 3e3, XTc = 12, QTc = 1e4;
    }
  });
import { jsx as poT } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { forwardRef as moT, useRef as P$i, useState as foT, useImperativeHandle as goT, useEffect as voT } from "./react-runtime/react/esm-index-production.js";
function _oT(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function sP_() {
  if (gP_) return lBn;
  gP_ = 1, Object.defineProperty(lBn, "__esModule", {
    value: !0
  }), lBn.toSigned32bit = e, lBn.toUnsigned32bit = t;
  function t(n) {
    return n >>> 0;
  }
  function e(n) {
    return n | 0;
  }
  return lBn;
}
function jMt() {
  if (vP_) return oH;
  vP_ = 1, Object.defineProperty(oH, "__esModule", {
    value: !0
  }), oH.Warn = oH.Info = oH.Error = oH.Debug = void 0, oH.getLogging = n, oH.initLogging = e;
  var t = "warn";
  oH.Debug = function () {}, oH.Info = function () {}, oH.Warn = function () {}, oH.Error = function () {};
  function e(i) {
    if (typeof i > "u" ? i = t : t = i, oH.Debug = oH.Info = oH.Warn = oH.Error = function () {}, typeof window.console < "u") switch (i) {
      case "debug":
        oH.Debug = console.debug.bind(window.console);
      case "info":
        oH.Info = console.info.bind(window.console);
      case "warn":
        oH.Warn = console.warn.bind(window.console);
      case "error":
        oH.Error = console.error.bind(window.console);
      case "none":
        break;
      default:
        throw new window.Error("invalid logging type '" + i + "'");
    }
  }
  function n() {
    return t;
  }
  return e(), oH;
}
function oP_() {
  if (_P_) return cBn;
  _P_ = 1, Object.defineProperty(cBn, "__esModule", {
    value: !0
  }), cBn.decodeUTF8 = t, cBn.encodeUTF8 = e;
  function t(n) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    try {
      return decodeURIComponent(escape(n));
    } catch (r) {
      if (r instanceof URIError && i) return n;
      throw r;
    }
  }
  function e(n) {
    return unescape(encodeURIComponent(n));
  }
  return cBn;
}
function l8s() {
  if (bP_) return I5;
  bP_ = 1;
  function t(A) {
    "@babel/helpers - typeof";

    return t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (P) {
      return typeof P;
    } : function (P) {
      return P && typeof Symbol == "function" && P.constructor === Symbol && P !== Symbol.prototype ? "symbol" : typeof P;
    }, t(A);
  }
  Object.defineProperty(I5, "__esModule", {
    value: !0
  }), I5.hasScrollbarGutter = I5.dragThreshold = void 0, I5.isAndroid = p, I5.isBlink = I, I5.isChrome = b, I5.isChromeOS = f, I5.isChromium = y, I5.isEdge = k, I5.isFirefox = _, I5.isGecko = w, I5.isIOS = h, I5.isMac = u, I5.isOpera = S, I5.isSafari = g, I5.isTouchDevice = void 0, I5.isWebKit = T, I5.isWindows = d, I5.supportsCursorURIs = void 0;
  var e = i(jMt());
  function n(A) {
    if (typeof WeakMap != "function") return null;
    var P = new WeakMap(),
      M = new WeakMap();
    return (n = function (N) {
      return N ? M : P;
    })(A);
  }
  function i(A, P) {
    if (A && A.__esModule) return A;
    if (A === null || t(A) != "object" && typeof A != "function") return {
      default: A
    };
    var M = n(P);
    if (M && M.has(A)) return M.get(A);
    var N = {
        __proto__: null
      },
      O = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var U in A) if (U !== "default" && {}.hasOwnProperty.call(A, U)) {
      var j = O ? Object.getOwnPropertyDescriptor(A, U) : null;
      j && (j.get || j.set) ? Object.defineProperty(N, U, j) : N[U] = A[U];
    }
    return N.default = A, M && M.set(A, N), N;
  }
  I5.isTouchDevice = "ontouchstart" in document.documentElement || document.ontouchstart !== void 0 || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0, window.addEventListener("touchstart", function A() {
    I5.isTouchDevice = !0, window.removeEventListener("touchstart", A, !1);
  }, !1), I5.dragThreshold = 10 * (window.devicePixelRatio || 1);
  var r = !1;
  try {
    var s = document.createElement("canvas");
    s.style.cursor = 'url("data:image/x-icon;base64,AAACAAEACAgAAAIAAgA4AQAAFgAAACgAAAAIAAAAEAAAAAEAIAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAA==") 2 2, default', s.style.cursor.indexOf("url") === 0 ? (e.Info("Data URI scheme cursor supported"), r = !0) : e.Warn("Data URI scheme cursor not supported");
  } catch (A) {
    e.Error("Data URI scheme cursor test exception: " + A);
  }
  I5.supportsCursorURIs = r;
  var o = !0;
  try {
    var a = document.createElement("div");
    a.style.visibility = "hidden", a.style.overflow = "scroll", document.body.appendChild(a);
    var l = document.createElement("div");
    a.appendChild(l);
    var c = a.offsetWidth - l.offsetWidth;
    a.parentNode.removeChild(a), o = c != 0;
  } catch (A) {
    e.Error("Scrollbar test exception: " + A);
  }
  I5.hasScrollbarGutter = o;
  function u() {
    return !!/mac/i.exec(navigator.platform);
  }
  function d() {
    return !!/win/i.exec(navigator.platform);
  }
  function h() {
    return !!/ipad/i.exec(navigator.platform) || !!/iphone/i.exec(navigator.platform) || !!/ipod/i.exec(navigator.platform);
  }
  function p() {
    return !!navigator.userAgent.match("Android ");
  }
  function f() {
    return !!navigator.userAgent.match(" CrOS ");
  }
  function g() {
    return !!navigator.userAgent.match("Safari/...") && !navigator.userAgent.match("Chrome/...") && !navigator.userAgent.match("Chromium/...") && !navigator.userAgent.match("Epiphany/...");
  }
  function _() {
    return !!navigator.userAgent.match("Firefox/...") && !navigator.userAgent.match("Seamonkey/...");
  }
  function b() {
    return !!navigator.userAgent.match("Chrome/...") && !navigator.userAgent.match("Chromium/...") && !navigator.userAgent.match("Edg/...") && !navigator.userAgent.match("OPR/...");
  }
  function y() {
    return !!navigator.userAgent.match("Chromium/...");
  }
  function S() {
    return !!navigator.userAgent.match("OPR/...");
  }
  function k() {
    return !!navigator.userAgent.match("Edg/...");
  }
  function w() {
    return !!navigator.userAgent.match("Gecko/...");
  }
  function T() {
    return !!navigator.userAgent.match("AppleWebKit/...") && !navigator.userAgent.match("Chrome/...");
  }
  function I() {
    return !!navigator.userAgent.match("Chrome/...");
  }
  return I5;
}
function boT() {
  if (yP_) return M$i;
  yP_ = 1, Object.defineProperty(M$i, "__esModule", {
    value: !0
  }), M$i.clientToElement = t;
  function t(e, n, i) {
    var r = i.getBoundingClientRect(),
      s = {
        x: 0,
        y: 0
      };
    return e < r.left ? s.x = 0 : e >= r.right ? s.x = r.width - 1 : s.x = e - r.left, n < r.top ? s.y = 0 : n >= r.bottom ? s.y = r.height - 1 : s.y = n - r.top, s;
  }
  return M$i;
}