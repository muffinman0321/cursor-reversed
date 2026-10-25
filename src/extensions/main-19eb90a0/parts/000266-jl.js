function jl({
        value: e,
        schema: t,
        options: r
      }) {
        if (void 0 === e || void 0 === r.wrapScalarArrayValues) return {
          value: e,
          wrapped: []
        };
        const n = function (e, t) {
          const r = Wl(t);
          return Object.entries(e).filter(([e, t]) => {
            if (!Object.hasOwn(r, e) || Array.isArray(t)) return !1;
            const n = r[e];
            return !$l(n, t) && void 0 !== Ll(n, t);
          }).map(([e]) => e);
        }(e, t);
        if (0 === n.length || !r.wrapScalarArrayValues()) return {
          value: e,
          wrapped: []
        };
        const s = {
          ...e
        };
        for (const e of n) {
          const t = s[e];
          void 0 !== t && (s[e] = [t]);
        }
        return {
          value: s,
          wrapped: n
        };
      }
      new Map([["one", 1], ["two", 2], ["three", 3], ["four", 4], ["five", 5], ["six", 6], ["seven", 7], ["eight", 8], ["nine", 9], ["ten", 10], ["eleven", 11], ["twelve", 12], ["fifteen", 15], ["twenty", 20], ["thirty", 30]]), new Map([["minute", "m"], ["hour", "h"], ["day", "d"]]);
      function Gl(e, t, r, n) {
        const [s, ...o] = r.filter(t => {
          return r = Ol(e), n = Ol(t), [`${r}s`, `${r}es`].includes(n) || [`${n}s`, `${n}es`].includes(r);
          var r, n;
        });
        if (void 0 === s || o.length > 0) return;
        const i = Ll(n[s], t);
        return void 0 === i ? void 0 : {
          kind: "plural_rename",
          from: e,
          to: s,
          value: i
        };
      }
      const zl = /^[A-Za-z_@][A-Za-z0-9_.-]{0,63}$/;
      function Hl(e, t) {
        if (Object.hasOwn(t, e) || !zl.test(e)) return !1;
        const r = Ol(e);
        return !Object.keys(t).some(e => Ol(e) === r);
      }
      function Wl(e) {
        return ql(e.properties) ? e.properties : {};
      }
      function Kl(e) {
        const {
            sent: t,
            schema: r
          } = e,
          n = Wl(r),
          s = Object.keys(n).filter(e => !Object.hasOwn(t, e)),
          o = [];
        for (const [e, r] of Object.entries(t)) {
          if (!Hl(e, n)) continue;
          const t = o.map(e => e.to),
            i = Gl(e, r, s.filter(e => !t.includes(e)), n);
          void 0 !== i && o.push(i);
        }
        const i = function ({
          sent: e,
          schema: t
        }, r) {
          const n = Wl(t),
            s = new Set(r.flatMap(e => [e.from, e.to])),
            o = Object.keys(e).filter(e => !Object.hasOwn(n, e) && !s.has(e)),
            i = o.filter(e => Hl(e, n)),
            a = Array.isArray(t.required) ? t.required : [],
            c = a.filter(t => "string" == typeof t && !Object.hasOwn(e, t) && !s.has(t)),
            l = 1 === o.length ? i[0] : void 0,
            u = 1 === c.length ? c[0] : void 0,
            d = void 0 === l ? void 0 : e[l];
          if (void 0 === l || void 0 === u || void 0 === d) return;
          const p = Ll(n[u], d);
          return void 0 === p ? void 0 : {
            kind: "lone_required_swap",
            from: l,
            to: u,
            value: p
          };
        }(e, o);
        return void 0 === i ? o : [...o, i];
      }
      function Vl(e, t) {
        const r = new Set(t.map(e => e.from)),
          n = {};
        for (const [t, s] of Object.entries(e)) r.has(t) || (n[t] = s);
        for (const e of t) n[e.to] = e.value;
        return n;
      }
      function Yl(e) {
        if (!ql(e)) return;
        const t = [e, ...Zl(e.anyOf), ...Zl(e.oneOf)];
        let r;
        for (const e of t) if (ql(e) && ql(e.properties)) {
          r ??= new Set();
          for (const t of Object.keys(e.properties)) r.add(Ol(t));
        }
        return r;
      }
      function Zl(e) {
        return Array.isArray(e) ? e : [];
      }
      function Ql(e) {
        if ("string" == typeof e && e.trimStart().startsWith("{")) try {
          const t = JSON.parse(e);
          return ql(t) ? t : void 0;
        } catch {
          return;
        }
      }
      function Xl(e, t) {
        return Zl(t.required).filter(t => "string" == typeof t && !Object.hasOwn(e, t));
      }
      function eu(e, t, r = {}) {
        if (!ql(t)) return {
          arguments: e,
          renamedKeys: 0,
          enumValues: 0,
          stringifiedObjects: 0,
          envelope: void 0,
          missingRequired: [],
          undeclaredKeys: Object.keys(e ?? {}),
          unmatchedRenames: [],
          scalarArrayWraps: [],
          automaticFixes: []
        };
        const n = {
          renamedKeys: 0,
          enumValues: 0
        };
        let s,
          o = void 0 === e ? void 0 : Nl(e, t, n),
          i = 0;
        if (void 0 !== o) {
          const e = function (e, t) {
            const r = ql(t.properties) ? t.properties : {},
              n = {
                ...e
              };
            let s = 0;
            for (const [e, t] of Object.entries(r)) {
              const r = n[e],
                o = void 0 === r ? void 0 : Ql(r);
              void 0 !== o && void 0 !== Yl(t) && (n[e] = o, s++);
            }
            const o = Xl(n, t),
              i = Object.keys(n).filter(e => !Object.hasOwn(r, e));
            if (0 === o.length || 0 === i.length) return {
              value: n,
              stringifiedObjects: s,
              envelope: void 0
            };
            const a = 1 === o.length ? o[0] : void 0,
              c = void 0 === a ? void 0 : Yl(r[a]);
            if (void 0 !== a && void 0 !== c && i.every(e => c.has(Ol(e)))) {
              const e = {};
              for (const t of i) {
                const r = n[t];
                void 0 !== r && (e[t] = r), delete n[t];
              }
              return n[a] = e, {
                value: n,
                stringifiedObjects: s,
                envelope: "wrapped"
              };
            }
            const l = 1 === i.length ? i[0] : void 0,
              u = void 0 === l ? void 0 : n[l],
              d = new Set(Object.keys(r).map(Ol));
            if (void 0 !== l && ql(u) && Object.keys(u).length > 0 && Object.keys(u).every(e => d.has(Ol(e))) && o.some(e => Object.keys(u).some(t => Ol(t) === Ol(e)))) {
              delete n[l];
              for (const [e, t] of Object.entries(u)) Object.hasOwn(n, e) || (n[e] = t);
              return {
                value: n,
                stringifiedObjects: s,
                envelope: "unwrapped"
              };
            }
            return {
              value: n,
              stringifiedObjects: s,
              envelope: void 0
            };
          }(o, t);
          i = e.stringifiedObjects, s = e.envelope, o = "unwrapped" === s ? Nl(e.value, t, n) : e.value;
        }
        const a = function ({
            value: e,
            schema: t,
            options: r
          }) {
            if (void 0 === e || void 0 === r.renameUnmatchedKeys) return {
              value: e,
              renames: []
            };
            const n = Kl({
              sent: e,
              schema: t
            });
            return 0 !== n.length && r.renameUnmatchedKeys() ? {
              value: Vl(e, n),
              renames: n
            } : {
              value: e,
              renames: []
            };
          }({
            value: o,
            schema: t,
            options: r
          }),
          {
            renames: c
          } = a,
          {
            value: l,
            wrapped: u
          } = jl({
            value: a.value,
            schema: t,
            options: r
          }),
          d = l ?? {},
          p = ql(t.properties) ? t.properties : {};
        return {
          arguments: l,
          ...n,
          stringifiedObjects: i,
          envelope: s,
          missingRequired: Xl(d, t),
          undeclaredKeys: Object.keys(d).filter(e => !Object.hasOwn(p, e)),
          unmatchedRenames: c.map(e => `${e.from}->${e.to}`),
          scalarArrayWraps: u,
          automaticFixes: [...c.map(e => e.kind), ...u.map(() => "scalar_array_wrap")]
        };
      }
      function tu(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function ru(e) {
        let t;
        try {
          t = JSON.parse(e);
        } catch {
          t = void 0;
        }
        return t;
      }
      const nu = ["string", "boolean", "integer", "number", "object", "array", "null"];
      function su(e) {
        return nu.find(t => t === e) ?? "other";
      }
      const ou = new Map([["true", !0], ["false", !1], ["True", !0], ["False", !1]]),
        iu = new Set(["null", "None"]),
        au = /^[+-]?\d+$/,
        cu = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/,
        lu = new Map([["\n", "\\n"], ["\r", "\\r"], ["\t", "\\t"]]);
      function uu(e, t) {
        if (!t.test(e)) return;
        const r = Number(e);
        return Number.isFinite(r) ? r : void 0;
      }
      function du(e) {
        const t = ru(e);
        if (void 0 !== t) return t;
        const r = e.trim();
        return r.startsWith("{") || r.startsWith("[") ? ru(function (e) {
          let t = "",
            r = !1,
            n = !1;
          for (const s of e) {
            const e = s.charCodeAt(0);
            r ? n ? (n = !1, t += s) : "\\" === s ? (n = !0, t += s) : '"' === s ? (r = !1, t += s) : t += e < 32 ? lu.get(s) ?? `\\u${e.toString(16).padStart(4, "0")}` : s : (r = '"' === s, t += s);
          }
          return t;
        }(r)) : void 0;
      }
      function pu(e, t, r) {
        if (e.has("string")) return t;
        if (e.has("null") && iu.has(t)) return null;
        const n = e.has("boolean") ? ou.get(t) : void 0;
        if (void 0 !== n) return n;
        const s = e.has("integer") ? function (e) {
          const t = uu(e, au);
          return void 0 !== t && Number.isSafeInteger(t) ? t : void 0;
        }(t) : void 0;
        if (void 0 !== s) return s;
        const o = e.has("number") ? uu(t, cu) : void 0;
        if (void 0 !== o) return o;
        if (!e.has("object") && !e.has("array")) return t;
        const i = du(t);
        return (Array.isArray(i) ? e.has("array") : tu(i) && e.has("object")) ? r(i) : t;
      }
      function mu(e, t) {
        const r = tu(e) ? e.properties : void 0;
        return tu(r) ? function (e, t, r) {
          const n = Object.entries(e),
            s = n.map(([e, n]) => {
              const s = t(e);
              return [e, void 0 === s ? n : r(s, n)];
            });
          return s.some(([, e], t) => e !== n[t]?.[1]) ? Object.fromEntries(s) : e;
        }(t, e => Object.hasOwn(r, e) ? r[e] : void 0, (e, t) => "string" == typeof t ? pu(function (e) {
          const t = tu(e) ? e.type : void 0,
            r = Array.isArray(t) ? t : [t];
          return new Set(r.map(su));
        }(e), t, e => e) : t) : t;
      }
      const hu = "mcp_auth";
      const fu = new Set(["callmcptool", "mcp", "calldynamictool"]);
      function gu(e) {
        return fu.has(function (e) {
          return e.trim().toLowerCase().replaceAll("_", "");
        }(e));
      }
      var yu = r(61771);
      const wu = /\(HTTP (\d{3})\)|\bHTTP\s+(\d{3})\b|\bstatus(?:_?code|\s+code)?"?\s*[:=\s]\s*"?(\d{3})\b|"code"\s*:\s*(\d{3})\b|\bAPI(?: error)?:?\s+(\d{3})\b|:\s(\d{3}):\s|:\s(\d{3})\s[{[]|\breturned (\d{3})\b|\bfailed \((\d{3})\)|\((\d{3})\):|https?:\/\/\S+:\s(\d{3})\s/i,
        vu = /\((\d{3})(?: [A-Z][a-z]+)+\)/,
        _u = new Map([[400, "invalid_argument"], [422, "invalid_argument"], [401, "unauthorized"], [402, "plan_limit"], [403, "forbidden"], [404, "not_found"], [410, "not_found"], [408, "timeout"], [504, "timeout"], [409, "conflict"], [413, "too_large"], [429, "rate_limited"]]),
        bu = /"error"\s*:\s*"(scm_[a-z_]+)"/,
        Su = new Map([[yu.cK.notConnected, "not_connected"], [yu.cK.tokenUnavailable, "server_error"], [yu.cK.tokenRejected, "unauthorized"], [yu.cK.repoNotAccessible, "forbidden"], [yu.cK.orgBlocked, "forbidden"]]),
        ku = [[/timed out|timeout|deadline exceeded|DEADLINE_EXCEEDED/i, "timeout"], [/rate.?limit|too many requests|\bquotas?\b|RESOURCE_EXHAUSTED/i, "rate_limited"], [/requires authentication|unauthenticated|unauthorized|invalid_grant|invalid (?:credentials|token)|token (?:has )?expired/i, "unauthorized"], [/permission denied|PERMISSION_DENIED|forbidden|insufficient (?:permission|scope)|access denied/i, "forbidden"], [/not found|NOT_FOUND|does not exist|no such/i, "not_found"], [/invalid argument|INVALID_ARGUMENT|invalid param|invalid value|bad request|failed precondition|FAILED_PRECONDITION|validation|MCP error -32602/i, "invalid_argument"], [/already exists|ALREADY_EXISTS|conflict/i, "conflict"], [/ECONNRESET|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|socket hang up|fetch failed|network error/i, "network"], [/internal (?:server )?error|service unavailable|bad gateway|backend error|MCP error -32603/i, "server_error"], [/\bINTERNAL\b|\bUNAVAILABLE\b/, "server_error"], [/interactive form has been shown|wait (?:silently )?for the user/i, "awaiting_user"], [/deadline ?exceeded/i, "timeout"], [/usage (?:hard )?limit|task limit|billing period|\bpaid\b|your (?:current )?plan|daily \w+ limit|insufficient plan|requires an? \w+ (?:subscription|plan)|upgrade (?:your plan|to continue)|\bcredits\b|\bupgrade\b|\bfree plan\b|record limits|NO_SUBSCRIPTION|plan does not include|subscription (?:is )?(?:not active|has expired|required)|free[ _]team/i, "plan_limit"], [/too many (?:concurrent )?(?:\w+ )?requests|REQUEST_LIMIT_EXCEEDED|\bcalls? limit/i, "rate_limited"], [/\bnot connected\b|not authenticated|\bRun `[^`]{1,80}login|log ?in first|please (?:re-?)?log ?in|not[ _]linked|no \w+ account linked|connect your \w+|not configured|\bto configure\b|no valid \w+ session/i, "not_connected"], [/not authori[sz]ed|authentication error|(?:authentication|auth|login|log-in|sign[- ]?in) (?:is )?required|requires (?:a )?(?:login|sign[- ]?in)|invalid \w+ credentials|token\b.{0,20}expired|refresh race|INVALID_AUTH|re-login|needs reconnecting|re-?authenticate|authentication is stale/i, "unauthorized"], [/(?:does not|do not|don't|doesn't) have (?:permission|access)|not accessible|\bsso_required\b|\b(?:needs|need access to additional|granted it|enable the|lacks?|lacking|without (?:a|the)|approve its|additional|admin|team) permissions?\b|\bthe permission '|permissions? "[^"]{1,80}" is needed|insufficient rights|no_permission|not allowed|(?<![a-z])restricted(?![a-z])|excluded_channel|grant \w+ access|PermissionDenied|not a member|not_in_channel|not included in the authorization|disallowed|disapproved|prohibited|privacy reasons|not permitted|must join|no access|allowlist|\bblock(?:ed|s)\b|(?:not|isn't) (?:explicitly )?granted/i, "forbidden"], [/multiple (?:\w+ ){0,2}(?:accounts|workspaces|organizations|stores|projects)|no workspace selected|specify which/i, "needs_selection"], [/too[ _]large|size limit|-byte \w+ limit|exceeded maximum size|page_limit_exceeded/i, "too_large"], [/is not available here|no callable tools|failed during live tool discovery|\bspawn \S+ ENOENT|superseded by|MCP server connection failed|Transport channel closed|client initialization error/i, "server_unavailable"], [/service (?:is )?(?:currently )?unavailable|temporarily unavailable|an error occurred\. please try again later|did not return structured content|non-JSON response|server error|try again later|right now\. please try again|unknown error|not accepting connections|unavailable|cannot read propert|bad response|crashed|is not defined|could not be satisfied|provider_failure/i, "server_error"], [/not[ _](?:yet )?supported|unsupported|(?:can't|cannot) extract|no stored bytes|(?:does not|doesn't|do not|don't) support|no rendered export|not implemented|not enabled|\bis not available\b|cannot be read as text|\bis binary\b|can't combine|cannot combine|only supports|are supported for/i, "unsupported"], [/still processing|not ready|isn't ready|try again (?:shortly|in)|being processed|\bpreparing\b/i, "not_ready"], [/GraphQL errors|MALFORMED_QUERY|SYNTAX_ERROR|ZodError|invalid_type|invalid_union|unrecognized_keys/i, "invalid_argument"], [/doesn't exist|could not find|(?:could|cannot|can't) (?:not )?be found|found no \w+|\bno (?:\S+ ){0,4}(?:was )?found|\bno matching\b|\bno \w+ (?:or \w+ )?exists|has been deleted|no longer (?:active|exists|available)/i, "not_found"], [/\binvalid(?:\b|_)|\brequired\b|\brequires\b|\bmissing(?:\b|_)|\b(?:not|isn't) (?:a )?valid\b|doesn't have any|too (?:high|low|long|short|few)\b|filter_error|cannot index|\bunknown\b|\bcannot be \w+|does not refer to|\bmaximum\b|\bmust (?:be|not|have)\b|\bexpected\b|\bunexpected\b|unrecognized|malformed|\bsyntax\b|\bparsing\b|(?:failed|unable|could not) to parse|could not be parsed|parse error|precondition|maximum allowed|\bminimum\b|too many \w+|too deeply nested|cannot (?:contain|be matched|be used)|\bparse \w+(?: \w+)? arguments|cannot be empty|non-empty|not one of|does not match|not between|did not validate|did not match|validating|bad_request|\bno_text\b|not a draft|wrong format|\bat (?:most|least)\b|\bprovide\b|don't set|cannot insert|aggregate function|\bERROR:\s+\d{5}\b/i, "invalid_argument"], [/waiting for Auto-review approval/i, "awaiting_user"], [/error occur?red while classifying this action|Auto-review (?:could not|rejected)/i, "rejected"], [/client-not-enrolled/i, "unauthorized"], [/new user turn before this tool result/i, "cancelled"], [/query handler is not initialized|\bsession (?:closed|was reset)\b|session reinitialization|Execution context was destroyed|Execution lost/i, "server_unavailable"], [/first-token stall/i, "timeout"], [/no saved credential is being filled|box browser is locked/i, "not_ready"], [/only available in the Cursor desktop IDE/i, "unsupported"], [/Error POSTing to endpoint:\s*$|^\W*Native tool execution failed\W*$/i, "no_detail"], [/\bcancell?ed\b|\bterminated\b/i, "cancelled"], [/name_taken|already running|\bis in use\b|\bABORTED\b|fast forward/i, "conflict"], [/bad handshake|connection closed|socket disconnected|\bTLS\b/i, "network"], [/(?:failed to|couldn't|could not) (?:get|retrieve|fetch|load|resolve|locate|execute)\b|request failed/i, "server_error"], [/no further details|\bgeneral error\b|"error":\s*""/i, "no_detail"], [/page changed after review|Browser is already in use|Frame has been detached/i, "conflict"], [/could not attach to Chrome|\battach_blocked\b|Protocol session closed|(?:page, context or browser|Browser) has been closed/i, "server_unavailable"], [/strict mode violation|No file chooser is open|related modal state|does not handle the modal state|Element is (?:not visible|outside of the viewport)|did not change its state/i, "invalid_argument"], [/\bnet::ERR_[A-Z_]+/, "network"], [/turn budget exceeded/i, "timeout"], [/\bProtocol error \(/, "server_error"], [/has unresolved variables/i, "not_connected"], [/\bis not of type\b/i, "invalid_argument"], [/\bis deleted\b|ENTITY_IS_DELETED/i, "not_found"]],
        Iu = /^\s*\{\s*"error"\s*:\s*\{\s*"code"\s*:\s*"([a-z_]+)"/,
        xu = new Map([["invalid_input", "invalid_argument"], ["job_failed", "invalid_argument"], ["policy_denied", "forbidden"], ["page_changed", "conflict"], ["limit_exceeded", "too_large"], ["timed_out", "timeout"], ["cancelled", "cancelled"], ["disconnected", "network"], ["protocol_violation", "server_error"], ["worker_failed", "server_error"], ["runtime_unavailable", "server_unavailable"], ["launch_failed", "server_unavailable"], ["tool_unavailable", "server_unavailable"]]),
        Eu = /\b(?:failed|rejected the tool call) \(([A-Za-z]+)\)/,
        Cu = new Map([["Canceled", "cancelled"], ["InvalidArgument", "invalid_argument"], ["DeadlineExceeded", "timeout"], ["NotFound", "not_found"], ["AlreadyExists", "conflict"], ["PermissionDenied", "forbidden"], ["ResourceExhausted", "rate_limited"], ["FailedPrecondition", "invalid_argument"], ["Aborted", "conflict"], ["OutOfRange", "invalid_argument"], ["Unimplemented", "unsupported"], ["Internal", "server_error"], ["Unavailable", "server_unavailable"], ["DataLoss", "server_error"], ["Unauthenticated", "unauthorized"]]);
      function Tu(e, t) {
        const r = e.exec(t);
        if (null != r) return function (e) {
          if (void 0 === e) return;
          const t = Number(e);
          return t >= 400 && t <= 599 ? t : void 0;
        }(r.slice(1).find(e => void 0 !== e));
      }
      function Pu(e, t, r) {
        const n = t.exec(e)?.[1];
        return void 0 === n ? void 0 : r.get(n);
      }
      const Au = /^\W*(?:HTTP MCP tool execution failed|(?:tool )?(?:execution )?error|failed|an (?:unknown )?error (?:has )?occurred(?: invoking \S+)?|error executing tool \S+)?\W*$/i,
        Ju = /Structured content does not match the tool's output schema/;
      const Ru = /[\w.+-]+(@[\w-]+(?:\.[\w-]+)+)?/g;
      function Bu(e) {
        const t = e.replace(Ru, (e, t) => void 0 === t ? e : "<email>").replace(/\bBearer\s+\S+|\b(?:access_token|refresh_token|api[_-]?key|token|key)=\S+/gi, "<secret>").replace(/\s+/g, " ").trim();
        if (0 !== t.length) return t.length > 512 ? `${t.slice(0, 512)}…` : t;
      }
      function Mu(e) {
        const t = function (e) {
          if (void 0 !== e && Number.isInteger(e)) return e >= 100 && e <= 599 ? e : void 0;
        }(e.httpStatus) ?? (r = e.text, Tu(wu, r) ?? Tu(vu, r));
        var r;
        const n = (void 0 === t ? void 0 : function (e) {
            const t = _u.get(e);
            return void 0 !== t ? t : e >= 500 ? "server_error" : e >= 400 ? "client_error" : void 0;
          }(t)) ?? function (e) {
            if (Au.test(e)) return "no_detail";
            if (Ju.test(e)) return "server_error";
            const t = Pu(e, bu, Su);
            if (void 0 !== t) return t;
            for (const [t, r] of ku) if (t.test(e)) return r;
            return Pu(e, Iu, xu) ?? Pu(e, Eu, Cu) ?? "other";
          }(e.text),
          s = Bu(e.text);
        return {
          ...(void 0 === t ? {} : {
            status: t
          }),
          reason: n,
          ...(void 0 === s ? {} : {
            privacyGatedMessage: s
          })
        };
      }
      function qu({
        loggedToolName: e,
        error: t,
        errorChainMessages: r,
        renderedMessage: n
      }) {
        if ("mcp" !== e) return {};
        if (Uu(t)) return {
          mcpErrorReason: "rejected"
        };
        const s = (r.length > 0 ? r : ["string" == typeof n ? n : ""]).map(e => Mu({
            text: e
          })),
          o = s.find(e => {
            return "other" !== (t = e.reason) && "no_detail" !== t;
            var t;
          }) ?? s[0];
        return void 0 === o ? {} : {
          mcpErrorReason: o.reason,
          ...(void 0 === o.status ? {} : {
            mcpErrorStatus: o.status
          })
        };
      }
      function Ou(e) {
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
      function Du(e) {
        let t = e;
        if ("string" == typeof e) try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        return "object" != typeof t || null === t || Array.isArray(t) ? void 0 : t;
      }
      const Nu = /^Custom instructions for the ".*" connector \(always follow them when using this tool\):/;
      function Uu(e) {
        return e instanceof qr && (void 0 === e.classification || e.classification === ir.USER_REJECTED);
      }
      function Fu(e) {
        const t = e instanceof Error ? e.message : String(e);
        if (Uu(e)) {
          const e = Bu(t);
          return {
            reason: "rejected",
            ...(void 0 === e ? {} : {
              privacyGatedMessage: e
            })
          };
        }
        const r = "object" == typeof e && null !== e && "code" in e ? e.code : void 0;
        return Mu({
          text: t,
          ...("number" == typeof r ? {
            httpStatus: r
          } : {})
        });
      }
      function $u(e) {
        switch (e.result.case) {
          case "error":
            {
              const {
                  error: t,
                  httpStatus: r,
                  needsAuth: n
                } = e.result.value,
                s = Mu({
                  text: t,
                  ...(void 0 === r ? {} : {
                    httpStatus: r
                  })
                });
              return !0 === n ? {
                ...s,
                reason: "unauthorized"
              } : s;
            }
          case "success":
            {
              if (!e.result.value.isError) return;
              const t = Mu({
                  text: e.result.value.content.flatMap(e => "text" === e.content.case ? [e.content.value.text] : []).filter(e => !Nu.test(e)).join("\n")
                }),
                r = function (e) {
                  for (const t of e) {
                    if ("text" !== t.content.case) continue;
                    const e = Du(t.content.value.text);
                    if ("provider_http_error" !== e?.error) continue;
                    const r = Du(Du(e.body)?.error)?.code;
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
      const Lu = /MCP error\s*(-\d+):/i,
        ju = /Server ".*" not found/i,
        Gu = ["requires authentication", "invalid refresh token", "invalid_grant", "unauthorized", "authentication failed", "oauth token exchange failed", "oauth token refresh failed", "authentication timed out", "authentication required", "not authenticated", "bad credentials", "credential error", "invalid_token", "invalid token", "token is expired", "token was revoked"];
      function zu(e) {
        return ju.test(e);
      }
      const Hu = ["connection closed", "econnrefused", "econnreset", "enotfound", "ehostunreach", "enetunreach", "epipe", "enoent", "no local mcp resource executor is configured", "unsupported operation:", "unsupported exec:", "unsupported cursor exec request", "did not advertise", "failed to reinitialize mcp session", "not available through this gateway"],
        Wu = ["connection timed out after", "etimedout"];
      const Ku = "(?:\"[^\"]+\"|'[^']+'|`[^`]+`|(?!(?:arguments?|parameters?|params?|fields?|inputs?|schema|propert(?:y|ies)|names?|values?|options?)(?![a-z0-9_.:/-]))[a-z0-9_.:/-]+)",
        Vu = [new RegExp(`(?:^|:\\s*)tool\\s+${Ku}\\s+(?:was\\s+)?not found\\b`, "i"), new RegExp(`(?:^|:\\s*)unknown tool(?:\\s*:\\s*|\\s+)${Ku}`, "i"), new RegExp(`(?:^|:\\s*)tool\\s+${Ku}\\s+(?:does not|doesn't) exist\\b`, "i"), /(?:^|:\s*)no such tool\b/i, /method not found:\s*tools\/call/i];
      function Yu(e) {
        return Vu.some(t => t.test(e));
      }
      function Zu(e) {
        if (function (e) {
          const t = e.toLowerCase();
          return Gu.some(e => t.includes(e)) || /\b401\b/.test(t);
        }(e)) return ir.MCP_AUTH_ERROR;
        const t = function (e) {
          const t = e.match(Lu);
          if (!t) return;
          const r = Number.parseInt(t[1], 10);
          return Number.isNaN(r) ? void 0 : r;
        }(e);
        switch (t) {
          case -32700:
          case -32600:
            return ir.INVALID_ARGS;
          case -32602:
            return Yu(e) ? ir.UNEXPECTED_ENVIRONMENT : ir.INVALID_ARGS;
          case -32601:
            return ir.UNEXPECTED_ENVIRONMENT;
          case -32001:
            return ir.TIMEOUT;
        }
        return function (e) {
          const t = e.toLowerCase();
          return Wu.some(e => t.includes(e));
        }(e) ? ir.TIMEOUT : function (e) {
          const t = e.toLowerCase();
          return Hu.some(e => t.includes(e));
        }(e) ? ir.UNEXPECTED_ENVIRONMENT : void 0 !== t ? ir.OTHER_ERROR : void 0;
      }
      const Qu = (0, u.h)("@anysphere/agent:mcp-output-spill");
      function Xu(e) {
        return void 0 === e || 0 === e.length ? void 0 : e;
      }
      async function ed({
        ctx: e,
        result: t,
        resourceAccessor: r,
        projectDir: n,
        osPlatform: s,
        toolCallId: o
      }) {
        if ("success" !== t.result.case) return t;
        const i = Xu(n);
        let a = !1,
          c = "write_failed";
        const l = await (0, Kc._y)({
          contentItems: t.result.value.content,
          thresholdBytes: Kc.g4,
          write: async t => {
            if (a = !0, void 0 !== i) try {
              return await (0, Kc.bI)(e, r.get(gt.Lnu), {
                content: t,
                projectDir: i,
                osPlatform: s,
                toolCallId: o
              });
            } catch {
              return;
            } else c = "no_project_dir";
          }
        });
        if (!a) return t;
        if (void 0 !== l) {
          Ua(e, "spilled");
          const r = t.clone();
          return "success" === r.result.case && (r.result.value.content = l), r;
        }
        Ua(e, c);
        const u = t.clone();
        return "success" === u.result.case && (u.result.value.content = function (e) {
          const t = e.filter(e => "text" === e.content.case && void 0 === e.content.value.outputLocation).map(e => "text" === e.content.case ? e.content.value.text : "").join("\n\n"),
            r = [];
          let n = !1;
          for (const s of e) {
            "text" === s.content.case && void 0 === s.content.value.outputLocation ? n || (r.push(new gc._Z({
              content: {
                case: "text",
                value: new gc.zN({
                  text: td(t)
                })
              }
            })), n = !0) : r.push(s);
          }
          return r;
        }(u.result.value.content)), u;
      }
      function td(e) {
        const t = `\n\n[Output truncated: the full MCP tool output was ${Buffer.byteLength(e, "utf8")} bytes, which exceeds the inline limit of ${Kc.g4} bytes, and could not be written to a file. The remainder was discarded; do not retry the same call expecting the full output.]`,
          r = function (e, t) {
            const r = Buffer.from(e, "utf8");
            if (r.byteLength <= t) return e;
            const n = new TextDecoder("utf-8", {
              fatal: !1
            }).decode(r.subarray(0, t));
            return n.endsWith("�") ? n.slice(0, -1) : n;
          }(e, Kc.g4 - Buffer.byteLength(t, "utf8"));
        return r + t;
      }
      function rd(e) {
        return new Br(ir.INVALID_ARGS, {
          error: e,
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e
        });
      }
      function nd(e, t) {
        return rd(`"${gt.Eyz}" arguments are only supported for external MCP tools, and ${e} is a first-party tool (got ${t.map(e => `"${gt.Eyz}${e}"`).join(", ")}). Pass the file path if the tool accepts one, or read the file and pass its contents.`);
      }
      const sd = {
        approvalRetryParametersSchema: nt.Ik({
          requestSmartModeApproval: nt.zM().optional(),
          smartModeBlockReason: nt.Yj().optional()
        }),
        offersApprovalRetryParameters: !1,
        review: async () => ({
          approval: void 0,
          skipApproval: !1
        }),
        cancelApproval: async () => {}
      };
      var od = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        id = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const ad = (0, u.h)("tools/mcp");
      class cd extends Br {
        constructor(e) {
          const t = e.isReadonly ? vr : `Permission denied: ${e.error}`,
            r = void 0 !== e.extraReminder && e.extraReminder.length > 0 ? `\n${e.extraReminder}` : "";
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: e.error,
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: `${t}${r}`
          }), this.error = e.error, this.isReadonly = e.isReadonly, this.extraReminder = e.extraReminder;
        }
      }
      function ld(e) {
        const t = e.extraReminder,
          r = void 0 !== t && t.length > 0 ? `${e.error}\n${t}` : e.error;
        return new Fc.QN({
          result: {
            case: "permissionDenied",
            value: new gc.HQ({
              error: r,
              isReadonly: e.isReadonly
            })
          }
        });
      }
      cd.telemetryName = "McpPermissionDeniedError";
      const ud = "The MCP server rejected these arguments as invalid. Before retrying, inspect this MCP tool's input schema/tool definition and rebuild the arguments from that schema.";
      class dd extends Br {
        constructor() {
          super(...arguments), this.hideFromClientToolCall = !0;
        }
      }
      dd.telemetryName = "DynamicToolExecutionError";
      class pd extends Br {
        constructor(e, t) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: `MCP server does not exist: ${e}`,
            clientVisibleErrorMessage: `MCP server does not exist: ${e}`,
            modelVisibleErrorMessage: `MCP server does not exist: ${e}. ${t}`
          }), this.serverIdentifier = e, this.readServerDefReminder = t;
        }
      }
      pd.telemetryName = "McpServerDoesNotExistError";
      class md extends Br {
        constructor(e, t, r) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: `MCP tool does not exist: server=${e}, tool=${t}`,
            clientVisibleErrorMessage: `MCP tool does not exist: ${t}`,
            modelVisibleErrorMessage: "unused"
          }), this.serverIdentifier = e, this.toolName = t, this.readToolDefReminder = r;
        }
      }
      md.telemetryName = "McpToolDoesNotExistError";