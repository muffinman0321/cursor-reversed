function nzT(t) {
  const e = KK_(112),
    {
      branchLabel: n,
      compact: i,
      currentBranchFallback: r,
      agentReference: s,
      diffService: o,
      moveToCloudController: a
    } = t,
    l = i === void 0 ? !1 : i,
    c = Qe(Sb),
    u = Qe(Lc),
    d = Qe(el),
    h = Qe(fre),
    [p, f] = nwn(),
    [g, _] = LHs(!1),
    b = jo(s);
  let y;
  e[0] !== s || e[1] !== r || e[2] !== o || e[3] !== a.offer ? (y = {
    agentReference: s,
    currentBranch: r,
    diffService: o,
    moveToCloudOffer: a.offer
  }, e[0] = s, e[1] = r, e[2] = o, e[3] = a.offer, e[4] = y) : y = e[4];
  const S = FbC(y),
    k = S.isPickerEligible,
    w = k ? r ?? n : n,
    T = S.isOperationInProgress || a.isMoving,
    [I, A] = LHs(!1),
    [P, M] = LHs(!1),
    N = s?.stableId;
  let O;
  e[5] !== S.isCurrentBranchUnassociated || e[6] !== r || e[7] !== N ? (O = {
    agentStableId: N,
    currentBranch: r,
    isCurrentBranchUnassociated: S.isCurrentBranchUnassociated
  }, e[5] = S.isCurrentBranchUnassociated, e[6] = r, e[7] = N, e[8] = O) : O = e[8];
  const {
      showWarning: U,
      ignoreWarning: j
    } = BqT(O),
    [$, H] = LHs(U);
  $ !== U && (H(U), A(!1));
  let W;
  e[9] !== c || e[10] !== w || e[11] !== u || e[12] !== d || e[13] !== f ? (W = async Me => {
    const Fe = Me ?? w;
    try {
      return await c.writeText(Fe), f(), d.notify({
        severity: ii.Info,
        message: "Copied branch name to clipboard",
        id: lm.copyBranchName,
        closeNotificationOnToastDismiss: !0
      }), !0;
    } catch (we) {
      const $e = we;
      return u.error("[GlassChatStatusBar] Failed to copy branch name:", $e), !1;
    }
  }, e[9] = c, e[10] = w, e[11] = u, e[12] = d, e[13] = f, e[14] = W) : W = e[14];
  const z = W;
  let K;
  e[15] !== z ? (K = Me => {
    Me.preventDefault(), Me.stopPropagation(), z();
  }, e[15] = z, e[16] = K) : K = e[16];
  const G = K;
  let Y;
  e[17] !== j ? (Y = Me => {
    Me.preventDefault(), Me.stopPropagation(), j();
  }, e[17] = j, e[18] = Y) : Y = e[18];
  const Q = Y;
  let X;
  e[19] !== s || e[20] !== S || e[21] !== w || e[22] !== b || e[23] !== d || e[24] !== h ? (X = async (Me, Fe) => {
    const we = s,
      $e = Me ?? (await h.input({
        title: "Create Branch",
        placeHolder: "Branch name",
        prompt: `Create a branch from ${w}`,
        value: Fe,
        validateInput: izT
      }));
    if (Me === void 0 && (we?.isDisposed || b.current !== we) || $e === void 0) return;
    const Le = $e.trim(),
      qe = await S.createBranch(Le);
    if (qe.status === "busy") {
      d.notify({
        severity: ii.Info,
        message: I3c
      });
      return;
    }
    if (qe.status === "created") {
      d.notify({
        severity: ii.Info,
        message: `Created and switched to ${Le}`
      });
      return;
    }
    d.notify({
      severity: ii.Error,
      message: tzT(qe, Le)
    });
  }, e[19] = s, e[20] = S, e[21] = w, e[22] = b, e[23] = d, e[24] = h, e[25] = X) : X = e[25];
  const ee = X;
  let te;
  e[26] !== S || e[27] !== a || e[28] !== d ? (te = async Me => {
    const Fe = await S.checkoutBranch(Me);
    switch (Fe.status) {
      case "checkedOut":
      case "handledFailure":
        return;
      case "movedToCloud":
        {
          await a.moveToCloud();
          return;
        }
      case "busy":
        {
          d.notify({
            severity: ii.Info,
            message: I3c
          });
          return;
        }
      case "failed":
        {
          d.notify({
            severity: ii.Error,
            message: "Couldn't switch branch"
          });
          return;
        }
      default:
        return Fe;
    }
  }, e[26] = S, e[27] = a, e[28] = d, e[29] = te) : te = e[29];
  const ie = te;
  let re;
  e[30] !== w ? (re = lQ(to, {
    title: w
  }), e[30] = w, e[31] = re) : re = e[31];
  const se = re,
    oe = !g;
  if (k) {
    const Me = `Branch ${w}, open branch menu`,
      Fe = U || void 0,
      we = U && zce.branchUnassociated;
    let $e;
    e[32] !== we ? ($e = [zce.button, zce.branchSizing, we], e[32] = we, e[33] = $e) : $e = e[33];
    let Le;
    e[34] !== l || e[35] !== T ? (Le = T ? lQ("span", {
      "aria-hidden": "true",
      ...{
        0: {
          className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-smyaan glass-1kpxq89 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1b4hy2t glass-1ws9gjp glass-16stqrj glass-1pjslub glass-16rqkct glass-9f619 glass-1eb0ven glass-1q3qbx4 glass-1esw782 glass-a4qsjk"
        },
        1: {
          className: "glass-6s0dn4 glass-l56j7k glass-2lah0s glass-smyaan glass-1kpxq89 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1b4hy2t glass-1ws9gjp glass-16stqrj glass-1pjslub glass-16rqkct glass-9f619 glass-1eb0ven glass-1q3qbx4 glass-1esw782 glass-a4qsjk glass-1s85apg"
        }
      }[!!l << 0]
    }) : lQ("span", {
      ...{
        0: {
          className: "glass-1n2onr6 glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-smyaan glass-1kpxq89"
        },
        1: {
          className: "glass-1n2onr6 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-smyaan glass-1kpxq89 glass-1s85apg"
        }
      }[!!l << 0],
      children: lQ($t, {
        "aria-hidden": "true",
        name: "git-branch",
        rootStyle: [zce.branchIcon, zce.branchIconBranch],
        size: "sm"
      })
    }), e[34] = l, e[35] = T, e[36] = Le) : Le = e[36];
    let qe;
    e[37] !== w ? (qe = lQ(YK_, {
      label: w,
      onTruncatedChange: _
    }), e[37] = w, e[38] = qe) : qe = e[38];
    let Ue;
    e[39] === Symbol.for("react.memo_cache_sentinel") ? (Ue = lQ($t, {
      "aria-hidden": "true",
      name: "chevron-down",
      rootStyle: zce.branchChevron,
      size: "sm"
    }), e[39] = Ue) : Ue = e[39];
    let Pe;
    e[40] !== T || e[41] !== Me || e[42] !== Fe || e[43] !== $e || e[44] !== Le || e[45] !== qe ? (Pe = OHs(Fn, {
      align: "left",
      "aria-label": Me,
      tone: "secondary",
      "data-branch-unassociated": Fe,
      "data-shows": "branch",
      disabled: T,
      rootStyle: $e,
      size: "sm",
      variant: "text",
      children: [Le, qe, Ue]
    }), e[40] = T, e[41] = Me, e[42] = Fe, e[43] = $e, e[44] = Le, e[45] = qe, e[46] = Pe) : Pe = e[46];
    const Oe = Pe;
    let Je;
    e[47] !== Q || e[48] !== U ? (Je = U ? OHs("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-193iq5w",
      children: [lQ("span", {
        className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
        children: lQ(Jt, {
          color: "primary",
          size: "md",
          weight: "regular",
          children: "The agent hasn't worked on this branch yet"
        })
      }), lQ("span", {
        className: "glass-2lah0s",
        children: lQ(Fn, {
          "aria-label": "Ignore the unworked branch warning",
          "data-branch-warning-ignore": !0,
          onClick: Q,
          size: "sm",
          variant: "ghost",
          children: "Ignore"
        })
      })]
    }) : void 0, e[47] = Q, e[48] = U, e[49] = Je) : Je = e[49];
    let it;
    e[50] !== P || e[51] !== U ? (it = (ot, gt) => {
      if (ot && (!U || P)) {
        gt.cancel();
        return;
      }
      A(ot);
    }, e[50] = P, e[51] = U, e[52] = it) : it = e[52];
    const rt = U && !P && I,
      Ke = U ? zce.warningPreviewSurface : void 0;
    let nt;
    e[53] !== Ke ? (nt = [zce.tooltipSurface, Ke], e[53] = Ke, e[54] = nt) : nt = e[54];
    let ze;
    e[55] !== ie ? (ze = ot => {
      ie(ot);
    }, e[55] = ie, e[56] = ze) : ze = e[56];
    let ct;
    e[57] !== ee ? (ct = (ot, gt) => {
      ee(ot, gt);
    }, e[57] = ee, e[58] = ct) : ct = e[58];
    let ht;
    e[59] !== S ? (ht = ot => {
      S.onOpenChange(ot), M(ot), A(!1);
    }, e[59] = S, e[60] = ht) : ht = e[60];
    const xe = oe || U || P || T;
    let lt;
    e[61] !== se || e[62] !== xe || e[63] !== Oe ? (lt = lQ(Cs, {
      content: se,
      disabled: xe,
      maxWidth: "24rem",
      placement: "top",
      sameAxisOnly: !0,
      children: Oe
    }), e[61] = se, e[62] = xe, e[63] = Oe, e[64] = lt) : lt = e[64];
    let He;
    e[65] !== S.agentBranches || e[66] !== S.branchOptions || e[67] !== S.loadMoreBranches || e[68] !== S.setSearchQuery || e[69] !== z || e[70] !== r || e[71] !== P || e[72] !== T || e[73] !== ze || e[74] !== ct || e[75] !== ht || e[76] !== lt ? (He = lQ(QqT, {
      agentBranches: S.agentBranches,
      branchOptions: S.branchOptions,
      currentBranchName: r,
      disabled: T,
      onBranchSelect: ze,
      onCopyBranch: z,
      onCreateBranch: ct,
      onLoadMore: S.loadMoreBranches,
      onOpenChange: ht,
      onSearchQueryChange: S.setSearchQuery,
      open: P,
      trigger: lt
    }), e[65] = S.agentBranches, e[66] = S.branchOptions, e[67] = S.loadMoreBranches, e[68] = S.setSearchQuery, e[69] = z, e[70] = r, e[71] = P, e[72] = T, e[73] = ze, e[74] = ct, e[75] = ht, e[76] = lt, e[77] = He) : He = e[77];
    let Ne;
    e[78] !== S.primeBranchPicker || e[79] !== He ? (Ne = lQ("span", {
      className: "glass-1ikap7u glass-s83m0k glass-1r8uery glass-1t8xbu glass-3nfvp2 glass-euugli glass-14atkfc",
      onFocus: S.primeBranchPicker,
      onPointerEnter: S.primeBranchPicker,
      children: He
    }), e[78] = S.primeBranchPicker, e[79] = He, e[80] = Ne) : Ne = e[80];
    let tt;
    return e[81] !== Je || e[82] !== it || e[83] !== rt || e[84] !== nt || e[85] !== Ne ? (tt = lQ(vB, {
      "aria-label": "Unworked branch warning",
      content: Je,
      onOpenChange: it,
      open: rt,
      surfaceStyle: nt,
      width: "max-content",
      children: Ne
    }), e[81] = Je, e[82] = it, e[83] = rt, e[84] = nt, e[85] = Ne, e[86] = tt) : tt = e[86], tt;
  }
  const le = p ? `Copied ${w}` : `Branch ${w}, click to copy`,
    ce = U || void 0,
    ae = p || void 0,
    de = U && zce.branchUnassociated;
  let ue;
  e[87] === Symbol.for("react.memo_cache_sentinel") ? (ue = {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  }, e[87] = ue) : ue = e[87];
  let pe;
  e[88] !== de ? (pe = [zce.button, zce.branchSizing, de, ue], e[88] = de, e[89] = pe) : pe = e[89];
  let me;
  e[90] === Symbol.for("react.memo_cache_sentinel") ? (me = {
    0: {
      className: "glass-1n2onr6 glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-smyaan glass-1kpxq89"
    },
    1: {
      className: "glass-1n2onr6 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-smyaan glass-1kpxq89 glass-1s85apg"
    }
  }, e[90] = me) : me = e[90];
  const fe = me[!!l << 0];
  let be;
  e[91] === Symbol.for("react.memo_cache_sentinel") ? (be = lQ($t, {
    "aria-hidden": "true",
    name: "git-branch",
    rootStyle: [zce.branchIcon, zce.branchIconBranch],
    size: "sm"
  }), e[91] = be) : be = e[91];
  const ge = p ? "check" : "copy";
  let _e;
  e[92] === Symbol.for("react.memo_cache_sentinel") ? (_e = [zce.branchIcon, zce.branchIconAction], e[92] = _e) : _e = e[92];
  let Ee;
  e[93] !== ge ? (Ee = lQ($t, {
    "aria-hidden": "true",
    name: ge,
    rootStyle: _e,
    size: "sm"
  }), e[93] = ge, e[94] = Ee) : Ee = e[94];
  let ye;
  e[95] !== fe || e[96] !== Ee ? (ye = OHs("span", {
    ...fe,
    children: [be, Ee]
  }), e[95] = fe, e[96] = Ee, e[97] = ye) : ye = e[97];
  let Te;
  e[98] !== w ? (Te = lQ(YK_, {
    label: w,
    onTruncatedChange: _
  }), e[98] = w, e[99] = Te) : Te = e[99];
  let Ce;
  e[100] !== G || e[101] !== le || e[102] !== ce || e[103] !== ae || e[104] !== pe || e[105] !== ye || e[106] !== Te ? (Ce = OHs(Fn, {
    align: "left",
    "aria-label": le,
    tone: "secondary",
    "data-branch-copy-action": !0,
    "data-branch-unassociated": ce,
    "data-copied": ae,
    "data-shows": "branch",
    onClick: G,
    rootStyle: pe,
    size: "sm",
    variant: "text",
    children: [ye, Te]
  }), e[100] = G, e[101] = le, e[102] = ce, e[103] = ae, e[104] = pe, e[105] = ye, e[106] = Te, e[107] = Ce) : Ce = e[107];
  const De = Ce;
  let Re;
  return e[108] !== se || e[109] !== oe || e[110] !== De ? (Re = lQ(Cs, {
    content: se,
    disabled: oe,
    maxWidth: "24rem",
    placement: "top",
    sameAxisOnly: !0,
    children: De
  }), e[108] = se, e[109] = oe, e[110] = De, e[111] = Re) : Re = e[111], Re;
}
function izT(t) {
  return Promise.resolve(HK_(t));
}
var zce,
  I3c,
  rzT = L({
    "glass-chat-status-bar-branch-segment.react.js"() {
      "use strict";

      E(), jYe(), Rt(), Xpc(), UqT(), Yn(), S1(), Cu(), xc(), dy(), JqT(), zce = {
        button: {
          k7Eaqz: "glass-euugli",
          kOIVth: "glass-11twubx",
          $$css: !0
        },
        branchSizing: {
          kzQI83: "glass-1ikap7u",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1r8uery",
          ks0D6T: "glass-1t8xbu",
          $$css: !0
        },
        branchUnassociated: {
          kMwMTN: "glass-14nh9a glass-2jm8ix glass-1x9xvxg",
          $$css: !0
        },
        tooltipSurface: {
          ks0D6T: "glass-owlazn",
          $$css: !0
        },
        warningPreviewSurface: {
          ks0D6T: "glass-7uq70",
          $$css: !0
        },
        branchIcon: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-13vifvy",
          kLqNvP: "glass-1o0tod",
          kzqmXN: "glass-smyaan",
          kZKoxP: "glass-1kpxq89",
          $$css: !0
        },
        branchIconBranch: {
          kSiTet: "glass-1hc1fzr glass-38pope",
          $$css: !0
        },
        branchIconAction: {
          kSiTet: "glass-g01cxk glass-1f2tchk",
          $$css: !0
        },
        branchChevron: {
          kmuXW: "glass-2lah0s",
          k71WvV: "glass-13hu3r4",
          $$css: !0
        }
      }, I3c = "Another branch action is in progress";
    }
  });
