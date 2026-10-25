var kqc = gl("windowAnalyticsService"),
  Jpt = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.instantiationService = t, this.outputService = e, this.loggerService = i, this.environmentService = r, this.eventQueue = [], this.analyticsOutputChannelLoaded = !1, this.backendClient = this._register(this.instantiationService.createInstance(gb, {
        service: fxn
      })), this.backendClient.createServer(), this.eagerFlushWatermark = jaI(n.checkFeatureGate("analytics_batch_coalesce_watermark", {
        disableExposureLog: !1
      }));
      const a = s.getWorkspace().id;
      if (this.analyticsOutputChannelId = HPe(Jpt.ANALYTICS_OUTPUT_CHANNEL_ID, a), n.checkFeatureGate("analytics_output_channel", {
        disableExposureLog: !1
      })) {
        Ui.as(cU.OutputChannels).registerChannel({
          id: this.analyticsOutputChannelId,
          label: "Analytics Events",
          log: !0,
          workspaceId: a
        }), this.analyticsOutputChannelLoaded = !0;
        const u = st.joinPath(this.getAnalyticsDirectory(), "events.jsonl");
        this.customAnalyticsLogger = this._register(this.loggerService.createLogger(u, {
          donotUseFormatters: !0,
          logLevel: "always"
        }));
      }
      this._register(new JE()).cancelAndSet(() => {
        this.flushAll();
      }, Jpt.FLUSH_INTERVAL_MS, Ut), this._register(o.onWillShutdown(c => {
        c.join(this.drainForShutdown(), {
          id: "join.windowAnalytics",
          label: "Flushing analytics events"
        });
      })), this._register({
        dispose: () => {
          this.analyticsOutputChannelLoaded && Ui.as(cU.OutputChannels).removeChannel(this.analyticsOutputChannelId);
        }
      });
    }
    setMachineClientContext(t) {
      this.machineClientContext = {
        ...(this.machineClientContext ?? {}),
        ...t
      };
    }
    getMachineClientContext() {
      return this.machineClientContext;
    }
    recordLocalEvent(t, e) {
      if (this.analyticsOutputChannelLoaded) {
        const n = new Date().toISOString().replace("T", " ").replace(/\.\d{3}Z$/, ""),
          i = Object.entries(e).map(([s, o]) => `${s}=${typeof o == "string" ? o : JSON.stringify(o)}`).join(" ");
        this.outputService.getChannel(this.analyticsOutputChannelId)?.append(`[${n}] ${t}: ${i}
`);
      }
      this.customAnalyticsLogger && this.customAnalyticsLogger.info(JSON.stringify({
        timestamp: new Date().toISOString(),
        event: t,
        data: e
      }));
    }
    enqueueEvent(t, e) {
      this.eventQueue.push({
        ...t,
        workspaceContext: e
      }), $aI(this.eventQueue.length, this.eagerFlushWatermark) && queueMicrotask(async () => {
        try {
          await this.flushAll();
        } catch (n) {
          console.error("Failed to flush analytics events:", n);
        }
      });
    }
    async flushAll() {
      if (this.customAnalyticsLogger?.flush(), this.eventQueue.length === 0) return;
      const t = this.eventQueue;
      this.eventQueue = [];
      try {
        const e = await this.backendClient.get(),
          n = this.getWindowFlushContext(),
          i = new Map(),
          r = t.filter(o => o.workspaceContext.shouldSendEventOnFlush(o.eventName)),
          s = await Promise.all(r.map(async o => {
            let a = i.get(o.workspaceContext);
            return a || (a = o.workspaceContext.resolveContextForFlush(n), i.set(o.workspaceContext, a)), new WJa({
              event: o.eventName,
              properties: _h.fromJson(o.eventData),
              timestamp: o.timestamp,
              messageId: o.messageId ?? rM(),
              context: await a
            });
          }));
        await e.batch({
          events: s
        });
      } catch (e) {
        console.error("Failed to flush analytics events:", e);
      }
    }
    drainForShutdown() {
      return this.eventQueue.length === 0 ? Promise.resolve() : Xd(this.flushAll(), Jpt.SHUTDOWN_FLUSH_TIMEOUT_MS).then(() => {});
    }
    getWindowFlushContext() {
      try {
        const t = this.instantiationService.invokeFunction(e => e.get(yi));
        return {
          kind: "withLayout",
          layout: YVe({
            isGlass: this.environmentService.isGlass ?? !1,
            storageService: t
          })
        };
      } catch {
        return {
          kind: "withoutLayout"
        };
      }
    }
    getAnalyticsDirectory() {
      const t = new Date().toISOString().split("T")[0];
      return st.joinPath(this.environmentService.tmpDir, "analytics", t);
    }
  };
