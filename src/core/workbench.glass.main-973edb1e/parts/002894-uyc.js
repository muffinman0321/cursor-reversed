function uyc(t) {
  const e = B4C(8),
    {
      onRefresh: n,
      onTimeout: i,
      selectedTargetRepoUrl: r
    } = t,
    s = Qe($1),
    o = Qe($C),
    a = j4C(void 0);
  let l, c;
  e[0] !== s || e[1] !== o || e[2] !== n || e[3] !== i || e[4] !== r ? (l = () => {
    const d = voc({
      cloudEnvironmentTemplateService: s,
      hostService: o,
      onRefresh: n,
      onTimeout: i,
      selectedTargetRepoUrl: r
    });
    return a.current = d, () => {
      d.dispose(), a.current === d && (a.current = void 0);
    };
  }, c = [s, o, n, i, r], e[0] = s, e[1] = o, e[2] = n, e[3] = i, e[4] = r, e[5] = l, e[6] = c) : (l = e[5], c = e[6]), U4C(l, c);
  let u;
  return e[7] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    a.current?.begin();
  }, e[7] = u) : u = e[7], u;
}
var dyc = L({
  "use-github-connect-refresh.react.js"() {
    "use strict";

    E(), ux(), xS(), boc(), Yn();
  }
});
import { c as $4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as mp_, useState as fp_ } from "./react-runtime/react/esm-index-production.js";
function H4C(t) {
  const e = $4C(35),
    {
      onCreate: n,
      selectedTarget: i,
      createAttemptId: r
    } = t,
    s = Qe($1),
    o = Qe(Lc),
    a = Qe(tg);
  let l;
  e[0] !== i ? (l = Hh_(i), e[0] = i, e[1] = l) : l = e[1];
  const c = l,
    {
      cloudAvailability: u
    } = lyc(c),
    d = zu(s.data);
  let h;
  e[2] !== c || e[3] !== a ? (h = LPn(pDe(c), a), e[2] = c, e[3] = a, e[4] = h) : h = e[4];
  const p = h;
  let f;
  e[5] !== p ? (f = lGf(p), e[5] = p, e[6] = f) : f = e[6];
  const g = f;
  let _, b;
  e[7] !== s || e[8] !== d.gitRepoAuthEpoch || e[9] !== d.gitRepoFetchedAuthEpoch || e[10] !== g || e[11] !== o ? (_ = () => {
    g === void 0 || d.gitRepoFetchedAuthEpoch !== null && d.gitRepoFetchedAuthEpoch === d.gitRepoAuthEpoch || s.refreshGitRepoEnvironmentTemplates().catch(Q => o.warn("[Glass] Failed to refresh GitHub repo templates for Create Project target", Q));
  }, b = [s, d.gitRepoAuthEpoch, d.gitRepoFetchedAuthEpoch, g, o], e[7] = s, e[8] = d.gitRepoAuthEpoch, e[9] = d.gitRepoFetchedAuthEpoch, e[10] = g, e[11] = o, e[12] = _, e[13] = b) : (_ = e[12], b = e[13]), mp_(_, b);
  const y = u.status === "checking_github_access" ? `${u.repoUrl}@${d.gitRepoAuthEpoch}` : void 0,
    [S, k] = fp_(y),
    [w, T] = fp_(void 0);
  y !== S && (k(y), T(void 0));
  const {
    cancel: I,
    schedule: A
  } = Q8();
  let P, M;
  e[14] !== I || e[15] !== w || e[16] !== y || e[17] !== A ? (P = () => {
    if (y !== void 0 && w !== y) return A(() => {
      T(y);
    }, gp_), I;
  }, M = [I, w, y, A], e[14] = I, e[15] = w, e[16] = y, e[17] = A, e[18] = P, e[19] = M) : (P = e[18], M = e[19]), mp_(P, M);
  const N = xFC({
    cloudAvailability: u,
    githubAccessCheckExpired: y !== void 0 && w === y,
    selectedTarget: i
  });
  let O;
  if (e[20] !== u || e[21] !== g) {
    const Y = Ten(u);
    O = u.status === "needs_github_connect" || u.status === "repo_not_accessible" ? u.repoUrl : lBi(Y) || (g ?? ""), e[20] = u, e[21] = g, e[22] = O;
  } else O = e[22];
  const U = O;
  let j;
  e[23] !== U ? (j = {
    selectedTargetRepoUrl: U
  }, e[23] = U, e[24] = j) : j = e[24];
  const $ = uyc(j);
  let H;
  e[25] !== $ || e[26] !== r || e[27] !== U ? (H = {
    analyticsSlot: "create_project_dialog",
    createAttemptId: r,
    githubRepo: U,
    onStarted: $,
    source: "cloud-agent"
  }, e[25] = $, e[26] = r, e[27] = U, e[28] = H) : H = e[28];
  const {
      busy: W,
      launch: z
    } = O4C(H),
    K = N.kind === "connectTarget" ? {
      icon: "github",
      label: tu_(N.blocker),
      onClick: z,
      treatment: "primary",
      tooltipIsPreviewCard: !1
    } : null;
  let G;
  return e[29] !== K || e[30] !== W || e[31] !== N || e[32] !== z || e[33] !== n ? (G = {
    connectGithubBusy: W,
    gateCreate: n,
    githubOnboarding: N,
    onConnectGithubMenuSelect: z,
    setupCloudPillAction: K
  }, e[29] = K, e[30] = W, e[31] = N, e[32] = z, e[33] = n, e[34] = G) : G = e[34], G;
}
var gp_,
  W4C = L({
    "use-create-project-github-onboarding.react.js"() {
      "use strict";

      E(), Rt(), xS(), O_(), Bh(), FUi(), F4C(), dyc(), kd(), Yn(), Cu(), w2t(), mm(), o4s(), Gh_(), gp_ = 3e4;
    }
  });
