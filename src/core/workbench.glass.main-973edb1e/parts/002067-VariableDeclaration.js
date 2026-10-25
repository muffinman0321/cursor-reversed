var ZBf,
  JBf,
  e7f,
  t7f,
  n7f,
  i7f,
  Bh0 = L({
    "connectScmQueryHandler.js"() {
      "use strict";

      E(), _a(), Bsi(), og(), Mu(), Lu(), kc(), jc(), s_(), Rs(), uI(), sU(), ZBf = 2500, JBf = 1e4, e7f = 12e4, t7f = 6e5, n7f = 6e4, i7f = class {
        constructor(t) {
          this.context = t, this.handledToolCalls = new Set(), this.connectInProgress = !1;
        }
        trackDecision(t, e) {
          this.context.trackConnectScmDecision?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: t,
            decision: e
          });
        }
        trackOutcome(t, e, n) {
          this.context.trackConnectScmOutcome?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: t,
            outcome: e,
            durationMs: Date.now() - n
          });
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        getOpenerService() {
          return this.context.instantiationService.invokeFunction(t => t.get(oc));
        }
        async getDashboardClient() {
          return this.context.instantiationService.invokeFunction(e => e.get(Ql)).dashboardClient();
        }
        async buildConnectGithubUrl(t) {
          return this.context.instantiationService.invokeFunction(async e => {
            const n = e.get(ts),
              i = e.get(Fv),
              r = await n.getAccessToken();
            if (!r) return;
            const s = n.getAuthIdFromToken(r);
            if (s) return i.getConnectGithubUrl({
              authId: s,
              githubRepo: t
            });
          });
        }
        async isScmConnected(t, e) {
          try {
            return (await t.getScmConnectionStatus(new Vqt({
              gheApplication: e
            }))).connected;
          } catch {
            return !1;
          }
        }
        async handleConnectScmRequest(t) {
          const e = t.args?.toolCallId;
          if (!e) return cTe("Missing toolCallId");
          if (this.handledToolCalls.has(e)) return cTe("Connect SCM already handled");
          if (this.connectInProgress) return cTe("A GitHub connect flow is already in progress");
          const n = this.context.instantiationService.invokeFunction(f => f.get(zT));
          if (!dL(n, "scm-integration")) return cTe(Nmn);
          this.handledToolCalls.add(e);
          const i = Date.now(),
            r = Nh0(t),
            s = Lh0(r?.repository),
            o = r?.gheApplication,
            a = this.getToolFormer(),
            l = await this.getDashboardClient(),
            c = new EBt({
              github: Oh0(r),
              instanceHost: t.args?.instanceHost || void 0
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
            d = a.getOrCreateBubbleId({
              toolCallId: e,
              toolIndex: 0,
              modelCallId: e,
              toolCallType: St.CONNECT_SCM,
              params: {
                case: "connectScmParams",
                value: c
              },
              rawArgs: u,
              name: "connect_scm"
            });
          if (a.setBubbleData(d, {
            tool: St.CONNECT_SCM,
            toolCallId: e,
            name: "connect_scm",
            rawArgs: u,
            params: c,
            additionalData: {
              alreadyConnected: !1,
              connectOutcome: void 0,
              failureReason: void 0
            }
          }), await this.isScmConnected(l, o)) return a.setBubbleData(d, {
            userDecision: "accepted",
            status: "completed",
            additionalData: {
              alreadyConnected: !0,
              connectOutcome: void 0,
              failureReason: void 0
            }
          }), this.handledToolCalls.delete(e), this.trackOutcome(e, "already_connected", i), YSl();
          const h = a.getBubbleData(d);
          if (h?.userDecision !== void 0) return this.handledToolCalls.delete(e), h.userDecision === "accepted" ? this.performConnect(l, {
            githubRepo: s,
            gheApplication: o
          }, d, a, {
            toolCallId: e,
            startedAtMs: i
          }) : (this.trackOutcome(e, "skipped", i), hPn("User skipped connecting GitHub"));
          const p = this.context.composerDataHandle.data.composerId;
          return this.context.trackTrajectoryStopped?.({
            composerId: p,
            invocationID: this.context.generationUUID,
            toolCallId: e,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "connect_scm.needs_approval"
          }), new Promise((f, g) => {
            let _ = !1,
              b = () => {},
              y;
            const S = this.context.conversationActionManager.signal,
              k = () => {
                b(), y !== void 0 && clearTimeout(y), S.removeEventListener("abort", I);
              },
              w = A => {
                _ || (_ = !0, k(), this.handledToolCalls.delete(e), f(A));
              },
              T = (A, P) => {
                _ || (this.markConnectFailed(a, d, A), this.trackOutcome(e, P, i), w(cTe(A)));
              },
              I = () => T("Connecting GitHub was canceled", "canceled");
            if (b = a.addPendingDecision(d, St.CONNECT_SCM, e, A => {
              _ || (A ? (_ = !0, k(), this.handledToolCalls.delete(e), this.trackDecision(e, "connect"), this.performConnect(l, {
                githubRepo: s,
                gheApplication: o
              }, d, a, {
                toolCallId: e,
                startedAtMs: i
              }).then(f, g)) : (this.trackDecision(e, "skip"), this.trackOutcome(e, "skipped", i), w(hPn("User skipped connecting GitHub"))));
            }, !0), y = setTimeout(() => T("Timed out waiting for a response to the Connect GitHub prompt", "approval_timeout"), this.context.approvalTimeoutMs ?? n7f), S.aborted) {
              I();
              return;
            }
            S.addEventListener("abort", I, {
              once: !0
            });
          });
        }
        async performConnect(t, e, n, i, r) {
          const {
            toolCallId: s,
            startedAtMs: o
          } = r;
          if (this.connectInProgress) {
            const l = "A GitHub connect flow is already in progress";
            return this.markConnectFailed(i, n, l), this.trackOutcome(s, "failed", o), cTe(l);
          }
          this.connectInProgress = !0;
          const a = this.context.conversationActionManager.signal;
          i.setBubbleData(n, {
            status: "loading"
          });
          try {
            const l = await this.buildConnectGithubUrl(e.githubRepo);
            if (l === void 0) {
              const p = "You must be signed in to Cursor to connect GitHub";
              return this.markConnectFailed(i, n, p), this.trackOutcome(s, "failed", o), cTe(p);
            }
            await this.getOpenerService().open(l, {
              openExternal: !0,
              fromUserGesture: !0
            });
            const c = Date.now(),
              u = c + (this.context.connectTimeoutMs ?? t7f);
            for (; Date.now() < u;) {
              if (a.aborted) {
                const f = "Connecting GitHub was canceled";
                return this.markConnectFailed(i, n, f), this.trackOutcome(s, "canceled", o), cTe(f);
              }
              if (i.getBubbleData(n)?.userDecision === "rejected") return this.trackOutcome(s, "skipped", o), hPn("User skipped connecting GitHub");
              if (await this.isScmConnected(t, e.gheApplication)) {
                if (a.aborted) {
                  const f = "Connecting GitHub was canceled";
                  return this.markConnectFailed(i, n, f), this.trackOutcome(s, "canceled", o), cTe(f);
                }
                return i.getBubbleData(n)?.userDecision === "rejected" ? (this.trackOutcome(s, "skipped", o), hPn("User skipped connecting GitHub")) : (i.setBubbleData(n, {
                  status: "completed"
                }), this.trackOutcome(s, "connected", o), YSl());
              }
              const p = Date.now() - c < e7f ? ZBf : JBf;
              await Fh0(p, a);
            }
            if (a.aborted) {
              const p = "Connecting GitHub was canceled";
              return this.markConnectFailed(i, n, p), this.trackOutcome(s, "canceled", o), cTe(p);
            }
            if (i.getBubbleData(n)?.userDecision === "rejected") return this.trackOutcome(s, "skipped", o), hPn("User skipped connecting GitHub");
            const d = await this.isScmConnected(t, e.gheApplication);
            if (a.aborted) {
              const p = "Connecting GitHub was canceled";
              return this.markConnectFailed(i, n, p), this.trackOutcome(s, "canceled", o), cTe(p);
            }
            if (i.getBubbleData(n)?.userDecision === "rejected") return this.trackOutcome(s, "skipped", o), hPn("User skipped connecting GitHub");
            if (d) return i.setBubbleData(n, {
              status: "completed"
            }), this.trackOutcome(s, "connected", o), YSl();
            const h = "Connecting GitHub timed out";
            return this.markConnectFailed(i, n, h), this.trackOutcome(s, "connect_timeout", o), cTe(h);
          } catch (l) {
            const u = `Failed to connect GitHub: ${l instanceof Error ? l.message : String(l)}`;
            return this.markConnectFailed(i, n, u), this.trackOutcome(s, "failed", o), cTe(u);
          } finally {
            this.connectInProgress = !1;
          }
        }
        markConnectFailed(t, e, n) {
          t.setBubbleData(e, {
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
  Uh0 = L({
    "index.js"() {
      "use strict";

      E(), Bh0();
    }
  }),
  jh0 = L({
    "index.js"() {
      "use strict";

      E(), qs0(), Vs0(), Ys0(), ph0(), gh0(), Y2i(), Ch0(), Eh0(), Ph0(), Dh0(), Uh0();
    }
  });
function $h0(t, e) {
  if (!t.approved) return new hYt({
    approved: !1,
    reason: t.reason
  });
  const n = (t.allowlistEntries ?? []).filter(i => e.includes(i));
  return new hYt({
    approved: !0,
    allowlistEntries: n
  });
}
function Hh0(t) {
  const e = t.toolCallId,
    n = t.operation?.details;
  switch (n?.case) {
    case "shell":
      {
        const i = n.value;
        return {
          toolCallId: e,
          operation: {
            type: "shell",
            details: {
              command: i.command,
              workingDirectory: i.workingDirectory,
              timeout: i.timeout,
              reason: i.reason,
              hookSource: r7f(i.hookSource),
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
          toolCallId: e,
          operation: {
            type: "write",
            details: {
              path: i.path,
              reason: i.reason,
              isNewFile: i.isNewFile,
              diffString: i.diffString,
              before: i.before,
              after: i.after,
              blockReason: Wh0(i.blockReason)
            }
          }
        };
      }
    case "read":
      return {
        toolCallId: e,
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
        toolCallId: e,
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
          toolCallId: e,
          operation: {
            type: "mcp",
            details: {
              name: i.name,
              toolName: i.toolName,
              providerIdentifier: i.providerIdentifier,
              source: i.source,
              args: Object.fromEntries(Object.entries(i.args).map(([r, s]) => [r, s.toJson()])),
              reason: i.reason,
              hookSource: r7f(i.hookSource),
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
function r7f(t) {
  switch (t) {
    case uYt.USER:
      return "user";
    case uYt.PROJECT:
      return "project";
    case uYt.ENTERPRISE:
      return "enterprise";
    case uYt.TEAM:
      return "team";
    default:
      return;
  }
}
function Wh0(t) {
  switch (t) {
    case KRi.OUT_OF_WORKSPACE:
      return "outOfWorkspace";
    case KRi.PROTECTED_CONFIG:
      return "protectedConfig";
    case KRi.WORKSPACE_WRITE:
      return "workspaceWrite";
    default:
      return;
  }
}
var s7f,
  Gh0 = L({
    "hostApprovalQueryHandler.js"() {
      "use strict";

      E(), dV(), I$(), hr(), rPn(), DV(), _ms(), s7f = class {
        constructor(t) {
          this.context = t;
        }
        async handleExecApproval(t, e) {
          const n = Hh0(e);
          if (n === void 0) return new hYt({
            approved: !1,
            reason: "The approval has no operation"
          });
          const i = this.context.instantiationService.invokeFunction(s => s.get(xYt)),
            r = () => {
              const s = t.signal.reason;
              if (s instanceof RSl && s.resolution.case === "execApproval") {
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
          if (t.signal.aborted) throw r(), new IS("The approval was withdrawn before its card was drawn.");
          t.signal.addEventListener("abort", r, {
            once: !0
          });
          try {
            const s = await i.handleApprovalRequest(this.context.composerDataHandle, n, t.signal);
            if (t.signal.aborted) throw new IS("The approval was withdrawn.");
            return $h0(s, e.offeredAllowlistEntries);
          } finally {
            t.signal.removeEventListener("abort", r);
          }
        }
        async handleMcpElicitation(t, e) {
          let n;
          try {
            n = JSON.parse(e.elicitation?.requestedSchemaJson ?? "");
          } catch {
            return new W4e({
              action: G4e.CANCEL
            });
          }
          if (t.signal.aborted) throw new IS("The MCP form was withdrawn before it opened.");
          const i = this.context.instantiationService.invokeFunction(o => o.get(Iw)),
            r = () => {
              e.toolCallId && i.clearElicitationRequestsForToolCall(e.toolCallId);
            };
          t.signal.addEventListener("abort", r, {
            once: !0
          });
          let s;
          try {
            s = await i.handleElicitationRequest(e.serverName, e.toolName, e.toolCallId || void 0, {
              message: e.elicitation?.message ?? "",
              requestedSchema: n
            });
          } finally {
            t.signal.removeEventListener("abort", r);
          }
          if (t.signal.aborted) throw new IS("The MCP form was closed without an answer.");
          switch (s.action) {
            case "accept":
              return new W4e({
                action: G4e.ACCEPT,
                content: s.content === void 0 ? void 0 : _h.fromJson(s.content)
              });
            case "decline":
              return new W4e({
                action: G4e.DECLINE
              });
            case "cancel":
              return new W4e({
                action: G4e.CANCEL
              });
          }
        }
      };
    }
  });
function qh0(t, e) {
  if (t.length <= e) return t.length;
  for (let s = e; s > 0; s--) if (/\s/.test(t[s - 1])) return s;
  const n = t.slice(0, e + o7f),
    i = a7f.segment(n).containing(e);
  if (i.index > 0) return i.index;
  const r = l7f.segment(n).containing(e);
  return r.index > 0 ? r.index : r.segment.length;
}
var XSl,
  o7f,
  a7f,
  l7f,
  QSl,
  c7f,
  zh0 = L({
    "textDeltaCoalescer.js"() {
      "use strict";

      E(), qn(), Ns(), xY(), XSl = Object.freeze({
        targetCharsPerFrame: 0,
        maxLagFrames: 8,
        barrierMaxWaitMs: 0
      }), o7f = 32, a7f = C7t.Segmenter(void 0, {
        granularity: "word"
      }), l7f = C7t.Segmenter(void 0, {
        granularity: "grapheme"
      }), QSl = class Ndy {
        constructor(e, n, i) {
          this.onFlush = e, this.pacingHooks = n, this.disposed = !1, this.lastFlushMs = 0, this.drainWaiters = [], this.schedule = i?.schedule ?? (r => sT(Ut, r)), this.cancel = i?.cancel ?? (r => r.dispose()), this.now = i?.now ?? (() => Date.now()), this.scheduleTimeout = i?.scheduleTimeout ?? ((r, s) => setTimeout(r, s)), this.cancelTimeout = i?.cancelTimeout ?? (r => clearTimeout(r));
        }
        get pacing() {
          return this.pacingSnapshot ??= this.pacingHooks?.getOptions?.() ?? XSl, this.pacingSnapshot.targetCharsPerFrame > 0 && this.pacingHooks?.isActive?.() === !1 ? XSl : this.pacingSnapshot;
        }
        enqueue(e, n) {
          if (n.length !== 0) {
            if (this.pending !== void 0 ? this.pending.text += n : this.pending = {
              ctx: e,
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
            if (this.frameHandle = void 0, this.now() - this.lastFlushMs < Ndy.MIN_FRAME_FLUSH_INTERVAL_MS) {
              this.scheduleFrame();
              return;
            }
            this.flushFrame();
          });
        }
        flushFrame() {
          const e = this.pending;
          if (e === void 0) {
            this.resolveDrainWaiters();
            return;
          }
          const n = this.pacing;
          if (n.targetCharsPerFrame <= 0 || e.text.length <= n.targetCharsPerFrame) {
            this.flush();
            return;
          }
          const i = this.drainFramesRemaining ?? n.maxLagFrames,
            r = Math.max(n.targetCharsPerFrame, Math.ceil(e.text.length / Math.max(1, i)));
          this.drainFramesRemaining !== void 0 && (this.drainFramesRemaining = Math.max(1, this.drainFramesRemaining - 1));
          const s = qh0(e.text, r),
            o = e.text.slice(0, s),
            a = e.text.slice(s);
          this.pending = a.length > 0 ? {
            ctx: e.ctx,
            text: a
          } : void 0, this.lastFlushMs = this.now(), this.onFlush(e.ctx, o), this.pending !== void 0 ? this.frameHandle === void 0 && this.scheduleFrame() : this.resolveDrainWaiters();
        }
        flush() {
          this.cancelScheduledFrame();
          const e = this.pending;
          if (e === void 0) {
            this.resolveDrainWaiters();
            return;
          }
          this.pending = void 0, this.lastFlushMs = this.now(), this.onFlush(e.ctx, e.text), this.resolveDrainWaiters();
        }
        flushGracefully() {
          const e = this.pending;
          if (e === void 0) return Promise.resolve();
          const n = this.pacing;
          return this.disposed || n.targetCharsPerFrame <= 0 || n.barrierMaxWaitMs <= 0 || e.text.length <= n.targetCharsPerFrame ? (this.flush(), Promise.resolve()) : new Promise(i => {
            this.drainFramesRemaining ??= Math.max(1, n.maxLagFrames);
            const r = this.scheduleTimeout(() => this.flush(), n.barrierMaxWaitMs);
            this.drainWaiters.push(() => {
              this.cancelTimeout(r), i();
            }), this.frameHandle === void 0 && this.scheduleFrame();
          });
        }
        resolveDrainWaiters() {
          if (this.drainFramesRemaining = void 0, this.drainWaiters.length === 0) return;
          const e = this.drainWaiters;
          this.drainWaiters = [];
          for (const n of e) n();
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
      }, QSl.MIN_FRAME_FLUSH_INTERVAL_MS = 16, c7f = QSl;
    }
  }),
  ZSl,
  u7f,
  Vh0 = L({
    "partialToolCallCoalescer.js"() {
      "use strict";

      E(), qn(), Ns(), ZSl = class Ldy {
        constructor(e, n) {
          this.onFlush = e, this.pending = new Map(), this.lastFlushMs = 0, this.disposed = !1, this.schedule = n?.schedule ?? (i => sT(Ut, i)), this.cancel = n?.cancel ?? (i => i.dispose()), this.now = n?.now ?? (() => Date.now());
        }
        enqueue(e, n) {
          if (this.pending.set(e, n), this.disposed) {
            this.flush();
            return;
          }
          this.frameHandle === void 0 && this.scheduleFrame();
        }
        scheduleFrame() {
          this.frameHandle = this.schedule(() => {
            if (this.frameHandle = void 0, this.now() - this.lastFlushMs < Ldy.MIN_FRAME_FLUSH_INTERVAL_MS) {
              this.scheduleFrame();
              return;
            }
            this.flush();
          });
        }
        flush() {
          if (this.cancelScheduledFrame(), this.pending.size === 0) return;
          const e = new Map(this.pending);
          this.pending.clear(), this.lastFlushMs = this.now(), this.onFlush(e);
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
      }, ZSl.MIN_FRAME_FLUSH_INTERVAL_MS = 16, u7f = ZSl;
    }
  });
function Kh0(t, e) {
  return t?.type !== qr.AI || t.capabilityType !== void 0 || !e;
}
function Yh0(t, e) {
  return e?.startedAtMs === void 0 ? void 0 : {
    startedAtMs: e.startedAtMs,
    bubbleId: t
  };
}
function Xh0({
  message: t,
  startedAtMs: e,
  bubblesFromLast: n
}) {
  if (t === void 0 || e !== t.startedAtMs) return;
  let i = !0;
  for (const r of n) {
    if (r === void 0 || i && r.bubbleId === t.bubbleId) return;
    if (i = !1, r.bubbleId === t.bubbleId) return r.bubbleId;
    if (r.capabilityType !== lo.TOOL_FORMER && r.capabilityType !== lo.THINKING) return;
  }
}
function Qh0(t) {
  return XAn({
    ...Q_(),
    codeBlocks: [],
    type: qr.AI,
    text: ""
  }, t);
}
function d7f(t) {
  return t?.capabilityType === lo.THINKING && t.thinkingDurationMs === void 0;
}
function Zh0(t) {
  return XAn({
    ...Q_(),
    type: qr.AI,
    text: "",
    capabilityType: lo.THINKING
  }, t);
}
function Jh0(t) {
  return {
    text: t?.text ?? "",
    signature: t?.signature ?? ""
  };
}
function ep0(t, e) {
  return {
    text: (t?.text ?? "") + e,
    signature: t?.signature ?? ""
  };
}
function tp0(t) {
  switch (t) {
    case Jgn.CODEX:
      return ztt.CODEX;
    case Jgn.GPT5:
      return ztt.GPT5;
    case Jgn.DEFAULT:
    case Jgn.UNSPECIFIED:
    case void 0:
    default:
      return ztt.DEFAULT;
  }
}
function np0(t) {
  return {
    ...Q_(),
    codeBlocks: [],
    type: qr.AI,
    text: "",
    capabilityType: lo.TOOL_FORMER,
    toolFormerData: t
  };
}
function ip0({
  incoming: t,
  previous: e
}) {
  return t.additionalData === void 0 ? e?.additionalData : t.tool === St.READ_MCP_RESOURCE && e?.tool === St.READ_MCP_RESOURCE && t.additionalData.status === "pending" && t.additionalData.reviewData === void 0 && e.additionalData?.reviewData !== void 0 ? {
    ...e.additionalData,
    ...t.additionalData,
    reviewData: e.additionalData.reviewData
  } : t.additionalData;
}
function rp0({
  incoming: t,
  previous: e
}) {
  if (e === void 0) return t;
  const n = t,
    i = e,
    r = {};
  for (const a of Object.keys(n)) a === "params" || a === "result" || a === "additionalData" || a === "attachments" || a === "userDecision" || Object.is(n[a], i[a]) || (r[a] = n[a]);
  const s = t.tool !== void 0 && t.tool !== e.tool;
  t.params !== void 0 ? r.params = t.params : s && e.params !== void 0 && (r.params = void 0), t.result !== void 0 ? r.result = t.result : s && e.result !== void 0 && (r.result = void 0), t.attachments !== void 0 && (r.attachments = t.attachments), t.userDecision !== void 0 && (r.userDecision = t.userDecision);
  const o = ip0({
    incoming: t,
    previous: e
  });
  return o !== e.additionalData && (r.additionalData = o), Object.keys(r).length === 0 ? e : r;
}
var sp0 = L({
  "liveTurnBubbles.js"() {
    "use strict";

    E(), Su(), og(), ju(), Lu(), Vg(), _ul();
  }
});
function op0({
  turnKey: t,
  rowIds: e,
  hints: n
}) {
  const i = n.stepIndicesOfTurn(t);
  for (const r of e) {
    if (Ibe(r) !== t) continue;
    const s = elf(r);
    s !== void 0 && i.push(s);
  }
  return i;
}
function ap0({
  turnKey: t,
  rowIds: e,
  hints: n,
  toolCallId: i,
  occurrence: r
}) {
  n.stepIndicesOf({
    turnKey: t,
    toolCallId: i
  }).length === r && n.record({
    turnKey: t,
    stepIndex: h7f({
      turnKey: t,
      rowIds: e,
      hints: n
    }),
    toolCallId: i
  });
}
function h7f(t) {
  return nlf(op0(t));
}
function lp0({
  isTaken: t,
  ...e
}) {
  const n = sIi({
    turnKey: e.turnKey,
    slot: frl(h7f(e))
  });
  return t(n) ? void 0 : n;
}
function cp0({
  turnKey: t,
  toolCallId: e,
  priorOccurrences: n = 0,
  isTaken: i
}) {
  if (e.length !== 0) for (let r = n;; r++) {
    const s = sIi({
      turnKey: t,
      slot: grl(e, r)
    });
    if (!i(s)) return s;
  }
}
function p7f({
  headers: t,
  announcedMessageId: e,
  turnKey: n,
  toolCallId: i,
  toolCallIdOf: r,
  before: s = t.length
}) {
  const o = JSl(t, e),
    a = o === void 0 ? t.length : m7f(t, o);
  let l = 0;
  return t.forEach((c, u) => {
    const d = Ibe(c.bubbleId) === n || o !== void 0 && u > o && u < a;
    u < s && d && c.type !== qr.HUMAN && r(c) === i && l++;
  }), l;
}
function up0({
  headers: t,
  announcedMessageId: e,
  turnKey: n,
  rowId: i,
  toolCallId: r,
  toolCallIdOf: s
}) {
  const o = _rl(i);
  if (o !== void 0) return Ibe(i) === n && o.toolCallId === r ? o.occurrence : void 0;
  if (Ibe(i) !== void 0) return;
  const a = t.findIndex(c => c.bubbleId === i),
    l = JSl(t, e);
  if (!(a < 0 || l === void 0 || a <= l || a >= m7f(t, l))) return p7f({
    headers: t,
    announcedMessageId: e,
    turnKey: n,
    toolCallId: r,
    toolCallIdOf: s,
    before: a
  });
}
function JSl(t, e) {
  let n;
  for (let i = t.length - 1; i >= 0; i--) {
    const r = t[i];
    if (r.type === qr.HUMAN) {
      if (e !== void 0) {
        if (r.bubbleId === e || r.serverBubbleId === e) return i;
        continue;
      }
      if (r.serverBubbleId) return i;
      n ??= i;
    }
  }
  return n;
}
function m7f(t, e) {
  for (let n = e + 1; n < t.length; n++) {
    const i = t[n];
    if (i.type === qr.HUMAN && i.serverBubbleId) return n;
  }
  return t.length;
}
function dp0(t, e) {
  const n = JSl(t, e),
    i = n === void 0 ? void 0 : t[n],
    r = e !== void 0 ? Oss(e) : i === void 0 ? void 0 : Oss(i.serverBubbleId || i.bubbleId);
  if (r === void 0) return;
  const s = t.filter(o => Ibe(o.bubbleId) === r).map(o => o.bubbleId);
  return {
    turnKey: r,
    rowIds: s
  };
}
var hp0 = L({
  "liveRowKeys.js"() {
    "use strict";

    E(), ju(), VTt();
  }
});
function pp0() {
  let t = {
      parentResponse: "",
      alternateResponse: "",
      phase: "waiting",
      selected: void 0,
      parentDwellMs: 0,
      alternateDwellMs: 0
    },
    e = {
      activePosition: "a"
    };
  const n = new Set();
  let i,
    r,
    s = !1,
    o = !1;
  const a = () => {
    t.phase !== "complete" || !s || i === void 0 || o || (o = !0, i({
      selectedCandidate: t.selected,
      parentDwellMs: t.parentDwellMs,
      alternateDwellMs: t.alternateDwellMs
    }));
  };
  return {
    getSnapshot: () => t,
    subscribe: l => (n.add(l), () => n.delete(l)),
    update: l => {
      t = {
        ...t,
        ...l
      };
      for (const c of n) c();
    },
    getViewState: () => e,
    updateViewState: l => {
      e = {
        ...e,
        ...l
      };
    },
    setOutcomeHandler: l => {
      i = l, a();
    },
    setBeforeOutcomeFinalize: l => {
      r = l;
    },
    finalizeOutcome: () => {
      t.phase !== "complete" || o || (r?.(), s = !0, a());
    }
  };
}
function f7f(t) {
  let e = aVe.get(t);
  if (e !== void 0) return e;
  const [n, i] = Yt(0, {
    internal: !0
  });
  return e = {
    comparisons: new Map(),
    revision: n,
    setRevision: i
  }, aVe.set(t, e), e;
}
function xms(t) {
  t.setRevision(e => e + 1);
}
function g7f(t, e) {
  const n = f7f(t);
  for (const o of n.comparisons.keys()) o !== e.generationId && (n.comparisons.get(o)?.state.session.finalizeOutcome(), n.comparisons.delete(o));
  const i = n.comparisons.get(e.generationId);
  if (i?.state.session.getSnapshot().phase === "complete") return;
  if (i?.state.comparisonId === e.comparisonId) {
    i.parentResponse.length === 0 && e.parentResponse.length > 0 && (i.parentResponse = e.parentResponse, i.state.parentInvocationId = e.parentInvocationId, i.state.session.update({
      phase: "streaming"
    }));
    return;
  }
  i?.state.session.finalizeOutcome();
  const r = pp0();
  e.parentResponse.length > 0 && r.update({
    phase: "streaming"
  });
  const s = {
    state: {
      comparisonId: e.comparisonId,
      generationId: e.generationId,
      displayOrder: e.displayOrder,
      parentInvocationId: e.parentInvocationId,
      alternateInvocationId: e.alternateInvocationId,
      comparisonConfigId: e.comparisonConfigId,
      alternateModelId: e.alternateModelId,
      session: r
    },
    parentResponse: e.parentResponse,
    alternateResponse: ""
  };
  n.comparisons.set(e.generationId, s), xms(n);
}
function v7f(t, e, n, i) {
  const r = aVe.get(t)?.comparisons.get(e);
  r?.state.comparisonId !== n || r.state.session.getSnapshot().phase !== "streaming" || (r.alternateResponse += i);
}
function _7f(t, e, n) {
  const i = aVe.get(t)?.comparisons.get(e);
  if (i?.state.comparisonId !== n || i.state.session.getSnapshot().phase !== "streaming") return;
  if (i.parentResponse.trim().length === 0 || i.alternateResponse.trim().length === 0) {
    Ams(t, e, n);
    return;
  }
  i.state.session.update({
    parentResponse: i.parentResponse,
    alternateResponse: i.alternateResponse,
    phase: "complete"
  });
  const r = aVe.get(t);
  r !== void 0 && xms(r);
}
function Ams(t, e, n) {
  const i = aVe.get(t),
    r = i?.comparisons.get(e);
  i === void 0 || r === void 0 || n !== void 0 && r.state.comparisonId !== n || (r.state.session.finalizeOutcome(), i.comparisons.delete(e), xms(i));
}
function Rms(t, e, n) {
  const i = aVe.get(t)?.comparisons.get(e);
  i?.state.comparisonId === n && i.state.session.getSnapshot().phase !== "complete" && Ams(t, e, n);
}
function mp0(t, e) {
  const n = aVe.get(t)?.comparisons.get(e);
  n !== void 0 && n.state.session.getSnapshot().phase !== "complete" && Ams(t, e);
}
function fp0(t, e) {
  const n = aVe.get(t);
  if (n === void 0) return;
  let i = !1;
  for (const r of n.comparisons.keys()) r !== e && (n.comparisons.get(r)?.state.session.finalizeOutcome(), n.comparisons.delete(r), i = !0);
  i && xms(n);
}
function b7f(t, e) {
  const n = f7f(t);
  return n.revision(), n.comparisons.get(e)?.state;
}
var aVe,
  ekl = L({
    "responseComparisonState.js"() {
      "use strict";

      E(), _i(), aVe = new WeakMap();
    }
  }),
  tkl = {};
fa(tkl, {
  AgentResponseAdapter: () => _It,
  parseLegacyRoutedModelNotice: () => k7f,
  shouldInlineQueuedFollowup: () => w7f,
  textDeltaCountsAsFirstToken: () => y7f,
  thinkingStyleCarriedToTextBubble: () => S7f
});
function gp0(t, e = 16) {
  const n = t.split(/(\s+)/),
    i = [];
  let r = "";
  for (const s of n) r += s, r.length >= e && (i.push(r), r = "");
  return r.length > 0 && (i.length > 0 && r.trim().length === 0 ? i[i.length - 1] += r : i.push(r)), i;
}
function y7f(t) {
  return t.text.length > 0 && !t.isServerNotice;
}
function S7f(t) {
  if (!(t?.type !== qr.AI || t.capabilityType !== lo.THINKING)) return t.thinkingStyle;
}
function k7f(t) {
  if (!t.isServerNotice) return;
  const e = E7f.exec(t.text)?.[1];
  return e === void 0 || e.length === 0 ? void 0 : e;
}
function w7f(t) {
  return !t.isLocalMode && !t.isAgentHostEnabled && !t.isNewRequestIdGateEnabled();
}