function g5_(e) {
  const t = e?.autoApprovedModeTransitions;
  return Array.isArray(t) && t.some(n => typeof n == "string" && n.trim().length > 0) || typeof t == "string" && t.trim().length > 0;
}
function Ior(e) {
  return e?.autoApproveModeTransitions === !0 || g5_(e);
}
function f5_(e) {
  const t = {
      ...bF,
      ...e
    },
    i = Ior(e);
  return {
    ...t,
    autoApproveModeTransitions: i,
    autoApprovedModeTransitions: [],
    autoRejectedModeTransitions: i ? [] : t.autoRejectedModeTransitions
  };
}
function fGh(e) {
  return e?.id === "agent" && e.autoRun === !0 && (e.fullAutoRun ?? !1) === !1 && e.smartModeAutoRun === void 0;
}
function v5_({
  initialMigrationVersion: e,
  sandboxBackedAllowlistAvailable: t,
  agentMode: n
}) {
  if (!(e !== 0 || !fGh(n))) return t ? "smart_auto_with_sandbox" : "smart_auto";
}
function _5_({
  initialMigrationVersion: e,
  agentMode: t
}) {
  return e !== 0 || !fGh(t);
}
var xor = W({
    "composerMigrationUtils.js"() {
      "use strict";

      I(), aZ();
    }
  }),
  vGh,
  b5_ = W({
    "switchModeQueryHandler.js"() {
      "use strict";

      I(), NNn(), qm(), uu(), Na(), rl(), xor(), DA(), ea(), vGh = class {
        constructor(e) {
          this.context = e, this.handledToolCalls = new Set();
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        getComposerDataService() {
          return this.context.instantiationService.invokeFunction(e => e.get(Qs));
        }
        getComposerModesService() {
          return this.context.instantiationService.invokeFunction(e => e.get(PC));
        }
        getReactiveStorageService() {
          return this.context.instantiationService.invokeFunction(e => e.get(Co));
        }
        getAnalyticsService() {
          return this.context.instantiationService.invokeFunction(e => e.get(Yo));
        }
        async handleSwitchModeRequest(e) {
          const t = this.getToolFormer(),
            n = this.getComposerModesService(),
            i = this.getReactiveStorageService(),
            r = this.getAnalyticsService(),
            s = this.getComposerDataService(),
            o = this.context.composerDataHandle.data.composerId,
            a = e.args?.toolCallId;
          if (!a) return new nTe({
            result: {
              case: "rejected",
              value: new utt({
                reason: "Missing toolCallId"
              })
            }
          });
          const c = e.args?.targetModeId ?? "",
            l = n.getComposerUnifiedMode(o) || "agent",
            u = e.args?.explanation,
            h = new _et({
              fromModeId: l,
              toModeId: c,
              explanation: u
            }),
            p = JSON.stringify({
              fromModeId: l,
              toModeId: c,
              explanation: u
            }),
            g = t.getOrCreateBubbleId({
              toolCallId: a,
              toolIndex: 0,
              modelCallId: a,
              toolCallType: ct.SWITCH_MODE,
              params: {
                case: "switchModeParams",
                value: h
              },
              rawArgs: p,
              name: "switch_mode"
            });
          t.setBubbleData(g, {
            tool: ct.SWITCH_MODE,
            toolCallId: a,
            name: "switch_mode",
            rawArgs: p,
            params: h
          });
          const f = t.getBubbleData(g);
          if (f?.userDecision !== void 0) return f.userDecision === "accepted" ? this.performModeSwitch(o, l, c, !0, !1) : new nTe({
            result: {
              case: "rejected",
              value: new utt({
                reason: "User rejected the mode switch"
              })
            }
          });
          if (l === c) return t.acceptToolCall(a), new nTe({
            result: {
              case: "approved",
              value: new LNn()
            }
          });
          if (this.handledToolCalls.has(a)) return new nTe({
            result: {
              case: "rejected",
              value: new utt({
                reason: "Mode switch already handled"
              })
            }
          });
          this.handledToolCalls.add(a);
          const v = `${l}->${c}`;
          if ((i.applicationUserPersistentStorage?.composerState?.autoRejectedModeTransitions || []).includes(v)) {
            g && t.setBubbleData(g, {
              userDecision: "rejected"
            });
            const x = s.getComposerData(this.context.composerDataHandle);
            return r.trackEvent("switch_mode_invoked", {
              fromModeId: l,
              toModeId: c,
              accepted: !1,
              model: x?.modelConfig?.modelName
            }), this.handledToolCalls.delete(a), new nTe({
              result: {
                case: "rejected",
                value: new utt({
                  reason: `Mode switch from ${l} to ${c} is disabled by user preference`
                })
              }
            });
          }
          const w = i.applicationUserPersistentStorage?.composerState;
          return Ior(w) ? (t.acceptToolCall(a), this.handledToolCalls.delete(a), this.performModeSwitch(o, l, c, !0, !0)) : (this.context.trackTrajectoryStopped?.({
            composerId: o,
            invocationID: this.context.generationUUID,
            toolCallId: a,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "switch_mode.needs_approval"
          }), new Promise(x => {
            const A = t.addPendingDecision(g, ct.SWITCH_MODE, a, M => {
              if (A(), this.handledToolCalls.delete(a), M) x(this.performModeSwitch(o, l, c, !0, !1));else {
                const D = s.getComposerData(this.context.composerDataHandle);
                r.trackEvent("switch_mode_invoked", {
                  fromModeId: l,
                  toModeId: c,
                  accepted: !1,
                  model: D?.modelConfig?.modelName
                }), x(new nTe({
                  result: {
                    case: "rejected",
                    value: new utt({
                      reason: "User rejected the mode switch"
                    })
                  }
                }));
              }
            }, !0);
          }));
        }
        performModeSwitch(e, t, n, i, r) {
          const s = this.getComposerModesService(),
            o = this.getComposerDataService(),
            a = this.getAnalyticsService(),
            c = o.getComposerData(this.context.composerDataHandle);
          return a.trackEvent("switch_mode_invoked", {
            fromModeId: t,
            toModeId: n,
            accepted: !0,
            model: c?.modelConfig?.modelName
          }), n === "plan" && a.trackEvent("composer.plan_mode.entry_point", {
            entrypoint: "switch_mode_tool",
            model: c?.modelConfig?.modelName || "unknown"
          }), s.setComposerUnifiedMode(this.context.composerDataHandle, n), new nTe({
            result: {
              case: "approved",
              value: new LNn()
            }
          });
        }
      };
    }
  }),
  y5_ = W({
    "index.js"() {
      "use strict";

      I(), b5_();
    }
  }),
  _Gh,
  S5_ = W({
    "webSearchQueryHandler.js"() {
      "use strict";

      I(), RNn(), Na(), qm(), uu(), _Gh = class {
        constructor(e) {
          this.context = e;
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        async handleWebSearchRequest(e) {
          const t = this.getToolFormer(),
            n = this.context.instantiationService.invokeFunction(l => l.get(Co)),
            i = e.args?.searchTerm ?? "",
            r = e.args?.toolCallId;
          if (!r) return new Rwt({
            result: {
              case: "rejected",
              value: new ANn({
                reason: "Missing toolCallId"
              })
            }
          });
          const s = new Ekt({
              searchTerm: i
            }),
            o = JSON.stringify({
              searchTerm: i
            }),
            a = t.getOrCreateBubbleId({
              toolCallId: r,
              toolIndex: 0,
              modelCallId: r,
              toolCallType: ct.WEB_SEARCH,
              params: {
                case: "webSearchParams",
                value: s
              },
              rawArgs: o,
              name: "web_search"
            });
          return t.setBubbleData(a, {
            tool: ct.WEB_SEARCH,
            toolCallId: r,
            name: "web_search",
            rawArgs: o,
            params: s
          }), !t.isAutoRunDisabledByAdmin() && (t.shouldAutoRun_runEverythingMode() || n.applicationUserPersistentStorage?.composerState?.autoAcceptWebSearchTool === !0) ? (t.acceptToolCall(r), new Rwt({
            result: {
              case: "approved",
              value: new xNn()
            }
          })) : (this.context.trackTrajectoryStopped?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: r,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "web_search.needs_approval"
          }), new Promise(l => {
            const u = t.addPendingDecision(a, ct.WEB_SEARCH, r, h => {
              u(), l(new Rwt({
                result: h ? {
                  case: "approved",
                  value: new xNn()
                } : {
                  case: "rejected",
                  value: new ANn({
                    reason: "User chose to skip"
                  })
                }
              }));
            }, !0);
          }));
        }
      };
    }
  }),
  k5_ = W({
    "index.js"() {
      "use strict";

      I(), S5_();
    }
  });
