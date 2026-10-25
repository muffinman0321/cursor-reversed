I(), YD(), $mh(), Sc(), Np(), BFn(), E1(), Md(), GNn(), wGt(), Nu(), $u(), uu(), ti(), zy(), fm(), tc_(), bQi(), CQi(), FBn(), _c_(), Wbe(), bgh(), Gko(), xc_(), Mc_(), Md(), PG(), Oc_(), Rp(), qm(), Su(), Jt(), ro(), ii(), Ct(), we(), lc(), bu(), Ov(), Bv(), Qt(), gn(), Lr(), Wi(), NQi(), H1h(), A_(), eo(), wi(), bNe(), Her(), Mn(), nt(), tr(), lo(), hm(), Kw(), Xa(), K7e(), Jqt(), vEo(), xo(), Sn(), Vn(), em(), ezt(), fv(), Tp(), g7e(), FR(), Na(), j5n(), Ks(), Tu(), wo(), sE(), IEo(), H2(), OIo(), BIo(), _qt(), rEe(), TMo(), hz(), fEe(), If(), cB(), PVt(), rl(), h9(), OMo(), lir(), Ytr(), B0(), cE(), pNe(), SF(), Qzt(), ybe(), LA_(), GMo(), sae(), lYt(), Eor(), kZ(), dH(), zTo(), m9_(), KLo(), E6n(), eh(), nne(), ea(), Ul(), Cw(), fz(), Vw(), rae(), bqt(), g9_(), azt(), f9_(), _9_(), rjh(), y9_(), cjh(), pH(), N2(), hjh(), dYt(), ULo(), z9_(), Q9_(), t6_(), p6_(), g6_(), lL(), iT(), aae(), f6_(), di(), Dg(), Yw(), d0(), Aet(), _6_(), a9(), M6n(), C6_(), b1t(), L1(), A6_(), pFo(), gFo(), SVh(), Z4n(), n4_(), qVh(), k4_(), w4_(), T4_(), E4_(), WVh(), L4_(), F4_(), WTt(), tUn(), j4_(), MKt(), c4n(), V4_(), K4_(), O6n(), RMo(), RDh(), LNe(), Y9n(), Q4_(), _1t(), W4n(), sYt(), AQi(), nU_(), BFo(), zFo(), Kzt(), Ktr(), CDo(), f$e(), Dir(), zU_(), Lzh(), xVh(), lpe(), ZU_(), $zh(), t8_(), n8_(), i8_(), aKh(), v8_(), lpe(), _Kt(), C3o = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), T3o = e => {
        throw TypeError(e);
      }, XS = (e, t) => (n, i) => t(n, i, e), E3o = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && T3o("Object expected");
          var i, r;
          n && (i = t[C3o("asyncDispose")]), i === void 0 && (i = t[C3o("dispose")], n && (r = i)), typeof i != "function" && T3o("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, I3o = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, WKh = {
        load: () => Promise.reject(new Error("An agent with no repository has no workspace for plan files")),
        workspace: new v4(void 0)
      }, GKh = 3e4, xar = 1e4, jKh = 12e4, mrt = 2 * xar, cUn = "cloud_agent_list_stream_config", VKh = "glass", qKh = "use_list_page_tokens", zKh = "split_project_list", KKh = "exclude_archived_default", YKh = 3, XKh = 100, ZKh = 900, QKh = {
        safety_poll_interval_ms: 6e4,
        inactivity_timeout_ms: 45e3,
        max_consecutive_failures: 5,
        reconnect_base_delay_ms: 1e3,
        reconnect_max_delay_ms: 6e4,
        reconcile_delay_ms: 1e3,
        membership_poll_interval_ms: 0,
        membership_safety_poll_interval_ms: 0
      }, JKh = new Set(["membership_poll_interval_ms", "membership_safety_poll_interval_ms"]), eYh = 9e4, x3o = 100, A3o = 5, tYh = 3, nYh = 500, R3o = 6e4, iYh = 5e3, rYh = 6e4, sYh = 6e4, oYh = 250, M3o = 15e3, aYh = 100, cYh = 3, lYh = 500, uYh = 5e3, dYh = 15e3, hYh = 2e3, pYh = 6e4, mYh = 3e4, gYh = 3e4, lUn = 1e4, jTt = Sgh, uUn = "cloudAgentRepository.serverPinnedBcIds", Aar = "cloudAgentRepository.mcpAuthResolution", D3o = "Rejected: MCP authentication timed out", Rar = 3, fYh = 24e3, vYh = 5 * 6e4, _Yh = 10 * 6e4, bYh = 30 * 6e4, dUn = 30, yYh = 3, SYh = 3, hUn = 2 * 6e4, P3o = 6e4, kYh = 64, Mar = 32, pUn = "cloudAgentRepository.migratedPlanContent", L3o = 8e3, N3o = 15e3, wYh = 6e4, CYh = "cloud_agent_repair_stalled_pane", TYh = 15e3, EYh = 6e4, O3o = {
        idleTimeoutMs: 1e4,
        ceilingMs: 9e4
      }, IYh = 3e4, kz = Zu("cloudAgentRepositoryService"), xYh = new Set(["textDelta", "thinkingDelta", "thinkingCompleted", "partialToolCall", "toolCallDelta", "toolCallStarted", "toolRequestsListed", "summaryStarted", "summary", "summaryCompleted", "responseComparison"]), F3o = "glass_cloud_awaiting_turn_start", B3o = new WeakMap(), U3o = "connect-scm-skip", AYh = "cloud-workspace-ready-hooks-released", RYh = {
        gitlab: AEi,
        bitbucket: REi,
        azureDevops: kgs
      }, MYh = 6e4, DYh = 1e3, $3o = {
        userDecision: void 0,
        status: void 0
      }, PYh = "No sign-in link is available for this MCP server", LYh = class {
        constructor(e) {
          this.askQuestionQueryIds = new Map(), this.pendingApprovals = new Map(), this.pendingApprovalsSnapshot = [], this.settledApprovalIds = new Set(), this.mcpAuthQueryIds = new Map(), this.mcpAuthSubmitsInFlight = new Set(), this.mcpAuthSweptQueryIds = new Map(), this.mcpAuthRowSawPendingToolCallIds = new Set(), this.mcpAuthQueryInstalledAtMs = new Map(), this.mcpAuthAbortControllers = new Map(), this.connectScmAbortControllers = new Map(), this.pendingWorkspaceLoadRejectors = new Map(), this.agentId = e;
        }
      }, NYh = {
        kind: "dispatching",
        hostLock: !0
      }, OYh = {
        kind: "noRepoEnvironment",
        environmentPublicId: void 0,
        primaryRepoUrl: "",
        repoUrls: [],
        repoConfig: void 0,
        environmentName: void 0
      }, FYh = new Set(["no_active_run", "workflow_not_running"]), BYh = 6e4, IYt = class extends Error {
        constructor(e, t, n = !0, i) {
          super(e instanceof Error ? e.message : "Cloud agent submit failed"), this.originalError = e, this.optimisticHumanBubbleId = t, this.shouldRestoreSubmittedInput = n, this.optimisticStatusTransition = i, this.name = "CloudSubmitMessageError";
        }
      }, W3o = 500