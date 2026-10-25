function SWT({
  agentReference: t,
  cloudProjects: e,
  cloudProjectsLoading: n,
  repoUrl: i,
  repoUrls: r,
  defaultBranch: s,
  defaultBranchesByRepo: o,
  onSelectAgent: a
}) {
  const l = t?.header,
    c = JS(),
    u = Qe(Zr),
    d = Qe(Lc),
    h = Qe(Vu),
    {
      authId: p,
      numericId: f
    } = fN(),
    [g, _] = KJ({
      storageService: h,
      key: p.length > 0 ? KTt(Uh.RUNNING_SESSION_CLOUD_SETUP_MULTI_REPO_OWNER_USER_ID, p) : void 0,
      scope: qo.PROFILE,
      target: qg.MACHINE,
      defaultValue: null,
      acceptExternal: !0
    });
  JDc(() => {
    f !== void 0 && f > 0 && g !== f && _(f);
  }, [g, f, _]);
  const b = f ?? g ?? void 0,
    y = (MHg(r).environment.repoUrls?.length ?? 0) > 1,
    S = EO(i).trim(),
    k = _WT(() => (r.length > 0 ? r : [i]).map(_e => EO(_e).trim()).filter(_e => _e.length > 0).map(_e => ({
      url: _e
    })), [i, r]),
    w = cg(i),
    T = e5s(),
    I = Q7s(S),
    A = t !== void 0 && Ien(t),
    P = B$s({
      enabled: !A,
      resolvedAgentReference: t
    }),
    M = Gm(l?.startedAsNewProject) === !0,
    N = l?.targetEnvironment.type === "new" ? l.targetEnvironment.environment.logicalEnvironmentId : void 0,
    O = Hz_({
      enabled: T && l?.source === "cloud" && !M && !A && S.length > 0,
      repoUrl: S,
      repoEnvironmentFileRefName: "HEAD",
      cloudProjects: e,
      cloudProjectsLoading: n,
      mirrorMatch: I,
      sessionBcId: l?.id,
      boundEnvironmentPublicId: Eat(N) ? N : void 0
    }),
    j = kWT() && (!y || b !== void 0 && b > 0) && OjT({
      agentCloudSource: l?.cloudSource,
      agentSource: l?.source,
      cloudAgentsEligible: T,
      environmentPresence: O,
      repoUrl: S,
      hasGeneralizedEnvironmentSetupWorkspace: P,
      startedAsNewProject: M
    }),
    {
      isCoolingDown: $,
      lastActionAtMs: H,
      recordAction: W
    } = gWT({
      authId: p,
      repoUrl: i,
      storageService: h
    }),
    z = p.length > 0 && j && !$,
    K = ADe(p, z),
    G = z && K,
    {
      existingSetupAgentId: Y,
      isResolvingSetupComposers: Q,
      isStarting: X,
      tooltipActionLabel: ee,
      runExclusiveStart: te,
      releaseStartGuard: ie,
      createEnvSetupAgent: re,
      continueEnvSetupRun: se
    } = Yz_({
      repoUrl: i,
      repoUrls: r,
      enabled: G,
      selectedBranch: s,
      githubMirrorRepoUrl: I.githubMirrorRepoUrl
    }),
    oe = LKe(Jz_, "variant", G && !Q, p),
    le = G && !Q && oe !== "control" ? oe : void 0,
    ce = bWT(new Set()),
    ae = A7n(_e => {
      const Ee = [p, l?.id ?? "", w, String(H), _e].join(":");
      ce.current.has(Ee) || (ce.current.add(Ee), u.trackEvent("glass.running_session_cloud_setup_cta.shown", {
        variant: _e,
        surface: _e
      }));
    }, [l?.id, u, p, H, w]),
    de = A7n(async ({
      surface: _e,
      chosenRepoUrls: Ee,
      userInstructions: ye
    }) => {
      const Te = (Ee ?? [S]).map(Fe => EO(Fe).trim()).filter(Fe => Fe.length > 0),
        Ce = Te[0];
      if (Ce === void 0) throw new Error("Environment setup requires a repository URL");
      const De = Ee === void 0 || FjT(Te, k.map(Fe => Fe.url)),
        Re = xi(),
        Me = _e === "composer_pill" ? "running_agent_session_composer_pill" : "running_agent_session_header_link";
      try {
        const {
          ref: Fe,
          accepted: we
        } = await re({
          repoUrl: De ? S : Ce,
          repoUrls: De ? r : Te,
          userInstructions: ye,
          extraOptions: {
            ...(De && s ? {
              defaultBranch: s
            } : {}),
            ...(De && o && o.length > 0 ? {
              defaultBranchesByRepo: o
            } : {}),
            ...(b !== void 0 ? {
              multiRepoOwnerUserId: b
            } : {}),
            onCreateAccepted: $e => {
              W(), u.trackEvent("glass.running_session_cloud_setup_cta.setup_started", {
                variant: _e,
                surface: _e
              }), c.persistEditorPanelVisibility($e), a($e);
            },
            onCreateFailed: () => {
              ie();
            },
            onCreateCancelled: ie
          },
          runStartedMetadata: new ses({
            setupSessionId: Re,
            surface: Me,
            entrypoint: Me,
            resumedSession: !1
          })
        });
        Fe.dispose(), await we;
      } catch (Fe) {
        if (Ra(Fe)) return;
        throw u.trackEvent("glass.running_session_cloud_setup_cta.setup_failed", {
          variant: _e,
          surface: _e
        }), d.error("[running-session-cloud-setup-cta] Failed to start environment setup agent:", Fe), Fe;
      }
    }, [u, re, s, o, c, d, b, a, ie, r, W, k, S]),
    ue = A7n(() => {
      Y && se({
        agentId: Y,
        logTag: "running-session-cloud-setup-cta",
        onResolved: _e => {
          W(), c.persistEditorPanelVisibility(_e.id), a(_e.id);
        }
      });
    }, [se, Y, c, a, W]),
    pe = A7n(_e => {
      te(() => de({
        surface: _e
      }));
    }, [de, te]),
    me = yb(hHs, le !== void 0, p),
    {
      openModal: fe
    } = wee(),
    be = A7n(_e => {
      fe("env-setup", BjT({
        initialRepos: k,
        onStartSetup: async ({
          repos: ye,
          userInstructions: Te
        }) => {
          let Ce;
          if (await te(() => de({
            surface: _e,
            chosenRepoUrls: ye.map(De => De.url),
            userInstructions: Te
          }), De => {
            Ce = {
              error: De
            };
          }), Ce !== void 0) throw Ce.error;
        },
        recordAction: W
      }));
    }, [de, fe, W, te, k]),
    ge = A7n(_e => {
      if (!(Q || X)) {
        if (u.trackEvent("glass.running_session_cloud_setup_cta.clicked", {
          variant: _e,
          surface: _e
        }), Y) {
          ue();
          return;
        }
        if (me) {
          be(_e);
          return;
        }
        pe(_e);
      }
    }, [u, Y, ue, be, pe, Q, X, me]);
  return {
    visibleSurface: le,
    sourceAgentId: l?.id,
    label: eV_,
    tooltipTitle: tV_,
    tooltipBody: nV_,
    onClickSetup: ge,
    notifyShown: ae,
    tooltipActionLabel: ee,
    tooltipActionDisabled: Q || X,
    isStarting: X
  };
}
function Zz_(t) {
  const e = Qz_(4),
    {
      notifyShown: n,
      surface: i
    } = t;
  let r, s;
  return e[0] !== n || e[1] !== i ? (r = () => {
    n(i);
  }, s = [n, i], e[0] = n, e[1] = i, e[2] = r, e[3] = s) : (r = e[2], s = e[3]), JDc(r, s), null;
}
function kWT() {
  const t = Qz_(4),
    e = Qe(oa),
    [n, i] = yWT(!1);
  let r;
  t[0] !== e.whenCloudAgentListInitialFetchComplete ? (r = () => {
    let o = !1;
    return e.whenCloudAgentListInitialFetchComplete.then(() => {
      o || i(!0);
    }), () => {
      o = !0;
    };
  }, t[0] = e.whenCloudAgentListInitialFetchComplete, t[1] = r) : r = t[1];
  let s;
  return t[2] !== e ? (s = [e], t[2] = e, t[3] = s) : s = t[3], JDc(r, s), n;
}
var Jz_,
  eV_,
  tV_,
  nV_,
  iV_ = L({
    "use-running-session-cloud-setup-cta.react.js"() {
      "use strict";

      E(), zo(), Hu(), bi(), ta(), $Te(), ul(), yVt(), fV(), Ss(), F_(), t5s(), y7(), pu(), HM(), F0(), kd(), Z7s(), Yn(), Cu(), fu(), mm(), fK(), x2t(), U$s(), Fz_(), ODc(), Wz_(), Xz_(), vWT(), Jz_ = "cloud_setup_cta_glass_running_agent_session", eV_ = "Set up Environment", tV_ = "Give Agents a Computer", nV_ = "Cloud agents ship better code and run faster when you set up their development environment.";
    }
  });