import { c as G4C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function q4C(t) {
  const e = G4C(18),
    {
      listed: n,
      listedSettled: i,
      stagedProject: r
    } = t,
    s = r?.environmentPublicId;
  let o;
  e[0] !== n || e[1] !== i || e[2] !== s ? (o = Uh_({
    environmentPublicId: s,
    listed: n,
    listedSettled: i
  }), e[0] = n, e[1] = i, e[2] = s, e[3] = o) : o = e[3];
  const a = o,
    l = a.kind === "fetch",
    c = a.kind === "fetch" ? a.publicId : void 0;
  let u;
  e[4] !== l || e[5] !== c ? (u = {
    enabled: l,
    publicId: c
  }, e[4] = l, e[5] = c, e[6] = u) : u = e[6];
  const d = uFv(u);
  let h;
  e[7] !== d.data || e[8] !== n || e[9] !== a.kind ? (h = a.kind === "fetch" ? EFC(n, d.data) : n, e[7] = d.data, e[8] = n, e[9] = a.kind, e[10] = h) : h = e[10];
  const p = h,
    f = d.isSuccess || d.isError && !d.isFetching;
  let g;
  e[11] !== i || e[12] !== a || e[13] !== f ? (g = IFC({
    fetchSettled: f,
    listedSettled: i,
    lookup: a
  }), e[11] = i, e[12] = a, e[13] = f, e[14] = g) : g = e[14];
  let _;
  return e[15] !== p || e[16] !== g ? (_ = {
    logicalEnvironments: p,
    logicalEnvironmentsSettled: g
  }, e[15] = p, e[16] = g, e[17] = _) : _ = e[17], _;
}
var z4C = L({
    "use-staged-project-logical-environments.react.js"() {
      "use strict";

      E(), vdt(), M4s();
    }
  }),
  vp_ = {};
fa(vp_, {
  CreateProjectDialog: () => Y4C
});
import { useCallback as QYe, useEffect as F4s, useMemo as BUi, useRef as q4n, useState as c3e } from "./react-runtime/react/esm-index-production.js";
import { jsx as kee, jsxs as JPt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function V4C() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function K4C(t) {
  return t === void 0 || t.kind === "cleared" ? void 0 : t.target;
}
function Y4C({
  sourceAgentId: t,
  stagedProject: e,
  createAttemptId: n,
  createAttemptStartedAtMs: i,
  projectCount: r,
  onCreated: s,
  onCreateFailedAfterClose: o,
  onClose: a
}) {
  const {
      homeWorkspaceIdentifier: l
    } = $Pt(),
    c = Qe(oa),
    u = Qe(Zr),
    d = Qe(el),
    h = Qe(Utn),
    p = g_c(),
    f = Qe($1),
    g = Qe(ia),
    _ = Qe(zFs),
    [b] = c3e(() => kFC({
      stagedProject: e,
      draft: e === void 0 ? _.read() : void 0
    })),
    y = b.restoredDraft,
    [S] = c3e(() => r ?? lUi(c.agents.value)),
    k = A4C({
      analyticsService: u,
      createAttemptId: n,
      createAttemptStartedAtMs: i,
      projectCount: S,
      restoredDraft: y
    }),
    w = q4n(void 0),
    T = q4n(0),
    I = Qe(Pr),
    A = Qe(tg),
    P = _l("dev_only_force_first_project_experience"),
    M = XPt(),
    N = zAt(),
    O = zu(f.data),
    [U, j] = c3e(b.name),
    [$, H] = c3e(b.appearance),
    [W, z] = c3e(b.hasCustomAppearance),
    [K, G] = c3e(b.modelPickerDraftId),
    Y = b.modelPickerDraftId,
    Q = QYe(Tn => {
      G(Tn);
    }, []),
    [X, ee] = c3e(void 0),
    [te, ie] = c3e(!1),
    re = q4n(null),
    [se, oe] = c3e("loading"),
    [le, ce] = c3e(!1),
    [ae, de] = c3e(!1),
    [ue, pe] = c3e(),
    me = q4n(null),
    fe = q4n(!1),
    be = q4n(!1);
  F4s(() => {
    const Tn = In => {
      In.key === "Escape" && (T.current = Date.now());
    };
    return document.addEventListener("keydown", Tn, !0), () => document.removeEventListener("keydown", Tn, !0);
  }, []), F4s(() => {
    e === void 0 && _.write({
      name: U,
      appearance: {
        icon: $.icon,
        colorId: $.colorId
      },
      hasCustomAppearance: W,
      modelPickerDraftId: K
    });
  }, [$.colorId, $.icon, _, W, K, U, e]);
  const ge = K4C(X),
    _e = X !== void 0 && X.kind !== "default",
    Ee = ge !== void 0 && !k7e(ge) && !ru(ge) && ge.usePrivateWorker === !0,
    ye = WPt(!Ee),
    Te = HCs(ye),
    Ce = dee(),
    De = o0(),
    {
      cloudProjects: Re,
      githubConnected: Me,
      isLoading: Fe
    } = b4C({
      cloudEnvService: f,
      newProjectActive: !0,
      projectSelectorOpen: le
    }),
    we = QYe(Tn => {
      ee(In => In ?? {
        kind: "default",
        target: Tn
      });
    }, []),
    $e = BUi(() => {
      const Tn = {
          cloudProjects: Re,
          workspaceMetadataService: A
        },
        In = t === void 0 ? void 0 : c.getAgentHeader(t);
      return [In === void 0 ? void 0 : jAt(VYe(In, Tn), In), VYe(c.getEmptyStateDraft().header, Tn)];
    }, [c, Re, t, A]),
    Le = q4C({
      listed: O.logicalEnvironments,
      listedSettled: O.hasSettledLogicalEnvironments,
      stagedProject: e
    }),
    qe = BUi(() => bFC({
      listed: Le.logicalEnvironments,
      preferredTargets: $e
    }), [$e, Le.logicalEnvironments]),
    Ue = BUi(() => e === void 0 ? void 0 : [CFC(e)], [e]);
  C4C({
    cloudProjects: Re,
    cloudProjectsSettled: !te && !Fe,
    logicalEnvironments: qe,
    logicalEnvironmentsSettled: Le.logicalEnvironmentsSettled,
    newRepositoryFallback: Re.length === 0 && Te,
    onResolveDefaultTarget: we,
    preferredSelections: Ue,
    preferredTargets: $e,
    recentProjects: N
  });
  const Pe = BUi(() => gFC({
      cloudProjects: Re,
      cloudProjectsSettled: !Fe,
      logicalEnvironments: qe,
      newRepositorySelectable: Te,
      selectedTarget: ge,
      selectedFromPicker: _e
    }), [Re, qe, Fe, Te, ge, _e]),
    Oe = Pe,
    Je = QYe(Tn => {
      if (!Tn && !be.current) {
        const In = w.current ?? (Date.now() - T.current < 250 ? "escape" : "backdrop");
        w.current = void 0, k.trackDismissed(In), a();
      }
    }, [k, a]),
    it = QYe(Tn => {
      if (!k7e(Tn)) {
        if (Vie(Tn)) {
          k.trackValidationFailed("no_target");
          return;
        }
        if (ru(Tn)) {
          k.trackValidationFailed("not_workspace");
          return;
        }
      }
      ee({
        kind: "picked",
        target: Tn
      }), k.trackFieldCompleted("workspace"), fe.current = !0, pe(void 0);
    }, [k]),
    rt = QYe(Tn => {
      Tn === "cloud" && it(Vbc);
    }, [it]),
    Ke = QYe(() => {
      ee({
        kind: "cleared"
      }), ie(!0), ce(!1);
      const Tn = fe.current;
      fe.current = !1, Tn && me.current?.focus();
    }, []),
    nt = QYe(Tn => {
      j(Tn.currentTarget.value), pe(void 0);
    }, []),
    ze = QYe(Tn => {
      const In = Tn.currentTarget.value.trim();
      j(In), In.length > 0 && k.trackFieldCompleted("name");
    }, [k]),
    ct = QYe(Tn => {
      if (ce(Tn), Tn) k.trackStepViewed("workspace_picker");else {
        const In = fe.current;
        fe.current = !1, In && me.current?.focus();
      }
    }, [k]),
    ht = QYe(Tn => {
      H(Tn), z(!0), k.trackFieldCompleted("appearance"), u.trackEvent("glass.projects.appearance_changed", {
        phase: "pre_create",
        source: "dialog",
        icon: Tn.icon,
        colorId: Tn.colorId
      });
    }, [u, k]),
    xe = BUi(() => Oe !== void 0 && !k7e(Oe) && !Vie(Oe) ? U4n({
      selectedTarget: Oe,
      selfHostedAvailable: M.selfHostedAvailable,
      remoteControlAvailable: M.remoteControlAvailable,
      homeWorkspaceIdentifier: l
    }) : void 0, [Oe, M.remoteControlAvailable, M.selfHostedAvailable, l]),
    lt = U.trim(),
    He = lt.length > 0 ? lt : Hki,
    Ne = lt.length > 0,
    tt = e !== void 0 && !Ne,
    gt = k7e(Pe) ? kp_ : void 0,
    {
      connectGithubBusy: pt,
      gateCreate: mt,
      githubOnboarding: bt,
      onConnectGithubMenuSelect: It,
      setupCloudPillAction: Et
    } = H4C({
      createAttemptId: k.createAttemptId,
      onCreate: Tn => {
        Wt(Tn);
      },
      selectedTarget: Oe
    }),
    Tt = PFC(bt),
    Gt = Me === !1 || bt.kind === "connectTarget",
    jt = Lh_({
      resolvedCloudTarget: Pe,
      cloudProjects: Re,
      logicalEnvironments: qe,
      githubHoldsCreate: AFC(bt),
      cloudPickerFailed: te,
      newRepositorySelectable: Te,
      selectedFromPicker: _e,
      modelPickerReady: se === "ready",
      isCreating: ae,
      nameMissing: tt
    });
  F4s(() => {
    RFC({
      githubConnected: Me,
      githubOnboarding: bt,
      workspacePickerOpen: le
    }) && k.trackStepViewed("github_connect");
  }, [k, Me, bt, le]), F4s(() => {
    te && k.trackBlocked("cloud_picker_failed");
  }, [te, k]);
  function Ft() {
    const Tn = SFC({
      resolvedCloudTarget: Pe,
      cloudProjects: Re,
      logicalEnvironments: qe,
      githubHold: Tt,
      cloudPickerFailed: te,
      newRepositorySelectable: Te,
      selectedFromPicker: _e,
      modelPickerStatus: se,
      isCreating: be.current || ae
    });
    Tn !== void 0 && k.trackBlocked(Tn);
  }
  async function Wt(Tn) {
    const In = re.current?.getSubmitModelConfig();
    if (be.current || Oe === void 0 || !k7e(Oe) && (Vie(Oe) || xe === void 0) || In === void 0 || !jt) {
      Ft();
      return;
    }
    be.current = !0, de(!0), pe(void 0);
    const en = e === void 0 ? void 0 : () => h.relist();
    try {
      Ne && k.trackFieldCompleted("name"), k.trackCreateSubmitted({
        submitEntry: Tn,
        hasAttachments: !1,
        hasCustomName: Ne,
        hasCustomAppearance: W,
        restoredDraft: y,
        githubConnectShown: Gt
      });
      const fn = f4C({
        selectedTarget: Oe,
        availability: ye
      });
      if (fn.kind === "originUnavailable") {
        k.trackBlocked(vHg(ye) ? "storage_disabled" : "origin_unavailable"), KNn(d, vHg(ye) ? IBl : WCs), be.current = !1, de(!1);
        return;
      }
      const xn = k7e(Oe) ? await Ih_(U4n({
        selectedTarget: fn.target,
        selfHostedAvailable: M.selfHostedAvailable,
        remoteControlAvailable: M.remoteControlAvailable,
        homeWorkspaceIdentifier: l
      }), async () => xh_(await Ce(), De, "personal")) : xe;
      if (xn === void 0) throw new Error("Could not resolve Project submit context");
      const di = e === void 0 ? void 0 : Ybc(e, fn.target),
        Vn = hi => {
          di !== void 0 && h.recordPromote(hi, di, "dialog");
        },
        Ti = tyc({
          submitContext: xn,
          modelConfig: In,
          projectName: He,
          projectAppearance: yFC({
            appearance: $,
            hasCustomAppearance: W
          }),
          stagedProjectId: e?.bcId,
          dashboardUserId: g.applicationUserPersistentStorage.dashboardUserId,
          firstProjectOnboardingEnabled: R_c(I),
          forceFirstProjectExperience: P,
          existingProjectCount: lUi(c.agents.value)
        });
      try {
        var wn = V4C();
        const hi = wn.u(await c.createAgent(Ti.text, Ti.environment, {
          ...Ti.options,
          onCreateSucceeded: di === void 0 ? void 0 : () => {
            Vn("created"), en?.();
          },
          onCreateFailed: (Ai, Ci, un) => {
            const Ln = e !== void 0 && Bh_(Ci);
            Ln ? KNn(d, YFs) : I_c(d, un ?? NNn, Ci, {
              ...p,
              notificationService: d
            }), Vn(Ln ? "gone" : "failed"), en?.(), o?.(Ai);
          },
          onCreateCancelled: Ai => {
            Vn("cancelled"), en?.(), o?.(Ai);
          }
        }));
        k.trackCreated({
          projectId: hi.header.id,
          ...nyc({
            target: fn.target,
            createOptions: Ti.options,
            stagedProject: e,
            hasCustomName: Ne,
            hasCustomAppearance: W
          }),
          ...(e === void 0 ? {} : {
            instantCreate: !1
          })
        });
        try {
          uUi(hi.header.id, "waiting"), await s?.(hi.header.id);
        } catch (Ai) {
          Sr(Ai);
        } finally {
          e === void 0 && _.discard(), a();
        }
      } catch (hi) {
        wn.e = hi;
      } finally {
        wn.d();
      }
    } catch (fn) {
      be.current = !1, Sr(fn), pe(dHg(fn)), de(!1);
    }
  }
  function nn(Tn) {
    if (Tn.key === "Enter") {
      if (!jt) {
        Ft();
        return;
      }
      Tn.preventDefault(), mt("keyboard");
    }
  }
  function tn() {
    mt("click");
  }
  const gn = kee(P4s, {
    capabilities: Wc_,
    cloudProjects: Re,
    connectGithubBusy: pt,
    creationKind: "project",
    includeSingleRepoLogicalEnvironments: !0,
    menuOpen: le,
    onConnectGithub: Me === !1 ? It : void 0,
    onMenuOpenChange: ct,
    onSelectPendingNewProject: Te ? rt : void 0,
    onSelectTarget: it,
    pendingNewProject: gt,
    recentProjects: N,
    selectedTarget: k7e(Oe) ? void 0 : Oe,
    targetScope: "cloud"
  });
  return JPt(xr, {
    "aria-label": hyc,
    closeOnBackdropClick: !ae,
    closeOnEscape: !ae,
    closeOnOutsidePress: !1,
    initialFocus: me,
    onOpenChange: Je,
    open: !0,
    size: "lg",
    children: [kee(xr.Header, {
      description: e === void 0 ? _p_ : jh_,
      descriptionFontSize: "base",
      title: hyc,
      children: kee(xr.Close, {
        onClick: () => {
          be.current || (w.current = "close_button");
        },
        rootStyle: UUi.closeButton
      })
    }), JPt(xr.Content, {
      rootStyle: UUi.body,
      children: [JPt("div", {
        className: "glass-78zum5 glass-h8yej3 glass-dt5ytf glass-6s0dn4 glass-1oot3zn glass-euugli",
        children: [kee(xjr, {
          "aria-label": "Choose project icon",
          finalFocus: me,
          onChange: ht,
          placeholder: !W,
          triggerSize: "xlarge",
          value: $
        }), kee(GFC, {
          onBlur: ze,
          onChange: nt,
          onKeyDown: nn,
          placeholder: e?.name ?? Hki,
          ref: me,
          value: U
        }), e !== void 0 ? kee(Jt, {
          as: "p",
          color: "secondary",
          rootStyle: UUi.stagedDescription,
          size: "sm",
          children: e.description
        }) : null]
      }), JPt("div", {
        className: "glass-78zum5 glass-h8yej3 glass-dt5ytf glass-1qjc9v5 glass-euugli",
        children: [JPt("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1qqbgdy glass-euugli glass-1t8xvyj glass-usxwy5 glass-so031l glass-1q0q8m5 glass-1g95lbd",
          children: [kee(Jt, {
            as: "div",
            color: "primary",
            size: "md",
            children: yp_
          }), kee("div", {
            className: "glass-3nfvp2 glass-euugli glass-193iq5w",
            children: te ? kee(sp_, {
              label: "Repositories unavailable",
              state: "error"
            }) : kee(UJ, {
              boundaryName: "CreateProjectDialogProjectSelector",
              fallback: () => kee(sp_, {
                label: "Repositories unavailable",
                state: "error"
              }),
              onError: Ke,
              children: gn
            })
          })]
        }), JPt("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1qqbgdy glass-euugli glass-1t8xvyj glass-usxwy5",
          children: [kee(Jt, {
            as: "div",
            color: "primary",
            size: "md",
            children: Sp_
          }), kee(d4C, {
            handleRef: re,
            onDraftId: Q,
            onLeaveForAddModels: () => {
              k.trackDismissed("leave_for_add_models"), a();
            },
            onStatusChange: oe,
            placement: "top-start",
            retainOnUnmount: !0,
            retainedDraftId: Y,
            targetEnvironment: xe?.environment,
            triggerSize: "md"
          })]
        })]
      }), ue ? kee("div", {
        role: "alert",
        className: "glass-1jh5svw glass-fifm61 glass-2b8uid",
        children: ue
      }) : null, se === "error" ? kee("div", {
        role: "alert",
        className: "glass-1jh5svw glass-fifm61 glass-2b8uid",
        children: "Couldn\u2019t load models. Close and try again."
      }) : null]
    }), JPt(xr.Footer, {
      rootStyle: UUi.footer,
      children: [Et !== null ? kee(Zh_, {
        dataComponent: Wh_,
        icon: Et.icon,
        label: Et.label,
        onClick: Et.onClick,
        tooltipContent: Et.tooltipContent,
        tooltipIsPreviewCard: Et.tooltipIsPreviewCard,
        treatment: Et.treatment
      }) : null, kee(Fn, {
        disabled: !jt,
        onClick: tn,
        size: "lg",
        variant: "primary",
        children: ae ? JPt("span", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa",
          children: [kee(Ig, {
            "aria-hidden": !0,
            indeterminate: !0,
            size: "sm",
            variant: "ring"
          }), "Creating\u2026"]
        }) : bt.kind === "checkingAccess" ? "Checking access\u2026" : bp_
      })]
    })]
  });
}
var hyc,
  _p_,
  bp_,
  yp_,
  Sp_,
  kp_,
  UUi,
  X4C = L({
    "create-project-dialog.react.js"() {
      "use strict";

      E(), Rt(), xh(), bi(), Ja(), xS(), Bg(), ul(), Ss(), bs(), Bh(), Wsc(), pu(), v_c(), HPt(), GPt(), kd(), $X(), Yn(), KFs(), xc(), dy(), x_c(), T4n(), UE(), QFs(), cUi(), m7(), M_c(), mm(), Ytn(), Iye(), QPt(), j4n(), Hbc(), Fh_(), M4s(), Gh_(), iyc(), qFC(), Jh_(), Jbe(), $4n(), h4C(), m4C(), g4C(), y4C(), E4C(), R4C(), W4C(), z4C(), hyc = "Create Project", _p_ = "Create a focused chat where Agents coordinate work", bp_ = "Create Project", yp_ = "Workspace", Sp_ = "Model", kp_ = {
        runtime: "cloud"
      }, UUi = {
        body: {
          k1xSpc: "glass-78zum5",
          kzqmXN: "glass-h8yej3",
          kXwgrk: "glass-dt5ytf",
          kGNEyG: "glass-1qjc9v5",
          kOIVth: "glass-1qqbgdy",
          k7Eaqz: "glass-euugli",
          kLKAdn: "glass-1avjwpx",
          kGO01o: "glass-ab0n8b",
          $$css: !0
        },
        stagedDescription: {
          k9WMMc: "glass-2b8uid",
          kHjlTd: "glass-j0a0fe",
          $$css: !0
        },
        closeButton: {
          kzqmXN: "glass-w4jnvo",
          kZKoxP: "glass-1qx5ct2",
          k7Eaqz: "glass-t4ypqs",
          kAzted: "glass-isnujt",
          $$css: !0
        },
        footer: {
          kjj79g: "glass-13a6bvl",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-ehausa",
          $$css: !0
        }
      };
    }
  });
