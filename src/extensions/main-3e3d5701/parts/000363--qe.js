function $qe(e) {
        const t = new jqe();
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
      class jqe {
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
            const r = this.buffer.indexOf(Eqe);
            if (-1 === r) {
              const r = Wqe(this.buffer, Eqe),
                n = this.buffer.length - r;
              return n > 0 && (Gqe(t, {
                type: "text",
                text: this.buffer.slice(0, n)
              }), this.buffer = this.buffer.slice(n)), e && this.buffer.length > 0 && (Gqe(t, {
                type: "text",
                text: this.buffer
              }), this.buffer = ""), t;
            }
            if (r > 0) {
              Gqe(t, {
                type: "text",
                text: this.buffer.slice(0, r)
              }), this.buffer = this.buffer.slice(r);
              continue;
            }
            const n = this.buffer.slice(24),
              s = zqe(n);
            if (s === n.length) return e && this.buffer.length > 0 && (Gqe(t, {
              type: "text",
              text: this.buffer
            }), this.buffer = ""), t;
            if (n[s] !== Iqe) {
              Gqe(t, {
                type: "text",
                text: Eqe
              }), this.buffer = n;
              continue;
            }
            const o = n.slice(0, s),
              i = Rqe(o);
            void 0 !== i && i.length > 0 ? Gqe(t, {
              type: "reasoning",
              text: i
            }) : Gqe(t, {
              type: "text",
              text: `${Eqe}${o}${Iqe}`
            }), this.buffer = n.slice(s + 1);
          }
        }
      }
      function Gqe(e, t) {
        const r = e.at(-1);
        "text" !== t.type || "text" !== r?.type ? e.push(t) : r.text += t.text;
      }
      function zqe(e) {
        let t = 0;
        for (; t < e.length;) {
          const r = e.charCodeAt(t);
          if (!(r >= 48 && r <= 57 || r >= 65 && r <= 90 || r >= 97 && r <= 122 || 45 === r || 95 === r)) break;
          t += 1;
        }
        return t;
      }
      function Wqe(e, t) {
        for (let r = Math.min(e.length, t.length - 1); r > 0; r--) if (t.startsWith(e.slice(e.length - r))) return r;
        return 0;
      }
      function Hqe(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      const Kqe = {
          id: "grok-build",
          displayName: "Grok 4.5",
          contextLength: 5e5,
          supportsReasoning: !0,
          defaultSelected: !0
        },
        Vqe = {
          id: "grok-composer-2.5",
          displayName: "Composer 2.5"
        },
        Yqe = new Map([["grok-composer-2.5", [Kqe, Vqe]], ["spacex-catalog", [Kqe, Vqe]]]);
      function Qqe(e) {
        return Yqe.get(e.trim()) ?? [];
      }
      const Xqe = "__cursor_gemini_thought__",
        Zqe = new RegExp(`${Xqe}[A-Za-z0-9_-]*`, "g");
      function eNe(e, t) {
        return {
          ...e,
          body: t.includes(Xqe) ? t.replace(Zqe, "") : t
        };
      }
      function tNe(e, t) {
        return Array.isArray(e.messages) ? {
          ...e,
          messages: e.messages.map(e => function (e, t) {
            if (!aNe(e)) return e;
            if ("tool" === e.role) return function (e) {
              if ("string" != typeof e.tool_call_id) return e;
              const t = iNe(e.tool_call_id);
              return void 0 === t ? e : {
                ...e,
                tool_call_id: t.toolCallId
              };
            }(e);
            if ("assistant" !== e.role || !Array.isArray(e.tool_calls)) return e;
            return {
              ...e,
              tool_calls: e.tool_calls.map(e => function (e, t) {
                if (!aNe(e) || "string" != typeof e.id) return e;
                const r = iNe(e.id);
                if (void 0 === r) return e;
                const n = {
                  ...e,
                  id: r.toolCallId
                };
                r.metadata.modelId === t && function (e, t) {
                  if ("topLevel" === t.shape) return void (e.thoughtSignature = t.value);
                  const r = aNe(e.extra_content) ? {
                      ...e.extra_content
                    } : {},
                    n = aNe(r.google) ? {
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
      function rNe(e, t, r) {
        const n = e.endsWith("\r\n") ? "\r\n" : e.endsWith("\n") ? "\n" : "",
          s = e.slice(0, e.length - n.length);
        if (!s.startsWith("data:")) return e;
        const o = s.slice(5).trimStart();
        if ("" === o || "[DONE]" === o) return e;
        let i;
        try {
          i = JSON.parse(o);
        } catch {
          return e;
        }
        if (!aNe(i) || !Array.isArray(i.choices)) return e;
        let a = !1;
        for (const e of i.choices) {
          if (!aNe(e) || !aNe(e.delta)) continue;
          const n = e.delta,
            s = "number" == typeof e.index ? e.index : void 0,
            o = sNe(n.content);
          if (void 0 !== o && void 0 !== s && t.set(s, o), void 0 !== o && Array.isArray(n.content)) {
            const e = n.content[0];
            n.content = aNe(e) && "string" == typeof e.text ? e.text : "", a = !0;
          }
          if (Array.isArray(n.tool_calls)) for (const e of n.tool_calls) {
            if (!aNe(e) || "string" != typeof e.id) continue;
            const n = nNe(e) ?? o ?? (void 0 !== s ? t.get(s) : void 0);
            void 0 !== n && void 0 !== r && (e.id = oNe(e.id, {
              modelId: r,
              signature: n
            }), a = !0);
          }
        }
        return a ? `data: ${JSON.stringify(i)}${n}` : e;
      }
      function nNe(e) {
        if ("string" == typeof e.thoughtSignature && e.thoughtSignature.length > 0) return {
          shape: "topLevel",
          value: e.thoughtSignature
        };
        if (!aNe(e.extra_content)) return;
        const t = e.extra_content.google;
        return aNe(t) && "string" == typeof t.thought_signature && t.thought_signature.length > 0 ? {
          shape: "nested",
          value: t.thought_signature
        } : void 0;
      }
      function sNe(e) {
        if (!Array.isArray(e)) return;
        const t = e[0];
        return aNe(t) && "string" == typeof t.thoughtSignature && t.thoughtSignature.length > 0 ? {
          shape: "topLevel",
          value: t.thoughtSignature
        } : void 0;
      }
      function oNe(e, t) {
        if (void 0 !== iNe(e)) return e;
        const r = Buffer.from(JSON.stringify(t), "utf8").toString("base64url");
        return `${e}${Xqe}${r}`;
      }
      function iNe(e) {
        const t = e.lastIndexOf(Xqe);
        if (-1 === t) return;
        const r = e.slice(0, t),
          n = e.slice(t + 25);
        if (0 !== r.length && 0 !== n.length) try {
          const e = JSON.parse(Buffer.from(n, "base64url").toString("utf8"));
          if (!aNe(e) || "string" != typeof e.modelId || 0 === e.modelId.length || !aNe(e.signature) || "nested" !== e.signature.shape && "topLevel" !== e.signature.shape || "string" != typeof e.signature.value || 0 === e.signature.value.length) return;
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
      function aNe(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      function cNe(e, t, r) {
        const n = "openai_compatible" === r && function (e) {
          const t = I(e)?.id;
          return "gemini" === t || "gemini-no-effort" === t;
        }(t);
        return async (r, s) => {
          const o = function (e) {
              if (ODe(e?.body)) {
                const t = e.body.value,
                  r = "string" == typeof t.model ? t.model : void 0;
                return {
                  init: eNe(e, JSON.stringify(tNe(t, r))),
                  modelId: r
                };
              }
              if ("string" != typeof e?.body || !e.body.includes(Xqe)) return {
                init: e,
                modelId: void 0
              };
              let t;
              try {
                t = JSON.parse(e.body);
              } catch {
                return {
                  init: eNe(e, e.body),
                  modelId: void 0
                };
              }
              if (!aNe(t)) return {
                init: eNe(e, e.body),
                modelId: void 0
              };
              const r = "string" == typeof t.model ? t.model : void 0;
              return {
                init: eNe(e, JSON.stringify(tNe(t, r))),
                modelId: r
              };
            }(s),
            i = await e(r, o.init);
          return n ? function (e, t) {
            if (null === e.body || !e.headers.get("content-type")?.includes("text/event-stream")) return e;
            const r = new TextDecoder(),
              n = new TextEncoder(),
              s = new Map();
            let o = "";
            const i = e.body.pipeThrough(new TransformStream({
              transform(e, i) {
                o += r.decode(e, {
                  stream: !0
                });
                let a = o.indexOf("\n");
                for (; -1 !== a;) {
                  const e = o.slice(0, a + 1);
                  o = o.slice(a + 1), i.enqueue(n.encode(rNe(e, s, t))), a = o.indexOf("\n");
                }
              },
              flush(e) {
                o += r.decode(), o.length > 0 && e.enqueue(n.encode(rNe(o, s, t)));
              }
            }));
            return new Response(i, {
              status: e.status,
              statusText: e.statusText,
              headers: e.headers
            });
          }(i, o.modelId ?? t) : i;
        };
      }
      class lNe extends Error {
        constructor(e) {
          super(`Provider stream ended without a terminal finish reason (finishReason=${e ?? "none"}) — connection likely dropped mid-stream`), this.name = "LocalIncompleteStreamError", this.finishReason = e;
        }
      }
      const uNe = new Set(["unknown"]);
      function dNe(e) {
        const t = async t => {
          const r = await e.doStream(t);
          let n,
            s = !1,
            o = !1;
          const i = r.stream.pipeThrough(new TransformStream({
            transform(e, t) {
              "finish" === e.type ? n = e.finishReason : "error" === e.type ? s = !0 : "reasoning" === e.type ? o = !0 : "reasoning-signature" === e.type ? (o || t.enqueue({
                type: "reasoning",
                textDelta: ""
              }), o = !1) : "redacted-reasoning" === e.type && (o = !1), t.enqueue(e);
            },
            flush() {
              if (!s && (void 0 === n || uNe.has(n))) throw new lNe(n);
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
      function pNe(e) {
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
      function mNe(e) {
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
      var hNe = ys.Ik({
          error: ys.Ik({
            message: ys.Yj(),
            type: ys.Yj().nullish(),
            param: ys.bz().nullish(),
            code: ys.KC([ys.Yj(), ys.ai()]).nullish()
          })
        }),
        fNe = cs({
          errorSchema: hNe,
          errorToMessage: e => e.error.message
        });
      function gNe({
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