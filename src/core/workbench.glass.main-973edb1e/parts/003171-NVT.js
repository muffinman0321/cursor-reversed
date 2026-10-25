function NVT(t) {
  const e = IY_(77),
    {
      agentReference: n,
      agentWorkspace: i,
      containerRef: r,
      containerStyle: s,
      onLayoutChange: o,
      takeFollowupDraft: a,
      clearFollowupDraft: l
    } = t,
    c = Qe(oa),
    u = Qe(BC),
    d = $y(i, XS),
    h = $y(i, iu),
    p = $y(i, Lc),
    f = $y(i, el),
    g = n.header.id,
    _ = zu(n.header.name),
    b = zu(n.header.isArchived);
  let y;
  e[0] !== _ ? (y = _.trim() || AY_, e[0] = _, e[1] = y) : y = e[1];
  const S = y;
  let k;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    refreshWhileNotJoinable: !0
  }, e[2] = k) : k = e[2];
  const w = C5n(d, g, k),
    T = w.data;
  let I;
  e[3] !== T ? (I = wUv(T), e[3] = T, e[4] = I) : I = e[4];
  const P = I ?? b;
  let M;
  e[5] !== T ? (M = T === void 0 ? void 0 : CUv(T), e[5] = T, e[6] = M) : M = e[6];
  const N = M,
    [O, U] = QHs(),
    j = O ?? N,
    [$, H] = QHs(!1),
    [W, z] = QHs(!1),
    K = O === void 0 && W,
    [G, Y] = QHs(!1),
    Q = qWi(!1),
    X = qWi(void 0),
    ee = qWi(null),
    te = qWi(null);
  let ie;
  e[7] !== a ? (ie = () => {
    const Ke = a?.() ?? "",
      nt = te.current;
    Ke.trim() !== "" && nt !== null && nt.getText().trim() === "" && nt.seedContent({
      mentions: [],
      text: Ke
    });
  }, e[7] = a, e[8] = ie) : ie = e[8];
  const re = ie,
    se = Q8();
  let oe, le;
  e[9] !== se ? (oe = () => (se.schedule(() => H(!0), xY_), () => se.cancel()), le = [se], e[9] = se, e[10] = oe, e[11] = le) : (oe = e[10], le = e[11]), G3c(oe, le);
  let ce, ae;
  e[12] !== u || e[13] !== T || e[14] !== g ? (ce = () => {
    if (T === void 0 || X.current === T) return;
    X.current = T;
    const Ke = _Zw(T);
    Ke !== void 0 && u.applySharedProjectRoot({
      agentId: g,
      sharedProjectRootId: Ke
    }), T.joinable && u.applyViewerLocks({
      agentId: g,
      nameLocked: !0,
      appearanceLocked: !0
    });
    const nt = wUv(T);
    nt !== void 0 && u.applyProjectRootArchived({
      agentId: g,
      archived: nt
    });
  }, ae = [u, T, g], e[12] = u, e[13] = T, e[14] = g, e[15] = ce, e[16] = ae) : (ce = e[15], ae = e[16]), G3c(ce, ae);
  const de = w.error;
  let ue, pe;
  e[17] !== de || e[18] !== p ? (ue = () => {
    de !== void 0 && p?.warn("[ProjectJoinCard] Failed to list Project sessions:", de);
  }, pe = [de, p], e[17] = de, e[18] = p, e[19] = ue, e[20] = pe) : (ue = e[19], pe = e[20]), G3c(ue, pe);
  let me;
  e[21] !== h ? (me = async Ke => (await h?.executeCommand("glass.openCloudAgentById", Ke)) === !0, e[21] = h, e[22] = me) : me = e[22];
  const fe = me,
    be = j === void 0 && !w.settled && !$,
    ge = j !== void 0 && (!K || P);
  !be && !ge && !P && !W && z(!0);
  let Ee;
  e[23] !== j || e[24] !== fe ? (Ee = () => {
    j !== void 0 && fe(j);
  }, e[23] = j, e[24] = fe, e[25] = Ee) : Ee = e[25];
  const ye = Ee;
  let Te;
  e[26] !== c || e[27] !== d || e[28] !== l || e[29] !== u || e[30] !== T?.projectBcId || e[31] !== p || e[32] !== f || e[33] !== fe || e[34] !== g || e[35] !== w ? (Te = Ke => {
    const nt = Ke.text.trim();
    if (nt === "" || Q.current || d === void 0) return;
    const ze = {
      joinProject: ct => d.joinProject(ct),
      onJoined: ct => {
        U(ct), l?.();
        const ht = T?.projectBcId || void 0;
        if (ht !== void 0) {
          u.applySharedProjectRoot({
            agentId: g,
            sharedProjectRootId: ht
          }), RNs(ht);
          return;
        }
        w.refetch();
      },
      openSession: fe,
      sendFollowup: ct => {
        const {
          sessionBcId: ht,
          message: xe
        } = ct;
        return dlt(c, ht, lt => lt.submitMessage(xe));
      },
      onLaterStepFailed: (ct, ht) => p?.error(`[ProjectJoinCard] Joined, but the ${ct} step failed:`, ht)
    };
    Q.current = !0, Y(!0), bZw(ze, {
      projectBcId: g,
      message: nt
    }).then(ct => {
      const {
        messageSent: ht,
        opened: xe
      } = ct;
      Q.current = !1, Y(!1), ht ? xe || f?.notify({
        id: lm.projectJoinFailed,
        message: glc,
        severity: ii.Warning
      }) : f?.notify({
        id: lm.projectJoinFailed,
        message: EUv,
        severity: ii.Warning
      });
    }, ct => {
      Q.current = !1, Y(!1), p?.error("[ProjectJoinCard] Failed to join the Project:", ct), f?.notify({
        id: lm.projectJoinFailed,
        message: PVT(ct),
        severity: ii.Error
      }), w.refetch();
    });
  }, e[26] = c, e[27] = d, e[28] = l, e[29] = u, e[30] = T?.projectBcId, e[31] = p, e[32] = f, e[33] = fe, e[34] = g, e[35] = w, e[36] = Te) : Te = e[36];
  const Ce = Te;
  let De, Re, Me, Fe, we, $e, Le, qe, Ue, Pe, Oe;
  if (e[37] !== d || e[38] !== j || e[39] !== r || e[40] !== s || e[41] !== re || e[42] !== ye || e[43] !== Ce || e[44] !== P || e[45] !== G || e[46] !== be || e[47] !== o || e[48] !== S || e[49] !== ge) {
    const Ke = () => be ? null : ge ? q7n("div", {
      className: "glass-dt5ytf glass-9f619 glass-1n6jgo6 glass-1vnbkiq glass-1m7fhj7 glass-1va4qhv glass-78zum5 glass-6s0dn4 glass-1qughib glass-1oot3zn",
      children: [cQ(Jt, {
        size: "lg",
        weight: "semibold",
        children: "You're in this Project"
      }), cQ(Fn, {
        onClick: ye,
        variant: "primary",
        children: "Open your chat"
      })]
    }) : P ? cQ("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-9f619 glass-1n6jgo6 glass-1vnbkiq glass-1m7fhj7 glass-1va4qhv",
      children: cQ(Jt, {
        size: "lg",
        weight: "semibold",
        children: "This Project has been archived"
      })
    }) : q7n(RVT, {
      children: [q7n("div", {
        className: "glass-9f619 glass-1n6jgo6 glass-1vnbkiq glass-1m7fhj7 glass-1va4qhv glass-78zum5 glass-dt5ytf glass-11twubx",
        children: [q7n("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1oot3zn",
          children: [cQ(Jt, {
            size: "lg",
            weight: "semibold",
            children: G ? `Joining ${S}\u2026` : `Join ${S}`
          }), j !== void 0 && cQ(Fn, {
            onClick: ye,
            variant: "secondary",
            children: "Open your chat"
          })]
        }), cQ(Jt, {
          color: "secondary",
          children: "You get your own chat with this Project. Its memory, docs and PRs are shared with everyone in it."
        })]
      }), q7n(uk, {
        ref: te,
        focusTreatment: "highlight",
        onSubmit: Ce,
        stylexStyles: c7n,
        variant: "compact",
        children: [cQ(uk.Editor, {
          ariaLabel: `Ask ${S} anything`,
          disabled: G,
          onEditorReady: re,
          placeholder: `Ask ${S} anything`
        }), cQ(uk.Toolbar, {
          children: cQ(uk.Toolbar.Right, {
            children: cQ(uk.SubmitButton, {
              hasContent: G || d === void 0 ? !1 : void 0,
              tooltipPlacement: "top",
              tooltipShortcut: "Enter",
              tooltipTitle: "Join and send"
            })
          })
        })]
      })]
    });
    qe = YHi, Ue = "project-join-card", Pe = r, Oe = s, De = d6s, Fe = LVT, we = !1, $e = o, Le = ee, Re = ee, Me = Ke(), e[37] = d, e[38] = j, e[39] = r, e[40] = s, e[41] = re, e[42] = ye, e[43] = Ce, e[44] = P, e[45] = G, e[46] = be, e[47] = o, e[48] = S, e[49] = ge, e[50] = De, e[51] = Re, e[52] = Me, e[53] = Fe, e[54] = we, e[55] = $e, e[56] = Le, e[57] = qe, e[58] = Ue, e[59] = Pe, e[60] = Oe;
  } else De = e[50], Re = e[51], Me = e[52], Fe = e[53], we = e[54], $e = e[55], Le = e[56], qe = e[57], Ue = e[58], Pe = e[59], Oe = e[60];
  let Je;
  e[61] !== Re || e[62] !== Me ? (Je = cQ("div", {
    ref: Re,
    children: Me
  }), e[61] = Re, e[62] = Me, e[63] = Je) : Je = e[63];
  let it;
  e[64] !== De || e[65] !== Fe || e[66] !== we || e[67] !== $e || e[68] !== Le || e[69] !== Je ? (it = cQ(De, {
    getHeaderElement: Fe,
    hasHeaderContent: we,
    onMeasurement: $e,
    rootRef: Le,
    children: Je
  }), e[64] = De, e[65] = Fe, e[66] = we, e[67] = $e, e[68] = Le, e[69] = Je, e[70] = it) : it = e[70];
  let rt;
  return e[71] !== qe || e[72] !== Ue || e[73] !== Pe || e[74] !== Oe || e[75] !== it ? (rt = cQ("div", {
    className: qe,
    "data-component": Ue,
    ref: Pe,
    style: Oe,
    children: it
  }), e[71] = qe, e[72] = Ue, e[73] = Pe, e[74] = Oe, e[75] = it, e[76] = rt) : rt = e[76], rt;
}
function LVT() {
  return null;
}
var xY_,
  AY_,
  OVT = L({
    "project-join-card.react.js"() {
      "use strict";

      E(), Rt(), Gd(), mI(), ul(), OM(), vT(), kd(), Yn(), Dp(), Cu(), xc(), dy(), $7i(), K7e(), E5n(), ANs(), xY_ = 1500, AY_ = "this Project";
    }
  }),
  Kin,
  zWi = L({
    "glass-private-worker-recents-service.contract.js"() {
      "use strict";

      E(), kt(), Kin = gl("glassPrivateWorkerRecentsService");
    }
  });
