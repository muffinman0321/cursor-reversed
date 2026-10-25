E(), TP(), Faf(), _a(), Ef(), Szt(), TE(), Su(), Bsi(), qgn(), ju(), Mu(), Lu(), _i(), D1(), Gd(), PLk(), fVt(), Nss(), uAn(), HLk(), fV(), pAn(), yVt(), XLk(), JLk(), Su(), fW(), rOk(), Hu(), og(), qu(), qn(), Ns(), bi(), qt(), Ve(), hu(), sp(), Kg(), pf(), Sn(), Xn(), fo(), fs(), mAn(), Tul(), mp(), ta(), ds(), Bbe(), Cxi(), Un(), kt(), Gs(), kc(), ym(), S_(), au(), gze(), Wpe(), zat(), ba(), ur(), er(), jm(), rRn(), g_(), rp(), uat(), HD(), Ja(), JVt(), bs(), sh(), Rs(), s_(), xls(), x2(), nhl(), rhl(), lAn(), WPe(), wgl(), C$(), ZPe(), Vg(), FB(), ATt(), Hl(), e7(), Mgl(), Zus(), TRn(), j1(), gL(), v4e(), KI(), LKt(), hbe(), ut0(), aRi(), xV(), pPn(), Y2i(), MO(), S$(), ful(), _p0(), zhs(), $Et(), jc(), kie(), Ss(), bd(), fT(), RJ(), qf(), hle(), wat(), bp0(), rKt(), R7f(), Pms(), D7f(), Sp0(), Dms(), FO(), nS(), fkl(), xlt(), Hbl(), nm0(), am0(), um0(), R8f(), Em0(), IM(), BT(), WEt(), Im0(), wr(), y_(), zd(), Bh(), TFe(), Am0(), vb(), Hze(), Lm0(), iKt(), Ug(), Nkl(), Alt(), Zms(), OYt(), cVe(), rf0(), BUf(), pfs(), kf0(), yjf(), wf0(), NUf(), xf0(), Pf0(), dTe(), Q4e(), Bf0(), O2n(), s2i(), Uf0(), Hf0(), XKt(), zus(), xml(), KPe(), AEt(), zf0(), nKt(), W2i(), cPn(), jss(), Xf0(), h0l(), S0l(), VRn(), sAi(), Eds(), Eie(), eme(), $g0(), P$f(), yUf(), Qpe(), O$f(), E0l(), j$f(), zg0(), Vg0(), N0l(), av0(), Qpe(), w2n(), nwl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), iwl = t => {
        throw TypeError(t);
      }, Aw = (t, e) => (n, i) => e(n, i, t), rwl = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && iwl("Object expected");
          var i, r;
          n && (i = e[nwl("asyncDispose")]), i === void 0 && (i = e[nwl("dispose")], n && (r = i)), typeof i != "function" && iwl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, swl = (t, e, n) => {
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
      }, $Hf = {
        load: () => Promise.reject(new Error("An agent with no repository has no workspace for plan files")),
        workspace: new W4(void 0)
      }, HHf = 3e4, $fs = 1e4, WHf = 12e4, EIt = 2 * $fs, _Pi = "cloud_agent_list_stream_config", GHf = "glass", qHf = "use_list_page_tokens", zHf = "split_project_list", VHf = "exclude_archived_default", KHf = 3, YHf = 100, XHf = 900, QHf = {
        safety_poll_interval_ms: 6e4,
        inactivity_timeout_ms: 45e3,
        max_consecutive_failures: 5,
        reconnect_base_delay_ms: 1e3,
        reconnect_max_delay_ms: 6e4,
        reconcile_delay_ms: 1e3,
        membership_poll_interval_ms: 0,
        membership_safety_poll_interval_ms: 0
      }, ZHf = new Set(["membership_poll_interval_ms", "membership_safety_poll_interval_ms"]), JHf = 9e4, owl = 100, awl = 5, eWf = 3, tWf = 500, lwl = 6e4, nWf = 5e3, iWf = 6e4, rWf = 6e4, sWf = 250, cwl = 15e3, oWf = 100, aWf = 3, lWf = 500, cWf = 5e3, uWf = 15e3, dWf = 2e3, hWf = 6e4, pWf = 3e4, mWf = 3e4, bPi = 1e4, jYt = _lf, yPi = "cloudAgentRepository.serverPinnedBcIds", Hfs = "cloudAgentRepository.mcpAuthResolution", uwl = "Rejected: MCP authentication timed out", Wfs = 3, fWf = 24e3, gWf = 5 * 6e4, vWf = 10 * 6e4, _Wf = 30 * 6e4, SPi = 30, bWf = 3, yWf = 3, kPi = 2 * 6e4, dwl = 6e4, SWf = 64, Gfs = 32, wPi = "cloudAgentRepository.migratedPlanContent", hwl = 8e3, pwl = 15e3, kWf = 6e4, wWf = "cloud_agent_repair_stalled_pane", CWf = 15e3, TWf = 6e4, mwl = {
        idleTimeoutMs: 1e4,
        ceilingMs: 9e4
      }, EWf = 3e4, BC = gl("cloudAgentRepositoryService"), IWf = new Set(["textDelta", "thinkingDelta", "thinkingCompleted", "partialToolCall", "toolCallDelta", "toolCallStarted", "toolRequestsListed", "summaryStarted", "summary", "summaryCompleted", "responseComparison"]), fwl = "glass_cloud_awaiting_turn_start", gwl = new WeakMap(), vwl = "connect-scm-skip", xWf = "cloud-workspace-ready-hooks-released", AWf = {
        gitlab: tSr,
        bitbucket: nSr,
        azureDevops: cLo
      }, RWf = 6e4, PWf = 1e3, _wl = {
        userDecision: void 0,
        status: void 0
      }, MWf = "No sign-in link is available for this MCP server", DWf = class {
        constructor(t) {
          this.askQuestionQueryIds = new Map(), this.pendingApprovals = new Map(), this.pendingApprovalsSnapshot = [], this.settledApprovalIds = new Set(), this.mcpAuthQueryIds = new Map(), this.mcpAuthSubmitsInFlight = new Set(), this.mcpAuthSweptQueryIds = new Map(), this.mcpAuthRowSawPendingToolCallIds = new Set(), this.mcpAuthQueryInstalledAtMs = new Map(), this.mcpAuthAbortControllers = new Map(), this.connectScmAbortControllers = new Map(), this.pendingWorkspaceLoadRejectors = new Map(), this.agentId = t;
        }
      }, NWf = {
        kind: "dispatching",
        hostLock: !0
      }, LWf = {
        kind: "noRepoEnvironment",
        environmentPublicId: void 0,
        primaryRepoUrl: "",
        repoUrls: [],
        repoConfig: void 0,
        environmentName: void 0
      }, OWf = new Set(["no_active_run", "workflow_not_running"]), FWf = 6e4, APn = class extends Error {
        constructor(t, e, n = !0, i) {
          super(t instanceof Error ? t.message : "Cloud agent submit failed"), this.originalError = t, this.optimisticHumanBubbleId = e, this.shouldRestoreSubmittedInput = n, this.optimisticStatusTransition = i, this.name = "CloudSubmitMessageError";
        }
      }, ywl = 500