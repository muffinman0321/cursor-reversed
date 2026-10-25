function AKI(t) {
  const e = Mru(22),
    {
      composerDataHandle: n,
      nudge: i
    } = t,
    r = Qe(LE),
    s = Qe(Zr),
    o = Qe(Om);
  let a;
  e[0] !== r || e[1] !== s || e[2] !== n || e[3] !== o ? (a = () => {
    s3f({
      composerDataHandle: n,
      aiSettingsService: r,
      analyticsService: s,
      modelConfigService: o
    });
  }, e[0] = r, e[1] = s, e[2] = n, e[3] = o, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] !== s || e[6] !== n ? (c = () => {
    o3f({
      composerDataHandle: n,
      analyticsService: s
    });
  }, e[5] = s, e[6] = n, e[7] = c) : c = e[7];
  const u = c;
  let d;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (d = bQ(gi.HeaderLeading, {
    children: bQ(gi.HeaderIcon, {
      children: bQ($t, {
        "aria-hidden": !0,
        name: "cube-transparent",
        size: "base"
      })
    })
  }), e[8] = d) : d = e[8];
  const h = i.popupMessage ?? Chs;
  let p;
  e[9] !== h ? (p = bQ(gi.HeaderContent, {
    children: bQ(gi.HeaderTitle, {
      children: bQ(k$b, {
        children: h
      })
    })
  }), e[9] = h, e[10] = p) : p = e[10];
  const f = i.acceptLabel ?? Ths;
  let g;
  e[11] !== l || e[12] !== f ? (g = bQ(Fn, {
    variant: "primary",
    onClick: l,
    children: f
  }), e[11] = l, e[12] = f, e[13] = g) : g = e[13];
  let _;
  e[14] !== u ? (_ = bQ(gi.HeaderCloseButton, {
    "aria-label": "Dismiss",
    onClick: u
  }), e[14] = u, e[15] = _) : _ = e[15];
  let b;
  e[16] !== g || e[17] !== _ ? (b = keo(gi.HeaderTrailing, {
    children: [g, _]
  }), e[16] = g, e[17] = _, e[18] = b) : b = e[18];
  let y;
  return e[19] !== p || e[20] !== b ? (y = bQ(gi.Root, {
    rootStyle: S$b.root,
    children: keo(gi.Header, {
      children: [d, p, b]
    })
  }), e[19] = p, e[20] = b, e[21] = y) : y = e[21], y;
}
function RKI(t) {
  const e = Mru(22),
    {
      composerDataHandle: n,
      nudge: i
    } = t,
    r = Qe(Zr);
  let s;
  e[0] !== r || e[1] !== n || e[2] !== i.nudgeId ? (s = () => {
    n.setData("pendingModelNudge", void 0), r.trackEvent("model_nudge.dismissed", {
      nudgeId: i.nudgeId,
      action: "banner_dismiss"
    });
  }, e[0] = r, e[1] = n, e[2] = i.nudgeId, e[3] = s) : s = e[3];
  const o = s;
  let a;
  e[4] !== i.bannerDescription ? (a = i.bannerDescription?.trim(), e[4] = i.bannerDescription, e[5] = a) : a = e[5];
  const l = a,
    c = l !== void 0 && l.length > 0,
    u = c ? "gauge" : "info";
  let d;
  e[6] !== u ? (d = bQ(gi.HeaderLeading, {
    children: bQ(gi.HeaderIcon, {
      children: bQ($t, {
        "aria-hidden": !0,
        name: u,
        size: "base"
      })
    })
  }), e[6] = u, e[7] = d) : d = e[7];
  const h = i.bannerMessage ?? whs;
  let p;
  e[8] !== h ? (p = bQ(gi.HeaderTitle, {
    children: bQ(k$b, {
      children: h
    })
  }), e[8] = h, e[9] = p) : p = e[9];
  let f;
  e[10] !== l || e[11] !== c ? (f = c ? bQ(gi.HeaderDescription, {
    children: l
  }) : null, e[10] = l, e[11] = c, e[12] = f) : f = e[12];
  let g;
  e[13] !== p || e[14] !== f ? (g = keo(gi.HeaderContent, {
    children: [p, f]
  }), e[13] = p, e[14] = f, e[15] = g) : g = e[15];
  let _;
  e[16] !== o ? (_ = bQ(gi.HeaderTrailing, {
    children: bQ(gi.HeaderCloseButton, {
      "aria-label": "Dismiss",
      onClick: o
    })
  }), e[16] = o, e[17] = _) : _ = e[17];
  let b;
  return e[18] !== d || e[19] !== g || e[20] !== _ ? (b = bQ(gi.Root, {
    rootStyle: S$b.root,
    children: keo(gi.Header, {
      children: [d, g, _]
    })
  }), e[18] = d, e[19] = g, e[20] = _, e[21] = b) : b = e[21], b;
}
pDc(), uFn(), Jyc(), PMc(), Ytn(), bT(), uh_(), QPt(), htn(), E();
var Dru = 420,
  PKI = 96,
  MKI = 12;
