var i_a = Zu("windowAnalyticsService"),
  IGe = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.instantiationService = e, this.outputService = t, this.loggerService = i, this.environmentService = r, this.eventQueue = [], this.analyticsOutputChannelLoaded = !1, this.backendClient = this._register(this.instantiationService.createInstance(fb, {
        service: wVt
      })), this.backendClient.createServer(), this.eagerFlushWatermark = dWS(n.checkFeatureGate("analytics_batch_coalesce_watermark", {
        disableExposureLog: !1
      }));
      const a = s.getWorkspace().id;
      if (this.analyticsOutputChannelId = Jbe(IGe.ANALYTICS_OUTPUT_CHANNEL_ID, a), n.checkFeatureGate("analytics_output_channel", {
        disableExposureLog: !1
      })) {
        yn.as(o9.OutputChannels).registerChannel({
          id: this.analyticsOutputChannelId,
          label: "Analytics Events",
          log: !0,
          workspaceId: a
        }), this.analyticsOutputChannelLoaded = !0;
        const u = Ae.joinPath(this.getAnalyticsDirectory(), "events.jsonl");
        this.customAnalyticsLogger = this._register(this.loggerService.createLogger(u, {
          donotUseFormatters: !0,
          logLevel: "always"
        }));
      }
      this._register(new CI()).cancelAndSet(() => {
        this.flushAll();
      }, IGe.FLUSH_INTERVAL_MS, rn), this._register(o.onWillShutdown(l => {
        l.join(this.drainForShutdown(), {
          id: "join.windowAnalytics",
          label: "Flushing analytics events"
        });
      })), this._register({
        dispose: () => {
          this.analyticsOutputChannelLoaded && yn.as(o9.OutputChannels).removeChannel(this.analyticsOutputChannelId);
        }
      });
    }
    setMachineClientContext(e) {
      this.machineClientContext = {
        ...(this.machineClientContext ?? {}),
        ...e
      };
    }
    getMachineClientContext() {
      return this.machineClientContext;
    }
    recordLocalEvent(e, t) {
      if (this.analyticsOutputChannelLoaded) {
        const n = new Date().toISOString().replace("T", " ").replace(/\.\d{3}Z$/, ""),
          i = Object.entries(t).map(([s, o]) => `${s}=${typeof o == "string" ? o : JSON.stringify(o)}`).join(" ");
        this.outputService.getChannel(this.analyticsOutputChannelId)?.append(`[${n}] ${e}: ${i}
`);
      }
      this.customAnalyticsLogger && this.customAnalyticsLogger.info(JSON.stringify({
        timestamp: new Date().toISOString(),
        event: e,
        data: t
      }));
    }
    enqueueEvent(e, t) {
      this.eventQueue.push({
        ...e,
        workspaceContext: t
      }), hWS(this.eventQueue.length, this.eagerFlushWatermark) && queueMicrotask(async () => {
        try {
          await this.flushAll();
        } catch (n) {
          console.error("Failed to flush analytics events:", n);
        }
      });
    }
    async flushAll() {
      if (this.customAnalyticsLogger?.flush(), this.eventQueue.length === 0) return;
      const e = this.eventQueue;
      this.eventQueue = [];
      try {
        const t = await this.backendClient.get(),
          n = this.getWindowFlushContext(),
          i = new Map(),
          r = e.filter(o => o.workspaceContext.shouldSendEventOnFlush(o.eventName)),
          s = await Promise.all(r.map(async o => {
            let a = i.get(o.workspaceContext);
            return a || (a = o.workspaceContext.resolveContextForFlush(n), i.set(o.workspaceContext, a)), new l_o({
              event: o.eventName,
              properties: rd.fromJson(o.eventData),
              timestamp: o.timestamp,
              messageId: o.messageId ?? gx(),
              context: await a
            });
          }));
        await t.batch({
          events: s
        });
      } catch (t) {
        console.error("Failed to flush analytics events:", t);
      }
    }
    drainForShutdown() {
      return this.eventQueue.length === 0 ? Promise.resolve() : op(this.flushAll(), IGe.SHUTDOWN_FLUSH_TIMEOUT_MS).then(() => {});
    }
    getWindowFlushContext() {
      try {
        const e = this.instantiationService.invokeFunction(t => t.get(_n));
        return {
          kind: "withLayout",
          layout: pOe({
            isGlass: this.environmentService.isGlass ?? !1,
            storageService: e
          })
        };
      } catch {
        return {
          kind: "withoutLayout"
        };
      }
    }
    getAnalyticsDirectory() {
      const e = new Date().toISOString().split("T")[0];
      return Ae.joinPath(this.environmentService.tmpDir, "analytics", e);
    }
  };