function XK_(t) {
  switch (t?.kind) {
    case "multi-repo-workspace-required":
      return D("glass.statusBar.noEnvironmentDestinationsMultiRepo", "Missing workspace with all {0} repositories", t.repoUrls.length);
    case "no-local-checkout":
      return D("glass.statusBar.noEnvironmentDestinationsNoCheckout", "Missing local copy of {0}", FC(t.repoUrl));
    case "hidden-repository":
    case void 0:
      return;
    case "no-compatible-destination":
      return D("glass.agentMenu.noMigrationDestinationsGeneric", "No compatible environments are currently available");
    default:
      return t;
  }
}
function x3c({
  targets: t,
  noTargetsReason: e,
  onSelectTarget: n
}) {
  return t.length === 0 ? e === void 0 ? [] : [{
    id: "no-migration-destinations",
    label: D("glass.agentMenu.noMigrationDestinations", "No destinations available"),
    description: XK_(e),
    disabled: !0,
    onSelect: () => {}
  }] : t.map(i => ({
    id: i.id,
    label: i.label,
    description: i.description,
    icon: i.iconName,
    onSelect: () => n(i)
  }));
}
function QK_(t) {
  return t.chatGenerationUUID ?? t.latestCloudAgentTurnRequestId ?? t.latestChatGenerationUUID;
}
function FHs(t) {
  const e = [];
  return t.copyAgentId && e.push({
    id: "copy-agent-id",
    label: "Copy Agent ID",
    icon: "hash",
    onSelect: t.copyAgentId
  }), t.copyRequestId && e.push({
    id: "copy-request-id",
    label: "Copy Request ID",
    icon: "hash",
    onSelect: t.copyRequestId
  }), t.copyBranch && e.push({
    id: "copy-branch-name",
    label: "Copy Branch",
    icon: "git-branch",
    onSelect: t.copyBranch
  }), t.copyPullRequestLink && e.push({
    id: "copy-pull-request-link",
    label: "Copy PR Link",
    icon: "git-pull-request",
    onSelect: t.copyPullRequestLink
  }), t.copyTranscript && e.push({
    id: "copy-messages",
    label: "Copy Transcript",
    icon: "paragraph",
    onSelect: t.copyTranscript
  }), t.copyWebLink && e.push({
    id: "copy-agent-web-link",
    label: "Copy Link",
    icon: "link",
    onSelect: t.copyWebLink
  }), t.copyDeeplink && e.push({
    id: "copy-agent-deeplink",
    label: "Copy Deep Link",
    icon: "link",
    onSelect: t.copyDeeplink
  }), e;
}
function szT(t) {
  const {
    agentId: e,
    requestId: n,
    onCopy: i
  } = t;
  return FHs({
    copyAgentId: () => i(e),
    copyRequestId: n ? () => i(n) : void 0
  });
}
function ozT(t, e) {
  return e.filter(n => {
    const i = A3c[n.id].surfaces;
    return i === void 0 || i.has(t);
  }).map(n => {
    const i = A3c[n.id];
    return {
      ...n,
      label: n.label ?? i.label,
      icon: n.icon ?? i.icon,
      section: i.section
    };
  }).sort((n, i) => (R3c.get(n.id) ?? 0) - (R3c.get(i.id) ?? 0));
}
function BHs(t, e) {
  const n = [],
    i = (s, o) => {
      o && n.push({
        id: s,
        ...o
      });
    };
  i("split-down", e.splitDown), i("split-right", e.splitRight);
  const r = e.capabilities;
  return r?.rename && i("rename-agent", e.rename), i("edit-project-icon", e.editProjectIcon), r?.pin && e.pin && n.push({
    id: "pin-agent",
    ...e.pin,
    label: e.isPinned ? "Unpin" : "Pin",
    iconVariant: e.isPinned ? "filled" : "outline"
  }), r?.markReadUnread && e.markReadUnread && n.push({
    id: "mark-read-unread",
    ...e.markReadUnread,
    label: e.hasUnreadMessages ? "Mark as Read" : "Mark as Unread",
    icon: e.hasUnreadMessages ? "bell" : "bell-dot"
  }), e.addToProjectItems && e.addToProjectItems.length > 0 && n.push({
    id: "add-to-project",
    items: e.addToProjectItems
  }), e.moveItems && e.moveItems.length > 0 && n.push({
    id: "move-agent",
    items: e.moveItems
  }), i("convert-to-project", e.convertToProject), r?.forkChat && i("fork-agent", e.fork), i("new-project-thread", e.newProjectThread), r?.copyChat && e.copyItems && e.copyItems.length > 0 && n.push({
    id: "copy",
    items: e.copyItems
  }), r?.shareChat && i("share-agent", e.share), r?.exportChat && i("export-agent", e.exportAgent), i("open-agent-in-web", e.openInWeb), i("open-agent-in-new-window", e.openInNewWindow), e.isArchived ? i("unarchive-agent", e.unarchive) : r?.archive && (i("archive-agent", e.archive), i("archive-agents-below", e.archiveBelow)), i("close-panel", e.closePanel), i("open-prompt-quality", e.openPromptQuality), i("open-datadog", e.openDatadog), ozT(t, n);
}
var O7n,
  TDt,
  Gin,
  UHs,
  jHs,
  A3c,
  R3c,
  ZK_,
  JK_,
  eY_,
  EDt = L({
    "agent-menu-controller.js"() {
      "use strict";

      E(), Lt(), Fdt(), mm(), O7n = new Set(["sidebar-context"]), TDt = new Set(["panel"]), Gin = new Set(["sidebar-context", "panel"]), UHs = [{
        id: "split-down",
        label: "Split Down",
        icon: "layout-split-vertical",
        section: "window",
        surfaces: TDt
      }, {
        id: "split-right",
        label: "Split Right",
        icon: "layout-split-horizontal",
        section: "window",
        surfaces: TDt
      }, {
        id: "close-panel",
        label: ahC(),
        icon: "x",
        section: "window",
        surfaces: TDt
      }, {
        id: "pin-agent",
        label: "Pin",
        icon: "pin",
        section: "agent",
        surfaces: Gin
      }, {
        id: "rename-agent",
        label: "Rename",
        icon: "pencil",
        section: "agent",
        surfaces: Gin
      }, {
        id: "edit-project-icon",
        label: "Edit Icon",
        icon: "smiley-happy",
        section: "agent",
        surfaces: O7n
      }, {
        id: "mark-read-unread",
        label: "Mark as Read",
        icon: "bell",
        section: "agent",
        surfaces: Gin
      }, {
        id: "fork-agent",
        label: "Fork",
        icon: "split",
        section: "organization"
      }, {
        id: "new-project-thread",
        label: "New Agent",
        icon: "plus",
        section: "organization",
        surfaces: O7n
      }, {
        id: "move-agent",
        label: "Move to",
        icon: "arrow-swap",
        section: "organization",
        surfaces: Gin
      }, {
        id: "convert-to-project",
        label: "Create Project",
        icon: "folder-plus",
        section: "organization",
        surfaces: TDt
      }, {
        id: "copy",
        label: "Copy",
        icon: "copy",
        section: "meta"
      }, {
        id: "add-to-project",
        label: "Add to Project",
        icon: "folder-arrow-right-up",
        section: "meta",
        surfaces: O7n
      }, {
        id: "share-agent",
        label: "Share",
        icon: "arrow-square-from-up",
        section: "meta"
      }, {
        id: "open-agent-in-web",
        label: "Open in Web",
        icon: "arrow-right-up",
        section: "meta"
      }, {
        id: "open-agent-in-new-window",
        label: "Open in New Window",
        icon: "link-external",
        section: "meta",
        surfaces: Gin
      }, {
        id: "archive-agent",
        label: "Archive",
        icon: "archive",
        section: "lifecycle",
        surfaces: Gin
      }, {
        id: "archive-agents-below",
        label: "Archive All Below",
        icon: "archive",
        section: "lifecycle",
        surfaces: O7n
      }, {
        id: "unarchive-agent",
        label: "Unarchive",
        icon: "redo",
        section: "lifecycle",
        surfaces: O7n
      }, {
        id: "export-agent",
        label: "Export",
        icon: "file-arrow-right-up",
        section: "dev",
        surfaces: TDt
      }, {
        id: "open-prompt-quality",
        label: "Open in Prompt Quality",
        icon: "arrow-right-up",
        section: "dev",
        surfaces: TDt
      }, {
        id: "open-datadog",
        label: "Open in Datadog",
        icon: "arrow-right-up",
        section: "dev",
        surfaces: TDt
      }], jHs = [...new Set(UHs.map(t => t.section))], A3c = Object.fromEntries(UHs.map(t => [t.id, t])), R3c = new Map(UHs.map((t, e) => [t.id, e])), ZK_ = "rename-agent", JK_ = "split-right", eY_ = "split-down";
    }
  });
