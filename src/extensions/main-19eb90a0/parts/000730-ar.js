function ar(e) {
      if (e instanceof ee.T) return e;
      const t = (0, pt.g)(e);
      if (e instanceof vt.cc) {
        const r = e.displayInfo?.errorDetails,
          n = e.displayInfo?.connectCode ?? re.C.Canceled;
        return new ee.T((0, Ht._)(t, n), n, void 0, void 0 === r ? void 0 : [(0, vt.yp)(r, (0, v.C)(e))]);
      }
      if (e instanceof vt.Yv) {
        const r = e,
          n = r.displayInfo,
          s = cr(r),
          o = n?.connectCode ?? (s ? re.C.Unavailable : re.C.FailedPrecondition),
          i = Boolean(n?.title) || Boolean(n?.detail),
          a = n?.errorDetails ?? (i ? new Lt.vj({
            error: n?.errorCode ?? Lt.yM.CUSTOM_MESSAGE,
            details: new Lt.ej({
              title: n?.title,
              detail: n?.detail,
              isRetryable: s
            })
          }) : new Lt.vj({
            error: s ? Lt.yM.UNSPECIFIED : Lt.yM.CUSTOM_MESSAGE
          }));
        return new ee.T((0, Ht._)(t, o), o, void 0, [(0, vt.yp)(a, (0, v.C)(r))], r);
      }
      return e instanceof Error && "AbortError" === e.name ? new ee.T(t, re.C.Canceled, void 0, void 0, e) : new ee.T(t, re.C.Internal, void 0, void 0, e);
    }
    function cr(e) {
      return e.displayInfo?.isRetryable ?? "RetriableError" === e.kind;
    }
    function lr(e) {
      const t = ar(e);
      return e instanceof ee.T || !function (e) {
        const t = [];
        for (let r = e; r instanceof Error && !t.includes(r); r = r.cause) t.push(r);
        const r = t.some(e => e instanceof vt.cc || e instanceof ee.T || "AbortError" === e.name || e instanceof vt.Yv && ("RetriableError" !== e.kind || void 0 !== e.displayInfo || (0, vt.yM)(e))),
          n = t.find(e => !(e instanceof vt.Yv));
        return !r && void 0 !== n && "loop" === (0, wt.sYl)(n);
      }(e) || t.metadata.set(L.mj, "loop"), t;
    }
    async function* ur(e, t, r) {
      const n = t[Symbol.asyncIterator](),
        s = await n.next();
      if (s.done || "runRequest" !== s.value.message.case) throw new ee.T("agent harness: the first message must be a runRequest", re.C.InvalidArgument);
      const o = s.value.message.value;
      if (void 0 === o.conversationState) throw new ee.T("agent harness: runRequest carries no conversation state", re.C.InvalidArgument);
      if (void 0 === o.action) throw new ee.T("agent harness: runRequest carries no action", re.C.InvalidArgument);
      const i = o.conversationState,
        a = (0, Kt.ZQ)(o, r.requestHeader),
        c = o.action,
        u = e.getPrivacyMode(),
        d = e.log,
        p = function (e, t, r) {
          return {
            conversationId: e.conversationId ?? or(t, "x-conversation-id") ?? "",
            ...(void 0 === e.conversationGroupId ? {} : {
              conversationGroupId: e.conversationGroupId
            }),
            ...(void 0 === e.agentSessionId ? {} : {
              agentSessionId: e.agentSessionId
            }),
            ...(void 0 === e.nextInteractionQueryId ? {} : {
              nextInteractionQueryId: e.nextInteractionQueryId
            }),
            generationUUID: e.runId ?? or(t, "x-original-request-id") ?? or(t, "x-request-id"),
            ...(void 0 === or(t, "x-request-id") ? {} : {
              firstAttemptRequestId: or(t, "x-request-id")
            }),
            ...(void 0 === or(t, "x-parent-request-id") ? {} : {
              parentRequestId: or(t, "x-parent-request-id")
            }),
            ...(void 0 === or(t, "x-root-parent-request-id") ? {} : {
              rootParentRequestId: or(t, "x-root-parent-request-id")
            }),
            ...(void 0 === or(t, "x-parent-agent-tool-call-id") ? {} : {
              parentAgentToolCallId: or(t, "x-parent-agent-tool-call-id")
            }),
            ...("true" === or(t, "x-direct-meta-parent-child-subagent") ? {
              directMetaParentChildSubagent: !0
            } : {}),
            ...(void 0 === e.suppressSubagentProgressUpdateTool ? {} : {
              suppressSubagentProgressUpdateTool: e.suppressSubagentProgressUpdateTool
            }),
            ...(void 0 === e.mcpFileSystemOptions ? {} : {
              mcpFileSystemOptions: e.mcpFileSystemOptions
            }),
            ...(void 0 === e.customSystemPrompt ? {} : {
              customSystemPrompt: e.customSystemPrompt
            }),
            ...(void 0 === e.harness ? {} : {
              harness: e.harness
            }),
            ...("pixels" === e.computerUseCoordinateMode || "percent" === e.computerUseCoordinateMode ? {
              computerUseCoordinateMode: e.computerUseCoordinateMode
            } : {}),
            ...(void 0 === e.excludeWorkspaceContext ? {} : {
              excludeWorkspaceContext: e.excludeWorkspaceContext
            }),
            ...(void 0 === e.requestedModel ? {} : {
              requestedModel: e.requestedModel
            }),
            ...(void 0 === e.devRawModelSlug ? {} : {
              devRawModelSlug: e.devRawModelSlug
            }),
            ...(0 === e.selectedSubagentModels.length ? {} : {
              selectedSubagentModels: e.selectedSubagentModels
            }),
            ...(0 === e.subagentModelOverrides.length ? {} : {
              subagentModelOverrides: e.subagentModelOverrides
            }),
            ...(0 === e.selectedSubagentModelDetails.length ? {} : {
              selectedSubagentModelsLegacy: e.selectedSubagentModelDetails
            }),
            ...(void 0 === e.subagentTypeName ? {} : {
              subagentTypeName: e.subagentTypeName
            }),
            ...(void 0 === e.clientSupportsInlineImages ? {} : {
              clientSupportsInlineImages: e.clientSupportsInlineImages
            }),
            ...(void 0 === e.clientSupportsPreviewCard ? {} : {
              clientSupportsPreviewCard: e.clientSupportsPreviewCard
            }),
            ...(void 0 === e.startedAsNewProject ? {} : {
              startedAsNewProject: e.startedAsNewProject
            }),
            ...(void 0 === e.firstProjectOnboarding ? {} : {
              firstProjectOnboarding: e.firstProjectOnboarding
            }),
            ...(void 0 === e.clientSupportsSendToUser ? {} : {
              clientSupportsSendToUser: e.clientSupportsSendToUser
            }),
            ...(void 0 === e.clientSupportsRoutedModelUpdate ? {} : {
              clientSupportsRoutedModelUpdate: e.clientSupportsRoutedModelUpdate
            }),
            ...(void 0 === e.canCreateCloudSubagents ? {} : {
              canCreateCloudSubagents: e.canCreateCloudSubagents
            }),
            ...r,
            enableAgentRetries: !1
          };
        }(o, r.requestHeader, a);
      let m;
      const h = {
          ...p,
          onTtftBreakdown: (e, t) => {
            m ??= e, p.onTtftBreakdown?.(e, t);
          }
        },
        f = h.generationUUID ?? "?",
        g = new Zt(),
        y = (0, It.Jt)(),
        w = (0, It.Jt)(),
        [v, _] = function (e, t, r) {
          const {
              holdTurnFailure: n
            } = t,
            s = or(r, "x-original-request-id"),
            o = or(r, "x-request-id");
          if (void 0 === n || void 0 === s || void 0 === o) return e;
          const i = {
            originalRequestId: s,
            attemptRequestId: o
          };
          return e.with(Gt.n8, {
            book: e => {
              try {
                n(i, e);
              } catch (r) {
                t.log(`turn teardown not held, recording it now: ${(0, pt.g)(r)}`), e();
              }
            }
          });
        }((0, Ft.iU)(e.context, r.requestHeader), e, r.requestHeader).withCancel(),
        b = new Xt(new It.F8(g, e => {
          const t = e instanceof $t.Pd7 || void 0 === m ? void 0 : (r = m, new J.gq({
            serverFirstTokenMs: r.serverFirstTokenMs,
            preStreamSetupMs: r.preStreamSetupMs,
            waitForFirstEventMs: r.waitForFirstEventMs,
            ...(void 0 === r.providerTtftMs ? {} : {
              providerTtftMs: r.providerTtftMs
            }),
            slowPoolWaitMs: r.slowPoolWaitMs,
            ...(void 0 === r.clientPrepMs ? {} : {
              clientPrepMs: r.clientPrepMs
            }),
            clientClock: "client" === r.clock
          }));
          var r;
          return void 0 !== t && (m = void 0), new J.Oy({
            message: e instanceof $t.Pd7 ? {
              case: "interactionQuery",
              value: e
            } : {
              case: "interactionUpdate",
              value: e
            },
            ...(void 0 === t ? {} : {
              ttftBreakdown: t
            })
          });
        }), d),
        S = new Et(v, new It.F8(g, e => new J.Oy({
          message: (0, jt.C3)(e) ? {
            case: "execServerMessage",
            value: (0, bt.AA_)(e, St.P$.UNSAFE_ALWAYS_ALLOWED)
          } : {
            case: "execServerControlMessage",
            value: (0, bt.DwO)(e, St.P$.UNSAFE_ALWAYS_ALLOWED)
          }
        })), y),
        k = (I = new l.orm(new Ct(S, u)), {
          get: e => I.get(e),
          entries: () => []
        });
      var I;
      const x = new Ot(v, new It.F8(g, e => new J.Oy({
          message: {
            case: "kvServerMessage",
            value: (0, bt.Wbm)(e, St.P$.UNSAFE_ALWAYS_ALLOWED)
          }
        })), w),
        E = new _t.h();
      let C, T;
      const P = {
          handleCheckpoint: async (e, t) => {
            void 0 === T && (C = t, await g.write(new J.Oy({
              message: {
                case: "conversationCheckpointUpdate",
                value: t
              }
            })));
          },
          getLatestCheckpoint: () => C
        },
        A = Promise.withResolvers();
      let R = !1;
      const B = e.cancelDrainMs ?? rr,
        M = e.clock ?? zt.l;
      let q;
      const O = () => {
        T?.resolve(), E.abort("agent harness: host aborted the call"), _(), g.close(), R || (q = M.schedule(B, () => {
          R || (d(`run ${f}: host cancelled the call and the loop is still running after ${B}ms; dropping the invocation (the loop's own state stays resident until it settles)`), b.close(), A.resolve({
            ok: !1,
            error: new ee.T(`agent harness: host cancelled the call; the loop did not stop within ${B}ms and the invocation was dropped`, re.C.Canceled)
          }));
        }));
      };
      r.signal.aborted ? O() : r.signal.addEventListener("abort", O, {
        once: !0
      });
      (async () => {
        try {
          for (;;) {
            const e = await n.next();
            if (e.done) break;
            const t = e.value.message;
            switch (t.case) {
              case "execClientMessage":
                await y.write((0, bt.f1_)(t.value, u));
                break;
              case "execClientControlMessage":
                await y.write((0, bt.KHu)(t.value, u));
                break;
              case "kvClientMessage":
                await w.write((0, bt.NuS)(t.value, u));
                break;
              case "interactionResponse":
                b.handleResponse(t.value);
                break;
              case "conversationAction":
                await E.submitConversationAction(t.value);
                break;
              case "runRequest":
                d("second runRequest on one stream ignored");
            }
          }
        } catch (e) {
          e instanceof It.W2 || d(`request stream failed: ${(0, pt.g)(e)}`);
        } finally {
          y.close(), w.close(), b.close();
        }
      })();
      const D = (0, zt.H)(M, tr, () => g.write(sr())),
        N = e.agentClient.run(v, i, c, o.modelDetails, b, k, x, E, P, ir(o), h).then(async () => {
          await b.flushPostTurnEndedWork(v);
        }).then(() => ({
          ok: !0
        }), async e => {
          if (e instanceof vt.Yv && cr(e) && !r.signal.aborted) {
            const e = Promise.withResolvers();
            T = e;
            const t = M.schedule(nr, e.resolve);
            await e.promise, t.dispose();
          }
          return {
            ok: !1,
            error: e
          };
        }).finally(() => {
          R = !0, q?.dispose(), D.dispose(), g.closeWhenRead();
        });
      try {
        yield sr();
        for await (const e of g) yield e;
        const e = await Promise.race([A.promise, N]);
        if (!e.ok) throw e.error;
      } catch (e) {
        throw r.signal.aborted ? ar(e) : lr(e);
      } finally {
        g.close(), D.dispose(), q?.dispose(), r.signal.removeEventListener("abort", O), _(), E.dispose(), n.return?.().catch(e => {
          d(`request stream release failed: ${(0, pt.g)(e)}`);
        }), y.close(), w.close();
      }
    }
    const dr = [L.eN.managedLocalRun, L.eN.seamRunOptions];
    function pr(e) {
      return {
        log: (t, r) => {
          const n = function (e) {
            if (void 0 === e || 0 === Object.keys(e).length) return;
            try {
              return JSON.stringify(e, (e, t) => "bigint" == typeof t ? t.toString() : t);
            } catch (e) {
              return `<unrenderable metadata: ${gr(e)}>`;
            }
          }(r.metadata);
          e({
            level: r.level,
            message: r.message,
            ...(void 0 === r.logger ? {} : {
              logger: r.logger
            }),
            ...(void 0 === n ? {} : {
              metadata: n
            }),
            ...fr(r.error)
          });
        }
      };
    }
    function mr(e) {
      const t = (e, t, r) => ({
        stat: e.name,
        value: t,
        ...(void 0 === r ? {} : {
          tags: r
        })
      });
      return {
        increment: (r, n, s, o) => e.increment(t(n, s ?? 1, o)),
        histogram: (r, n, s, o) => e.distribution(t(n, s, o)),
        gauge: (r, n, s, o) => e.gauge(t(n, s, o)),
        record: (r, n, s, o) => e.gauge(t(n, s, o))
      };
    }
    function hr(e, t) {
      const {
        metrics: r,
        spanAttributes: n
      } = t;
      let s = (0, d.q6)().with(p._O, e);
      return void 0 !== r && (s = s.with(Y.Fm, mr(r))), void 0 !== n && (s = s.with(m.b6, {
        ...n
      })), s;
    }
    function fr(e) {
      return void 0 === e ? {} : e instanceof Error ? {
        error: gr(e),
        errorName: e.name,
        errorMessage: e.message
      } : {
        error: gr(e)
      };
    }
    function gr(e) {
      return e instanceof Error ? e.stack ?? e.message : String(e);
    }
    function yr(e) {
      const {
          module: t,
          telemetry: r
        } = e,
        n = e => r.log({
          level: "info",
          message: `gen ${t.generation.slice(0, 12)} (${t.label}): ${e}`
        }),
        s = pr(r.log);
      "static" !== t.source && (0, p.i4)(s);
      const o = gt(e.backendTransport, n, ee.T, e => r.increment({
          stat: ht,
          value: 1,
          tags: {
            method: e
          }
        })),
        i = U({
          inferenceClient: (0, te.UU)(Q.h, o),
          agentToolsClient: (0, ut.Z)(o),
          conversationBlobClient: (0, te.UU)(Z.N, o),
          getPrivacyModeEnum: () => e.privacyMode,
          retryLogging: "delegated",
          metricTags: {},
          agentModule: W(t, (a = {
            spanAttributes: r.tags
          }, a.spanAttributes?.module_channel))
        });
      var a;
      const {
          holdTurnFailure: c
        } = r,
        l = {
          agentClient: i,
          getPrivacyMode: () => (0, N.a)(e.privacyMode) ?? X.Y.NO_STORAGE,
          log: n,
          context: hr(s, {
            metrics: r,
            spanAttributes: r.tags
          }),
          ...("function" == typeof c ? {
            holdTurnFailure: c.bind(r)
          } : {})
        },
        u = at({
          connect: !0,
          grpc: !1,
          grpcWeb: !1,
          readMaxBytes: dt.k,
          writeMaxBytes: dt.k
        });
      u.service(Z.N, {
        run: (e, t) => ur(l, e, t)
      });
      const d = function (e) {
        const t = new Map();
        for (const r of e) t.set(r.requestPath, r);
        return async e => {
          var r, n, s;
          const o = new URL(e.url).pathname,
            i = t.get(o);
          if (!i) throw new ee.T(`RouterHttpClient: no handler registered for ${o}`, re.C.Unimplemented);
          const a = null !== (r = e.signal) && void 0 !== r ? r : new AbortController().signal,
            c = await lt(a, i({
              body: null !== (n = e.body) && void 0 !== n ? n : (0, fe.T$)([]),
              httpVersion: "2.0",
              method: e.method,
              url: e.url,
              header: e.header,
              signal: a
            })),
            l = null !== (s = c.body) && void 0 !== s ? s : (0, fe.T$)([]);
          return {
            body: (0, fe.Fs)(l, e => ({
              [Symbol.asyncIterator]() {
                const t = e[Symbol.asyncIterator](),
                  r = {
                    next: () => lt(a, t.next())
                  };
                return void 0 !== t.throw && (r.throw = e => t.throw(e)), void 0 !== t.return && (r.return = e => t.return(e)), r;
              }
            })),
            header: new Headers(c.header),
            status: c.status,
            trailer: new Headers(c.trailer)
          };
        };
      }(u.handlers);
      let m = !1;
      return n(`transport created (${dr.join(", ")})`), {
        transport: {
          call: e => m ? Promise.reject(new Error("agent harness: transport is disposed")) : d(e),
          dispose() {
            m = !0;
          }
        }
      };
    }
    var wr = __webpack_require__(88405),
      vr = __webpack_require__(78877),
      _r = __webpack_require__(59950),
      br = __webpack_require__(92893),
      Sr = __webpack_require__(37120),
      kr = __webpack_require__(81888);
    const Ir = 3e5,
      xr = {
        min: 6e4,
        max: 864e5
      },
      Er = 3e4;
    const Cr = {
      unary: () => Promise.reject(new Error("validate-only agent harness: no turn runs here")),
      stream: () => Promise.reject(new Error("validate-only agent harness: no turn runs here"))
    };
    function Tr(e) {
      const {
          loader: t,
          log: r
        } = e,
        n = e.clock ?? zt.l,
        s = () => performance.now(),
        o = function (e) {
          if ("number" != typeof e || !Number.isFinite(e) || e <= 0) return Ir;
          const {
            min: t,
            max: r
          } = xr;
          return Math.min(r, Math.max(t, Math.floor(e)));
        }(e.pollIntervalMs),
        {
          increment: i,
          distribution: a
        } = (0, _r.r)(e.metrics, r),
        c = e => "turn" === e ? "poll" : e,
        l = [t.onDidLoad(({
          module: e,
          channel: t,
          sequence: r,
          verdict: n,
          reason: s,
          when: o
        }) => i(kr.zk, {
          verdict: n,
          reason: s,
          when: c(o),
          ...(0, kr.y)(e, t, r, "validate_only")
        })), t.onDidServe(({
          module: e,
          channel: t,
          sequence: r,
          cause: n,
          when: s,
          refused: o
        }) => i(kr.ad, {
          cause: n,
          when: c(s),
          ...(void 0 === o ? {} : {
            verdict: o.verdict,
            reason: o.reason
          }),
          ...(0, kr.y)(e, t, r, "validate_only")
        })), t.onDidLoseHost(({
          generation: e,
          phase: t,
          channel: r,
          sequence: n
        }) => i(kr.k5, {
          phase: t,
          ...(0, kr.y)({
            generation: e,
            source: "installed"
          }, r, n)
        })), t.onDidRevert(({
          module: e,
          channel: t,
          sequence: n,
          trigger: s,
          fallback: o
        }) => {
          r(`${e.label} (${e.generation.slice(0, 12)}) ${"crash_loop" === s ? "kept killing extension hosts" : "was reverted by another window"}; the loader holds ${(0, wr.KC)(o)}`), i(kr.rd, {
            error_class: "crash_loop" === s ? "host_lost" : "none",
            trigger: s,
            late_faults: "0",
            ...(0, kr.y)(e, t, n)
          });
        }), t.onDidFailToWrite(({
          file: e,
          code: t,
          channel: r
        }) => i(kr.eE, {
          file: e,
          code: t,
          module_channel: r ?? "unknown",
          module_mode: "validate_only"
        }))];
      let u,
        d,
        p = !1;
      const m = e => {
          try {
            e.transport?.dispose();
          } catch (e) {
            r(`transport dispose failed: ${(0, pt.g)(e)}`);
          }
          t.current().harness !== e.active.harness && t.release(e.active);
        },
        h = () => {
          d = void 0;
          try {
            (() => {
              const n = s(),
                o = t.poll(),
                {
                  active: c
                } = o;
              if (void 0 !== o.rejected && r(`pinned generation ${o.rejected.generation.slice(0, 12)} rejected (${o.rejected.reason}); the loader holds ${(0, wr.KC)(c.info)}`), u?.active.harness === c.harness) return;
              const l = u;
              void 0 !== l && m(l);
              const d = (0, kr.y)(c.info, c.channel, c.sequence, "validate_only");
              let p,
                h = "ok";
              if ("installed" === c.info.source) {
                t.turnStarted(c.info);
                try {
                  p = c.harness.createTransport((0, br.k)(c, {
                    backendTransport: Cr,
                    getPrivacyModeEnum: () => {},
                    log: r,
                    metrics: e.metrics,
                    loopLogContext: e.loopLogContext,
                    turnFailureHolds: new Sr.S()
                  })), r(`validated ${(0, wr.KC)(c.info)}: loaded and activated, no turn runs here`);
                } catch (e) {
                  h = "compose_failed";
                  const t = (0, pt.g)(e);
                  r(`activate failed on ${(0, wr.KC)(c.info)}: ${t}`), i(kr.Rf, {
                    timing: "early",
                    error_class: "compose",
                    ...d
                  });
                } finally {
                  t.turnSettled(c.info);
                }
              } else r(`the loader holds ${(0, wr.KC)(c.info)}; nothing installed to validate`);
              u = {
                active: c,
                transport: p
              };
              const f = void 0 === l ? "start" : "poll";
              let g = "none";
              void 0 !== l && (g = "installed" === l.active.info.source ? "module" : "static"), a(kr.kW, Math.round(s() - n), {
                when: f,
                result: h,
                from: g,
                ...d
              });
              const y = t.serving().length;
              a(kr.hi, Math.round((0, vr.getHeapStatistics)().used_heap_size / 1024 / 1024), {
                live: y >= 3 ? "3+" : String(y),
                when: f,
                module_channel: d.module_channel ?? "unknown",
                serving: d.serving ?? "static",
                module_mode: "validate_only"
              });
            })();
          } catch (e) {
            r(`poll failed: ${(0, pt.g)(e)}`);
          }
          p || (d = n.schedule(o, h));
        };
      return t.announce(), d = n.schedule(Er, h), {
        poll: () => {
          p || (d?.dispose(), h());
        },
        dispose: () => {
          if (p) return;
          p = !0, d?.dispose(), d = void 0;
          for (const e of l) e();
          const e = u;
          u = void 0, void 0 !== e && m(e), t.retire("this host is going away");
        }
      };
    }
    var Pr = __webpack_require__(75345);
    const Ar = t => {
      const r = function (t) {
        if (void 0 === t) return;
        const r = e => t.log(`[agent-harness] ${e}`);
        return {
          log: r,
          loopLogContext: t.loopLogContext,
          ...(void 0 === t.onModuleReverted ? {} : {
            onModuleReverted: t.onModuleReverted
          }),
          loader: () => wr.uU.shared({
            ...t,
            staticFloor: e,
            log: r
          })
        };
      }(t.agentHarness);
      return (0, V.mJ)(t, (n = t.attachLocalLoopAttemptContext, s = !0 !== t.surfaceOwnsBackgroundWakeups, (e, t, r) => {
        const o = e.managedInferenceClient,
          i = e.managedAgentToolsClient;
        if (void 0 !== o && void 0 !== i) return U({
          inferenceClient: o,
          getPrivacyModeEnum: () => e.runtimeCapabilities?.getPrivacyModeEnum?.(),
          agentToolsClient: i,
          ...(void 0 === e.managedAgentServiceClient ? {} : {
            conversationBlobClient: e.managedAgentServiceClient
          }),
          attachAttemptContext: n,
          hostContinuesGoals: s,
          metricTags: r,
          agentModule: W(K, r.module_channel)
        });
      }), void 0, {
        kind: "local-loop",
        ...(void 0 === r ? {} : {
          agentHarness: r
        })
      });
      var n, s;
    };
    function Jr(e) {
      return (0, Pr.l)(t => (0, V.mJ)(t, (r, n) => (0, F.x)({
        sessionProvider: e.sessionProvider,
        catalog: e.catalog,
        ...(void 0 === e.configErrorDetail ? {} : {
          configErrorDetail: e.configErrorDetail
        }),
        ...(void 0 === e.gatewayRetry ? {} : {
          gatewayRetry: e.gatewayRetry
        }),
        ...(void 0 === e.promptQualityCaptures ? {} : {
          promptQualityCaptures: e.promptQualityCaptures
        }),
        getPrivacyModeEnum: () => r.runtimeCapabilities?.getPrivacyModeEnum?.(),
        attachAttemptContext: t.attachLocalLoopAttemptContext,
        hostContinuesGoals: !0 !== t.surfaceOwnsBackgroundWakeups,
        ...(void 0 === r.privateInferenceBackend || void 0 === n.privateInferenceUsage ? {} : {
          usageAdmission: (0, $.$)(r.privateInferenceBackend, n.privateInferenceUsage)
        })
      }), void 0, {
        kind: "private-inference",
        privateInference: e.routing
      }));
    }
    function Rr() {
      return {
        async stat(e) {
          const t = c.workspace.textDocuments.find(t => t.uri.fsPath === e);
          if (void 0 !== t) return {
            size: Buffer.byteLength(t.getText())
          };
          return {
            size: (await c.workspace.fs.stat(c.Uri.file(e))).size
          };
        },
        async read(e) {
          const t = c.workspace.textDocuments.find(t => t.uri.fsPath === e);
          if (void 0 !== t) {
            const e = t.getText();
            return {
              contents: e,
              byteLength: Buffer.byteLength(e)
            };
          }
          const r = await c.workspace.fs.readFile(c.Uri.file(e));
          return {
            contents: Buffer.from(r).toString(),
            byteLength: r.byteLength
          };
        }
      };
    }
    var Br = __webpack_require__(8898),
      Mr = __webpack_require__(42956),
      qr = __webpack_require__(47825),
      Or = __webpack_require__(77598),
      Dr = __webpack_require__(73024),
      Nr = __webpack_require__.n(Dr),
      Ur = __webpack_require__(76760),
      Fr = __webpack_require__.n(Ur),
      $r = __webpack_require__(81958);
    const Lr = "agentHost:listingProjection",
      jr = $r.ai().finite().positive().max(864e13).optional().catch(void 0),
      Gr = $r.Yj().min(1).optional().catch(void 0),
      zr = $r.zM().optional().catch(void 0);
    function Hr(e) {
      return {
        ...(void 0 === e.title ? {} : {
          title: e.title
        }),
        ...(void 0 === e.isArchived ? {} : {
          isArchived: e.isArchived
        }),
        ...(void 0 === e.updatedAtMs ? {} : {
          updatedAtMs: e.updatedAtMs
        })
      };
    }
    const Wr = $r.Ik({
      title: Gr,
      isArchived: zr,
      updatedAtMs: jr
    }).transform(Hr);
    function Kr(e) {
      const t = Wr.safeParse(e.items.get(Lr));
      return t.success ? t.data : void 0;
    }
    function Vr(e, t) {
      const r = Kr(e),
        n = Object.hasOwn(t, "title") ? t.title : r?.title,
        s = void 0 === t.isArchived ? r?.isArchived : t.isArchived,
        o = Math.max(r?.updatedAtMs ?? 0, t.updatedAtMs ?? 0),
        i = {
          ...(void 0 === n ? {} : {
            title: n
          }),
          ...(void 0 === s ? {} : {
            isArchived: s
          }),
          ...(0 === o ? {} : {
            updatedAtMs: o
          })
        };
      return function (e, t) {
        e.items.set(Lr, Hr(t));
      }(e, i), i;
    }
    const Yr = "agentKv:blob:";
    function Zr(e) {
      return `${Yr}${e}`;
    }
    class Qr {
      constructor(e) {
        this.db = e, (0, Mr.V)(this, "host_sqlite");
      }
      async getBlob(e, t) {
        try {
          const r = this.db.blobs.get(Zr((0, A.nj)(t)));
          return (0, qr.g)(e, "host_sqlite", void 0 === r ? "miss" : "hit"), r;
        } catch (t) {
          throw (0, qr.g)(e, "host_sqlite", "error"), t;
        }
      }
      async setBlob(e, t, r) {
        this.db.blobs.set(Zr((0, A.nj)(t)), r);
      }
      async setBlobLocallyOnly(e, t, r) {
        await this.setBlob(e, t, r);
      }
      async flush(e) {}
    }
    class Xr {
      constructor(e, t, r = () => {}) {
        this.mirror = t, this.reportMirrorWriteFailure = r, this.pendingMirrorWrites = new Set(), this.local = new Qr(e), (0, Mr.V)(this, "host_sqlite");
      }
      async getBlob(e, t) {
        return this.local.getBlob(e, t);
      }
      async setBlob(e, t, r) {
        await this.writeLocallyThenMirror(e, t, r, !1);
      }
      async setBlobLocallyOnly(e, t, r) {
        await this.writeLocallyThenMirror(e, t, r, !0);
      }
      async flush(e) {
        for (await this.local.flush(e); this.pendingMirrorWrites.size > 0;) await Promise.all([...this.pendingMirrorWrites]);
        this.throwIfMirrorFailed();
      }
      async writeLocallyThenMirror(e, t, r, n) {
        this.throwIfMirrorFailed(), n ? await this.local.setBlobLocallyOnly(e, t, r) : await this.local.setBlob(e, t, r), await this.trackMirrorWrite({
          blobId: t,
          blobData: r,
          locallyOnly: n
        }), this.throwIfMirrorFailed();
      }
      trackMirrorWrite(e) {
        const t = (async () => this.mirror(e))().then(() => {}, e => {
          void 0 === this.latchedMirrorFailure && (this.latchedMirrorFailure = new Error(`Mirror write failed; the host-owned session store is now failed: ${(0, pt.g)(e)}`, {
            cause: e
          }), this.reportMirrorWriteFailure());
        });
        return this.pendingMirrorWrites.add(t), t.then(() => this.pendingMirrorWrites.delete(t)), t;
      }
      throwIfMirrorFailed() {
        if (void 0 !== this.latchedMirrorFailure) throw this.latchedMirrorFailure;
      }
    }
    const en = "agentHost:sessionManifest",
      tn = ["migrated-from-renderer-cas", "host-native"],
      rn = /^[0-9a-f]{64}$/,
      nn = $r.Ik({
        manifestVersion: $r.eu(1),
        sessionId: $r.Yj().min(1),
        latestRootBlobIdHex: $r.Yj().regex(rn),
        origin: $r.k5(tn),
        createdAtMs: $r.ai().int().nonnegative(),
        migratedBlobCount: $r.ai().int().nonnegative()
      }).strict();
    function sn(e) {
      return e.issues.map(e => `${e.path.join(".") || "<root>"}: ${e.message}`).join("; ");
    }
    function on(e) {
      const t = nn.safeParse(e);
      if (!t.success) throw new Error(`Host session manifest is invalid: ${sn(t.error)}`);
      return t.data;
    }
    function an(e) {
      const t = e.items.get(en);
      if (void 0 !== t) return on(t);
    }
    function cn(e, t) {
      return e.transaction(() => {
        const r = an(e);
        if (r?.latestRootBlobIdHex !== t.expectRoot) return {
          committed: !1,
          onDisk: r
        };
        for (const [r, n] of t.pieces) e.blobs.set(Zr(r), n);
        return function (e, t) {
          e.items.set(en, t);
        }(e, t.manifest), void 0 !== t.listingUpdatedAtMs && Vr(e, {
          updatedAtMs: t.listingUpdatedAtMs
        }), {
          committed: !0
        };
      });
    }
    var ln = __webpack_require__(22544);
    const un = "meta.json",
      dn = 262144;
    function pn(e, t) {
      return "host-native" === e ? t : void 0;
    }
    function mn(e) {
      const {
        sessionId: t,
        origin: r,
        createdAtMs: n,
        updatedAtMs: s,
        title: o,
        isArchived: i,
        workspacePaths: a,
        latestRootBlobIdHex: c
      } = e;
      return {
        schemaVersion: 1,
        sessionId: t,
        origin: r,
        createdAtMs: n,
        ...(void 0 === s ? {} : {
          updatedAtMs: s
        }),
        ...(void 0 === o ? {} : {
          title: o
        }),
        isArchived: i,
        ...(void 0 === a || 0 === a.length ? {} : {
          workspacePaths: a
        }),
        latestRootBlobIdHex: c
      };
    }
    function hn(e, t, r) {
      return mn({
        sessionId: e.sessionId,
        origin: e.origin,
        createdAtMs: e.createdAtMs,
        updatedAtMs: t?.updatedAtMs,
        title: t?.title,
        isArchived: t?.isArchived ?? !1,
        workspacePaths: r,
        latestRootBlobIdHex: e.latestRootBlobIdHex
      });
    }
    function fn(e) {
      return Ur.join(e, un);
    }
    const gn = $r.YO($r.L5()).transform(e => {
        const t = e.flatMap(e => "string" == typeof e ? [e] : []);
        return 0 === t.length ? void 0 : t;
      }).optional().catch(void 0),
      yn = $r.Ik({
        schemaVersion: $r.eu(1),
        sessionId: $r.Yj().min(1),
        origin: $r.k5(tn),
        createdAtMs: $r.ai().finite(),
        updatedAtMs: jr,
        title: Gr,
        isArchived: $r.zM(),
        workspacePaths: gn,
        latestRootBlobIdHex: $r.Yj().regex(rn)
      }).transform(e => mn(e));
    function wn(e) {
      return JSON.stringify(mn(e));
    }
    function vn(e) {
      let t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return {
          kind: "invalid",
          reason: `not valid JSON: ${String(e)}`
        };
      }
      const r = yn.safeParse(t);
      return r.success ? {
        kind: "ok",
        meta: r.data
      } : {
        kind: "invalid",
        reason: sn(r.error)
      };
    }
    function _n(e) {
      return {
        ino: e.ino,
        mtimeMs: e.mtimeMs,
        size: e.size
      };
    }
    function bn(e, t) {
      return e.ino === t.ino && e.mtimeMs === t.mtimeMs && e.size === t.size;
    }
    function Sn(e, t = Dr) {
      let r, n, s;
      try {
        r = t.openSync(fn(e), "r");
      } catch (e) {
        const {
          code: t
        } = (0, ln.CA)(e);
        return "ENOENT" === t ? {
          kind: "absent"
        } : {
          kind: "unusable",
          reason: t ?? String(e),
          fingerprint: void 0
        };
      }
      try {
        const e = t.fstatSync(r);
        if (s = _n(e), e.size > dn) return {
          kind: "unusable",
          reason: `too-large (${e.size} bytes)`,
          fingerprint: s
        };
        n = t.readFileSync(r, "utf8");
      } catch (e) {
        return {
          kind: "unusable",
          reason: (0, ln.CA)(e).code ?? String(e),
          fingerprint: void 0
        };
      } finally {
        t.closeSync(r);
      }
      const o = vn(n);
      return "ok" === o.kind ? {
        kind: "ok",
        meta: o.meta,
        fingerprint: s
      } : {
        kind: "unusable",
        reason: o.reason,
        fingerprint: s
      };
    }
    function kn(e, t) {
      const r = fn(e),
        n = `${r}.${process.pid}.${(0, Or.randomUUID)()}.tmp`;
      try {
        Dr.writeFileSync(n, wn(t), {
          encoding: "utf8",
          mode: 384
        });
        const e = _n(Dr.statSync(n));
        return Dr.renameSync(n, r), e;
      } catch (e) {
        throw Dr.rmSync(n, {
          force: !0
        }), e;
      }
    }
    const In = ".retire",
      xn = ".retired";
    function En(e, t = Dr) {
      const r = function ({
        source: e,
        target: t
      }, r) {
        try {
          return r.linkSync(e, t), !0;
        } catch (e) {
          if ("EEXIST" === (0, ln.CA)(e).code) return !1;
        }
        try {
          return r.copyFileSync(e, t, Dr.constants.COPYFILE_EXCL), !0;
        } catch (e) {
          if ("EEXIST" === (0, ln.CA)(e).code) return !1;
          throw e;
        }
      }({
        source: e.heldPath,
        target: fn(e.sessionDir)
      }, t);
      return r ? (t.rmSync(e.heldPath, {
        force: !0
      }), "restored") : (Cn(e, t), "superseded");
    }