function FVT(t, e) {
  const n = t.current;
  return t.current = e, n && n.environment !== e.environment && n.environment.dispose(), n;
}
function RY_(t, e) {
  const n = t.current;
  if (!(!n || n.generation !== e)) return t.current = void 0, n.environment.dispose(), n;
}
var BVT = L({
  "agent-environment-ownership.js"() {
    "use strict";

    E();
  }
});
import { useEffect as UVT, useRef as PY_, useState as jVT } from "./react-runtime/react/esm-index-production.js";
function MY_(t) {
  const e = cre(),
    [n, i] = jVT(void 0),
    r = PY_(void 0),
    s = PY_(0),
    o = t === void 0 ? void 0 : t.type === "existing" ? `existing:${t.environment.id}` : `new:${t.environment.cloudTargetKey}:privateWorker:${t.environment.usePrivateWorker === !0 ? t.environment.privateWorkspaceIdentifier?.id ?? "" : ""}`;
  return UVT(() => {
    if (t === void 0) {
      RY_(r, s.current) && i(void 0);
      return;
    }
    const a = ++s.current;
    let l = !1;
    return (async () => {
      try {
        const u = await e.loadAgentEnvironment(t);
        if (l || a !== s.current) {
          u.dispose();
          return;
        }
        FVT(r, {
          generation: a,
          environment: u
        }), i(u);
      } catch (u) {
        console.warn("[useAgentEnvironment] Failed to load environment:", u);
      }
    })(), () => {
      l = !0, RY_(r, a) && i(void 0);
    };
  }, [e, o]), n;
}
var DY_ = L({
  "use-agent-environment.react.js"() {
    "use strict";

    E(), BVT(), CL();
  }
});
function $VT(t) {
  return t.explicitSelection !== void 0 ? "picker" : pZt(t.selectedTarget) ? "restored" : "default";
}
function HVT(t) {
  if (t instanceof q3c) return "invalid_response";
  if (!(t instanceof Ts)) return "unknown";
  switch (t.code) {
    case tr.Canceled:
      return "cancelled";
    case tr.DeadlineExceeded:
      return "deadline_exceeded";
    case tr.FailedPrecondition:
      return "failed_precondition";
    case tr.InvalidArgument:
      return "invalid_argument";
    case tr.PermissionDenied:
      return "permission_denied";
    case tr.ResourceExhausted:
      return "resource_exhausted";
    case tr.Unauthenticated:
      return "unauthenticated";
    case tr.Unavailable:
      return "unavailable";
    default:
      return "unknown";
  }
}
var q3c,
  NY_,
  LY_ = L({
    "glass-new-project-analytics.js"() {
      "use strict";

      E(), Gd(), ta(), m7(), q3c = class extends Error {
        constructor() {
          super("Origin created the project but didn't return its repository.");
        }
      }, NY_ = class {
        constructor(t) {
          this.analyticsService = t, this.flows = new Map();
        }
        getOrCreateFlow(t) {
          const e = this.flows.get(t);
          if (e !== void 0) return e;
          const n = {
            flowId: xi(),
            milestones: new Set(),
            selectionSource: void 0,
            setupShownAtMs: void 0,
            tmpRepoAttemptNumber: 0
          };
          return this.flows.set(t, n), n;
        }
        claim(t, e) {
          return t.milestones.has(e) ? !1 : (t.milestones.add(e), !0);
        }
        noteSelection(t, e) {
          const n = this.getOrCreateFlow(t);
          n.selectionSource ??= e;
        }
        trackEntrypointAvailable(t, e) {
          const n = this.getOrCreateFlow(t);
          this.claim(n, "entrypoint_available") && this.analyticsService.trackEvent("new_repository.entrypoint_available", {
            newRepositoryFlowId: n.flowId,
            surface: "glass",
            availability: e.availability,
            isDefaultTarget: (n.selectionSource ?? e.fallbackSource) === "default"
          });
        }
        trackSelected(t, e) {
          const n = this.getOrCreateFlow(t);
          this.claim(n, "selected") && this.analyticsService.trackEvent("new_repository.selected", {
            newRepositoryFlowId: n.flowId,
            surface: "glass",
            selectionSource: n.selectionSource ?? e.fallbackSource,
            availability: e.availability
          });
        }
        trackSetupTrayShown(t, e) {
          const n = this.getOrCreateFlow(t);
          this.claim(n, "origin_setup_tray_shown") && (n.setupShownAtMs = Date.now(), this.analyticsService.trackEvent("new_repository.origin_setup_tray_shown", {
            newRepositoryFlowId: n.flowId,
            surface: "glass",
            setupReason: e
          }));
        }
        trackSetupTrayAction(t, e) {
          const n = this.getOrCreateFlow(t);
          this.claim(n, "origin_setup_tray_action") && this.analyticsService.trackEvent("new_repository.origin_setup_tray_action", {
            newRepositoryFlowId: n.flowId,
            surface: "glass",
            action: "get_started",
            setupReason: e
          });
        }
        trackSetupReady(t) {
          const e = this.flows.get(t);
          e === void 0 || e.setupShownAtMs === void 0 || !this.claim(e, "origin_setup_ready") || this.analyticsService.trackEvent("new_repository.origin_setup_ready", {
            newRepositoryFlowId: e.flowId,
            surface: "glass",
            completionSource: "namespace_refetch",
            durationMs: Math.max(0, Date.now() - e.setupShownAtMs)
          });
        }
        beginTmpRepoCreation(t, e) {
          const n = this.getOrCreateFlow(t);
          return n.tmpRepoAttemptNumber += 1, {
            attemptNumber: n.tmpRepoAttemptNumber,
            flowId: n.flowId,
            namespaceMode: e,
            startedAtMs: Date.now()
          };
        }
        trackTmpRepoCreationSuccess(t) {
          this.analyticsService.trackEvent("new_repository.tmp_repo_creation_outcome", {
            newRepositoryFlowId: t.flowId,
            surface: "glass",
            outcome: "success",
            stage: "ready",
            namespaceMode: t.namespaceMode,
            attemptNumber: t.attemptNumber,
            durationMs: Math.max(0, Date.now() - t.startedAtMs)
          });
        }
        trackTmpRepoCreationFailure(t, e, n) {
          this.analyticsService.trackEvent("new_repository.tmp_repo_creation_outcome", {
            newRepositoryFlowId: t.flowId,
            surface: "glass",
            outcome: "failure",
            stage: e,
            namespaceMode: t.namespaceMode,
            attemptNumber: t.attemptNumber,
            durationMs: Math.max(0, Date.now() - t.startedAtMs),
            errorCode: HVT(n)
          });
        }
        getFlowId(t) {
          return this.flows.get(t)?.flowId;
        }
        getOrCreateFlowId(t) {
          return this.getOrCreateFlow(t).flowId;
        }
        clear(t) {
          this.flows.delete(t);
        }
        clearAll() {
          this.flows.clear();
        }
      };
    }
  });