function e3c({
  permanentlySuppressed: t,
  state: e,
  nowMs: n
}) {
  return t ? !1 : e.impressionCount === 0 ? !0 : e.impressionCount !== 1 || e.firstShownAtMs <= 0 ? !1 : n - e.firstShownAtMs >= oV_;
}
function rV_(t, e) {
  return t.impressionCount >= gHs ? t : t.impressionCount === 0 ? {
    firstShownAtMs: e,
    impressionCount: 1
  } : {
    ...t,
    impressionCount: gHs
  };
}
function sV_(t, e) {
  if (t.impressionCount !== e.impressionCount) return t.impressionCount > e.impressionCount ? t : e;
  if (t.impressionCount === 0) return DWi;
  const n = [t.firstShownAtMs, e.firstShownAtMs].filter(i => i > 0);
  return {
    firstShownAtMs: n.length === 0 ? 0 : Math.min(...n),
    impressionCount: t.impressionCount
  };
}
function fHs(t) {
  if (typeof t != "object" || t === null || Array.isArray(t)) return;
  const e = t;
  if (!(typeof e.firstShownAtMs != "number" || !Number.isFinite(e.firstShownAtMs) || e.firstShownAtMs < 0 || typeof e.impressionCount != "number" || !Number.isInteger(e.impressionCount) || e.impressionCount < 0 || e.impressionCount > gHs)) return {
    firstShownAtMs: e.firstShownAtMs,
    impressionCount: e.impressionCount
  };
}
var oV_,
  gHs,
  DWi,
  t3c = L({
    "nux-pill-cadence.js"() {
      "use strict";

      E(), oV_ = 336 * 60 * 60 * 1e3, gHs = 2, DWi = {
        firstShownAtMs: 0,
        impressionCount: 0
      };
    }
  });
