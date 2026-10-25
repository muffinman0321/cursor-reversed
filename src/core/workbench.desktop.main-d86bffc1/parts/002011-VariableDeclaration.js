var CGh,
  TGh,
  EGh,
  IGh,
  xGh,
  AGh,
  L5_ = W({
    "connectScmQueryHandler.js"() {
      "use strict";

      I(), Sc(), GNn(), qm(), $u(), uu(), lo(), eh(), sE(), wo(), qE(), t9(), CGh = 2500, TGh = 1e4, EGh = 12e4, IGh = 6e5, xGh = 6e4, AGh = class {
        constructor(e) {
          this.context = e, this.handledToolCalls = new Set(), this.connectInProgress = !1;
        }
        trackDecision(e, t) {
          this.context.trackConnectScmDecision?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: e,
            decision: t
          });
        }
        trackOutcome(e, t, n) {
          this.context.trackConnectScmOutcome?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: e,
            outcome: t,
            durationMs: Date.now() - n
          });
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        getOpenerService() {
          return this.context.instantiationService.invokeFunction(e => e.get(zs));
        }
        async getDashboardClient() {
          return this.context.instantiationService.invokeFunction(t => t.get(ju)).dashboardClient();
        }
        async buildConnectGithubUrl(e) {
          return this.context.instantiationService.invokeFunction(async t => {
            const n = t.get(Xs),
              i = t.get(D1),
              r = await n.getAccessToken();
            if (!r) return;
            const s = n.getAuthIdFromToken(r);
            if (s) return i.getConnectGithubUrl({
              authId: s,
              githubRepo: e
            });
          });
        }
        async isScmConnected(e, t) {
          try {
            return (await e.getScmConnectionStatus(new pCt({
              gheApplication: t
            }))).connected;
          } catch {
            return !1;
          }
        }
        async handleConnectScmRequest(e) {
          const t = e.args?.toolCallId;
          if (!t) return fpe("Missing toolCallId");
          if (this.handledToolCalls.has(t)) return fpe("Connect SCM already handled");
          if (this.connectInProgress) return fpe("A GitHub connect flow is already in progress");
          const n = this.context.instantiationService.invokeFunction(f => f.get(A1));
          if (!XD(n, "scm-integration")) return fpe(xvt);
          this.handledToolCalls.add(t);
          const i = Date.now(),
            r = R5_(e),
            s = M5_(r?.repository),
            o = r?.gheApplication,
            a = this.getToolFormer(),
            c = await this.getDashboardClient(),
            l = new Pkt({
              github: D5_(r),
              instanceHost: e.args?.instanceHost || void 0
            }),
            u = JSON.stringify({
              github: {
                repository: r?.repository ? {
                  owner: r.repository.owner,
                  repo: r.repository.repo
                } : void 0,
                gheApplication: o
              }
            }),
            h = a.getOrCreateBubbleId({
              toolCallId: t,
              toolIndex: 0,
              modelCallId: t,
              toolCallType: ct.CONNECT_SCM,
              params: {
                case: "connectScmParams",
                value: l
              },
              rawArgs: u,
              name: "connect_scm"
            });
          if (a.setBubbleData(h, {
            tool: ct.CONNECT_SCM,
            toolCallId: t,
            name: "connect_scm",
            rawArgs: u,
            params: l,
            additionalData: {
              alreadyConnected: !1,
              connectOutcome: void 0,
              failureReason: void 0
            }
          }), await this.isScmConnected(c, o)) return a.setBubbleData(h, {
            userDecision: "accepted",
            status: "completed",
            additionalData: {
              alreadyConnected: !0,
              connectOutcome: void 0,
              failureReason: void 0
            }
          }), this.handledToolCalls.delete(t), this.trackOutcome(t, "already_connected", i), BOo();
          const p = a.getBubbleData(h);
          if (p?.userDecision !== void 0) return this.handledToolCalls.delete(t), p.userDecision === "accepted" ? this.performConnect(c, {
            githubRepo: s,
            gheApplication: o
          }, h, a, {
            toolCallId: t,
            startedAtMs: i
          }) : (this.trackOutcome(t, "skipped", i), cYt("User skipped connecting GitHub"));
          const g = this.context.composerDataHandle.data.composerId;
          return this.context.trackTrajectoryStopped?.({
            composerId: g,
            invocationID: this.context.generationUUID,
            toolCallId: t,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "connect_scm.needs_approval"
          }), new Promise((f, v) => {
            let b = !1,
              y = () => {},
              w;
            const E = this.context.conversationActionManager.signal,
              x = () => {
                y(), w !== void 0 && clearTimeout(w), E.removeEventListener("abort", D);
              },
              A = L => {
                b || (b = !0, x(), this.handledToolCalls.delete(t), f(L));
              },
              M = (L, O) => {
                b || (this.markConnectFailed(a, h, L), this.trackOutcome(t, O, i), A(fpe(L)));
              },
              D = () => M("Connecting GitHub was canceled", "canceled");
            if (y = a.addPendingDecision(h, ct.CONNECT_SCM, t, L => {
              b || (L ? (b = !0, x(), this.handledToolCalls.delete(t), this.trackDecision(t, "connect"), this.performConnect(c, {
                githubRepo: s,
                gheApplication: o
              }, h, a, {
                toolCallId: t,
                startedAtMs: i
              }).then(f, v)) : (this.trackDecision(t, "skip"), this.trackOutcome(t, "skipped", i), A(cYt("User skipped connecting GitHub"))));
            }, !0), w = setTimeout(() => M("Timed out waiting for a response to the Connect GitHub prompt", "approval_timeout"), this.context.approvalTimeoutMs ?? xGh), E.aborted) {
              D();
              return;
            }
            E.addEventListener("abort", D, {
              once: !0
            });
          });
        }
        async performConnect(e, t, n, i, r) {
          const {
            toolCallId: s,
            startedAtMs: o
          } = r;
          if (this.connectInProgress) {
            const c = "A GitHub connect flow is already in progress";
            return this.markConnectFailed(i, n, c), this.trackOutcome(s, "failed", o), fpe(c);
          }
          this.connectInProgress = !0;
          const a = this.context.conversationActionManager.signal;
          i.setBubbleData(n, {
            status: "loading"
          });
          try {
            const c = await this.buildConnectGithubUrl(t.githubRepo);
            if (c === void 0) {
              const g = "You must be signed in to Cursor to connect GitHub";
              return this.markConnectFailed(i, n, g), this.trackOutcome(s, "failed", o), fpe(g);
            }
            await this.getOpenerService().open(c, {
              openExternal: !0,
              fromUserGesture: !0
            });
            const l = Date.now(),
              u = l + (this.context.connectTimeoutMs ?? IGh);
            for (; Date.now() < u;) {
              if (a.aborted) {
                const f = "Connecting GitHub was canceled";
                return this.markConnectFailed(i, n, f), this.trackOutcome(s, "canceled", o), fpe(f);
              }
              if (i.getBubbleData(n)?.userDecision === "rejected") return this.trackOutcome(s, "skipped", o), cYt("User skipped connecting GitHub");
              if (await this.isScmConnected(e, t.gheApplication)) {
                if (a.aborted) {
                  const f = "Connecting GitHub was canceled";
                  return this.markConnectFailed(i, n, f), this.trackOutcome(s, "canceled", o), fpe(f);
                }
                return i.getBubbleData(n)?.userDecision === "rejected" ? (this.trackOutcome(s, "skipped", o), cYt("User skipped connecting GitHub")) : (i.setBubbleData(n, {
                  status: "completed"
                }), this.trackOutcome(s, "connected", o), BOo());
              }
              const g = Date.now() - l < EGh ? CGh : TGh;
              await P5_(g, a);
            }
            if (a.aborted) {
              const g = "Connecting GitHub was canceled";
              return this.markConnectFailed(i, n, g), this.trackOutcome(s, "canceled", o), fpe(g);
            }
            if (i.getBubbleData(n)?.userDecision === "rejected") return this.trackOutcome(s, "skipped", o), cYt("User skipped connecting GitHub");
            const h = await this.isScmConnected(e, t.gheApplication);
            if (a.aborted) {
              const g = "Connecting GitHub was canceled";
              return this.markConnectFailed(i, n, g), this.trackOutcome(s, "canceled", o), fpe(g);
            }
            if (i.getBubbleData(n)?.userDecision === "rejected") return this.trackOutcome(s, "skipped", o), cYt("User skipped connecting GitHub");
            if (h) return i.setBubbleData(n, {
              status: "completed"
            }), this.trackOutcome(s, "connected", o), BOo();
            const p = "Connecting GitHub timed out";
            return this.markConnectFailed(i, n, p), this.trackOutcome(s, "connect_timeout", o), fpe(p);
          } catch (c) {
            const u = `Failed to connect GitHub: ${c instanceof Error ? c.message : String(c)}`;
            return this.markConnectFailed(i, n, u), this.trackOutcome(s, "failed", o), fpe(u);
          } finally {
            this.connectInProgress = !1;
          }
        }
        markConnectFailed(e, t, n) {
          e.setBubbleData(t, {
            status: "cancelled",
            additionalData: {
              connectOutcome: "failed",
              failureReason: n
            }
          });
        }
      };
    }
  }),
  N5_ = W({
    "index.js"() {
      "use strict";

      I(), L5_();
    }
  }),
  O5_ = W({
    "index.js"() {
      "use strict";

      I(), xL_(), RL_(), DL_(), l5_(), h5_(), Eor(), y5_(), k5_(), I5_(), A5_(), N5_();
    }
  });