function azT(t) {
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(t) || t.startsWith("git@") ? t : EO(t) || t;
}
var qin,
  $Hs,
  F7n = L({
    "glass-clone-repository-service.js"() {
      "use strict";

      E(), zo(), Sn(), Un(), kt(), S_(), i1(), s_(), Rs(), Dp(), KO(), EL(), xc(), q$(), JG(), nWi(), qin = gl("glassCloneRepositoryService"), $Hs = class {
        constructor(t, e, n, i, r, s, o, a) {
          this._authenticationService = t, this._cursorCredsService = e, this._commandService = n, this._configurationService = i, this._fileDialogService = r, this._notificationService = s, this._pathService = o, this._workspacesService = a;
        }
        async cloneRepository(t) {
          const e = t === void 0 ? await this._commandService.executeCommand("git.clone", void 0, void 0, {
            openAfterClone: !1
          }) : await this._cloneWithProgress(t);
          if (e) return this._workspacesService.getSingleFolderWorkspaceIdentifier(st.file(e));
        }
        async _cloneWithProgress(t) {
          const e = EO(t) || "repository",
            n = await this._pickDestination(e);
          if (!n) return;
          const i = this._notificationService.notify({
            severity: ii.Info,
            message: `Cloning ${FC(e)}`,
            progress: {
              infinite: !0
            },
            sticky: !0
          });
          try {
            const r = azT(t),
              s = await this._originAuthHeader(r);
            return await this._commandService.executeCommand("git.clone", r, n.fsPath, {
              openAfterClone: !1,
              displayUrl: e,
              ...(s && {
                httpExtraHeader: s
              })
            });
          } finally {
            i.close();
          }
        }
        async _originAuthHeader(t) {
          const e = iMc(this._cursorCredsService.getOriginBackendUrl());
          let n;
          try {
            n = new URL(t);
          } catch {
            return;
          }
          if (n.protocol !== "https:" || n.host.toLowerCase() !== e.toLowerCase()) return;
          const i = await this._authenticationService.getAccessToken(),
            [r] = Object.values(oGm([e], i) ?? {});
          return r;
        }
        async _pickDestination(t) {
          const e = this._pathService.userHome({
              preferLocal: !0
            }),
            n = this._configurationService.getValue("git.defaultCloneDirectory");
          return (await this._fileDialogService.showOpenDialog({
            title: `Choose a folder to clone ${t} into`,
            openLabel: "Select as Repository Destination",
            canSelectFiles: !1,
            canSelectFolders: !0,
            canSelectMany: !1,
            defaultUri: n ? st.file(n.replace(/^~/, e.fsPath)) : e
          }))?.[0];
        }
      }, $Hs = Ae([F(0, ts), F(1, Fv), F(2, iu), F(3, bL), F(4, S7), F(5, el), F(6, r9), F(7, SU)], $Hs), Cn(qin, $Hs, 2, 1);
    }
  });
