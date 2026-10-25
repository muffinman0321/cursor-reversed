function Dw(e) {
      let t = !1,
        r = Promise.resolve();
      const n = n => {
          const s = r.then(async () => {
            t || (await async function (e) {
              const t = void 0 !== e.accessToken && e.accessToken.length > 0,
                r = await e.client.updateDaemonAuth(new f.IO({
                  accessToken: t ? e.accessToken : "",
                  issuedAtMs: e.issuedAtMs,
                  clientInstanceId: e.clientInstanceId,
                  signedOut: !t
                }));
              return {
                accepted: r.accepted,
                hasToken: t,
                ...(void 0 === r.rejectionReason || 0 === r.rejectionReason.length ? {} : {
                  rejectionReason: r.rejectionReason
                })
              };
            }({
              client: e.client,
              clientInstanceId: e.clientInstanceId,
              accessToken: n,
              issuedAtMs: BigInt(Date.now())
            }));
          });
          return r = s.catch(t => {
            e.onError?.(t);
          }), s;
        },
        s = n(c.cursor.getCursorAuthToken()),
        o = c.cursor.onDidChangeCursorAuthToken(e => {
          n(e);
        });
      return {
        ready: s,
        dispose() {
          t = !0, o.dispose();
        }
      };
    }
    const Nw = "agent_host_local_loop",
      Uw = "cursor_agent_host_move_exec",
      Fw = "cursor_agent_host_native_cloud_subagent",
      $w = "cursor_agent_host_subagent_interactions",
      Lw = "cursor_agent_host_owned_session_storage",
      jw = "cursor_agent_host_session_storage_migrate_on_open",
      Gw = "agent_host_own_request_context";
    let zw,
      Hw,
      Ww,
      Kw,
      Vw,
      Yw,
      Zw,
      Qw,
      Xw,
      ev,
      tv = !1;
    const rv = new Map(),
      nv = new l.R10();
    let sv, ov, iv, av, cv, lv;
    function uv(e) {
      return rv.get(e.sessionId) ?? rv.get(e.rootSessionId) ?? (void 0 !== e.parentSessionId ? rv.get(e.parentSessionId) : void 0);
    }
    function dv(e) {
      return async () => e();
    }
    const pv = {
      now: () => Date.now(),
      schedule: (e, t) => {
        const r = setTimeout(t, e);
        return {
          dispose: () => clearTimeout(r)
        };
      }
    };
    function mv(e) {
      const t = e.parentConversationId?.trim(),
        r = e.rootParentConversationId?.trim() || t;
      if (void 0 === r || 0 === r.length) throw new Error("Cloud subagent placement requires a parent agent-host session.");
      const n = uv({
        sessionId: t ?? r,
        rootSessionId: r,
        ...(void 0 === t ? {} : {
          parentSessionId: t
        })
      });
      if (void 0 === n) throw new Error(`No agent-host session options for cloud subagent parent ${r}`);
      return n.cloudSubagentBridge;
    }
    async function hv(e) {
      const t = fv(e);
      if (void 0 !== t) return (await t({
        toolCallId: e.parentToolCallId,
        parentSessionId: e.parentSessionId
      })) ?? void 0;
    }
    function fv(e) {
      const t = uv({
        sessionId: e.parentSessionId,
        rootSessionId: e.rootSessionId,
        parentSessionId: e.parentSessionId
      });
      return t?.findSubagentForToolCall;
    }
    async function gv(e) {
      const t = fv(e);
      if (void 0 !== t) return (await t({
        toolCallId: e.parentToolCallId,
        parentSessionId: e.parentSessionId
      })) === e.childSessionId;
    }
    function yv(e, t) {
      void 0 !== Hw && function (e, t) {
        e.register(l.ryB, {
          execute: async (e, r) => g.pT.fromBinary(await t(r.toBinary()))
        });
      }(t, e.conversationSearchHandler);
      const r = Mo(t, e.requestContextHandler, tv ? {
          ownRequestContext: !0
        } : void 0),
        n = (s = t, void 0 === (o = function () {
          if (oi.gW.isTraceEnabled()) return e => {
            oi.gW.trace(`[exec] ${e.phase} ${e.argsType} ${Cw({
              args: e.args,
              result: e.result,
              error: e.error instanceof Error ? e.error.message : e.error,
              durationMs: e.durationMs,
              eventCount: e.eventCount
            })}`);
          };
        }()) ? s : new Ow(s, o));
      var s, o;
      const i = {
        register: (e, r) => t.register(e, r),
        get: e => n.get(e),
        entries: () => n.entries(),
        dispose: async () => {
          rv.delete(e.sessionId), await t.dispose?.();
        }
      };
      return void 0 !== r && (0, w.AO)(i, r), i;
    }
    function wv(e, t, r, n) {
      if (void 0 === zw) throw new Error("Cursor agent runtime is not active");
      const s = zw.createAgentHostResourceProvider({
        sessionId: e.sessionId,
        approvalHandler: async t => await e.approvalHandler(t),
        elicitationHandler: async (t, r, n, s) => await e.mcpElicitationHandler(t, r, n, s),
        notifyFileChange: async t => await e.fileChangeHandler(t),
        sessionWorkspacePaths: e.workspacePaths,
        worktreeMainPath: e.worktreeMainPath,
        getPermissions: async () => await e.getPermissions(),
        onDidChangePermissions: e.onDidChangePermissions,
        isGlassRoot: e.isGlassRoot,
        backgroundWorkRegistry: t,
        gitExecutor: r,
        mcpLease: n,
        conversationSearchHandler: async t => await e.conversationSearchHandler(t)
      });
      return yv(e, s);
    }
    function vv(e, t) {
      if (void 0 === Hw) throw new Error("agent-host-exec factory is not active");
      const r = (n = Hw, e => {
        return t = n.createResources({
          sessionId: e.sessionId,
          rootSessionId: e.rootSessionId,
          parentSessionId: e.parentSessionId,
          backgroundWorkRegistry: e.backgroundWorkRegistry,
          gitExecutor: e.gitExecutor,
          mcpLease: e.mcpLease,
          askHostQuestion: e.askHostQuestion
        }), {
          register(e, r) {
            t.register(e, r);
          },
          get: e => t.get(e),
          entries: () => t.entries(),
          dispose: () => t.dispose()
        };
        var t;
      });
      var n;
      return yv(t, r(e));
    }
    function _v(e) {
      const t = (0, w.CG)(e);
      return {
        approvalHandler: e => t({
          toolCallId: e.toolCallId,
          ...e.operation
        }),
        mcpElicitationHandler: (0, w.JY)(e)
      };
    }
    function bv(e) {
      return async (t, r) => {
        if ("execApproval" === r.case) {
          const t = r.value.operation?.details,
            n = await e.approvalHandler({
              toolCallId: r.value.toolCallId,
              operation: {
                type: t?.case,
                details: t?.value?.toJson()
              }
            });
          return {
            case: "execApproval",
            value: new f.k2(n.approved ? {
              approved: !0
            } : {
              approved: !1,
              reason: n.reason
            })
          };
        }
        const n = r.value,
          s = await e.mcpElicitationHandler(n.serverName, n.toolName, n.toolCallId, {
            message: n.elicitation?.message ?? "",
            requestedSchema: JSON.parse(n.elicitation?.requestedSchemaJson || '{"type":"object"}')
          }),
          o = {
            accept: f.M.ACCEPT,
            decline: f.M.DECLINE,
            cancel: f.M.CANCEL
          }[s.action];
        return {
          case: "mcpElicitation",
          value: new f.vG({
            action: o,
            ...(void 0 === s.content ? {} : {
              content: y.Struct.fromJson(s.content)
            })
          })
        };
      };
    }
    function Sv(e) {
      return (0, Oo.BS)(e, c.workspace.workspaceFolders);
    }
    function kv(e) {
      return e.toBinary();
    }
    const Iv = (0, hy.y2)({
      channel: oi.gW,
      storageChannel: oi.nx,
      structuredWarn: (e, t) => c.cursor.logStructuredWarn(oi.XX, e, (0, oi.QE)(t), oi.bn),
      structuredError: (e, t, r) => c.cursor.logStructuredError(oi.XX, e, t, (0, oi.QE)(r), oi.bn),
      structuredTransport: oi.so
    });
    let xv;
    const Ev = (0, d.q6)().with(p._O, Iv);
    function Cv() {
      const e = xv?.((0, d.q6)());
      return (e ?? (0, d.q6)()).with(p._O, (0, hy.yT)(e?.get(p._O), Iv));
    }
    function Tv(e) {
      if (e.ok || !("gatewayRetry" in e)) {
        const t = e.ok ? (0, wo.s)(e.catalog) : {
          ...(0, wo.s)(void 0),
          configError: e.configErrorDetail
        };
        return {
          current: () => t,
          onDidChange: void 0,
          dispose: () => {}
        };
      }
      const {
          gatewayRetry: t
        } = e,
        r = new c.EventEmitter(),
        n = t.onDidSettle(() => {
          const e = t.state();
          "active" === e.kind ? oi.gW.info(`Private inference gateway answered; construction active (${(0, uo.Je)(e.catalog)})`) : "waiting" !== e.kind && oi.gW.error(`Private inference unusable — turns will fail: ${e.detail}`), r.fire();
        });
      return {
        current: () => {
          const e = t.state();
          switch (e.kind) {
            case "waiting":
              return {
                ...(0, wo.s)(void 0),
                waitingForGateway: !0
              };
            case "active":
              return (0, wo.s)(e.catalog);
            case "gave-up":
            case "failed":
              return {
                ...(0, wo.s)(void 0),
                configError: e.detail
              };
          }
        },
        onDidChange: r.event,
        dispose: () => {
          n.dispose(), r.dispose(), t.dispose();
        }
      };
    }
    async function Pv(t, r) {
      const n = await ay();
      if (void 0 !== n) {
        const e = await async function (e) {
          if ("fail-closed" === e.decision.kind || "enrollment-pending" === e.decision.kind) return vo(e.decision.configErrorDetail, e.routing);
          const {
              configFile: t
            } = e.decision,
            r = async r => {
              const n = await (0, uo._x)({
                configFile: t,
                env: e.env,
                ...(void 0 !== e.onCatalogParsed ? {
                  onCatalogParsed: e.onCatalogParsed
                } : {}),
                ...(void 0 !== r ? {
                  probeTimeoutMs: r
                } : {})
              });
              return {
                catalog: n,
                sessionProvider: (0, uo.uK)(n, {
                  onGatewayRequest: e.onGatewayRequest
                })
              };
            },
            n = new lo(co({
              isDevelopmentBuild: !0 === e.isDevelopmentBuild,
              env: e.env
            }) ? {
              writeSnapshot: wt.ynu
            } : {}),
            s = e => n.report(e);
          try {
            const t = await r(),
              {
                catalog: o,
                sessionProvider: i
              } = t;
            return {
              ok: !0,
              catalog: o,
              createAgentHost: Jr({
                sessionProvider: i,
                catalog: o,
                routing: e.routing,
                promptQualityCaptures: n
              }),
              promptQualityReport: s,
              generateChatTitle: Xs({
                hydration: async () => t,
                routing: e.routing
              })
            };
          } catch (t) {
            if (t instanceof uo.ng) {
              const o = new to.z(t.baseUrl, r);
              return {
                ok: !1,
                configErrorDetail: t.message,
                gatewayRetry: o,
                createAgentHost: Jr({
                  sessionProvider: void 0,
                  catalog: void 0,
                  gatewayRetry: o,
                  routing: e.routing,
                  promptQualityCaptures: n
                }),
                promptQualityReport: s,
                generateChatTitle: Xs({
                  hydration: eo(o),
                  routing: e.routing
                })
              };
            }
            return vo((0, pt.g)(t), e.routing);
          }
        }({
          decision: n.decision,
          env: process.env,
          routing: n.routing,
          onCatalogParsed: Av,
          isDevelopmentBuild: t,
          onGatewayRequest: e => oi.Wo.info(function (e) {
            const t = e => void 0 === e ? "-" : `${Math.round(e)}ms`;
            return ["[private-inference] gateway request", `req=${e.requestId}`, `attempt=${e.attempt}#${e.requestIndex}`, `gateway_req=${e.gatewayRequestId ?? "-"}`, `model=${e.modelId ?? "-"}`, `status=${e.httpStatus ?? "-"}`, `outcome=${e.outcome}${void 0 === e.errorName ? "" : ` (${e.errorName})`}`, `ttfb=${t(e.ttfbMs)}`, `first_event=${t(e.firstEventMs)}`, `first_content=${t(e.firstContentMs)}`, `stream=${t(e.streamMs)}`, `total=${t(e.totalMs)}`, `output_tokens=${e.outputTokens ?? "-"}`, `tokens_per_s=${void 0 === e.outputTokensPerSecond ? "-" : (Math.round(10 * e.outputTokensPerSecond) / 10).toString()}`].join(" ");
          }(e))
        });
        if (e.ok) {
          const r = co({
            isDevelopmentBuild: t,
            env: process.env
          });
          oi.gW.info(`Private inference construction active (${(0, uo.Je)(e.catalog)}; model requests retained in memory for Export Transcript${r ? `, and written as local snapshots (dev build, ${ao}=1)` : ""})`);
        } else "gatewayRetry" in e ? oi.gW.warn(`${e.configErrorDetail} Retrying for up to 5 minutes; turns fail until it answers.`) : "enrollment-pending" === n.decision.kind ? oi.gW.info("Private inference enrollment not yet known; turns route once membership lands") : oi.gW.error(`Private inference unusable — turns will fail: ${e.configErrorDetail}`);
        return {
          createAgentHost: e.createAgentHost,
          loop: "private-inference",
          privateInferenceCatalog: "enrollment-pending" === n.decision.kind ? void 0 : Tv(e),
          ...("promptQualityReport" in e ? {
            promptQualityReport: e.promptQualityReport
          } : {}),
          ...("generateChatTitle" in e ? {
            privateInferenceChatTitle: e.generateChatTitle
          } : {})
        };
      }
      let s = !1;
      try {
        s = await c.cursor.checkFeatureGate(Nw);
      } catch (e) {
        oi.gW.error("Failed to evaluate agent_host_local_loop; using backend NAL", e);
      }
      const o = () => ({
        remoteName: c.env.remoteName,
        updateMode: c.workspace.getConfiguration().get(Io),
        clientUpdateMode: c.workspace.getConfiguration().get(xo),
        env: process.env,
        isGateOn: () => c.cursor.checkFeatureGate(So)
      });
      let i = !0;
      const a = await Jo({
          ...o(),
          isDevelopment: t,
          devKeySwitch: process.argv.includes(w.zC),
          clientVersion: c.cursorVersion,
          enabled: () => i,
          readTiming: () => c.cursor.getDynamicConfigValue(ko),
          globalStoragePath: r,
          appRoot: c.env.appRoot,
          log: oi.gW,
          loopLogContext: Cv,
          onModuleReverted: e => {
            const t = function (e) {
              if (e.channel !== Po) return;
              const t = e.fallback.builtIn ? "the built-in agent module" : `agent module ${e.fallback.label} (${e.fallback.version})`;
              return `Agent module ${e.label} (${e.version}) kept failing, so this window switched to ${t}. Report it in #agent-host-releases.`;
            }(e);
            void 0 !== t && c.window.showWarningMessage(t);
          }
        }),
        l = void 0 === a ? void 0 : () => function (e, t, r) {
          let n = !0,
            s = 0;
          const o = async () => {
            const o = ++s,
              i = await Ao(e());
            if (o !== s) return;
            if ("unknown" in i) return void oi.gW.warn(`[agent-harness] ${i.unknown}; staying ${n ? "on" : "off"}`);
            if ("on" in i === n) return;
            n = !n, t(n);
            const a = "on" in i ? `on again (${"env" === i.on ? `${Eo}=1` : `${So} gate`})` : `off (${i.off})`,
              c = "turns" === r ? "on" in i ? "what current names serves from the next turn" : "the built-in module serves from the next turn" : "on" in i ? "the sidecar announces this host and loads what current names" : "the sidecar returns to the built-in module and takes the host descriptor back; no turn was ever served from it";
            oi.gW.info(`[agent-harness] ${a}; ${c}`);
          };
          return o(), c.Disposable.from(c.workspace.onDidChangeConfiguration(e => {
            (e.affectsConfiguration(Io) || e.affectsConfiguration(xo)) && o();
          }), c.cursor.onDidChangeGates(e => {
            (void 0 === e.changedGates || e.changedGates.includes(So)) && o();
          }));
        }(o, e => {
          i = e, Qw?.poll();
        }, s ? "turns" : "validate-only");
      return s ? (oi.gW.info("Using managed local-loop runtime"), void 0 === a ? {
        createAgentHost: Ar,
        loop: "local-loop",
        privateInferenceCatalog: void 0
      } : {
        createAgentHost: e => Ar({
          ...e,
          agentHarness: a
        }),
        loop: "local-loop",
        privateInferenceCatalog: void 0,
        agentHarnessSwitch: l
      }) : void 0 === a ? {
        createAgentHost: w.wB,
        loop: "backend",
        privateInferenceCatalog: void 0
      } : {
        createAgentHost: w.wB,
        loop: "backend",
        privateInferenceCatalog: void 0,
        agentHarnessSwitch: l,
        validateAgentHarness: t => (oi.gW.info("[agent-harness] validate-only: the backend host serves every turn; the agent harness runs beside it"), function (t) {
          const r = e => t.log(`[agent-harness] ${e}`),
            n = t.timing?.pollIntervalMs;
          return Tr({
            loader: wr.uU.shared({
              ...t,
              staticFloor: e,
              log: r
            }),
            log: r,
            ...(void 0 === t.metrics ? {} : {
              metrics: t.metrics
            }),
            loopLogContext: t.loopLogContext,
            ...("number" == typeof n ? {
              pollIntervalMs: n
            } : {})
          });
        }({
          ...a,
          ...(void 0 === t ? {} : {
            metrics: t
          })
        }))
      };
    }
    function Av(e) {
      const t = (0, Ds.ib)();
      if (void 0 !== t) for (const r of (0, po.$B)(e)) t.allowBaseUrl(r);
    }
    async function Jv(e, t) {
      const [r, n] = function (e) {
        const t = Cv();
        return void 0 === e ? t : (0, m.F)(e, void 0, t);
      }(t).withCancel();
      try {
        return await e(r, n);
      } finally {
        n();
      }
    }