Jpt.ANALYTICS_OUTPUT_CHANNEL_ID = "analytics-events", Jpt.FLUSH_INTERVAL_MS = 6e4, Jpt.SHUTDOWN_FLUSH_TIMEOUT_MS = 500, Jpt = Ae([F(0, _n), F(1, KT), F(2, Pr), F(3, gA), F(4, cs), F(5, kr), F(6, Cp)], Jpt), Cn(kqc, Jpt, 1, 1), E(), aI(), Xn(), qt(), Ve(), ym(), Un(), Xi(), Zw(), g_(), Ss(), Rs(), ao(), E();
var HaI = ["onboarding."];
function l2b(t) {
  return HaI.some(e => t.startsWith(e));
}
j1();
function wqc(t, e) {
  return !t || e !== uu.UNSPECIFIED && e !== uu.NO_STORAGE;
}
var Cqc = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.windowAnalyticsService = t, this.cursorAuthenticationService = e, this.logService = n, this.gitContextService = r, this._onEvent = this._register(new Ze()), this.onEvent = this._onEvent.event, (!i.isGlass || i.glassWorkspaceRole === "rootWorkspace") && (this._register(this.cursorAuthenticationService.onDidAuthFlowStarted(l => {
      this.trackEvent("app.auth_flow_started", l), this.flushAuthFlowEvent("app.auth_flow_started");
    })), this._register(this.cursorAuthenticationService.onDidAuthFlowCompleted(l => {
      this.trackEvent("app.auth_flow_completed", l), this.flushAuthFlowEvent("app.auth_flow_completed");
    })));
    let o = !1;
    const a = () => {
      o || wqc(Rl.localMode, this.cursorAuthenticationService.granularPrivacyModeRawEnum()) && (o = !0, this.getGitAttributes().then(l => {
        const c = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
        wqc(Rl.localMode, c) && this.trackEvent("client.git_telemetry_started", l ?? {});
      }));
    };
    a(), Rl.localMode && !o && (this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => a())), this.cursorAuthenticationService.waitForTeamPrivacyModeFetched().then(a, () => {}));
  }
  flushAuthFlowEvent(t) {
    this.flushAll().catch(e => {
      this.logService.error(`Failed to flush ${t} analytics event:`, e);
    });
  }
  async getGitAttributes() {
    try {
      if ((await Xd(this.gitContextService.waitForGitContextProvider().then(() => !0), 3e4)) !== !0 || !this.gitContextService.hasGitContextProvider()) return;
      const e = await this.gitContextService.getGitTelemetryAttributes();
      return {
        git_branch: e?.gitBranch ?? void 0,
        git_commit: e?.gitCommit ?? void 0,
        git_repo_name: e?.repoName ?? void 0,
        git_repo_owner: e?.repoOwner ?? void 0,
        git_primary_branch: e?.primaryBranch ?? void 0
      };
    } catch (t) {
      console.warn("Failed to get git telemetry attributes:", t);
      return;
    }
  }
  setClientContext(t) {
    const {
        os: e,
        arch: n,
        osVersion: i,
        version: r,
        ...s
      } = t.client,
      o = {
        os: e,
        arch: n,
        osVersion: i,
        version: r
      },
      a = Object.values(o).some(l => l !== void 0);
    a && this.windowAnalyticsService.setMachineClientContext(o), this.clientContext = {
      client: {
        ...(this.clientContext?.client ?? {}),
        ...s,
        ...(a ? o : {})
      }
    };
  }
  trackEvent(t, e, ...n) {
    const i = n[0],
      r = {
        ...e
      },
      s = i?.privateProperties ? {
        ...i.privateProperties
      } : void 0;
    for (const l in r) r[l] === void 0 && delete r[l];
    if (s) for (const l in s) s[l] === void 0 && delete s[l];
    const o = s ? {
      ...r,
      ...s
    } : r;
    if (this.windowAnalyticsService.recordLocalEvent(t, o ?? {}), Pke({
      category: "event",
      message: t,
      data: r || void 0
    }), Object.keys(r ?? {}).filter(l => s?.[l] !== void 0).length > 0) {
      console.warn(`[track] event ${t} has private data that is not allowed to be sent to the backend`);
      return;
    }
    !this.analyticsEnabled() && !l2b(t) || (this.windowAnalyticsService.enqueueEvent({
      eventName: t,
      eventData: r || {},
      timestamp: BigInt(Date.now()),
      messageId: rM()
    }, this), this._onEvent.fire({
      eventName: t,
      eventData: o,
      timestamp: BigInt(Date.now())
    }));
  }
  trackRawEvent(t, e, n) {
    const i = {
      ...e
    };
    for (const r in i) i[r] === void 0 && delete i[r];
    this.windowAnalyticsService.recordLocalEvent(t, i), Pke({
      category: "event",
      message: t,
      data: i
    }), !(!this.analyticsEnabled() && !l2b(t)) && (this.windowAnalyticsService.enqueueEvent({
      eventName: t,
      eventData: i,
      timestamp: BigInt(Date.now()),
      messageId: n?.messageId ?? rM()
    }, this), this._onEvent.fire({
      eventName: t,
      eventData: i,
      timestamp: BigInt(Date.now())
    }));
  }
  async flushAll() {
    return this.windowAnalyticsService.flushAll();
  }
  async resolveContextForFlush(t) {
    const e = this.windowAnalyticsService.getMachineClientContext(),
      n = this.clientContext !== void 0,
      i = e !== void 0;
    if (!n && !i && t.kind === "withoutLayout") return;
    let r = n || i ? {
      client: {
        ...(e ?? {}),
        ...(this.clientContext?.client ?? {})
      }
    } : void 0;
    return t.kind === "withLayout" && (r = {
      client: {
        ...r?.client,
        layout: t.layout
      }
    }), r;
  }
  shouldSendEventOnFlush(t) {
    return !!wqc(Rl.localMode, this.cursorAuthenticationService.granularPrivacyModeRawEnum()) || t !== "client.git_telemetry_started";
  }
  analyticsEnabled() {
    return !0;
  }
  gitTelemetryAllowedInAnalytics() {
    return this.privacyModeAllowsGitTelemetryInAnalytics();
  }
  privacyModeAllowsGitTelemetryInAnalytics() {
    const t = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
    switch (t) {
      case uu.USAGE_DATA_TRAINING_ALLOWED:
      case uu.USAGE_CODEBASE_TRAINING_ALLOWED:
      case uu.NO_TRAINING:
        return !0;
      case uu.NO_STORAGE:
      case uu.UNSPECIFIED:
        return !1;
      default:
        {
          const e = t;
          throw new Error(`Unknown privacy mode: ${t}`);
        }
    }
  }
};
Cqc = Ae([F(0, kqc), F(1, ts), F(2, Ni), F(3, cs), F(4, ob)], Cqc), Cn(Zr, Cqc, 0), Vhs(), E(), Ve(), sa(), To(), Vhs();
var Tqc = class extends at {
  constructor(t) {
    super(), this.conversationClassificationService = t;
  }
};
Tqc = Ae([F(0, a2i)], Tqc), Ui.as(gf.Workbench).registerWorkbenchContribution(Tqc, 3), E(), ss(), A_(), hb(), Gs(), Gu(), Ss(), Gl(), Rw(), bs(), aN(), wr(), j1(), mYt(), Lt();
async function c2b(t, e, n, i, r, s, o) {
  const a = r.tabLinesAdded + r.tabLinesDeleted + r.composerLinesAdded + r.composerLinesDeleted,
    l = r.linesAdded + r.linesDeleted,
    c = r.aiPercentage,
    u = t.getChannel("aiCodeTracking");
  if (u) {
    const d = `Commit Scoring Result: ${i}
${"=".repeat(60)}
Total Lines: ${l} (${r.linesAdded} added, ${r.linesDeleted} deleted)
AI-Generated Lines: ${a} (${c}%)
  - Tab: ${r.tabLinesAdded + r.tabLinesDeleted} (${r.tabLinesAdded} added, ${r.tabLinesDeleted} deleted)
  - Composer: ${r.composerLinesAdded + r.composerLinesDeleted} (${r.composerLinesAdded} added, ${r.composerLinesDeleted} deleted)
Reported to Analytics: ${s ? "Yes" : "No"}
${"=".repeat(60)}

`;
    u.append(d), await t.showChannel("aiCodeTracking", !0);
  }
}
var WaI = class extends ln {
    constructor() {
      super({
        id: "developer.aiCodeTracking.scoreCommit",
        title: {
          value: "Score Commit SHA for AI Content",
          original: "Score Commit SHA for AI Content"
        },
        f1: !0,
        precondition: ch,
        category: {
          value: "AI Tracking",
          original: "AI Tracking"
        }
      });
    }
    async run(t) {
      const e = t.get(Pl),
        n = t.get($r),
        i = t.get(sbe),
        r = t.get(KT),
        s = t.get(kr),
        o = t.get(Jze),
        a = t.get(Pr),
        l = s.getWorkspace().folders.map(c => c.uri.fsPath);
      return new Promise(c => {
        const u = e.createInputBox();
        u.title = "Score Commit for AI Content", u.placeholder = "Enter commit hash (e.g., abc123...)", u.prompt = "Enter the commit hash you want to analyze for AI-generated content", u.onDidAccept(async () => {
          const d = u.value.trim();
          if (u.hide(), !d) {
            n.notify({
              severity: ii.Info,
              message: "No commit hash entered."
            }), c();
            return;
          }
          let h;
          try {
            const f = await o.discoverRepos(l);
            if (f.length > 1) {
              const g = f.map(b => ({
                  label: Yu(b),
                  description: b,
                  repoRoot: b
                })),
                _ = await e.pick(g, {
                  placeHolder: "Select repository",
                  title: "Score Commit for AI Content"
                });
              if (_ === void 0) {
                c();
                return;
              }
              h = _.repoRoot;
            } else f.length === 1 && (h = f[0]);
          } catch (f) {
            console.error("[AiCodeTracking] Error getting repos:", f);
          }
          const p = await e.pick([{
            label: "No",
            value: !1
          }, {
            label: "Yes",
            value: !0
          }], {
            placeHolder: "Report metrics to analytics?",
            title: "Score Commit for AI Content"
          });
          if (p === void 0) {
            c();
            return;
          }
          try {
            n.notify({
              severity: ii.Info,
              message: `Scoring commit ${d}...`
            });
            const f = await i.scoreCommit(d, {
              force: !0,
              report: p.value,
              repoRoot: h
            });
            console.log("[AiCodeTracking] Commit scoring result:", {
              commitHash: d,
              ...f
            });
            const g = f.tabLinesAdded + f.tabLinesDeleted + f.composerLinesAdded + f.composerLinesDeleted,
              _ = f.linesAdded + f.linesDeleted,
              b = f.aiPercentage;
            await c2b(r, o, a, d, f, p.value, h), n.notify({
              severity: ii.Info,
              message: `Commit scored! AI: ${b}% (${g}/${_} lines). Check output channel for details.`
            });
          } catch (f) {
            console.error("[AiCodeTracking] Error scoring commit:", f);
            const g = r.getChannel("aiCodeTracking");
            if (g) {
              const _ = `Error Scoring Commit: ${d}
${"=".repeat(60)}
Error: ${f instanceof Error ? f.message : String(f)}
${"=".repeat(60)}

`;
              g.append(_), await r.showChannel("aiCodeTracking", !0);
            }
            n.notify({
              severity: ii.Error,
              message: `Error scoring commit: ${f instanceof Error ? f.message : String(f)}`
            });
          } finally {
            c();
          }
        }), u.onDidHide(() => {
          c();
        }), u.show();
      });
    }
  },
  GaI = class extends ln {
    constructor() {
      super({
        id: "developer.aiCodeTracking.revealPaths",
        title: {
          value: "Reveal AI Code Tracking Paths",
          original: "Reveal AI Code Tracking Paths"
        },
        f1: !0,
        precondition: ch,
        category: {
          value: "AI Tracking",
          original: "AI Tracking"
        }
      });
    }
    async run(t) {
      const e = t.get(oy),
        n = t.get($r),
        i = t.get(O0),
        r = t.get(KT);
      try {
        const s = i.currentProfile.globalStorageHome,
          o = MT(s.fsPath, "state.vscdb"),
          a = r.getChannel("aiCodeTracking");
        if (a) {
          const l = `AI Code Tracking Paths
${"=".repeat(50)}

cursorDiskKV Database:
${o}

Database Details:
  Table: cursorDiskKV
  Key Prefixes:
    - ai_hashes.<yyyy-mm-dd> (for hash backups)
    - ai_accepted_diffs.<yyyy-mm-dd>.<diffKey> (for accepted diffs)
${"=".repeat(50)}

`;
          a.append(l), await r.showChannel("aiCodeTracking", !0), n.notify({
            severity: ii.Info,
            message: "AI Code Tracking paths have been written to the output channel."
          });
        } else n.notify({
          severity: ii.Warning,
          message: "Output channel not available. Paths: cursorDiskKV=" + o
        });
      } catch (s) {
        console.error("[AiCodeTracking] Error revealing paths:", s), n.notify({
          severity: ii.Error,
          message: `Error revealing paths: ${s instanceof Error ? s.message : String(s)}`
        });
      }
    }
  },
  qaI = class extends ln {
    constructor() {
      super({
        id: "developer.aiCodeTracking.scoreCommitInternal",
        title: {
          value: D(4773, null),
          original: "[Debug] Score Commit for AI Content"
        },
        f1: !1,
        precondition: ch,
        menu: [{
          id: Nt.SCMHistoryItemContext,
          group: "1_ai",
          order: 1,
          when: ch
        }]
      });
    }
    async run(t, ...e) {
      const n = t.get(sbe),
        i = t.get($r),
        r = t.get(KT),
        s = t.get(ob),
        o = t.get(Jze),
        a = t.get(Pr);
      if (e.length >= 2 && e[0] && typeof e[0] == "object" && "rootUri" in e[0] && "id" in e[0]) {
        const d = e[0],
          h = e.slice(1);
        if (!h || h.length === 0) return;
        const f = h[0]?.id,
          g = d?.rootUri?.fsPath;
        if (!f || typeof f != "string") {
          i.notify({
            severity: ii.Warning,
            message: "No commit hash available for this history item."
          });
          return;
        }
        if (!g || typeof g != "string") {
          i.notify({
            severity: ii.Warning,
            message: "No repository root found for this commit."
          });
          return;
        }
        try {
          i.notify({
            severity: ii.Info,
            message: `Scoring commit ${f.substring(0, 8)}...`
          });
          const _ = await n.scoreCommit(f, {
              force: !0,
              report: !0,
              repoRoot: g
            }),
            b = _.tabLinesAdded + _.tabLinesDeleted + _.composerLinesAdded + _.composerLinesDeleted,
            y = _.linesAdded + _.linesDeleted;
          await c2b(r, o, a, f, _, !0, g), i.notify({
            severity: ii.Info,
            message: `Successfully scored commit ${f.substring(0, 8)}. AI: ${_.aiPercentage}% (${b}/${y} lines). Check output channel for details.`
          });
        } catch (_) {
          console.error(`[AiCodeTracking] Error scoring commit ${f}:`, _);
          const b = r.getChannel("aiCodeTracking");
          if (b) {
            const y = `Error Scoring Commit: ${f}
${"=".repeat(60)}
Error: ${_ instanceof Error ? _.message : String(_)}
${"=".repeat(60)}

`;
            b.append(y), await r.showChannel("aiCodeTracking", !0);
          }
          i.notify({
            severity: ii.Error,
            message: `Error scoring commit: ${_ instanceof Error ? _.message : String(_)}`
          });
        }
        return;
      }
      const l = e[0],
        c = e[1],
        u = e[2];
      if (!l || typeof l != "string") {
        console.warn("[AiCodeTracking] scoreCommitInternal called without valid commit hash");
        return;
      }
      try {
        await n.scoreCommit(l, {
          force: u?.force ?? !1,
          report: u?.report ?? !0,
          repoRoot: c
        });
      } catch (d) {
        console.error(`[AiCodeTracking] Error scoring commit ${l}:`, d);
      }
    }
  },
  zaI = class extends ln {
    constructor() {
      super({
        id: "developer.aiCodeTracking.scoreMultipleCommits",
        title: {
          value: "Score Recent Commits",
          original: "Score Recent Commits"
        },
        f1: !0,
        precondition: ch,
        category: {
          value: "AI Tracking",
          original: "AI Tracking"
        }
      });
    }
    async run(t) {
      const e = t.get(Pl),
        n = t.get($r),
        i = t.get(sbe),
        r = t.get(KT),
        s = t.get(kr),
        o = t.get(ob),
        a = t.get(Jze),
        l = s.getWorkspace().folders.map(c => c.uri.fsPath);
      try {
        const c = await a.discoverRepos(l);
        if (c.length === 0) {
          n.notify({
            severity: ii.Warning,
            message: "No repositories found."
          });
          return;
        }
        let u;
        if (c.length === 1) u = c;else {
          const y = c.map(k => {
              const w = k.replace(/[\\/]+$/, "").replace(/\\/g, "/"),
                T = l.some(I => {
                  const A = I.replace(/[\\/]+$/, "").replace(/\\/g, "/");
                  return A === w || A.startsWith(w + "/");
                });
              return {
                label: Yu(k),
                description: k,
                repoRoot: k,
                picked: T
              };
            }),
            S = await e.pick(y, {
              placeHolder: "Select repositories (use space to select multiple)",
              title: "Recent commits - Select Repositories",
              canPickMany: !0
            });
          if (!S || S.length === 0) return;
          u = S.map(k => k.repoRoot);
        }
        let d;
        try {
          d = await o.getGitUser();
        } catch (y) {
          console.error("[AiCodeTracking] Error getting git user:", y);
        }
        const h = [];
        for (const y of u) try {
          const S = ["log", "--format=%H|%s|%ct", "-n", "5"];
          d && S.push("--author", d);
          const k = await o.executeGitCommand(y, S);
          if (k && k.trim()) {
            const w = Yu(y),
              T = k.trim().split(`
`).filter(I => I.length > 0);
            for (const I of T) {
              if (!I) continue;
              const A = I.split("|"),
                P = A[0],
                M = A.slice(1, -1).join("|"),
                N = A[A.length - 1];
              if (!P) continue;
              let O = 0,
                U = 0;
              try {
                const K = await o.executeGitCommand(y, ["show", "--shortstat", "--format=", P]),
                  G = K.match(/(\d+)\s+insertions?\(\+\)/),
                  Y = K.match(/(\d+)\s+deletions?\(-\)/);
                G && (O = parseInt(G[1], 10) || 0), Y && (U = parseInt(Y[1], 10) || 0);
              } catch (K) {
                console.warn(`[AiCodeTracking] Could not get stats for commit ${P}:`, K);
              }
              const $ = (N ? new Date(parseInt(N, 10) * 1e3) : new Date()).toLocaleString(void 0, {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit"
                }),
                H = P.substring(0, 8),
                W = M.length > 50 ? M.substring(0, 47) + "..." : M,
                z = O > 0 || U > 0 ? `+${O} -${U} \u2022 ${$}` : $;
              h.push({
                label: `${H} - ${W}`,
                description: `${w} \u2022 ${z}`,
                detail: M,
                commitHash: P,
                repoRoot: y,
                repoName: w,
                picked: !0
              });
            }
          }
        } catch (S) {
          console.error(`[AiCodeTracking] Error getting commits from ${y}:`, S), n.notify({
            severity: ii.Warning,
            message: `Failed to get commits from ${Yu(y)}: ${S instanceof Error ? S.message : String(S)}`
          });
        }
        if (h.length === 0) {
          n.notify({
            severity: ii.Info,
            message: "No recent commits found in selected repositories."
          });
          return;
        }
        const p = await e.pick(h, {
          placeHolder: "Select commits to score (use space to select/deselect)",
          title: "Recent commits - Select Commits",
          canPickMany: !0
        });
        if (!p || p.length === 0) return;
        const f = await e.pick([{
          label: "No",
          value: !1
        }, {
          label: "Yes",
          value: !0
        }], {
          placeHolder: "Report metrics to analytics?",
          title: "Recent commits"
        });
        if (f === void 0) return;
        n.notify({
          severity: ii.Info,
          message: `Scoring ${p.length} commits...`
        });
        const g = [];
        for (const y of p) try {
          const S = await i.scoreCommit(y.commitHash, {
            force: !0,
            report: f.value,
            repoRoot: y.repoRoot
          });
          g.push({
            ...S,
            commitHash: y.commitHash,
            commitMessage: y.detail,
            repoName: y.repoName,
            success: !0
          });
        } catch (S) {
          console.error(`[AiCodeTracking] Error scoring commit ${y.commitHash}:`, S), g.push({
            commitHash: y.commitHash,
            commitMessage: y.detail,
            repoName: y.repoName,
            success: !1,
            error: S instanceof Error ? S.message : String(S)
          });
        }
        const _ = r.getChannel("aiCodeTracking");
        if (_) {
          const y = g.filter(w => w.success),
            S = g.filter(w => !w.success);
          let k = `Bulk Commit Scoring Results (${p.length} commits selected)
${"=".repeat(60)}
Summary:
  Successful: ${y.length}
  Failed: ${S.length}
`;
          if (y.length > 0) {
            const w = y.reduce((I, A) => I + (A.tabLinesAdded || 0) + (A.tabLinesDeleted || 0) + (A.composerLinesAdded || 0) + (A.composerLinesDeleted || 0), 0),
              T = y.reduce((I, A) => I + (A.linesAdded || 0) + (A.linesDeleted || 0), 0);
            k += `  Total Lines: ${T} (${y.reduce((I, A) => I + (A.linesAdded || 0), 0)} added, ${y.reduce((I, A) => I + (A.linesDeleted || 0), 0)} deleted)
  AI-Generated Lines: ${w}
`;
          }
          k += `  Reported to Analytics: ${f.value ? "Yes" : "No"}
${"=".repeat(60)}

Per-Commit Breakdown:
${"-".repeat(60)}
`, g.forEach((w, T) => {
            if (k += `Commit ${T + 1}: ${w.commitHash.substring(0, 8)}
`, w.repoName && (k += `  Repo: ${w.repoName}
`), w.commitMessage) {
              const I = w.commitMessage.length > 60 ? w.commitMessage.substring(0, 57) + "..." : w.commitMessage;
              k += `  Message: ${I}
`;
            }
            if (w.success) {
              const I = (w.tabLinesAdded || 0) + (w.tabLinesDeleted || 0) + (w.composerLinesAdded || 0) + (w.composerLinesDeleted || 0),
                A = (w.linesAdded || 0) + (w.linesDeleted || 0);
              k += `  Status: Success
`, k += `  Total Lines: ${A} (${w.linesAdded || 0} added, ${w.linesDeleted || 0} deleted)
`, k += `  AI-Generated: ${I} (${w.aiPercentage || "0"}%)
`, k += `    - Tab: ${(w.tabLinesAdded || 0) + (w.tabLinesDeleted || 0)} (${w.tabLinesAdded || 0} added, ${w.tabLinesDeleted || 0} deleted)
`, k += `    - Composer: ${(w.composerLinesAdded || 0) + (w.composerLinesDeleted || 0)} (${w.composerLinesAdded || 0} added, ${w.composerLinesDeleted || 0} deleted)
`;
            } else k += `  Status: Failed
`, k += `  Error: ${w.error || "Unknown error"}
`;
            k += `
`;
          }), k += `${"=".repeat(60)}

`, _.append(k), await r.showChannel("aiCodeTracking", !0);
        }
        const b = g.filter(y => y.success).length;
        if (b === 0) n.notify({
          severity: ii.Error,
          message: `Failed to score all ${p.length} commits. Check output channel for details.`
        });else if (b < p.length) n.notify({
          severity: ii.Warning,
          message: `Scored ${b} of ${p.length} commits. Check output channel for details.`
        });else {
          const y = g.filter(w => w.success),
            S = y.reduce((w, T) => w + (T.tabLinesAdded || 0) + (T.tabLinesDeleted || 0) + (T.composerLinesAdded || 0) + (T.composerLinesDeleted || 0), 0),
            k = y.reduce((w, T) => w + (T.linesAdded || 0) + (T.linesDeleted || 0), 0);
          n.notify({
            severity: ii.Info,
            message: `Scored ${b} commits! (${S}/${k} AI lines). Check output channel for details.`
          });
        }
      } catch (c) {
        console.error("[AiCodeTracking] Error in bulk commit scoring:", c);
        const u = r.getChannel("aiCodeTracking");
        if (u) {
          const d = `Error in Bulk Commit Scoring
${"=".repeat(60)}
Error: ${c instanceof Error ? c.message : String(c)}
${"=".repeat(60)}

`;
          u.append(d), await r.showChannel("aiCodeTracking", !0);
        }
        n.notify({
          severity: ii.Error,
          message: `Error scoring commits: ${c instanceof Error ? c.message : String(c)}`
        });
      }
    }
  },
  R8e,
  VaI = class extends ln {
    constructor() {
      super({
        id: "developer.analytics.startEventCollection",
        title: {
          value: "Start Analytics Event Collection",
          original: "Start Analytics Event Collection"
        },
        f1: !1,
        precondition: ch
      });
    }
    async run(t) {
      const e = t.get(Zr);
      return R8e?.disposable && R8e.disposable.dispose(), R8e = {
        events: [],
        disposable: e.onEvent(n => {
          R8e?.events.push({
            eventName: n.eventName,
            eventData: n.eventData,
            timestamp: Number(n.timestamp)
          });
        })
      }, !0;
    }
  },
  KaI = class extends ln {
    constructor() {
      super({
        id: "developer.analytics.stopEventCollection",
        title: {
          value: "Stop Analytics Event Collection",
          original: "Stop Analytics Event Collection"
        },
        f1: !1,
        precondition: ch
      });
    }
    async run(t) {
      R8e?.disposable && (R8e.disposable.dispose(), R8e.disposable = void 0);
    }
  },
  YaI = class extends ln {
    constructor() {
      super({
        id: "developer.analytics.getCollectedEvents",
        title: {
          value: "Get Collected Analytics Events",
          original: "Get Collected Analytics Events"
        },
        f1: !1,
        precondition: ch
      });
    }
    async run(t) {
      return R8e?.events ?? [];
    }
  },
  XaI = class extends ln {
    constructor() {
      super({
        id: "developer.analytics.clearCollectedEvents",
        title: {
          value: "Clear Collected Analytics Events",
          original: "Clear Collected Analytics Events"
        },
        f1: !1,
        precondition: ch
      });
    }
    async run(t) {
      R8e && (R8e.events = []);
    }
  },
  QaI = class extends ln {
    constructor() {
      super({
        id: "developer.analytics.getFilteredEvents",
        title: {
          value: "Get Filtered Analytics Events",
          original: "Get Filtered Analytics Events"
        },
        f1: !1,
        precondition: ch
      });
    }
    async run(t, e) {
      const n = R8e?.events ?? [];
      return e ? n.filter(i => !(e.eventName && i.eventName !== e.eventName || e.eventNamePrefix && !i.eventName.startsWith(e.eventNamePrefix))) : n;
    }
  },
  ZaI = class extends ln {
    constructor() {
      super({
        id: "developer.aiCodeTracking.scoreCommitWithDetails",
        title: {
          value: D(4774, null),
          original: "[Debug] Score Commit with Details"
        },
        f1: !1,
        precondition: ch
      });
    }
    async run(t, ...e) {
      const n = t.get(sbe),
        i = e[0],
        r = e[1],
        s = e[2];
      if (!i || typeof i != "string") throw new Error("Commit hash is required");
      return await n.scoreCommitWithDetails(i, {
        force: s?.force ?? !1,
        report: s?.report ?? !1,
        repoRoot: r
      });
    }
  };