import { c as lzT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function czT(t) {
  const e = hBe(t);
  return {
    displayRepoUrls: e,
    suppressRepoBackedTargets: t.length > 0 && e.length === 0
  };
}
function uzT({
  boundWorkspace: t,
  remoteAuthority: e,
  selfHostedWorkerCopy: n = !1
}) {
  return t === void 0 || bA(t) || _b(t) ? COi(n) : iWg(e, n);
}
function dzT(t) {
  if (hTs(t)) return "remote-control";
  if (t.source === "cloud") return "cloud";
  if (t.source === "local") return Sme(t) ? "worktree" : "local";
}
async function hzT({
  cloneUrl: t,
  cloneRepo: e,
  addProject: n,
  requestEnvironmentMigration: i
}) {
  const r = await e(t);
  return r === void 0 ? !1 : (n(hC(r)), i({
    type: "existing",
    environment: r
  }), !0);
}
function pzT({
  offer: t,
  onSelect: e
}) {
  if (t !== void 0) return {
    id: "clone-repository",
    icon: "plus",
    label: "Clone Repository",
    description: `Choose a folder for ${t.repoDisplayName}`,
    onSelect: () => e(t)
  };
}
function mzT({
  targets: t,
  onSelectTarget: e,
  remoteControl: n,
  cloneAction: i
}) {
  const r = x3c({
      targets: t,
      onSelectTarget: e
    }),
    s = n === void 0 ? r : [...r, {
      id: "remote-control",
      icon: fBe,
      label: n.label,
      onSelect: n.onSelect
    }];
  return s.length > 0 || i === void 0 ? s : [i];
}
function fzT(t) {
  const e = lzT(32),
    {
      agentHeader: n,
      repoUrls: i,
      isOpen: r,
      onMigrationRequest: s
    } = t,
    o = dFn(n),
    a = Qe(tg);
  Gm(n.privateWorkerId);
  const l = lut(n, a),
    c = Qe(ia),
    u = Qe($1),
    d = Qe(qin),
    h = Qe(LP),
    p = Qe(Lc),
    f = _l(Kdt);
  let g;
  e[0] !== u || e[1] !== r ? (g = {
    allowCachedGitRepoProjects: r,
    cloudEnvService: u,
    includeGitRepoProjects: r
  }, e[0] = u, e[1] = r, e[2] = g) : g = e[2];
  const {
      resolvedCloudProjects: _
    } = e1e(g),
    {
      workers: b
    } = dtn(!0);
  let y;
  e[3] !== i ? (y = czT(i), e[3] = i, e[4] = y) : y = e[4];
  const {
      displayRepoUrls: S,
      suppressRepoBackedTargets: k
    } = y,
    w = QWi(n, r && !k),
    T = k ? [] : w;
  let I;
  e[5] !== n ? (I = dzT(n), e[5] = n, e[6] = I) : I = e[6];
  const A = I,
    P = yb(pTs, r && A === "cloud" && UWg(T.filter(gzT)) !== void 0 && Ize(S).length <= 1),
    M = VNn(n, {
      cloudToWorktreeEnabled: P,
      isOnThisComputersWorker: l
    });
  let N;
  e[7] !== n || e[8] !== S || e[9] !== b || e[10] !== _ || e[11] !== a ? (N = ehc({
    agentHeader: n,
    repoUrls: S,
    cloudProjects: _,
    workspaceMetadataService: a,
    connectedPrivateWorkers: b
  }), e[7] = n, e[8] = S, e[9] = b, e[10] = _, e[11] = a, e[12] = N) : N = e[12];
  const O = N,
    U = x7i(),
    j = A7i(),
    $ = !t7e(),
    H = c.applicationUserPersistentStorage.dashboardUserId,
    W = jKv({
      remoteControlUserSettingEnabled: U,
      migrationDirections: M,
      shouldSuppressMissingWorktreeQuickActions: !1,
      hasActiveComputeTargetPill: !1,
      remoteControlTarget: O,
      hasValidDashboardUserId: H !== void 0 && H > 0,
      cloudAgentsAllowed: j,
      privacyModeAllowsRemoteControl: $,
      hasWorkspaceBackedPrivateWorker: O !== void 0
    });
  let z;
  e[13] !== n.id || e[14] !== s || e[15] !== i || e[16] !== a ? (z = de => {
    s?.({
      sourceAgentId: n.id,
      target: jX(de, _Zt, a, i),
      entrypoint: P3c
    });
  }, e[13] = n.id, e[14] = s, e[15] = i, e[16] = a, e[17] = z) : z = e[17];
  const K = z;
  let G;
  e[18] !== K ? (G = de => {
    K(de.environment);
  }, e[18] = K, e[19] = G) : G = e[19];
  const Y = G;
  let Q;
  e[20] !== n.id || e[21] !== s || e[22] !== O ? (Q = () => {
    O && s?.({
      sourceAgentId: n.id,
      target: O,
      entrypoint: P3c,
      promoteMirrorBcId: oMr(n.id)
    });
  }, e[20] = n.id, e[21] = s, e[22] = O, e[23] = Q) : Q = e[23];
  const X = Q;
  let ee;
  e[24] !== d || e[25] !== h || e[26] !== p || e[27] !== K ? (ee = de => {
    hzT({
      cloneUrl: de.cloneUrl,
      cloneRepo: ue => d.cloneRepository(ue),
      addProject: ue => h.addProject(ue),
      requestEnvironmentMigration: K
    }).catch(ue => {
      p.error("[AgentStatusEnvironmentPicker] Failed to clone repository:", ue);
    });
  }, e[24] = d, e[25] = h, e[26] = p, e[27] = K, e[28] = ee) : ee = e[28];
  const te = ee;
  if (A === void 0 || y1(n) || o || M.length === 0) return;
  const ie = r ? p7l({
      header: n,
      workspaceMetadataService: a,
      targets: T
    }) : void 0,
    re = k ? void 0 : ie,
    se = pzT({
      offer: mH0(re),
      onSelect: te
    }),
    oe = n.environment.value,
    le = uzT({
      boundWorkspace: oe,
      remoteAuthority: oe === void 0 ? void 0 : N0(a, oe),
      selfHostedWorkerCopy: f
    }),
    ce = mzT({
      targets: r ? T : [],
      onSelectTarget: Y,
      remoteControl: r && W ? {
        label: le,
        onSelect: X
      } : void 0,
      cloneAction: se
    });
  let ae;
  return e[29] !== re || e[30] !== ce ? (ae = {
    items: ce,
    noTargetsReason: re
  }, e[29] = re, e[30] = ce, e[31] = ae) : ae = e[31], ae;
}
function gzT(t) {
  return t.targetType === "local";
}
var P3c,
  vzT = L({
    "use-agent-status-environment-picker.react.js"() {
      "use strict";

      E(), mp(), Ja(), xS(), Ptn(), O_(), i1(), uZt(), Bh(), ZWi(), n7e(), t1e(), pu(), i7e(), kd(), HOs(), Yn(), F7n(), Gme(), Cu(), Sd(), EDt(), kme(), pBe(), RR(), IL(), I7i(), eee(), mm(), bT(), htn(), P3c = "status_bar_environment_picker";
    }
  });
function _zT({
  isEnvironmentMigrationInflight: t,
  followupMigrationPhase: e
}) {
  return t || e === "migrating";
}
var bzT = L({
  "glass-chat-status-bar-environment-segment-state.js"() {
    "use strict";

    E();
  }
});
import { c as yzT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as SzT } from "./react-runtime/react/esm-index-production.js";
import { jsx as k1e, jsxs as tY_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kzT({
  items: t,
  disabled: e
}) {
  return t.map(n => k1e(mn.Item, {
    closeOnSelect: n.closeOnSelect,
    description: n.description,
    disabled: e || n.disabled,
    leading: n.icon ? k1e($t, {
      name: n.icon,
      variant: n.iconVariant
    }) : void 0,
    onSelect: () => {
      n.onSelect();
    },
    trailing: n.shortcut,
    children: n.label
  }, n.id));
}
function wzT(t) {
  const e = yzT(46),
    {
      agentHeader: n,
      compact: i,
      environmentIcon: r,
      environmentLabel: s,
      environmentTooltip: o,
      followupMigrationStatus: a,
      onMigrationRequest: l,
      repoUrls: c
    } = t,
    u = i === void 0 ? !1 : i,
    [d, h] = SzT(!1);
  let p;
  e[0] !== n || e[1] !== d || e[2] !== l || e[3] !== c ? (p = {
    agentHeader: n,
    repoUrls: c,
    isOpen: d,
    onMigrationRequest: l
  }, e[0] = n, e[1] = d, e[2] = l, e[3] = c, e[4] = p) : p = e[4];
  const f = fzT(p),
    g = Qe(Kce),
    b = zu(g.inflightMigrationSourceAgentIds).has(n.id),
    y = zu(a ?? nY_),
    S = _zT({
      isEnvironmentMigrationInflight: b,
      followupMigrationPhase: y.phase
    }),
    k = y.phase === "migrating";
  if (f === void 0) {
    d && h(!1);
    let X;
    return e[5] !== u || e[6] !== r || e[7] !== s || e[8] !== o ? (X = k1e(cY_, {
      compact: u,
      environmentIcon: r,
      environmentLabel: s,
      environmentTooltip: o
    }), e[5] = u, e[6] = r, e[7] = s, e[8] = o, e[9] = X) : X = e[9], X;
  }
  let w;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (w = D("glass.chatStatusBar.cannotChangeEnvironmentWhileMoving", "Cannot change environments while a move is in progress"), e[10] = w) : w = e[10];
  const T = w,
    I = f?.noTargetsReason;
  let A;
  e[11] !== I ? (A = XK_(I), e[11] = I, e[12] = A) : A = e[12];
  const P = A;
  let M;
  e[13] !== o || e[14] !== S ? (M = X => {
    const ee = S ? T : o;
    return ee ? k1e(Cs, {
      content: k1e(to, {
        title: ee
      }),
      placement: "top",
      children: X
    }) : X;
  }, e[13] = o, e[14] = S, e[15] = M) : M = e[15];
  const N = M,
    O = `${s} environment`;
  let U;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (U = [B7n.button, B7n.environmentButton], e[16] = U) : U = e[16];
  let j;
  e[17] !== u || e[18] !== r || e[19] !== b || e[20] !== k ? (j = b || k ? k1e(Ig, {
    "aria-label": D("glass.statusBar.environmentMigrating", "Changing environment"),
    className: {
      0: {
        className: "glass-2lah0s glass-13hu3r4"
      },
      1: {
        className: "glass-2lah0s glass-13hu3r4 glass-1s85apg"
      }
    }[!!u << 0].className,
    indeterminate: !0,
    size: "sm",
    variant: "ring"
  }) : k1e($t, {
    "aria-hidden": "true",
    name: r,
    rootStyle: [B7n.trailingIcon, u && B7n.compactHidden],
    size: "sm"
  }), e[17] = u, e[18] = r, e[19] = b, e[20] = k, e[21] = j) : j = e[21];
  let $;
  e[22] !== s ? ($ = k1e("span", {
    className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-dpxx8g glass-1ja60sm",
    children: s
  }), e[22] = s, e[23] = $) : $ = e[23];
  let H;
  e[24] !== S ? (H = S ? null : k1e($t, {
    "aria-hidden": "true",
    name: "chevron-down",
    rootStyle: B7n.trailingIcon,
    size: "sm"
  }), e[24] = S, e[25] = H) : H = e[25];
  let W;
  e[26] !== S || e[27] !== $ || e[28] !== H || e[29] !== O || e[30] !== j ? (W = tY_(Fn, {
    align: "left",
    "aria-label": O,
    tone: "secondary",
    disabled: S,
    rootStyle: U,
    size: "sm",
    variant: "text",
    children: [j, $, H]
  }), e[26] = S, e[27] = $, e[28] = H, e[29] = O, e[30] = j, e[31] = W) : W = e[31];
  const z = W;
  let K;
  e[32] !== z || e[33] !== N ? (K = N(z), e[32] = z, e[33] = N, e[34] = K) : K = e[34];
  let G;
  e[35] !== S || e[36] !== K ? (G = k1e(mn.Trigger, {
    disabled: S,
    children: K
  }), e[35] = S, e[36] = K, e[37] = G) : G = e[37];
  let Y;
  e[38] !== f.items || e[39] !== S || e[40] !== P ? (Y = k1e(mn.Content, {
    "aria-label": "Agent environment",
    maxHeight: hLs,
    maxWidth: kI,
    placement: "top-start",
    children: k1e(mn.Section, {
      title: "Continue on",
      children: f.items.length === 0 ? k1e(mn.EmptyState, {
        description: P,
        children: D("glass.statusBar.noEnvironmentDestinations", "No destinations available")
      }) : k1e(kzT, {
        disabled: S,
        items: f.items
      })
    })
  }), e[38] = f.items, e[39] = S, e[40] = P, e[41] = Y) : Y = e[41];
  let Q;
  return e[42] !== d || e[43] !== G || e[44] !== Y ? (Q = tY_(mn, {
    onOpenChange: h,
    open: d,
    children: [G, Y]
  }), e[42] = d, e[43] = G, e[44] = Y, e[45] = Q) : Q = e[45], Q;
}
var nY_,
  B7n,
  CzT = L({
    "glass-chat-status-bar-environment-segment.react.js"() {
      "use strict";

      E(), Rt(), Lt(), Xx(), kd(), Yn(), C1e(), EDt(), vzT(), bzT(), L3c(), nY_ = {
        value: {
          phase: "idle"
        },
        onChange: () => ({
          dispose: () => {}
        })
      }, B7n = {
        button: {
          k7Eaqz: "glass-euugli",
          kOIVth: "glass-11twubx",
          $$css: !0
        },
        environmentButton: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-dl72j9",
          ks0D6T: "glass-1f9l0c1",
          $$css: !0
        },
        trailingIcon: {
          kmuXW: "glass-2lah0s",
          k71WvV: "glass-13hu3r4",
          $$css: !0
        },
        compactHidden: {
          k1xSpc: "glass-1s85apg",
          $$css: !0
        }
      };
    }
  });
function TzT({
  agentId: t,
  header: e,
  hideEnvironment: n,
  isProjectChatSurface: i
}) {
  return n === !0 ? M3c : i ? _dt({
    agentId: t,
    header: e
  }) === "cloud" ? rY_ : M3c : iY_;
}