function F5_(e, t) {
  if (!e.approved) return new vTt({
    approved: !1,
    reason: e.reason
  });
  const n = (e.allowlistEntries ?? []).filter(i => t.includes(i));
  return new vTt({
    approved: !0,
    allowlistEntries: n
  });
}
function B5_(e) {
  const t = e.toolCallId,
    n = e.operation?.details;
  switch (n?.case) {
    case "shell":
      {
        const i = n.value;
        return {
          toolCallId: t,
          operation: {
            type: "shell",
            details: {
              command: i.command,
              workingDirectory: i.workingDirectory,
              timeout: i.timeout,
              reason: i.reason,
              hookSource: RGh(i.hookSource),
              isSandboxAvailable: i.isSandboxAvailable,
              isSandboxEnabled: i.isSandboxEnabled,
              canAllowlist: i.canAllowlist,
              notAllowedCommands: i.notAllowedCommands,
              suggestedAllowlistEntries: i.suggestedAllowlistEntries,
              smartModeApprovalReason: i.smartModeApprovalReason,
              smartModeApprovalRequestId: i.smartModeApprovalRequestId
            }
          }
        };
      }
    case "write":
      {
        const i = n.value;
        return {
          toolCallId: t,
          operation: {
            type: "write",
            details: {
              path: i.path,
              reason: i.reason,
              isNewFile: i.isNewFile,
              diffString: i.diffString,
              before: i.before,
              after: i.after,
              blockReason: U5_(i.blockReason)
            }
          }
        };
      }
    case "read":
      return {
        toolCallId: t,
        operation: {
          type: "read",
          details: {
            path: n.value.path,
            reason: n.value.reason
          }
        }
      };
    case "delete":
      return {
        toolCallId: t,
        operation: {
          type: "delete",
          details: {
            path: n.value.path
          }
        }
      };
    case "mcp":
      {
        const i = n.value;
        return {
          toolCallId: t,
          operation: {
            type: "mcp",
            details: {
              name: i.name,
              toolName: i.toolName,
              providerIdentifier: i.providerIdentifier,
              source: i.source,
              args: Object.fromEntries(Object.entries(i.args).map(([r, s]) => [r, s.toJson()])),
              reason: i.reason,
              hookSource: RGh(i.hookSource),
              canAllowlist: i.canAllowlist,
              smartModeApprovalReason: i.smartModeApprovalReason,
              smartModeApprovalRequestId: i.smartModeApprovalRequestId
            }
          }
        };
      }
    case void 0:
      return;
  }
}
function RGh(e) {
  switch (e) {
    case gTt.USER:
      return "user";
    case gTt.PROJECT:
      return "project";
    case gTt.ENTERPRISE:
      return "enterprise";
    case gTt.TEAM:
      return "team";
    default:
      return;
  }
}
function U5_(e) {
  switch (e) {
    case t4n.OUT_OF_WORKSPACE:
      return "outOfWorkspace";
    case t4n.PROTECTED_CONFIG:
      return "protectedConfig";
    case t4n.WORKSPACE_WRITE:
      return "workspaceWrite";
    default:
      return;
  }
}
var MGh,
  $5_ = W({
    "hostApprovalQueryHandler.js"() {
      "use strict";

      I(), iH(), ej(), yi(), JKt(), qZ(), mor(), MGh = class {
        constructor(e) {
          this.context = e;
        }
        async handleExecApproval(e, t) {
          const n = B5_(t);
          if (n === void 0) return new vTt({
            approved: !1,
            reason: "The approval has no operation"
          });
          const i = this.context.instantiationService.invokeFunction(s => s.get(NTt)),
            r = () => {
              const s = e.signal.reason;
              if (s instanceof SOo && s.resolution.case === "execApproval") {
                const {
                  approved: o,
                  allowlistEntries: a
                } = s.resolution.value;
                i.settleApprovalRequest(this.context.composerDataHandle, n, {
                  approved: o,
                  allowlistEntries: a
                });
              }
            };
          if (e.signal.aborted) throw r(), new vb("The approval was withdrawn before its card was drawn.");
          e.signal.addEventListener("abort", r, {
            once: !0
          });
          try {
            const s = await i.handleApprovalRequest(this.context.composerDataHandle, n, e.signal);
            if (e.signal.aborted) throw new vb("The approval was withdrawn.");
            return F5_(s, t.offeredAllowlistEntries);
          } finally {
            e.signal.removeEventListener("abort", r);
          }
        }
        async handleMcpElicitation(e, t) {
          let n;
          try {
            n = JSON.parse(t.elicitation?.requestedSchemaJson ?? "");
          } catch {
            return new Xit({
              action: _Tt.CANCEL
            });
          }
          if (e.signal.aborted) throw new vb("The MCP form was withdrawn before it opened.");
          const i = this.context.instantiationService.invokeFunction(o => o.get($0)),
            r = () => {
              t.toolCallId && i.clearElicitationRequestsForToolCall(t.toolCallId);
            };
          e.signal.addEventListener("abort", r, {
            once: !0
          });
          let s;
          try {
            s = await i.handleElicitationRequest(t.serverName, t.toolName, t.toolCallId || void 0, {
              message: t.elicitation?.message ?? "",
              requestedSchema: n
            });
          } finally {
            e.signal.removeEventListener("abort", r);
          }
          if (e.signal.aborted) throw new vb("The MCP form was closed without an answer.");
          switch (s.action) {
            case "accept":
              return new Xit({
                action: _Tt.ACCEPT,
                content: s.content === void 0 ? void 0 : rd.fromJson(s.content)
              });
            case "decline":
              return new Xit({
                action: _Tt.DECLINE
              });
            case "cancel":
              return new Xit({
                action: _Tt.CANCEL
              });
          }
        }
      };
    }
  });
