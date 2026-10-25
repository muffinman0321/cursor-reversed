const L3 = /\(HTTP (\d{3})\)|\bHTTP\s+(\d{3})\b|\bstatus(?:_?code|\s+code)?"?\s*[:=\s]\s*"?(\d{3})\b|"code"\s*:\s*(\d{3})\b|\bAPI(?: error)?:?\s+(\d{3})\b|:\s(\d{3}):\s|:\s(\d{3})\s[{[]|\breturned (\d{3})\b|\bfailed \((\d{3})\)|\((\d{3})\):|https?:\/\/\S+:\s(\d{3})\s/i,
        U3 = /\((\d{3})(?: [A-Z][a-z]+)+\)/,
        B3 = new Map([[400, "invalid_argument"], [422, "invalid_argument"], [401, "unauthorized"], [402, "plan_limit"], [403, "forbidden"], [404, "not_found"], [410, "not_found"], [408, "timeout"], [504, "timeout"], [409, "conflict"], [413, "too_large"], [429, "rate_limited"]]),
        $3 = /"error"\s*:\s*"(scm_[a-z_]+)"/,
        q3 = new Map([[OQ.cK.notConnected, "not_connected"], [OQ.cK.tokenUnavailable, "server_error"], [OQ.cK.tokenRejected, "unauthorized"], [OQ.cK.repoNotAccessible, "forbidden"], [OQ.cK.orgBlocked, "forbidden"]]),
        j3 = [[/timed out|timeout|deadline exceeded|DEADLINE_EXCEEDED/i, "timeout"], [/rate.?limit|too many requests|\bquotas?\b|RESOURCE_EXHAUSTED/i, "rate_limited"], [/requires authentication|unauthenticated|unauthorized|invalid_grant|invalid (?:credentials|token)|token (?:has )?expired/i, "unauthorized"], [/permission denied|PERMISSION_DENIED|forbidden|insufficient (?:permission|scope)|access denied/i, "forbidden"], [/not found|NOT_FOUND|does not exist|no such/i, "not_found"], [/invalid argument|INVALID_ARGUMENT|invalid param|invalid value|bad request|failed precondition|FAILED_PRECONDITION|validation|MCP error -32602/i, "invalid_argument"], [/already exists|ALREADY_EXISTS|conflict/i, "conflict"], [/ECONNRESET|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|socket hang up|fetch failed|network error/i, "network"], [/internal (?:server )?error|service unavailable|bad gateway|backend error|MCP error -32603/i, "server_error"], [/\bINTERNAL\b|\bUNAVAILABLE\b/, "server_error"], [/interactive form has been shown|wait (?:silently )?for the user/i, "awaiting_user"], [/deadline ?exceeded/i, "timeout"], [/usage (?:hard )?limit|task limit|billing period|\bpaid\b|your (?:current )?plan|daily \w+ limit|insufficient plan|requires an? \w+ (?:subscription|plan)|upgrade (?:your plan|to continue)|\bcredits\b|\bupgrade\b|\bfree plan\b|record limits|NO_SUBSCRIPTION|plan does not include|subscription (?:is )?(?:not active|has expired|required)|free[ _]team/i, "plan_limit"], [/too many (?:concurrent )?(?:\w+ )?requests|REQUEST_LIMIT_EXCEEDED|\bcalls? limit/i, "rate_limited"], [/\bnot connected\b|not authenticated|\bRun `[^`]{1,80}login|log ?in first|please (?:re-?)?log ?in|not[ _]linked|no \w+ account linked|connect your \w+|not configured|\bto configure\b|no valid \w+ session/i, "not_connected"], [/not authori[sz]ed|authentication error|(?:authentication|auth|login|log-in|sign[- ]?in) (?:is )?required|requires (?:a )?(?:login|sign[- ]?in)|invalid \w+ credentials|token\b.{0,20}expired|refresh race|INVALID_AUTH|re-login|needs reconnecting|re-?authenticate|authentication is stale/i, "unauthorized"], [/(?:does not|do not|don't|doesn't) have (?:permission|access)|not accessible|\bsso_required\b|\b(?:needs|need access to additional|granted it|enable the|lacks?|lacking|without (?:a|the)|approve its|additional|admin|team) permissions?\b|\bthe permission '|permissions? "[^"]{1,80}" is needed|insufficient rights|no_permission|not allowed|(?<![a-z])restricted(?![a-z])|excluded_channel|grant \w+ access|PermissionDenied|not a member|not_in_channel|not included in the authorization|disallowed|disapproved|prohibited|privacy reasons|not permitted|must join|no access|allowlist|\bblock(?:ed|s)\b|(?:not|isn't) (?:explicitly )?granted/i, "forbidden"], [/multiple (?:\w+ ){0,2}(?:accounts|workspaces|organizations|stores|projects)|no workspace selected|specify which/i, "needs_selection"], [/too[ _]large|size limit|-byte \w+ limit|exceeded maximum size|page_limit_exceeded/i, "too_large"], [/is not available here|no callable tools|failed during live tool discovery|\bspawn \S+ ENOENT|superseded by|MCP server connection failed|Transport channel closed|client initialization error/i, "server_unavailable"], [/service (?:is )?(?:currently )?unavailable|temporarily unavailable|an error occurred\. please try again later|did not return structured content|non-JSON response|server error|try again later|right now\. please try again|unknown error|not accepting connections|unavailable|cannot read propert|bad response|crashed|is not defined|could not be satisfied|provider_failure/i, "server_error"], [/not[ _](?:yet )?supported|unsupported|(?:can't|cannot) extract|no stored bytes|(?:does not|doesn't|do not|don't) support|no rendered export|not implemented|not enabled|\bis not available\b|cannot be read as text|\bis binary\b|can't combine|cannot combine|only supports|are supported for/i, "unsupported"], [/still processing|not ready|isn't ready|try again (?:shortly|in)|being processed|\bpreparing\b/i, "not_ready"], [/GraphQL errors|MALFORMED_QUERY|SYNTAX_ERROR|ZodError|invalid_type|invalid_union|unrecognized_keys/i, "invalid_argument"], [/doesn't exist|could not find|(?:could|cannot|can't) (?:not )?be found|found no \w+|\bno (?:\S+ ){0,4}(?:was )?found|\bno matching\b|\bno \w+ (?:or \w+ )?exists|has been deleted|no longer (?:active|exists|available)/i, "not_found"], [/\binvalid(?:\b|_)|\brequired\b|\brequires\b|\bmissing(?:\b|_)|\b(?:not|isn't) (?:a )?valid\b|doesn't have any|too (?:high|low|long|short|few)\b|filter_error|cannot index|\bunknown\b|\bcannot be \w+|does not refer to|\bmaximum\b|\bmust (?:be|not|have)\b|\bexpected\b|\bunexpected\b|unrecognized|malformed|\bsyntax\b|\bparsing\b|(?:failed|unable|could not) to parse|could not be parsed|parse error|precondition|maximum allowed|\bminimum\b|too many \w+|too deeply nested|cannot (?:contain|be matched|be used)|\bparse \w+(?: \w+)? arguments|cannot be empty|non-empty|not one of|does not match|not between|did not validate|did not match|validating|bad_request|\bno_text\b|not a draft|wrong format|\bat (?:most|least)\b|\bprovide\b|don't set|cannot insert|aggregate function|\bERROR:\s+\d{5}\b/i, "invalid_argument"], [/waiting for Auto-review approval/i, "awaiting_user"], [/error occur?red while classifying this action|Auto-review (?:could not|rejected)/i, "rejected"], [/client-not-enrolled/i, "unauthorized"], [/new user turn before this tool result/i, "cancelled"], [/query handler is not initialized|\bsession (?:closed|was reset)\b|session reinitialization|Execution context was destroyed|Execution lost/i, "server_unavailable"], [/first-token stall/i, "timeout"], [/no saved credential is being filled|box browser is locked/i, "not_ready"], [/only available in the Cursor desktop IDE/i, "unsupported"], [/Error POSTing to endpoint:\s*$|^\W*Native tool execution failed\W*$/i, "no_detail"], [/\bcancell?ed\b|\bterminated\b/i, "cancelled"], [/name_taken|already running|\bis in use\b|\bABORTED\b|fast forward/i, "conflict"], [/bad handshake|connection closed|socket disconnected|\bTLS\b/i, "network"], [/(?:failed to|couldn't|could not) (?:get|retrieve|fetch|load|resolve|locate|execute)\b|request failed/i, "server_error"], [/no further details|\bgeneral error\b|"error":\s*""/i, "no_detail"], [/page changed after review|Browser is already in use|Frame has been detached/i, "conflict"], [/could not attach to Chrome|\battach_blocked\b|Protocol session closed|(?:page, context or browser|Browser) has been closed/i, "server_unavailable"], [/strict mode violation|No file chooser is open|related modal state|does not handle the modal state|Element is (?:not visible|outside of the viewport)|did not change its state/i, "invalid_argument"], [/\bnet::ERR_[A-Z_]+/, "network"], [/turn budget exceeded/i, "timeout"], [/\bProtocol error \(/, "server_error"], [/has unresolved variables/i, "not_connected"], [/\bis not of type\b/i, "invalid_argument"], [/\bis deleted\b|ENTITY_IS_DELETED/i, "not_found"]],
        J3 = /^\s*\{\s*"error"\s*:\s*\{\s*"code"\s*:\s*"([a-z_]+)"/,
        z3 = new Map([["invalid_input", "invalid_argument"], ["job_failed", "invalid_argument"], ["policy_denied", "forbidden"], ["page_changed", "conflict"], ["limit_exceeded", "too_large"], ["timed_out", "timeout"], ["cancelled", "cancelled"], ["disconnected", "network"], ["protocol_violation", "server_error"], ["worker_failed", "server_error"], ["runtime_unavailable", "server_unavailable"], ["launch_failed", "server_unavailable"], ["tool_unavailable", "server_unavailable"]]),
        H3 = /\b(?:failed|rejected the tool call) \(([A-Za-z]+)\)/,
        W3 = new Map([["Canceled", "cancelled"], ["InvalidArgument", "invalid_argument"], ["DeadlineExceeded", "timeout"], ["NotFound", "not_found"], ["AlreadyExists", "conflict"], ["PermissionDenied", "forbidden"], ["ResourceExhausted", "rate_limited"], ["FailedPrecondition", "invalid_argument"], ["Aborted", "conflict"], ["OutOfRange", "invalid_argument"], ["Unimplemented", "unsupported"], ["Internal", "server_error"], ["Unavailable", "server_unavailable"], ["DataLoss", "server_error"], ["Unauthenticated", "unauthorized"]]);
      function G3(e, t) {
        const r = e.exec(t);
        if (null != r) return function (e) {
          if (void 0 === e) return;
          const t = Number(e);
          return t >= 400 && t <= 599 ? t : void 0;
        }(r.slice(1).find(e => void 0 !== e));
      }
      function Y3(e, t, r) {
        const n = t.exec(e)?.[1];
        return void 0 === n ? void 0 : r.get(n);
      }
      const V3 = /^\W*(?:HTTP MCP tool execution failed|(?:tool )?(?:execution )?error|failed|an (?:unknown )?error (?:has )?occurred(?: invoking \S+)?|error executing tool \S+)?\W*$/i,
        K3 = /Structured content does not match the tool's output schema/;
      const Z3 = /[\w.+-]+(@[\w-]+(?:\.[\w-]+)+)?/g;
      function X3(e) {
        const t = e.replace(Z3, (e, t) => void 0 === t ? e : "<email>").replace(/\bBearer\s+\S+|\b(?:access_token|refresh_token|api[_-]?key|token|key)=\S+/gi, "<secret>").replace(/\s+/g, " ").trim();
        if (0 !== t.length) return t.length > 512 ? `${t.slice(0, 512)}…` : t;
      }
      function Q3(e) {
        const t = function (e) {
          if (void 0 !== e && Number.isInteger(e)) return e >= 100 && e <= 599 ? e : void 0;
        }(e.httpStatus) ?? (r = e.text, G3(L3, r) ?? G3(U3, r));
        var r;
        const n = (void 0 === t ? void 0 : function (e) {
            const t = B3.get(e);
            return void 0 !== t ? t : e >= 500 ? "server_error" : e >= 400 ? "client_error" : void 0;
          }(t)) ?? function (e) {
            if (V3.test(e)) return "no_detail";
            if (K3.test(e)) return "server_error";
            const t = Y3(e, $3, q3);
            if (void 0 !== t) return t;
            for (const [t, r] of j3) if (t.test(e)) return r;
            return Y3(e, J3, z3) ?? Y3(e, H3, W3) ?? "other";
          }(e.text),
          o = X3(e.text);
        return {
          ...(void 0 === t ? {} : {
            status: t
          }),
          reason: n,
          ...(void 0 === o ? {} : {
            privacyGatedMessage: o
          })
        };
      }
      function e4({
        loggedToolName: e,
        error: t,
        errorChainMessages: r,
        renderedMessage: n
      }) {
        if ("mcp" !== e) return {};
        if (o4(t)) return {
          mcpErrorReason: "rejected"
        };
        const o = (r.length > 0 ? r : ["string" == typeof n ? n : ""]).map(e => Q3({
            text: e
          })),
          s = o.find(e => {
            return "other" !== (t = e.reason) && "no_detail" !== t;
            var t;
          }) ?? o[0];
        return void 0 === s ? {} : {
          mcpErrorReason: s.reason,
          ...(void 0 === s.status ? {} : {
            mcpErrorStatus: s.status
          })
        };
      }
      function t4(e) {
        return void 0 === e ? {} : {
          errorReason: e.reason,
          ...(void 0 === e.status ? {} : {
            errorStatus: e.status
          }),
          ...(void 0 === e.providerErrorCode ? {} : {
            providerErrorCode: e.providerErrorCode
          })
        };
      }
      function r4(e) {
        let t = e;
        if ("string" == typeof e) try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        return "object" != typeof t || null === t || Array.isArray(t) ? void 0 : t;
      }
      const n4 = /^Custom instructions for the ".*" connector \(always follow them when using this tool\):/;
      function o4(e) {
        return e instanceof UY && (void 0 === e.classification || e.classification === cY.USER_REJECTED);
      }
      function s4(e) {
        const t = e instanceof Error ? e.message : String(e);
        if (o4(e)) {
          const e = X3(t);
          return {
            reason: "rejected",
            ...(void 0 === e ? {} : {
              privacyGatedMessage: e
            })
          };
        }
        const r = "object" == typeof e && null !== e && "code" in e ? e.code : void 0;
        return Q3({
          text: t,
          ...("number" == typeof r ? {
            httpStatus: r
          } : {})
        });
      }
      function i4(e) {
        switch (e.result.case) {
          case "error":
            {
              const {
                  error: t,
                  httpStatus: r,
                  needsAuth: n
                } = e.result.value,
                o = Q3({
                  text: t,
                  ...(void 0 === r ? {} : {
                    httpStatus: r
                  })
                });
              return !0 === n ? {
                ...o,
                reason: "unauthorized"
              } : o;
            }
          case "success":
            {
              if (!e.result.value.isError) return;
              const t = Q3({
                  text: e.result.value.content.flatMap(e => "text" === e.content.case ? [e.content.value.text] : []).filter(e => !n4.test(e)).join("\n")
                }),
                r = function (e) {
                  for (const t of e) {
                    if ("text" !== t.content.case) continue;
                    const e = r4(t.content.value.text);
                    if ("provider_http_error" !== e?.error) continue;
                    const r = r4(r4(e.body)?.error)?.code;
                    return "string" == typeof r && r.length > 0 ? r.slice(0, 64) : void 0;
                  }
                }(e.result.value.content);
              return void 0 === r ? t : {
                ...t,
                providerErrorCode: r
              };
            }
          case "rejected":
            return {
              reason: "rejected"
            };
          case "permissionDenied":
            return {
              reason: "forbidden"
            };
          case "toolNotFound":
          case "serverNotFound":
            return {
              reason: "not_found"
            };
          case "approved":
          case void 0:
            return;
          default:
            return e.result;
        }
      }
      const a4 = /MCP error\s*(-\d+):/i,
        l4 = /Server ".*" not found/i,
        c4 = ["requires authentication", "invalid refresh token", "invalid_grant", "unauthorized", "authentication failed", "oauth token exchange failed", "oauth token refresh failed", "authentication timed out", "authentication required", "not authenticated", "bad credentials", "credential error", "invalid_token", "invalid token", "token is expired", "token was revoked"];
      function u4(e) {
        return l4.test(e);
      }
      const d4 = ["connection closed", "econnrefused", "econnreset", "enotfound", "ehostunreach", "enetunreach", "epipe", "enoent", "no local mcp resource executor is configured", "unsupported operation:", "unsupported exec:", "unsupported cursor exec request", "did not advertise", "failed to reinitialize mcp session", "not available through this gateway"],
        p4 = ["connection timed out after", "etimedout"];
      const h4 = "(?:\"[^\"]+\"|'[^']+'|`[^`]+`|(?!(?:arguments?|parameters?|params?|fields?|inputs?|schema|propert(?:y|ies)|names?|values?|options?)(?![a-z0-9_.:/-]))[a-z0-9_.:/-]+)",
        m4 = [new RegExp(`(?:^|:\\s*)tool\\s+${h4}\\s+(?:was\\s+)?not found\\b`, "i"), new RegExp(`(?:^|:\\s*)unknown tool(?:\\s*:\\s*|\\s+)${h4}`, "i"), new RegExp(`(?:^|:\\s*)tool\\s+${h4}\\s+(?:does not|doesn't) exist\\b`, "i"), /(?:^|:\s*)no such tool\b/i, /method not found:\s*tools\/call/i];
      function f4(e) {
        return m4.some(t => t.test(e));
      }
      function g4(e) {
        if (function (e) {
          const t = e.toLowerCase();
          return c4.some(e => t.includes(e)) || /\b401\b/.test(t);
        }(e)) return cY.MCP_AUTH_ERROR;
        const t = function (e) {
          const t = e.match(a4);
          if (!t) return;
          const r = Number.parseInt(t[1], 10);
          return Number.isNaN(r) ? void 0 : r;
        }(e);
        switch (t) {
          case -32700:
          case -32600:
            return cY.INVALID_ARGS;
          case -32602:
            return f4(e) ? cY.UNEXPECTED_ENVIRONMENT : cY.INVALID_ARGS;
          case -32601:
            return cY.UNEXPECTED_ENVIRONMENT;
          case -32001:
            return cY.TIMEOUT;
        }
        return function (e) {
          const t = e.toLowerCase();
          return p4.some(e => t.includes(e));
        }(e) ? cY.TIMEOUT : function (e) {
          const t = e.toLowerCase();
          return d4.some(e => t.includes(e));
        }(e) ? cY.UNEXPECTED_ENVIRONMENT : void 0 !== t ? cY.OTHER_ERROR : void 0;
      }
      const y4 = (0, dt.h)("@anysphere/agent:mcp-output-spill");
      function v4(e) {
        return void 0 === e || 0 === e.length ? void 0 : e;
      }
      async function w4({
        ctx: e,
        result: t,
        resourceAccessor: r,
        projectDir: n,
        osPlatform: o,
        toolCallId: s
      }) {
        if ("success" !== t.result.case) return t;
        const i = v4(n);
        let a = !1,
          l = "write_failed";
        const c = await oG({
          contentItems: t.result.value.content,
          thresholdBytes: 4e4,
          write: async t => {
            if (a = !0, void 0 !== i) try {
              return await sG(e, r.get(GW.Lnu), {
                content: t,
                projectDir: i,
                osPlatform: o,
                toolCallId: s
              });
            } catch {
              return;
            } else l = "no_project_dir";
          }
        });
        if (!a) return t;
        if (void 0 !== c) {
          l0(e, "spilled");
          const r = t.clone();
          return "success" === r.result.case && (r.result.value.content = c), r;
        }
        l0(e, l);
        const u = t.clone();
        return "success" === u.result.case && (u.result.value.content = function (e) {
          const t = e.filter(e => "text" === e.content.case && void 0 === e.content.value.outputLocation).map(e => "text" === e.content.case ? e.content.value.text : "").join("\n\n"),
            r = [];
          let n = !1;
          for (const o of e) {
            "text" === o.content.case && void 0 === o.content.value.outputLocation ? n || (r.push(new VC._Z({
              content: {
                case: "text",
                value: new VC.zN({
                  text: b4(t)
                })
              }
            })), n = !0) : r.push(o);
          }
          return r;
        }(u.result.value.content)), u;
      }
      function b4(e) {
        const t = `\n\n[Output truncated: the full MCP tool output was ${Buffer.byteLength(e, "utf8")} bytes, which exceeds the inline limit of 40000 bytes, and could not be written to a file. The remainder was discarded; do not retry the same call expecting the full output.]`,
          r = function (e, t) {
            const r = Buffer.from(e, "utf8");
            if (r.byteLength <= t) return e;
            const n = new TextDecoder("utf-8", {
              fatal: !1
            }).decode(r.subarray(0, t));
            return n.endsWith("�") ? n.slice(0, -1) : n;
          }(e, 4e4 - Buffer.byteLength(t, "utf8"));
        return r + t;
      }
      function _4(e) {
        return new FY(cY.INVALID_ARGS, {
          error: e,
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e
        });
      }
      function S4(e, t) {
        return _4(`"${GW.Eyz}" arguments are only supported for external MCP tools, and ${e} is a first-party tool (got ${t.map(e => `"${GW.Eyz}${e}"`).join(", ")}). Pass the file path if the tool accepts one, or read the file and pass its contents.`);
      }
      const x4 = {
        approvalRetryParametersSchema: ys.Ik({
          requestSmartModeApproval: ys.zM().optional(),
          smartModeBlockReason: ys.Yj().optional()
        }),
        offersApprovalRetryParameters: !1,
        review: async () => ({
          approval: void 0,
          skipApproval: !1
        }),
        cancelApproval: async () => {}
      };
      var k4 = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        T4 = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const E4 = (0, dt.h)("tools/mcp");
      class C4 extends FY {
        constructor(e) {
          const t = e.isReadonly ? SY : `Permission denied: ${e.error}`,
            r = void 0 !== e.extraReminder && e.extraReminder.length > 0 ? `\n${e.extraReminder}` : "";
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: e.error,
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: `${t}${r}`
          }), this.error = e.error, this.isReadonly = e.isReadonly, this.extraReminder = e.extraReminder;
        }
      }
      function I4(e) {
        const t = e.extraReminder,
          r = void 0 !== t && t.length > 0 ? `${e.error}\n${t}` : e.error;
        return new HI.QN({
          result: {
            case: "permissionDenied",
            value: new VC.HQ({
              error: r,
              isReadonly: e.isReadonly
            })
          }
        });
      }
      C4.telemetryName = "McpPermissionDeniedError";
      const A4 = "The MCP server rejected these arguments as invalid. Before retrying, inspect this MCP tool's input schema/tool definition and rebuild the arguments from that schema.";
      class P4 extends FY {
        constructor() {
          super(...arguments), this.hideFromClientToolCall = !0;
        }
      }
      P4.telemetryName = "DynamicToolExecutionError";
      class M4 extends FY {
        constructor(e, t) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: `MCP server does not exist: ${e}`,
            clientVisibleErrorMessage: `MCP server does not exist: ${e}`,
            modelVisibleErrorMessage: `MCP server does not exist: ${e}. ${t}`
          }), this.serverIdentifier = e, this.readServerDefReminder = t;
        }
      }
      M4.telemetryName = "McpServerDoesNotExistError";
      class R4 extends FY {
        constructor(e, t, r) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: `MCP tool does not exist: server=${e}, tool=${t}`,
            clientVisibleErrorMessage: `MCP tool does not exist: ${t}`,
            modelVisibleErrorMessage: "unused"
          }), this.serverIdentifier = e, this.toolName = t, this.readToolDefReminder = r;
        }
      }
      R4.telemetryName = "McpToolDoesNotExistError";
      class O4 extends FY {
        constructor(e) {
          const t = void 0 !== e.extraReminder && e.extraReminder.length > 0 ? `\n${e.extraReminder}` : "";
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: e.errorMessage,
            clientVisibleErrorMessage: e.errorMessage,
            modelVisibleErrorMessage: `${e.errorMessage}${t}`
          });
        }
      }
      O4.telemetryName = "McpExecToolNotFoundError";
      const D4 = new Set(["cursor-app-control", "cursor-browser-extension", "cursor-dev-control", "cursor-ide-browser"]);
      function N4(e) {
        return void 0 !== e && D4.has(e) ? "built-in" : "external";
      }
      function F4(e) {
        const t = e.incomingTools.find(e => e.toolName === D3);
        return void 0 === t || e.previousTools.some(e => e.toolName === D3) ? e.previousTools : [...e.previousTools, t];
      }
      function L4(e) {
        if (e.incomingTools.some(e => e.toolName === D3)) return [...e.incomingTools];
        const t = e.previousTools.find(e => e.toolName === D3);
        return void 0 === t ? [...e.incomingTools] : [...e.incomingTools, t];
      }
      class U4 extends FY {
        constructor(e, t, r = cY.OTHER_ERROR) {
          const n = e instanceof Error ? e.message : String(e);
          super(r, {
            error: `Error in call_mcp_tool: ${n} without reading the tool definition`,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: e instanceof FY ? e.modelVisibleErrorMessage : n,
            systemReminders: [t]
          }), this.error = e, this.readToolDefReminder = t;
        }
      }
      U4.telemetryName = "McpWithoutReadToolDefinitionError";
      class B4 extends FY {
        constructor(e, t) {
          const r = e instanceof FY ? e.modelVisibleErrorMessage : e.message;
          super(cY.INVALID_ARGS, {
            error: e.message,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: r,
            systemReminders: [t]
          });
        }
      }
      B4.telemetryName = "McpInvalidArgsToolDefinitionReminderError";
      class $4 extends FY {
        constructor(e) {
          super(cY.INVALID_ARGS, {
            error: e,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: e
          });
        }
      }
      $4.telemetryName = "McpMissingRequiredArgumentsError";
      class q4 extends FY {
        constructor(e) {
          const t = void 0 !== e.freshInputSchemaJson && e.freshInputSchemaJson.length > 0,
            r = t ? `\nFresh input schema:\n${e.freshInputSchemaJson}` : "",
            n = t ? "Rebuild the arguments from this schema before retrying." : "Rediscover the tool schema and rebuild the arguments.",
            o = void 0 !== e.extraReminder && e.extraReminder.length > 0 ? `\n${e.extraReminder}` : "",
            s = `The input schema for tool ${e.toolName} changed after a catalog refresh.${r}\n${n}`;
          super(cY.INVALID_ARGS, {
            error: s,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: `${s}${o}`
          });
        }
      }
      q4.telemetryName = "McpToolDefinitionChangedError";
      class j4 extends FY {
        constructor(e, t) {
          const r = e instanceof FY ? e.classification : g4(e.message) ?? cY.OTHER_ERROR,
            n = void 0 !== t && t.length > 0 ? `\n${t}` : "",
            o = `${e.message} The tool list could not be re-read, so it is unknown whether this tool still exists. Retry discovery shortly rather than repeating this call.`;
          super(r, {
            error: o,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: `${o}${n}`
          });
        }
      }
      function J4(e) {
        return e instanceof FY ? e.classification : cY.OTHER_ERROR;
      }
      function z4(e, t) {
        return t4((void 0 === e ? void 0 : i4(e)) ?? s4(t));
      }
      function H4(e) {
        return e.mcpFileSystemOptions?.enabled ? "Read the MCP server descriptor files to discover available servers." : void 0 !== e.getMcpToolsToolName && e.getMcpToolsToolName.length > 0 ? `Use ${e.getMcpToolsToolName} to discover available servers.` : "Discover available servers and retry.";
      }
      function W4(e) {
        if (e.mcpFileSystemOptions?.enabled) {
          const t = `${e.mcpFileSystemOptions.workspaceProjectDir}/mcps`;
          return `Tool ${e.toolName} was not found. The list of all available MCP servers are included in ${t}. Please list and read the relevant MCP servers carefully before using call_mcp_tool again.`;
        }
        return void 0 !== e.getMcpToolsToolName && e.getMcpToolsToolName.length > 0 ? `Tool ${e.toolName} was not found. Use ${e.getMcpToolsToolName} to discover available servers and their tools.` : `Tool ${e.toolName} was not found.`;
      }
      j4.telemetryName = "McpCatalogRefreshFailedError";
      const G4 = new WeakMap();
      function Y4(e) {
        return null !== e && "object" == typeof e && "turns" in e && Array.isArray(e.turns) ? e.turns.length : 0;
      }
      function V4(e) {
        if (null === e || "object" != typeof e) return;
        const t = G4.get(e);
        if (void 0 === t || t.turnCount !== Y4(e) || 0 === t.servers.size) return;
        const r = [...t.servers],
          n = r.map(e => `"${e}"`).join(", ");
        return `<system_reminder>\nThe tool list for ${1 === r.length ? `server ${n}` : `servers ${n}`} changed earlier in this turn. Use the refreshed catalog for subsequent MCP calls.\n</system_reminder>`;
      }
      function K4(e, t) {
        const r = V4(t.stateHandler);
        !function (e, t) {
          if (!(e instanceof O4 || e instanceof j4 || e instanceof q4) && f4(e.message)) throw new O4({
            errorMessage: W4(t),
            extraReminder: t.extraReminder
          });
        }(e, {
          toolName: t.toolName,
          getMcpToolsToolName: t.getMcpToolsToolName,
          mcpFileSystemOptions: t.mcpFileSystemOptions,
          extraReminder: r
        });
        const n = (o = e, void 0 === (s = r) || 0 === s.length ? o : o instanceof FY ? new FY(o.classification, {
          error: o.message,
          clientVisibleErrorMessage: o.clientVisibleErrorMessage,
          modelVisibleErrorMessage: `${o.modelVisibleErrorMessage}\n${s}`
        }) : o instanceof DY ? o : new FY(cY.OTHER_ERROR, {
          error: o.message,
          clientVisibleErrorMessage: o.message,
          modelVisibleErrorMessage: `${o.message}\n${s}`
        }));
        var o, s;
        if (void 0 !== t.readToolDefReminder) throw new U4(n, t.readToolDefReminder, J4(e));
        if (void 0 !== t.invalidArgsToolDefReminder && function (e) {
          return !(e instanceof j4 || e instanceof q4) && J4(e) === cY.INVALID_ARGS;
        }(e)) throw new B4(n, t.invalidArgsToolDefReminder);
        throw n;
      }
      function Z4(e, t) {
        if (void 0 === e) return;
        const r = V4(t.stateHandler);
        switch (e.outcome !== VC.tX.CHANGED && e.outcome !== VC.tX.REMOVED || function (e, t) {
          if (null === e || "object" != typeof e) return;
          if (void 0 === t || 0 === t.length) return;
          const r = Y4(e);
          let n = G4.get(e);
          void 0 !== n && n.turnCount === r || (n = {
            turnCount: r,
            servers: new Set()
          }, G4.set(e, n)), n.servers.add(t);
        }(t.stateHandler, t.server), e.outcome) {
          case VC.tX.CHANGED:
            throw new q4({
              toolName: t.toolName,
              freshInputSchemaJson: e.freshInputSchemaJson,
              extraReminder: r
            });
          case VC.tX.REMOVED:
            {
              const o = (t.notFoundMessage ?? W4({
                toolName: t.toolName
              })) + (0 === (n = e.availableTools).length ? " The catalog was refreshed; no tools are currently available." : ` The catalog was refreshed; the current tools are: ${n.join(", ")}.`);
              throw new O4({
                errorMessage: o,
                extraReminder: r
              });
            }
          case VC.tX.REFRESH_FAILED:
            throw new j4(t.sourceError, r);
          case VC.tX.UNCHANGED:
          case VC.tX.UNSPECIFIED:
            return;
          default:
            e.outcome;
        }
        var n;
      }
      function X4(e, t) {
        const r = g4(e);
        return void 0 !== r && r !== cY.OTHER_ERROR ? new FY(r, {
          error: e,
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e
        }) : new Error(e, {
          cause: t
        });
      }
      function Q4(e) {
        return new X.Dm_({
          tool: {
            case: "mcpToolCall",
            value: e
          }
        });
      }
      function e5(e) {
        return new X.Dm_({
          tool: {
            case: "mcpAuthToolCall",
            value: e
          }
        });
      }
      function t5(e) {
        return e.providerIdentifier === GW.iKs;
      }
      function r5(e, t) {
        const r = e.map(e => {
          const t = "string" == typeof e.description && e.description.length > 0 ? e.description : "(no description provided)";
          return `- ${e.toolName}: ${t}`;
        }).join("\n");
        return `User-defined tools for this session. ${t ? `Discover tool schemas with \`${t.discoveryToolName}\`, then invoke via \`${t.invocationToolName}\` with ${t.useDynamicToolNamespaces ? "namespace" : "server"} "${GW.iKs}".` : `Discover tool schemas via MCP meta-tool discovery for server "${GW.iKs}", then invoke via the MCP invocation meta-tool with that server.`}\n\nAvailable tools:\n${r}`;
      }
      function n5(e, t, r) {
        if (!t.some(t5)) return e;
        return o5(!0 === e?.enabled ? e : new yC.U_({
          enabled: !0,
          mcpDescriptors: e?.mcpDescriptors ?? []
        }), t, r);
      }
      function o5(e, t, r) {
        const n = t.filter(t5);
        if (0 === n.length || !0 !== e?.enabled) return e;
        const o = e.mcpDescriptors ?? [],
          s = function (e, t) {
            const r = e.map(e => new yC.E$({
              toolName: e.toolName,
              description: e.description,
              inputSchema: void 0 !== e.inputSchema ? M.Value.fromJson(e.inputSchema) : void 0
            }));
            return new yC.UC({
              serverIdentifier: GW.iKs,
              serverName: GW.iKs,
              serverUseInstructions: r5(e, t),
              tools: r
            });
          }(n, r),
          i = o.filter(e => e.serverIdentifier !== GW.iKs);
        return new yC.U_({
          enabled: !0,
          mcpDescriptors: [...i, s]
        });
      }
      function s5(e) {
        const t = void 0 !== e.inputSchema ? JSON.stringify(e.inputSchema) : void 0;
        return new yC.E$({
          toolName: e.toolName,
          description: e.description,
          inputSchema: void 0 !== e.inputSchema ? M.Value.fromJson(e.inputSchema) : void 0,
          inputSchemaJson: t,
          annotationsJson: void 0 !== e.annotations ? JSON.stringify(e.annotations) : void 0
        });
      }