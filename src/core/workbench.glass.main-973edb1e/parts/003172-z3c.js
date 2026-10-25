function z3c(t) {
  const {
      creationKind: e,
      externalTarget: n,
      onExternalTargetConsumed: i,
      projectSelectorOpen: r,
      onProjectSelectorOpenChange: s,
      draftAgent: o,
      isModalOpen: a,
      cloudProjects: l,
      resolvedCloudProjects: c,
      promptInputRef: u,
      privateWorkers: d,
      targetScope: h = "all"
    } = t,
    {
      homeWorkspaceIdentifier: p
    } = $Pt(),
    f = cre(),
    g = WPt(),
    _ = Qe(Zr),
    b = rh_(!1),
    y = Qe(Yin),
    [S, k] = BY_(void 0),
    w = ZVT(S);
  w.current = S;
  const T = Qe(LP),
    I = Qe(tg),
    A = zAt(),
    P = zu(T.sidebarProjects),
    M = xDt(() => P.filter(lS), [P]),
    [N, O] = BY_([]),
    U = m3C(o.header),
    j = c ?? l,
    $ = xDt(() => ({
      cloudProjects: j,
      workspaceMetadataService: I
    }), [j, I]),
    H = zu(o.header.environment),
    W = zu(o.header.trackedGitRepos),
    z = f3C(o.header, $),
    K = xDt(() => {
      const ye = VYe(o.header, $);
      if (!(h === "workspace" && (!ru(ye) || Vie(ye)))) return cj0(ye, d);
    }, [o.header, U, z, $, H, W, d, h]),
    G = kj0({
      availability: g,
      targetScope: h,
      explicit: S,
      selectedTarget: K,
      defaultRuntime: y.getLastNewProjectRuntime(),
      lastUsedRepoUrl: A.flatMap(ye => ye.repoUrls ?? []).find(ye => ye.trim().length > 0)
    }),
    Y = JVT(g),
    Q = G === void 0 ? void 0 : $VT({
      explicitSelection: S,
      selectedTarget: K
    });
  V7n(() => {
    Y === void 0 || h !== "all" || y.trackNewRepositoryEntrypointAvailable(o.header.id, {
      availability: Y,
      fallbackSource: Q
    });
  }, [Y, o.header.id, y, Q, h]), V7n(() => {
    Y === void 0 || Q === void 0 || y.trackNewRepositorySelected(o.header.id, {
      availability: Y,
      fallbackSource: Q
    });
  }, [Y, o.header.id, y, Q]), QVT(() => {
    G === void 0 || K === void 0 || pZt(K) || (y.noteNewRepositorySelection(o.header.id, "default"), Cc_({
      agentRepositoryService: f,
      draftId: o.header.id,
      committedTarget: K,
      clearBranchOverrides: () => {
        o.composerDataHandle.data.draftBranchOverrides && o.composerDataHandle.setData("draftBranchOverrides", void 0);
      }
    }));
  }, [f, o, y, G, K]);
  const X = OXe(ye => {
      const Te = zG(ye);
      O(Ce => Ce.length > 0 && zG(Ce[0]) === Te ? Ce : [ye, ...Ce.filter(De => zG(De) !== Te)]);
    }, []),
    ee = OXe(ye => {
      X({
        type: "workspace",
        id: ye,
        displayName: RF(ye),
        remoteAuthority: N0(I, ye)
      });
    }, [X, I]),
    te = OXe(() => {
      w.current === void 0 && y.getNewRepositoryFlowId(o.header.id) === void 0 || (y.clearDraft(o.header.id), k(void 0));
    }, [o.header.id, y]);
  V7n(() => {
    g.kind === "hidden" && k(void 0);
  }, [g.kind]);
  const ie = OXe(ye => {
      y.noteNewRepositorySelection(o.header.id, "picker"), y.noteNewProjectRuntime(ye), k({
        runtime: ye
      }), Cc_({
        agentRepositoryService: f,
        draftId: o.header.id,
        committedTarget: VYe(o.header, $),
        clearBranchOverrides: () => {
          o.composerDataHandle.data.draftBranchOverrides && o.composerDataHandle.setData("draftBranchOverrides", void 0);
        }
      });
    }, [f, o, y, $]),
    re = OXe((ye, Te = o.header) => {
      te();
      let Ce = ye;
      if (!ru(ye) && !m5(ye) && !z$(ye) && !p7(ye) && ye.usePrivateWorker === !0 && ye.privateWorkspaceIdentifier === void 0 && K !== void 0) {
        const Re = UY_(ye),
          Me = UY_(K),
          Fe = ru(K) ? K.id : K.privateWorkspaceIdentifier;
        Fe !== void 0 && Re !== void 0 && Re === Me && (Ce = {
          ...ye,
          privateWorkspaceIdentifier: Fe,
          repoUrls: K.repoUrls ?? ye.repoUrls
        });
      }
      aUi(VYe(Te, $)) === aUi(Ce) || XFs({
        agentRepositoryService: f,
        draftId: Te.id,
        target: Ce
      }), ru(Ce) ? Ce.repoUrls && Ce.repoUrls.length > 0 ? X(Ce) : ee(Ce.id) : (X(Ce), Ce.privateWorkspaceIdentifier !== void 0 && ee(Ce.privateWorkspaceIdentifier));
    }, [X, ee, f, te, o.header, $, K]),
    se = OXe(ye => {
      const Te = typeof ye == "function" ? ye(K) : ye;
      Te === void 0 || h === "workspace" && (!ru(Te) || Vie(Te)) || Te !== K && re(Te);
    }, [re, K, h]),
    oe = OXe(ye => {
      const Te = VYe(ye, $);
      re(Te, ye);
    }, [re, $]);
  V7n(() => {
    if (!K) return;
    const ye = g3C(f, K);
    return () => ye?.dispose();
  }, [K, f]), V7n(() => {
    const ye = o.header;
    if (ye.targetEnvironment.type !== "new" || ye.targetEnvironment.environment.usePrivateWorker !== !0 || ye.targetEnvironment.environment.privateWorkspaceIdentifier !== void 0) return;
    const Te = VYe(ye, $);
    Te.privateWorkspaceIdentifier !== void 0 && re(Te);
  }, [re, o.header, U, z, $]);
  const le = xDt(() => Wec({
    recentProjects: A,
    storedWorkspaceProjects: M,
    sessionRecentTargets: N
  }), [A, N, M]);
  V7n(() => {
    if (!n) return;
    if (h === "workspace" && (!ru(n) || Vie(n))) {
      i?.();
      return;
    }
    const {
      repoCount: ye,
      isMultiRepo: Te
    } = H4n(n);
    _.trackEvent("glass.new_agent.repository_selected", {
      ...Qtn(n, {
        includeCodeIdentity: _.privacyModeAllowsGitTelemetryInAnalytics()
      }),
      source: "external",
      repoCount: ye,
      isMultiRepo: Te,
      ...(e !== void 0 ? {
        creationKind: e
      } : {})
    }), re(n), i?.();
  }, [_, re, n, i, e, h]);
  const ce = G?.runtime,
    ae = xDt(() => tKT({
      selectedTarget: K,
      pendingNewProjectRuntime: ce,
      homeWorkspaceIdentifier: p
    }), [K, ce, p]),
    de = MY_(ae),
    ue = OXe(ye => {
      if (h === "workspace" && (!ru(ye) || Vie(ye))) return;
      if (g.kind !== "hidden") {
        if (p7(ye)) {
          ie("cloud");
          return;
        }
        if (Vie(ye)) {
          ie("local");
          return;
        }
      }
      let Te;
      if (ru(ye)) {
        const Re = c_(ye.remoteAuthority);
        Re.type === "local" ? Te = "local" : Re.type === "background-agent" ? Te = "cloud" : Re.type === "dev-container" ? Te = "dev_container" : Te = "ssh";
      } else Te = "cloud";
      _.trackEvent("project.environment_selected", {
        environment: Te
      });
      const {
        repoCount: Ce,
        isMultiRepo: De
      } = H4n(ye);
      _.trackEvent("glass.new_agent.repository_selected", {
        ...Qtn(ye, {
          includeCodeIdentity: _.privacyModeAllowsGitTelemetryInAnalytics()
        }),
        source: "picker",
        repoCount: Ce,
        isMultiRepo: De,
        ...(e !== void 0 ? {
          creationKind: e
        } : {})
      }), re(ye), b && r || u.current?.focus();
    }, [_, re, e, g.kind, b, r, u, ie, h]),
    pe = OXe(() => {
      u.current?.focus();
    }, [u]),
    {
      additionalActions: me
    } = sVv({
      selectedTarget: K,
      cloudProjects: j,
      recentProjects: le,
      setSelectedTarget: se,
      addSessionRecentTarget: X,
      addSessionRecentWorkspaceProject: ee,
      onTargetAction: ue,
      onActionComplete: pe
    }),
    fe = xDt(() => bdc(K, j, le), [K, j, le]),
    be = r,
    ge = OXe(ye => {
      !ye && a || (ye && _.trackEvent("glass.new_agent.picker_opened", {
        picker: "repository",
        ...(e !== void 0 ? {
          creationKind: e
        } : {})
      }), s(ye), ye || u.current?.focus());
    }, [_, e, a, s, u]),
    _e = xDt(() => {
      if (!K) return;
      if (!ru(K)) return VG(hut(K));
      const ye = le.find(Te => lS(Te) && KCs(Te.workspaceIdentifier, K.id));
      return ye && lS(ye) ? VG(dut(ye)) : VG(hut(K));
    }, [le, K]),
    Ee = xDt(() => {
      const Te = [...eKT(le, l).entries()].map(([Re, Me]) => ({
          repoGroupKey: Re,
          repoGroupEntry: Me
        })),
        Ce = YVT(Te.filter(({
          repoGroupKey: Re
        }) => _e === void 0 || Re !== _e).map(Re => ({
          ...Re,
          displayName: Re.repoGroupEntry.displayName,
          isRepoGroup: Re.repoGroupEntry.group.type === "repo"
        }))),
        De = [];
      for (const {
        repoGroupKey: Re,
        repoGroupEntry: Me
      } of Ce) {
        if (De.length >= jY_) break;
        De.push({
          id: `glass-repo-group-${Re.replace(/[^a-zA-Z0-9_-]/g, "_")}`,
          name: Me.displayName,
          description: void 0,
          tooltip: `Open ${Me.displayName} for this agent`,
          type: "action",
          sectionTitle: "Projects",
          leadingIcon: "book",
          onAction: () => {
            ue(Me.fallbackTarget);
          }
        });
      }
      return De;
    }, [l, le, ue, _e]);
  return {
    selectedTarget: K,
    pendingNewProject: G,
    selectPendingNewProject: ie,
    setSelectedTarget: se,
    agentEnvironment: de,
    selectedEnvironment: ae,
    combinedRecentProjects: le,
    handleSelectTarget: ue,
    menuOpen: be,
    handleMenuOpenChange: ge,
    additionalActions: me,
    runInCloudTarget: fe,
    repoGroupSlashCommands: Ee,
    selectedRepoGroupKey: _e,
    addSessionRecentTarget: X,
    addSessionRecentWorkspaceProject: ee,
    restorePickerTargetFromDraftHeader: oe
  };
}
var jY_,
  V3c = L({
    "use-empty-state-environment-selector.react.js"() {
      "use strict";

      E(), O_(), Ss(), Bh(), DY_(), CL(), v7i(), HPt(), GPt(), kd(), $X(), Yn(), ire(), LY_(), z7n(), qG(), hDe(), UE(), QFs(), m7(), XVT(), RPs(), mm(), dbc(), Iye(), bT(), sh_(), OUi(), BX(), jY_ = 10;
    }
  });
