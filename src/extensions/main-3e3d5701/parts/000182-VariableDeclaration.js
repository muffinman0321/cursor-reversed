var cs = ({
          errorSchema: e,
          errorToMessage: t,
          isRetryable: r
        }) => async ({
          response: n,
          url: s,
          requestBodyValues: o
        }) => {
          const i = await n.text(),
            a = jn(n);
          if ("" === i.trim()) return {
            responseHeaders: a,
            value: new Mr({
              message: n.statusText,
              url: s,
              requestBodyValues: o,
              statusCode: n.status,
              responseHeaders: a,
              responseBody: i,
              isRetryable: null == r ? void 0 : r(n)
            })
          };
          try {
            const c = es({
              text: i,
              schema: e
            });
            return {
              responseHeaders: a,
              value: new Mr({
                message: t(c),
                url: s,
                requestBodyValues: o,
                statusCode: n.status,
                responseHeaders: a,
                responseBody: i,
                data: c,
                isRetryable: null == r ? void 0 : r(n, c)
              })
            };
          } catch (e) {
            return {
              responseHeaders: a,
              value: new Mr({
                message: n.statusText,
                url: s,
                requestBodyValues: o,
                statusCode: n.status,
                responseHeaders: a,
                responseBody: i,
                isRetryable: null == r ? void 0 : r(n)
              })
            };
          }
        },
        ls = e => async ({
          response: t
        }) => {
          const r = jn(t);
          if (null == t.body) throw new qr({});
          return {
            responseHeaders: r,
            value: t.body.pipeThrough(new TextDecoderStream()).pipeThrough($n()).pipeThrough(new TransformStream({
              transform({
                data: t
              }, r) {
                "[DONE]" !== t && r.enqueue(ts({
                  text: t,
                  schema: e
                }));
              }
            }))
          };
        },
        us = e => async ({
          response: t,
          url: r,
          requestBodyValues: n
        }) => {
          const s = await t.text(),
            o = ts({
              text: s,
              schema: e
            }),
            i = jn(t);
          if (!o.success) throw new Mr({
            message: "Invalid JSON response",
            cause: o.error,
            statusCode: t.status,
            responseHeaders: i,
            responseBody: s,
            url: r,
            requestBodyValues: n
          });
          return {
            responseHeaders: i,
            value: o.value,
            rawValue: o.rawValue
          };
        },
        {
          btoa: ds,
          atob: ps
        } = globalThis;
      function ms(e) {
        const t = e.replace(/-/g, "+").replace(/_/g, "/"),
          r = ps(t);
        return Uint8Array.from(r, e => e.codePointAt(0));
      }
      function hs(e) {
        let t = "";
        for (let r = 0; r < e.length; r++) t += String.fromCodePoint(e[r]);
        return ds(t);
      }
      function fs(e) {
        return null == e ? void 0 : e.replace(/\/$/, "");
      }
      var gs = r(30753),
        ys = r(81958),
        ws = r(98483),
        vs = {
          code: "0",
          name: "text",
          parse: e => {
            if ("string" != typeof e) throw new Error('"text" parts expect a string value.');
            return {
              type: "text",
              value: e
            };
          }
        },
        _s = {
          code: "3",
          name: "error",
          parse: e => {
            if ("string" != typeof e) throw new Error('"error" parts expect a string value.');
            return {
              type: "error",
              value: e
            };
          }
        },
        bs = {
          code: "4",
          name: "assistant_message",
          parse: e => {
            if (!(null != e && "object" == typeof e && "id" in e && "role" in e && "content" in e && "string" == typeof e.id && "string" == typeof e.role && "assistant" === e.role && Array.isArray(e.content) && e.content.every(e => null != e && "object" == typeof e && "type" in e && "text" === e.type && "text" in e && null != e.text && "object" == typeof e.text && "value" in e.text && "string" == typeof e.text.value))) throw new Error('"assistant_message" parts expect an object with an "id", "role", and "content" property.');
            return {
              type: "assistant_message",
              value: e
            };
          }
        },
        Ss = {
          code: "5",
          name: "assistant_control_data",
          parse: e => {
            if (null == e || "object" != typeof e || !("threadId" in e) || !("messageId" in e) || "string" != typeof e.threadId || "string" != typeof e.messageId) throw new Error('"assistant_control_data" parts expect an object with a "threadId" and "messageId" property.');
            return {
              type: "assistant_control_data",
              value: {
                threadId: e.threadId,
                messageId: e.messageId
              }
            };
          }
        },
        ks = {
          code: "6",
          name: "data_message",
          parse: e => {
            if (null == e || "object" != typeof e || !("role" in e) || !("data" in e) || "string" != typeof e.role || "data" !== e.role) throw new Error('"data_message" parts expect an object with a "role" and "data" property.');
            return {
              type: "data_message",
              value: e
            };
          }
        },
        xs = [vs, _s, bs, Ss, ks];
      xs.map(e => e.code);
      function Es(e) {
        const t = ["ROOT"];
        let r = -1,
          n = null;
        function s(e, s, o) {
          switch (e) {
            case '"':
              r = s, t.pop(), t.push(o), t.push("INSIDE_STRING");
              break;
            case "f":
            case "t":
            case "n":
              r = s, n = s, t.pop(), t.push(o), t.push("INSIDE_LITERAL");
              break;
            case "-":
              t.pop(), t.push(o), t.push("INSIDE_NUMBER");
              break;
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7":
            case "8":
            case "9":
              r = s, t.pop(), t.push(o), t.push("INSIDE_NUMBER");
              break;
            case "{":
              r = s, t.pop(), t.push(o), t.push("INSIDE_OBJECT_START");
              break;
            case "[":
              r = s, t.pop(), t.push(o), t.push("INSIDE_ARRAY_START");
          }
        }
        function o(e, n) {
          switch (e) {
            case ",":
              t.pop(), t.push("INSIDE_OBJECT_AFTER_COMMA");
              break;
            case "}":
              r = n, t.pop();
          }
        }
        function i(e, n) {
          switch (e) {
            case ",":
              t.pop(), t.push("INSIDE_ARRAY_AFTER_COMMA");
              break;
            case "]":
              r = n, t.pop();
          }
        }
        for (let a = 0; a < e.length; a++) {
          const c = e[a];
          switch (t[t.length - 1]) {
            case "ROOT":
              s(c, a, "FINISH");
              break;
            case "INSIDE_OBJECT_START":
              switch (c) {
                case '"':
                  t.pop(), t.push("INSIDE_OBJECT_KEY");
                  break;
                case "}":
                  r = a, t.pop();
              }
              break;
            case "INSIDE_OBJECT_AFTER_COMMA":
              if ('"' === c) t.pop(), t.push("INSIDE_OBJECT_KEY");
              break;
            case "INSIDE_OBJECT_KEY":
              if ('"' === c) t.pop(), t.push("INSIDE_OBJECT_AFTER_KEY");
              break;
            case "INSIDE_OBJECT_AFTER_KEY":
              if (":" === c) t.pop(), t.push("INSIDE_OBJECT_BEFORE_VALUE");
              break;
            case "INSIDE_OBJECT_BEFORE_VALUE":
              s(c, a, "INSIDE_OBJECT_AFTER_VALUE");
              break;
            case "INSIDE_OBJECT_AFTER_VALUE":
              o(c, a);
              break;
            case "INSIDE_STRING":
              switch (c) {
                case '"':
                  t.pop(), r = a;
                  break;
                case "\\":
                  t.push("INSIDE_STRING_ESCAPE");
                  break;
                default:
                  r = a;
              }
              break;
            case "INSIDE_ARRAY_START":
              if ("]" === c) r = a, t.pop();else r = a, s(c, a, "INSIDE_ARRAY_AFTER_VALUE");
              break;
            case "INSIDE_ARRAY_AFTER_VALUE":
              switch (c) {
                case ",":
                  t.pop(), t.push("INSIDE_ARRAY_AFTER_COMMA");
                  break;
                case "]":
                  r = a, t.pop();
                  break;
                default:
                  r = a;
              }
              break;
            case "INSIDE_ARRAY_AFTER_COMMA":
              s(c, a, "INSIDE_ARRAY_AFTER_VALUE");
              break;
            case "INSIDE_STRING_ESCAPE":
              t.pop(), r = a;
              break;
            case "INSIDE_NUMBER":
              switch (c) {
                case "0":
                case "1":
                case "2":
                case "3":
                case "4":
                case "5":
                case "6":
                case "7":
                case "8":
                case "9":
                  r = a;
                  break;
                case "e":
                case "E":
                case "-":
                case ".":
                  break;
                case ",":
                  t.pop(), "INSIDE_ARRAY_AFTER_VALUE" === t[t.length - 1] && i(c, a), "INSIDE_OBJECT_AFTER_VALUE" === t[t.length - 1] && o(c, a);
                  break;
                case "}":
                  t.pop(), "INSIDE_OBJECT_AFTER_VALUE" === t[t.length - 1] && o(c, a);
                  break;
                case "]":
                  t.pop(), "INSIDE_ARRAY_AFTER_VALUE" === t[t.length - 1] && i(c, a);
                  break;
                default:
                  t.pop();
              }
              break;
            case "INSIDE_LITERAL":
              {
                const s = e.substring(n, a + 1);
                "false".startsWith(s) || "true".startsWith(s) || "null".startsWith(s) ? r = a : (t.pop(), "INSIDE_OBJECT_AFTER_VALUE" === t[t.length - 1] ? o(c, a) : "INSIDE_ARRAY_AFTER_VALUE" === t[t.length - 1] && i(c, a));
                break;
              }
          }
        }
        let a = e.slice(0, r + 1);
        for (let r = t.length - 1; r >= 0; r--) {
          switch (t[r]) {
            case "INSIDE_STRING":
              a += '"';
              break;
            case "INSIDE_OBJECT_KEY":
            case "INSIDE_OBJECT_AFTER_KEY":
            case "INSIDE_OBJECT_AFTER_COMMA":
            case "INSIDE_OBJECT_START":
            case "INSIDE_OBJECT_BEFORE_VALUE":
            case "INSIDE_OBJECT_AFTER_VALUE":
              a += "}";
              break;
            case "INSIDE_ARRAY_START":
            case "INSIDE_ARRAY_AFTER_COMMA":
            case "INSIDE_ARRAY_AFTER_VALUE":
              a += "]";
              break;
            case "INSIDE_LITERAL":
              {
                const t = e.substring(n, e.length);
                "true".startsWith(t) ? a += "true".slice(t.length) : "false".startsWith(t) ? a += "false".slice(t.length) : "null".startsWith(t) && (a += "null".slice(t.length));
              }
          }
        }
        return a;
      }
      function Is(e) {
        if (void 0 === e) return {
          value: void 0,
          state: "undefined-input"
        };
        let t = ts({
          text: e
        });
        return t.success ? {
          value: t.value,
          state: "successful-parse"
        } : (t = ts({
          text: Es(e)
        }), t.success ? {
          value: t.value,
          state: "repaired-parse"
        } : {
          value: void 0,
          state: "failed-parse"
        });
      }
      var Ts = [{
        code: "0",
        name: "text",
        parse: e => {
          if ("string" != typeof e) throw new Error('"text" parts expect a string value.');
          return {
            type: "text",
            value: e
          };
        }
      }, {
        code: "2",
        name: "data",
        parse: e => {
          if (!Array.isArray(e)) throw new Error('"data" parts expect an array value.');
          return {
            type: "data",
            value: e
          };
        }
      }, {
        code: "3",
        name: "error",
        parse: e => {
          if ("string" != typeof e) throw new Error('"error" parts expect a string value.');
          return {
            type: "error",
            value: e
          };
        }
      }, {
        code: "8",
        name: "message_annotations",
        parse: e => {
          if (!Array.isArray(e)) throw new Error('"message_annotations" parts expect an array value.');
          return {
            type: "message_annotations",
            value: e
          };
        }
      }, {
        code: "9",
        name: "tool_call",
        parse: e => {
          if (null == e || "object" != typeof e || !("toolCallId" in e) || "string" != typeof e.toolCallId || !("toolName" in e) || "string" != typeof e.toolName || !("args" in e) || "object" != typeof e.args) throw new Error('"tool_call" parts expect an object with a "toolCallId", "toolName", and "args" property.');
          return {
            type: "tool_call",
            value: e
          };
        }
      }, {
        code: "a",
        name: "tool_result",
        parse: e => {
          if (null == e || "object" != typeof e || !("toolCallId" in e) || "string" != typeof e.toolCallId || !("result" in e)) throw new Error('"tool_result" parts expect an object with a "toolCallId" and a "result" property.');
          return {
            type: "tool_result",
            value: e
          };
        }
      }, {
        code: "b",
        name: "tool_call_streaming_start",
        parse: e => {
          if (null == e || "object" != typeof e || !("toolCallId" in e) || "string" != typeof e.toolCallId || !("toolName" in e) || "string" != typeof e.toolName) throw new Error('"tool_call_streaming_start" parts expect an object with a "toolCallId" and "toolName" property.');
          return {
            type: "tool_call_streaming_start",
            value: e
          };
        }
      }, {
        code: "c",
        name: "tool_call_delta",
        parse: e => {
          if (null == e || "object" != typeof e || !("toolCallId" in e) || "string" != typeof e.toolCallId || !("argsTextDelta" in e) || "string" != typeof e.argsTextDelta) throw new Error('"tool_call_delta" parts expect an object with a "toolCallId" and "argsTextDelta" property.');
          return {
            type: "tool_call_delta",
            value: e
          };
        }
      }, {
        code: "d",
        name: "finish_message",
        parse: e => {
          if (null == e || "object" != typeof e || !("finishReason" in e) || "string" != typeof e.finishReason) throw new Error('"finish_message" parts expect an object with a "finishReason" property.');
          const t = {
            finishReason: e.finishReason
          };
          return "usage" in e && null != e.usage && "object" == typeof e.usage && "promptTokens" in e.usage && "completionTokens" in e.usage && (t.usage = {
            promptTokens: "number" == typeof e.usage.promptTokens ? e.usage.promptTokens : Number.NaN,
            completionTokens: "number" == typeof e.usage.completionTokens ? e.usage.completionTokens : Number.NaN
          }), {
            type: "finish_message",
            value: t
          };
        }
      }, {
        code: "e",
        name: "finish_step",
        parse: e => {
          if (null == e || "object" != typeof e || !("finishReason" in e) || "string" != typeof e.finishReason) throw new Error('"finish_step" parts expect an object with a "finishReason" property.');
          const t = {
            finishReason: e.finishReason,
            isContinued: !1
          };
          return "usage" in e && null != e.usage && "object" == typeof e.usage && "promptTokens" in e.usage && "completionTokens" in e.usage && (t.usage = {
            promptTokens: "number" == typeof e.usage.promptTokens ? e.usage.promptTokens : Number.NaN,
            completionTokens: "number" == typeof e.usage.completionTokens ? e.usage.completionTokens : Number.NaN
          }), "isContinued" in e && "boolean" == typeof e.isContinued && (t.isContinued = e.isContinued), {
            type: "finish_step",
            value: t
          };
        }
      }, {
        code: "f",
        name: "start_step",
        parse: e => {
          if (null == e || "object" != typeof e || !("messageId" in e) || "string" != typeof e.messageId) throw new Error('"start_step" parts expect an object with an "id" property.');
          return {
            type: "start_step",
            value: {
              messageId: e.messageId
            }
          };
        }
      }, {
        code: "g",
        name: "reasoning",
        parse: e => {
          if ("string" != typeof e) throw new Error('"reasoning" parts expect a string value.');
          return {
            type: "reasoning",
            value: e
          };
        }
      }, {
        code: "h",
        name: "source",
        parse: e => {
          if (null == e || "object" != typeof e) throw new Error('"source" parts expect a Source object.');
          return {
            type: "source",
            value: e
          };
        }
      }, {
        code: "i",
        name: "redacted_reasoning",
        parse: e => {
          if (null == e || "object" != typeof e || !("data" in e) || "string" != typeof e.data) throw new Error('"redacted_reasoning" parts expect an object with a "data" property.');
          return {
            type: "redacted_reasoning",
            value: {
              data: e.data
            }
          };
        }
      }, {
        code: "j",
        name: "reasoning_signature",
        parse: e => {
          if (null == e || "object" != typeof e || !("signature" in e) || "string" != typeof e.signature) throw new Error('"reasoning_signature" parts expect an object with a "signature" property.');
          return {
            type: "reasoning_signature",
            value: {
              signature: e.signature
            }
          };
        }
      }, {
        code: "k",
        name: "file",
        parse: e => {
          if (null == e || "object" != typeof e || !("data" in e) || "string" != typeof e.data || !("mimeType" in e) || "string" != typeof e.mimeType) throw new Error('"file" parts expect an object with a "data" and "mimeType" property.');
          return {
            type: "file",
            value: e
          };
        }
      }];
      Object.fromEntries(Ts.map(e => [e.code, e])), Object.fromEntries(Ts.map(e => [e.name, e.code])), Ts.map(e => e.code);
      function Cs(e, t) {
        const r = Ts.find(t => t.name === e);
        if (!r) throw new Error(`Invalid stream part type: ${e}`);
        return `${r.code}:${JSON.stringify(t)}\n`;
      }
      "\n".charCodeAt(0);
      "\n".charCodeAt(0);
      var Ps = Symbol.for("vercel.ai.schema");
      function As(e, {
        validate: t
      } = {}) {
        return {
          [Ps]: !0,
          _type: void 0,
          [Qn]: !0,
          jsonSchema: e,
          validate: t
        };
      }
      function Rs(e) {
        return "object" == typeof (t = e) && null !== t && Ps in t && !0 === t[Ps] && "jsonSchema" in t && "validate" in t ? e : function (e, t) {
          var r;
          const n = null != (r = null == t ? void 0 : t.useReferences) && r;
          return As((0, ws.Ay)(e, {
            $refStrategy: n ? "root" : "none",
            target: "jsonSchema7"
          }), {
            validate: t => {
              const r = e.safeParse(t);
              return r.success ? {
                success: !0,
                value: r.data
              } : {
                success: !1,
                error: r.error
              };
            }
          });
        }(e);
        var t;
      }
      var Ms = Object.defineProperty,
        Js = (e, t) => {
          for (var r in t) Ms(e, r, {
            get: t[r],
            enumerable: !0
          });
        };
      function Os(e, {
        contentType: t,
        dataStreamVersion: r
      }) {
        const n = new Headers(null != e ? e : {});
        return n.has("Content-Type") || n.set("Content-Type", t), void 0 !== r && n.set("X-Vercel-AI-Data-Stream", r), n;
      }
      function Bs(e, {
        contentType: t,
        dataStreamVersion: r
      }) {
        const n = {};
        if (null != e) for (const [t, r] of Object.entries(e)) n[t] = r;
        return null == n["Content-Type"] && (n["Content-Type"] = t), void 0 !== r && (n["X-Vercel-AI-Data-Stream"] = r), n;
      }
      function Ds({
        response: e,
        status: t,
        statusText: r,
        headers: n,
        stream: s
      }) {
        e.writeHead(null != t ? t : 200, r, n);
        const o = s.getReader();
        (async () => {
          try {
            for (;;) {
              const {
                done: t,
                value: r
              } = await o.read();
              if (t) break;
              e.write(r);
            }
          } catch (e) {
            throw e;
          } finally {
            e.end();
          }
        })();
      }
      var qs,
        Ns = "AI_InvalidArgumentError",
        Fs = `vercel.ai.error.${Ns}`,
        Us = Symbol.for(Fs),
        Ls = class extends Cr {
          constructor({
            parameter: e,
            value: t,
            message: r
          }) {
            super({
              name: Ns,
              message: `Invalid argument for parameter ${e}: ${r}`
            }), this[qs] = !0, this.parameter = e, this.value = t;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Fs);
          }
        };
      qs = Us;
      var $s,
        js = "AI_RetryError",
        Gs = `vercel.ai.error.${js}`,
        zs = Symbol.for(Gs),
        Ws = class extends Cr {
          constructor({
            message: e,
            reason: t,
            errors: r
          }) {
            super({
              name: js,
              message: e
            }), this[$s] = !0, this.reason = t, this.errors = r, this.lastError = r[r.length - 1];
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Gs);
          }
        };
      $s = zs;
      var Hs = ({
        maxRetries: e = 2,
        initialDelayInMs: t = 2e3,
        backoffFactor: r = 2
      } = {}) => async n => Ks(n, {
        maxRetries: e,
        delayInMs: t,
        backoffFactor: r
      });
      async function Ks(e, {
        maxRetries: t,
        delayInMs: r,
        backoffFactor: n
      }, s = []) {
        try {
          return await e();
        } catch (o) {
          if (Hn(o)) throw o;
          if (0 === t) throw o;
          const i = function (e) {
              return null == e ? "unknown error" : "string" == typeof e ? e : e instanceof Error ? e.message : JSON.stringify(e);
            }(o),
            a = [...s, o],
            c = a.length;
          if (c > t) throw new Ws({
            message: `Failed after ${c} attempts. Last error: ${i}`,
            reason: "maxRetriesExceeded",
            errors: a
          });
          if (o instanceof Error && Mr.isInstance(o) && !0 === o.isRetryable && c <= t) return await async function (e) {
            return null == e ? Promise.resolve() : new Promise(t => setTimeout(t, e));
          }(r), Ks(e, {
            maxRetries: t,
            delayInMs: n * r,
            backoffFactor: n
          }, a);
          if (1 === c) throw o;
          throw new Ws({
            message: `Failed after ${c} attempts with non-retryable error: '${i}'`,
            reason: "errorNotRetryable",
            errors: a
          });
        }
      }
      function Vs({
        maxRetries: e
      }) {
        if (null != e) {
          if (!Number.isInteger(e)) throw new Ls({
            parameter: "maxRetries",
            value: e,
            message: "maxRetries must be an integer"
          });
          if (e < 0) throw new Ls({
            parameter: "maxRetries",
            value: e,
            message: "maxRetries must be >= 0"
          });
        }
        const t = null != e ? e : 2;
        return {
          maxRetries: t,
          retry: Hs({
            maxRetries: t
          })
        };
      }
      function Ys({
        operationId: e,
        telemetry: t
      }) {
        return {
          "operation.name": `${e}${null != (null == t ? void 0 : t.functionId) ? ` ${t.functionId}` : ""}`,
          "resource.name": null == t ? void 0 : t.functionId,
          "ai.operationId": e,
          "ai.telemetry.functionId": null == t ? void 0 : t.functionId
        };
      }
      function Qs({
        model: e,
        settings: t,
        telemetry: r,
        headers: n
      }) {
        var s;
        return {
          "ai.model.provider": e.provider,
          "ai.model.id": e.modelId,
          ...Object.entries(t).reduce((e, [t, r]) => (e[`ai.settings.${t}`] = r, e), {}),
          ...Object.entries(null != (s = null == r ? void 0 : r.metadata) ? s : {}).reduce((e, [t, r]) => (e[`ai.telemetry.metadata.${t}`] = r, e), {}),
          ...Object.entries(null != n ? n : {}).reduce((e, [t, r]) => (void 0 !== r && (e[`ai.request.headers.${t}`] = r), e), {})
        };
      }
      var Xs = {
          startSpan: () => Zs,
          startActiveSpan: (e, t, r, n) => "function" == typeof t ? t(Zs) : "function" == typeof r ? r(Zs) : "function" == typeof n ? n(Zs) : void 0
        },
        Zs = {
          spanContext: () => eo,
          setAttribute() {
            return this;
          },
          setAttributes() {
            return this;
          },
          addEvent() {
            return this;
          },
          addLink() {
            return this;
          },
          addLinks() {
            return this;
          },
          setStatus() {
            return this;
          },
          updateName() {
            return this;
          },
          end() {
            return this;
          },
          isRecording: () => !1,
          recordException() {
            return this;
          }
        },
        eo = {
          traceId: "",
          spanId: "",
          traceFlags: 0
        };
      function to({
        isEnabled: e = !1,
        tracer: t
      } = {}) {
        return e ? t || gs.uP.getTracer("ai") : Xs;
      }
      function ro({
        name: e,
        tracer: t,
        attributes: r,
        fn: n,
        endWhenDone: s = !0
      }) {
        return t.startActiveSpan(e, {
          attributes: r
        }, async e => {
          try {
            const t = await n(e);
            return s && e.end(), t;
          } catch (t) {
            try {
              t instanceof Error ? (e.recordException({
                name: t.name,
                message: t.message,
                stack: t.stack
              }), e.setStatus({
                code: gs.sY.ERROR,
                message: t.message
              })) : e.setStatus({
                code: gs.sY.ERROR
              });
            } finally {
              e.end();
            }
            throw t;
          }
        });
      }
      function no({
        telemetry: e,
        attributes: t
      }) {
        return !0 !== (null == e ? void 0 : e.isEnabled) ? {} : Object.entries(t).reduce((t, [r, n]) => {
          if (void 0 === n) return t;
          if ("object" == typeof n && "input" in n && "function" == typeof n.input) {
            if (!1 === (null == e ? void 0 : e.recordInputs)) return t;
            const s = n.input();
            return void 0 === s ? t : {
              ...t,
              [r]: s
            };
          }
          if ("object" == typeof n && "output" in n && "function" == typeof n.output) {
            if (!1 === (null == e ? void 0 : e.recordOutputs)) return t;
            const s = n.output();
            return void 0 === s ? t : {
              ...t,
              [r]: s
            };
          }
          return {
            ...t,
            [r]: n
          };
        }, {});
      }
      var so = "AI_NoImageGeneratedError",
        oo = `vercel.ai.error.${so}`,
        io = Symbol.for(oo);
      var ao = class {
          constructor({
            data: e,
            mimeType: t
          }) {
            const r = e instanceof Uint8Array;
            this.base64Data = r ? void 0 : e, this.uint8ArrayData = r ? e : void 0, this.mimeType = t;
          }
          get base64() {
            return null == this.base64Data && (this.base64Data = hs(this.uint8ArrayData)), this.base64Data;
          }
          get uint8Array() {
            return null == this.uint8ArrayData && (this.uint8ArrayData = ms(this.base64Data)), this.uint8ArrayData;
          }
        },
        co = class extends ao {
          constructor(e) {
            super(e), this.type = "file";
          }
        },
        lo = [{
          mimeType: "image/gif",
          bytesPrefix: [71, 73, 70],
          base64Prefix: "R0lG"
        }, {
          mimeType: "image/png",
          bytesPrefix: [137, 80, 78, 71],
          base64Prefix: "iVBORw"
        }, {
          mimeType: "image/jpeg",
          bytesPrefix: [255, 216],
          base64Prefix: "/9j/"
        }, {
          mimeType: "image/webp",
          bytesPrefix: [82, 73, 70, 70],
          base64Prefix: "UklGRg"
        }, {
          mimeType: "image/bmp",
          bytesPrefix: [66, 77],
          base64Prefix: "Qk"
        }, {
          mimeType: "image/tiff",
          bytesPrefix: [73, 73, 42, 0],
          base64Prefix: "SUkqAA"
        }, {
          mimeType: "image/tiff",
          bytesPrefix: [77, 77, 0, 42],
          base64Prefix: "TU0AKg"
        }, {
          mimeType: "image/avif",
          bytesPrefix: [0, 0, 0, 32, 102, 116, 121, 112, 97, 118, 105, 102],
          base64Prefix: "AAAAIGZ0eXBhdmlm"
        }, {
          mimeType: "image/heic",
          bytesPrefix: [0, 0, 0, 32, 102, 116, 121, 112, 104, 101, 105, 99],
          base64Prefix: "AAAAIGZ0eXBoZWlj"
        }];
      function uo(e) {
        return "string" == typeof e && e.startsWith("SUQz") || "string" != typeof e && e.length > 10 && 73 === e[0] && 68 === e[1] && 51 === e[2] ? (e => {
          const t = "string" == typeof e ? ms(e) : e,
            r = (127 & t[6]) << 21 | (127 & t[7]) << 14 | (127 & t[8]) << 7 | 127 & t[9];
          return t.slice(r + 10);
        })(e) : e;
      }
      function po({
        data: e,
        signatures: t
      }) {
        const r = uo(e);
        for (const e of t) if ("string" == typeof r ? r.startsWith(e.base64Prefix) : r.length >= e.bytesPrefix.length && e.bytesPrefix.every((e, t) => r[t] === e)) return e.mimeType;
      }
      var mo,
        ho = "AI_NoObjectGeneratedError",
        fo = `vercel.ai.error.${ho}`,
        go = Symbol.for(fo),
        yo = class extends Cr {
          constructor({
            message: e = "No object generated.",
            cause: t,
            text: r,
            response: n,
            usage: s,
            finishReason: o
          }) {
            super({
              name: ho,
              message: e,
              cause: t
            }), this[mo] = !0, this.text = r, this.response = n, this.usage = s, this.finishReason = o;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, fo);
          }
        };
      mo = go;
      var wo,
        vo = "AI_DownloadError",
        _o = `vercel.ai.error.${vo}`,
        bo = Symbol.for(_o),
        So = class extends Cr {
          constructor({
            url: e,
            statusCode: t,
            statusText: r,
            cause: n,
            message: s = null == n ? `Failed to download ${e}: ${t} ${r}` : `Failed to download ${e}: ${n}`
          }) {
            super({
              name: vo,
              message: s,
              cause: n
            }), this[wo] = !0, this.url = e, this.statusCode = t, this.statusText = r;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, _o);
          }
        };
      async function ko({
        url: e
      }) {
        var t;
        const r = e.toString();
        try {
          const e = await fetch(r);
          if (!e.ok) throw new So({
            url: r,
            statusCode: e.status,
            statusText: e.statusText
          });
          return {
            data: new Uint8Array(await e.arrayBuffer()),
            mimeType: null != (t = e.headers.get("content-type")) ? t : void 0
          };
        } catch (e) {
          if (So.isInstance(e)) throw e;
          throw new So({
            url: r,
            cause: e
          });
        }
      }
      wo = bo;
      var xo,
        Eo = "AI_InvalidDataContentError",
        Io = `vercel.ai.error.${Eo}`,
        To = Symbol.for(Io),
        Co = class extends Cr {
          constructor({
            content: e,
            cause: t,
            message: r = `Invalid data content. Expected a base64 string, Uint8Array, ArrayBuffer, or Buffer, but got ${typeof e}.`
          }) {
            super({
              name: Eo,
              message: r,
              cause: t
            }), this[xo] = !0, this.content = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Io);
          }
        };
      xo = To;
      var Po = ys.KC([ys.Yj(), ys.Nl(Uint8Array), ys.Nl(ArrayBuffer), ys.Ie(e => {
        var t, r;
        return null != (r = null == (t = globalThis.Buffer) ? void 0 : t.isBuffer(e)) && r;
      }, {
        message: "Must be a Buffer"
      })]);
      function Ao(e) {
        return "string" == typeof e ? e : e instanceof ArrayBuffer ? hs(new Uint8Array(e)) : hs(e);
      }
      function Ro(e) {
        if (e instanceof Uint8Array) return e;
        if ("string" == typeof e) try {
          return ms(e);
        } catch (t) {
          throw new Co({
            message: "Invalid data content. Content string is not a base64-encoded media.",
            content: e,
            cause: t
          });
        }
        if (e instanceof ArrayBuffer) return new Uint8Array(e);
        throw new Co({
          content: e
        });
      }
      function Mo(e) {
        try {
          return new TextDecoder().decode(e);
        } catch (e) {
          throw new Error("Error decoding Uint8Array to text");
        }
      }
      var Jo,
        Oo = "AI_InvalidMessageRoleError",
        Bo = `vercel.ai.error.${Oo}`,
        Do = Symbol.for(Bo),
        qo = class extends Cr {
          constructor({
            role: e,
            message: t = `Invalid message role: '${e}'. Must be one of: "system", "user", "assistant", "tool".`
          }) {
            super({
              name: Oo,
              message: t
            }), this[Jo] = !0, this.role = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Bo);
          }
        };