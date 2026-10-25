var ri = {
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
        ni = {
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
        oi = {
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
        si = {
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
        ii = {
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
        ai = [ri, ni, oi, si, ii];
      ai.map(e => e.code);
      function li(e) {
        const t = ["ROOT"];
        let r = -1,
          n = null;
        function o(e, o, s) {
          switch (e) {
            case '"':
              r = o, t.pop(), t.push(s), t.push("INSIDE_STRING");
              break;
            case "f":
            case "t":
            case "n":
              r = o, n = o, t.pop(), t.push(s), t.push("INSIDE_LITERAL");
              break;
            case "-":
              t.pop(), t.push(s), t.push("INSIDE_NUMBER");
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
              r = o, t.pop(), t.push(s), t.push("INSIDE_NUMBER");
              break;
            case "{":
              r = o, t.pop(), t.push(s), t.push("INSIDE_OBJECT_START");
              break;
            case "[":
              r = o, t.pop(), t.push(s), t.push("INSIDE_ARRAY_START");
          }
        }
        function s(e, n) {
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
          const l = e[a];
          switch (t[t.length - 1]) {
            case "ROOT":
              o(l, a, "FINISH");
              break;
            case "INSIDE_OBJECT_START":
              switch (l) {
                case '"':
                  t.pop(), t.push("INSIDE_OBJECT_KEY");
                  break;
                case "}":
                  r = a, t.pop();
              }
              break;
            case "INSIDE_OBJECT_AFTER_COMMA":
              if ('"' === l) t.pop(), t.push("INSIDE_OBJECT_KEY");
              break;
            case "INSIDE_OBJECT_KEY":
              if ('"' === l) t.pop(), t.push("INSIDE_OBJECT_AFTER_KEY");
              break;
            case "INSIDE_OBJECT_AFTER_KEY":
              if (":" === l) t.pop(), t.push("INSIDE_OBJECT_BEFORE_VALUE");
              break;
            case "INSIDE_OBJECT_BEFORE_VALUE":
              o(l, a, "INSIDE_OBJECT_AFTER_VALUE");
              break;
            case "INSIDE_OBJECT_AFTER_VALUE":
              s(l, a);
              break;
            case "INSIDE_STRING":
              switch (l) {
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
              if ("]" === l) r = a, t.pop();else r = a, o(l, a, "INSIDE_ARRAY_AFTER_VALUE");
              break;
            case "INSIDE_ARRAY_AFTER_VALUE":
              switch (l) {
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
              o(l, a, "INSIDE_ARRAY_AFTER_VALUE");
              break;
            case "INSIDE_STRING_ESCAPE":
              t.pop(), r = a;
              break;
            case "INSIDE_NUMBER":
              switch (l) {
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
                  t.pop(), "INSIDE_ARRAY_AFTER_VALUE" === t[t.length - 1] && i(l, a), "INSIDE_OBJECT_AFTER_VALUE" === t[t.length - 1] && s(l, a);
                  break;
                case "}":
                  t.pop(), "INSIDE_OBJECT_AFTER_VALUE" === t[t.length - 1] && s(l, a);
                  break;
                case "]":
                  t.pop(), "INSIDE_ARRAY_AFTER_VALUE" === t[t.length - 1] && i(l, a);
                  break;
                default:
                  t.pop();
              }
              break;
            case "INSIDE_LITERAL":
              {
                const o = e.substring(n, a + 1);
                "false".startsWith(o) || "true".startsWith(o) || "null".startsWith(o) ? r = a : (t.pop(), "INSIDE_OBJECT_AFTER_VALUE" === t[t.length - 1] ? s(l, a) : "INSIDE_ARRAY_AFTER_VALUE" === t[t.length - 1] && i(l, a));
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
      function ci(e) {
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
          text: li(e)
        }), t.success ? {
          value: t.value,
          state: "repaired-parse"
        } : {
          value: void 0,
          state: "failed-parse"
        });
      }
      var ui = [{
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
      Object.fromEntries(ui.map(e => [e.code, e])), Object.fromEntries(ui.map(e => [e.name, e.code])), ui.map(e => e.code);
      function di(e, t) {
        const r = ui.find(t => t.name === e);
        if (!r) throw new Error(`Invalid stream part type: ${e}`);
        return `${r.code}:${JSON.stringify(t)}\n`;
      }
      "\n".charCodeAt(0);
      "\n".charCodeAt(0);
      var pi = Symbol.for("vercel.ai.schema");
      function hi(e, {
        validate: t
      } = {}) {
        return {
          [pi]: !0,
          _type: void 0,
          [Zo]: !0,
          jsonSchema: e,
          validate: t
        };
      }
      function mi(e) {
        return "object" == typeof (t = e) && null !== t && pi in t && !0 === t[pi] && "jsonSchema" in t && "validate" in t ? e : function (e, t) {
          var r;
          const n = null != (r = null == t ? void 0 : t.useReferences) && r;
          return hi(ti(e, {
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
      var fi = Object.defineProperty,
        gi = (e, t) => {
          for (var r in t) fi(e, r, {
            get: t[r],
            enumerable: !0
          });
        };
      function yi(e, {
        contentType: t,
        dataStreamVersion: r
      }) {
        const n = new Headers(null != e ? e : {});
        return n.has("Content-Type") || n.set("Content-Type", t), void 0 !== r && n.set("X-Vercel-AI-Data-Stream", r), n;
      }
      function vi(e, {
        contentType: t,
        dataStreamVersion: r
      }) {
        const n = {};
        if (null != e) for (const [t, r] of Object.entries(e)) n[t] = r;
        return null == n["Content-Type"] && (n["Content-Type"] = t), void 0 !== r && (n["X-Vercel-AI-Data-Stream"] = r), n;
      }
      function wi({
        response: e,
        status: t,
        statusText: r,
        headers: n,
        stream: o
      }) {
        e.writeHead(null != t ? t : 200, r, n);
        const s = o.getReader();
        (async () => {
          try {
            for (;;) {
              const {
                done: t,
                value: r
              } = await s.read();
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
      var bi,
        _i = "AI_InvalidArgumentError",
        Si = `vercel.ai.error.${_i}`,
        xi = Symbol.for(Si),
        ki = class extends In {
          constructor({
            parameter: e,
            value: t,
            message: r
          }) {
            super({
              name: _i,
              message: `Invalid argument for parameter ${e}: ${r}`
            }), this[bi] = !0, this.parameter = e, this.value = t;
          }
          static isInstance(e) {
            return In.hasMarker(e, Si);
          }
        };
      bi = xi;
      var Ti,
        Ei = "AI_RetryError",
        Ci = `vercel.ai.error.${Ei}`,
        Ii = Symbol.for(Ci),
        Ai = class extends In {
          constructor({
            message: e,
            reason: t,
            errors: r
          }) {
            super({
              name: Ei,
              message: e
            }), this[Ti] = !0, this.reason = t, this.errors = r, this.lastError = r[r.length - 1];
          }
          static isInstance(e) {
            return In.hasMarker(e, Ci);
          }
        };
      Ti = Ii;
      var Pi = ({
        maxRetries: e = 2,
        initialDelayInMs: t = 2e3,
        backoffFactor: r = 2
      } = {}) => async n => Mi(n, {
        maxRetries: e,
        delayInMs: t,
        backoffFactor: r
      });
      async function Mi(e, {
        maxRetries: t,
        delayInMs: r,
        backoffFactor: n
      }, o = []) {
        try {
          return await e();
        } catch (s) {
          if (Go(s)) throw s;
          if (0 === t) throw s;
          const i = function (e) {
              return null == e ? "unknown error" : "string" == typeof e ? e : e instanceof Error ? e.message : JSON.stringify(e);
            }(s),
            a = [...o, s],
            l = a.length;
          if (l > t) throw new Ai({
            message: `Failed after ${l} attempts. Last error: ${i}`,
            reason: "maxRetriesExceeded",
            errors: a
          });
          if (s instanceof Error && Rn.isInstance(s) && !0 === s.isRetryable && l <= t) return await async function (e) {
            return null == e ? Promise.resolve() : new Promise(t => setTimeout(t, e));
          }(r), Mi(e, {
            maxRetries: t,
            delayInMs: n * r,
            backoffFactor: n
          }, a);
          if (1 === l) throw s;
          throw new Ai({
            message: `Failed after ${l} attempts with non-retryable error: '${i}'`,
            reason: "errorNotRetryable",
            errors: a
          });
        }
      }
      function Ri({
        maxRetries: e
      }) {
        if (null != e) {
          if (!Number.isInteger(e)) throw new ki({
            parameter: "maxRetries",
            value: e,
            message: "maxRetries must be an integer"
          });
          if (e < 0) throw new ki({
            parameter: "maxRetries",
            value: e,
            message: "maxRetries must be >= 0"
          });
        }
        const t = null != e ? e : 2;
        return {
          maxRetries: t,
          retry: Pi({
            maxRetries: t
          })
        };
      }
      function Oi({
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
      function Di({
        model: e,
        settings: t,
        telemetry: r,
        headers: n
      }) {
        var o;
        return {
          "ai.model.provider": e.provider,
          "ai.model.id": e.modelId,
          ...Object.entries(t).reduce((e, [t, r]) => (e[`ai.settings.${t}`] = r, e), {}),
          ...Object.entries(null != (o = null == r ? void 0 : r.metadata) ? o : {}).reduce((e, [t, r]) => (e[`ai.telemetry.metadata.${t}`] = r, e), {}),
          ...Object.entries(null != n ? n : {}).reduce((e, [t, r]) => (void 0 !== r && (e[`ai.request.headers.${t}`] = r), e), {})
        };
      }
      var Ni = {
          startSpan: () => Fi,
          startActiveSpan: (e, t, r, n) => "function" == typeof t ? t(Fi) : "function" == typeof r ? r(Fi) : "function" == typeof n ? n(Fi) : void 0
        },
        Fi = {
          spanContext: () => Li,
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
        Li = {
          traceId: "",
          spanId: "",
          traceFlags: 0
        };
      function Ui({
        isEnabled: e = !1,
        tracer: t
      } = {}) {
        return e ? t || gs.uP.getTracer("ai") : Ni;
      }
      function Bi({
        name: e,
        tracer: t,
        attributes: r,
        fn: n,
        endWhenDone: o = !0
      }) {
        return t.startActiveSpan(e, {
          attributes: r
        }, async e => {
          try {
            const t = await n(e);
            return o && e.end(), t;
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
      function $i({
        telemetry: e,
        attributes: t
      }) {
        return !0 !== (null == e ? void 0 : e.isEnabled) ? {} : Object.entries(t).reduce((t, [r, n]) => {
          if (void 0 === n) return t;
          if ("object" == typeof n && "input" in n && "function" == typeof n.input) {
            if (!1 === (null == e ? void 0 : e.recordInputs)) return t;
            const o = n.input();
            return void 0 === o ? t : {
              ...t,
              [r]: o
            };
          }
          if ("object" == typeof n && "output" in n && "function" == typeof n.output) {
            if (!1 === (null == e ? void 0 : e.recordOutputs)) return t;
            const o = n.output();
            return void 0 === o ? t : {
              ...t,
              [r]: o
            };
          }
          return {
            ...t,
            [r]: n
          };
        }, {});
      }
      var qi = "AI_NoImageGeneratedError",
        ji = `vercel.ai.error.${qi}`,
        Ji = Symbol.for(ji);
      var zi = class {
          constructor({
            data: e,
            mimeType: t
          }) {
            const r = e instanceof Uint8Array;
            this.base64Data = r ? void 0 : e, this.uint8ArrayData = r ? e : void 0, this.mimeType = t;
          }
          get base64() {
            return null == this.base64Data && (this.base64Data = ms(this.uint8ArrayData)), this.base64Data;
          }
          get uint8Array() {
            return null == this.uint8ArrayData && (this.uint8ArrayData = hs(this.base64Data)), this.uint8ArrayData;
          }
        },
        Hi = class extends zi {
          constructor(e) {
            super(e), this.type = "file";
          }
        },
        Wi = [{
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
      function Gi(e) {
        return "string" == typeof e && e.startsWith("SUQz") || "string" != typeof e && e.length > 10 && 73 === e[0] && 68 === e[1] && 51 === e[2] ? (e => {
          const t = "string" == typeof e ? hs(e) : e,
            r = (127 & t[6]) << 21 | (127 & t[7]) << 14 | (127 & t[8]) << 7 | 127 & t[9];
          return t.slice(r + 10);
        })(e) : e;
      }
      function Yi({
        data: e,
        signatures: t
      }) {
        const r = Gi(e);
        for (const e of t) if ("string" == typeof r ? r.startsWith(e.base64Prefix) : r.length >= e.bytesPrefix.length && e.bytesPrefix.every((e, t) => r[t] === e)) return e.mimeType;
      }
      var Vi,
        Ki = "AI_NoObjectGeneratedError",
        Zi = `vercel.ai.error.${Ki}`,
        Xi = Symbol.for(Zi),
        Qi = class extends In {
          constructor({
            message: e = "No object generated.",
            cause: t,
            text: r,
            response: n,
            usage: o,
            finishReason: s
          }) {
            super({
              name: Ki,
              message: e,
              cause: t
            }), this[Vi] = !0, this.text = r, this.response = n, this.usage = o, this.finishReason = s;
          }
          static isInstance(e) {
            return In.hasMarker(e, Zi);
          }
        };
      Vi = Xi;
      var ea,
        ta = "AI_DownloadError",
        ra = `vercel.ai.error.${ta}`,
        na = Symbol.for(ra),
        oa = class extends In {
          constructor({
            url: e,
            statusCode: t,
            statusText: r,
            cause: n,
            message: o = null == n ? `Failed to download ${e}: ${t} ${r}` : `Failed to download ${e}: ${n}`
          }) {
            super({
              name: ta,
              message: o,
              cause: n
            }), this[ea] = !0, this.url = e, this.statusCode = t, this.statusText = r;
          }
          static isInstance(e) {
            return In.hasMarker(e, ra);
          }
        };
      async function sa({
        url: e
      }) {
        var t;
        const r = e.toString();
        try {
          const e = await fetch(r);
          if (!e.ok) throw new oa({
            url: r,
            statusCode: e.status,
            statusText: e.statusText
          });
          return {
            data: new Uint8Array(await e.arrayBuffer()),
            mimeType: null != (t = e.headers.get("content-type")) ? t : void 0
          };
        } catch (e) {
          if (oa.isInstance(e)) throw e;
          throw new oa({
            url: r,
            cause: e
          });
        }
      }
      ea = na;
      var ia,
        aa = "AI_InvalidDataContentError",
        la = `vercel.ai.error.${aa}`,
        ca = Symbol.for(la),
        ua = class extends In {
          constructor({
            content: e,
            cause: t,
            message: r = `Invalid data content. Expected a base64 string, Uint8Array, ArrayBuffer, or Buffer, but got ${typeof e}.`
          }) {
            super({
              name: aa,
              message: r,
              cause: t
            }), this[ia] = !0, this.content = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, la);
          }
        };
      ia = ca;
      var da = ys.KC([ys.Yj(), ys.Nl(Uint8Array), ys.Nl(ArrayBuffer), ys.Ie(e => {
        var t, r;
        return null != (r = null == (t = globalThis.Buffer) ? void 0 : t.isBuffer(e)) && r;
      }, {
        message: "Must be a Buffer"
      })]);
      function pa(e) {
        return "string" == typeof e ? e : e instanceof ArrayBuffer ? ms(new Uint8Array(e)) : ms(e);
      }
      function ha(e) {
        if (e instanceof Uint8Array) return e;
        if ("string" == typeof e) try {
          return hs(e);
        } catch (t) {
          throw new ua({
            message: "Invalid data content. Content string is not a base64-encoded media.",
            content: e,
            cause: t
          });
        }
        if (e instanceof ArrayBuffer) return new Uint8Array(e);
        throw new ua({
          content: e
        });
      }
      function ma(e) {
        try {
          return new TextDecoder().decode(e);
        } catch (e) {
          throw new Error("Error decoding Uint8Array to text");
        }
      }
      var fa,
        ga = "AI_InvalidMessageRoleError",
        ya = `vercel.ai.error.${ga}`,
        va = Symbol.for(ya),
        wa = class extends In {
          constructor({
            role: e,
            message: t = `Invalid message role: '${e}'. Must be one of: "system", "user", "assistant", "tool".`
          }) {
            super({
              name: ga,
              message: t
            }), this[fa] = !0, this.role = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, ya);
          }
        };