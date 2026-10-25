function zBb(t) {
  return new Pas({
    modelId: t.modelId,
    parameters: t.parameters.map(e => new Tll({
      id: e.id,
      value: e.value
    })),
    ...(t.maxMode !== void 0 ? {
      maxMode: t.maxMode
    } : {})
  });
}
function K6I(t) {
  return new Cll({
    prompt: t.text,
    ...(t.effortLevel !== void 0 ? {
      effortLevel: N6I[t.effortLevel]
    } : {}),
    ...(t.model !== void 0 ? {
      model: t.model
    } : {}),
    ...(t.modelSelection !== void 0 ? {
      modelSelection: zBb(t.modelSelection)
    } : {}),
    ...(t.isFilter !== void 0 ? {
      isFilter: t.isFilter
    } : {}),
    ...(t.runMode !== void 0 ? {
      runMode: L6I[t.runMode]
    } : {})
  });
}
function mZi(t) {
  const e = (t.disabledDefaultTools ?? []).map(n => O6I[n]);
  return new UPe({
    triggers: t.triggers.map(z6I),
    actions: t.actions.map(V6I),
    prompts: t.prompts.map(K6I),
    ...(t.model !== void 0 ? {
      model: t.model
    } : {}),
    ...(t.modelSelection !== void 0 ? {
      modelSelection: zBb(t.modelSelection)
    } : {}),
    ...(t.gitContext !== void 0 ? {
      gitConfig: new Ell({
        repo: t.gitContext.repos[0] ?? "",
        repos: [...t.gitContext.repos],
        branch: t.gitContext.branch
      })
    } : {}),
    ...(t.agentOptions !== void 0 ? {
      agentOptions: new wll({
        ...(t.agentOptions.skipInstall !== void 0 ? {
          skipInstall: t.agentOptions.skipInstall
        } : {}),
        ...(t.agentOptions.privateWorkerLabels !== void 0 ? {
          privateWorker: new kll({
            labels: t.agentOptions.privateWorkerLabels.map(n => new Sll({
              key: n.key,
              value: n.value
            }))
          })
        } : {}),
        ...(t.agentOptions.environmentPublicId !== void 0 ? {
          environmentPublicId: t.agentOptions.environmentPublicId
        } : {})
      })
    } : {}),
    ...(t.memoryEnabled !== void 0 ? {
      memoryEnabled: t.memoryEnabled
    } : {}),
    ...(e.length > 0 ? {
      disabledDefaultTools: e
    } : {}),
    ...(t.managedConfig !== void 0 ? {
      managedConfig: _h.fromJson(t.managedConfig)
    } : {})
  });
}
CUs(), E(), Ns();
function CJs() {
  return Ut.sessionStorage;
}
function Y6I(t) {
  return JOI.find(e => e === t);
}
function X6I(t) {
  if (t === null || typeof t != "object" || !("name" in t)) return;
  const {
    name: e
  } = t;
  if (typeof e != "string") return;
  const n = "url" in t ? t.url : void 0;
  return typeof n == "string" ? {
    name: e,
    url: n
  } : {
    name: e
  };
}
function Q6I(t) {
  if (!Array.isArray(t)) return;
  const e = t.flatMap(n => {
    const i = X6I(n);
    return i === void 0 ? [] : [i];
  });
  return e.length > 0 ? e : void 0;
}
function VBb(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  const n = e6I(e);
  if (n === null) return null;
  const {
    name: i,
    description: r,
    templateId: s,
    scope: o,
    templateMcpHints: a,
    ...l
  } = n;
  try {
    const c = UPe.fromJson(JSON.parse(JSON.stringify(l)), {
        ignoreUnknownFields: !0
      }),
      u = Q6I(a),
      d = Y6I(o),
      h = pZi(c, {
        ...(typeof i == "string" ? {
          name: i
        } : {}),
        ...(typeof r == "string" ? {
          description: r
        } : {}),
        ...(typeof s == "string" ? {
          templateId: s
        } : {}),
        ...(d !== void 0 ? {
          scope: d
        } : {})
      });
    return u !== void 0 ? {
      ...h,
      templateMcpHints: u
    } : h;
  } catch {
    return null;
  }
}
function Z6I(t, e, n = CJs()) {
  if (e !== void 0) {
    const s = VBb(e);
    return s === null ? {
      status: "invalid"
    } : {
      status: "ok",
      data: s
    };
  }
  if (t === void 0 || t === "") return {
    status: "none"
  };
  const i = n.getItem(t);
  if (i === null) return {
    status: "missing"
  };
  const r = VBb(i);
  return r === null ? {
    status: "invalid"
  } : {
    status: "ok",
    data: r
  };
}
function J6I(t, e = CJs()) {
  if (!(t === void 0 || t === "")) return e.getItem(t) ?? void 0;
}
function TJs(t) {
  const {
    triggers: e,
    actions: n,
    prompts: i,
    model: r,
    agentOptions: s,
    memoryEnabled: o,
    disabledDefaultTools: a,
    gitConfig: l,
    ...c
  } = mZi(t).toJson();
  return {
    ...(t.name !== void 0 ? {
      name: t.name
    } : {}),
    ...(t.description !== void 0 ? {
      description: t.description
    } : {}),
    triggers: e ?? [],
    actions: n ?? [],
    prompts: i ?? [],
    ...(r !== void 0 ? {
      model: r
    } : {}),
    ...(s !== void 0 ? {
      agentOptions: s
    } : {}),
    ...(o !== void 0 ? {
      memoryEnabled: o
    } : {}),
    ...(a !== void 0 ? {
      disabledDefaultTools: a
    } : {}),
    ...(t.scope !== void 0 ? {
      scope: t.scope
    } : {}),
    ...(l !== void 0 ? {
      gitConfig: l
    } : {}),
    ...c,
    ...(t.templateId !== void 0 ? {
      templateId: t.templateId
    } : {}),
    ...(t.templateMcpHints !== void 0 ? {
      templateMcpHints: t.templateMcpHints
    } : {})
  };
}
function KBb(t, e = CJs()) {
  const n = $Dw(Ut.crypto.randomUUID());
  return e.setItem(n, JSON.stringify(TJs(t))), n;
}
WO(), Dw(), Cu(), xc(), fu(), h7i(), Sd(), E();
import { getDefaultWorkflowData as e5I } from "./workbench.anysphere-ui-automations.js";
var t5I = [1, 2, 3, 4, 5],
  n5I = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6
  };