function WVT(t) {
  return !(t instanceof Ts) || t.code !== tr.FailedPrecondition ? !1 : t.rawMessage.includes("already exists at ") && t.rawMessage.includes("requires it to not exist") || t.rawMessage.includes("leave the tree unchanged");
}
function GVT(t) {
  switch (t) {
    case "cloud":
      return {
        runtime: t,
        abortController: new AbortController(),
        state: {
          kind: "idle"
        },
        mint: {
          kind: "unminted"
        }
      };
    case "local":
      return {
        runtime: t,
        abortController: new AbortController(),
        state: {
          kind: "idle"
        },
        mint: {
          kind: "unminted"
        }
      };
    default:
      return t;
  }
}
function qVT(t) {
  const e = iMc(t.originBackendUrl),
    n = Ges({
      owner: t.org,
      name: t.name
    });
  return {
    type: "gitRepo",
    name: `${t.org}/${t.name}`,
    url: `https://${e}${n}.git`
  };
}
function zVT(t) {
  return new uQt({
    name: t.name,
    email: t.email,
    timestamp: BigInt(Math.floor(Date.now() / 1e3)),
    timezoneOffset: -new Date().getTimezoneOffset() * 60
  });
}
function VVT(t) {
  return t instanceof Ts && t.code === tr.PermissionDenied;
}
function KVT(t) {
  return t instanceof Ts && t.code === tr.FailedPrecondition && t.rawMessage.includes("does not permit code data storage (NO_STORAGE)");
}
var OY_,
  FY_,
  Yin,
  ZHs,
  JHs,
  z7n = L({
    "glass-new-project-service.js"() {
      "use strict";

      E(), EL(), JG(), zo(), Gd(), pQt(), B3l(), qle(), Ve(), Sn(), vv(), Un(), kt(), ul(), jc(), Ss(), s_(), j1(), Rs(), bs(), qf(), Yy(), iyc(), Nd_(), bT(), _H_(), nWi(), m7(), ire(), xc(), x_c(), Bb(), LY_(), OY_ = "cloud_agent_new_project_empty_root_commit", FY_ = "0".repeat(40), Yin = gl("glassNewProjectService"), ZHs = {
        name: "Cursor",
        email: "noreply@cursor.com"
      }, JHs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
          super(), this._aiService = t, this._authService = n, this._cursorCredsService = i, this._experimentService = r, this._fileDialogService = s, this._fileService = o, this._gitContextService = a, this._glassWorkspacesService = l, this._workspacesService = c, this._modelConfigService = d, this._notificationService = h, this._openerService = p, this._uiOverlayService = f, this._draftResolutions = new Map(), this._analytics = new NY_(e), this._register(u.onDidArchiveAgent(({
            agentId: g
          }) => {
            this.clearDraft(g);
          }));
        }
        noteNewRepositorySelection(t, e) {
          this._analytics.noteSelection(t, e);
        }
        trackNewRepositoryEntrypointAvailable(t, e) {
          this._analytics.trackEntrypointAvailable(t, e);
        }
        trackNewRepositorySelected(t, e) {
          this._analytics.trackSelected(t, e);
        }
        trackOriginSetupTrayShown(t, e) {
          this._analytics.trackSetupTrayShown(t, e);
        }
        trackOriginSetupTrayAction(t, e) {
          this._analytics.trackSetupTrayAction(t, e);
        }
        trackOriginSetupReady(t) {
          this._analytics.trackSetupReady(t);
        }
        getNewRepositoryFlowId(t) {
          return this._analytics.getFlowId(t);
        }
        getOrCreateNewRepositoryFlowId(t) {
          return this._analytics.getOrCreateFlowId(t);
        }
        noteNewProjectRuntime(t) {
          this._lastNewProjectRuntime = t;
        }
        getLastNewProjectRuntime() {
          return this._lastNewProjectRuntime;
        }
        clearDraft(t) {
          this._draftResolutions.get(t)?.abortController.abort(), this._draftResolutions.delete(t), this._analytics.clear(t);
        }
        buildNoRepoProjectRequest(t) {
          return jFC({
            ...t,
            modelConfigService: this._modelConfigService
          });
        }
        notifyProjectCreateFailed(t, e) {
          I_c(this._notificationService, t, e, {
            cursorAuthService: this._authService,
            uiOverlayService: this._uiOverlayService,
            openerService: this._openerService,
            cursorCredsService: this._cursorCredsService,
            notificationService: this._notificationService
          });
        }
        resolveNewProjectTarget(t) {
          let e = this._draftResolutions.get(t.draftId);
          if (e === void 0 && (e = GVT(t.runtime), this._draftResolutions.set(t.draftId, e)), e.runtime !== t.runtime) throw new Error("This draft already started creating a project in another runtime.");
          switch (e.runtime) {
            case "cloud":
              return this._resolveCloudEntry(e, t);
            case "local":
              return this._resolveLocalEntry(e, t);
            default:
              return e;
          }
        }
        _resolveCloudEntry(t, e) {
          const n = t.state;
          switch (n.kind) {
            case "resolved":
              return Promise.resolve(n.resolution);
            case "resolving":
              return n.promise;
            case "idle":
              {
                const i = this._resolveCloud(t, e).then(r => (this._draftResolutions.get(e.draftId) === t && (t.state = {
                  kind: "resolved",
                  resolution: r
                }), r), r => {
                  throw this._draftResolutions.get(e.draftId) === t && (t.state = {
                    kind: "idle"
                  }), r;
                });
                return t.state = {
                  kind: "resolving",
                  promise: i
                }, i;
              }
            default:
              return n;
          }
        }
        async _resolveCloud(t, e) {
          const n = e.namespace?.trim() ?? "",
            i = n === "" ? "jit" : "existing";
          let r,
            s = t.mint;
          if (s.kind === "unminted") {
            const o = MMc(e.prompt),
              a = this._experimentService.checkFeatureGate(OY_, {
                disableExposureLog: !1
              }),
              l = await this._aiService.originClient();
            r = this._analytics.beginTmpRepoCreation(e.draftId, i);
            try {
              const u = (await l.createRepoAndEnsureUserNamespace(new iNi({
                  identifier: {
                    org: n,
                    name: o
                  },
                  repoKind: z9e.AGENT_TEMP,
                  visibility: QVe.PRIVATE,
                  defaultBranch: GCs
                }), {
                  signal: t.abortController.signal
                })).repository?.identifier,
                d = u?.org.trim() ?? "",
                h = u?.name.trim() ?? "";
              if (d.length === 0 || h.length === 0) throw new q3c();
              s = {
                kind: "minted",
                org: d,
                name: h,
                displayName: o,
                seeded: !1,
                seedEmptyRoot: a
              }, t.mint = s;
            } catch (c) {
              const u = i === "jit" && c instanceof Ts && c.code === tr.FailedPrecondition ? "namespace_ensure" : "repo_create";
              throw this._analytics.trackTmpRepoCreationFailure(r, u, c), c;
            }
          }
          if (!s.seeded) {
            r ??= this._analytics.beginTmpRepoCreation(e.draftId, i);
            try {
              await this._seedRepository({
                org: s.org,
                name: s.name
              }, s.displayName, s.seedEmptyRoot, t.abortController.signal), s = {
                ...s,
                seeded: !0
              }, t.mint = s;
            } catch (o) {
              throw this._analytics.trackTmpRepoCreationFailure(r, "readme_seed", o), o;
            }
          }
          return r !== void 0 && this._analytics.trackTmpRepoCreationSuccess(r), {
            kind: "cloud",
            target: qVT({
              org: s.org,
              name: s.name,
              originBackendUrl: this._cursorCredsService.getOriginBackendUrl()
            }),
            projectName: s.name,
            originRepo: {
              org: s.org,
              name: s.name
            },
            seededEmptyRoot: s.seedEmptyRoot
          };
        }
        async _seedRepository(t, e, n, i) {
          const r = await this._aiService.originClient(),
            s = await this._resolveCommitAuthor(),
            o = `# ${e}

This project was created by a Cursor cloud agent.
`;
          try {
            await r.createCommitFromFiles(new F3l({
              identifier: t,
              branch: GCs,
              expectedHeadSha: FY_,
              message: "Initialize project",
              author: zVT(s),
              files: n ? [] : [new P3l({
                path: "README.md",
                operation: {
                  case: "upsert",
                  value: new R3l({
                    content: new TextEncoder().encode(o)
                  })
                }
              })]
            }), {
              signal: i
            });
          } catch (a) {
            if (WVT(a)) return;
            throw a;
          }
        }
        async _resolveCommitAuthor() {
          try {
            const {
                email: t
              } = await this._authService.getEmailAndSignUpType(),
              e = t?.trim();
            if (e) return {
              name: (this._authService.getCachedAccountProfile()?.displayName?.trim() ?? "") || e.split("@")[0] || ZHs.name,
              email: e
            };
          } catch {
            return ZHs;
          }
          return ZHs;
        }
        _resolveLocalEntry(t, e) {
          const n = t.state;
          switch (n.kind) {
            case "resolved":
              return Promise.resolve(n.resolution);
            case "resolving":
              return n.promise;
            case "idle":
              {
                const i = this._resolveLocal(t, e).then(r => (this._draftResolutions.get(e.draftId) === t && (t.state = {
                  kind: "resolved",
                  resolution: r
                }), r), r => {
                  throw this._draftResolutions.get(e.draftId) === t && (t.state = {
                    kind: "idle"
                  }), r;
                });
                return t.state = {
                  kind: "resolving",
                  promise: i
                }, i;
              }
            default:
              return n;
          }
        }
        async _resolveLocal(t, e) {
          let n = t.mint;
          if (n.kind === "unminted") {
            const r = MMc(e.prompt),
              s = await this._fileDialogService.defaultFolderPath();
            let o;
            for (let a = 1; a <= 50; a++) {
              const l = q6T(r, a),
                c = st.joinPath(s, l);
              if (!(await this._fileService.exists(c))) {
                o = {
                  projectName: l,
                  targetUri: c
                };
                break;
              }
            }
            if (o === void 0) throw new Error("Couldn't find an available project folder name.");
            n = {
              kind: "minted",
              ...o
            }, t.mint = n;
          }
          const i = await I4s({
            uri: n.targetUri,
            displayPath: n.targetUri.fsPath || n.targetUri.path,
            fileService: this._fileService,
            gitContextService: this._gitContextService,
            workspacesService: this._workspacesService
          });
          if (!i.ok) throw new Error(i.kind === "pathIsFile" ? "Couldn't create the project folder because that path is a file." : i.message);
          return this._glassWorkspacesService.addProject(i.project), {
            kind: "local",
            target: mN(i.project),
            projectName: n.projectName
          };
        }
        dispose() {
          for (const t of this._draftResolutions.values()) t.abortController.abort();
          this._draftResolutions.clear(), this._analytics.clearAll(), super.dispose();
        }
      }, JHs = Ae([F(0, Ql), F(1, Zr), F(2, ts), F(3, Fv), F(4, Pr), F(5, S7), F(6, a_), F(7, ob), F(8, LP), F(9, SU), F(10, oa), F(11, Om), F(12, el), F(13, eb), F(14, Y_)], JHs), Cn(Yin, JHs, 1, 1);
    }
  });