import { formatOriginRepoPickerDisplayName as wp_ } from "./workbench.anysphere-ui-automations.js";
function pyc(t) {
  const e = bpe(t);
  if (e !== void 0) return wp_(e);
  const n = cg(t).split("/").slice(1).join("/");
  return n.length > 0 ? n : t;
}
function Q4C(t) {
  const e = bpe(t);
  return e !== void 0 ? wp_(e) : Nbd(t) ?? t;
}
function Cp_(t) {
  const [e] = t;
  if (e === void 0) return "";
  const n = Q4C(e.url);
  return t.length === 1 ? n : `${n} +${t.length - 1}`;
}
function Z4C(t) {
  return Array.from(Cp_(t).trim()).slice(0, jsc).join("");
}
function J4C({
  files: t,
  choice: e
}) {
  if (e !== B4s) return t.find(n => n.repoUrl === e) ?? t[0];
}
function e9C({
  savesFromRepoFile: t,
  saveScope: e
}) {
  return t ? "save" : e === "personal" || e === "pending" ? "get-started" : "save";
}
function t9C({
  pinnedRepos: t,
  catalogRepos: e,
  query: n
}) {
  const i = n.trim().toLowerCase(),
    r = new Set(),
    s = [];
  for (const o of [...t, ...e]) {
    const a = tf(o.url);
    r.has(a) || (r.add(a), (i.length === 0 || pyc(o.url).toLowerCase().includes(i)) && s.push(o));
  }
  return s;
}
function Tp_(t, e) {
  const n = tf(e.url);
  return t.some(i => tf(i.url) === n);
}
function n9C({
  selectedRepos: t,
  repo: e,
  maxRepos: n
}) {
  if (Tp_(t, e)) {
    const i = tf(e.url);
    return t.filter(r => tf(r.url) !== i);
  }
  return n !== void 0 && t.length >= n ? t : [...t, e];
}
function i9C({
  repos: t,
  environmentJsonRepoUrl: e
}) {
  return new lJ({
    repos: t.map(n => ({
      repoUrl: n.url,
      scmRepoNodeId: n.scmRepoNodeId ?? ""
    })),
    environmentJsonLocation: e === void 0 ? void 0 : {
      repoUrl: e,
      path: Ep_
    }
  });
}
var Ep_,
  B4s,
  Ip_,
  xp_,
  Ap_ = L({
    "env-setup-dialog-model.js"() {
      "use strict";

      E(), _a(), _2t(), zo(), Hu(), Ep_ = ".cursor/environment.json", B4s = "start-from-scratch", Ip_ = "Environments let agents run, demo, test, and verify changes like an engineer. Setup is agent-led and takes 5\u201320 minutes. Cursor will explore your app, ask for access when needed, then prompt you to review and save the configuration.", xp_ = "Environments let agents run, demo, test, and verify changes like an engineer. Use a repository's environment.json to save the environment straight from that file, or start from scratch to have an agent set it up using any context you add.";
    }
  });
