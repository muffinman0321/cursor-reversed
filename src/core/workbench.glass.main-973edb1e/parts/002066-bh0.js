function bh0(t) {
  const e = t?.autoApprovedModeTransitions;
  return Array.isArray(e) && e.some(n => typeof n == "string" && n.trim().length > 0) || typeof e == "string" && e.trim().length > 0;
}
function Ems(t) {
  return t?.autoApproveModeTransitions === !0 || bh0(t);
}
function yh0(t) {
  const e = {
      ...LB,
      ...t
    },
    i = Ems(t);
  return {
    ...e,
    autoApproveModeTransitions: i,
    autoApprovedModeTransitions: [],
    autoRejectedModeTransitions: i ? [] : e.autoRejectedModeTransitions
  };
}
function GBf(t) {
  return t?.id === "agent" && t.autoRun === !0 && (t.fullAutoRun ?? !1) === !1 && t.smartModeAutoRun === void 0;
}
function Sh0({
  initialMigrationVersion: t,
  sandboxBackedAllowlistAvailable: e,
  agentMode: n
}) {
  if (!(t !== 0 || !GBf(n))) return e ? "smart_auto_with_sandbox" : "smart_auto";
}
function kh0({
  initialMigrationVersion: t,
  agentMode: e
}) {
  return t !== 0 || !GBf(e);
}
var Ims = L({
    "composerMigrationUtils.js"() {
      "use strict";

      E(), Fae();
    }
  }),
  qBf,
  wh0 = L({
    "switchModeQueryHandler.js"() {
      "use strict";

      E(), Isi(), og(), Lu(), Ja(), Hl(), Ims(), ME(), Ss(), qBf = class {
        constructor(t) {
          this.context = t, this.handledToolCalls = new Set();
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        getComposerDataService() {
          return this.context.instantiationService.invokeFunction(t => t.get(no));
        }
        getComposerModesService() {
          return this.context.instantiationService.invokeFunction(t => t.get(hk));
        }
        getReactiveStorageService() {
          return this.context.instantiationService.invokeFunction(t => t.get(ia));
        }
        getAnalyticsService() {
          return this.context.instantiationService.invokeFunction(t => t.get(Zr));
        }
        async handleSwitchModeRequest(t) {
          const e = this.getToolFormer(),
            n = this.getComposerModesService(),
            i = this.getReactiveStorageService(),
            r = this.getAnalyticsService(),
            s = this.getComposerDataService(),
            o = this.context.composerDataHandle.data.composerId,
            a = t.args?.toolCallId;
          if (!a) return new l6e({
            result: {
              case: "rejected",
              value: new ayt({
                reason: "Missing toolCallId"
              })
            }
          });
          const l = t.args?.targetModeId ?? "",
            c = n.getComposerUnifiedMode(o) || "agent",
            u = t.args?.explanation,
            d = new Ybt({
              fromModeId: c,
              toModeId: l,
              explanation: u
            }),
            h = JSON.stringify({
              fromModeId: c,
              toModeId: l,
              explanation: u
            }),
            p = e.getOrCreateBubbleId({
              toolCallId: a,
              toolIndex: 0,
              modelCallId: a,
              toolCallType: St.SWITCH_MODE,
              params: {
                case: "switchModeParams",
                value: d
              },
              rawArgs: h,
              name: "switch_mode"
            });
          e.setBubbleData(p, {
            tool: St.SWITCH_MODE,
            toolCallId: a,
            name: "switch_mode",
            rawArgs: h,
            params: d
          });
          const f = e.getBubbleData(p);
          if (f?.userDecision !== void 0) return f.userDecision === "accepted" ? this.performModeSwitch(o, c, l, !0, !1) : new l6e({
            result: {
              case: "rejected",
              value: new ayt({
                reason: "User rejected the mode switch"
              })
            }
          });
          if (c === l) return e.acceptToolCall(a), new l6e({
            result: {
              case: "approved",
              value: new Esi()
            }
          });
          if (this.handledToolCalls.has(a)) return new l6e({
            result: {
              case: "rejected",
              value: new ayt({
                reason: "Mode switch already handled"
              })
            }
          });
          this.handledToolCalls.add(a);
          const g = `${c}->${l}`;
          if ((i.applicationUserPersistentStorage?.composerState?.autoRejectedModeTransitions || []).includes(g)) {
            p && e.setBubbleData(p, {
              userDecision: "rejected"
            });
            const k = s.getComposerData(this.context.composerDataHandle);
            return r.trackEvent("switch_mode_invoked", {
              fromModeId: c,
              toModeId: l,
              accepted: !1,
              model: k?.modelConfig?.modelName
            }), this.handledToolCalls.delete(a), new l6e({
              result: {
                case: "rejected",
                value: new ayt({
                  reason: `Mode switch from ${c} to ${l} is disabled by user preference`
                })
              }
            });
          }
          const y = i.applicationUserPersistentStorage?.composerState;
          return Ems(y) ? (e.acceptToolCall(a), this.handledToolCalls.delete(a), this.performModeSwitch(o, c, l, !0, !0)) : (this.context.trackTrajectoryStopped?.({
            composerId: o,
            invocationID: this.context.generationUUID,
            toolCallId: a,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "switch_mode.needs_approval"
          }), new Promise(k => {
            const w = e.addPendingDecision(p, St.SWITCH_MODE, a, T => {
              if (w(), this.handledToolCalls.delete(a), T) k(this.performModeSwitch(o, c, l, !0, !1));else {
                const I = s.getComposerData(this.context.composerDataHandle);
                r.trackEvent("switch_mode_invoked", {
                  fromModeId: c,
                  toModeId: l,
                  accepted: !1,
                  model: I?.modelConfig?.modelName
                }), k(new l6e({
                  result: {
                    case: "rejected",
                    value: new ayt({
                      reason: "User rejected the mode switch"
                    })
                  }
                }));
              }
            }, !0);
          }));
        }
        performModeSwitch(t, e, n, i, r) {
          const s = this.getComposerModesService(),
            o = this.getComposerDataService(),
            a = this.getAnalyticsService(),
            l = o.getComposerData(this.context.composerDataHandle);
          return a.trackEvent("switch_mode_invoked", {
            fromModeId: e,
            toModeId: n,
            accepted: !0,
            model: l?.modelConfig?.modelName
          }), n === "plan" && a.trackEvent("composer.plan_mode.entry_point", {
            entrypoint: "switch_mode_tool",
            model: l?.modelConfig?.modelName || "unknown"
          }), s.setComposerUnifiedMode(this.context.composerDataHandle, n), new l6e({
            result: {
              case: "approved",
              value: new Esi()
            }
          });
        }
      };
    }
  }),
  Ch0 = L({
    "index.js"() {
      "use strict";

      E(), wh0();
    }
  }),
  zBf,
  Th0 = L({
    "webSearchQueryHandler.js"() {
      "use strict";

      E(), $gn(), Ja(), og(), Lu(), zBf = class {
        constructor(t) {
          this.context = t;
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        async handleWebSearchRequest(t) {
          const e = this.getToolFormer(),
            n = this.context.instantiationService.invokeFunction(c => c.get(ia)),
            i = t.args?.searchTerm ?? "",
            r = t.args?.toolCallId;
          if (!r) return new FBt({
            result: {
              case: "rejected",
              value: new ksi({
                reason: "Missing toolCallId"
              })
            }
          });
          const s = new bBt({
              searchTerm: i
            }),
            o = JSON.stringify({
              searchTerm: i
            }),
            a = e.getOrCreateBubbleId({
              toolCallId: r,
              toolIndex: 0,
              modelCallId: r,
              toolCallType: St.WEB_SEARCH,
              params: {
                case: "webSearchParams",
                value: s
              },
              rawArgs: o,
              name: "web_search"
            });
          return e.setBubbleData(a, {
            tool: St.WEB_SEARCH,
            toolCallId: r,
            name: "web_search",
            rawArgs: o,
            params: s
          }), !e.isAutoRunDisabledByAdmin() && (e.shouldAutoRun_runEverythingMode() || n.applicationUserPersistentStorage?.composerState?.autoAcceptWebSearchTool === !0) ? (e.acceptToolCall(r), new FBt({
            result: {
              case: "approved",
              value: new Ssi()
            }
          })) : (this.context.trackTrajectoryStopped?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: r,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "web_search.needs_approval"
          }), new Promise(c => {
            const u = e.addPendingDecision(a, St.WEB_SEARCH, r, d => {
              u(), c(new FBt({
                result: d ? {
                  case: "approved",
                  value: new Ssi()
                } : {
                  case: "rejected",
                  value: new ksi({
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
  Eh0 = L({
    "index.js"() {
      "use strict";

      E(), Th0();
    }
  });
function Ih0(t, e, n) {
  if (n.isAutoRunDisabledByAdmin()) return !1;
  if (n.shouldAutoRun_runEverythingMode()) return !0;
  if (n.shouldAutoRun_eitherUseAllowlistOrRunEverythingMode()) {
    const i = e.applicationUserPersistentStorage?.composerState?.webFetchDomainAllowlist ?? [];
    if (i.length === 0) return !1;
    let r;
    try {
      r = new URL(t.startsWith("http") ? t : `https://${t}`).hostname;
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
function xh0(t) {
  const e = t.smartModeApproval?.reason;
  if (typeof e != "string") return;
  const n = e.trim();
  return n.length > 0 ? n : void 0;
}
function Ah0(t, e, n, i) {
  return i !== void 0 && !n.shouldAutoRun_runEverythingMode() ? !1 : Ih0(t, e, n);
}
var VBf,
  Rh0 = L({
    "webFetchQueryHandler.js"() {
      "use strict";

      E(), Msi(), Ja(), Dqe(), og(), Lu(), IFf(), VBf = class {
        constructor(t) {
          this.context = t;
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        async handleWebFetchRequest(t) {
          const e = this.getToolFormer(),
            n = this.context.instantiationService.invokeFunction(p => p.get(ia)),
            i = t.args?.url ?? "",
            r = t.args?.toolCallId;
          if (!r) return new lyt({
            result: {
              case: "rejected",
              value: new Psi({
                reason: "Missing toolCallId"
              })
            }
          });
          const s = new Xbt({
              url: i
            }),
            o = JSON.stringify({
              url: i
            }),
            a = xh0(t),
            l = t.smartModeApproval?.requestId,
            c = e.getOrCreateBubbleId({
              toolCallId: r,
              toolIndex: 0,
              modelCallId: r,
              toolCallType: St.WEB_FETCH,
              params: {
                case: "webFetchParams",
                value: s
              },
              rawArgs: o,
              name: "web_fetch"
            }),
            u = e.getBubbleData(c),
            d = u?.tool === St.WEB_FETCH ? u.additionalData?.reviewData?.status : void 0;
          return e.setBubbleData(c, {
            tool: St.WEB_FETCH,
            toolCallId: r,
            name: "web_fetch",
            rawArgs: o,
            params: s,
            additionalData: a === void 0 ? void 0 : {
              smartModeApprovalReason: a,
              smartModeApprovalRequestId: l
            }
          }), t.skipApproval ? (e.acceptToolCall(r), new lyt({
            result: {
              case: "approved",
              value: new Ggn()
            }
          })) : Ah0(i, n, e, a) ? (e.acceptToolCall(r), new lyt({
            result: {
              case: "approved",
              value: new Ggn()
            }
          })) : (e.setBubbleData(c, {
            additionalData: {
              reviewData: {
                status: fv.REQUESTED,
                selectedOption: dJ.RUN,
                isShowingInput: !1,
                highlightedOption: void 0
              },
              smartModeApprovalReason: a,
              smartModeApprovalRequestId: l
            }
          }), this.context.trackTrajectoryStopped?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: r,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "web_fetch.needs_approval"
          }), M1l({
            existingReviewStatus: d,
            smartModeApprovalRequestId: l
          }) && this.context.trackApprovalCardShown?.({
            composerId: this.context.composerDataHandle.data.composerId,
            invocationID: this.context.generationUUID,
            toolCallId: r,
            source: "fetch",
            smartModeApprovalRequestId: l
          }), new Promise(p => {
            const f = e.addPendingDecision(c, St.WEB_FETCH, r, g => {
              f(), p(new lyt({
                result: g ? {
                  case: "approved",
                  value: new Ggn()
                } : {
                  case: "rejected",
                  value: new Psi({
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
  Ph0 = L({
    "index.js"() {
      "use strict";

      E(), Rh0();
    }
  });
function KBf(t) {
  if (!t) return "unknown";
  try {
    return new URL(t).hostname;
  } catch {
    return "unknown";
  }
}
function YBf(t, e) {
  return t.allServers().find(n => n.identifier === e || n.name === e)?.url;
}
var XBf,
  QBf,
  Mh0 = L({
    "mcpAuthQueryHandler.js"() {
      "use strict";

      E(), qgn(), og(), Lu(), Xn(), Ss(), MAi(), EJ(), UAi(), rp(), DV(), AAi(), Rs(), gze(), kc(), au(), jm(), XBf = 5e3, QBf = class {
        constructor(t) {
          this.context = t, this.handledToolCalls = new Set(), this.activeAuthFlowsByServerKey = new Set();
        }
        getAuthFlowKey(t, e) {
          const n = YBf(t, e);
          return n ? `url:${YCe(n)}` : `identifier:${e}`;
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        getMcpService() {
          return this.context.instantiationService.invokeFunction(t => t.get(Iw));
        }
        getOpenerService() {
          return this.context.instantiationService.invokeFunction(t => t.get(oc));
        }
        getMetricsService() {
          return this.context.instantiationService.invokeFunction(t => t.get(Mh));
        }
        getHostedMcpPlacementService() {
          return this.context.instantiationService.invokeFunction(t => t.get(XCe));
        }
        resolveHostedRow(t, e) {
          const n = this.getHostedMcpPlacementService();
          if (!n.isRoutingEnabled()) return;
          const i = t.allServers().find(r => r.identifier === e || r.name === e);
          return i !== void 0 ? n.serverPlacedRowFor(rus(i)) : lEf(n.snapshot, {
            identifier: e
          });
        }
        async hostedRowIsFreshlyConnected(t, e, n) {
          if (n.aborted) return !1;
          const i = this.getHostedMcpPlacementService(),
            r = i.snapshot.fetchedAtMs,
            s = pd(this.context.hostedMcpAuthRelistTimeoutMs ?? XBf);
          let o;
          const a = new Promise(c => {
            o = () => c(), n.addEventListener("abort", o, {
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
          const l = i.snapshot.fetchedAtMs;
          return l === void 0 || l === r ? !1 : this.resolveHostedRow(t, e)?.status === "connected";
        }
        async handleMcpAuthRequest(t) {
          const e = this.getMcpService(),
            n = t.args?.serverIdentifier,
            i = t.args?.toolCallId;
          if (!n || !i) return new CY({
            result: {
              case: "rejected",
              value: new wve({
                reason: "Missing serverIdentifier or toolCallId"
              })
            }
          });
          const r = this.getToolFormer(),
            o = e.statusCache()[n],
            a = this.resolveHostedRow(e, n);
          if (!o && a === void 0) return new CY({
            result: {
              case: "rejected",
              value: new wve({
                reason: `MCP server '${n}' not found`
              })
            }
          });
          if (this.handledToolCalls.has(i)) return new CY({
            result: {
              case: "rejected",
              value: new wve({
                reason: "MCP auth already handled"
              })
            }
          });
          const l = this.getAuthFlowKey(e, n);
          if (this.activeAuthFlowsByServerKey.has(l)) return new CY({
            result: {
              case: "rejected",
              value: new wve({
                reason: "MCP auth already in progress for this server"
              })
            }
          });
          this.handledToolCalls.add(i), this.activeAuthFlowsByServerKey.add(l);
          const c = this.context.conversationActionManager.signal,
            u = a !== void 0 ? a.status === "connected" && (await this.hostedRowIsFreshlyConnected(e, n, c)) : o?.type === "connected";
          if (c.aborted) return this.handledToolCalls.delete(i), this.activeAuthFlowsByServerKey.delete(l), new CY({
            result: {
              case: "rejected",
              value: new wve({
                reason: "MCP authentication was canceled"
              })
            }
          });
          const d = new Qbt({
              serverIdentifier: n
            }),
            h = JSON.stringify({
              serverIdentifier: n
            }),
            p = r.getOrCreateBubbleId({
              toolCallId: i,
              toolIndex: 0,
              modelCallId: i,
              toolCallType: St.MCP_AUTH,
              params: {
                case: "mcpAuthParams",
                value: d
              },
              rawArgs: h,
              name: "mcp_auth"
            });
          if (r.setBubbleData(p, {
            tool: St.MCP_AUTH,
            toolCallId: i,
            name: "mcp_auth",
            rawArgs: h,
            params: d,
            additionalData: {
              alreadyAuthenticated: !1
            }
          }), u) return r.setBubbleData(p, {
            userDecision: "accepted",
            status: "completed",
            additionalData: {
              alreadyAuthenticated: !0
            }
          }), this.handledToolCalls.delete(i), this.activeAuthFlowsByServerKey.delete(l), new CY({
            result: {
              case: "approved",
              value: new BBt()
            }
          });
          const f = r.getBubbleData(p);
          if (f?.userDecision !== void 0) if (this.handledToolCalls.delete(i), f.userDecision === "accepted") try {
            return await this.performAuth(n, p, r);
          } finally {
            this.activeAuthFlowsByServerKey.delete(l);
          } else return this.activeAuthFlowsByServerKey.delete(l), new CY({
            result: {
              case: "rejected",
              value: new wve({
                reason: "User rejected MCP authentication"
              })
            }
          });
          const g = this.context.composerDataHandle.data.composerId;
          return this.context.trackTrajectoryStopped?.({
            composerId: g,
            invocationID: this.context.generationUUID,
            toolCallId: i,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "mcp.needs_approval"
          }), new Promise((_, b) => {
            let y = !1,
              S = () => {};
            const k = this.context.conversationActionManager.signal,
              w = () => {
                S(), k.removeEventListener("abort", A);
              },
              T = P => {
                y || (y = !0, w(), this.handledToolCalls.delete(i), _(P));
              },
              I = P => {
                this.activeAuthFlowsByServerKey.delete(l), r.setBubbleData(p, {
                  status: "cancelled",
                  result: new Sve({
                    success: !1,
                    message: `Rejected: ${P}`
                  })
                }), T(new CY({
                  result: {
                    case: "rejected",
                    value: new wve({
                      reason: P
                    })
                  }
                }));
              },
              A = () => I("MCP authentication was canceled");
            if (S = r.addPendingDecision(p, St.MCP_AUTH, i, P => {
              if (!y) if (P) y = !0, w(), this.handledToolCalls.delete(i), this.performAuth(n, p, r).then(_, b).finally(() => {
                this.activeAuthFlowsByServerKey.delete(l);
              });else {
                const O = r.getBubbleData(p)?.additionalData?.skipReason === "timeout" ? "MCP authentication timed out" : "User skipped MCP authentication";
                this.activeAuthFlowsByServerKey.delete(l), T(new CY({
                  result: {
                    case: "rejected",
                    value: new wve({
                      reason: O
                    })
                  }
                }));
              }
            }, !0), k.aborted) {
              A();
              return;
            }
            k.addEventListener("abort", A, {
              once: !0
            });
          });
        }
        async performAuth(t, e, n) {
          const i = this.getMcpService(),
            r = this.resolveHostedRow(i, t);
          if (r !== void 0) return this.performHostedAuth({
            hostedRow: r,
            serverIdentifier: t,
            bubbleId: e,
            toolFormer: n
          });
          const s = this.getOpenerService(),
            o = this.context.instantiationService.invokeFunction(f => f.get(Zr)),
            a = this.getMetricsService(),
            l = this.context.instantiationService.invokeFunction(f => f.get(qh)),
            c = this.context.composerDataHandle.data.composerId,
            u = YBf(i, t),
            d = await BAi({
              serverIdentifier: t,
              mcpService: i,
              openerService: s,
              metricsService: a,
              analyticsService: o,
              structuredLogService: l,
              metricsSource: "auth_tool",
              analyticsLocation: "composer",
              logSource: "auth_tool",
              isRejected: () => n.getBubbleData(e)?.userDecision === "rejected",
              abortSignal: this.context.conversationActionManager.signal,
              onStateUpdate: f => {
                f.phase === "connected" && o.trackEvent("mcp.oauth.connected", {
                  serverName: KBf(u),
                  composerId: c,
                  source: "composer"
                });
              }
            });
          if (d.success) return n.setBubbleData(e, {
            status: "completed",
            result: new Sve({
              success: !0,
              message: `Successfully authenticated MCP server: ${t}`
            })
          }), new CY({
            result: {
              case: "approved",
              value: new BBt()
            }
          });
          const h = d.error ?? "MCP authentication failed";
          return d.failureKind === "cancelled" || d.failureKind === "timeout" || d.failureKind === "authTimeout" ? n.setBubbleData(e, {
            status: "cancelled",
            result: new Sve({
              success: !1,
              message: `Rejected: ${h}`
            })
          }) : n.setBubbleData(e, {
            status: "error",
            result: new Sve({
              success: !1,
              message: `Error: ${h}`
            }),
            error: new yve({
              clientVisibleErrorMessage: h,
              modelVisibleErrorMessage: h
            })
          }), new CY({
            result: {
              case: "rejected",
              value: new wve({
                reason: h
              })
            }
          });
        }
        async performHostedAuth(t) {
          const {
              hostedRow: e,
              serverIdentifier: n,
              bubbleId: i,
              toolFormer: r
            } = t,
            s = this.context.composerDataHandle.data.composerId,
            o = this.context.conversationActionManager.signal,
            a = () => r.getBubbleData(i)?.userDecision === "rejected",
            l = g => new CY({
              result: {
                case: "rejected",
                value: new wve({
                  reason: g
                })
              }
            }),
            c = g => (r.setBubbleData(i, {
              status: "cancelled",
              result: new Sve({
                success: !1,
                message: `Rejected: ${g}`
              })
            }), l(g)),
            u = g => (r.setBubbleData(i, {
              status: "error",
              result: new Sve({
                success: !1,
                message: `Error: ${g}`
              }),
              error: new yve({
                clientVisibleErrorMessage: g,
                modelVisibleErrorMessage: g
              })
            }), l(g));
          if (!IEt(e)) return u(`${$Rn} to keep using this connector.`);
          const {
            analyticsService: d,
            placementService: h,
            loginServices: p
          } = this.context.instantiationService.invokeFunction(g => ({
            analyticsService: g.get(Zr),
            placementService: g.get(XCe),
            loginServices: {
              cursorAuthenticationService: g.get(ts),
              cloudMcpOAuthLoopbackService: g.get(k4e),
              openerService: g.get(oc),
              productService: g.get(_c)
            }
          }));
          this.getMetricsService().increment({
            stat: "mcp.login_click",
            tags: {
              source: "auth_tool",
              placement: "server"
            }
          });
          const f = await PEf({
            row: e,
            services: p,
            abortSignal: o,
            isRejected: a,
            onOpened: ({
              authUrl: g
            }) => {
              r.setBubbleData(i, {
                additionalData: {
                  hostedAuthUrl: g
                }
              });
            }
          });
          switch (f.kind) {
            case "completed":
              return await REf(h, "mcp_auth_completed", this.context.hostedMcpAuthRelistTimeoutMs), d.trackEvent("mcp.oauth.connected", {
                serverName: KBf(e.url),
                composerId: s,
                source: "composer"
              }), r.setBubbleData(i, {
                status: "completed",
                result: new Sve({
                  success: !0,
                  message: `Successfully authenticated MCP server: ${n}`
                })
              }), new CY({
                result: {
                  case: "approved",
                  value: new BBt()
                }
              });
            case "openFailed":
              return u(`Failed to open authorization URL: ${f.error}`);
            case "failed":
              return u(f.error);
            case "rejected":
              return c("User skipped MCP authentication");
            case "aborted":
              return c("MCP authentication was canceled");
            case "timeout":
              return c("MCP authentication timed out");
          }
        }
      };
    }
  }),
  Dh0 = L({
    "index.js"() {
      "use strict";

      E(), Mh0();
    }
  });
function Nh0(t) {
  return t.args?.target.case === "github" ? t.args.target.value : void 0;
}
function Lh0(t) {
  if (!(!t?.owner || !t.repo)) return `${t.owner}/${t.repo}`;
}
function Oh0(t) {
  return new tsi({
    repository: t?.repository ? new nsi({
      owner: t.repository.owner,
      repo: t.repository.repo
    }) : void 0,
    gheApplication: t?.gheApplication
  });
}
function Fh0(t, e) {
  return new Promise(n => {
    const i = setTimeout(() => {
        e?.removeEventListener("abort", r), n();
      }, t),
      r = () => {
        clearTimeout(i), n();
      };
    e?.addEventListener("abort", r, {
      once: !0
    });
  });
}
function YSl() {
  return new q$e({
    result: {
      case: "approved",
      value: new Osi()
    }
  });
}
function hPn(t) {
  return new q$e({
    result: {
      case: "rejected",
      value: new Fsi({
        reason: t
      })
    }
  });
}
function cTe(t) {
  return new q$e({
    result: {
      case: "failed",
      value: new gTr({
        error: t
      })
    }
  });
}