var $xe,
  rgt = g({
    "localScheduledTasksState.js"() {
      "use strict";

      p(), Hx(), Vxe(), Cn(), $xe = {
        schemaVersion: Ib,
        tasks: []
      };
    }
  }),
  Zx,
  Rs,
  jxe,
  Hxe,
  qxe,
  e4,
  Si,
  Kxe,
  Pb,
  sgt = g({
    "localScheduledTasksMainService.js"() {
      "use strict";

      p(), le(), re(), j(), $e(), Ft(), Se(), Bn(), te(), Hx(), Vxe(), zn(), Cn(), rgt(), Zx = "cursor.localScheduledTasks.v1", Rs = "state", jxe = 200, Hxe = 3, qxe = Math.floor(v_ / 4), e4 = 360 * 6e4, Si = new Set(["claimed", "starting", "running", "needs_attention"]), Kxe = new Set(["completed", "failed", "canceled", "interrupted", "skipped"]), Pb = class extends Y {
        constructor(e, t) {
          super(), this.applicationStorageService = e, this.logService = t, this.sequencer = new CT(), this.startupReconciled = !1, this.isDisposed = !1, this.dueWakeTimes = [], this.lastDueWakeAts = new Map(), this.dueWakeScheduler = this._register(new Br(() => this.onDueWake(), e4)), this._onDidChangeTasks = this._register(new N()), this.onDidChangeTasks = this._onDidChangeTasks.event, this._onDidBecomeDue = this._register(new N()), this.onDidBecomeDue = this._onDidBecomeDue.event, this._onDidRequestCancel = this._register(new N()), this.onDidRequestCancel = this._onDidRequestCancel.event, this.initializeDueWake();
        }
        async initializeDueWake() {
          try {
            await this.sequencer.queue(Rs, async () => {
              await this.readState();
            });
          } catch (e) {
            this.logService.error("[LocalScheduledTasksMainService] Failed to initialize scheduled task due wake", e);
          }
        }
        syncDueWake(e) {
          if (this.isDisposed) return;
          this.dueWakeTimes = [...new Set(e.flatMap(r => r.enabled && r.nextRunAt !== void 0 ? [r.nextRunAt] : []))].sort((r, s) => r - s);
          const t = new Set(this.dueWakeTimes);
          for (const r of this.lastDueWakeAts.keys()) t.has(r) || this.lastDueWakeAts.delete(r);
          const n = Date.now();
          this.armDueWake(n);
        }
        getNextDueWakeAt(e) {
          let t;
          for (const n of this.dueWakeTimes) {
            let r;
            if (n > e) r = n;else {
              const s = n + v_;
              if (s < e) continue;
              const i = this.lastDueWakeAts.get(n);
              if (i === void 0) r = e;else {
                const a = Math.min(i + qxe, s);
                if (a <= i) continue;
                r = Math.max(e, a);
              }
            }
            (t === void 0 || r < t) && (t = r);
          }
          return t;
        }
        armDueWake(e) {
          this.dueWakeScheduler.cancel();
          const t = this.getNextDueWakeAt(e);
          t !== void 0 && this.dueWakeScheduler.schedule(Math.min(e4, Math.max(0, t - e)));
        }
        onDueWake() {
          if (this.isDisposed) return;
          const e = Date.now(),
            t = this.getNextDueWakeAt(e);
          if (t === void 0) return;
          if (t > e) {
            this.armDueWake(e);
            return;
          }
          let n = !1;
          for (const r of this.dueWakeTimes) r <= e && e <= r + v_ && (this.lastDueWakeAts.set(r, e), n = !0);
          n && this._onDidBecomeDue.fire(), this.armDueWake(e);
        }
        dispose() {
          this.isDisposed = !0, super.dispose();
        }
        async listTasks(e) {
          return this.sequencer.queue(Rs, async () => (await this.readState()).tasks.filter(n => n.ownerAuthId === e).map(Tm).sort((n, r) => r.updatedAt - n.updatedAt));
        }
        async createTask(e) {
          return this.sequencer.queue(Rs, async () => {
            const t = this.validateCreateInput(e),
              n = Date.now(),
              r = {
                id: St(),
                revision: 1,
                ...t,
                nextRunAt: t.enabled ? this.getNextRunAt(t.schedule, n, t.timeZone) : void 0,
                createdAt: n,
                updatedAt: n,
                runs: [],
                runStats: []
              },
              s = await this.readState();
            return await this.writeState({
              ...s,
              tasks: [...s.tasks, r]
            }), Tm(r);
          });
        }
        async updateTask(e, t, n) {
          return this.sequencer.queue(Rs, async () => {
            const r = await this.readState(),
              s = r.tasks.findIndex(f => f.id === t && f.ownerAuthId === e);
            if (s < 0) throw new Error("Scheduled task not found");
            const i = r.tasks[s];
            if (n.expectedRevision !== void 0 && n.expectedRevision !== i.revision) throw new Error("This task changed in another Agent Window. Reopen it and try again");
            const a = Date.now(),
              o = this.validateCreateInput({
                ownerAuthId: i.ownerAuthId,
                name: n.name ?? i.name,
                prompt: n.prompt ?? i.prompt,
                workspaceId: n.workspaceId ?? i.workspaceId,
                workspaceKind: n.workspaceKind ?? i.workspaceKind,
                workspaceUri: n.workspaceUri ?? i.workspaceUri,
                workspaceLabel: n.workspaceLabel ?? i.workspaceLabel,
                executionMode: n.executionMode ?? i.executionMode,
                runTarget: n.runTarget ?? i.runTarget,
                modelConfig: n.modelConfig ?? i.modelConfig,
                schedule: n.schedule ?? i.schedule,
                timeZone: n.timeZone ?? i.timeZone,
                enabled: n.enabled ?? i.enabled
              }),
              l = o.schedule !== i.schedule || o.timeZone !== i.timeZone || o.enabled !== i.enabled,
              d = o.runTarget !== i.runTarget || o.workspaceId !== i.workspaceId || o.workspaceKind !== i.workspaceKind || o.workspaceUri !== i.workspaceUri,
              u = {
                ...i,
                ...o,
                continuationAgentId: o.runTarget === "same-chat" && !d ? i.continuationAgentId : void 0,
                revision: i.revision + 1,
                nextRunAt: o.enabled ? l ? this.getNextRunAt(o.schedule, a, o.timeZone) : i.nextRunAt : void 0,
                lastScheduledWallClockKey: l ? void 0 : i.lastScheduledWallClockKey,
                updatedAt: a
              },
              m = [...r.tasks];
            return m[s] = u, await this.writeState({
              ...r,
              tasks: m
            }), Tm(u);
          });
        }
        async deleteTask(e, t, n) {
          return this.sequencer.queue(Rs, async () => {
            const r = await this.readState(),
              s = r.tasks.findIndex(i => i.id === t && i.ownerAuthId === e);
            if (s < 0) return !1;
            if (n !== void 0 && n !== r.tasks[s].revision) throw new Error("This task changed in another Agent Window. Reopen it and try again");
            if (r.tasks[s].runs.some(i => Si.has(i.status))) throw new Error("Cancel the active run before deleting this task");
            return await this.writeState({
              ...r,
              tasks: r.tasks.filter(i => i.id !== t)
            }), !0;
          });
        }
        async claimDueRuns(e, t, n, r = Hxe) {
          return this.sequencer.queue(Rs, async () => {
            const s = await this.readState(),
              i = [...s.tasks],
              a = i.filter(m => m.ownerAuthId === t && m.enabled && m.nextRunAt !== void 0 && m.nextRunAt <= n).sort((m, f) => (m.nextRunAt ?? 0) - (f.nextRunAt ?? 0)),
              o = Math.max(0, Math.min(r, 10));
            let l = 0;
            const d = [];
            let u = !1;
            for (const m of a) {
              const f = i.findIndex(x => x.id === m.id);
              if (f < 0 || m.nextRunAt === void 0) continue;
              const v = m.nextRunAt,
                T = this.getNextRunAt(m.schedule, n, m.timeZone),
                S = Kht(v, m.timeZone),
                k = m.runs.find(x => Si.has(x.status)),
                y = this.isLocalWorkspaceBusy(i, m, t);
              if (n - v > v_) {
                i[f] = this.appendRun({
                  ...m,
                  nextRunAt: T
                }, this.createSkippedRun(m, v, n, "missed")), u = !0;
                continue;
              }
              if (l >= o) continue;
              if (l += 1, zht(m.schedule) && S !== void 0 && S === m.lastScheduledWallClockKey) {
                i[f] = this.appendRun({
                  ...m,
                  nextRunAt: T
                }, this.createSkippedRun(m, v, n, "duplicate_wall_clock")), u = !0;
                continue;
              }
              if (k || y) {
                i[f] = this.appendRun({
                  ...m,
                  nextRunAt: T,
                  lastScheduledWallClockKey: S
                }, this.createSkippedRun(m, v, n, "overlap")), u = !0;
                continue;
              }
              const b = St(),
                I = {
                  id: St(),
                  taskId: m.id,
                  workspaceUri: m.workspaceUri,
                  executionMode: m.executionMode,
                  scheduledFor: v,
                  trigger: "schedule",
                  status: "claimed",
                  claimedAt: n,
                  claimToken: b,
                  claimOwner: e
                },
                B = this.appendRun({
                  ...m,
                  nextRunAt: T,
                  lastScheduledWallClockKey: S
                }, I);
              i[f] = B, d.push({
                task: Tm(B),
                run: Qx(I),
                claimToken: b
              }), u = !0;
            }
            return u && (await this.writeState({
              ...s,
              tasks: i
            })), d;
          });
        }
        async claimManualRun(e, t, n, r) {
          return this.sequencer.queue(Rs, async () => {
            const s = await this.readState(),
              i = [...s.tasks],
              a = i.findIndex(f => f.id === n && f.ownerAuthId === t);
            if (a < 0) return;
            const o = i[a],
              l = this.isLocalWorkspaceBusy(i, o, t);
            if (o.runs.some(f => Si.has(f.status)) || l) return;
            const d = St(),
              u = {
                id: St(),
                taskId: n,
                workspaceUri: o.workspaceUri,
                executionMode: o.executionMode,
                scheduledFor: r,
                trigger: "manual",
                status: "claimed",
                claimedAt: r,
                claimToken: d,
                claimOwner: e
              },
              m = this.appendRun(o, u);
            return i[a] = m, await this.writeState({
              ...s,
              tasks: i
            }), {
              task: Tm(m),
              run: Qx(u),
              claimToken: d
            };
          });
        }
        async claimMissedRunSummary(e, t) {
          return this.sequencer.queue(Rs, async () => {
            const n = await this.readState(),
              r = [],
              s = n.tasks.map(i => {
                if (i.ownerAuthId !== e) return i;
                const a = i.runs.filter(l => l.status === "skipped" && l.skipReason === "missed" && l.missedRunAcknowledgedAt === void 0);
                if (a.length === 0) return i;
                const o = {
                  ...i,
                  runs: i.runs.map(l => l.status === "skipped" && l.skipReason === "missed" && l.missedRunAcknowledgedAt === void 0 ? {
                    ...l,
                    missedRunAcknowledgedAt: t
                  } : l)
                };
                return r.push({
                  task: Tm(o),
                  missedRunCount: a.length,
                  latestScheduledFor: Math.max(...a.map(l => l.scheduledFor))
                }), o;
              });
            return r.length === 0 ? [] : (await this.writeState({
              ...n,
              tasks: s
            }), r.sort((i, a) => a.latestScheduledFor - i.latestScheduledFor));
          });
        }
        async updateRun(e) {
          return this.sequencer.queue(Rs, async () => {
            const t = await this.readState(),
              n = this.findRun(t, e.runId);
            if (!n || n.run.claimToken !== e.claimToken || !this.isAllowedTransition(n.run.status, e.status)) return !1;
            const r = Kxe.has(e.status),
              s = {
                ...n.run,
                status: e.status,
                startedAt: e.status === "running" ? n.run.startedAt ?? e.at : n.run.startedAt,
                completedAt: r ? e.at : void 0,
                agentId: e.agentId ?? n.run.agentId,
                resolvedModel: e.resolvedModel ?? n.run.resolvedModel,
                error: e.error?.slice(0, 300),
                claimToken: r ? void 0 : n.run.claimToken,
                claimOwner: r ? void 0 : n.run.claimOwner
              };
            return await this.writeState(this.replaceRunAndStats(t, {
              taskIndex: n.taskIndex,
              runIndex: n.runIndex,
              run: s,
              now: e.at
            })), !0;
          });
        }
        async setContinuationAgent(e) {
          return this.sequencer.queue(Rs, async () => {
            const t = await this.readState(),
              n = this.findRun(t, e.runId);
            if (!n || n.run.claimToken !== e.claimToken || !Si.has(n.run.status)) return !1;
            const r = t.tasks[n.taskIndex];
            if (r.runTarget !== "same-chat" || r.workspaceKind !== e.workspaceKindAtClaim || !this.isSameWorkspace(r.workspaceUri, n.run.workspaceUri)) return !1;
            if (r.continuationAgentId === e.agentId) return !0;
            const s = [...t.tasks];
            return s[n.taskIndex] = {
              ...r,
              continuationAgentId: e.agentId
            }, await this.writeState({
              ...t,
              tasks: s
            }), !0;
          });
        }
        async requestCancel(e, t, n) {
          let r;
          const s = await this.sequencer.queue(Rs, async () => {
            const i = await this.readState(),
              a = this.findRun(i, t);
            return !a || i.tasks[a.taskIndex].ownerAuthId !== e || !Si.has(a.run.status) || !a.run.claimOwner ? !1 : a.run.status === "claimed" ? (await this.writeState(this.replaceRunAndStats(i, {
              taskIndex: a.taskIndex,
              runIndex: a.runIndex,
              run: {
                ...a.run,
                status: "canceled",
                completedAt: n,
                claimToken: void 0,
                claimOwner: void 0
              },
              now: n
            })), !0) : (r = {
              runId: t,
              claimOwner: a.run.claimOwner
            }, !0);
          });
          return r && this._onDidRequestCancel.fire(r), s;
        }
        async releaseRunsForOwner(e, t) {
          await this.sequencer.queue(Rs, async () => {
            const n = await this.readState();
            let r = !1;
            const s = n.tasks.map(i => {
              const a = this.interruptRuns(i, o => o.claimOwner === e && Si.has(o.status), t, "The Agent Window closed before this run completed");
              return r = r || a.changed, a.task;
            });
            r && (await this.writeState({
              ...n,
              tasks: s
            }));
          });
        }
        validateCreateInput(e) {
          const t = e.ownerAuthId.trim(),
            n = e.name.trim().slice(0, Lxe),
            r = e.prompt.trim().slice(0, Uxe),
            s = e.workspaceId.trim(),
            i = e.workspaceLabel.trim().slice(0, jxe),
            a = qx(e.schedule),
            o = e.timeZone.trim();
          if (!Nxe(e.workspaceKind)) throw new Error("Select a valid local project");
          const l = e.workspaceKind;
          let d, u;
          switch (l) {
            case "none":
              d = s === kd.id && e.workspaceUri.trim().length === 0;
              break;
            case "folder":
            case "multi-root":
              d = !1;
              try {
                u = F.parse(e.workspaceUri);
              } catch {
                throw new Error("Select a valid local project");
              }
              break;
            default:
              {
                const m = l;
                throw new Error(`Unsupported scheduled task workspace kind: ${m}`);
              }
          }
          if (l === "none" && !d) throw new Error("Select a valid local project");
          if (!n) throw new Error("Enter a task name");
          if (!r) throw new Error("Enter task instructions");
          if (!t) throw new Error("Sign in before creating a scheduled task");
          if (!s || !d && (u === void 0 || u.scheme !== $.file || !u.path)) throw new Error("Select a local project");
          if (!Jx(a)) throw new Error("Enter a valid five-field schedule");
          if (!Wxe(o)) throw new Error("Enter a valid IANA timezone");
          if (e.executionMode !== "local") throw new Error("Only local execution is supported");
          if (e.runTarget !== "new-chat" && e.runTarget !== "same-chat") throw new Error("Select a valid run target");
          return {
            ownerAuthId: t,
            name: n,
            prompt: r,
            workspaceId: s,
            workspaceKind: l,
            workspaceUri: u?.toString() ?? "",
            workspaceLabel: i || u?.fsPath || "No project",
            executionMode: e.executionMode,
            runTarget: e.runTarget,
            modelConfig: Dxe(e.modelConfig),
            schedule: a,
            timeZone: o,
            enabled: e.enabled ?? !0
          };
        }
        createSkippedRun(e, t, n, r) {
          return {
            id: St(),
            taskId: e.id,
            workspaceUri: e.workspaceUri,
            executionMode: e.executionMode,
            scheduledFor: t,
            trigger: "schedule",
            status: "skipped",
            claimedAt: n,
            completedAt: n,
            skipReason: r
          };
        }
        isLocalWorkspaceBusy(e, t, n) {
          return e.some(r => r.ownerAuthId === n && r.runs.some(s => Si.has(s.status) && this.isSameWorkspace(s.workspaceUri, t.workspaceUri)));
        }
        isSameWorkspace(e, t) {
          if (!e || !t) return e === t;
          try {
            return yt.isEqual(yt.removeTrailingPathSeparator(F.parse(e)), yt.removeTrailingPathSeparator(F.parse(t)));
          } catch {
            return e === t;
          }
        }
        getNextRunAt(e, t, n) {
          const r = qht(e, t, n);
          if (r === void 0) throw new Error("Could not calculate the next scheduled task occurrence");
          return r;
        }
        appendRun(e, t) {
          const n = [t, ...e.runs],
            r = n.filter(i => Si.has(i.status)),
            s = n.filter(i => !Si.has(i.status)).slice(0, Math.max(0, Vx - r.length));
          return {
            ...e,
            runs: [...r, ...s]
          };
        }
        findRun(e, t) {
          for (let n = 0; n < e.tasks.length; n++) {
            const r = e.tasks[n].runs.findIndex(s => s.id === t);
            if (r >= 0) return {
              taskIndex: n,
              runIndex: r,
              run: e.tasks[n].runs[r]
            };
          }
        }
        replaceRunAndStats(e, {
          taskIndex: t,
          runIndex: n,
          run: r,
          now: s
        }) {
          const i = [...e.tasks],
            a = i[t],
            o = [...a.runs];
          return o[n] = r, i[t] = this.withUpdatedRunStat({
            ...a,
            runs: o
          }, r, s), {
            ...e,
            tasks: i
          };
        }
        withUpdatedRunStat(e, t, n) {
          const r = n - $x,
            s = e.runStats.filter(o => o.at >= r && o.runId !== t.id),
            i = Oxe(t),
            a = i === void 0 ? s : [...s, i];
          return {
            ...e,
            runStats: a.slice(-Ab)
          };
        }
        interruptRuns(e, t, n, r) {
          const s = [],
            i = e.runs.map(o => {
              if (!t(o)) return o;
              const l = {
                ...o,
                status: "interrupted",
                completedAt: n,
                error: r,
                claimToken: void 0,
                claimOwner: void 0
              };
              return s.push(l), l;
            });
          let a = {
            ...e,
            runs: i
          };
          for (const o of s) a = this.withUpdatedRunStat(a, o, n);
          return {
            task: a,
            changed: s.length > 0
          };
        }
        isAllowedTransition(e, t) {
          if (e === t) return !0;
          switch (e) {
            case "claimed":
              return ["starting", "running", "failed", "canceled", "interrupted"].includes(t);
            case "starting":
              return ["running", "failed", "canceled", "interrupted"].includes(t);
            case "running":
              return ["needs_attention", "completed", "failed", "canceled", "interrupted"].includes(t);
            case "needs_attention":
              return ["running", "completed", "failed", "canceled", "interrupted"].includes(t);
            default:
              return !1;
          }
        }
        reconcileOrphanedRuns(e, t) {
          let n = !1;
          const r = e.tasks.map(s => {
            const i = this.interruptRuns(s, a => Si.has(a.status), t, "Cursor restarted before this run completed");
            return n = n || i.changed, i.task;
          });
          return {
            state: n ? {
              ...e,
              tasks: r
            } : e,
            changed: n
          };
        }
        async readState() {
          await this.applicationStorageService.whenReady;
          const e = this.applicationStorageService.get(Zx, -1);
          let t = $xe;
          try {
            if (e) {
              const r = JSON.parse(e),
                s = ngt(r);
              if (s === void 0) throw new Error("Unsupported or malformed scheduled task state");
              t = s;
            }
          } catch (r) {
            throw this.logService.error("[LocalScheduledTasksMainService] Failed to read local scheduled task state", r), new Error("Could not read scheduled task state");
          }
          if (this.startupReconciled) return this.syncDueWake(t.tasks), t;
          const n = this.reconcileOrphanedRuns(t, Date.now());
          return n.changed && (await this.writeState(n.state, !1)), this.startupReconciled = !0, this.syncDueWake(n.state.tasks), n.state;
        }
        async writeState(e, t = !0) {
          await this.applicationStorageService.whenReady, this.applicationStorageService.store(Zx, JSON.stringify(e), -1, 1), await this.applicationStorageService.flush(), this.syncDueWake(e.tasks), t && this._onDidChangeTasks.fire();
        }
      }, Pb = W([w(0, vn), w(1, Z)], Pb);
    }
  });