function aV_({
  activeImpression: t,
  agentId: e,
  authId: n
}) {
  return t !== null && t.agentId === e && t.authId === n;
}
function wWT({
  activeImpressionMatches: t,
  agentSource: e,
  hasActiveMobileSession: n,
  isRunActive: i,
  permanentlySuppressed: r
}) {
  return t && e === "cloud" && n !== !0 && i && !r;
}
function CWT({
  activeImpressionMatches: t,
  agentSource: e,
  authId: n,
  cadenceWindowEligible: i,
  hasActiveMobileSession: r,
  isDisplayNamePending: s,
  isRunActive: o,
  refreshAttemptedForRun: a,
  surfaceVisible: l
}) {
  return n.length > 0 && e === "cloud" && r !== !0 && o && l && i && !t && !s && !a;
}
function TWT({
  hasActiveMobileSession: t,
  validatedForRun: e
}) {
  return e ? t : void 0;
}
function EWT({
  currentGeneration: t,
  currentRunKey: e,
  requestGeneration: n,
  requestRunKey: i,
  status: r
}) {
  return r !== void 0 && t === n && e === i;
}
function IWT({
  accepted: t,
  currentGeneration: e,
  currentRunKey: n,
  maxRetries: i,
  requestGeneration: r,
  requestRunKey: s,
  retryCount: o
}) {
  return !t && e === r && n === s && o < i;
}
function xWT({
  agentSource: t,
  hasActiveMobileSession: e,
  isRunActive: n,
  permanentlySuppressed: i,
  state: r,
  surfaceVisible: s,
  nowMs: o
}) {
  return t === "cloud" && e === !1 && n && s && vHs({
    permanentlySuppressed: i,
    state: r,
    nowMs: o
  });
}
var n3c,
  lV_,
  vHs,
  AWT = L({
    "steer-from-phone-pill.js"() {
      "use strict";

      E(), t3c(), t3c(), n3c = DWi, lV_ = 2, vHs = e3c;
    }
  });