function w5_(e, t, n) {
  if (n.isAutoRunDisabledByAdmin()) return !1;
  if (n.shouldAutoRun_runEverythingMode()) return !0;
  if (n.shouldAutoRun_eitherUseAllowlistOrRunEverythingMode()) {
    const i = t.applicationUserPersistentStorage?.composerState?.webFetchDomainAllowlist ?? [];
    if (i.length === 0) return !1;
    let r;
    try {
      r = new URL(e.startsWith("http") ? e : `https://${e}`).hostname;
    } catch {
      return !1;
    }
    return i.some(s => {
      if (s === "*") return !0;
      if (s.startsWith("*.")) {
        const o = s.slice(2);
        return r === o || r.endsWith("." + o);
      }
      return s === r;
    });
  }
  return !1;
}
function C5_(e) {
  const t = e.smartModeApproval?.reason;
  if (typeof t != "string") return;
  const n = t.trim();
  return n.length > 0 ? n : void 0;
}
function T5_(e, t, n, i) {
  return i !== void 0 && !n.shouldAutoRun_runEverythingMode() ? !1 : w5_(e, t, n);
}
var bGh,
  E5_ = W({
    "webFetchQueryHandler.js"() {
      "use strict";

      I(), hGi(), Na(), n7e(), qm(), uu(), J7h(), bGh = class {
        constructor(e) {
          this.context = e;
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        async handleWebFetchRequest(e) {
          const t = this.getToolFormer(),
            n = this.context.instantiationService.invokeFunction(g => g.get(Co)),
            i = e.args?.url ?? "",
            r = e.args?.toolCallId;
          if (!r) return new dtt({
            result: {
              case: "rejected",
              value: new FNn({
                reason: "Missing toolCallId"
              })
            }
          });
          const s = new bet({
              url: i
            }),
            o = JSON.stringify({
              url: i
            }),
            a = C5_(e),
            c = e.smartModeApproval?.requestId,
            l = t.getOrCreateBubbleId({
              toolCallId: r,
              toolIndex: 0,
              modelCallId: r,
              toolCallType: ct.WEB_FETCH,
              params: {
                case: "webFetchParams",
                value: s
              },
              rawArgs: o,
              name: "web_fetch"
            }),
            u = t.getBubbleData(l),
            h = u?.tool === ct.WEB_FETCH ? u.additionalData?.reviewData?.status : void 0;
          return t.setBubbleData(l, {
            tool: ct.WEB_FETCH,
            toolCallId: r,
            name: "web_fetch",
            rawArgs: o,
            params: s,
            additionalData: a === void 0 ? void 0 : {
              smartModeApprovalReason: a,
              smartModeApprovalRequestId: c
            }
          }), e.skipApproval ? (t.acceptToolCall(r), new dtt({
            result: {
              case: "approved",
              value: new kGt()
            }
          })) : T5_(i, n, t, a) ? (t.acceptToolCall(r), new dtt({
            result: {
              case: "approved",
              value: new kGt()
            }
          })) : (t.setBubbleData(l, {
            additionalData: {
              reviewData: {
                status: pg.REQUESTED,
                selectedOption: FG.RUN,
                isShowingInput: !1,
                highlightedOption: void 0
              },
              smartModeApprovalReason: a,
              smartModeApprovalRequestId: c
            }
          }), this.context.trackTrajectoryStopped?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: r,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "web_fetch.needs_approval"
          }), S2o({
            existingReviewStatus: h,
            smartModeApprovalRequestId: c
          }) && this.context.trackApprovalCardShown?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: r,
            source: "fetch",
            smartModeApprovalRequestId: c
          }), new Promise(g => {
            const f = t.addPendingDecision(l, ct.WEB_FETCH, r, v => {
              f(), g(new dtt({
                result: v ? {
                  case: "approved",
                  value: new kGt()
                } : {
                  case: "rejected",
                  value: new FNn({
                    reason: "User chose to skip"
                  })
                }
              }));
            }, !0);
          }));
        }
      };
    }
  }),
  I5_ = W({
    "index.js"() {
      "use strict";

      I(), E5_();
    }
  });