function H5_(e, t) {
  if (e.length <= t) return e.length;
  for (let s = t; s > 0; s--) if (/\s/.test(e[s - 1])) return s;
  const n = e.slice(0, t + DGh),
    i = PGh.segment(n).containing(t);
  if (i.index > 0) return i.index;
  const r = LGh.segment(n).containing(t);
  return r.index > 0 ? r.index : r.segment.length;
}
var UOo,
  DGh,
  PGh,
  LGh,
  $Oo,
  NGh,
  W5_ = W({
    "textDeltaCoalescer.js"() {
      "use strict";

      I(), Jt(), ro(), C6(), UOo = Object.freeze({
        targetCharsPerFrame: 0,
        maxLagFrames: 8,
        barrierMaxWaitMs: 0
      }), DGh = 32, PGh = gYe.Segmenter(void 0, {
        granularity: "word"
      }), LGh = gYe.Segmenter(void 0, {
        granularity: "grapheme"
      }), $Oo = class sZm {
        constructor(t, n, i) {
          this.onFlush = t, this.pacingHooks = n, this.disposed = !1, this.lastFlushMs = 0, this.drainWaiters = [], this.schedule = i?.schedule ?? (r => E_(rn, r)), this.cancel = i?.cancel ?? (r => r.dispose()), this.now = i?.now ?? (() => Date.now()), this.scheduleTimeout = i?.scheduleTimeout ?? ((r, s) => setTimeout(r, s)), this.cancelTimeout = i?.cancelTimeout ?? (r => clearTimeout(r));
        }
        get pacing() {
          return this.pacingSnapshot ??= this.pacingHooks?.getOptions?.() ?? UOo, this.pacingSnapshot.targetCharsPerFrame > 0 && this.pacingHooks?.isActive?.() === !1 ? UOo : this.pacingSnapshot;
        }
        enqueue(t, n) {
          if (n.length !== 0) {
            if (this.pending !== void 0 ? this.pending.text += n : this.pending = {
              ctx: t,
              text: n
            }, this.disposed) {
              this.flush();
              return;
            }
            this.frameHandle === void 0 && this.scheduleFrame();
          }
        }
        scheduleFrame() {
          this.frameHandle = this.schedule(() => {
            if (this.frameHandle = void 0, this.now() - this.lastFlushMs < sZm.MIN_FRAME_FLUSH_INTERVAL_MS) {
              this.scheduleFrame();
              return;
            }
            this.flushFrame();
          });
        }
        flushFrame() {
          const t = this.pending;
          if (t === void 0) {
            this.resolveDrainWaiters();
            return;
          }
          const n = this.pacing;
          if (n.targetCharsPerFrame <= 0 || t.text.length <= n.targetCharsPerFrame) {
            this.flush();
            return;
          }
          const i = this.drainFramesRemaining ?? n.maxLagFrames,
            r = Math.max(n.targetCharsPerFrame, Math.ceil(t.text.length / Math.max(1, i)));
          this.drainFramesRemaining !== void 0 && (this.drainFramesRemaining = Math.max(1, this.drainFramesRemaining - 1));
          const s = H5_(t.text, r),
            o = t.text.slice(0, s),
            a = t.text.slice(s);
          this.pending = a.length > 0 ? {
            ctx: t.ctx,
            text: a
          } : void 0, this.lastFlushMs = this.now(), this.onFlush(t.ctx, o), this.pending !== void 0 ? this.frameHandle === void 0 && this.scheduleFrame() : this.resolveDrainWaiters();
        }
        flush() {
          this.cancelScheduledFrame();
          const t = this.pending;
          if (t === void 0) {
            this.resolveDrainWaiters();
            return;
          }
          this.pending = void 0, this.lastFlushMs = this.now(), this.onFlush(t.ctx, t.text), this.resolveDrainWaiters();
        }
        flushGracefully() {
          const t = this.pending;
          if (t === void 0) return Promise.resolve();
          const n = this.pacing;
          return this.disposed || n.targetCharsPerFrame <= 0 || n.barrierMaxWaitMs <= 0 || t.text.length <= n.targetCharsPerFrame ? (this.flush(), Promise.resolve()) : new Promise(i => {
            this.drainFramesRemaining ??= Math.max(1, n.maxLagFrames);
            const r = this.scheduleTimeout(() => this.flush(), n.barrierMaxWaitMs);
            this.drainWaiters.push(() => {
              this.cancelTimeout(r), i();
            }), this.frameHandle === void 0 && this.scheduleFrame();
          });
        }
        resolveDrainWaiters() {
          if (this.drainFramesRemaining = void 0, this.drainWaiters.length === 0) return;
          const t = this.drainWaiters;
          this.drainWaiters = [];
          for (const n of t) n();
        }
        dropPending() {
          this.cancelScheduledFrame(), this.pending = void 0, this.resolveDrainWaiters();
        }
        cancelScheduledFrame() {
          this.frameHandle !== void 0 && (this.cancel(this.frameHandle), this.frameHandle = void 0);
        }
        dispose() {
          this.disposed = !0, this.flush();
        }
        disposeWithoutFlush() {
          this.disposed = !0, this.dropPending();
        }
      }, $Oo.MIN_FRAME_FLUSH_INTERVAL_MS = 16, NGh = $Oo;
    }
  }),
  HOo,
  OGh,
  G5_ = W({
    "partialToolCallCoalescer.js"() {
      "use strict";

      I(), Jt(), ro(), HOo = class oZm {
        constructor(t, n) {
          this.onFlush = t, this.pending = new Map(), this.lastFlushMs = 0, this.disposed = !1, this.schedule = n?.schedule ?? (i => E_(rn, i)), this.cancel = n?.cancel ?? (i => i.dispose()), this.now = n?.now ?? (() => Date.now());
        }
        enqueue(t, n) {
          if (this.pending.set(t, n), this.disposed) {
            this.flush();
            return;
          }
          this.frameHandle === void 0 && this.scheduleFrame();
        }
        scheduleFrame() {
          this.frameHandle = this.schedule(() => {
            if (this.frameHandle = void 0, this.now() - this.lastFlushMs < oZm.MIN_FRAME_FLUSH_INTERVAL_MS) {
              this.scheduleFrame();
              return;
            }
            this.flush();
          });
        }
        flush() {
          if (this.cancelScheduledFrame(), this.pending.size === 0) return;
          const t = new Map(this.pending);
          this.pending.clear(), this.lastFlushMs = this.now(), this.onFlush(t);
        }
        dropPending() {
          this.cancelScheduledFrame(), this.pending.clear();
        }
        cancelScheduledFrame() {
          this.frameHandle !== void 0 && (this.cancel(this.frameHandle), this.frameHandle = void 0);
        }
        dispose() {
          this.disposed = !0, this.flush();
        }
      }, HOo.MIN_FRAME_FLUSH_INTERVAL_MS = 16, OGh = HOo;
    }
  });