function r9C(t) {
  return t instanceof Ts && (t.code === tr.Unauthenticated || t.code === tr.PermissionDenied);
}
async function s9C({
  client: t,
  signal: e
}) {
  try {
    return await t.listPersonalEnvironments(new BKa({
      limit: 1
    }), {
      signal: e
    }), "allowed";
  } catch (n) {
    if (r9C(n)) return "refused";
    throw n;
  }
}
async function o9C({
  client: t,
  name: e,
  scope: n
}) {
  const i = n === "personal" ? iV.PERSONAL : iV.TEAM,
    r = [];
  let s;
  for (let o = 0; o < Rp_; o += 1) {
    const a = await t.listEnvironments(new zot({
      searchQuery: e,
      includeEnvironmentsWithoutRepoAccess: !0,
      pageToken: s
    }));
    for (const l of a.environments) l.scope === i && r.push(l.name);
    if (!a.hasMore || !a.nextPageToken) break;
    s = a.nextPageToken;
  }
  return r;
}
async function a9C({
  client: t,
  scope: e,
  environmentName: n,
  repoConfig: i
}) {
  const r = {
    environmentJson: "{}",
    repoUrl: i.repos[0]?.repoUrl ?? "",
    writeSource: dCe.DASHBOARD,
    environmentName: n,
    repoConfig: i,
    createOnly: !0
  };
  return (e === "personal" ? await t.setPersonalEnvironmentJson(new mCi(r)) : await t.setTeamEnvironmentJson(new fCi(r))).environment;
}
async function l9C({
  client: t,
  scope: e,
  environmentName: n,
  repoConfig: i
}) {
  if (i.repos.length === 0) throw new Error("No repositories selected.");
  const r = await o9C({
    client: t,
    name: n,
    scope: e
  });
  for (let s = 1;; s += 1) {
    const o = BWw(n, r);
    try {
      const a = await a9C({
        client: t,
        scope: e,
        environmentName: o,
        repoConfig: i
      });
      if (a === void 0) throw new Error(e === "personal" ? "Personal environment was not returned by the server." : "Team environment was not returned by the server.");
      return a;
    } catch (a) {
      if (!(a instanceof Ts && a.code === tr.AlreadyExists)) throw a;
      if (s >= Pp_) throw new Error("Couldn't find a free name for this environment. Try again.");
      r.push(o);
    }
  }
}
var Rp_,
  Pp_,
  c9C = L({
    "env-setup-environment-writes.js"() {
      "use strict";

      E(), _2t(), Gd(), Hu(), Rp_ = 5, Pp_ = 5;
    }
  });
