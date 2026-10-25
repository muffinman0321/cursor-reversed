function M4e(e) {
        const t = new R4e();
        return e.pipeThrough(new TransformStream({
          transform(e, r) {
            if ("text-delta" === e.type) for (const n of t.push(e.textDelta)) r.enqueue("reasoning" === n.type ? {
              type: "reasoning",
              textDelta: n.text
            } : {
              type: "text-delta",
              textDelta: n.text
            });else r.enqueue(e);
          },
          flush(e) {
            for (const r of t.flush()) e.enqueue("reasoning" === r.type ? {
              type: "reasoning",
              textDelta: r.text
            } : {
              type: "text-delta",
              textDelta: r.text
            });
          }
        }));
      }
      class R4e {
        constructor() {
          this.buffer = "";
        }
        push(e) {
          return this.buffer += e, this.drain(!1);
        }
        flush() {
          return this.drain(!0);
        }
        drain(e) {
          const t = [];
          for (;;) {
            const r = this.buffer.indexOf(m4e);
            if (-1 === r) {
              const r = N4e(this.buffer, m4e),
                n = this.buffer.length - r;
              return n > 0 && (O4e(t, {
                type: "text",
                text: this.buffer.slice(0, n)
              }), this.buffer = this.buffer.slice(n)), e && this.buffer.length > 0 && (O4e(t, {
                type: "text",
                text: this.buffer
              }), this.buffer = ""), t;
            }
            if (r > 0) {
              O4e(t, {
                type: "text",
                text: this.buffer.slice(0, r)
              }), this.buffer = this.buffer.slice(r);
              continue;
            }
            const n = this.buffer.slice(24),
              o = D4e(n);
            if (o === n.length) return e && this.buffer.length > 0 && (O4e(t, {
              type: "text",
              text: this.buffer
            }), this.buffer = ""), t;
            if (n[o] !== f4e) {
              O4e(t, {
                type: "text",
                text: m4e
              }), this.buffer = n;
              continue;
            }
            const s = n.slice(0, o),
              i = b4e(s);
            void 0 !== i && i.length > 0 ? O4e(t, {
              type: "reasoning",
              text: i
            }) : O4e(t, {
              type: "text",
              text: `${m4e}${s}${f4e}`
            }), this.buffer = n.slice(o + 1);
          }
        }
      }
      function O4e(e, t) {
        const r = e.at(-1);
        "text" !== t.type || "text" !== r?.type ? e.push(t) : r.text += t.text;
      }
      function D4e(e) {
        let t = 0;
        for (; t < e.length;) {
          const r = e.charCodeAt(t);
          if (!(r >= 48 && r <= 57 || r >= 65 && r <= 90 || r >= 97 && r <= 122 || 45 === r || 95 === r)) break;
          t += 1;
        }
        return t;
      }
      function N4e(e, t) {
        for (let r = Math.min(e.length, t.length - 1); r > 0; r--) if (t.startsWith(e.slice(e.length - r))) return r;
        return 0;
      }
      function F4e(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      const L4e = {
          id: "grok-build",
          displayName: "Grok 4.5",
          contextLength: 5e5,
          supportsReasoning: !0,
          defaultSelected: !0
        },
        U4e = {
          id: "grok-composer-2.5",
          displayName: "Composer 2.5"
        },
        B4e = new Map([["grok-composer-2.5", [L4e, U4e]], ["spacex-catalog", [L4e, U4e]]]);
      function $4e(e) {
        return B4e.get(e.trim()) ?? [];
      }
      const q4e = "__cursor_gemini_thought__",
        j4e = new RegExp(`${q4e}[A-Za-z0-9_-]*`, "g");
      function J4e(e, t) {
        return {
          ...e,
          body: t.includes(q4e) ? t.replace(j4e, "") : t
        };
      }
      function z4e(e, t) {
        return Array.isArray(e.messages) ? {
          ...e,
          messages: e.messages.map(e => function (e, t) {
            if (!K4e(e)) return e;
            if ("tool" === e.role) return function (e) {
              if ("string" != typeof e.tool_call_id) return e;
              const t = V4e(e.tool_call_id);
              return void 0 === t ? e : {
                ...e,
                tool_call_id: t.toolCallId
              };
            }(e);
            if ("assistant" !== e.role || !Array.isArray(e.tool_calls)) return e;
            return {
              ...e,
              tool_calls: e.tool_calls.map(e => function (e, t) {
                if (!K4e(e) || "string" != typeof e.id) return e;
                const r = V4e(e.id);
                if (void 0 === r) return e;
                const n = {
                  ...e,
                  id: r.toolCallId
                };
                r.metadata.modelId === t && function (e, t) {
                  if ("topLevel" === t.shape) return void (e.thoughtSignature = t.value);
                  const r = K4e(e.extra_content) ? {
                      ...e.extra_content
                    } : {},
                    n = K4e(r.google) ? {
                      ...r.google
                    } : {};
                  n.thought_signature = t.value, r.google = n, e.extra_content = r;
                }(n, r.metadata.signature);
                return n;
              }(e, t))
            };
          }(e, t))
        } : e;
      }
      function H4e(e, t, r) {
        const n = e.endsWith("\r\n") ? "\r\n" : e.endsWith("\n") ? "\n" : "",
          o = e.slice(0, e.length - n.length);
        if (!o.startsWith("data:")) return e;
        const s = o.slice(5).trimStart();
        if ("" === s || "[DONE]" === s) return e;
        let i;
        try {
          i = JSON.parse(s);
        } catch {
          return e;
        }
        if (!K4e(i) || !Array.isArray(i.choices)) return e;
        let a = !1;
        for (const e of i.choices) {
          if (!K4e(e) || !K4e(e.delta)) continue;
          const n = e.delta,
            o = "number" == typeof e.index ? e.index : void 0,
            s = G4e(n.content);
          if (void 0 !== s && void 0 !== o && t.set(o, s), void 0 !== s && Array.isArray(n.content)) {
            const e = n.content[0];
            n.content = K4e(e) && "string" == typeof e.text ? e.text : "", a = !0;
          }
          if (Array.isArray(n.tool_calls)) for (const e of n.tool_calls) {
            if (!K4e(e) || "string" != typeof e.id) continue;
            const n = W4e(e) ?? s ?? (void 0 !== o ? t.get(o) : void 0);
            void 0 !== n && void 0 !== r && (e.id = Y4e(e.id, {
              modelId: r,
              signature: n
            }), a = !0);
          }
        }
        return a ? `data: ${JSON.stringify(i)}${n}` : e;
      }
      function W4e(e) {
        if ("string" == typeof e.thoughtSignature && e.thoughtSignature.length > 0) return {
          shape: "topLevel",
          value: e.thoughtSignature
        };
        if (!K4e(e.extra_content)) return;
        const t = e.extra_content.google;
        return K4e(t) && "string" == typeof t.thought_signature && t.thought_signature.length > 0 ? {
          shape: "nested",
          value: t.thought_signature
        } : void 0;
      }
      function G4e(e) {
        if (!Array.isArray(e)) return;
        const t = e[0];
        return K4e(t) && "string" == typeof t.thoughtSignature && t.thoughtSignature.length > 0 ? {
          shape: "topLevel",
          value: t.thoughtSignature
        } : void 0;
      }
      function Y4e(e, t) {
        if (void 0 !== V4e(e)) return e;
        const r = Buffer.from(JSON.stringify(t), "utf8").toString("base64url");
        return `${e}${q4e}${r}`;
      }
      function V4e(e) {
        const t = e.lastIndexOf(q4e);
        if (-1 === t) return;
        const r = e.slice(0, t),
          n = e.slice(t + 25);
        if (0 !== r.length && 0 !== n.length) try {
          const e = JSON.parse(Buffer.from(n, "base64url").toString("utf8"));
          if (!K4e(e) || "string" != typeof e.modelId || 0 === e.modelId.length || !K4e(e.signature) || "nested" !== e.signature.shape && "topLevel" !== e.signature.shape || "string" != typeof e.signature.value || 0 === e.signature.value.length) return;
          return {
            toolCallId: r,
            metadata: {
              modelId: e.modelId,
              signature: {
                shape: e.signature.shape,
                value: e.signature.value
              }
            }
          };
        } catch {
          return;
        }
      }
      function K4e(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      function Z4e(e, t, r) {
        const n = "openai_compatible" === r && function (e) {
          const t = E(e)?.id;
          return "gemini" === t || "gemini-no-effort" === t;
        }(t);
        return async (r, o) => {
          const s = function (e) {
              if (x3e(e?.body)) {
                const t = e.body.value,
                  r = "string" == typeof t.model ? t.model : void 0;
                return {
                  init: J4e(e, JSON.stringify(z4e(t, r))),
                  modelId: r
                };
              }
              if ("string" != typeof e?.body || !e.body.includes(q4e)) return {
                init: e,
                modelId: void 0
              };
              let t;
              try {
                t = JSON.parse(e.body);
              } catch {
                return {
                  init: J4e(e, e.body),
                  modelId: void 0
                };
              }
              if (!K4e(t)) return {
                init: J4e(e, e.body),
                modelId: void 0
              };
              const r = "string" == typeof t.model ? t.model : void 0;
              return {
                init: J4e(e, JSON.stringify(z4e(t, r))),
                modelId: r
              };
            }(o),
            i = await e(r, s.init);
          return n ? function (e, t) {
            if (null === e.body || !e.headers.get("content-type")?.includes("text/event-stream")) return e;
            const r = new TextDecoder(),
              n = new TextEncoder(),
              o = new Map();
            let s = "";
            const i = e.body.pipeThrough(new TransformStream({
              transform(e, i) {
                s += r.decode(e, {
                  stream: !0
                });
                let a = s.indexOf("\n");
                for (; -1 !== a;) {
                  const e = s.slice(0, a + 1);
                  s = s.slice(a + 1), i.enqueue(n.encode(H4e(e, o, t))), a = s.indexOf("\n");
                }
              },
              flush(e) {
                s += r.decode(), s.length > 0 && e.enqueue(n.encode(H4e(s, o, t)));
              }
            }));
            return new Response(i, {
              status: e.status,
              statusText: e.statusText,
              headers: e.headers
            });
          }(i, s.modelId ?? t) : i;
        };
      }
      class X4e extends Error {
        constructor(e) {
          super(`Provider stream ended without a terminal finish reason (finishReason=${e ?? "none"}) — connection likely dropped mid-stream`), this.name = "LocalIncompleteStreamError", this.finishReason = e;
        }
      }
      const Q4e = new Set(["unknown"]);
      function e5e(e) {
        const t = async t => {
          const r = await e.doStream(t);
          let n,
            o = !1,
            s = !1;
          const i = r.stream.pipeThrough(new TransformStream({
            transform(e, t) {
              "finish" === e.type ? n = e.finishReason : "error" === e.type ? o = !0 : "reasoning" === e.type ? s = !0 : "reasoning-signature" === e.type ? (s || t.enqueue({
                type: "reasoning",
                textDelta: ""
              }), s = !1) : "redacted-reasoning" === e.type && (s = !1), t.enqueue(e);
            },
            flush() {
              if (!o && (void 0 === n || Q4e.has(n))) throw new X4e(n);
            }
          }));
          return {
            ...r,
            stream: i
          };
        };
        return new Proxy(e, {
          get(e, r) {
            if ("doStream" === r) return t;
            const n = Reflect.get(e, r, e);
            return "function" == typeof n ? n.bind(e) : n;
          }
        });
      }
      function t5e(e) {
        var t, r;
        return null != (r = null == (t = null == e ? void 0 : e.content) ? void 0 : t.map(({
          token: e,
          logprob: t,
          top_logprobs: r
        }) => ({
          token: e,
          logprob: t,
          topLogprobs: r ? r.map(({
            token: e,
            logprob: t
          }) => ({
            token: e,
            logprob: t
          })) : []
        }))) ? r : void 0;
      }
      function r5e(e) {
        switch (e) {
          case "stop":
            return "stop";
          case "length":
            return "length";
          case "content_filter":
            return "content-filter";
          case "function_call":
          case "tool_calls":
            return "tool-calls";
          default:
            return "unknown";
        }
      }
      var n5e = ys.Ik({
          error: ys.Ik({
            message: ys.Yj(),
            type: ys.Yj().nullish(),
            param: ys.bz().nullish(),
            code: ys.KC([ys.Yj(), ys.ai()]).nullish()
          })
        }),
        o5e = ls({
          errorSchema: n5e,
          errorToMessage: e => e.error.message
        });
      function s5e({
        id: e,
        model: t,
        created: r
      }) {
        return {
          id: null != e ? e : void 0,
          modelId: null != t ? t : void 0,
          timestamp: null != r ? new Date(1e3 * r) : void 0
        };
      }