function j5_(e, t) {
  return e?.type !== kr.AI || e.capabilityType !== void 0 || !t;
}
function V5_(e, t) {
  return t?.startedAtMs === void 0 ? void 0 : {
    startedAtMs: t.startedAtMs,
    bubbleId: e
  };
}
function q5_({
  message: e,
  startedAtMs: t,
  bubblesFromLast: n
}) {
  if (e === void 0 || t !== e.startedAtMs) return;
  let i = !0;
  for (const r of n) {
    if (r === void 0 || i && r.bubbleId === e.bubbleId) return;
    if (i = !1, r.bubbleId === e.bubbleId) return r.bubbleId;
    if (r.capabilityType !== fs.TOOL_FORMER && r.capabilityType !== fs.THINKING) return;
  }
}
function z5_(e) {
  return Kqt({
    ...Ef(),
    codeBlocks: [],
    type: kr.AI,
    text: ""
  }, e);
}
function FGh(e) {
  return e?.capabilityType === fs.THINKING && e.thinkingDurationMs === void 0;
}
function K5_(e) {
  return Kqt({
    ...Ef(),
    type: kr.AI,
    text: "",
    capabilityType: fs.THINKING
  }, e);
}
function Y5_(e) {
  return {
    text: e?.text ?? "",
    signature: e?.signature ?? ""
  };
}
function X5_(e, t) {
  return {
    text: (e?.text ?? "") + t,
    signature: e?.signature ?? ""
  };
}
function Z5_(e) {
  switch (e) {
    case DGt.CODEX:
      return L8e.CODEX;
    case DGt.GPT5:
      return L8e.GPT5;
    case DGt.DEFAULT:
    case DGt.UNSPECIFIED:
    case void 0:
    default:
      return L8e.DEFAULT;
  }
}
function Q5_(e) {
  return {
    ...Ef(),
    codeBlocks: [],
    type: kr.AI,
    text: "",
    capabilityType: fs.TOOL_FORMER,
    toolFormerData: e
  };
}
function J5_({
  incoming: e,
  previous: t
}) {
  return e.additionalData === void 0 ? t?.additionalData : e.tool === ct.READ_MCP_RESOURCE && t?.tool === ct.READ_MCP_RESOURCE && e.additionalData.status === "pending" && e.additionalData.reviewData === void 0 && t.additionalData?.reviewData !== void 0 ? {
    ...t.additionalData,
    ...e.additionalData,
    reviewData: t.additionalData.reviewData
  } : e.additionalData;
}
function e9_({
  incoming: e,
  previous: t
}) {
  if (t === void 0) return e;
  const n = e,
    i = t,
    r = {};
  for (const a of Object.keys(n)) a === "params" || a === "result" || a === "additionalData" || a === "attachments" || a === "userDecision" || Object.is(n[a], i[a]) || (r[a] = n[a]);
  const s = e.tool !== void 0 && e.tool !== t.tool;
  e.params !== void 0 ? r.params = e.params : s && t.params !== void 0 && (r.params = void 0), e.result !== void 0 ? r.result = e.result : s && t.result !== void 0 && (r.result = void 0), e.attachments !== void 0 && (r.attachments = e.attachments), e.userDecision !== void 0 && (r.userDecision = e.userDecision);
  const o = J5_({
    incoming: e,
    previous: t
  });
  return o !== t.additionalData && (r.additionalData = o), Object.keys(r).length === 0 ? t : r;
}
var t9_ = W({
  "liveTurnBubbles.js"() {
    "use strict";

    I(), Md(), qm(), Nu(), uu(), If(), XTo();
  }
});
function n9_({
  turnKey: e,
  rowIds: t,
  hints: n
}) {
  const i = n.stepIndicesOfTurn(e);
  for (const r of t) {
    if (Woe(r) !== e) continue;
    const s = Qmh(r);
    s !== void 0 && i.push(s);
  }
  return i;
}
function i9_({
  turnKey: e,
  rowIds: t,
  hints: n,
  toolCallId: i,
  occurrence: r
}) {
  n.stepIndicesOf({
    turnKey: e,
    toolCallId: i
  }).length === r && n.record({
    turnKey: e,
    stepIndex: BGh({
      turnKey: e,
      rowIds: t,
      hints: n
    }),
    toolCallId: i
  });
}
function BGh(e) {
  return egh(n9_(e));
}
function r9_({
  isTaken: e,
  ...t
}) {
  const n = BBn({
    turnKey: t.turnKey,
    slot: wko(BGh(t))
  });
  return e(n) ? void 0 : n;
}
function s9_({
  turnKey: e,
  toolCallId: t,
  priorOccurrences: n = 0,
  isTaken: i
}) {
  if (t.length !== 0) for (let r = n;; r++) {
    const s = BBn({
      turnKey: e,
      slot: Cko(t, r)
    });
    if (!i(s)) return s;
  }
}
function UGh({
  headers: e,
  announcedMessageId: t,
  turnKey: n,
  toolCallId: i,
  toolCallIdOf: r,
  before: s = e.length
}) {
  const o = WOo(e, t),
    a = o === void 0 ? e.length : $Gh(e, o);
  let c = 0;
  return e.forEach((l, u) => {
    const h = Woe(l.bubbleId) === n || o !== void 0 && u > o && u < a;
    u < s && h && l.type !== kr.HUMAN && r(l) === i && c++;
  }), c;
}
function o9_({
  headers: e,
  announcedMessageId: t,
  turnKey: n,
  rowId: i,
  toolCallId: r,
  toolCallIdOf: s
}) {
  const o = Eko(i);
  if (o !== void 0) return Woe(i) === n && o.toolCallId === r ? o.occurrence : void 0;
  if (Woe(i) !== void 0) return;
  const a = e.findIndex(l => l.bubbleId === i),
    c = WOo(e, t);
  if (!(a < 0 || c === void 0 || a <= c || a >= $Gh(e, c))) return UGh({
    headers: e,
    announcedMessageId: t,
    turnKey: n,
    toolCallId: r,
    toolCallIdOf: s,
    before: a
  });
}
function WOo(e, t) {
  let n;
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i];
    if (r.type === kr.HUMAN) {
      if (t !== void 0) {
        if (r.bubbleId === t || r.serverBubbleId === t) return i;
        continue;
      }
      if (r.serverBubbleId) return i;
      n ??= i;
    }
  }
  return n;
}
function $Gh(e, t) {
  for (let n = t + 1; n < e.length; n++) {
    const i = e[n];
    if (i.type === kr.HUMAN && i.serverBubbleId) return n;
  }
  return e.length;
}
function a9_(e, t) {
  const n = WOo(e, t),
    i = n === void 0 ? void 0 : e[n],
    r = t !== void 0 ? TQi(t) : i === void 0 ? void 0 : TQi(i.serverBubbleId || i.bubbleId);
  if (r === void 0) return;
  const s = e.filter(o => Woe(o.bubbleId) === r).map(o => o.bubbleId);
  return {
    turnKey: r,
    rowIds: s
  };
}
var c9_ = W({
  "liveRowKeys.js"() {
    "use strict";

    I(), Nu(), Vnt();
  }
});
function l9_() {
  let e = {
      parentResponse: "",
      alternateResponse: "",
      phase: "waiting",
      selected: void 0,
      parentDwellMs: 0,
      alternateDwellMs: 0
    },
    t = {
      activePosition: "a"
    };
  const n = new Set();
  let i,
    r,
    s = !1,
    o = !1;
  const a = () => {
    e.phase !== "complete" || !s || i === void 0 || o || (o = !0, i({
      selectedCandidate: e.selected,
      parentDwellMs: e.parentDwellMs,
      alternateDwellMs: e.alternateDwellMs
    }));
  };
  return {
    getSnapshot: () => e,
    subscribe: c => (n.add(c), () => n.delete(c)),
    update: c => {
      e = {
        ...e,
        ...c
      };
      for (const l of n) l();
    },
    getViewState: () => t,
    updateViewState: c => {
      t = {
        ...t,
        ...c
      };
    },
    setOutcomeHandler: c => {
      i = c, a();
    },
    setBeforeOutcomeFinalize: c => {
      r = c;
    },
    finalizeOutcome: () => {
      e.phase !== "complete" || o || (r?.(), s = !0, a());
    }
  };
}
function HGh(e) {
  let t = n2e.get(e);
  if (t !== void 0) return t;
  const [n, i] = $t(0, {
    internal: !0
  });
  return t = {
    comparisons: new Map(),
    revision: n,
    setRevision: i
  }, n2e.set(e, t), t;
}
function Aor(e) {
  e.setRevision(t => t + 1);
}
function WGh(e, t) {
  const n = HGh(e);
  for (const o of n.comparisons.keys()) o !== t.generationId && (n.comparisons.get(o)?.state.session.finalizeOutcome(), n.comparisons.delete(o));
  const i = n.comparisons.get(t.generationId);
  if (i?.state.session.getSnapshot().phase === "complete") return;
  if (i?.state.comparisonId === t.comparisonId) {
    i.parentResponse.length === 0 && t.parentResponse.length > 0 && (i.parentResponse = t.parentResponse, i.state.parentInvocationId = t.parentInvocationId, i.state.session.update({
      phase: "streaming"
    }));
    return;
  }
  i?.state.session.finalizeOutcome();
  const r = l9_();
  t.parentResponse.length > 0 && r.update({
    phase: "streaming"
  });
  const s = {
    state: {
      comparisonId: t.comparisonId,
      generationId: t.generationId,
      displayOrder: t.displayOrder,
      parentInvocationId: t.parentInvocationId,
      alternateInvocationId: t.alternateInvocationId,
      comparisonConfigId: t.comparisonConfigId,
      alternateModelId: t.alternateModelId,
      session: r
    },
    parentResponse: t.parentResponse,
    alternateResponse: ""
  };
  n.comparisons.set(t.generationId, s), Aor(n);
}
function GGh(e, t, n, i) {
  const r = n2e.get(e)?.comparisons.get(t);
  r?.state.comparisonId !== n || r.state.session.getSnapshot().phase !== "streaming" || (r.alternateResponse += i);
}
function jGh(e, t, n) {
  const i = n2e.get(e)?.comparisons.get(t);
  if (i?.state.comparisonId !== n || i.state.session.getSnapshot().phase !== "streaming") return;
  if (i.parentResponse.trim().length === 0 || i.alternateResponse.trim().length === 0) {
    Ror(e, t, n);
    return;
  }
  i.state.session.update({
    parentResponse: i.parentResponse,
    alternateResponse: i.alternateResponse,
    phase: "complete"
  });
  const r = n2e.get(e);
  r !== void 0 && Aor(r);
}
function Ror(e, t, n) {
  const i = n2e.get(e),
    r = i?.comparisons.get(t);
  i === void 0 || r === void 0 || n !== void 0 && r.state.comparisonId !== n || (r.state.session.finalizeOutcome(), i.comparisons.delete(t), Aor(i));
}
function Mor(e, t, n) {
  const i = n2e.get(e)?.comparisons.get(t);
  i?.state.comparisonId === n && i.state.session.getSnapshot().phase !== "complete" && Ror(e, t, n);
}
function u9_(e, t) {
  const n = n2e.get(e)?.comparisons.get(t);
  n !== void 0 && n.state.session.getSnapshot().phase !== "complete" && Ror(e, t);
}
function d9_(e, t) {
  const n = n2e.get(e);
  if (n === void 0) return;
  let i = !1;
  for (const r of n.comparisons.keys()) r !== t && (n.comparisons.get(r)?.state.session.finalizeOutcome(), n.comparisons.delete(r), i = !0);
  i && Aor(n);
}
function VGh(e, t) {
  const n = HGh(e);
  return n.revision(), n.comparisons.get(t)?.state;
}
var n2e,
  GOo = W({
    "responseComparisonState.js"() {
      "use strict";

      I(), ti(), n2e = new WeakMap();
    }
  }),
  jOo = {};
rc(jOo, {
  AgentResponseAdapter: () => crt,
  parseLegacyRoutedModelNotice: () => KGh,
  shouldInlineQueuedFollowup: () => YGh,
  textDeltaCountsAsFirstToken: () => qGh,
  thinkingStyleCarriedToTextBubble: () => zGh
});
function h9_(e, t = 16) {
  const n = e.split(/(\s+)/),
    i = [];
  let r = "";
  for (const s of n) r += s, r.length >= t && (i.push(r), r = "");
  return r.length > 0 && (i.length > 0 && r.trim().length === 0 ? i[i.length - 1] += r : i.push(r)), i;
}
function qGh(e) {
  return e.text.length > 0 && !e.isServerNotice;
}
function zGh(e) {
  if (!(e?.type !== kr.AI || e.capabilityType !== fs.THINKING)) return e.thinkingStyle;
}
function KGh(e) {
  if (!e.isServerNotice) return;
  const t = QGh.exec(e.text)?.[1];
  return t === void 0 || t.length === 0 ? void 0 : t;
}
function YGh(e) {
  return !e.isLocalMode && !e.isAgentHostEnabled && !e.isNewRequestIdGateEnabled();
}