import { c as Mp_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function u9C(t) {
  const e = dee(),
    n = t.slice(0, V5v),
    i = em({
      queryKey: Hy.repoEnvironmentJsonFiles(n, myc),
      staleTime: 0,
      gcTime: 0,
      queryFn: async () => Promise.all(n.map(async r => {
        try {
          const s = await b7.fetchQuery(cFv({
            getClient: e,
            repoUrl: r,
            ref: myc
          }));
          return typeof s == "string" ? {
            environmentJson: s
          } : "missing";
        } catch {
          return "missing";
        }
      }))
    }, b7);
  return jWw(n, i.data ?? []);
}
function d9C() {
  const t = Mp_(13),
    e = dee(),
    n = Qe(ts),
    i = n.getTeamId(),
    r = i !== void 0 && i > 0;
  let s;
  t[0] !== e ? (s = async f => {
    const {
      signal: g
    } = f;
    return s9C({
      client: await e(),
      signal: g
    });
  }, t[0] = e, t[1] = s) : s = t[1];
  const o = em({
      queryKey: Hy.personalEnvironmentWrites(i),
      queryFn: s
    }, b7),
    a = o.isPending ? "pending" : o.data ?? "allowed",
    l = r && a === "refused",
    c = Hy.isTeamAdmin(i);
  let u;
  t[2] !== n || t[3] !== i ? (u = async f => {
    const {
        signal: g
      } = f,
      b = (await n.getTeams({
        signal: g
      })).find(y => y.id === i);
    return b?.role === k2.OWNER || b?.role === k2.FREE_OWNER;
  }, t[2] = n, t[3] = i, t[4] = u) : u = t[4];
  let d;
  t[5] !== l || t[6] !== c || t[7] !== u ? (d = {
    queryKey: c,
    queryFn: u,
    enabled: l
  }, t[5] = l, t[6] = c, t[7] = u, t[8] = d) : d = t[8];
  const h = em(d, b7);
  if (l && h.isPending) return "pending";
  let p;
  if (t[9] !== r || t[10] !== h.data || t[11] !== a) {
    const f = OWw({
      isTeamAdmin: h.data === !0,
      personalWrites: a
    });
    p = FWw({
      personalWrites: a,
      hasTeam: r,
      teamWrites: f
    }) ?? "unavailable", t[9] = r, t[10] = h.data, t[11] = a, t[12] = p;
  } else p = t[12];
  return p;
}
function h9C() {
  const t = Mp_(8),
    e = dee(),
    n = Qe($1);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Hy.writes(), t[0] = i) : i = t[0];
  let r;
  t[1] !== e ? (r = async a => l9C({
    client: await e(),
    ...a
  }), t[1] = e, t[2] = r) : r = t[2];
  let s;
  t[3] !== n ? (s = async () => {
    b7.invalidateQueries({
      queryKey: Hy.all
    });
    try {
      await n.refresh();
    } catch (a) {
      Sr(a);
    }
  }, t[3] = n, t[4] = s) : s = t[4];
  let o;
  return t[5] !== r || t[6] !== s ? (o = {
    mutationKey: i,
    mutationFn: r,
    onSuccess: s
  }, t[5] = r, t[6] = s, t[7] = o) : o = t[7], _T(o, b7);
}
var myc,
  p9C = L({
    "use-env-setup-dialog-data.react.js"() {
      "use strict";

      E(), _2t(), xh(), Mu(), bi(), xS(), Rs(), Wsc(), vdt(), Yn(), t5n(), n5n(), c9C(), myc = "HEAD";
    }
  });
import { c as m9C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as f9C, useId as g9C, useState as U4s } from "./react-runtime/react/esm-index-production.js";
import { jsx as eH, jsxs as ZYe, Fragment as v9C } from "./react-runtime/react/esm-jsx-runtime-production.js";