import { c as RWT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as i3c, useEffectEvent as PWT, useRef as r3c, useState as _Hs } from "./react-runtime/react/esm-index-production.js";
function MWT(t) {
  const e = RWT(41),
    {
      agentHeader: n,
      isRunActive: i,
      surfaceVisible: r
    } = t,
    {
      authId: s,
      hasActiveMobileSession: o,
      isDisplayNamePending: a
    } = fN(),
    {
      refreshMobileSessionStatus: l
    } = LWl(),
    c = Qe(Vu),
    u = Qe(Y_),
    d = s.length > 0 ? encodeURIComponent(s) : void 0,
    h = d === void 0 ? void 0 : `${Uh.STEER_FROM_PHONE_PILL_CADENCE}/${d}`;
  let p;
  e[0] !== h || e[1] !== c ? (p = {
    storageService: c,
    key: h,
    scope: qo.APPLICATION,
    defaultValue: n3c,
    acceptExternal: !0,
    decode: fHs
  }, e[0] = h, e[1] = c, e[2] = p) : p = e[2];
  const [f, g] = KJ(p),
    _ = d === void 0 ? void 0 : `${Uh.STEER_FROM_PHONE_PILL_PERMANENTLY_SUPPRESSED}/${d}`;
  let b;
  e[3] !== c || e[4] !== _ ? (b = {
    storageService: c,
    key: _,
    scope: qo.APPLICATION,
    defaultValue: !1,
    acceptExternal: !0,
    decode: u6l
  }, e[3] = c, e[4] = _, e[5] = b) : b = e[5];
  const [y, S] = KJ(b),
    k = n?.id,
    [w, T] = _Hs(null);
  let I;
  e[6] !== i ? (I = {
    isRunActive: i,
    generation: 0
  }, e[6] = i, e[7] = I) : I = e[7];
  const [A, P] = _Hs(I),
    [M, N] = _Hs(void 0),
    [O, U] = _Hs(void 0),
    j = r3c(void 0),
    $ = r3c(0);
  A.isRunActive !== i && P({
    isRunActive: i,
    generation: A.generation + 1
  });
  const H = M !== void 0 && M.generation === A.generation ? M.runKey : void 0,
    W = aV_({
      activeImpression: w,
      agentId: k,
      authId: s
    }),
    z = cN(),
    K = vHs({
      permanentlySuppressed: y,
      state: f,
      nowMs: z
    }),
    G = k === void 0 ? void 0 : `${s}:${k}`,
    Y = O !== void 0 && O.generation === A.generation && O.runKey === G ? O.attempt : 0,
    Q = G !== void 0 && H === G,
    X = CWT({
      activeImpressionMatches: W,
      agentSource: n?.source,
      authId: s,
      cadenceWindowEligible: K,
      hasActiveMobileSession: o,
      isDisplayNamePending: a,
      isRunActive: i,
      refreshAttemptedForRun: !1,
      surfaceVisible: r
    });
  let ee;
  e[8] !== l ? (ee = (_e, Ee, ye) => {
    const Te = $.current = $.current + 1;
    j.current = _e, l().then(Ce => {
      const De = EWT({
        currentGeneration: $.current,
        currentRunKey: j.current,
        requestGeneration: Te,
        requestRunKey: _e,
        status: Ce
      });
      if (De) {
        N({
          generation: Ee,
          runKey: _e
        });
        return;
      }
      IWT({
        accepted: De,
        currentGeneration: $.current,
        currentRunKey: j.current,
        maxRetries: lV_,
        requestGeneration: Te,
        requestRunKey: _e,
        retryCount: ye
      }) && (j.current = void 0, U({
        generation: Ee,
        runKey: _e,
        attempt: ye + 1
      }));
    });
  }, e[8] = l, e[9] = ee) : ee = e[9];
  const te = PWT(ee);
  i3c(() => {
    if (!i) {
      $.current = $.current + 1, j.current = void 0;
      return;
    }
    X && G !== void 0 && j.current !== G && te(G, A.generation, Y);
  }, [i, G, Y, A.generation, X]);
  let ie;
  e[10] !== n?.source || e[11] !== s.length || e[12] !== f || e[13] !== o || e[14] !== i || e[15] !== Q || e[16] !== z || e[17] !== y || e[18] !== r ? (ie = s.length > 0 && xWT({
    agentSource: n?.source,
    hasActiveMobileSession: TWT({
      hasActiveMobileSession: o,
      validatedForRun: Q
    }),
    isRunActive: i,
    permanentlySuppressed: y,
    state: f,
    surfaceVisible: r,
    nowMs: z
  }), e[10] = n?.source, e[11] = s.length, e[12] = f, e[13] = o, e[14] = i, e[15] = Q, e[16] = z, e[17] = y, e[18] = r, e[19] = ie) : ie = e[19];
  const re = ie;
  let se;
  e[20] !== h || e[21] !== y || e[22] !== g || e[23] !== c ? (se = () => {
    const _e = Date.now();
    g(Ee => {
      const ye = Ict(h === void 0 ? void 0 : c.get(h, qo.APPLICATION), n3c, fHs),
        Te = sV_(Ee, ye);
      return vHs({
        permanentlySuppressed: y,
        state: Te,
        nowMs: _e
      }) ? rV_(Te, _e) : Te;
    });
  }, e[20] = h, e[21] = y, e[22] = g, e[23] = c, e[24] = se) : se = e[24];
  const oe = se,
    le = r3c(void 0);
  let ce, ae;
  e[25] !== i ? (ce = () => {
    i || (le.current = void 0);
  }, ae = [i], e[25] = i, e[26] = ce, e[27] = ae) : (ce = e[26], ae = e[27]), i3c(ce, ae);
  let de, ue;
  e[28] !== oe || e[29] !== k || e[30] !== s || e[31] !== re ? (de = () => {
    if (!re || k === void 0 || s.length === 0) return;
    const _e = `${s}:${k}`;
    le.current !== _e && (le.current = _e, oe());
  }, ue = [oe, k, s, re], e[28] = oe, e[29] = k, e[30] = s, e[31] = re, e[32] = de, e[33] = ue) : (de = e[32], ue = e[33]), i3c(de, ue);
  const pe = wWT({
    activeImpressionMatches: W,
    agentSource: n?.source,
    hasActiveMobileSession: o,
    isRunActive: i,
    permanentlySuppressed: y
  });
  w !== null && !pe ? T(null) : re && k !== void 0 && s.length > 0 && !aV_({
    activeImpression: w,
    agentId: k,
    authId: s
  }) && T({
    agentId: k,
    authId: s
  });
  let me;
  e[34] !== s.length || e[35] !== S || e[36] !== u ? (me = () => {
    s.length !== 0 && (u.showSteerFromCloudModal(), S(!0), T(null));
  }, e[34] = s.length, e[35] = S, e[36] = u, e[37] = me) : me = e[37];
  const fe = me,
    be = r && (re || pe);
  let ge;
  return e[38] !== fe || e[39] !== be ? (ge = {
    label: cV_,
    onClick: fe,
    visible: be
  }, e[38] = fe, e[39] = be, e[40] = ge) : ge = e[40], ge;
}
var cV_,
  DWT = L({
    "use-steer-from-phone-pill.react.js"() {
      "use strict";

      E(), xct(), $Te(), MP(), Yy(), F_(), HM(), Yn(), fu(), AWT(), cV_ = "Steer from Phone";
    }
  });