function i5I(t, e) {
  const n = t.modelConfig.selectedModels?.[0],
    i = n?.modelId ?? t.modelConfig.modelName;
  if (i === "default") return;
  const r = n === void 0 ? t.modelConfig : {
      ...t.modelConfig,
      modelName: n.modelId,
      selectedModels: [n]
    },
    s = e(r).trim();
  if (s === "" || s === "unknown") throw new Error(`The selected model \u201C${i}\u201D is not supported by Cloud Automations`);
  return s;
}
function r5I(t, e) {
  const n = new Intl.DateTimeFormat("en-US", {
    timeZone: e,
    weekday: "short"
  }).format(new Date(t));
  return n5I[n] ?? 0;
}
function s5I(t, e) {
  const [n, i, r, s, o] = t.schedule.trim().split(/\s+/),
    a = n === "0" && i === "*" && r === "*" && s === "*" && o === "*";
  if (!(a || /^\d+$/.test(n ?? "") && /^\d+$/.test(i ?? "") && r === "*" && s === "*" && (o === "*" || o === "1-5" || /^\d+$/.test(o ?? "")))) throw new Error("Custom local schedules cannot be copied to Cloud Automations yet");
  const c = PMb(t.schedule, e, t.timeZone);
  if (c === void 0) throw new Error("Could not translate the local schedule to UTC");
  const u = new Date(c),
    d = u.getUTCMinutes(),
    h = u.getUTCHours();
  if (a) return `${d} * * * *`;
  if (o === "*") return `${d} ${h} * * *`;
  if (o === "1-5") {
    const p = r5I(c, t.timeZone),
      f = (u.getUTCDay() - p + 7) % 7,
      g = t5I.map(_ => (_ + f) % 7).sort((_, b) => _ - b).join(",");
    return `${d} ${h} * * ${g}`;
  }
  return `${d} ${h} * * ${u.getUTCDay()}`;
}
function o5I(t, e, n = Date.now()) {
  return {
    ...e5I(),
    name: t.name,
    triggers: [{
      kind: "cron",
      expression: s5I(t, n)
    }],
    prompts: [{
      text: t.prompt
    }],
    ...(e === void 0 ? {} : {
      model: e
    })
  };
}
var a5I = 2 * 6e4,
  YBb = "cursor.localScheduledTasks.uptimeEducationShown.v1",
  XBb = gl("glassLocalScheduledTasksService"),
  eiu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
      super(), this.mainService = t, this.agentRepositoryService = e, this.workspaceMetadataService = n, this.authenticationService = i, this.experimentService = r, this.modelConfigService = s, this.commandBridgeService = a, this.storageService = l, this.notificationService = c, this.logService = u, this.workspaceTrustManagementService = d, this.workspaceTrustPromptService = h, this.composerEventService = p, this.windowIdentityService = f, this.activeRuns = new Map(), this._onDidChangeTasks = this._register(new Ze()), this.onDidChangeTasks = this._onDidChangeTasks.event, this._onDidChangeAccount = this._register(new Ze()), this.onDidChangeAccount = this._onDidChangeAccount.event, this._tasks = [], this.hasLoadedTasks = !1, this.tickRequested = !1, this.isDisposed = !1, this.owner = kXs(o.cursorGetMainWindowId()), this._register(this.mainService.onDidChangeTasks(() => {
        this.refresh();
      })), this._register(this.mainService.onDidBecomeDue(() => {
        this.tick();
      })), this._register(this.mainService.onDidRequestCancel(g => {
        g.claimOwner === this.owner && this.cancelActiveRun(g.runId);
      })), this._register(this.experimentService.onDidChangeGates(g => {
        (g.changedGates === void 0 || g.changedGates.has(lMe)) && this.handleExecutionGateChange();
      })), this._register(this.authenticationService.onDidChangeAccessToken(g => {
        const _ = g ? this.authenticationService.getAuthIdFromToken(g) : void 0;
        this.handleAuthenticationChange(_);
      })), this.whenReady = this.initialize();
    }
    get tasks() {
      return this._tasks;
    }
    async refresh() {
      this.hasLoadedTasks = !1;
      const t = await this.getOwnerAuthId(),
        e = t ? await this.mainService.listTasks(t) : [];
      this._tasks = e, this.hasLoadedTasks = !0, this._onDidChangeTasks.fire();
    }
    async createTask(t) {
      const e = await this.requireOwnerAuthId(),
        n = await this.mainService.createTask({
          ...t,
          ownerAuthId: e
        });
      return await this.refresh(), this.showUptimeEducationOnce(n), n;
    }
    async updateTask(t, e) {
      const n = await this.requireOwnerAuthId(),
        i = await this.mainService.updateTask(n, t, e);
      return await this.refresh(), this.showUptimeEducationOnce(i), i;
    }
    async deleteTask(t, e) {
      const n = await this.requireOwnerAuthId(),
        i = await this.mainService.deleteTask(n, t, e);
      return await this.refresh(), i;
    }
    async runNow(t) {
      if (!this.isExecutionEnabled()) return !1;
      const e = await this.getOwnerAuthId();
      if (!e) return !1;
      const n = await this.mainService.claimManualRun(this.owner, e, t, Date.now());
      return !n || (await this.cancelClaimIfIneligible(n, e)) ? !1 : (await this.executeClaim(n), !0);
    }
    async cancelRun(t) {
      const e = await this.requireOwnerAuthId();
      return this.mainService.requestCancel(e, t, Date.now());
    }
    async createCloudCopy(t) {
      if (!this.isCloudAutomationsEnabled()) throw new Error("Cloud Automations are unavailable");
      const e = await this.requireOwnerAuthId(),
        n = this._tasks.find(s => s.id === t);
      if (!n || n.ownerAuthId !== e || this.currentOwnerAuthId !== e) throw new Error("Scheduled task not found");
      const i = i5I(n, s => this.modelConfigService.getHookModelString(s)),
        r = Hxv(TJs(o5I(n, i)));
      if ("error" in r) throw new Error(r.error);
      return $Ps({
        commandBridgeService: this.commandBridgeService,
        view: {
          kind: "new",
          prefillWorkflowDataJson: r.value
        },
        recordNavigation: !0,
        waitForNavigationHandled: !0
      });
    }
    async openRun(t) {
      await this.agentRepositoryService.unarchiveAgent(t), this.commandBridgeService.emit({
        type: "selectAgentRequested",
        payload: {
          agentId: t,
          markAgentReadOnOpen: !0,
          resetSelectedSubagent: !0,
          promoteEmptyStateDraft: !1
        }
      });
    }
    async initialize() {
      if (!this.isDisposed) {
        try {
          this.currentOwnerAuthId = await this.getOwnerAuthId(), await this.refresh();
        } catch (t) {
          this.logService.error("[GlassLocalScheduledTasksService] Failed to initialize scheduled tasks", t);
        }
        this.isDisposed || (await this.tick());
      }
    }
    isExecutionEnabled() {
      return this.experimentService.checkFeatureGate(lMe, {
        disableExposureLog: !0
      });
    }
    isCloudAutomationsEnabled() {
      return iYt({
        legacyAutomationsEnabled: this.experimentService.checkFeatureGate(blt, {
          disableExposureLog: !0
        }),
        rolloutEnabled: this.experimentService.checkFeatureGate(ylt, {
          disableExposureLog: !0
        })
      });
    }
    showUptimeEducationOnce(t) {
      !t.enabled || this.storageService.getBoolean(YBb, qo.APPLICATION, !1) || (this.storageService.store(YBb, !0, qo.APPLICATION, qg.MACHINE), this.notificationService.prompt(ii.Info, "Local scheduled tasks run only while Cursor's Agent Window is open. Create a Cloud Automation for uninterrupted runs.", this.isCloudAutomationsEnabled() ? [{
        label: "Create Cloud Automation",
        run: () => this.createCloudCopyFromNotification(t.id)
      }] : []));
    }
    async showMissedRunSummary(t) {
      const e = await this.getOwnerAuthId();
      if (this.isDisposed || e !== t || this.currentOwnerAuthId !== t) return;
      const n = await this.mainService.claimMissedRunSummary(t, Date.now());
      if (this.isDisposed || (await this.getOwnerAuthId()) !== t || this.currentOwnerAuthId !== t || n.length === 0) return;
      const i = n[0];
      if (!i) return;
      const r = n.reduce((o, a) => o + a.missedRunCount, 0),
        s = n.length === 1 ? `\u201C${i.task.name}\u201D missed ${r === 1 ? "a run" : `${r} runs`} while Cursor was closed` : `${n.length} local scheduled tasks missed ${r} runs while Cursor was closed`;
      this.notificationService.prompt(ii.Info, s, [{
        label: "Run Now",
        run: () => {
          this.runMissedSummariesNow(n);
        }
      }, ...(this.isCloudAutomationsEnabled() ? [{
        label: "Create Cloud Automation",
        run: () => this.createCloudCopyFromNotification(i.task.id)
      }] : [])], {
        sticky: !0
      }), await this.refresh();
    }
    async runMissedSummariesNow(t) {
      const e = await Promise.allSettled(t.map(i => this.runNow(i.task.id)));
      let n;
      for (const i of e) {
        if (i.status === "fulfilled") {
          !i.value && n === void 0 && (n = "Could not start scheduled task");
          continue;
        }
        n === void 0 && (n = i.reason instanceof Error ? i.reason.message : "Could not start scheduled task");
      }
      n !== void 0 && this.notificationService.error(n);
    }
    createCloudCopyFromNotification(t) {
      this.createCloudCopy(t).catch(e => {
        this.notificationService.error(e instanceof Error ? e.message : "Could not create a Cloud Automation");
      });
    }
    tick() {
      return this.isDisposed || !this.isExecutionEnabled() ? Promise.resolve() : (this.tickRequested = !0, this.tickPromise === void 0 && (this.tickPromise = this.runTickLoop()), this.tickPromise);
    }
    async runTickLoop() {
      try {
        for (; this.tickRequested && !this.isDisposed && this.isExecutionEnabled();) this.tickRequested = !1, await this.tickOnce();
      } finally {
        this.tickRequested = !1, this.tickPromise = void 0;
      }
    }
    async tickOnce() {
      let t,
        e = !1;
      try {
        if (t = await this.getOwnerAuthId(), this.isDisposed || !t) return;
        if (!this.hasLoadedTasks) try {
          await this.refresh();
        } catch (i) {
          this.logService.error("[GlassLocalScheduledTasksService] Failed to refresh scheduled tasks during tick", i);
        }
        const n = await this.mainService.claimDueRuns(this.owner, t, Date.now());
        e = !0, await this.showMissedRunSummarySafely(t);
        for (const i of n) (await this.cancelClaimIfIneligible(i, t)) || (await this.executeClaim(i));
      } catch (n) {
        this.logService.error("[GlassLocalScheduledTasksService] Scheduled task tick failed", n);
      } finally {
        t !== void 0 && !e && (await this.showMissedRunSummarySafely(t));
      }
    }
    async showMissedRunSummarySafely(t) {
      try {
        await this.showMissedRunSummary(t);
      } catch (e) {
        this.logService.error("[GlassLocalScheduledTasksService] Failed to acknowledge missed scheduled runs", e);
      }
    }
    async cancelClaimIfIneligible(t, e) {
      return !this.isDisposed && this.isExecutionEnabled() && (await this.getOwnerAuthId()) === e && !this.isDisposed ? !1 : (await this.mainService.requestCancel(e, t.run.id, Date.now()), !0);
    }
    async getOwnerAuthId() {
      const t = await this.authenticationService.getAccessToken();
      return t ? this.authenticationService.getAuthIdFromToken(t) : void 0;
    }
    async ensureClaimEligible(t) {
      const e = await this.getOwnerAuthId();
      if (!(!this.isDisposed && this.activeRuns.has(t.claim.run.id) && !t.cancelRequested && t.finishing === void 0 && t.terminalStatus === void 0 && e === t.claim.task.ownerAuthId)) throw this.activeRuns.has(t.claim.run.id) && t.finishing === void 0 && t.terminalStatus === void 0 && (await this.mainService.requestCancel(t.claim.task.ownerAuthId, t.claim.run.id, Date.now())), new Mc();
    }
    async requireOwnerAuthId() {
      const t = await this.getOwnerAuthId();
      if (!t) throw new Error("Sign in before managing scheduled tasks");
      return t;
    }
    async handleAuthenticationChange(t) {
      if (t !== this.currentOwnerAuthId) {
        this._tasks = [], this.hasLoadedTasks = !1, this._onDidChangeTasks.fire(), this.currentOwnerAuthId = t, this._onDidChangeAccount.fire();
        for (const n of [...this.activeRuns.values()]) if (n.claim.task.ownerAuthId !== t) {
          if (n.finishing !== void 0 || n.terminalStatus !== void 0) continue;
          const i = "The signed-in account changed during this run";
          n.interruptionReason = i, await this.finishRun(n, {
            status: "interrupted",
            error: i
          });
        }
        await this.refresh(), await this.tick();
      }
    }
    async handleExecutionGateChange() {
      this.isExecutionEnabled() && (await this.tick());
    }
    async executeClaim(t) {
      if (this.isDisposed || this.activeRuns.has(t.run.id)) return;
      const e = this.modelConfigService.fixupModelConfigForCurrentFlag(t.task.modelConfig),
        n = {
          claim: t,
          disposables: new Pt(),
          startupAbortController: new AbortController(),
          cancelRequested: !1,
          sawAgentStart: !1,
          successfulStreamObserved: !1,
          monitorAttached: !1,
          resolvedModel: e.selectedModels?.[0]?.modelId ?? e.modelName ?? "default",
          expectedHumanBubbleId: t.task.runTarget === "same-chat" ? xi() : void 0
        };
      this.activeRuns.set(t.run.id, n), n.disposables.add({
        dispose: () => {
          this.activeRuns.delete(t.run.id);
        }
      });
      try {
        const i = this.resolveWorkspaceIdentifier(t.task);
        if (!(await this.updateActiveRun(n, {
          status: "starting",
          at: Date.now()
        })) || this.isDisposed || !this.activeRuns.has(t.run.id) || (await this.trySubmitContinuation(n, i, e))) return;
        const s = await this.agentRepositoryService.createAgent(t.task.prompt, {
          type: "existing",
          environment: i
        }, {
          modelConfig: e,
          destination: {
            type: "local"
          },
          promptPreview: t.task.name,
          createdFromLocalScheduledTask: {
            source: "local-scheduled-task",
            taskId: t.task.id,
            taskName: t.task.name
          },
          trustPolicy: "require-trusted",
          forceBubbleId: n.expectedHumanBubbleId,
          skipFocusAfterSubmission: !0,
          startupAbortSignal: n.startupAbortController.signal,
          beforeInitialSubmit: async o => {
            if (await this.ensureClaimEligible(n), t.task.runTarget === "same-chat" && !(await this.mainService.setContinuationAgent({
              runId: t.run.id,
              claimToken: t.claimToken,
              agentId: o.header.id,
              workspaceKindAtClaim: t.task.workspaceKind
            }))) throw new Mc();
          },
          onCreated: o => {
            if (this.isDisposed || !this.activeRuns.has(t.run.id)) {
              this.abortRunAgentTree(n, o, "error");
              return;
            }
            n.agentReference = o, this.updateActiveRun(n, {
              status: "starting",
              at: Date.now(),
              agentId: o.header.id
            }), this.attachRunMonitor(n, o);
          }
        });
        if (!this.activeRuns.has(t.run.id)) {
          n.terminalStatus !== "completed" && this.abortRunAgentTree(n, s, "error"), s.dispose();
          return;
        }
        n.agentReference = s, n.monitorAttached || this.attachRunMonitor(n, s);
      } catch (i) {
        Ra(i) && this.activeRuns.has(t.run.id) ? await this.finishRun(n, {
          status: "canceled"
        }) : this.activeRuns.has(t.run.id) && (await this.failRun(n, i));
      }
    }
    resolveWorkspaceIdentifier(t) {
      switch (t.workspaceKind) {
        case "none":
          return this.windowIdentityService.homeWorkspaceIdentifier;
        case "folder":
        case "multi-root":
          {
            const e = st.parse(t.workspaceUri);
            if (e.scheme !== Mt.file) throw new Error("Scheduled tasks require a local project");
            if (t.workspaceKind === "multi-root") return {
              id: t.workspaceId,
              configPath: e
            };
            const n = IPi(e, this.workspaceMetadataService);
            return n.id === t.workspaceId ? {
              id: t.workspaceId,
              uri: e
            } : n;
          }
        default:
          {
            const e = t.workspaceKind;
            throw new Error(`Unsupported scheduled task workspace kind: ${e}`);
          }
      }
    }
    async trySubmitContinuation(t, e, n) {
      const {
        task: i
      } = t.claim;
      if (i.runTarget !== "same-chat" || i.continuationAgentId === void 0) return !1;
      const r = this.agentRepositoryService.getAgentHeader(i.continuationAgentId);
      if (r === void 0) throw new Error("The saved scheduled task chat no longer exists");
      if (r.isArchived.value) throw new Error("The saved scheduled task chat is archived");
      let s,
        o = !1;
      try {
        try {
          s = await this.agentRepositoryService.loadAgent(i.continuationAgentId);
        } catch (p) {
          throw Ra(p) ? p : new Error("The saved scheduled task chat could not be loaded", {
            cause: p
          });
        }
        if (await this.ensureClaimEligible(t), s.isDisposed || s.header.isArchived.value) throw new Error("The saved scheduled task chat is unavailable");
        if (s.workspaceIdentifier.id !== e.id) throw new Error("The saved scheduled task chat belongs to a different project");
        let a;
        try {
          a = await s.workspaceFactory.load(Oc.Composer);
        } catch (p) {
          throw new Error("The saved scheduled task project could not be loaded", {
            cause: p
          });
        }
        const l = t9(a, J_),
          c = [...(Eh(e) ? [e.configPath] : []), ...l.getWorkspace().folders.map(p => p.uri)];
        if (await wJs(c, "require-trusted", this.workspaceTrustManagementService, this.workspaceTrustPromptService), await this.ensureClaimEligible(t), s.isDisposed || s.header.isArchived.value) throw new Error("The saved scheduled task chat is unavailable");
        const u = s;
        if (t.agentReference = u, o = !0, this.attachRunMonitor(t, u), !(await t.runningPersisted)) return !0;
        await this.ensureClaimEligible(t);
        const d = t.expectedHumanBubbleId;
        if (d === void 0) throw new Error("The scheduled task is missing its message identity");
        const h = t9(a, L0);
        return t.submission = h.trySubmitBackgroundMessage(u.composerDataHandle, t.claim.task.prompt, {
          bubbleId: d,
          modelConfig: n,
          abortSignal: t.startupAbortController.signal,
          onGenerationClaimed: () => this.markScheduledTurnStarted(t, u)
        }).then(p => {
          if (!p) throw new Error("The saved scheduled task chat is busy or awaiting input");
        }), await t.submission, !0;
      } finally {
        o || s?.dispose();
      }
    }
    markScheduledTurnStarted(t, e) {
      t.sawAgentStart = !0, t.terminalStatus !== void 0 && t.terminalStatus !== "completed" && this.abortRunAgentTree(t, e, t.terminalStatus === "canceled" ? "user" : "error");
    }
    markAgentStarted(t, e) {
      t.expectedHumanBubbleId === void 0 && this.markScheduledTurnStarted(t, e);
    }
    maybeFinishRunAfterSuccessfulStream(t, e) {
      if (!t.successfulStreamObserved || t.finishing !== void 0 || t.terminalStatus !== void 0 || e.header.status.value !== "done") return;
      const n = e.composerDataHandle.data;
      n.status === "generating" || n.chatGenerationUUID !== void 0 || n.conversationActionManager !== void 0 || this.finishRun(t, {
        status: "completed"
      });
    }
    attachRunMonitor(t, e) {
      if (t.monitorAttached || !this.activeRuns.has(t.claim.run.id)) return;
      const n = e.workspaceFactory.workspace.value;
      if (!n) {
        e.workspaceFactory.load(Oc.Composer).then(() => this.attachRunMonitor(t, e)).catch(r => this.failRun(t, r));
        return;
      }
      t.monitorAttached = !0, t.runningPersisted = this.updateActiveRun(t, {
        status: "running",
        at: Date.now(),
        agentId: e.header.id,
        resolvedModel: t.resolvedModel
      }), t.subagentComposerService = b1s(n, Zze), t.disposables.add(this.composerEventService.onDidFinishStreamChatForWorkspace(r => {
        if (!(r.composerId !== e.header.id || t.expectedHumanBubbleId !== void 0 && r.humanBubbleId !== t.expectedHumanBubbleId)) {
          if (r.isAborted) {
            const s = t.interruptionReason;
            this.finishRun(t, {
              status: t.cancelRequested ? "canceled" : s ? "interrupted" : "failed",
              error: t.cancelRequested ? void 0 : s ?? "The agent run was aborted"
            });
            return;
          }
          if (r.isErrored) {
            this.finishRun(t, {
              status: "failed",
              error: "The agent run failed"
            });
            return;
          }
          r.isCompleted && (t.successfulStreamObserved = !0, this.maybeFinishRunAfterSuccessfulStream(t, e)), e.header.status.value === "needs_attention" && this.updateMonitoredRun(t, {
            status: "needs_attention",
            at: Date.now(),
            agentId: e.header.id
          });
        }
      }));
      const i = e.header.status.value;
      (i === "in_progress" || i === "needs_attention") && (this.markAgentStarted(t, e), i === "needs_attention" && this.updateMonitoredRun(t, {
        status: "needs_attention",
        at: Date.now(),
        agentId: e.header.id
      })), t.disposables.add(e.header.status.onChange(r => {
        r === "in_progress" ? (this.markAgentStarted(t, e), this.updateMonitoredRun(t, {
          status: "running",
          at: Date.now(),
          agentId: e.header.id
        })) : r === "needs_attention" ? (this.markAgentStarted(t, e), this.updateMonitoredRun(t, {
          status: "needs_attention",
          at: Date.now(),
          agentId: e.header.id
        })) : r === "done" && this.maybeFinishRunAfterSuccessfulStream(t, e);
      })), t.disposables.add($l(() => {
        t.sawAgentStart || this.failRun(t, new Error("The scheduled agent did not start"));
      }, a5I));
    }
    async updateMonitoredRun(t, e) {
      return t.finishing !== void 0 || t.terminalStatus !== void 0 || t.runningPersisted === void 0 || !(await t.runningPersisted) ? !1 : this.updateActiveRun(t, e);
    }
    async updateActiveRun(t, e) {
      if (!this.activeRuns.has(t.claim.run.id)) return !1;
      try {
        const n = await this.mainService.updateRun({
            ...e,
            runId: t.claim.run.id,
            claimToken: t.claim.claimToken
          }),
          i = t.finishing === void 0 && t.terminalStatus === void 0;
        return !n && i && (await this.handleClaimLoss(t)), n;
      } catch (n) {
        return this.logService.error("[GlassLocalScheduledTasksService] Failed to persist run transition", n), t.finishing === void 0 && t.terminalStatus === void 0 && (await this.handleClaimLoss(t)), !1;
      }
    }
    async cancelActiveRun(t) {
      const e = this.activeRuns.get(t);
      !e || e.finishing !== void 0 || e.terminalStatus !== void 0 || (e.cancelRequested = !0, await this.finishRun(e, {
        status: "canceled"
      }));
    }
    async failRun(t, e) {
      if (!this.activeRuns.has(t.claim.run.id) || t.finishing !== void 0) return;
      const n = "The scheduled task failed";
      this.logService.error("[GlassLocalScheduledTasksService] Scheduled task failed", e), this.notificationService.error(n), await this.finishRun(t, {
        status: "failed",
        error: n
      });
    }
    async finishRun(t, {
      status: e,
      error: n
    }) {
      if (t.finishing) {
        await t.finishing;
        return;
      }
      const i = (async () => {
        const r = t.agentReference;
        !this.activeRuns.has(t.claim.run.id) || t.terminalStatus !== void 0 || (t.terminalStatus = e, t.startupAbortController.abort(), e !== "completed" && r && this.abortRunAgentTree(t, r, e === "canceled" ? "user" : "error"), await this.finishRunOnce(t, {
          status: e,
          error: n
        }), t.submission !== void 0 && (await t.submission.catch(() => {})), this.activeRuns.has(t.claim.run.id) && (this.disposeRunContext(t), await this.refresh()));
      })().catch(async r => {
        this.logService.error("[GlassLocalScheduledTasksService] Failed to finish scheduled run", r), await this.handleClaimLoss(t);
      });
      t.finishing = i, await i;
    }
    async finishRunOnce(t, {
      status: e,
      error: n
    }) {
      if (!this.activeRuns.has(t.claim.run.id) || t.runningPersisted !== void 0 && (await t.runningPersisted, !this.activeRuns.has(t.claim.run.id))) return;
      const i = t.agentReference?.header.id;
      (await this.mainService.updateRun({
        runId: t.claim.run.id,
        claimToken: t.claim.claimToken,
        status: e,
        at: Date.now(),
        agentId: i,
        resolvedModel: t.resolvedModel,
        error: n
      })) || (await this.handleClaimLoss(t));
    }
    async handleClaimLoss(t) {
      if (!this.activeRuns.has(t.claim.run.id)) return;
      if (t.terminalStatus !== void 0) {
        t.submission !== void 0 && (await t.submission.catch(() => {})), this.disposeRunContext(t);
        return;
      }
      const e = "The scheduled runner lost its claim before completion";
      t.interruptionReason = e, t.terminalStatus = "interrupted", t.startupAbortController.abort(), t.finishing ??= Promise.resolve(), t.agentReference && this.abortRunAgentTree(t, t.agentReference, "error");
      try {
        await this.mainService.updateRun({
          runId: t.claim.run.id,
          claimToken: t.claim.claimToken,
          status: "interrupted",
          at: Date.now(),
          agentId: t.agentReference?.header.id,
          resolvedModel: t.resolvedModel,
          error: e
        });
      } catch (n) {
        this.logService.error("[GlassLocalScheduledTasksService] Failed to persist interrupted run after claim loss", n);
      }
      t.submission !== void 0 && (await t.submission.catch(() => {})), this.disposeRunContext(t);
    }
    disposeRunContext(t) {
      t.startupAbortController.abort();
      const e = t.agentReference;
      t.agentReference = void 0, t.disposables.dispose(), e?.dispose();
    }
    dispose() {
      this.isDisposed = !0;
      const t = "The scheduled task runner shut down";
      for (const e of [...this.activeRuns.values()]) e.finishing === void 0 && (e.interruptionReason = t, this.finishRun(e, {
        status: "interrupted",
        error: t
      }));
      super.dispose();
    }
    abortAgentTree(t, e, n) {
      try {
        e.abortChat(n);
      } catch (r) {
        this.logService.warn("[GlassLocalScheduledTasksService] Failed to abort scheduled agent", r);
      }
      const i = t.subagentComposerService;
      if (i) try {
        i.cancelSubagentTree(e.header.id);
      } catch (r) {
        this.logService.warn("[GlassLocalScheduledTasksService] Failed to cancel the scheduled agent's subagent tree", r);
      }
    }
    abortRunAgentTree(t, e, n) {
      (t.expectedHumanBubbleId === void 0 || t.sawAgentStart) && this.abortAgentTree(t, e, n);
    }
  };