function zxe(e) {
  return `localAgentMailboxCursor:${e}`;
}
function Yxe(e, t) {
  return e.expiresAtUnixMs + Jxe > t;
}
var Jxe,
  k_,
  Xxe,
  t4,
  Qxe = g({
    "localSubscriptionMailbox.js"() {
      "use strict";

      p(), ne(), Jxe = 336 * 60 * 6e4, k_ = "localAgentMailboxCandidates", Xxe = 256, t4 = Q("localSubscriptionMailboxMainService");
    }
  });
function n4(e) {
  return Zxe.test(e);
}
function Nb(e) {
  const [t, n] = e.offset.split("-").map(BigInt),
    [r, s] = e.than.split("-").map(BigInt);
  return t !== r ? t > r : n > s;
}
function igt(e, t) {
  return e === void 0 || t === void 0 ? e ?? t : Nb({
    offset: t,
    than: e
  }) ? t : e;
}
var Zxe,
  agt = g({
    "streamOffset.js"() {
      "use strict";

      p(), Zxe = /^\d+-\d+$/;
    }
  });
function e4e(e, t) {
  const n = new Map();
  if (e === void 0) return n;
  let r;
  try {
    r = JSON.parse(e);
  } catch {
    return n;
  }
  if (typeof r != "object" || r === null || Array.isArray(r)) return n;
  for (const [s, i] of Object.entries(r)) s.length > 0 && typeof i == "number" && Number.isFinite(i) && Yxe({
    expiresAtUnixMs: i
  }, t) && n.set(s, i);
  return n;
}
function Db(e) {
  return JSON.stringify(Object.fromEntries(e));
}
var $o,
  Ob,
  ogt = g({
    "localSubscriptionMailboxMainService.js"() {
      "use strict";

      p(), le(), re(), j(), Bn(), Qxe(), agt(), te(), zn(), $o = "state", Ob = class extends Y {
        constructor(e, t) {
          super(), this.applicationStorageService = e, this.logService = t, this.sequencer = new CT(), this.claimsByConversation = new Map(), this.claimsByToken = new Map(), this._onDidReleaseClaim = this._register(new N()), this.onDidReleaseClaim = this._onDidReleaseClaim.event, this._onDidChangeCandidates = this._register(new N()), this.onDidChangeCandidates = this._onDidChangeCandidates.event, this._onDidAnnounceSubscriptionsChanged = this._register(new N()), this.onDidAnnounceSubscriptionsChanged = this._onDidAnnounceSubscriptionsChanged.event;
        }
        async announceSubscriptionsChanged(e) {
          e.length !== 0 && this._onDidAnnounceSubscriptionsChanged.fire(e);
        }
        async claim({
          claimOwner: e,
          conversationId: t
        }) {
          if (!(e.length === 0 || t.length === 0)) return this.sequencer.queue($o, async () => {
            const n = this.claimsByConversation.get(t);
            if (n !== void 0 && n.owner !== e) return;
            const r = await this.readCursor(t),
              s = n ?? {
                conversationId: t,
                owner: e,
                token: St()
              };
            return n === void 0 && (this.claimsByConversation.set(t, s), this.claimsByToken.set(s.token, s)), {
              conversationId: t,
              token: s.token,
              afterOffset: r ?? ""
            };
          });
        }
        async commitOffset(e) {
          const {
            claimToken: t,
            offset: n
          } = e;
          return n4(n) ? this.sequencer.queue($o, async () => {
            const r = this.claimsByToken.get(t);
            if (r === void 0 || this.claimsByConversation.get(r.conversationId)?.token !== t) return "claim-lost";
            if (e.purpose === "gap") {
              r.settleFloor = igt(r.settleFloor, n4(e.gapAfterOffset) ? e.gapAfterOffset : void 0);
              const s = await this.readCursor(r.conversationId);
              if (s !== void 0 && r.settleFloor !== void 0 && Nb({
                offset: s,
                than: r.settleFloor
              }) && !Nb({
                offset: n,
                than: s
              })) return "committed";
            } else {
              const s = i => i !== void 0 && !Nb({
                offset: n,
                than: i
              });
              if (s(r.settleFloor) || s(await this.readCursor(r.conversationId))) return "committed";
            }
            return this.persistCursor(r.conversationId, n);
          }) : "not-persisted";
        }
        async release(e) {
          await this.sequencer.queue($o, async () => {
            const t = this.claimsByToken.get(e);
            t !== void 0 && this.releaseClaim(t);
          });
        }
        async releaseClaimsForOwner(e) {
          await this.sequencer.queue($o, async () => {
            for (const t of [...this.claimsByToken.values()]) t.owner === e && this.releaseClaim(t);
          });
        }
        releaseClaim(e) {
          this.claimsByToken.get(e.token) === e && (this.claimsByToken.delete(e.token), this.claimsByConversation.get(e.conversationId) === e && (this.claimsByConversation.delete(e.conversationId), this._onDidReleaseClaim.fire(e.conversationId)));
        }
        async rememberCandidate({
          conversationId: e,
          expiresAtUnixMs: t
        }) {
          e.length === 0 || !Number.isFinite(t) || (await this.sequencer.queue($o, async () => {
            const n = Date.now(),
              r = await this.readCandidates(n),
              s = new Map(r);
            for (Yxe({
              expiresAtUnixMs: t
            }, n) ? s.set(e, t) : s.delete(e); s.size > Xxe;) {
              let a;
              for (const o of s) (a === void 0 || o[1] < a[1]) && (a = o);
              if (a === void 0) break;
              s.delete(a[0]);
            }
            await this.persistCandidatesIfChanged(r, s);
            const i = s.get(e);
            i !== r.get(e) && this._onDidChangeCandidates.fire(i === void 0 ? {
              _tag: "forgotten",
              conversationId: e
            } : {
              _tag: "remembered",
              conversationId: e,
              expiresAtUnixMs: i
            });
          }));
        }
        async forgetCandidate(e) {
          await this.sequencer.queue($o, async () => {
            const t = await this.readCandidates(Date.now());
            if (!t.has(e)) return;
            const n = new Map(t);
            n.delete(e), await this.persistCandidatesIfChanged(t, n), this._onDidChangeCandidates.fire({
              _tag: "forgotten",
              conversationId: e
            });
          });
        }
        async listCandidates() {
          return this.sequencer.queue($o, async () => {
            await this.applicationStorageService.whenReady;
            const e = await this.applicationStorageService.cursorDiskKVGet(k_),
              t = e4e(e, Date.now());
            return e !== void 0 && Db(t) !== e && (await this.persistCandidates(t)), Array.from(t, ([n, r]) => ({
              conversationId: n,
              expiresAtUnixMs: r
            }));
          });
        }
        async readCandidates(e) {
          await this.applicationStorageService.whenReady;
          const t = await this.applicationStorageService.cursorDiskKVGet(k_);
          return e4e(t, e);
        }
        async persistCandidatesIfChanged(e, t) {
          Db(e) !== Db(t) && (await this.persistCandidates(t));
        }
        async persistCandidates(e) {
          try {
            if (e.size === 0) {
              await this.applicationStorageService.cursorDiskKVDelete(k_);
              return;
            }
            await this.applicationStorageService.cursorDiskKVSet(k_, Db(e));
          } catch (t) {
            this.logService.warn("[LocalSubscriptionMailboxMainService] Failed to persist the Local Agent Mailbox candidates", t);
          }
        }
        async readCursor(e) {
          await this.applicationStorageService.whenReady;
          const t = await this.applicationStorageService.cursorDiskKVGet(zxe(e));
          return t !== void 0 && n4(t) ? t : void 0;
        }
        async persistCursor(e, t) {
          try {
            return await this.applicationStorageService.cursorDiskKVSet(zxe(e), t), "committed";
          } catch (n) {
            return this.logService.warn("[LocalSubscriptionMailboxMainService] Failed to persist the mailbox cursor", e, n), "not-persisted";
          }
        }
      }, Ob = W([w(0, vn), w(1, Z)], Ob);
    }
  });