import { c as uV_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as NWT, useState as LWT } from "./react-runtime/react/esm-index-production.js";
function OWT(t) {
  const e = uV_(3),
    {
      notifyShown: n
    } = t;
  let i, r;
  return e[0] !== n ? (i = () => {
    n();
  }, r = [n], e[0] = n, e[1] = i, e[2] = r) : (i = e[1], r = e[2]), NWT(i, r), null;
}
function FWT(t) {
  const e = uV_(21),
    {
      agentId: n,
      eligibleNow: i,
      permanentlySuppressed: r,
      queuedItemCount: s
    } = t,
    {
      authId: o
    } = fN(),
    a = Qe(Zr),
    l = Qe(Vu),
    c = o.length > 0 ? encodeURIComponent(o) : void 0,
    u = c === void 0 ? void 0 : `${Uh.STEER_QUEUE_NUX_CADENCE}/${c}`;
  let d;
  e[0] !== u || e[1] !== l ? (d = {
    storageService: l,
    key: u,
    scope: qo.APPLICATION,
    defaultValue: DWi,
    acceptExternal: !0,
    decode: fHs
  }, e[0] = u, e[1] = l, e[2] = d) : d = e[2];
  const [h, p] = KJ(d),
    [f, g] = LWT(null);
  !i && f !== null && g(null);
  const _ = f !== null && f.agentId === n && f.authId === o,
    b = cN();
  let y;
  e[3] !== o.length || e[4] !== h || e[5] !== b || e[6] !== r ? (y = o.length > 0 && e3c({
    permanentlySuppressed: r,
    state: h,
    nowMs: b
  }), e[3] = o.length, e[4] = h, e[5] = b, e[6] = r, e[7] = y) : y = e[7];
  const S = y;
  let k;
  e[8] !== _ || e[9] !== n || e[10] !== a || e[11] !== o || e[12] !== u || e[13] !== r || e[14] !== s || e[15] !== p || e[16] !== l ? (k = () => {
    if (n === void 0 || o.length === 0 || _) return;
    g({
      agentId: n,
      authId: o
    }), a.trackEvent("composer.steer_queue_nux.shown", {
      surface: "glass",
      queuedItemCount: s
    });
    const A = Date.now();
    p(P => {
      const M = Ict(u === void 0 ? void 0 : l.get(u, qo.APPLICATION), DWi, fHs),
        N = sV_(P, M);
      return e3c({
        permanentlySuppressed: r,
        state: N,
        nowMs: A
      }) ? rV_(N, A) : N;
    });
  }, e[8] = _, e[9] = n, e[10] = a, e[11] = o, e[12] = u, e[13] = r, e[14] = s, e[15] = p, e[16] = l, e[17] = k) : k = e[17];
  const w = k,
    T = i && (S || _);
  let I;
  return e[18] !== w || e[19] !== T ? (I = {
    notifyShown: w,
    visible: T
  }, e[18] = w, e[19] = T, e[20] = I) : I = e[20], I;
}
var BWT = L({
  "use-steer-queue-nux.react.js"() {
    "use strict";

    E(), xct(), $Te(), MP(), Ss(), F_(), HM(), Yn(), fu(), t3c();
  }
});
import { c as UWT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as jWT, useState as $WT } from "./react-runtime/react/esm-index-production.js";
function dV_(t) {
  const e = UWT(24),
    {
      workspace: n,
      composerDataHandle: i,
      isGenerating: r,
      isSurfaceActive: s,
      isDisplayAllowed: o
    } = t,
    a = Qe(v$),
    l = ji(n, Om),
    c = Qe(no),
    u = ji(n, Zr),
    d = ji(n, LE),
    h = ji(n, Vu),
    p = qO(h, "modelNudgesEnabled") ?? !0,
    f = zl(a, WWT),
    g = zl(a, HWT),
    [_, b] = $WT(null),
    y = jWT(null),
    S = _ ?? f;
  let k;
  e[0] !== S || e[1] !== i ? (k = j => {
    if (i === void 0) return !1;
    const $ = j.getAvailableDefaultModels(),
      H = j.getEffectiveModelConfigForComposer(i),
      W = H.selectedModels?.[0]?.modelId ?? H.modelName,
      z = j.resolveModelNameToCatalog(W, $);
    return S === null ? !1 : m3g(S.targetModel, $) && p3g(z, S.targetModel, $);
  }, e[0] = S, e[1] = i, e[2] = k) : k = e[2];
  const w = zl(l, k),
    T = p && s && o && S !== null && i !== void 0 && !r && f3g(g) && w;
  let I;
  e[3] !== S || e[4] !== u || e[5] !== a ? (I = () => {
    S === null || y.current === S.nudgeId || (y.current = S.nudgeId, b(S), u.trackEvent("third_party_usage_nudge.seen", {
      nudgeId: S.nudgeId,
      threshold: S.threshold,
      targetModel: S.targetModel,
      experimentName: S.experimentName
    }), a.clearThirdPartyUsageNudge());
  }, e[3] = S, e[4] = u, e[5] = a, e[6] = I) : I = e[6];
  const A = I;
  let P;
  e[7] !== S || e[8] !== d || e[9] !== u || e[10] !== i || e[11] !== c || e[12] !== l || e[13] !== a ? (P = () => {
    if (S === null || i === void 0) return;
    y.current = S.nudgeId, d.enableModel(S.targetModel), l.setModelConfigForComposer(i, {
      modelName: S.targetModel
    }, nIt(i), {
      updateGlobalConfig: !0
    });
    const j = c.getHandleIfLoaded(uh);
    j !== void 0 && l.setModelConfigForComposer(j, {
      modelName: S.targetModel
    }, nIt(j)), u.trackEvent("third_party_usage_nudge.accepted", {
      nudgeId: S.nudgeId,
      threshold: S.threshold,
      targetModel: S.targetModel,
      experimentName: S.experimentName
    }), b(null), a.clearThirdPartyUsageNudge();
  }, e[7] = S, e[8] = d, e[9] = u, e[10] = i, e[11] = c, e[12] = l, e[13] = a, e[14] = P) : P = e[14];
  const M = P;
  let N;
  e[15] !== S || e[16] !== u || e[17] !== a ? (N = () => {
    S !== null && (y.current = S.nudgeId, u.trackEvent("third_party_usage_nudge.dismissed", {
      nudgeId: S.nudgeId,
      threshold: S.threshold,
      experimentName: S.experimentName
    })), b(null), a.clearThirdPartyUsageNudge();
  }, e[15] = S, e[16] = u, e[17] = a, e[18] = N) : N = e[18];
  const O = N;
  let U;
  e: {
    if (!T || S === null) {
      U = null;
      break e;
    }
    let j;
    e[19] !== S || e[20] !== M || e[21] !== O || e[22] !== A ? (j = {
      nudge: S,
      onAccept: M,
      onDismiss: O,
      onShown: A
    }, e[19] = S, e[20] = M, e[21] = O, e[22] = A, e[23] = j) : j = e[23], U = j;
  }
  return U;
}
function HWT(t) {
  return t.status();
}
function WWT(t) {
  return t.thirdPartyUsageNudge();
}
var hV_ = L({
  "use-third-party-usage-nudge.react.js"() {
    "use strict";

    E(), VJ(), Hl(), $4e(), g3g(), pG(), oS(), Ss(), NA(), qf(), Yn(), zf(), fu();
  }
});
import { jsx as bHs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GWT({
  available: t,
  eventKey: e,
  listVisible: n,
  model: i,
  omitCloudEnvironmentIcon: r,
  open: s,
  preview: o,
  setOpen: a
}) {
  return {
    available: t,
    content: ({
      active: l
    }) => o !== null ? bHs(zHi.Preview, {
      interactive: l,
      snapshot: o
    }) : bHs(J2c.Provider, {
      value: r,
      children: bHs(zHi.Expanded, {
        model: i,
        visible: n
      })
    }),
    eventKey: e,
    id: s3c,
    presentation: {
      anchor: ({
        expanded: l,
        toggle: c
      }) => bHs(zHi.Pill, {
        expanded: l,
        onToggle: c
      }),
      autoOpen: !1,
      keepMountedWhileDisplaced: !0,
      openRequest: {
        onRequestChange: a,
        requested: s
      },
      type: "anchored"
    }
  };
}
var s3c,
  pV_ = L({
    "subagent-managed-tray.react.js"() {
      "use strict";

      E(), D8_(), ePc(), s3c = "subagent-tray";
    }
  });
function qWT(t) {
  return t === "plugin-nudge" || t === "switch-mode";
}
function mV_({
  activeTray: t,
  externalRows: e
}) {
  const n = t?.shortcuts === !0 ? t.id : null;
  return t === null || t.presentation.type === "informative" || t.id === "debug-repro" ? fV_.find(r => r === n || qWT(r) && e[r]) ?? n : n;
}
var fV_,
  gV_ = L({
    "tray-utils.js"() {
      "use strict";

      E(), fV_ = ["worktree-missing", "switch-mode", "plugin-installed", "debug-repro", "plugin-nudge"];
    }
  });
function yHs(t, e, {
  installedHasPrimary: n
}) {
  switch (t) {
    case "plugin-confirm":
      return !0;
    case "plugin-installed":
      return e === "cancel" || n;
    case "plugin-nudge":
      return e === "primary";
    default:
      return !1;
  }
}
function o3c(t, e, {
  confirm: n,
  installed: i,
  onPluginNudge: r
}) {
  switch (t) {
    case "plugin-confirm":
      e === "primary" ? n.onConfirm() : n.isLoading || n.onCancel();
      return;
    case "plugin-installed":
      e === "primary" ? i.onPrimary?.() : i.onDismiss();
      return;
    case "plugin-nudge":
      e === "primary" && r();
      return;
  }
}
var vV_ = L({
  "plugin-tray-key-handlers.js"() {
    "use strict";

    E();
  }
});
import { c as a3c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as RL, useContext as zWT, useEffect as VWT, useMemo as _V_, useRef as KWT, useState as l3c } from "./react-runtime/react/esm-index-production.js";
import { jsx as BP, Fragment as c3c, jsxs as u3c } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bV_(t) {
  const e = a3c(2);
  let n;
  return e[0] !== t ? (n = () => {
    t?.onDismiss();
  }, e[0] = t, e[1] = n) : n = e[1], n;
}
function YWT(t) {
  const e = a3c(5),
    {
      agentId: n,
      analyticsService: i,
      startExternalMigration: r,
      targetEnvironment: s
    } = t;
  let o;
  return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s ? (o = async () => {
    if (n === void 0 || s === void 0) return;
    i.trackEvent("git_worktree.create", {
      worktreeMode: "fresh",
      submitEntry: "click",
      submitSource: "recreate_missing"
    });
    const a = r({
      sourceAgentId: n,
      target: s,
      entrypoint: "move_to_pill",
      ignoreWorktreeDetachFailure: !0
    });
    await Soc(a);
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o) : o = e[4], o;
}
function d3c(t) {
  const e = a3c(5);
  let n;
  e[0] !== t ? (n = BP(XWT, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1];
  let i;
  return e[2] !== t.isActiveSurface || e[3] !== n ? (i = BP(mFn.Provider, {
    value: t.isActiveSurface,
    children: n
  }), e[2] = t.isActiveSurface, e[3] = n, e[4] = i) : i = e[4], i;
}