function yGh(e) {
  if (!e) return "unknown";
  try {
    return new URL(e).hostname;
  } catch {
    return "unknown";
  }
}
function SGh(e, t) {
  return e.allServers().find(n => n.identifier === t || n.name === t)?.url;
}
var kGh,
  wGh,
  x5_ = W({
    "mcpAuthQueryHandler.js"() {
      "use strict";

      I(), wGt(), qm(), uu(), gn(), ea(), z9n(), KG(), FRo(), Tp(), qZ(), j9n(), wo(), K7e(), lo(), Xa(), em(), kGh = 5e3, wGh = class {
        constructor(e) {
          this.context = e, this.handledToolCalls = new Set(), this.activeAuthFlowsByServerKey = new Set();
        }
        getAuthFlowKey(e, t) {
          const n = SGh(e, t);
          return n ? `url:${hEe(n)}` : `identifier:${t}`;
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        getMcpService() {
          return this.context.instantiationService.invokeFunction(e => e.get($0));
        }
        getOpenerService() {
          return this.context.instantiationService.invokeFunction(e => e.get(zs));
        }
        getMetricsService() {
          return this.context.instantiationService.invokeFunction(e => e.get(yp));
        }
        getHostedMcpPlacementService() {
          return this.context.instantiationService.invokeFunction(e => e.get(spe));
        }
        resolveHostedRow(e, t) {
          const n = this.getHostedMcpPlacementService();
          if (!n.isRoutingEnabled()) return;
          const i = e.allServers().find(r => r.identifier === t || r.name === t);
          return i !== void 0 ? n.serverPlacedRowFor(wnr(i)) : lDh(n.snapshot, {
            identifier: t
          });
        }
        async hostedRowIsFreshlyConnected(e, t, n) {
          if (n.aborted) return !1;
          const i = this.getHostedMcpPlacementService(),
            r = i.snapshot.fetchedAtMs,
            s = $l(this.context.hostedMcpAuthRelistTimeoutMs ?? kGh);
          let o;
          const a = new Promise(l => {
            o = () => l(), n.addEventListener("abort", o, {
              once: !0
            });
          });
          try {
            await Promise.race([i.refresh("mcp_auth_request", {
              force: !0
            }), s, a]);
          } finally {
            s.cancel(), o !== void 0 && n.removeEventListener("abort", o);
          }
          if (n.aborted) return !1;
          const c = i.snapshot.fetchedAtMs;
          return c === void 0 || c === r ? !1 : this.resolveHostedRow(e, t)?.status === "connected";
        }
        async handleMcpAuthRequest(e) {
          const t = this.getMcpService(),
            n = e.args?.serverIdentifier,
            i = e.args?.toolCallId;
          if (!n || !i) return new Z$({
            result: {
              case: "rejected",
              value: new Toe({
                reason: "Missing serverIdentifier or toolCallId"
              })
            }
          });
          const r = this.getToolFormer(),
            o = t.statusCache()[n],
            a = this.resolveHostedRow(t, n);
          if (!o && a === void 0) return new Z$({
            result: {
              case: "rejected",
              value: new Toe({
                reason: `MCP server '${n}' not found`
              })
            }
          });
          if (this.handledToolCalls.has(i)) return new Z$({
            result: {
              case: "rejected",
              value: new Toe({
                reason: "MCP auth already handled"
              })
            }
          });
          const c = this.getAuthFlowKey(t, n);
          if (this.activeAuthFlowsByServerKey.has(c)) return new Z$({
            result: {
              case: "rejected",
              value: new Toe({
                reason: "MCP auth already in progress for this server"
              })
            }
          });
          this.handledToolCalls.add(i), this.activeAuthFlowsByServerKey.add(c);
          const l = this.context.conversationActionManager.signal,
            u = a !== void 0 ? a.status === "connected" && (await this.hostedRowIsFreshlyConnected(t, n, l)) : o?.type === "connected";
          if (l.aborted) return this.handledToolCalls.delete(i), this.activeAuthFlowsByServerKey.delete(c), new Z$({
            result: {
              case: "rejected",
              value: new Toe({
                reason: "MCP authentication was canceled"
              })
            }
          });
          const h = new yet({
              serverIdentifier: n
            }),
            p = JSON.stringify({
              serverIdentifier: n
            }),
            g = r.getOrCreateBubbleId({
              toolCallId: i,
              toolIndex: 0,
              modelCallId: i,
              toolCallType: ct.MCP_AUTH,
              params: {
                case: "mcpAuthParams",
                value: h
              },
              rawArgs: p,
              name: "mcp_auth"
            });
          if (r.setBubbleData(g, {
            tool: ct.MCP_AUTH,
            toolCallId: i,
            name: "mcp_auth",
            rawArgs: p,
            params: h,
            additionalData: {
              alreadyAuthenticated: !1
            }
          }), u) return r.setBubbleData(g, {
            userDecision: "accepted",
            status: "completed",
            additionalData: {
              alreadyAuthenticated: !0
            }
          }), this.handledToolCalls.delete(i), this.activeAuthFlowsByServerKey.delete(c), new Z$({
            result: {
              case: "approved",
              value: new Mwt()
            }
          });
          const f = r.getBubbleData(g);
          if (f?.userDecision !== void 0) if (this.handledToolCalls.delete(i), f.userDecision === "accepted") try {
            return await this.performAuth(n, g, r);
          } finally {
            this.activeAuthFlowsByServerKey.delete(c);
          } else return this.activeAuthFlowsByServerKey.delete(c), new Z$({
            result: {
              case: "rejected",
              value: new Toe({
                reason: "User rejected MCP authentication"
              })
            }
          });
          const v = this.context.composerDataHandle.data.composerId;
          return this.context.trackTrajectoryStopped?.({
            composerId: v,
            invocationID: this.context.generationUUID,
            toolCallId: i,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "mcp.needs_approval"
          }), new Promise((b, y) => {
            let w = !1,
              E = () => {};
            const x = this.context.conversationActionManager.signal,
              A = () => {
                E(), x.removeEventListener("abort", L);
              },
              M = O => {
                w || (w = !0, A(), this.handledToolCalls.delete(i), b(O));
              },
              D = O => {
                this.activeAuthFlowsByServerKey.delete(c), r.setBubbleData(g, {
                  status: "cancelled",
                  result: new uoe({
                    success: !1,
                    message: `Rejected: ${O}`
                  })
                }), M(new Z$({
                  result: {
                    case: "rejected",
                    value: new Toe({
                      reason: O
                    })
                  }
                }));
              },
              L = () => D("MCP authentication was canceled");
            if (E = r.addPendingDecision(g, ct.MCP_AUTH, i, O => {
              if (!w) if (O) w = !0, A(), this.handledToolCalls.delete(i), this.performAuth(n, g, r).then(b, y).finally(() => {
                this.activeAuthFlowsByServerKey.delete(c);
              });else {
                const B = r.getBubbleData(g)?.additionalData?.skipReason === "timeout" ? "MCP authentication timed out" : "User skipped MCP authentication";
                this.activeAuthFlowsByServerKey.delete(c), M(new Z$({
                  result: {
                    case: "rejected",
                    value: new Toe({
                      reason: B
                    })
                  }
                }));
              }
            }, !0), x.aborted) {
              L();
              return;
            }
            x.addEventListener("abort", L, {
              once: !0
            });
          });
        }
        async performAuth(e, t, n) {
          const i = this.getMcpService(),
            r = this.resolveHostedRow(i, e);
          if (r !== void 0) return this.performHostedAuth({
            hostedRow: r,
            serverIdentifier: e,
            bubbleId: t,
            toolFormer: n
          });
          const s = this.getOpenerService(),
            o = this.context.instantiationService.invokeFunction(f => f.get(Yo)),
            a = this.getMetricsService(),
            c = this.context.instantiationService.invokeFunction(f => f.get(Yh)),
            l = this.context.composerDataHandle.data.composerId,
            u = SGh(i, e),
            h = await ORo({
              serverIdentifier: e,
              mcpService: i,
              openerService: s,
              metricsService: a,
              analyticsService: o,
              structuredLogService: c,
              metricsSource: "auth_tool",
              analyticsLocation: "composer",
              logSource: "auth_tool",
              isRejected: () => n.getBubbleData(t)?.userDecision === "rejected",
              abortSignal: this.context.conversationActionManager.signal,
              onStateUpdate: f => {
                f.phase === "connected" && o.trackEvent("mcp.oauth.connected", {
                  serverName: yGh(u),
                  composerId: l,
                  source: "composer"
                });
              }
            });
          if (h.success) return n.setBubbleData(t, {
            status: "completed",
            result: new uoe({
              success: !0,
              message: `Successfully authenticated MCP server: ${e}`
            })
          }), new Z$({
            result: {
              case: "approved",
              value: new Mwt()
            }
          });
          const p = h.error ?? "MCP authentication failed";
          return h.failureKind === "cancelled" || h.failureKind === "timeout" || h.failureKind === "authTimeout" ? n.setBubbleData(t, {
            status: "cancelled",
            result: new uoe({
              success: !1,
              message: `Rejected: ${p}`
            })
          }) : n.setBubbleData(t, {
            status: "error",
            result: new uoe({
              success: !1,
              message: `Error: ${p}`
            }),
            error: new loe({
              clientVisibleErrorMessage: p,
              modelVisibleErrorMessage: p
            })
          }), new Z$({
            result: {
              case: "rejected",
              value: new Toe({
                reason: p
              })
            }
          });
        }
        async performHostedAuth(e) {
          const {
              hostedRow: t,
              serverIdentifier: n,
              bubbleId: i,
              toolFormer: r
            } = e,
            s = this.context.composerDataHandle.data.composerId,
            o = this.context.conversationActionManager.signal,
            a = () => r.getBubbleData(i)?.userDecision === "rejected",
            c = v => new Z$({
              result: {
                case: "rejected",
                value: new Toe({
                  reason: v
                })
              }
            }),
            l = v => (r.setBubbleData(i, {
              status: "cancelled",
              result: new uoe({
                success: !1,
                message: `Rejected: ${v}`
              })
            }), c(v)),
            u = v => (r.setBubbleData(i, {
              status: "error",
              result: new uoe({
                success: !1,
                message: `Error: ${v}`
              }),
              error: new loe({
                clientVisibleErrorMessage: v,
                modelVisibleErrorMessage: v
              })
            }), c(v));
          if (!Tit(t)) return u(`${Hzt} to keep using this connector.`);
          const {
            analyticsService: h,
            placementService: p,
            loginServices: g
          } = this.context.instantiationService.invokeFunction(v => ({
            analyticsService: v.get(Yo),
            placementService: v.get(spe),
            loginServices: {
              cursorAuthenticationService: v.get(Xs),
              cloudMcpOAuthLoopbackService: v.get(z7e),
              openerService: v.get(zs),
              productService: v.get(Ko)
            }
          }));
          this.getMetricsService().increment({
            stat: "mcp.login_click",
            tags: {
              source: "auth_tool",
              placement: "server"
            }
          });
          const f = await NDh({
            row: t,
            services: g,
            abortSignal: o,
            isRejected: a,
            onOpened: ({
              authUrl: v
            }) => {
              r.setBubbleData(i, {
                additionalData: {
                  hostedAuthUrl: v
                }
              });
            }
          });
          switch (f.kind) {
            case "completed":
              return await LDh(p, "mcp_auth_completed", this.context.hostedMcpAuthRelistTimeoutMs), h.trackEvent("mcp.oauth.connected", {
                serverName: yGh(t.url),
                composerId: s,
                source: "composer"
              }), r.setBubbleData(i, {
                status: "completed",
                result: new uoe({
                  success: !0,
                  message: `Successfully authenticated MCP server: ${n}`
                })
              }), new Z$({
                result: {
                  case: "approved",
                  value: new Mwt()
                }
              });
            case "openFailed":
              return u(`Failed to open authorization URL: ${f.error}`);
            case "failed":
              return u(f.error);
            case "rejected":
              return l("User skipped MCP authentication");
            case "aborted":
              return l("MCP authentication was canceled");
            case "timeout":
              return l("MCP authentication timed out");
          }
        }
      };
    }
  }),
  A5_ = W({
    "index.js"() {
      "use strict";

      I(), x5_();
    }
  });
function R5_(e) {
  return e.args?.target.case === "github" ? e.args.target.value : void 0;
}
function M5_(e) {
  if (!(!e?.owner || !e.repo)) return `${e.owner}/${e.repo}`;
}
function D5_(e) {
  return new sPn({
    repository: e?.repository ? new oPn({
      owner: e.repository.owner,
      repo: e.repository.repo
    }) : void 0,
    gheApplication: e?.gheApplication
  });
}
function P5_(e, t) {
  return new Promise(n => {
    const i = setTimeout(() => {
        t?.removeEventListener("abort", r), n();
      }, e),
      r = () => {
        clearTimeout(i), n();
      };
    t?.addEventListener("abort", r, {
      once: !0
    });
  });
}
function BOo() {
  return new SLe({
    result: {
      case: "approved",
      value: new HNn()
    }
  });
}
function cYt(e) {
  return new SLe({
    result: {
      case: "rejected",
      value: new WNn({
        reason: e
      })
    }
  });
}
function fpe(e) {
  return new SLe({
    result: {
      case: "failed",
      value: new vGi({
        error: e
      })
    }
  });
}