import * as jo from "fs";
import * as t4e from "path";
import { spawn as cgt } from "child_process";
var r4,
  Lb,
  lgt = g({
    "processSamplerMainService.js"() {
      "use strict";

      p(), ne(), te(), ze(), ya(), r4 = Q("processSamplerMainService"), Lb = class {
        constructor(e, t) {
          this.environmentMainService = e, this.logService = t;
        }
        async isAvailable() {
          if (process.platform !== "darwin") return !1;
          try {
            return await jo.promises.access("/usr/bin/sample", jo.constants.X_OK), !0;
          } catch {
            return !1;
          }
        }
        _logsHomeFsPath() {
          return this.environmentMainService.logsHome.fsPath;
        }
        async captureProcessSample(e, t, n = 10, r) {
          if (process.platform !== "darwin") {
            this.logService.trace("[processSampler] Not macOS, skipping.");
            return;
          }
          try {
            await jo.promises.access("/usr/bin/sample", jo.constants.X_OK);
          } catch {
            this.logService.info("[processSampler] '/usr/bin/sample' not found or not executable.");
            return;
          }
          const s = t4e.join(this._logsHomeFsPath(), "exthost-samples");
          await jo.promises.mkdir(s, {
            recursive: !0
          });
          const i = new Date().toISOString().replace(/[:.]/g, "-"),
            a = t4e.join(s, `sample-${t ?? "exthost"}-${e}-${i}.txt`);
          return this.logService.info(`[processSampler] Sampling pid ${e} for ${n} seconds -> ${a}`), new Promise(o => {
            const l = cgt("/usr/bin/sample", [String(e), String(n), "-mayDie", "-file", a]);
            let d = !1,
              u = "";
            l.stderr?.on("data", f => {
              u += f.toString();
            });
            const m = (f, v) => {
              d || (d = !0, f ? (this.logService.info(`[processSampler] Sample saved: ${a}`), o(a)) : (this.logService.warn(`[processSampler] Sample failed for pid ${e}, exit code: ${v}, stderr: ${u}`), o(void 0)));
            };
            l.on("error", f => {
              this.logService.error("[processSampler] spawn error", f), m(!1);
            }), l.on("close", async f => {
              if (f === 0) try {
                await jo.promises.access(a, jo.constants.F_OK), m(!0, f);
              } catch {
                this.logService.warn(`[processSampler] Sample command succeeded but file was not created: ${a}`), m(!1, f);
              } else m(!1, f);
            }), setTimeout(() => {
              try {
                l.kill("SIGKILL");
              } catch {}
              m(!1, -1);
            }, 2e4);
          }).then(async o => {
            if (o && r) try {
              const l = await jo.promises.readFile(o, "utf8");
              Ts(new Error(r), {
                attachments: [{
                  filename: `${t}.txt`,
                  data: l,
                  contentType: "text/plain"
                }],
                captureContext: {
                  tags: {
                    upload_type: `${t}`
                  }
                }
              });
            } catch (l) {
              this.logService.error("[processSampler] Failed to upload sample", l);
            }
            return o;
          });
        }
      }, Lb = W([w(0, je), w(1, Z)], Lb);
    }
  });
import { contentTracing as s4 } from "electron";
import { createReadStream as dgt, promises as ugt } from "fs";
import { createInterface as mgt } from "readline";