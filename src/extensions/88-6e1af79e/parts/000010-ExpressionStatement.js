r.d(t, {
      SJ: () => St,
      LD: () => wt,
      createAgentHostExec: () => ot,
      l_: () => Pt,
      Qm: () => ct,
      xD: () => gt,
      Tr: () => It,
      xX: () => R,
      N7: () => Re
    });
    var s = r(10598),
      n = r(37949),
      i = r(27129),
      o = r(95961),
      a = r(42862),
      c = r(13342),
      l = r(77598),
      u = r(11578),
      d = r(33002),
      h = r(88309),
      p = r(98106),
      f = r(16090);
    const m = new Set(["ENOTFOUND", "EAI_AGAIN"]),
      g = new Set(["ECONNREFUSED", "ETIMEDOUT", "EHOSTUNREACH", "ENETUNREACH"]);
    function v(e) {
      let t = e;
      for (let e = 0; e < 8 && t instanceof Error; e++) {
        const e = w(t);
        if (void 0 !== e) return e;
        t = t.cause;
      }
    }
    function w(e) {
      const {
        code: t,
        syscall: r,
        errors: s
      } = e;
      if ("string" == typeof t) return m.has(t) || g.has(t) && "connect" === r || Array.isArray(s) && s.length > 0 && s.every(e => e instanceof Error && void 0 !== w(e)) ? t : void 0;
    }
    class S extends Error {
      constructor(e) {
        super(`MCP server "${e.serverIdentifier}" requires authentication. Call mcp_auth for this server to authorize it, then retry.` + (e.detail ? ` (${e.detail})` : "")), this.name = "PlacementRoutingNeedsAuthError", this.serverIdentifier = e.serverIdentifier, this.servedBy = e.servedBy, this.detail = e.detail;
      }
    }
    function y(e) {
      return e instanceof Error && "PlacementRoutingNeedsAuthError" === e.name;
    }
    class I extends Error {
      constructor(e) {
        const t = function (e) {
          switch (e) {
            case a.wt.DNS:
              return "dns";
            case a.wt.CONNECTION_REFUSED:
              return "connection refused";
            case a.wt.TLS:
              return "tls";
            case a.wt.TIMEOUT:
              return "timeout";
            case a.wt.HTTP_5XX:
              return "http 5xx";
            case a.wt.OTHER:
            case a.wt.UNSPECIFIED:
              return "other";
            default:
              return "unknown";
          }
        }(e.notReachable.reason);
        super(`MCP server "${e.serverIdentifier}" is not reachable from the Cursor backend (${t})` + (e.notReachable.detail ? `: ${e.notReachable.detail}` : "") + ". It can be reclassified as client-placed in MCP settings."), this.name = "PlacementRoutingNotReachableError", this.serverIdentifier = e.serverIdentifier, this.reason = e.notReachable.reason, this.detail = e.notReachable.detail;
      }
    }
    function C(e) {
      return e instanceof Error && "PlacementRoutingNotReachableError" === e.name;
    }
    class E extends Error {
      constructor(e) {
        super(`MCP server "${e.serverIdentifier}" is not dialed by the Cursor backend (placement ${a.tf[e.notDialed.placement] ?? "UNSPECIFIED"})` + (e.notDialed.detail ? `: ${e.notDialed.detail}` : "")), this.name = "PlacementRoutingNotDialedError", this.serverIdentifier = e.serverIdentifier, this.placement = e.notDialed.placement, this.detail = e.notDialed.detail;
      }
    }
    const P = (0, n.h)("placement-routing-mcp:call");
    function M(e) {
      return (0, l.createHash)("sha256").update(e).digest("hex").slice(0, 16);
    }
    const k = (0, d.cF)(Symbol.for("cursor.agentStreamMetadata"), void 0);
    function _(e) {
      const t = e.get(k)?.conversationId;
      return "string" == typeof t ? t : "";
    }
    function R(e = a.G1.UNSPECIFIED) {
      return t => "managed-local" === (0, u.LQ)(t) ? a.G1.AGENT_HOST_LOCAL_LOOP : e;
    }
    const b = R();
    function q(e, t) {
      return void 0 === e ? b(t) : "function" == typeof e ? e(t) : e;
    }
    function J(e) {
      return y(e) ? "needs_auth" : C(e) ? "not_reachable" : e instanceof i.U$ ? "tool_not_found" : e instanceof i.bm ? "server_not_found" : e instanceof f.T ? function (e) {
        switch (e.code) {
          case p.C.Unavailable:
            return "unavailable";
          case p.C.ResourceExhausted:
            return "rate_limited";
          case p.C.Unauthenticated:
            return "unauthenticated";
          case p.C.PermissionDenied:
            return "forbidden";
          case p.C.InvalidArgument:
            return "bad_request";
          case p.C.Canceled:
          case p.C.Aborted:
          case p.C.DeadlineExceeded:
            return "aborted";
          default:
            return "error";
        }
      }(e) : "error";
    }
    function A(e) {
      return !0 === e.isError ? "tool_error" : "success";
    }
    function T(e) {
      return (0, h.HHu)(e.url);
    }
    function N(e) {
      const t = e?.config;
      return void 0 === t ? "unknown" : "url" in t ? (0, h.HHu)(t.url) : "stdio";
    }
    function D(e) {
      switch (e) {
        case p.C.Canceled:
          return "connect_canceled";
        case p.C.Unknown:
          return "connect_unknown";
        case p.C.InvalidArgument:
          return "connect_invalid_argument";
        case p.C.DeadlineExceeded:
          return "connect_deadline_exceeded";
        case p.C.NotFound:
          return "connect_not_found";
        case p.C.AlreadyExists:
          return "connect_already_exists";
        case p.C.PermissionDenied:
          return "connect_permission_denied";
        case p.C.ResourceExhausted:
          return "connect_resource_exhausted";
        case p.C.FailedPrecondition:
          return "connect_failed_precondition";
        case p.C.Aborted:
          return "connect_aborted";
        case p.C.OutOfRange:
          return "connect_out_of_range";
        case p.C.Unimplemented:
          return "connect_unimplemented";
        case p.C.Internal:
          return "connect_internal";
        case p.C.Unavailable:
          return "connect_unavailable";
        case p.C.DataLoss:
          return "connect_data_loss";
        case p.C.Unauthenticated:
          return "connect_unauthenticated";
        default:
          return "connect_other";
      }
    }
    function x(e) {
      switch (e.outcome.case) {
        case "result":
          return function (e) {
            switch (e.result.case) {
              case "success":
              case "approved":
                return "none";
              case "error":
                return !0 === e.result.value.needsAuth ? "server_needs_auth" : (0, h.vdi)(e.result.value.error) ? "server_timeout" : "server_error";
              case "rejected":
                return "server_rejected";
              case "permissionDenied":
                return "server_permission_denied";
              case "toolNotFound":
                return "server_tool_not_found";
              case "serverNotFound":
                return "server_row_not_found";
              case void 0:
                return "server_empty_outcome";
              default:
                return "server_unknown_outcome";
            }
          }(e.outcome.value);
        case "needsAuth":
          return "server_needs_auth";
        case "notReachable":
          return "server_not_reachable";
        case "notRoutable":
          return "server_not_routable";
        case "notDialed":
          return "server_not_dialed";
        case void 0:
          return "server_empty_outcome";
        default:
          return "server_unknown_outcome";
      }
    }
    function L(e) {
      return e instanceof f.T ? void 0 !== v(e) ? "not_sent" : D(e.code) : y(e) ? "needs_auth" : C(e) ? "not_reachable" : e instanceof i.U$ ? "tool_not_found" : e instanceof i.bm ? "server_not_found" : e instanceof Error ? "AbortError" === e.name ? "abort" : (0, h.vdi)(e.message) ? "timeout" : "exception" : "exception";
    }
    function B(e) {
      const t = function (e) {
          switch (e) {
            case a.G1.IDE:
              return "ide";
            case a.G1.GLASS:
              return "glass";
            case a.G1.AGENT_HOST_LOCAL_LOOP:
              return "agent_host_local_loop";
            case a.G1.UNSPECIFIED:
              return "unspecified";
            default:
              return "unknown";
          }
        }(e.caller),
        r = Math.round(e.durationMs);
      if ("server" === e.placement && P.info(e.ctx, "Routed MCP tool call", {
        toolCallId: e.toolCallId,
        conversationId: e.conversationId,
        ...(void 0 === e.requestId ? {} : {
          requestId: e.requestId
        }),
        serverIdentifierHash: M(e.serverIdentifier),
        providerHost: e.providerHost,
        callerKind: t,
        outcome: e.outcome,
        reason: e.reason,
        durationMs: r,
        elicitationCount: e.elicitationCount,
        notSentRetries: e.notSentRetries ?? 0
      }), void 0 !== e.metrics) try {
        e.metrics.distribution({
          stat: "mcp_tool.client_call.duration_ms",
          value: r,
          tags: {
            placement: e.placement,
            outcome: e.outcome,
            reason: e.reason,
            caller_kind: t,
            provider_host: e.providerHost,
            ...("server" === e.placement ? {
              not_sent_retries: String(e.notSentRetries ?? 0)
            } : {})
          }
        });
      } catch (t) {
        P.warn(e.ctx, "MCP client call metrics sink threw", {
          error: t
        });
      }
    }
    const U = (0, n.h)("placement-routing-mcp:call"),
      O = [500, 2e3],
      F = {
        type: "object",
        properties: {}
      };
    function $(e) {
      if (0 === e.length) return F;
      try {
        const t = JSON.parse(e);
        if (null === t || "object" != typeof t || Array.isArray(t)) return F;
        const r = t,
          s = r.properties;
        return {
          type: "object",
          properties: null === s || "object" != typeof s || Array.isArray(s) ? {} : s,
          ...(Array.isArray(r.required) && r.required.every(e => "string" == typeof e) ? {
            required: r.required
          } : {})
        };
      } catch {
        return F;
      }
    }
    function j(e) {
      switch (e) {
        case "accept":
          return a.M.ACCEPT;
        case "decline":
          return a.M.DECLINE;
        case "cancel":
          return a.M.CANCEL;
      }
    }
    async function K(e) {
      let t;
      if (void 0 === e.elicitationProvider) t = new a.vG({
        action: a.M.CANCEL
      });else try {
        const r = await e.elicitationProvider.elicit({
          message: e.request.message,
          requestedSchema: $(e.request.requestedSchemaJson)
        }, {
          signal: e.signal
        });
        t = new a.vG({
          action: j(r.action),
          content: "accept" === r.action && void 0 !== r.content ? c.Struct.fromJson(r.content) : void 0
        });
      } catch (r) {
        U.warn(e.ctx, "MCP elicitation provider failed; cancelling", {
          toolCallId: e.toolCallId,
          requestId: e.request.requestId,
          error: r
        }), t = new a.vG({
          action: a.M.CANCEL
        });
      }
      if (e.signal.aborted) U.debug(e.ctx, "Dropping elicitation answer for a closed form", {
        toolCallId: e.toolCallId,
        requestId: e.request.requestId
      });else try {
        await e.client.respondToMcpElicitation(new a.Rb({
          toolCallId: e.toolCallId,
          requestId: e.request.requestId,
          response: t
        }));
      } catch (t) {
        U.warn(e.ctx, "RespondToMcpElicitation failed", {
          toolCallId: e.toolCallId,
          requestId: e.request.requestId,
          error: t
        });
      }
    }
    function W(e) {
      const t = [];
      for (const r of e.content) switch (r.content.case) {
        case "text":
          {
            const {
              text: e,
              outputLocation: s
            } = r.content.value;
            t.push({
              type: "text",
              text: void 0 !== s && 0 === e.length ? `[output of ${s.sizeBytes} bytes exceeded the inline limit and was not returned]` : e
            });
            break;
          }
        case "image":
          t.push({
            type: "image",
            data: Buffer.from(r.content.value.data).toString("base64"),
            mimeType: r.content.value.mimeType || void 0
          });
      }
      return t;
    }
    function G(e, t) {
      switch (t.outcome.case) {
        case "result":
          return function (e, t) {
            switch (t.result.case) {
              case "success":
                return {
                  content: W(t.result.value),
                  isError: t.result.value.isError,
                  structuredContent: void 0 !== t.result.value.structuredContent ? t.result.value.structuredContent.toJson() : void 0
                };
              case "approved":
                return {
                  content: [],
                  isError: !1
                };
              case "error":
                if (!0 === t.result.value.needsAuth) throw new S({
                  serverIdentifier: e,
                  servedBy: o.JLr.CURSOR,
                  detail: t.result.value.error
                });
                throw new Error(t.result.value.error);
              case "rejected":
                throw new Error(t.result.value.reason ? `Tool rejected: ${t.result.value.reason}` : "Tool rejected");
              case "permissionDenied":
                throw new Error(`Permission denied: ${t.result.value.error}`);
              case "toolNotFound":
                throw new i.U$(t.result.value.name, [...t.result.value.availableTools]);
              case "serverNotFound":
                throw new i.bm(t.result.value.name, [...t.result.value.availableServers]);
              case void 0:
                throw new Error(`CallMcpTool returned an empty result for MCP server "${e}"`);
            }
          }(e, t.outcome.value);
        case "needsAuth":
          throw new S({
            serverIdentifier: e,
            servedBy: t.outcome.value.servedBy,
            detail: t.outcome.value.detail
          });
        case "notReachable":
          throw new I({
            serverIdentifier: e,
            notReachable: t.outcome.value
          });
        case "notRoutable":
          throw new Error(`MCP server "${e}" is served by a backend this service cannot execute against` + (t.outcome.value.detail ? `: ${t.outcome.value.detail}` : ""));
        case "notDialed":
          throw new E({
            serverIdentifier: e,
            notDialed: t.outcome.value
          });
        case void 0:
          throw new Error(`CallMcpTool returned an empty outcome for MCP server "${e}"`);
      }
    }
    function H(e) {
      return new Promise(t => setTimeout(t, e));
    }
    var z = r(50768);
    function Q(e) {
      return 0 === e.trim().length ? void 0 : (0, z.Yl)(e);
    }
    var V = r(24513);
    const X = (0, n.h)("placement-routing-mcp:grant-migration");
    function Y(e, t) {
      const r = t.map(e => ({
          identifier: e.serverIdentifier,
          serverUrl: e.serverUrl,
          ref: e
        })),
        s = function (e, t) {
          const r = new Map(),
            s = new Map(),
            n = new Map(),
            i = new Set(),
            o = [],
            a = new Map();
          for (const t of e) {
            const e = t.rowServerIdentifier || t.serverIdentifier,
              r = a.get(e);
            (void 0 === r || r.serverIdentifier !== e && t.serverIdentifier === e) && a.set(e, t);
          }
          const c = [];
          for (const t of e) a.get(t.rowServerIdentifier || t.serverIdentifier) === t ? c.push(t) : s.set(t, {
            row: t,
            reason: "duplicate_slot"
          });
          for (const e of c) {
            const a = t.filter(t => !(i.has(t) || n.has(t) || t.identifier !== e.rowServerIdentifier && t.identifier !== e.serverIdentifier));
            if (0 === a.length) {
              o.push(e);
              continue;
            }
            const c = Q(e.url),
              l = void 0 === c ? [] : a.filter(e => Q(e.serverUrl) === c);
            if (0 === l.length) {
              s.set(e, {
                row: e,
                reason: "url_mismatch"
              });
              for (const e of a) n.set(e, "url_mismatch");
              continue;
            }
            const u = l[0];
            i.add(u), r.set(e, {
              row: e,
              local: u,
              matchedBy: "identifier",
              rpcServerUrl: e.url
            });
          }
          for (const e of o) {
            const o = Q(e.url);
            if (void 0 === o) {
              s.set(e, {
                row: e,
                reason: "row_has_no_url"
              });
              continue;
            }
            const a = t.filter(e => !i.has(e) && "url_mismatch" !== n.get(e) && Q(e.serverUrl) === o);
            if (0 !== a.length) {
              if (a.length > 1) {
                s.set(e, {
                  row: e,
                  reason: "ambiguous_url",
                  candidates: a.map(e => e.identifier)
                });
                for (const e of a) n.set(e, "ambiguous_url");
              } else i.add(a[0]), r.set(e, {
                row: e,
                local: a[0],
                matchedBy: "url",
                rpcServerUrl: e.url
              });
            } else s.set(e, {
              row: e,
              reason: "no_local_match"
            });
          }
          const l = [],
            u = [];
          for (const t of e) {
            const e = r.get(t);
            if (e) {
              l.push(e);
              continue;
            }
            const n = s.get(t);
            n && u.push(n);
          }
          const d = [];
          for (const e of t) i.has(e) || d.push({
            local: e,
            reason: n.get(e) ?? "no_row"
          });
          return {
            bindings: l,
            unboundRows: u,
            unboundLocals: d
          };
        }(e.map(e => ({
          serverIdentifier: e.serverIdentifier,
          rowServerIdentifier: e.rowServerIdentifier,
          url: e.url ?? "",
          row: e
        })), r),
        n = new Map();
      for (const e of s.bindings) n.set(e.local.ref, {
        row: e.row.row
      });
      for (const e of s.unboundLocals) n.set(e.local.ref, {
        skipped: "no_row" === e.reason ? "not_server_placed" : e.reason
      });
      return n;
    }
    async function Z(e, t, r) {
      if (e.exhausted?.has(t.authStorageKey)) return {
        kind: "skipped",
        reason: "already_attempted"
      };
      try {
        await e.disconnect(t);
      } catch (e) {
        return {
          kind: "disconnect_failed",
          error: e
        };
      }
      if (!1 === e.stillServerPlaced?.(r)) return {
        kind: "skipped",
        reason: "not_server_placed"
      };
      const s = await e.store.loadTokens(t.authStorageKey),
        n = s?.refresh_token;
      if (void 0 === n || 0 === n.length) return {
        kind: "skipped",
        reason: "no_refresh_token"
      };
      const i = await e.store.loadClientInformation(t.authStorageKey);
      if (void 0 === i) return {
        kind: "skipped",
        reason: "no_client_information"
      };
      let o;
      try {
        o = await e.client.migrateMcpOAuthGrant(new a.ev({
          serverUrl: r.url,
          refreshToken: n,
          clientInformation: new V.Im({
            clientId: i.client_id,
            clientSecret: i.client_secret,
            redirectUris: [...(i.redirect_uris ?? [])]
          })
        }));
      } catch (e) {
        return {
          kind: "rpc_failed",
          error: e
        };
      }
      switch (o.outcome.case) {
        case "migrated":
          return await e.store.deleteCredentials(t.authStorageKey), {
            kind: "migrated"
          };
        case "serverCopyKept":
          return await e.store.deleteCredentials(t.authStorageKey), {
            kind: "server_copy_kept"
          };
        default:
          {
            const r = function (e) {
              const t = e.outcome;
              switch (t.case) {
                case "invalidGrant":
                  return {
                    kind: "kept",
                    reason: "invalid_grant",
                    detail: t.value.detail,
                    retryable: !1
                  };
                case "reuseDetected":
                  return {
                    kind: "kept",
                    reason: "reuse_detected",
                    detail: t.value.detail,
                    retryable: !1
                  };
                case "providerError":
                  return {
                    kind: "kept",
                    reason: "provider_error",
                    detail: t.value.detail,
                    retryable: !0
                  };
                case "rejectedGrokRow":
                  return {
                    kind: "kept",
                    reason: "rejected_grok_row",
                    detail: "",
                    retryable: !1
                  };
                case "notImplemented":
                  return {
                    kind: "kept",
                    reason: "not_implemented",
                    detail: t.value.method,
                    retryable: !0
                  };
                case "persistFailed":
                  return {
                    kind: "kept",
                    reason: "persist_failed",
                    detail: t.value.detail,
                    retryable: !1
                  };
                case "rejectedClientPlaced":
                  return {
                    kind: "kept",
                    reason: "rejected_client_placed",
                    detail: "",
                    retryable: !0
                  };
                default:
                  return {
                    kind: "kept",
                    reason: "unknown_outcome",
                    detail: t.case ?? "",
                    retryable: !0
                  };
              }
            }(o);
            return r.retryable || e.exhausted?.add(t.authStorageKey), r;
          }
      }
    }
    var ee = r(57736),
      te = r(34175);
    const re = {
      typeName: "aiserver.v1.McpToolService",
      methods: {
        listMcpTools: {
          name: "ListMcpTools",
          I: a.DY,
          O: a.Hl,
          kind: c.MethodKind.Unary
        },
        callMcpTool: {
          name: "CallMcpTool",
          I: a.aB,
          O: a.Gv,
          kind: c.MethodKind.ServerStreaming
        },
        respondToMcpElicitation: {
          name: "RespondToMcpElicitation",
          I: a.Rb,
          O: a.Zm,
          kind: c.MethodKind.Unary
        },
        migrateMcpOAuthGrant: {
          name: "MigrateMcpOAuthGrant",
          I: a.ev,
          O: a.s6,
          kind: c.MethodKind.Unary
        },
        setMcpServerPlacement: {
          name: "SetMcpServerPlacement",
          I: a.I,
          O: a.wC,
          kind: c.MethodKind.Unary
        },
        addMcpServer: {
          name: "AddMcpServer",
          I: a.wD,
          O: a.kj,
          kind: c.MethodKind.Unary
        },
        updateMcpServer: {
          name: "UpdateMcpServer",
          I: a.kp,
          O: a.ye,
          kind: c.MethodKind.Unary
        },
        deleteMcpServer: {
          name: "DeleteMcpServer",
          I: a.Qm,
          O: a.MC,
          kind: c.MethodKind.Unary
        },
        setMcpServerEnabled: {
          name: "SetMcpServerEnabled",
          I: a.Uj,
          O: a.kz,
          kind: c.MethodKind.Unary
        }
      }
    };
    var se = r(59844);
    const ne = "mcp_auth";
    function ie(e) {
      return {
        clientKey: e.serverIdentifier,
        providerIdentifier: e.serverName,
        ...(void 0 === e.plugin ? {} : {
          plugin: e.plugin
        }),
        ...(void 0 === e.marketplace ? {} : {
          marketplace: e.marketplace
        }),
        ...(void 0 === e.pluginId ? {} : {
          pluginId: e.pluginId
        }),
        ...(void 0 === e.marketplaceId ? {} : {
          marketplaceId: e.marketplaceId
        }),
        toolName: ne,
        name: (t = e.serverIdentifier, `${t}-${ne}`),
        description: "Authenticate this MCP server. Call it with empty arguments when the server reports needsAuth or a tool call fails with an authentication error, then retry the original request.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: !1
        }
      };
      var t;
    }
    function oe(e) {
      return e.toolName === ne;
    }
    const ae = "default",
      ce = {
        rows: new Map(),
        serverPlacedIdentifiers: new Set(),
        serverPlacedUrls: new Set()
      };
    function le(e) {
      if (void 0 !== e && 0 !== e.trim().length) return (0, h.Yl9)(e);
    }
    function ue(e) {
      switch (e) {
        case "connected":
        case "needsAuth":
        case "error":
        case "loading":
          return e;
        default:
          return "loading";
      }
    }
    function de(e) {
      if (void 0 !== e && 0 !== e.length) try {
        const t = JSON.parse(e);
        return null === t || "object" != typeof t || Array.isArray(t) ? void 0 : t;
      } catch {
        return;
      }
    }
    function he(e) {
      return void 0 === e || 0 === e.length ? void 0 : e;
    }
    function pe(e) {
      const t = function (e) {
          const t = he(e.plugin),
            r = he(e.marketplace),
            s = he(e.pluginDbId),
            n = he(e.marketplaceId);
          return {
            ...(void 0 === t ? {} : {
              plugin: t
            }),
            ...(void 0 === r ? {} : {
              marketplace: r
            }),
            ...(void 0 === s ? {} : {
              pluginId: s
            }),
            ...(void 0 === n ? {} : {
              marketplaceId: n
            })
          };
        }(e),
        r = function (e) {
          return he(e.displayName) ?? e.tools.find(e => e.providerIdentifier.length > 0)?.providerIdentifier ?? e.serverIdentifier;
        }(e),
        s = e.tools.map(s => function (e, t, r, s) {
          const n = r.toolName || r.name;
          return {
            clientKey: e.serverIdentifier,
            providerIdentifier: t,
            ...s,
            toolName: n,
            name: r.name || `${e.serverIdentifier}-${n}`,
            description: r.description || void 0,
            inputSchema: (0, ee.Hvh)(r),
            outputSchema: (0, ee.mku)(r.outputSchemaJson),
            annotations: de(r.annotationsJson)
          };
        }(e, r, s, t));
      return {
        serverIdentifier: e.serverIdentifier,
        rowServerIdentifier: e.rowServerIdentifier || e.serverIdentifier,
        serverName: r,
        accountLabel: e.accountLabel || ae,
        url: e.url,
        normalizedUrl: le(e.url),
        servedBy: e.servedBy,
        status: ue(e.status),
        tools: s,
        instructions: he(e.instructions),
        plugin: t
      };
    }
    function fe(e) {
      return "needsAuth" === e.status ? void 0 : e.instructions;
    }
    function me(e, t) {
      if (e.serverPlacedIdentifiers.has(t.identifier) || void 0 !== t.authStorageKey && e.serverPlacedIdentifiers.has(t.authStorageKey)) return !0;
      const r = le(t.url);
      return void 0 !== r && e.serverPlacedUrls.has(r);
    }
    function ge(e, t, r) {
      const s = e.rows.get(t);
      if (void 0 === s || s.status === r) return e;
      const n = new Map(e.rows);
      return n.set(t, {
        ...s,
        status: r,
        tools: "needsAuth" === r ? [] : s.tools
      }), {
        rows: n,
        serverPlacedIdentifiers: e.serverPlacedIdentifiers,
        serverPlacedUrls: e.serverPlacedUrls
      };
    }
    function ve(e, t) {
      if (void 0 === e.rows.get(t)) return e;
      const r = new Map(e.rows);
      r.delete(t);
      const s = new Set(),
        n = new Set();
      for (const e of r.values()) s.add(e.serverIdentifier), s.add(e.rowServerIdentifier), void 0 !== e.normalizedUrl && n.add(e.normalizedUrl);
      return {
        rows: r,
        serverPlacedIdentifiers: s,
        serverPlacedUrls: n
      };
    }
    function we(e) {
      switch (e) {
        case "connected":
          return "connected";
        case "needsAuth":
          return "needsAuth";
        case "error":
          return "error";
        case "loading":
          return "initializing";
      }
    }
    function Se(e) {
      const t = [...e.serverPlacedIdentifiers].sort(),
        r = [...e.serverPlacedUrls].sort();
      return `${t.join("\0")}|${r.join("\0")}`;
    }
    class ye {
      constructor(e, t) {
        this.row = e, this.callTool_ = t, this.config = void 0, this.serverName = e.serverName, this.plugin = e.plugin.plugin, this.marketplace = e.plugin.marketplace, this.pluginId = e.plugin.pluginId, this.marketplaceId = e.plugin.marketplaceId;
      }
      async getTools(e) {
        return this.row.tools.map(e => ({
          name: e.toolName,
          description: e.description,
          inputSchema: e.inputSchema,
          outputSchema: e.outputSchema,
          title: e.title,
          annotations: e.annotations,
          _meta: e._meta
        }));
      }
      callTool(e, t, r, s, n) {
        const o = this.row.tools.find(e => e.toolName === t || e.name === t);
        return void 0 === o ? Promise.reject(new i.U$(t, this.row.tools.map(e => e.toolName))) : this.callTool_(e, this.row, o.name, r, s, n);
      }
      async getInstructions(e) {
        return fe(this.row);
      }
      async getState(e) {
        switch (this.row.status) {
          case "connected":
            return {
              kind: "ready"
            };
          case "needsAuth":
            return {
              kind: "requires_authentication",
              url: "",
              callback: async () => {}
            };
          case "error":
            return {
              kind: "error"
            };
          case "loading":
            return {
              kind: "loading"
            };
        }
      }
      async listResources(e) {
        return {
          resources: []
        };
      }
      async readResource(e, t) {
        throw new Error(`Resource ${t.uri} is unavailable: server-placed MCP server "${this.row.serverIdentifier}" exposes tools only`);
      }
      async listPrompts(e) {
        return [];
      }
      async getPrompt(e, t, r) {
        throw new Error(`Prompt ${t} is unavailable: server-placed MCP server "${this.row.serverIdentifier}" exposes tools only`);
      }
    }
    class Ie {
      constructor(e, t) {
        this.message = t, this.config = void 0, this.serverName = e;
      }
      async getTools(e) {
        return [];
      }
      async callTool() {
        throw new Error(this.message);
      }
      async getInstructions(e) {}
      async getState(e) {
        return {
          kind: "error",
          message: this.message
        };
      }
      async listResources(e) {
        return {
          resources: []
        };
      }
      async readResource() {
        throw new Error(this.message);
      }
      async listPrompts(e) {
        return [];
      }
      async getPrompt() {
        throw new Error(this.message);
      }
    }
    const Ce = (0, n.h)("placement-routing-mcp");
    function Ee(e) {
      return JSON.stringify([e.status, e.instructions ?? null, [e.plugin.plugin ?? null, e.plugin.marketplace ?? null, e.plugin.pluginId ?? null, e.plugin.marketplaceId ?? null], e.tools.map(e => [e.name, e.toolName, e.providerIdentifier, e.title ?? null, e.description ?? null, e.inputSchema ?? null, e.outputSchema ?? null, e.annotations ?? null])]);
    }