import { c as $Y_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as nKT, useSyncExternalStore as iKT } from "./react-runtime/react/esm-index-production.js";
import { jsx as eWs, jsxs as HY_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rKT({
  agentSource: t,
  conversationStarted: e,
  hasCloudProjectWorkerDraft: n
}) {
  return t === "draft" && n && !e;
}
function sKT({
  selectedTarget: t,
  resolvedRemoteControlTarget: e
}) {
  return e !== void 0 || tTs(t);
}
function oKT(t) {
  const e = $Y_(9),
    {
      bottomInsetPx: n,
      children: i
    } = t,
    r = n === void 0 ? 0 : n;
  let s;
  e[0] !== r ? (s = Ma(K3c.overlay, K3c.bottomInset(r)), e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = eWs($t, {
    color: "quaternary",
    name: "chatBubbles",
    size: 44
  }), e[2] = o) : o = e[2];
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = eWs(Jt, {
    color: "tertiary",
    size: "md",
    children: "New Agent in"
  }), e[3] = a) : a = e[3];
  let l;
  e[4] !== i ? (l = HY_("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-11twubx glass-67bb7w",
    children: [a, i]
  }), e[4] = i, e[5] = l) : l = e[5];
  let c;
  return e[6] !== s || e[7] !== l ? (c = HY_("div", {
    "data-component": "project-thread-environment-picker",
    ...s,
    children: [o, l]
  }), e[6] = s, e[7] = l, e[8] = c) : c = e[8], c;
}
function aKT(t) {
  const e = $Y_(47),
    {
      bottomInsetPx: n,
      draftAgent: i,
      promptInputRef: r,
      tiledPanelFocused: s
    } = t,
    [o, a] = nKT(!1),
    l = Qe($1);
  let c;
  e[0] !== l || e[1] !== o ? (c = {
    allowCachedGitRepoProjects: o,
    cloudEnvService: l,
    includeGitRepoProjects: o
  }, e[0] = l, e[1] = o, e[2] = c) : c = e[2];
  const {
      cloudProjects: u,
      resolvedCloudProjects: d
    } = e1e(c),
    h = XPt(),
    {
      workers: p
    } = dtn(h.shouldLoadPrivateWorkers);
  let f;
  e[3] !== u || e[4] !== i || e[5] !== p || e[6] !== o || e[7] !== r || e[8] !== d ? (f = {
    projectSelectorOpen: o,
    onProjectSelectorOpenChange: a,
    draftAgent: i,
    cloudProjects: u,
    resolvedCloudProjects: d,
    promptInputRef: r,
    privateWorkers: p
  }, e[3] = u, e[4] = i, e[5] = p, e[6] = o, e[7] = r, e[8] = d, e[9] = f) : f = e[9];
  const {
      selectedTarget: g,
      pendingNewProject: _,
      selectPendingNewProject: b,
      combinedRecentProjects: y,
      handleSelectTarget: S,
      menuOpen: k,
      handleMenuOpenChange: w
    } = z3c(f),
    T = Qe(Kin),
    I = H3C();
  let A;
  e[10] !== T ? (A = ee => {
    const te = T.onDidChangeRecentPrivateWorkers(ee);
    return () => te.dispose();
  }, e[10] = T, e[11] = A) : A = e[11];
  let P;
  e[12] !== T ? (P = () => T.getRecentPrivateWorkers(), e[12] = T, e[13] = P) : P = e[13];
  let M;
  e[14] !== T ? (M = () => T.getRecentPrivateWorkers(), e[14] = T, e[15] = M) : M = e[15];
  const N = iKT(A, P, M);
  let O;
  e[16] !== T ? (O = ee => {
    T.removeRecentPrivateWorker(ee);
  }, e[16] = T, e[17] = O) : O = e[17];
  const U = O;
  let j;
  e[18] !== S || e[19] !== T ? (j = ee => {
    ee.privateWorker !== void 0 && T.addRecentPrivateWorker(ee.privateWorker), S(ee);
  }, e[18] = S, e[19] = T, e[20] = j) : j = e[20];
  const $ = j;
  let H;
  e[21] !== y || e[22] !== h.remoteControlAvailable || e[23] !== p || e[24] !== d || e[25] !== g || e[26] !== I ? (H = h.remoteControlAvailable === !0 ? $Kv({
    selectedTarget: g,
    recentProjects: y,
    cloudProjects: d,
    workspaceMetadataService: I,
    connectedPrivateWorkers: p
  }) : void 0, e[21] = y, e[22] = h.remoteControlAvailable, e[23] = p, e[24] = d, e[25] = g, e[26] = I, e[27] = H) : H = e[27];
  const W = H;
  let z;
  e[28] !== $ || e[29] !== W ? (z = () => {
    W !== void 0 && $(W);
  }, e[28] = $, e[29] = W, e[30] = z) : z = e[30];
  const K = z,
    Y = sKT({
      selectedTarget: g,
      resolvedRemoteControlTarget: W
    }) ? K : void 0;
  let Q;
  e[31] !== u || e[32] !== y || e[33] !== $ || e[34] !== w || e[35] !== U || e[36] !== k || e[37] !== _ || e[38] !== N || e[39] !== b || e[40] !== g || e[41] !== Y || e[42] !== s ? (Q = eWs(P4s, {
    capabilities: Gc_,
    cloudProjects: u,
    environmentAvailability: "new-only",
    instanceOnly: !0,
    instanceTriggerColor: "secondary",
    menuOpen: k,
    onMenuOpenChange: w,
    onRemoveRecentPrivateWorker: U,
    onSelectRemoteControl: Y,
    onSelectPendingNewProject: b,
    onSelectTarget: $,
    pendingNewProject: _,
    recentPrivateWorkers: N,
    recentProjects: y,
    selectedTarget: g,
    tiledPanelFocused: s,
    triggerAppearance: "ghost"
  }), e[31] = u, e[32] = y, e[33] = $, e[34] = w, e[35] = U, e[36] = k, e[37] = _, e[38] = N, e[39] = b, e[40] = g, e[41] = Y, e[42] = s, e[43] = Q) : Q = e[43];
  let X;
  return e[44] !== n || e[45] !== Q ? (X = eWs(oKT, {
    bottomInsetPx: n,
    children: Q
  }), e[44] = n, e[45] = Q, e[46] = X) : X = e[46], X;
}
var K3c,
  lKT = L({
    "project-thread-environment-picker.react.js"() {
      "use strict";

      E(), Rt(), nf(), xS(), t1e(), Yn(), zPt(), zWi(), I7i(), V3c(), Ytn(), bT(), QPt(), htn(), K3c = {
        overlay: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-13vifvy",
          kCIrl2: "glass-3m8u43",
          krVfgx: "glass-1ey2m1c",
          kbCHJM: "glass-u96u03",
          kY2c9j: "glass-1tnnvj",
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kXwgrk: "glass-dt5ytf",
          kOIVth: "glass-1jlwbde",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        bottomInset: t => [{
          krVfgx: t != null ? "glass-1nqzi6q" : t,
          $$css: !0
        }, {
          "--x-bottom": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      };
    }
  });
import { c as cKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as WY_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uKT(t) {
  if (t === 1) return D("glass.unreadJumpPill.one", "1 New Message");
  const e = t > Y3c ? `${Y3c}+` : String(t);
  return D("glass.unreadJumpPill.many", "{0} New Messages", e);
}
function dKT(t) {
  const e = cKT(10),
    {
      direction: n,
      count: i,
      onJump: r,
      onDismiss: s
    } = t;
  let o;
  e[0] !== i ? (o = uKT(i), e[0] = i, e[1] = o) : o = e[1];
  const a = o,
    l = n === "above" ? "arrow-up" : "arrow-down";
  let c;
  e[2] !== a || e[3] !== s || e[4] !== r || e[5] !== l ? (c = WY_(DD, {
    icon: l,
    onClick: r,
    onClose: s,
    rootStyle: GY_.pill,
    variant: "ghost",
    children: a
  }), e[2] = a, e[3] = s, e[4] = r, e[5] = l, e[6] = c) : c = e[6];
  let u;
  return e[7] !== n || e[8] !== c ? (u = WY_("div", {
    "data-component": "unread-jump-pill",
    "data-direction": n,
    className: "glass-10l6tqk glass-e6tamo glass-1sscnwy glass-dfdp04 glass-1leg9s1 glass-78zum5 glass-l56j7k glass-47corl",
    children: c
  }), e[7] = n, e[8] = c, e[9] = u) : u = e[9], u;
}
var GY_,
  Y3c,
  hKT = L({
    "unread-jump-pill.react.js"() {
      "use strict";

      E(), Rt(), Lt(), GY_ = {
        pill: {
          kfzvcC: "glass-67bb7w",
          kWkggS: "glass-woxwjp glass-16tsmfl",
          kLZC3w: "glass-1aeic0j",
          k26BEO: "glass-141kqco",
          kL6WhQ: "glass-17fyfba",
          kaZRDh: "glass-1arpupx",
          kMwMTN: "glass-kbann2",
          kGVxlE: "glass-e8b6fs",
          kpe85a: "glass-17v7654",
          $$css: !0
        }
      }, Y3c = 30;
    }
  });
import { c as pKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createPortal as mKT } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as fKT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gKT(t) {
  const e = pKT(42),
    {
      agentReference: n,
      agentWorkspace: i,
      sideChatAvailable: r,
      onCreateSideChat: s
    } = t,
    {
      close: o,
      menuRef: a,
      snapshot: l,
      surfaceElement: c,
      surfaceRef: u
    } = Sjv(),
    d = l?.anchor ?? null;
  let h;
  e[0] !== d ? (h = {
    anchor: d
  }, e[0] = d, e[1] = h) : h = e[1];
  const {
      floatingRef: p,
      floatingStyle: f
    } = TSi(h),
    {
      zIndex: g
    } = Zj("tooltip", l !== null);
  let _;
  e[2] !== p || e[3] !== a ? (_ = G => {
    a(G), p(G);
  }, e[2] = p, e[3] = a, e[4] = _) : _ = e[4];
  const b = _,
    y = Op(mle),
    S = Qe(Xb),
    k = ji(i, NE);
  let w;
  e[5] !== n.header.id || e[6] !== n.header.name?.value ? (w = G => WUl({
    agentId: n.header.id,
    labelName: n.header.name?.value ?? "Chat selection",
    selectedText: G
  }), e[5] = n.header.id, e[6] = n.header.name?.value, e[7] = w) : w = e[7];
  const T = w;
  let I;
  e[8] !== n.composerDataHandle || e[9] !== o || e[10] !== S || e[11] !== k ? (I = G => {
    CBe({
      composerEventService: S,
      cursorIgnoreService: k,
      composerHandle: n.composerDataHandle
    }, [G], {
      focusOptions: {
        focusMode: "instant"
      }
    }), o();
  }, e[8] = n.composerDataHandle, e[9] = o, e[10] = S, e[11] = k, e[12] = I) : I = e[12];
  const A = I;
  let P;
  e[13] !== T || e[14] !== A || e[15] !== l ? (P = () => {
    l && A(T(l.text));
  }, e[13] = T, e[14] = A, e[15] = l, e[16] = P) : P = e[16];
  const M = P,
    N = Qe(rRt);
  let O, U;
  e[17] !== N || e[18] !== T || e[19] !== A || e[20] !== c ? (O = G => {
    c && G.add(N.register({
      element: c,
      createMention: T,
      insertMention: A
    }));
  }, U = [N, T, A, c], e[17] = N, e[18] = T, e[19] = A, e[20] = c, e[21] = O, e[22] = U) : (O = e[21], U = e[22]), cx(O, U);
  let j;
  e[23] !== o || e[24] !== T || e[25] !== s || e[26] !== r || e[27] !== l ? (j = () => {
    !l || !r || (s("", {
      creationMethod: "selection_menu_side_chat",
      initialMentions: [T(l.text)]
    }), o());
  }, e[23] = o, e[24] = T, e[25] = s, e[26] = r, e[27] = l, e[28] = j) : j = e[28];
  const $ = j,
    H = vKT;
  let W;
  e[29] !== y || e[30] !== f || e[31] !== M || e[32] !== $ || e[33] !== g || e[34] !== b || e[35] !== r || e[36] !== l || e[37] !== c ? (W = l && c ? mKT(fKT($Ns, {
    activateOnMouseDown: !0,
    addToChatKeybindingLabel: y,
    "aria-label": "Selection actions",
    onAddToChat: M,
    onAskInSideChat: $,
    onMouseDown: H,
    ref: b,
    sideChatAvailable: r,
    style: {
      ...f,
      zIndex: g ?? void 0
    }
  }), c.ownerDocument.body) : null, e[29] = y, e[30] = f, e[31] = M, e[32] = $, e[33] = g, e[34] = b, e[35] = r, e[36] = l, e[37] = c, e[38] = W) : W = e[38];
  const z = W;
  let K;
  return e[39] !== z || e[40] !== u ? (K = {
    surfaceRef: u,
    selectionActions: z
  }, e[39] = z, e[40] = u, e[41] = K) : K = e[41], K;
}
function vKT(t) {
  t.preventDefault();
}
var _KT = L({
  "use-glass-selection-actions.react.js"() {
    "use strict";

    E(), Rt(), iS(), Zie(), sRt(), x2(), Bm(), WA(), Uk(), Yn(), HNs(), kjv();
  }
});
import { useCallback as bKT, useEffect as yKT, useEffectEvent as SKT, useRef as VWi } from "./react-runtime/react/esm-index-production.js";
function kKT(t) {
  return zY_.has(t.key) ? !0 : (t.metaKey || t.ctrlKey) && !t.altKey && /^Digit[1-9]$/.test(t.code);
}
function wKT({
  isActiveSurface: t,
  focusPromptOnActivate: e,
  activateOnMount: n = !1,
  isCovered: i = !1,
  canFocusPrompt: r,
  promptInputRef: s,
  onPromptFocusSettled: o
}) {
  const a = VWi(t && e && !n),
    l = VWi(!1),
    c = VWi(null),
    u = VWi(!1),
    d = VWi(void 0),
    h = SKT(() => {
      o?.();
    });
  return yKT(() => {
    if (t || (u.current = i), !t || !(e || u.current)) {
      a.current = !1, l.current = !1, c.current = null;
      return;
    }
    if (a.current || (c.current ??= Y0(), !r)) return;
    l.current = !0;
    const p = Qr(c.current),
      f = new Pt();
    let g,
      _ = 0;
    const b = () => {
        g?.dispose(), g = void 0, f.dispose();
      },
      y = () => {
        b(), l.current = !1, a.current = !0, u.current = !1, h();
      },
      S = T => {
        T instanceof p.KeyboardEvent && kKT(T) || y();
      },
      k = () => {
        if (g = void 0, !l.current) return;
        const T = s.current;
        if (T?.editor?.isFocused === !0) {
          y();
          return;
        }
        const I = Y0();
        if (I !== null && I !== c.current && Gte(I)) {
          y();
          return;
        }
        if (!(T === null || T.editor === null)) {
          if (T.focus(), T.editor === void 0) {
            y();
            return;
          }
          _++, _ < qY_ && (g = H1(k));
        }
      },
      w = () => {
        l.current && (g?.dispose(), _ = 0, g = H1(k));
      };
    return f.add(si(p, Mr.KEY_DOWN, S, !0)), f.add(si(p, Mr.POINTER_DOWN, S, !0)), d.current = w, w(), () => {
      b(), d.current === w && (d.current = void 0);
    };
  }, [r, e, t, i, s]), bKT(() => {
    d.current?.();
  }, []);
}
var qY_,
  zY_,
  CKT = L({
    "use-prompt-focus-on-activate.react.js"() {
      "use strict";

      E(), CR(), qn(), Ve(), qY_ = 300, zY_ = new Set(["Alt", "Control", "Meta", "Shift"]);
    }
  });
import { c as TKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as EKT } from "./react-runtime/react/esm-index-production.js";
function IKT(t) {
  const e = TKT(4),
    {
      focusPromptOnMount: n,
      promptInputRef: i,
      onEditorReady: r
    } = t,
    s = EKT(!1);
  let o;
  return e[0] !== n || e[1] !== r || e[2] !== i ? (o = a => {
    r(a), !(!n || s.current) && (s.current = !0, requestAnimationFrame(() => {
      typeof n == "function" && !n() || i.current?.focus();
    }));
  }, e[0] = n, e[1] = r, e[2] = i, e[3] = o) : o = e[3], o;
}
var xKT = L({
  "use-prompt-focus-on-mount.react.js"() {
    "use strict";

    E();
  }
});
import { c as AKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as pH, useContext as VY_, useEffect as tWs, useLayoutEffect as RKT, useMemo as nWs, useRef as Xin, useState as w1e } from "./react-runtime/react/esm-index-production.js";
import { jsx as mq, jsxs as X3c, Fragment as PKT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function MKT(t) {
  const e = DKT(t);
  if (!e) return 0;
  let n = 0;
  for (const i of e.children) i instanceof HTMLElement && (i.classList.contains("ui-tray__scroll-area") || i.classList.contains("ui-tray__collapsible-scroll-area") || i.classList.contains("ui-scroll-area") || (n += i.offsetHeight));
  return n;
}
function DKT(t) {
  const e = t.querySelectorAll('.ui-tray[data-visible="true"]');
  for (const n of e) if (n.closest("[hidden], [inert]") === null) return n;
  return null;
}
function NKT(t) {
  const e = AKT(5),
    {
      locked: n,
      nodeRef: i,
      children: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "glass-1n2onr6 glass-1vjfegm"
    },
    1: {
      className: "glass-1n2onr6 glass-1vjfegm glass-197sbye"
    }
  }, e[0] = s) : s = e[0];
  const o = s[!!n << 0];
  let a;
  return e[1] !== r || e[2] !== i || e[3] !== o ? (a = mq("div", {
    "data-followup-status-area": !0,
    ref: i,
    ...o,
    children: r
  }), e[1] = r, e[2] = i, e[3] = o, e[4] = a) : a = e[4], a;
}
function LKT({
  showUsageStatusBar: t,
  chatStatusBarEnabled: e
}) {
  return {
    showComposerUsageStatusBar: t && !e,
    showChatStatusBar: e
  };
}