Ht(WaI), Ht(GaI), Ht(qaI), Ht(zaI), Ht(ZaI), Ht(VaI), Ht(KaI), Ht(YaI), Ht(XaI), Ht(QaI), E(), Ve(), ds(), ss(), sa(), Ss();
var emt = class extends at {
  constructor(t, e) {
    super(), this.commandService = t, this.analyticsService = e, this._register(this.commandService.onDidExecuteCommand(n => {
      this.handleCommandExecution(n.commandId);
    }));
  }
  handleCommandExecution(t) {
    const e = Gi.getCommand(t);
    if (!e?.source) return;
    const n = e.source.id;
    n === emt.CLAUDE_EXTENSION_ID && this.analyticsService.trackEvent("extension.ai_assistant.command_executed", {
      extension: "claude",
      commandId: t,
      extensionId: n
    }), n === emt.CODEX_EXTENSION_ID && this.analyticsService.trackEvent("extension.ai_assistant.command_executed", {
      extension: "codex",
      commandId: t,
      extensionId: n
    });
  }
};
emt.ID = "workbench.contrib.extensionCommandTracking", emt.CLAUDE_EXTENSION_ID = "Anthropic.claude-code", emt.CODEX_EXTENSION_ID = "openai.chatgpt", emt = Ae([F(0, sr), F(1, Zr)], emt), Wo(emt.ID, emt, Ho.Eventually), E(), ba(), Ve(), ds(), M0(), sa(), Ss(), $o(), ao(), id(), YT();