function DKI({
  bandTopPx: t,
  columnContentBottomPx: e,
  onboardingSlotTopPx: n,
  chromeHeightPx: i
}) {
  const s = (n === void 0 ? e : Math.min(e, n - MKI)) - t - i;
  return Number.isFinite(s) ? Math.max(PKI, Math.min(Dru, Math.floor(s))) : Dru;
}
E(), VHi(), E();
function weo(t) {
  return "byVoice" in t && t.byVoice !== void 0;
}
function NKI(t, e) {
  return {
    text: t,
    commands: [],
    mentions: [],
    hasText: !0,
    hasCommands: !1,
    hasMentions: !1,
    submitEntry: "click",
    byVoice: e
  };
}
function LKI(t) {
  return !weo(t) || !t.byVoice.callEnded.aborted ? !1 : (t.byVoice.settle(void 0), !0);
}
function Ceo(t) {
  t !== void 0 && weo(t) && t.byVoice.settle(void 0);
}
var OKI = t => void Ceo(t);
function FKI({
  isPolledLimitHitHardBlock: t,
  composerError: e
}) {
  return {
    isLimitHitHardBlock: iPc(t, e.visible && e.isHardBlockLimitHitBubble),
    inRequestLimitBubbleActive: e.visible && e.isLimitHitBubble
  };
}
function BKI(t, e) {
  return t ? OKI : e;
}
j4n(), E(), zo(), Hu(), bi(), ta(), xS(), Ss(), CF(), bs(), y7(), pu(), HM(), F0(), Z7s(), Yn(), Cu(), Mee(), DTc(), fK(), C$s(), SL(), pHs(), Fz_(), ZDc(), Wz_();
import { c as UKI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as Won, useEffect as jKI, useMemo as $KI } from "./react-runtime/react/esm-index-production.js";
E(), y7(), ZDc();
import { c as HKI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
var WKI = "set_up_env_pill_glass",
  GKI = {
    primary: !0,
    secondary: !0,
    tertiary: !0
  };
function qKI(t) {
  return Object.hasOwn(GKI, t);
}
function zKI(t) {
  return qKI(t) ? t : "control";
}
var w$b = "Cloud agents ship better code and run faster when you set up their development environment.",
  VKI = {
    primary: {
      pillLabel: "Set up Environment",
      pillTreatment: "success",
      header: "Help Agents Ship Better Code",
      body: "Give cloud agents a machine to install, run, test, and demo your code."
    },
    secondary: {
      pillLabel: "Set Up Cloud Agents",
      pillTreatment: "default",
      header: "Give Agents a Computer",
      body: w$b
    },
    tertiary: {
      pillLabel: "Set Up Cloud Agents",
      pillTreatment: "success",
      header: "Give Agents a Computer",
      body: w$b
    }
  };
function KKI(t) {
  return t === "control" ? null : VKI[t];
}
var Nru = "glass_agent_demos_setup_pill",
  YKI = "Set up Environment";
function XKI(t) {
  const e = HKI(24),
    {
      cloudAgentsEligible: n,
      cloudAvailability: i,
      environmentPresence: r,
      onClick: s,
      selectedTarget: o,
      selectedTargetRepoUrl: a
    } = t;
  let l;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== o || e[4] !== a ? (l = QDc({
    cloudAgentsEligible: n,
    cloudAvailability: i,
    environmentPresence: r,
    selectedTarget: o,
    selectedTargetRepoUrl: a
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = o, e[4] = a, e[5] = l) : l = e[5];
  const c = l,
    u = dJt(Nru, "cloud_target_only");
  let d;
  e[6] !== n || e[7] !== i || e[8] !== u || e[9] !== r || e[10] !== o || e[11] !== a ? (d = QDc({
    cloudAgentsEligible: n,
    cloudAvailability: i,
    cloudTargetOnly: u,
    environmentPresence: r,
    selectedTarget: o,
    selectedTargetRepoUrl: a
  }), e[6] = n, e[7] = i, e[8] = u, e[9] = r, e[10] = o, e[11] = a, e[12] = d) : d = e[12];
  const h = d,
    p = dJt(Nru, "variant"),
    g = dOn(Nru, "enabled", c) && h,
    _ = LKe(WKI, "variant", g);
  let b;
  e[13] !== g || e[14] !== _ ? (b = g ? KKI(zKI(_)) : null, e[13] = g, e[14] = _, e[15] = b) : b = e[15];
  const y = b,
    S = p === "primary" ? "primary" : "default";
  let k;
  e: {
    if (!g) {
      let P;
      e[16] === Symbol.for("react.memo_cache_sentinel") ? (P = {
        action: null,
        setUpEnvContent: null
      }, e[16] = P) : P = e[16], k = P;
      break e;
    }
    const w = y?.pillTreatment ?? S,
      T = y?.pillLabel ?? YKI;
    let I;
    e[17] !== s || e[18] !== T || e[19] !== w ? (I = {
      disabled: !1,
      icon: "agent",
      label: T,
      loading: !1,
      onClick: s,
      treatment: w
    }, e[17] = s, e[18] = T, e[19] = w, e[20] = I) : I = e[20];
    let A;
    e[21] !== y || e[22] !== I ? (A = {
      action: I,
      setUpEnvContent: y
    }, e[21] = y, e[22] = I, e[23] = A) : A = e[23], k = A;
  }
  return k;
}
Xz_();
import { jsx as QKI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ZKI = 6e4;
function JKI(t) {
  const e = UKI(6),
    {
      selectedRepoUrl: n
    } = t,
    i = Qe($1);
  let r;
  e[0] !== i || e[1] !== n.length ? (r = () => {
    n.length !== 0 && i.refreshIfStale(ZKI).catch(Sr);
  }, e[0] = i, e[1] = n.length, e[2] = r) : r = e[2];
  let s;
  e[3] !== i || e[4] !== n ? (s = [i, n], e[3] = i, e[4] = n, e[5] = s) : s = e[5], jKI(r, s);
}
function eYI({
  cloudAgentsEligible: t,
  cloudAvailability: e,
  cloudProjects: n,
  cloudProjectsLoading: i,
  defaultBranchesByRepo: r,
  onSelectAgent: s,
  onSelectTarget: o,
  recordAllSelectedTargetBranches: a,
  recordSelectedTargetBranch: l,
  selectedTargetBranchName: c,
  selectedTargetDefaultBranchName: u,
  selectedTarget: d,
  selectedTargetRepoUrl: h,
  selectedTargetRepoUrls: p
}) {
  const f = JS(),
    g = Qe(Zr),
    _ = Qe(Lc),
    b = EO(h);
  JKI({
    selectedRepoUrl: b
  });
  const y = Q7s(b),
    S = Hz_({
      enabled: t && e.status === "available" && b.trim().length > 0 && !QJt(d),
      repoUrl: b,
      repoEnvironmentFileRefName: qHT({
        selectedBranchName: c,
        defaultBranchName: u
      }),
      cloudProjects: n,
      cloudProjectsLoading: i,
      mirrorMatch: y
    }),
    k = QDc({
      cloudAgentsEligible: t,
      cloudAvailability: e,
      environmentPresence: S,
      selectedTarget: d,
      selectedTargetRepoUrl: b
    }),
    {
      existingSetupAgentId: w,
      isResolvingSetupComposers: T,
      isStarting: I,
      tooltipActionLabel: A,
      runExclusiveStart: P,
      releaseStartGuard: M,
      createEnvSetupAgent: N,
      continueEnvSetupRun: O
    } = Yz_({
      repoUrl: h,
      repoUrls: p,
      enabled: k,
      selectedBranch: c,
      githubMirrorRepoUrl: y.githubMirrorRepoUrl
    }),
    U = Won(async ({
      setupRepoUrls: ce,
      userInstructions: ae,
      analyticsContext: de
    }) => {
      const ue = ce.map(fe => EO(fe).trim()).filter(fe => fe.length > 0),
        pe = ue[0];
      if (pe === void 0) throw new Error("Environment setup requires a repository URL");
      const me = ue.length === 1 && tf(pe) === tf(b);
      try {
        UrT(g, {
          entrypoint: de.entrypoint,
          setupSessionId: de.setupSessionId,
          surface: de.surface
        }), jrT(g, {
          entrypoint: de.entrypoint,
          hasUnsavedSecrets: !1,
          setupSessionId: de.setupSessionId,
          surface: de.surface
        });
        const {
          ref: fe,
          accepted: be
        } = await N({
          repoUrl: pe,
          repoUrls: me ? p : ue.length > 1 ? ue : void 0,
          userInstructions: ae,
          extraOptions: {
            ...(me && c ? {
              defaultBranch: c
            } : {}),
            ...(me && r.length > 0 ? {
              defaultBranchesByRepo: r
            } : {}),
            onCreateAccepted: ge => {
              me && r.length > 0 ? a?.() : me && c && l?.(c), f.persistEditorPanelVisibility(ge), s(ge, {
                promoteEmptyStateDraft: !1
              });
            },
            onCreateFailed: M,
            onCreateCancelled: M
          },
          runStartedMetadata: new ses({
            setupSessionId: de.setupSessionId,
            surface: de.surface,
            entrypoint: de.entrypoint,
            resumedSession: !1
          })
        });
        fe.dispose(), await be;
      } catch (fe) {
        throw Ra(fe) || _.error("[agent-demos-setup] Failed to start environment setup agent:", fe), fe;
      }
    }, [g, N, r, f, _, s, a, l, M, c, b, p]),
    j = Won(() => U({
      setupRepoUrls: [b],
      analyticsContext: {
        entrypoint: "enable_agent_demos_pill",
        surface: "agent_demos_pill",
        setupSessionId: xi()
      }
    }), [U, b]),
    {
      authId: $
    } = fN(),
    H = Qe(AO),
    W = Qe(Pr),
    z = ADe($, k),
    K = $.length > 0 && !z,
    G = yb(hHs, k && z, $) && z,
    {
      openModal: Y
    } = wee(),
    Q = Won(async ({
      repos: ce,
      userInstructions: ae
    }) => {
      let de;
      if (await P(() => U({
        setupRepoUrls: ce.map(ue => ue.url),
        userInstructions: ae,
        analyticsContext: {
          entrypoint: "enable_agent_demos_pill",
          surface: "agent_demos_pill",
          setupSessionId: xi()
        }
      }), ue => {
        de = {
          error: ue
        };
      }), de !== void 0) throw de.error;
    }, [U, P]),
    X = Won(ce => {
      const ae = oWT(ce);
      ae !== void 0 && o(ae);
    }, [o]),
    ee = Won(() => {
      Y("env-setup", {
        initialRepos: [{
          url: b
        }],
        onStartSetup: Q,
        onEnvironmentSaved: X
      });
    }, [X, Q, Y, b]),
    te = Won(() => {
      w && O({
        agentId: w,
        logTag: "agent-demos-setup",
        onResolved: ce => {
          f.persistEditorPanelVisibility(ce.id), i7n({
            header: ce,
            onSelectAgent: s,
            promoteEmptyStateDraft: !1,
            origin: {
              surface: "command"
            }
          });
        }
      });
    }, [O, w, f, s]),
    ie = Won(() => {
      if (!(T || I)) {
        if (w) {
          te();
          return;
        }
        if (G) {
          ee();
          return;
        }
        if (!K) {
          P(j);
          return;
        }
        P(() => BHT({
          resolveFlow: () => FHT({
            experimentRefreshService: H,
            experimentService: W,
            identity: $,
            timeoutMs: Oz_
          }),
          openModal: ee,
          releaseStartGuard: M,
          startDirect: j
        }));
      }
    }, [$, w, H, W, te, ee, K, T, I, G, M, P, j]),
    {
      action: re,
      setUpEnvContent: se
    } = XKI({
      cloudAgentsEligible: t,
      cloudAvailability: e,
      environmentPresence: S,
      onClick: ie,
      selectedTarget: d,
      selectedTargetRepoUrl: b
    }),
    oe = $KI(() => re && I ? {
      ...re,
      disabled: !0,
      loading: !0
    } : re, [I, re]),
    le = QKI(dWi, {
      actionDisabled: T || I,
      actionLabel: A,
      body: se?.body,
      onAction: ie,
      title: se?.header
    });
  return {
    pillAction: oe,
    tooltipContent: le
  };
}
E(), Rt(), ta(), Ss(), Yn(), w2t(), fK(), $h_();
import { c as tYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as OZi, useEffect as C$b, useRef as Lru } from "./react-runtime/react/esm-index-production.js";
function nYI({
  armed: t = !0,
  cloudAvailability: e,
  connectGithub: n,
  directGithubConnectEnabled: i,
  entrypoint: r,
  getPayload: s,
  onAction: o,
  onAbandoned: a,
  onPendingDropped: l,
  onPendingReplaced: c,
  selectedTarget: u,
  selectedTargetKey: d
}) {
  const {
      closeModal: h,
      openModal: p
    } = wee(),
    f = Qe(Zr),
    g = Lru(void 0),
    _ = Lru(!1),
    b = Lru(!1),
    y = jo(o),
    S = jo(a),
    k = jo(l),
    w = jo(s),
    T = jo(e),
    I = OZi((O, U) => {
      f.trackEvent(O, {
        gateId: U,
        entrypoint: r,
        status: T.current.status,
        directConnect: i
      });
    }, [f, T, i, r]),
    A = OZi((O, U) => {
      f.trackEvent("glass.cloud_github_gate.resolved", {
        gateId: O,
        entrypoint: r,
        outcome: U,
        status: T.current.status,
        connectStarted: _.current
      });
    }, [f, T, r]),
    P = OZi(() => {
      g.current = void 0, _.current = !1, b.current = !1;
    }, []),
    M = OZi(() => {
      const O = Ten(e);
      if (O === void 0) return;
      b.current = !0;
      const U = T3s(O);
      p("github-connect", {
        ...U,
        onClose: () => {
          if (!_.current) {
            const j = g.current;
            j !== void 0 && A(j.gateId, "abandoned"), P(), S.current?.(j?.payload);
          }
        },
        onConnectGithub: async () => {
          _.current = !0;
          const j = g.current?.gateId;
          if (j !== void 0 && I("glass.cloud_github_gate.connect_started", j), d !== void 0) {
            const $ = w.current?.(g.current?.payload);
            $ !== void 0 && (g.current = {
              gateId: j ?? xi(),
              payload: $,
              targetKey: d
            });
          }
          await n();
        }
      });
    }, [P, e, n, p, d, A, I]),
    N = OZi(O => {
      if (!t || !Xbc(e, u) || d === void 0) return y.current(O);
      const U = g.current;
      U !== void 0 && U.payload !== O && c?.(U.payload);
      const j = U !== void 0 && U.targetKey === d ? U.gateId : void 0;
      _.current = !1;
      const $ = j ?? xi();
      if (g.current = {
        gateId: $,
        payload: O,
        targetKey: d
      }, j === void 0 && I("glass.cloud_github_gate.held", $), e.status !== "checking_github_access") {
        if (!i) {
          _.current = !0, I("glass.cloud_github_gate.connect_started", $), n();
          return;
        }
        M();
      }
    }, [t, e, n, i, y, c, M, u, d, I]);
  return C$b(() => {
    const O = g.current;
    if (!t || O === void 0 || O.targetKey !== d || e.status === "checking_github_access") return;
    if (e.status === "available") {
      A(O.gateId, "released"), P(), h("github-connect"), y.current(O.payload);
      return;
    }
    if (Ten(e) === void 0) {
      A(O.gateId, "released"), P(), y.current(O.payload);
      return;
    }
    if (!(_.current || b.current)) {
      if (!i) {
        _.current = !0, I("glass.cloud_github_gate.connect_started", O.gateId), n();
        return;
      }
      M();
    }
  }, [t, P, e, h, n, i, M, d, A, I]), C$b(() => {
    const O = g.current;
    O !== void 0 && (A(O.gateId, "dropped"), k.current?.(O.payload)), P();
  }, [P, k, d, A]), {
    gateAction: N,
    wouldHold: t && Xbc(e, u) && d !== void 0
  };
}
function iYI(t) {
  const e = tYI(15),
    {
      cloudAvailability: n,
      connectGithub: i,
      directGithubConnectEnabled: r,
      entrypoint: s,
      getSubmitData: o,
      onSubmit: a,
      onGithubConnectAbandoned: l,
      onPendingSubmitDropped: c,
      onPendingSubmitReplaced: u,
      selectedTarget: d,
      selectedTargetKey: h
    } = t;
  let p;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== l || e[6] !== c || e[7] !== u || e[8] !== a || e[9] !== d || e[10] !== h ? (p = {
    cloudAvailability: n,
    connectGithub: i,
    directGithubConnectEnabled: r,
    entrypoint: s,
    getPayload: o,
    onAction: a,
    onAbandoned: l,
    onPendingDropped: c,
    onPendingReplaced: u,
    selectedTarget: d,
    selectedTargetKey: h
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = l, e[6] = c, e[7] = u, e[8] = a, e[9] = d, e[10] = h, e[11] = p) : p = e[11];
  const {
    gateAction: f,
    wouldHold: g
  } = nYI(p);
  let _;
  return e[12] !== f || e[13] !== g ? (_ = {
    gateSubmit: f,
    wouldHold: g
  }, e[12] = f, e[13] = g, e[14] = _) : _ = e[14], _;
}
fFn(), V3c(), E(), Bm(), Yn(), Dp(), Ice();
import { c as rYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as sYI, useRef as oYI } from "./react-runtime/react/esm-index-production.js";
E();
var aYI = [{
    cta: "start_with_plan",
    icon: "list-todo",
    title: "Start with a plan",
    subtitle: "Align on implementation before writing code",
    prefilledPrompt: "Help me create a plan to implement a new feature:",
    mode: "plan"
  }, {
    cta: "debug_issue",
    icon: "bug",
    title: "Debug an issue",
    subtitle: "Find root causes and fix tricky bugs",
    prefilledPrompt: "Help me repro and fix this bug report:",
    mode: "debug"
  }, {
    cta: "create_dashboard",
    icon: "brush",
    title: "Create a dashboard",
    subtitle: "Visualize information in a custom interface",
    prefilledPrompt: "Help me analyze data in the attached CSV:",
    usesCanvasSlashCommand: !0
  }],
  Oru = {
    id: "canvas",
    name: "canvas",
    type: "skill",
    content: ""
  };
function lYI(t) {
  const e = {
    type: "doc",
    content: [{
      type: "paragraph",
      content: [{
        type: "commandNode",
        attrs: {
          id: Oru.id,
          name: Oru.name,
          type: Oru.type,
          content: ""
        }
      }, {
        type: "text",
        text: ` ${t}`
      }]
    }]
  };
  return {
    text: `/canvas ${t}`,
    richText: JSON.stringify(e)
  };
}
function cYI(t) {
  const e = rYI(10),
    {
      analyticsService: n,
      anyComposerHasMessages: i,
      hideForTrays: r,
      isQuickstartPillsEligible: s,
      isReplacedByRecommendedActions: o
    } = t,
    a = Qe(iu),
    l = Qe(Ece),
    c = !r && !i && s && !o,
    u = oYI(!1);
  let d, h;
  e[0] !== n || e[1] !== c ? (d = () => {
    !c || u.current || (u.current = !0, n.trackEvent("glass.empty_state.quickstart_pills.shown", {
      surface: "glass"
    }));
  }, h = [n, c], e[0] = n, e[1] = c, e[2] = d, e[3] = h) : (d = e[2], h = e[3]), sYI(d, h);
  let p;
  e[4] !== a || e[5] !== l ? (p = _ => {
    if (_.usesCanvasSlashCommand) {
      a.executeCommand(z6i), l.setPendingPrompt(lYI(_.prefilledPrompt));
      return;
    }
    _.mode === "plan" ? a.executeCommand(lev) : _.mode === "debug" && a.executeCommand(uev), l.setPendingPrompt({
      text: _.prefilledPrompt,
      richText: void 0
    });
  }, e[4] = a, e[5] = l, e[6] = p) : p = e[6];
  const f = p;
  let g;
  return e[7] !== f || e[8] !== c ? (g = {
    showQuickstartPills: c,
    pills: aYI,
    handleQuickstartPillClick: f
  }, e[7] = f, e[8] = c, e[9] = g) : g = e[9], g;
}
E(), xh(), JDn(), pJ(), Ss(), Rs(), yR(), zd(), HM(), Yn(), zf(), Dp(), Cu(), Ice(), s5c(), a5c();
import { c as uYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as T$b, useRef as dYI, useState as hYI } from "./react-runtime/react/esm-index-production.js";
E(), Bm(), E(), jTe(), Rs(), CQt(), yR(), DLl(), zd(), WO();
var E$b = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  I$b = t => {
    throw TypeError(t);
  },
  pYI = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && I$b("Object expected");
      var i, r;
      n && (i = e[E$b("asyncDispose")]), i === void 0 && (i = e[E$b("dispose")], n && (r = i)), typeof i != "function" && I$b("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  mYI = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  };
function x$b(t) {
  return t === "installed" || t === "already-installed";
}
function A$b(t) {
  return t.kind === "not-installed" ? {
    kind: "not-installed",
    selectedPlugin: XMe(t.plugin),
    installationState: t.installationState
  } : t.kind === "already-installed" ? {
    kind: "already-installed",
    selectedPlugin: XMe(t.plugin)
  } : t;
}
async function fYI(t) {
  return A$b(await HMb(t));
}
async function gYI(t) {
  return A$b(await WMb(t));
}
async function R$b(t) {
  const {
    pluginName: e,
    workspaceIdentifier: n,
    workspaceCollectionService: i,
    logService: r
  } = t;
  try {
    var s = [];
    try {
      const l = pYI(s, await i.createWorkspaceReference(n, Oc.Uri | Oc.Customizations)),
        c = dg(l.object, Gx),
        u = HO(ts),
        d = await S20({
          pluginName: e,
          pluginsProviderService: c,
          cursorAuthenticationService: u
        });
      return r.trace("[GlassPluginInstallDeeplink] install-and-prompt result:", e, d.status), d.status === "not-found" ? "not-found" : (await iPg({
        workspaceCollectionService: i,
        targetWorkspaceIdentifier: n,
        scope: "user",
        components: d.components,
        logService: r,
        logPrefix: `[GlassPluginInstallDeeplink] ${e}`
      }), d.status);
    } catch (l) {
      var o = l,
        a = !0;
    } finally {
      mYI(s, o, a);
    }
  } catch (l) {
    return r.warn("[GlassPluginInstallDeeplink] plugin install-and-prompt install failed:", e, l), "error";
  }
}
hMc();
async function vYI(t) {
  const {
    action: e,
    analyticsService: n,
    commandService: i,
    cursorAuthenticationService: r,
    logService: s,
    pendingIntentService: o,
    pluginsProviderService: a,
    workspaceCollectionService: l,
    draftAgent: c,
    signal: u
  } = t;
  if (e.payload.case === "prefillPrompt") {
    i.executeCommand(z6i);
    const S = {
      actionId: e.actionId,
      title: e.title,
      actionKind: "prompt_only"
    };
    n.trackEvent("glass.empty_state.recommended_action.clicked", S), o.setPendingPrompt({
      text: e.payload.value.prompt,
      richText: void 0,
      targetDraftId: c.header.id,
      onCommitted: () => ({
        pluginReady: Promise.resolve(!0),
        recommendedAction: {
          actionId: e.actionId,
          actionKind: "prompt_only"
        }
      })
    }), s.trace("[activateRecommendedAction] prompt-only action prefilled", e.actionId);
    return;
  }
  if (e.payload.case !== "installPluginAndPrefillPrompt") return;
  const {
      pluginName: d,
      prompt: h,
      pluginId: p
    } = e.payload.value,
    f = p.toString(),
    g = {
      actionId: e.actionId,
      actionKind: "install_plugin",
      pluginName: d,
      pluginId: f
    };
  i.executeCommand(z6i);
  const _ = {
    actionId: e.actionId,
    title: e.title,
    actionKind: "install_plugin",
    pluginName: d,
    pluginId: f
  };
  n.trackEvent("glass.empty_state.recommended_action.clicked", _);
  const b = await fYI({
    pluginName: d,
    pluginId: f,
    pluginsProviderService: a,
    cursorAuthenticationService: r,
    logService: s
  });
  if (u.aborted) return;
  if (b.kind === "already-installed") {
    const S = b.selectedPlugin.name;
    o.setPendingPrompt({
      text: h,
      richText: void 0,
      targetDraftId: c.header.id,
      onCommitted: () => ({
        pluginReady: R$b({
          pluginName: S,
          workspaceIdentifier: c.workspaceIdentifier,
          workspaceCollectionService: l,
          logService: s
        }).then(x$b),
        recommendedAction: g
      })
    }), s.trace("[activateRecommendedAction] plugin already installed; prefilled", e.actionId, S);
    return;
  }
  o.setPendingPrompt({
    text: h,
    richText: void 0,
    targetDraftId: c.header.id
  });
  const y = b.kind === "not-installed" ? b.selectedPlugin : {
    id: Number(p),
    name: d,
    displayName: d,
    logoUrl: e.iconUrl,
    sourceType: "first-party"
  };
  h$_({
    composerDataHandle: c.composerDataHandle,
    selectedPlugin: y,
    prefill: {
      prompt: h,
      recommendedAction: g,
      trackPluginInstalled: b.kind === "not-installed" && b.installationState === "missing"
    }
  }), s.trace("[activateRecommendedAction] prefilled and opened plugin confirm", e.actionId, d);
}
var P$b = 4;
function _YI(t) {
  return t.payload.case !== "installPluginAndPrefillPrompt" ? {
    actionKind: "prompt_only"
  } : {
    actionKind: "install_plugin",
    pluginName: t.payload.value.pluginName,
    pluginId: t.payload.value.pluginId.toString()
  };
}
function bYI(t, e) {
  const n = uYI(58),
    {
      enabled: i,
      quickstartPills: r,
      onActivationStarted: s
    } = e,
    o = Qe(KGi),
    a = Qe(Zr),
    l = Qe(iu),
    c = Qe(ts),
    u = Qe(Lc),
    d = Qe(Ece),
    h = Qe(Gx),
    p = Qe(i0),
    {
      authId: f
    } = fN();
  let g;
  n[0] !== c ? (g = c.getTeamId(), n[0] = c, n[1] = g) : g = n[1];
  const _ = g;
  let b;
  n[2] !== c || n[3] !== f || n[4] !== i ? (b = i && c.isAuthenticated() && f !== "", n[2] = c, n[3] = f, n[4] = i, n[5] = b) : b = n[5];
  const y = b;
  let S;
  n[6] !== f || n[7] !== _ ? (S = r5c({
    authId: f,
    teamId: _
  }), n[6] = f, n[7] = _, n[8] = S) : S = n[8];
  const k = S;
  let w;
  n[9] !== f || n[10] !== o || n[11] !== _ ? (w = o.getCachedRecommendedActions({
    authId: f,
    teamId: _
  }), n[9] = f, n[10] = o, n[11] = _, n[12] = w) : w = n[12];
  const T = w;
  let I;
  n[13] !== o ? (I = ce => {
    const {
      signal: ae
    } = ce;
    return Qob({
      recommendedActionsService: o,
      signal: ae
    });
  }, n[13] = o, n[14] = I) : I = n[14];
  const A = T?.actions,
    P = T?.updatedAtMs;
  let M;
  n[15] !== k || n[16] !== y || n[17] !== I || n[18] !== A || n[19] !== P ? (M = {
    queryKey: k,
    queryFn: I,
    initialData: A,
    initialDataUpdatedAt: P,
    enabled: y
  }, n[15] = k, n[16] = y, n[17] = I, n[18] = A, n[19] = P, n[20] = M) : M = n[20];
  const N = em(M, qXe);
  let O;
  if (n[21] !== N.data || n[22] !== r) {
    const ce = (N.data ?? []).filter(CYI).slice(0, P$b).map(wYI),
      ae = Math.max(0, P$b - ce.length),
      de = r.slice(0, ae).map(kYI);
    O = [...ce, ...de], n[21] = N.data, n[22] = r, n[23] = O;
  } else O = n[23];
  const U = O,
    j = zl(t.composerDataHandle, SYI),
    $ = dYI(null),
    [H, W] = hYI(null),
    z = H?.draftAgent === t ? H.actionId : null;
  let K, G;
  n[24] !== t ? (K = () => () => {
    const ce = $.current;
    ce?.draftAgent === t && (ce.controller.signal.removeEventListener("abort", ce.onAbort), ce.controller.abort(), ce.registration.dispose(), $.current = null, W(ae => ae === ce ? null : ae));
  }, G = [t], n[24] = t, n[25] = K, n[26] = G) : (K = n[25], G = n[26]), T$b(K, G);
  let Y, Q;
  n[27] !== N.data || n[28] !== j || n[29] !== t.composerDataHandle ? (Y = () => {
    if (j === void 0 || N.data === void 0 || N.data.some(ae => ae.actionId === j)) return;
    UB(t.composerDataHandle)?.pluginFlowState?.prefill?.recommendedAction?.actionId === j && t.composerDataHandle.setData("pluginFlowState", null);
  }, Q = [N.data, j, t.composerDataHandle], n[27] = N.data, n[28] = j, n[29] = t.composerDataHandle, n[30] = Y, n[31] = Q) : (Y = n[30], Q = n[31]), T$b(Y, Q);
  let X;
  n[32] !== o ? (X = async ce => {
    await o.dismissRecommendedAction(new h3l({
      actionId: ce
    }));
  }, n[32] = o, n[33] = X) : X = n[33];
  let ee;
  n[34] !== k || n[35] !== d ? (ee = async ce => {
    d.cancelRecommendedActionActivationAttempts(ce);
    const ae = d.getPendingPluginPromptActivation();
    ae?.recommendedAction?.actionId === ce && d.clearPendingPluginPromptActivation(ae);
    const de = k;
    await qXe.cancelQueries({
      queryKey: de
    });
    const ue = qXe.getQueryData(de),
      pe = ue?.findIndex(fe => fe.actionId === ce) ?? -1,
      me = pe >= 0 ? ue?.[pe] : void 0;
    return qXe.setQueryData(de, fe => fe?.filter(be => be.actionId !== ce)), {
      dismissedAction: me,
      dismissedIndex: pe,
      actionsQueryKey: de
    };
  }, n[34] = k, n[35] = d, n[36] = ee) : ee = n[36];
  let te;
  n[37] !== a ? (te = (ce, ae, de) => {
    const ue = {
      actionId: ae,
      ...(de?.dismissedAction !== void 0 ? _YI(de.dismissedAction) : {})
    };
    a.trackEvent("glass.empty_state.recommended_action.dismissed", ue);
  }, n[37] = a, n[38] = te) : te = n[38];
  let ie;
  n[39] !== X || n[40] !== ee || n[41] !== te ? (ie = {
    mutationFn: X,
    onMutate: ee,
    onSuccess: te,
    onError: yYI
  }, n[39] = X, n[40] = ee, n[41] = te, n[42] = ie) : ie = n[42];
  const {
    mutate: re
  } = _T(ie, qXe);
  let se;
  n[43] !== a || n[44] !== c || n[45] !== l || n[46] !== t || n[47] !== u || n[48] !== s || n[49] !== d || n[50] !== h || n[51] !== p ? (se = ce => {
    d.cancelRecommendedActionActivationAttempts(), d.clearPendingPluginPromptActivation(), t.composerDataHandle.data.pluginFlowState !== null && t.composerDataHandle.setData("pluginFlowState", null), s();
    const ae = new AbortController();
    let de;
    const ue = () => {
      $.current === de && ($.current = null, W(pe => pe === de ? null : pe));
    };
    de = {
      actionId: ce.actionId,
      controller: ae,
      draftAgent: t,
      registration: d.registerRecommendedActionActivationAttempt(ce.actionId, ae),
      onAbort: ue
    }, $.current = de, W(de), ae.signal.addEventListener("abort", ue, {
      once: !0
    }), vYI({
      action: ce,
      analyticsService: a,
      commandService: l,
      cursorAuthenticationService: c,
      logService: u,
      pendingIntentService: d,
      pluginsProviderService: h,
      workspaceCollectionService: p,
      draftAgent: t,
      signal: de.controller.signal
    }).finally(() => {
      ae.signal.removeEventListener("abort", ue), de.registration.dispose(), $.current === de && ($.current = null, W(pe => pe === de ? null : pe));
    });
  }, n[43] = a, n[44] = c, n[45] = l, n[46] = t, n[47] = u, n[48] = s, n[49] = d, n[50] = h, n[51] = p, n[52] = se) : se = n[52];
  const oe = se;
  let le;
  return n[53] !== oe || n[54] !== re || n[55] !== U || n[56] !== z ? (le = {
    items: U,
    dismissAction: re,
    activateAction: oe,
    pendingActionId: z
  }, n[53] = oe, n[54] = re, n[55] = U, n[56] = z, n[57] = le) : le = n[57], le;
}
function yYI(t, e, n) {
  n?.dismissedAction !== void 0 && noE({
    error: t,
    actionId: e,
    dismissedAction: n.dismissedAction,
    dismissedIndex: n.dismissedIndex,
    queryKey: n.actionsQueryKey
  });
}
function SYI(t) {
  return t.data.pluginFlowState?.prefill?.recommendedAction?.actionId;
}
function kYI(t) {
  return {
    kind: "static",
    pill: t
  };
}
function wYI(t) {
  return {
    kind: "server",
    action: t
  };
}
function CYI(t) {
  return t.payload.case === "installPluginAndPrefillPrompt" || t.payload.case === "prefillPrompt";
}
E();
import { c as TYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as EYI, useRef as IYI } from "./react-runtime/react/esm-index-production.js";
E();
import { c as xYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as AYI, useContext as RYI } from "./react-runtime/react/esm-index-production.js";
import { jsx as PYI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var M$b = AYI(null);
function D$b(t) {
  const e = xYI(3),
    {
      unlocked: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = PYI(M$b.Provider, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function MYI() {
  const t = RYI(M$b);
  if (t === null) throw new Error("useGlassEmptyStateExperimentSurfaceUnlocked must be used within GlassEmptyStateExperimentSurfaceProvider");
  return t;
}
pu(), HM(), y7();
var DYI = "glass_empty_state_recommended_actions";
function NYI(t) {
  const e = TYI(7),
    {
      analyticsService: n,
      anyComposerHasMessages: i,
      canRenderFirstTimePlacement: r,
      canRenderReturningPlacement: s,
      hideForTrays: o
    } = t,
    a = i ? "returning" : "first_time",
    l = MYI(),
    c = !o && (a === "returning" ? s : r),
    {
      authId: u
    } = fN(),
    d = ADe(u, c),
    h = yb(DYI, c && d && l, u),
    p = c && h ? a : "hidden",
    f = IYI(!1);
  let g, _;
  e[0] !== n || e[1] !== l || e[2] !== p ? (g = () => {
    if (p === "hidden" || !l || f.current) return;
    f.current = !0;
    const y = {
      surface: "glass",
      placement: p === "first_time" ? "alone" : "below_footer"
    };
    n.trackEvent("glass.empty_state.quickstart_suggestion_list.shown", y);
  }, _ = [n, l, p], e[0] = n, e[1] = l, e[2] = p, e[3] = g, e[4] = _) : (g = e[3], _ = e[4]), EYI(g, _);
  let b;
  return e[5] !== p ? (b = {
    placement: p
  }, e[5] = p, e[6] = b) : b = e[6], b;
}
E(), Rt(), y7(), Yn(), Bb(), w2t(), fK(), o4s();
import { c as LYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as OYI, useRef as FYI } from "./react-runtime/react/esm-index-production.js";
import { jsx as N$b, Fragment as BYI, jsxs as L$b } from "./react-runtime/react/esm-jsx-runtime-production.js";
var O$b = "glass_setup_cloud_pill",
  UYI = "connect_repo_env_setup_pill_glass";