function YVT(t) {
  const e = new Map(),
    n = [];
  for (const i of t) {
    const r = i.displayName.trim().toLowerCase(),
      s = e.get(r);
    if (!s) {
      const o = n.length;
      n.push(i), e.set(r, {
        index: o,
        entry: i
      });
      continue;
    }
    i.isRepoGroup && !s.entry.isRepoGroup && (n[s.index] = i, e.set(r, {
      index: s.index,
      entry: i
    }));
  }
  return n;
}
var XVT = L({
  "project-switch-display-name-dedupe.js"() {
    "use strict";

    E();
  }
});
import { useCallback as OXe, useEffect as V7n, useLayoutEffect as QVT, useMemo as xDt, useRef as ZVT, useState as BY_ } from "./react-runtime/react/esm-index-production.js";
function JVT(t) {
  switch (t.kind) {
    case "cloudReady":
      return "existing_namespace";
    case "noNamespace":
      return t.canProvisionJitNamespace ? "jit_namespace" : "onboarding_required";
    case "originUnavailable":
      return t.reason === "planWithoutOrigin" || t.reason === "storageDisabled" ? "local_only" : "onboarding_required";
    case "hidden":
    case "loading":
      return;
  }
}
function UY_(t) {
  if (ru(t)) {
    const [n, ...i] = t.repoUrls ?? [];
    return n === void 0 ? void 0 : VG({
      type: "repo",
      repoUrls: [n, ...i]
    });
  }
  const e = hut(t);
  return e.type === "repo" ? VG(e) : void 0;
}
function eKT(t, e) {
  const n = new Map(),
    i = (r, s) => {
      const o = VG(r);
      n.has(o) || n.set(o, {
        group: r,
        displayName: XLC({
          repoGroup: r,
          target: s
        }),
        fallbackTarget: s
      });
    };
  for (const r of t) lS(r) && i(dut(r), mN(r));
  for (const r of e) i(hut(r), {
    ...r,
    startTargetSelection: "repos"
  });
  return n;
}
function tKT(t) {
  return t.pendingNewProjectRuntime === "cloud" ? tce(pKe()) : t.selectedTarget ? tce(t.selectedTarget) : {
    type: "existing",
    environment: t.homeWorkspaceIdentifier
  };
}