IGe.ANALYTICS_OUTPUT_CHANNEL_ID = "analytics-events", IGe.FLUSH_INTERVAL_MS = 6e4, IGe.SHUTDOWN_FLUSH_TIMEOUT_MS = 500, IGe = re([C(0, wt), C(1, Vk), C(2, zr), C(3, c1), C(4, nr), C(5, ei), C(6, Ed)], IGe), un(i_a, IGe, 1, 1), I(), $I(), gn(), Ct(), we(), hm(), Mn(), Xn(), Lk(), fv(), ea(), wo(), jr(), I();
var pWS = ["onboarding."];
function Tkm(e) {
  return pWS.some(t => e.startsWith(t));
}
B0();
function r_a(e, t) {
  return !e || t !== bl.UNSPECIFIED && t !== bl.NO_STORAGE;
}
var s_a = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.windowAnalyticsService = e, this.cursorAuthenticationService = t, this.logService = n, this.gitContextService = r, this._onEvent = this._register(new be()), this.onEvent = this._onEvent.event, (!i.isGlass || i.glassWorkspaceRole === "rootWorkspace") && (this._register(this.cursorAuthenticationService.onDidAuthFlowStarted(c => {
      this.trackEvent("app.auth_flow_started", c), this.flushAuthFlowEvent("app.auth_flow_started");
    })), this._register(this.cursorAuthenticationService.onDidAuthFlowCompleted(c => {
      this.trackEvent("app.auth_flow_completed", c), this.flushAuthFlowEvent("app.auth_flow_completed");
    })));
    let o = !1;
    const a = () => {
      o || r_a(Dc.localMode, this.cursorAuthenticationService.granularPrivacyModeRawEnum()) && (o = !0, this.getGitAttributes().then(c => {
        const l = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
        r_a(Dc.localMode, l) && this.trackEvent("client.git_telemetry_started", c ?? {});
      }));
    };
    a(), Dc.localMode && !o && (this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => a())), this.cursorAuthenticationService.waitForTeamPrivacyModeFetched().then(a, () => {}));
  }
  flushAuthFlowEvent(e) {
    this.flushAll().catch(t => {
      this.logService.error(`Failed to flush ${e} analytics event:`, t);
    });
  }
  async getGitAttributes() {
    try {
      if ((await op(this.gitContextService.waitForGitContextProvider().then(() => !0), 3e4)) !== !0 || !this.gitContextService.hasGitContextProvider()) return;
      const t = await this.gitContextService.getGitTelemetryAttributes();
      return {
        git_branch: t?.gitBranch ?? void 0,
        git_commit: t?.gitCommit ?? void 0,
        git_repo_name: t?.repoName ?? void 0,
        git_repo_owner: t?.repoOwner ?? void 0,
        git_primary_branch: t?.primaryBranch ?? void 0
      };
    } catch (e) {
      console.warn("Failed to get git telemetry attributes:", e);
      return;
    }
  }
  setClientContext(e) {
    const {
        os: t,
        arch: n,
        osVersion: i,
        version: r,
        ...s
      } = e.client,
      o = {
        os: t,
        arch: n,
        osVersion: i,
        version: r
      },
      a = Object.values(o).some(c => c !== void 0);
    a && this.windowAnalyticsService.setMachineClientContext(o), this.clientContext = {
      client: {
        ...(this.clientContext?.client ?? {}),
        ...s,
        ...(a ? o : {})
      }
    };
  }
  trackEvent(e, t, ...n) {
    const i = n[0],
      r = {
        ...t
      },
      s = i?.privateProperties ? {
        ...i.privateProperties
      } : void 0;
    for (const c in r) r[c] === void 0 && delete r[c];
    if (s) for (const c in s) s[c] === void 0 && delete s[c];
    const o = s ? {
      ...r,
      ...s
    } : r;
    if (this.windowAnalyticsService.recordLocalEvent(e, o ?? {}), nue({
      category: "event",
      message: e,
      data: r || void 0
    }), Object.keys(r ?? {}).filter(c => s?.[c] !== void 0).length > 0) {
      console.warn(`[track] event ${e} has private data that is not allowed to be sent to the backend`);
      return;
    }
    !this.analyticsEnabled() && !Tkm(e) || (this.windowAnalyticsService.enqueueEvent({
      eventName: e,
      eventData: r || {},
      timestamp: BigInt(Date.now()),
      messageId: gx()
    }, this), this._onEvent.fire({
      eventName: e,
      eventData: o,
      timestamp: BigInt(Date.now())
    }));
  }
  trackRawEvent(e, t, n) {
    const i = {
      ...t
    };
    for (const r in i) i[r] === void 0 && delete i[r];
    this.windowAnalyticsService.recordLocalEvent(e, i), nue({
      category: "event",
      message: e,
      data: i
    }), !(!this.analyticsEnabled() && !Tkm(e)) && (this.windowAnalyticsService.enqueueEvent({
      eventName: e,
      eventData: i,
      timestamp: BigInt(Date.now()),
      messageId: n?.messageId ?? gx()
    }, this), this._onEvent.fire({
      eventName: e,
      eventData: i,
      timestamp: BigInt(Date.now())
    }));
  }
  async flushAll() {
    return this.windowAnalyticsService.flushAll();
  }
  async resolveContextForFlush(e) {
    const t = this.windowAnalyticsService.getMachineClientContext(),
      n = this.clientContext !== void 0,
      i = t !== void 0;
    if (!n && !i && e.kind === "withoutLayout") return;
    let r = n || i ? {
      client: {
        ...(t ?? {}),
        ...(this.clientContext?.client ?? {})
      }
    } : void 0;
    return e.kind === "withLayout" && (r = {
      client: {
        ...r?.client,
        layout: e.layout
      }
    }), r;
  }
  shouldSendEventOnFlush(e) {
    return !!r_a(Dc.localMode, this.cursorAuthenticationService.granularPrivacyModeRawEnum()) || e !== "client.git_telemetry_started";
  }
  analyticsEnabled() {
    return !0;
  }
  gitTelemetryAllowedInAnalytics() {
    return this.privacyModeAllowsGitTelemetryInAnalytics();
  }
  privacyModeAllowsGitTelemetryInAnalytics() {
    const e = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
    switch (e) {
      case bl.USAGE_DATA_TRAINING_ALLOWED:
      case bl.USAGE_CODEBASE_TRAINING_ALLOWED:
      case bl.NO_TRAINING:
        return !0;
      case bl.NO_STORAGE:
      case bl.UNSPECIFIED:
        return !1;
      default:
        {
          const t = e;
          throw new Error(`Unknown privacy mode: ${e}`);
        }
    }
  }
};
s_a = re([C(0, i_a), C(1, Xs), C(2, Gn), C(3, nr), C(4, Gk)], s_a), un(Yo, s_a, 0), qrr(), I(), we(), ms(), pr(), qrr();
var o_a = class extends Ee {
  constructor(e) {
    super(), this.conversationClassificationService = e;
  }
};
o_a = re([C(0, u4n)], o_a), yn.as(Mu.Workbench).registerWorkbenchContribution(o_a, 3), I(), ni(), sf(), tf(), tr(), tc(), ea(), ga(), py(), Ks(), OA(), di(), B0(), bTt(), ut();
async function Ekm(e, t, n, i, r, s, o) {
  const a = r.tabLinesAdded + r.tabLinesDeleted + r.composerLinesAdded + r.composerLinesDeleted,
    c = r.linesAdded + r.linesDeleted,
    l = r.aiPercentage,
    u = e.getChannel("aiCodeTracking");
  if (u) {
    const h = `Commit Scoring Result: ${i}
${"=".repeat(60)}
Total Lines: ${c} (${r.linesAdded} added, ${r.linesDeleted} deleted)
AI-Generated Lines: ${a} (${l}%)
  - Tab: ${r.tabLinesAdded + r.tabLinesDeleted} (${r.tabLinesAdded} added, ${r.tabLinesDeleted} deleted)
  - Composer: ${r.composerLinesAdded + r.composerLinesDeleted} (${r.composerLinesAdded} added, ${r.composerLinesDeleted} deleted)
Reported to Analytics: ${s ? "Yes" : "No"}
${"=".repeat(60)}

`;
    u.append(h), await e.showChannel("aiCodeTracking", !0);
  }
}
var mWS = class extends vt {
    constructor() {
      super({
        id: "developer.aiCodeTracking.scoreCommit",
        title: {
          value: "Score Commit SHA for AI Content",
          original: "Score Commit SHA for AI Content"
        },
        f1: !0,
        precondition: wg,
        category: {
          value: "AI Tracking",
          original: "AI Tracking"
        }
      });
    }
    async run(e) {
      const t = e.get(Vs),
        n = e.get(pi),
        i = e.get(Soe),
        r = e.get(Vk),
        s = e.get(ei),
        o = e.get(XNe),
        a = e.get(zr),
        c = s.getWorkspace().folders.map(l => l.uri.fsPath);
      return new Promise(l => {
        const u = t.createInputBox();
        u.title = "Score Commit for AI Content", u.placeholder = "Enter commit hash (e.g., abc123...)", u.prompt = "Enter the commit hash you want to analyze for AI-generated content", u.onDidAccept(async () => {
          const h = u.value.trim();
          if (u.hide(), !h) {
            n.notify({
              severity: _i.Info,
              message: "No commit hash entered."
            }), l();
            return;
          }
          let p;
          try {
            const f = await o.discoverRepos(c);
            if (f.length > 1) {
              const v = f.map(y => ({
                  label: du(y),
                  description: y,
                  repoRoot: y
                })),
                b = await t.pick(v, {
                  placeHolder: "Select repository",
                  title: "Score Commit for AI Content"
                });
              if (b === void 0) {
                l();
                return;
              }
              p = b.repoRoot;
            } else f.length === 1 && (p = f[0]);
          } catch (f) {
            console.error("[AiCodeTracking] Error getting repos:", f);
          }
          const g = await t.pick([{
            label: "No",
            value: !1
          }, {
            label: "Yes",
            value: !0
          }], {
            placeHolder: "Report metrics to analytics?",
            title: "Score Commit for AI Content"
          });
          if (g === void 0) {
            l();
            return;
          }
          try {
            n.notify({
              severity: _i.Info,
              message: `Scoring commit ${h}...`
            });
            const f = await i.scoreCommit(h, {
              force: !0,
              report: g.value,
              repoRoot: p
            });
            console.log("[AiCodeTracking] Commit scoring result:", {
              commitHash: h,
              ...f
            });
            const v = f.tabLinesAdded + f.tabLinesDeleted + f.composerLinesAdded + f.composerLinesDeleted,
              b = f.linesAdded + f.linesDeleted,
              y = f.aiPercentage;
            await Ekm(r, o, a, h, f, g.value, p), n.notify({
              severity: _i.Info,
              message: `Commit scored! AI: ${y}% (${v}/${b} lines). Check output channel for details.`
            });
          } catch (f) {
            console.error("[AiCodeTracking] Error scoring commit:", f);
            const v = r.getChannel("aiCodeTracking");
            if (v) {
              const b = `Error Scoring Commit: ${h}
${"=".repeat(60)}
Error: ${f instanceof Error ? f.message : String(f)}
${"=".repeat(60)}

`;
              v.append(b), await r.showChannel("aiCodeTracking", !0);
            }
            n.notify({
              severity: _i.Error,
              message: `Error scoring commit: ${f instanceof Error ? f.message : String(f)}`
            });
          } finally {
            l();
          }
        }), u.onDidHide(() => {
          l();
        }), u.show();
      });
    }
  },
  gWS = class extends vt {
    constructor() {
      super({
        id: "developer.aiCodeTracking.revealPaths",
        title: {
          value: "Reveal AI Code Tracking Paths",
          original: "Reveal AI Code Tracking Paths"
        },
        f1: !0,
        precondition: wg,
        category: {
          value: "AI Tracking",
          original: "AI Tracking"
        }
      });
    }
    async run(e) {
      const t = e.get(rv),
        n = e.get(pi),
        i = e.get(Z_),
        r = e.get(Vk);
      try {
        const s = i.currentProfile.globalStorageHome,
          o = Lw(s.fsPath, "state.vscdb"),
          a = r.getChannel("aiCodeTracking");
        if (a) {
          const c = `AI Code Tracking Paths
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
          a.append(c), await r.showChannel("aiCodeTracking", !0), n.notify({
            severity: _i.Info,
            message: "AI Code Tracking paths have been written to the output channel."
          });
        } else n.notify({
          severity: _i.Warning,
          message: "Output channel not available. Paths: cursorDiskKV=" + o
        });
      } catch (s) {
        console.error("[AiCodeTracking] Error revealing paths:", s), n.notify({
          severity: _i.Error,
          message: `Error revealing paths: ${s instanceof Error ? s.message : String(s)}`
        });
      }
    }
  },
  fWS = class extends vt {
    constructor() {
      super({
        id: "developer.aiCodeTracking.scoreCommitInternal",
        title: {
          value: k(4773, null),
          original: "[Debug] Score Commit for AI Content"
        },
        f1: !1,
        precondition: wg,
        menu: [{
          id: Le.SCMHistoryItemContext,
          group: "1_ai",
          order: 1,
          when: wg
        }]
      });
    }
    async run(e, ...t) {
      const n = e.get(Soe),
        i = e.get(pi),
        r = e.get(Vk),
        s = e.get(Gk),
        o = e.get(XNe),
        a = e.get(zr);
      if (t.length >= 2 && t[0] && typeof t[0] == "object" && "rootUri" in t[0] && "id" in t[0]) {
        const h = t[0],
          p = t.slice(1);
        if (!p || p.length === 0) return;
        const f = p[0]?.id,
          v = h?.rootUri?.fsPath;
        if (!f || typeof f != "string") {
          i.notify({
            severity: _i.Warning,
            message: "No commit hash available for this history item."
          });
          return;
        }
        if (!v || typeof v != "string") {
          i.notify({
            severity: _i.Warning,
            message: "No repository root found for this commit."
          });
          return;
        }
        try {
          i.notify({
            severity: _i.Info,
            message: `Scoring commit ${f.substring(0, 8)}...`
          });
          const b = await n.scoreCommit(f, {
              force: !0,
              report: !0,
              repoRoot: v
            }),
            y = b.tabLinesAdded + b.tabLinesDeleted + b.composerLinesAdded + b.composerLinesDeleted,
            w = b.linesAdded + b.linesDeleted;
          await Ekm(r, o, a, f, b, !0, v), i.notify({
            severity: _i.Info,
            message: `Successfully scored commit ${f.substring(0, 8)}. AI: ${b.aiPercentage}% (${y}/${w} lines). Check output channel for details.`
          });
        } catch (b) {
          console.error(`[AiCodeTracking] Error scoring commit ${f}:`, b);
          const y = r.getChannel("aiCodeTracking");
          if (y) {
            const w = `Error Scoring Commit: ${f}
${"=".repeat(60)}
Error: ${b instanceof Error ? b.message : String(b)}
${"=".repeat(60)}

`;
            y.append(w), await r.showChannel("aiCodeTracking", !0);
          }
          i.notify({
            severity: _i.Error,
            message: `Error scoring commit: ${b instanceof Error ? b.message : String(b)}`
          });
        }
        return;
      }
      const c = t[0],
        l = t[1],
        u = t[2];
      if (!c || typeof c != "string") {
        console.warn("[AiCodeTracking] scoreCommitInternal called without valid commit hash");
        return;
      }
      try {
        await n.scoreCommit(c, {
          force: u?.force ?? !1,
          report: u?.report ?? !0,
          repoRoot: l
        });
      } catch (h) {
        console.error(`[AiCodeTracking] Error scoring commit ${c}:`, h);
      }
    }
  },
  vWS = class extends vt {
    constructor() {
      super({
        id: "developer.aiCodeTracking.scoreMultipleCommits",
        title: {
          value: "Score Recent Commits",
          original: "Score Recent Commits"
        },
        f1: !0,
        precondition: wg,
        category: {
          value: "AI Tracking",
          original: "AI Tracking"
        }
      });
    }
    async run(e) {
      const t = e.get(Vs),
        n = e.get(pi),
        i = e.get(Soe),
        r = e.get(Vk),
        s = e.get(ei),
        o = e.get(Gk),
        a = e.get(XNe),
        c = s.getWorkspace().folders.map(l => l.uri.fsPath);
      try {
        const l = await a.discoverRepos(c);
        if (l.length === 0) {
          n.notify({
            severity: _i.Warning,
            message: "No repositories found."
          });
          return;
        }
        let u;
        if (l.length === 1) u = l;else {
          const w = l.map(x => {
              const A = x.replace(/[\\/]+$/, "").replace(/\\/g, "/"),
                M = c.some(D => {
                  const L = D.replace(/[\\/]+$/, "").replace(/\\/g, "/");
                  return L === A || L.startsWith(A + "/");
                });
              return {
                label: du(x),
                description: x,
                repoRoot: x,
                picked: M
              };
            }),
            E = await t.pick(w, {
              placeHolder: "Select repositories (use space to select multiple)",
              title: "Recent commits - Select Repositories",
              canPickMany: !0
            });
          if (!E || E.length === 0) return;
          u = E.map(x => x.repoRoot);
        }
        let h;
        try {
          h = await o.getGitUser();
        } catch (w) {
          console.error("[AiCodeTracking] Error getting git user:", w);
        }
        const p = [];
        for (const w of u) try {
          const E = ["log", "--format=%H|%s|%ct", "-n", "5"];
          h && E.push("--author", h);
          const x = await o.executeGitCommand(w, E);
          if (x && x.trim()) {
            const A = du(w),
              M = x.trim().split(`
`).filter(D => D.length > 0);
            for (const D of M) {
              if (!D) continue;
              const L = D.split("|"),
                O = L[0],
                F = L.slice(1, -1).join("|"),
                H = L[L.length - 1];
              if (!O) continue;
              let B = 0,
                G = 0;
              try {
                const X = await o.executeGitCommand(w, ["show", "--shortstat", "--format=", O]),
                  K = X.match(/(\d+)\s+insertions?\(\+\)/),
                  Q = X.match(/(\d+)\s+deletions?\(-\)/);
                K && (B = parseInt(K[1], 10) || 0), Q && (G = parseInt(Q[1], 10) || 0);
              } catch (X) {
                console.warn(`[AiCodeTracking] Could not get stats for commit ${O}:`, X);
              }
              const q = (H ? new Date(parseInt(H, 10) * 1e3) : new Date()).toLocaleString(void 0, {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit"
                }),
                z = O.substring(0, 8),
                Y = F.length > 50 ? F.substring(0, 47) + "..." : F,
                Z = B > 0 || G > 0 ? `+${B} -${G} \u2022 ${q}` : q;
              p.push({
                label: `${z} - ${Y}`,
                description: `${A} \u2022 ${Z}`,
                detail: F,
                commitHash: O,
                repoRoot: w,
                repoName: A,
                picked: !0
              });
            }
          }
        } catch (E) {
          console.error(`[AiCodeTracking] Error getting commits from ${w}:`, E), n.notify({
            severity: _i.Warning,
            message: `Failed to get commits from ${du(w)}: ${E instanceof Error ? E.message : String(E)}`
          });
        }
        if (p.length === 0) {
          n.notify({
            severity: _i.Info,
            message: "No recent commits found in selected repositories."
          });
          return;
        }
        const g = await t.pick(p, {
          placeHolder: "Select commits to score (use space to select/deselect)",
          title: "Recent commits - Select Commits",
          canPickMany: !0
        });
        if (!g || g.length === 0) return;
        const f = await t.pick([{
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
          severity: _i.Info,
          message: `Scoring ${g.length} commits...`
        });
        const v = [];
        for (const w of g) try {
          const E = await i.scoreCommit(w.commitHash, {
            force: !0,
            report: f.value,
            repoRoot: w.repoRoot
          });
          v.push({
            ...E,
            commitHash: w.commitHash,
            commitMessage: w.detail,
            repoName: w.repoName,
            success: !0
          });
        } catch (E) {
          console.error(`[AiCodeTracking] Error scoring commit ${w.commitHash}:`, E), v.push({
            commitHash: w.commitHash,
            commitMessage: w.detail,
            repoName: w.repoName,
            success: !1,
            error: E instanceof Error ? E.message : String(E)
          });
        }
        const b = r.getChannel("aiCodeTracking");
        if (b) {
          const w = v.filter(A => A.success),
            E = v.filter(A => !A.success);
          let x = `Bulk Commit Scoring Results (${g.length} commits selected)
${"=".repeat(60)}
Summary:
  Successful: ${w.length}
  Failed: ${E.length}
`;
          if (w.length > 0) {
            const A = w.reduce((D, L) => D + (L.tabLinesAdded || 0) + (L.tabLinesDeleted || 0) + (L.composerLinesAdded || 0) + (L.composerLinesDeleted || 0), 0),
              M = w.reduce((D, L) => D + (L.linesAdded || 0) + (L.linesDeleted || 0), 0);
            x += `  Total Lines: ${M} (${w.reduce((D, L) => D + (L.linesAdded || 0), 0)} added, ${w.reduce((D, L) => D + (L.linesDeleted || 0), 0)} deleted)
  AI-Generated Lines: ${A}
`;
          }
          x += `  Reported to Analytics: ${f.value ? "Yes" : "No"}
${"=".repeat(60)}

Per-Commit Breakdown:
${"-".repeat(60)}
`, v.forEach((A, M) => {
            if (x += `Commit ${M + 1}: ${A.commitHash.substring(0, 8)}
`, A.repoName && (x += `  Repo: ${A.repoName}
`), A.commitMessage) {
              const D = A.commitMessage.length > 60 ? A.commitMessage.substring(0, 57) + "..." : A.commitMessage;
              x += `  Message: ${D}
`;
            }
            if (A.success) {
              const D = (A.tabLinesAdded || 0) + (A.tabLinesDeleted || 0) + (A.composerLinesAdded || 0) + (A.composerLinesDeleted || 0),
                L = (A.linesAdded || 0) + (A.linesDeleted || 0);
              x += `  Status: Success
`, x += `  Total Lines: ${L} (${A.linesAdded || 0} added, ${A.linesDeleted || 0} deleted)
`, x += `  AI-Generated: ${D} (${A.aiPercentage || "0"}%)
`, x += `    - Tab: ${(A.tabLinesAdded || 0) + (A.tabLinesDeleted || 0)} (${A.tabLinesAdded || 0} added, ${A.tabLinesDeleted || 0} deleted)
`, x += `    - Composer: ${(A.composerLinesAdded || 0) + (A.composerLinesDeleted || 0)} (${A.composerLinesAdded || 0} added, ${A.composerLinesDeleted || 0} deleted)
`;
            } else x += `  Status: Failed
`, x += `  Error: ${A.error || "Unknown error"}
`;
            x += `
`;
          }), x += `${"=".repeat(60)}

`, b.append(x), await r.showChannel("aiCodeTracking", !0);
        }
        const y = v.filter(w => w.success).length;
        if (y === 0) n.notify({
          severity: _i.Error,
          message: `Failed to score all ${g.length} commits. Check output channel for details.`
        });else if (y < g.length) n.notify({
          severity: _i.Warning,
          message: `Scored ${y} of ${g.length} commits. Check output channel for details.`
        });else {
          const w = v.filter(A => A.success),
            E = w.reduce((A, M) => A + (M.tabLinesAdded || 0) + (M.tabLinesDeleted || 0) + (M.composerLinesAdded || 0) + (M.composerLinesDeleted || 0), 0),
            x = w.reduce((A, M) => A + (M.linesAdded || 0) + (M.linesDeleted || 0), 0);
          n.notify({
            severity: _i.Info,
            message: `Scored ${y} commits! (${E}/${x} AI lines). Check output channel for details.`
          });
        }
      } catch (l) {
        console.error("[AiCodeTracking] Error in bulk commit scoring:", l);
        const u = r.getChannel("aiCodeTracking");
        if (u) {
          const h = `Error in Bulk Commit Scoring
${"=".repeat(60)}
Error: ${l instanceof Error ? l.message : String(l)}
${"=".repeat(60)}

`;
          u.append(h), await r.showChannel("aiCodeTracking", !0);
        }
        n.notify({
          severity: _i.Error,
          message: `Error scoring commits: ${l instanceof Error ? l.message : String(l)}`
        });
      }
    }
  },
  cxe,
  _WS = class extends vt {
    constructor() {
      super({
        id: "developer.analytics.startEventCollection",
        title: {
          value: "Start Analytics Event Collection",
          original: "Start Analytics Event Collection"
        },
        f1: !1,
        precondition: wg
      });
    }
    async run(e) {
      const t = e.get(Yo);
      return cxe?.disposable && cxe.disposable.dispose(), cxe = {
        events: [],
        disposable: t.onEvent(n => {
          cxe?.events.push({
            eventName: n.eventName,
            eventData: n.eventData,
            timestamp: Number(n.timestamp)
          });
        })
      }, !0;
    }
  },
  bWS = class extends vt {
    constructor() {
      super({
        id: "developer.analytics.stopEventCollection",
        title: {
          value: "Stop Analytics Event Collection",
          original: "Stop Analytics Event Collection"
        },
        f1: !1,
        precondition: wg
      });
    }
    async run(e) {
      cxe?.disposable && (cxe.disposable.dispose(), cxe.disposable = void 0);
    }
  },
  yWS = class extends vt {
    constructor() {
      super({
        id: "developer.analytics.getCollectedEvents",
        title: {
          value: "Get Collected Analytics Events",
          original: "Get Collected Analytics Events"
        },
        f1: !1,
        precondition: wg
      });
    }
    async run(e) {
      return cxe?.events ?? [];
    }
  },
  SWS = class extends vt {
    constructor() {
      super({
        id: "developer.analytics.clearCollectedEvents",
        title: {
          value: "Clear Collected Analytics Events",
          original: "Clear Collected Analytics Events"
        },
        f1: !1,
        precondition: wg
      });
    }
    async run(e) {
      cxe && (cxe.events = []);
    }
  },
  kWS = class extends vt {
    constructor() {
      super({
        id: "developer.analytics.getFilteredEvents",
        title: {
          value: "Get Filtered Analytics Events",
          original: "Get Filtered Analytics Events"
        },
        f1: !1,
        precondition: wg
      });
    }
    async run(e, t) {
      const n = cxe?.events ?? [];
      return t ? n.filter(i => !(t.eventName && i.eventName !== t.eventName || t.eventNamePrefix && !i.eventName.startsWith(t.eventNamePrefix))) : n;
    }
  },
  wWS = class extends vt {
    constructor() {
      super({
        id: "developer.aiCodeTracking.scoreCommitWithDetails",
        title: {
          value: k(4774, null),
          original: "[Debug] Score Commit with Details"
        },
        f1: !1,
        precondition: wg
      });
    }
    async run(e, ...t) {
      const n = e.get(Soe),
        i = t[0],
        r = t[1],
        s = t[2];
      if (!i || typeof i != "string") throw new Error("Commit hash is required");
      return await n.scoreCommitWithDetails(i, {
        force: s?.force ?? !1,
        report: s?.report ?? !1,
        repoRoot: r
      });
    }
  };
Ye(mWS), Ye(gWS), Ye(fWS), Ye(vWS), Ye(wWS), Ye(_WS), Ye(bWS), Ye(yWS), Ye(SWS), Ye(kWS), I(), we(), wi(), ni(), ms(), ea();
var xGe = class extends Ee {
  constructor(e, t) {
    super(), this.commandService = e, this.analyticsService = t, this._register(this.commandService.onDidExecuteCommand(n => {
      this.handleCommandExecution(n.commandId);
    }));
  }
  handleCommandExecution(e) {
    const t = Fn.getCommand(e);
    if (!t?.source) return;
    const n = t.source.id;
    n === xGe.CLAUDE_EXTENSION_ID && this.analyticsService.trackEvent("extension.ai_assistant.command_executed", {
      extension: "claude",
      commandId: e,
      extensionId: n
    }), n === xGe.CODEX_EXTENSION_ID && this.analyticsService.trackEvent("extension.ai_assistant.command_executed", {
      extension: "codex",
      commandId: e,
      extensionId: n
    });
  }
};
xGe.ID = "workbench.contrib.extensionCommandTracking", xGe.CLAUDE_EXTENSION_ID = "Anthropic.claude-code", xGe.CODEX_EXTENSION_ID = "openai.chatgpt", xGe = re([C(0, Wn), C(1, Yo)], xGe), ls(xGe.ID, xGe, ds.Eventually), I(), xo(), we(), wi(), V_(), ms(), ea(), $i(), jr(), mc(), Op();