eiu = Ae([F(0, LMb), F(1, oa), F(2, tg), F(3, ts), F(4, Pr), F(5, Om), F(6, $C), F(7, ll), F(8, Vu), F(9, el), F(10, Lc), F(11, NM), F(12, kJs), F(13, Xb), F(14, Z5n)], eiu), Cn(XBb, eiu, 0, 1), E(), lp(), Rt();
import { AutomationPromptEditorCard as l5I, AutomationPromptTextarea as c5I, AutomationsModelPickerContent as u5I, getCompactTriggerDisplayName as d5I, StickyToolbar as h5I } from "./workbench.anysphere-ui-automations.js";
import { InlineSelect as Omt } from "./workbench.anysphere-ui-automations.js";
import { useMemo as QBb, useState as Afe } from "./react-runtime/react/esm-index-production.js";
sKe(), MP(), z5i(), E(), Rt(), Yi(), Gl(), Sn(), Sd(), O_(), $X(), UE(), Ytn(), b7e(), Jme(), Iye(), s3e(), Nbc(), Bbc();
import { c as ZBb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as p5I } from "./react-runtime/react/esm-index-production.js";
import { jsx as j8e } from "./react-runtime/react/esm-jsx-runtime-production.js";
var EJs = {
  kind: "none",
  id: eI.id,
  uri: "",
  label: Eye
};
function JBb(t) {
  return t.kind === "none";
}
function m5I(t) {
  const e = t.workspaceIdentifier;
  if (!Kl(e) && !Eh(e)) return !1;
  const n = NPn(t);
  return n !== void 0 && e7b(n) && !t.remoteAuthority;
}
function e7b(t) {
  return t.scheme === Mt.file && Yu(t.path) !== ".cursor";
}
function f5I(t) {
  switch (t.kind) {
    case "none":
      return;
    case "folder":
    case "multi-root":
      {
        const e = st.parse(t.uri);
        return {
          type: "workspace",
          id: t.kind === "folder" ? {
            id: t.id,
            uri: e
          } : {
            id: t.id,
            configPath: e
          },
          displayName: t.label
        };
      }
    default:
      {
        const e = t;
        throw new Error(`Unsupported scheduled task workspace option: ${e}`);
      }
  }
}
function g5I(t) {
  if (!ru(t) || t.remoteAuthority) return;
  const e = Eh(t.id) ? t.id.configPath : Kl(t.id) ? t.id.uri : void 0;
  if (!(e === void 0 || !e7b(e))) return {
    kind: Eh(t.id) ? "multi-root" : "folder",
    id: t.id.id,
    uri: e.toString(),
    label: t.displayName
  };
}
function v5I(t) {
  const e = ZBb(9),
    {
      onSelect: n,
      selected: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = j8e($t, {
    name: "home"
  }), e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] !== i ? (o = i ? j8e($t, {
    name: "check"
  }) : void 0, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  if (o1e() !== "search") {
    let c;
    return e[3] !== n || e[4] !== a ? (c = j8e(Cl.Item, {
      ignoreSearch: !0,
      leading: s,
      onSelect: n,
      trailing: a,
      children: Eye
    }), e[3] = n, e[4] = a, e[5] = c) : c = e[5], c;
  }
  let l;
  return e[6] !== n || e[7] !== a ? (l = j8e(bC, {
    ignoreSearch: !0,
    leading: s,
    onSelect: n,
    trailing: a,
    value: $2.noRepo,
    children: Eye
  }), e[6] = n, e[7] = a, e[8] = l) : l = e[8], l;
}