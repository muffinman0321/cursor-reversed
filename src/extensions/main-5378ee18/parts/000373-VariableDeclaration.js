var u3e = {
        bash_20241022: function (e = {}) {
          return {
            type: "provider-defined",
            id: "anthropic.bash_20241022",
            args: {},
            parameters: o3e,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        },
        bash_20250124: function (e = {}) {
          return {
            type: "provider-defined",
            id: "anthropic.bash_20250124",
            args: {},
            parameters: s3e,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        },
        textEditor_20241022: function (e = {}) {
          return {
            type: "provider-defined",
            id: "anthropic.text_editor_20241022",
            args: {},
            parameters: i3e,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        },
        textEditor_20250124: function (e = {}) {
          return {
            type: "provider-defined",
            id: "anthropic.text_editor_20250124",
            args: {},
            parameters: a3e,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        },
        computer_20241022: function (e) {
          return {
            type: "provider-defined",
            id: "anthropic.computer_20241022",
            args: {
              displayWidthPx: e.displayWidthPx,
              displayHeightPx: e.displayHeightPx,
              displayNumber: e.displayNumber
            },
            parameters: l3e,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        },
        computer_20250124: function (e) {
          return {
            type: "provider-defined",
            id: "anthropic.computer_20250124",
            args: {
              displayWidthPx: e.displayWidthPx,
              displayHeightPx: e.displayHeightPx,
              displayNumber: e.displayNumber
            },
            parameters: c3e,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        }
      };
      function d3e(e = {}) {
        var t;
        const r = null != (t = fs(e.baseURL)) ? t : "https://api.anthropic.com/v1",
          n = () => ({
            "anthropic-version": "2023-06-01",
            "x-api-key": Yo({
              apiKey: e.apiKey,
              environmentVariableName: "ANTHROPIC_API_KEY",
              description: "Anthropic"
            }),
            ...e.headers
          }),
          o = (t, o = {}) => new e3e(t, o, {
            provider: "anthropic.messages",
            baseURL: r,
            headers: n,
            fetch: e.fetch,
            supportsImageUrls: !0
          }),
          s = function (e, t) {
            if (new.target) throw new Error("The Anthropic model function cannot be called with the new keyword.");
            return o(e, t);
          };
        return s.languageModel = o, s.chat = o, s.messages = o, s.textEmbeddingModel = e => {
          throw new xo({
            modelId: e,
            modelType: "textEmbeddingModel"
          });
        }, s.tools = u3e, s;
      }
      d3e();
      function p3e(e, t) {
        return function (e) {
          const t = e.toLowerCase(),
            r = t.includes("opus") && ["4.6", "4-6", "4.7", "4-7", "4.8", "4-8"].some(e => t.includes(e)),
            n = t.includes("sonnet") && (t.includes("4.6") || t.includes("4-6")),
            o = t.includes("sonnet-5") || t.includes("sonnet 5"),
            s = t.includes("opus-5") || t.includes("opus 5"),
            i = t.includes("fable-5");
          return !(r || s || n || o || i);
        }(t) ? e : {
          getExecutor: t => cd()(iu()(e.getExecutor(t))),
          getModelId: () => e.getModelId()
        };
      }
      async function h3e(e, t, r) {
        const n = function (e) {
            if ("string" == typeof e) return e;
            if (e instanceof URL) return e.href;
            return e.url;
          }(e),
          o = function (e) {
            if (null == e) return "";
            if ("string" == typeof e) return e;
            if (e instanceof Uint8Array) return new TextDecoder().decode(e);
            if (e instanceof ArrayBuffer) return new TextDecoder().decode(new Uint8Array(e));
            return String(e);
          }(t?.body),
          s = function (e) {
            const t = new URL(e.url),
              r = new Headers(e.headers);
            r.set("host", t.host);
            const n = function (e) {
                return e.toISOString().replace(/[:-]|\.\d{3}/gu, "");
              }(e.now),
              o = n.slice(0, 8);
            r.set("x-amz-date", n), void 0 !== e.credentials.sessionToken && r.set("x-amz-security-token", e.credentials.sessionToken);
            const {
                canonicalHeaders: s,
                signedHeaders: i
              } = function (e) {
                const t = [];
                e.forEach((e, r) => {
                  t.push([r, e]);
                });
                const r = t.map(([e, t]) => [e.toLowerCase(), t.replace(/\s+/gu, " ").trim()]).filter(([e]) => !y3e.has(e)).sort(([e], [t]) => e < t ? -1 : e > t ? 1 : 0);
                return {
                  canonicalHeaders: `${r.map(([e, t]) => `${e}:${t}`).join("\n")}\n`,
                  signedHeaders: r.map(([e]) => e).join(";")
                };
              }(r),
              a = `${o}/${e.credentials.region}/bedrock/aws4_request`,
              l = [e.method.toUpperCase(), f3e(t), g3e(t), s, i, v3e(e.body)].join("\n"),
              c = ["AWS4-HMAC-SHA256", n, a, v3e(l)].join("\n"),
              u = function (e, t, r, n) {
                const o = w3e(`AWS4${e}`, t),
                  s = w3e(o, r),
                  i = w3e(s, n);
                return w3e(i, "aws4_request");
              }(e.credentials.secretAccessKey, o, e.credentials.region, "bedrock"),
              d = (p = u, h = c, (0, Ah.createHmac)("sha256", p).update(h).digest("hex"));
            var p, h;
            return r.set("authorization", `AWS4-HMAC-SHA256 Credential=${e.credentials.accessKeyId}/${a}, SignedHeaders=${i}, Signature=${d}`), r.delete("host"), r;
          }({
            url: n,
            method: t?.method ?? "POST",
            headers: m3e(t?.headers),
            body: o,
            credentials: r,
            now: new Date()
          });
        return {
          ...t,
          body: o,
          headers: _3e(s)
        };
      }
      function m3e(e) {
        const t = new Headers(e);
        return t.delete("authorization"), t.delete("x-amz-date"), t.delete("x-amz-security-token"), t;
      }
      function f3e(e) {
        return (e.pathname || "/").split("/").map(e => b3e(encodeURIComponent(function (e) {
          try {
            return decodeURIComponent(e);
          } catch {
            return e;
          }
        }(e)))).join("/");
      }
      function g3e(e) {
        return Array.from(e.searchParams.entries()).filter(([e]) => "" !== e).sort(([e, t], [r, n]) => e !== r ? e < r ? -1 : 1 : t === n ? 0 : t < n ? -1 : 1).map(([e, t]) => `${b3e(encodeURIComponent(e))}=${b3e(encodeURIComponent(t))}`).join("&");
      }
      const y3e = new Set(["authorization", "content-length", "expect", "user-agent", "x-amzn-trace-id"]);
      function v3e(e) {
        return (0, Ah.createHash)("sha256").update(e).digest("hex");
      }
      function w3e(e, t) {
        return (0, Ah.createHmac)("sha256", e).update(t).digest();
      }
      function b3e(e) {
        return e.replace(/[!'()*]/gu, e => `%${e.charCodeAt(0).toString(16).toUpperCase()}`);
      }
      function _3e(e) {
        const t = {};
        return e.forEach((e, r) => {
          t[r] = e;
        }), t;
      }
      class S3e {
        constructor(e) {
          this.value = e;
        }
      }
      function x3e(e) {
        return e instanceof S3e;
      }
      function k3e(e) {
        const t = e?.body;
        if (t instanceof S3e) return t.value;
        var r;
        if ("string" == typeof t) try {
          const e = JSON.parse(t);
          return "object" != typeof (r = e) || null === r || Array.isArray(r) ? void 0 : e;
        } catch {
          return;
        }
      }
      function T3e(e, t) {
        return {
          ...e,
          body: new S3e(t)
        };
      }
      function E3e(e, t) {
        return x3e(e?.body) ? T3e(e, t) : {
          ...e,
          body: JSON.stringify(t)
        };
      }
      const C3e = ["off", "chat", "responses", "all"];
      function I3e(e) {
        if (void 0 === e) return;
        const t = e.trim().toLowerCase();
        return C3e.find(e => e === t);
      }
      function A3e(e, t) {
        const r = e ?? "all";
        return "all" === r || r === t;
      }
      function P3e(e = M3e) {
        const t = new Set(),
          r = (e, t) => `${t} ${e}`;
        return {
          isDisabled: (e, n) => t.has(r(e, n)),
          disable: (n, o, s) => {
            t.has(r(n, o)) || (t.add(r(n, o)), e({
              ...s,
              origin: n,
              dialect: o
            }));
          }
        };
      }
      function M3e(e) {
        console.warn(`Local agent: ${e.origin} rejected replayed ${e.matched} (HTTP ${e.status}); re-sent without it and disabled ${e.dialect} reasoning replay for this origin. Set CURSOR_LOCAL_AGENT_REASONING_REPLAY=off to skip the first failed request.`);
      }
      function R3e(e) {
        const t = "string" == typeof e ? e : e instanceof URL ? e.href : e.url;
        try {
          return new URL(t).origin;
        } catch {
          return t;
        }
      }
      const O3e = new Set([400, 422]);
      async function D3e(e, t, r) {
        if (!O3e.has(e.status)) return;
        let n;
        try {
          n = (await e.clone().text()).slice(0, 65536);
        } catch {
          return;
        }
        return r(n) ? {
          status: e.status,
          matched: t
        } : void 0;
      }
      function N3e(e) {
        return e.includes("reasoning_content");
      }
      const F3e = "__cursor_responses_reasoning:",
        L3e = new RegExp(`${F3e}[A-Za-z0-9_-]+\\.`, "g");
      function U3e(e) {
        return "string" == typeof e && e.startsWith(F3e);
      }
      function B3e(e) {
        return e.replace(L3e, "");
      }
      function $3e(e) {
        return `${F3e}${Buffer.from(JSON.stringify({
          items: e.map(e => ({
            item: {
              id: e.id,
              text: e.text,
              summary: e.summary,
              ...(void 0 !== e.encryptedContent ? {
                encryptedContent: e.encryptedContent
              } : {}),
              ...(void 0 !== e.status ? {
                status: e.status
              } : {})
            },
            ...(void 0 !== e.callId ? {
              callId: e.callId
            } : {})
          }))
        }), "utf8").toString("base64url")}.`;
      }
      function q3e(e) {
        if (!U3e(e) || !e.endsWith(".") || e.length <= 30) return;
        const t = e.slice(29, -1);
        if (/^[A-Za-z0-9_-]+$/.test(t)) try {
          const e = JSON.parse(Buffer.from(t, "base64url").toString("utf8"));
          if (!h4e(e) || !Array.isArray(e.items)) return;
          const r = [];
          for (const t of e.items) {
            const e = u4e(t);
            void 0 !== e && r.push(e);
          }
          return r.length > 0 ? r : void 0;
        } catch {
          return;
        }
      }
      function j3e(e) {
        const t = [...e.captured.values()].filter(e => e.text.length > 0);
        if (0 !== t.length) return {
          signature: $3e(t),
          items: t
        };
      }
      function J3e() {
        return {
          captured: new Map(),
          carried: new Map()
        };
      }
      function z3e(e, t, r = J3e(), n) {
        return async (o, s) => {
          if (!t) return e(o, s);
          const i = R3e(o),
            a = void 0 !== n && n.isDisabled(i, "responses") ? {
              init: s,
              splicedIds: []
            } : function (e, t) {
              if (0 === t.captured.size && 0 === t.carried.size) return {
                init: e,
                splicedIds: []
              };
              const r = k3e(e);
              if (void 0 === r || !Array.isArray(r.input)) return {
                init: e,
                splicedIds: []
              };
              const n = [],
                o = function (e, t, r) {
                  const n = new Set(),
                    o = new Set();
                  for (const t of e) {
                    const e = X3e(t);
                    void 0 !== e && n.add(e);
                    const r = e4e(t);
                    void 0 !== r && o.add(r);
                  }
                  const s = [...t.carried.values(), ...t.captured.values()],
                    i = [];
                  let a = 0;
                  for (const l of e) {
                    const e = e4e(l),
                      c = Q3e(l) ? a : void 0;
                    void 0 !== c && (a += 1);
                    for (const a of s) K3e(a, e, c, o) && Z3e(i, n, t, a.id, r);
                    i.push(l);
                  }
                  return i;
                }(r.input, t, n);
              return {
                init: E3e(e, {
                  ...r,
                  input: o
                }),
                splicedIds: n
              };
            }(s, r),
            l = await e(o, a.init);
          if (void 0 !== n && a.splicedIds.length > 0 && !0 !== s?.signal?.aborted) {
            const t = await D3e(l, "reasoning item", e => function (e, t) {
              if (t.some(t => t.length > 0 && e.includes(t))) return !0;
              const r = e.toLowerCase();
              return !/reasoning[._ ]?effort/.test(r) && r.includes("reasoning") && /\b(input|item)\b/.test(r);
            }(e, a.splicedIds));
            if (void 0 !== t) return n.disable(i, "responses", t), t4e(await e(o, s), r);
          }
          return t4e(l, r);
        };
      }
      function H3e(e, t) {
        e.captured.clear(), e.carried.clear();
        let r = 0;
        for (const n of t) {
          if ("assistant" !== n.role || !Array.isArray(n.content)) continue;
          let t;
          for (const e of n.content) "text" === e.type && (t ??= r, r += 1);
          for (const r of n.content) {
            if ("reasoning" !== r.type || "string" != typeof r.signature) continue;
            const n = q3e(r.signature);
            if (void 0 !== n) for (const r of n) W3e(e.carried, {
              ...r,
              ...(void 0 !== t ? {
                textOrdinal: t
              } : {})
            });
          }
        }
      }
      function W3e(e, t) {
        const r = e.get(t.id),
          n = {
            id: t.id,
            text: t.text.length > 0 ? t.text : r?.text ?? "",
            summary: t.summary.length > 0 ? t.summary : r?.summary ?? [],
            encryptedContent: t.encryptedContent ?? r?.encryptedContent,
            status: t.status ?? r?.status,
            callId: t.callId ?? r?.callId,
            textOrdinal: t.textOrdinal ?? r?.textOrdinal
          };
        return e.set(t.id, n), n;
      }
      function G3e(e, t) {
        return e.captured.get(t) ?? e.carried.get(t);
      }
      function Y3e(e, t) {
        let r = !1,
          n = !1;
        return e.pipeThrough(new TransformStream({
          transform(e, o) {
            "reasoning" === e.type && (r = !0), "finish" === e.type && (V3e(o, t, r), n = !0), o.enqueue(e);
          },
          flush(e) {
            n || V3e(e, t, r);
          }
        }));
      }
      function V3e(e, t, r) {
        const n = j3e(t);
        if (void 0 !== n) {
          if (!r) for (const t of n.items) e.enqueue({
            type: "reasoning",
            textDelta: t.text
          });
          e.enqueue({
            type: "reasoning-signature",
            signature: n.signature
          });
        }
      }
      function K3e(e, t, r, n) {
        return void 0 !== e.callId && n.has(e.callId) ? t === e.callId : void 0 !== r && void 0 !== e.textOrdinal && r === e.textOrdinal;
      }
      function Z3e(e, t, r, n, o) {
        if (t.has(n)) return;
        const s = G3e(r, n);
        if (void 0 === s) return;
        const i = function (e) {
          return {
            type: "reasoning",
            id: md(e.id) ?? e.id,
            content: [{
              type: "reasoning_text",
              text: e.text
            }],
            summary: [...e.summary],
            ...(void 0 !== e.encryptedContent ? {
              encrypted_content: e.encryptedContent,
              ...(void 0 !== e.status ? {
                status: e.status
              } : {})
            } : {})
          };
        }(s);
        e.push(i), t.add(n), o.push(i.id);
      }
      function X3e(e) {
        if (h4e(e) && "reasoning" === e.type) return "string" == typeof e.id && e.id.length > 0 ? e.id : void 0;
      }
      function Q3e(e) {
        return h4e(e) && "assistant" === e.role;
      }
      function e4e(e) {
        if (!h4e(e) || "function_call" !== e.type) return;
        if ("string" != typeof e.call_id || 0 === e.call_id.length) return;
        const t = fd(e.call_id);
        return t.length > 0 ? t : void 0;
      }
      async function t4e(e, t) {
        if (null === e.body) return e;
        const r = e.headers.get("content-type") ?? "";
        if (r.includes("text/event-stream")) return new Response(function (e, t) {
          const r = new TextDecoder(),
            n = new TextEncoder();
          let o = "",
            s = "";
          const i = r4e(),
            a = (e, t) => {
              0 !== t.length && (e.enqueue(n.encode(t)), s = `${s}${t}`.slice(-4));
            };
          return e.pipeThrough(new TransformStream({
            transform(e, n) {
              o += r.decode(e, {
                stream: !0
              });
              const s = o.split(/(?<=\n)/u);
              o = s.pop() ?? "";
              for (const e of s) a(n, n4e(e, i, t));
            },
            flush(e) {
              var r;
              o.length > 0 && a(e, n4e((r = o).endsWith("\n") ? r : `${r}\n\n`, i, t));
              const n = l4e(i, t);
              var l;
              n.length > 0 && (0 === (l = s).length || l.endsWith("\n\n") || l.endsWith("\r\n\r\n") || a(e, "\n"), a(e, n));
            }
          }));
        }(e.body, t), {
          status: e.status,
          statusText: e.statusText,
          headers: e.headers
        });
        if (!r.includes("application/json")) return e;
        const n = Buffer.concat(await async function (e) {
          const t = e.getReader(),
            r = [];
          for (;;) {
            const {
              done: e,
              value: n
            } = await t.read();
            if (e) return r;
            void 0 !== n && r.push(n);
          }
        }(e.body)).toString("utf8");
        return function (e, t) {
          try {
            const r = JSON.parse(e);
            if (!h4e(r) || !Array.isArray(r.output)) return;
            const n = r4e();
            for (const e of r.output) s4e(t, n, e, !0);
          } catch {
            return;
          }
        }(n, t), new Response(n, {
          status: e.status,
          statusText: e.statusText,
          headers: e.headers
        });
      }
      function r4e() {
        return {
          unboundReasoningIds: [],
          capturedForUi: new Set(),
          boundCalls: new Set(),
          hasUi: new Map()
        };
      }
      function n4e(e, t, r) {
        const n = e.endsWith("\r\n\r\n") ? "\r\n\r\n" : e.endsWith("\n\n") ? "\n\n" : e.endsWith("\r\n") ? "\r\n" : e.endsWith("\n") ? "\n" : "",
          o = e.slice(0, e.length - n.length);
        if (!o.startsWith("data:")) return e;
        const s = o.slice(5).trimStart();
        if ("[DONE]" === s) return o4e(e, t, r);
        if ("" === s) return e;
        let i;
        try {
          i = JSON.parse(s);
        } catch {
          return e;
        }
        if (!h4e(i) || "string" != typeof i.type) return e;
        if (function (e, t, r) {
          switch (e.type) {
            case "response.output_item.added":
            case "response.output_item.done":
              return void s4e(r, t, e.item, !0);
            case "response.reasoning_summary_text.delta":
              {
                const r = d4e(e.item_id);
                return void (void 0 === r || t.hasUi.has(r) || t.hasUi.set(r, "summary"));
              }
            case "response.reasoning_text.delta":
              {
                const n = d4e(e.item_id),
                  o = "string" == typeof e.delta ? e.delta : "";
                if (void 0 === n || 0 === o.length) return;
                const s = G3e(r, n);
                return void a4e(r, t, {
                  id: n,
                  text: `${s?.text ?? ""}${o}`,
                  summary: s?.summary ?? [],
                  encryptedContent: s?.encryptedContent,
                  status: s?.status
                }, !0);
              }
            case "response.output_text.delta":
              return void i4e(t);
            case "response.completed":
            case "response.incomplete":
              if (h4e(e.response) && Array.isArray(e.response.output)) for (const n of e.response.output) s4e(r, t, n, !1);
          }
        }(i, t, r), "response.reasoning_summary_text.delta" === i.type) {
          const e = d4e(i.item_id);
          if (void 0 !== e && "raw" === t.hasUi.get(e)) return "";
        }
        if ("response.reasoning_text.delta" === i.type) {
          const r = d4e(i.item_id),
            n = "string" == typeof i.delta ? i.delta : "";
          if (void 0 !== r && n.length > 0 && "summary" !== t.hasUi.get(r)) return t.hasUi.set(r, "raw"), `${c4e(r, i.output_index, n)}${e}`;
        }
        return "response.completed" === i.type || "response.incomplete" === i.type ? o4e(e, t, r) : e;
      }
      function o4e(e, t, r) {
        const n = l4e(t, r);
        return n.length > 0 ? `${n}${e}` : e;
      }
      function s4e(e, t, r, n) {
        if (h4e(r)) if ("reasoning" !== r.type) n && ("function_call" === r.type ? function (e, t, r) {
          if (void 0 === r || 0 === r.length || e.boundCalls.has(r)) return;
          e.boundCalls.add(r);
          for (; e.unboundReasoningIds.length > 0;) {
            const n = e.unboundReasoningIds.shift();
            if (void 0 === n) break;
            const o = G3e(t, n);
            void 0 !== o && 0 !== o.text.length && t.captured.set(o.id, {
              ...o,
              ...(void 0 === o.callId ? {
                callId: r
              } : {})
            });
          }
        }(t, e, e4e(r)) : "message" === r.type && i4e(t));else {
          const o = function (e) {
            if (!h4e(e) || "reasoning" !== e.type) return;
            const t = "string" == typeof e.id ? e.id : "";
            if (0 === t.length) return;
            return {
              id: t,
              text: p4e(e),
              summary: Array.isArray(e.summary) ? e.summary : [],
              encryptedContent: d4e(e.encrypted_content),
              status: d4e(e.status)
            };
          }(r);
          void 0 !== o && a4e(e, t, o, n);
        }
      }
      function i4e(e) {
        e.unboundReasoningIds.length = 0;
      }
      function a4e(e, t, r, n) {
        const o = W3e(e.captured, r);
        0 === o.text.length || t.capturedForUi.has(o.id) || (t.capturedForUi.add(o.id), n && t.unboundReasoningIds.push(o.id));
      }
      function l4e(e, t) {
        const r = [];
        for (const n of e.capturedForUi) {
          if (e.hasUi.has(n)) continue;
          const o = t.captured.get(n);
          void 0 !== o && 0 !== o.text.length && (e.hasUi.set(n, "raw"), r.push(c4e(n, 0, o.text)));
        }
        return r.join("");
      }
      function c4e(e, t, r) {
        return `data: ${JSON.stringify({
          type: "response.reasoning_summary_text.delta",
          item_id: e,
          output_index: t ?? 0,
          summary_index: 0,
          delta: r
        })}\n\n`;
      }
      function u4e(e) {
        if (!h4e(e) || !h4e(e.item)) return;
        const t = e.item;
        if ("string" != typeof t.id || 0 === t.id.trim().length || "string" != typeof t.text || 0 === t.text.length) return;
        const r = "string" == typeof e.callId && e.callId.length > 0 ? fd(e.callId) : void 0;
        return {
          id: t.id,
          text: t.text,
          summary: Array.isArray(t.summary) ? t.summary : [],
          encryptedContent: d4e(t.encryptedContent),
          status: d4e(t.status),
          ...(void 0 !== r && r.length > 0 ? {
            callId: r
          } : {})
        };
      }
      function d4e(e) {
        return "string" == typeof e && e.length > 0 ? e : void 0;
      }
      function p4e(e) {
        if (!Array.isArray(e.content)) return "";
        const t = [];
        for (const r of e.content) h4e(r) && "reasoning_text" === r.type && "string" == typeof r.text && r.text.length > 0 && t.push(r.text);
        return t.join("");
      }
      function h4e(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      const m4e = "__cursor_chat_reasoning:",
        f4e = ".",
        g4e = /__cursor_chat_reasoning:([A-Za-z0-9_-]*)\./g;
      function y4e(e, t) {
        if (!t) return e;
        const r = async t => {
            const r = await e.doStream(P4e(t));
            return {
              ...r,
              stream: M4e(r.stream)
            };
          },
          n = async t => {
            const r = await e.doGenerate(P4e(t)),
              n = w4e(r.text ?? "");
            return {
              ...r,
              text: n.text.length > 0 ? n.text : void 0,
              reasoning: n.reasoning.length > 0 ? [...(Array.isArray(r.reasoning) ? r.reasoning : "string" == typeof r.reasoning && r.reasoning.length > 0 ? [{
                type: "text",
                text: r.reasoning
              }] : []), {
                type: "text",
                text: n.reasoning
              }] : r.reasoning
            };
          };
        return new Proxy(e, {
          get(e, t) {
            if ("doStream" === t) return r;
            if ("doGenerate" === t) return n;
            const o = Reflect.get(e, t, e);
            return "function" == typeof o ? o.bind(e) : o;
          }
        });
      }
      function v4e(e) {
        return `${m4e}${Buffer.from(e, "utf8").toString("base64url")}${f4e}`;
      }
      function w4e(e) {
        const t = [],
          r = e.replace(g4e, (e, r) => {
            const n = b4e(r);
            return void 0 !== n && n.length > 0 ? (t.push(n), "") : e;
          });
        return {
          reasoning: t.join(""),
          text: r
        };
      }
      function b4e(e) {
        if (0 !== e.length && /^[A-Za-z0-9_-]+$/.test(e)) try {
          const t = Buffer.from(e, "base64url").toString("utf8");
          return t.length > 0 ? t : void 0;
        } catch {
          return;
        }
      }
      function _4e(e, t) {
        const r = e?.body;
        if ("string" == typeof r && !t && !r.includes(m4e) && !r.includes(F3e)) return {
          init: e,
          attachedMessages: 0
        };
        const n = k3e(e);
        if (void 0 === n || !Array.isArray(n.messages)) return {
          init: e,
          attachedMessages: 0
        };
        let o = 0;
        const s = n.messages.map(e => {
          if (!F4e(e) || "assistant" !== e.role) return e;
          const r = {
            ...e
          };
          return function (e, t) {
            const r = function (e) {
              if ("string" == typeof e) return w4e(e);
              if (!Array.isArray(e)) return {
                reasoning: "",
                text: ""
              };
              const t = [],
                r = [];
              for (const n of e) {
                if (!F4e(n) || "string" != typeof n.text) continue;
                const e = w4e(n.text);
                e.reasoning.length > 0 && t.push(e.reasoning), e.text.length > 0 && r.push(e.text);
              }
              return {
                reasoning: t.join(""),
                text: r.join("")
              };
            }(e.content);
            if (0 === r.reasoning.length) return "string" == typeof e.content && (e.content = r.text), !1;
            if ("string" == typeof e.content) e.content = r.text.length > 0 ? r.text : k4e(e);else if (Array.isArray(e.content)) {
              const t = e.content.flatMap(e => {
                if (!F4e(e) || "string" != typeof e.text) return [e];
                const t = w4e(e.text);
                return 0 === t.text.length ? [] : [{
                  ...e,
                  text: t.text
                }];
              });
              e.content = t.length > 0 ? t : k4e(e);
            }
            if (!t) return !1;
            const n = "string" == typeof e.reasoning_content ? e.reasoning_content : "";
            return e.reasoning_content = `${n}${r.reasoning}`, !0;
          }(r, t) && (o += 1), function (e) {
            if ("string" == typeof e.content) return void (e.content = B3e(e.content));
            if (!Array.isArray(e.content)) return;
            e.content = e.content.map(e => {
              if (!F4e(e) || "string" != typeof e.text) return e;
              const t = B3e(e.text);
              return t === e.text ? e : {
                ...e,
                text: t
              };
            });
          }(r), r;
        });
        return {
          init: E3e(e, {
            ...n,
            messages: s
          }),
          attachedMessages: o
        };
      }
      async function S4e(e) {
        if (null === e.body) return e;
        const t = e.headers.get("content-type") ?? "";
        if (t.includes("text/event-stream")) return new Response(function (e) {
          const t = new TextDecoder(),
            r = new TextEncoder();
          let n = "",
            o = "";
          const s = {
              pendingByChoice: new Map(),
              injected: new Set(),
              lastEvent: void 0
            },
            i = (e, t) => {
              0 !== t.length && (e.enqueue(r.encode(t)), o = `${o}${t}`.slice(-4));
            };
          return e.pipeThrough(new TransformStream({
            transform(e, r) {
              n += t.decode(e, {
                stream: !0
              });
              const o = n.split(/(?<=\n)/u);
              n = o.pop() ?? "";
              for (const e of o) i(r, x4e(e, s));
            },
            flush(e) {
              var t;
              n.length > 0 && i(e, x4e((t = n).endsWith("\n") ? t : `${t}\n\n`, s));
              const r = T4e(s);
              var a;
              r.length > 0 && (0 === (a = o).length || a.endsWith("\n\n") || a.endsWith("\r\n\r\n") || i(e, "\n"), i(e, r));
            }
          }));
        }(e.body), {
          status: e.status,
          statusText: e.statusText,
          headers: e.headers
        });
        if (!t.includes("application/json")) return e;
        const r = await async function (e) {
          const t = Buffer.concat(await async function (e) {
            const t = e.getReader(),
              r = [];
            for (;;) {
              const {
                done: e,
                value: n
              } = await t.read();
              if (e) return r;
              void 0 !== n && r.push(n);
            }
          }(e)).toString("utf8");
          try {
            const e = JSON.parse(t);
            if (!F4e(e) || !Array.isArray(e.choices)) return t;
            let r = !1;
            for (const t of e.choices) {
              if (!F4e(t) || !F4e(t.message)) continue;
              const e = A4e(t.message);
              void 0 !== e && (I4e(t.message, e), r = !0);
            }
            return r ? JSON.stringify(e) : t;
          } catch {
            return t;
          }
        }(e.body);
        return new Response(r, {
          status: e.status,
          statusText: e.statusText,
          headers: e.headers
        });
      }
      function x4e(e, t) {
        const r = e.endsWith("\r\n\r\n") ? "\r\n\r\n" : e.endsWith("\n\n") ? "\n\n" : e.endsWith("\r\n") ? "\r\n" : e.endsWith("\n") ? "\n" : "",
          n = e.slice(0, e.length - r.length);
        if (!n.startsWith("data:")) return e;
        const o = n.slice(5).trimStart();
        if ("" === o) return e;
        if ("[DONE]" === o) {
          const r = T4e(t);
          return r.length > 0 ? `${r}${e}` : e;
        }
        let s;
        try {
          s = JSON.parse(o);
        } catch {
          return e;
        }
        if (!F4e(s) || !Array.isArray(s.choices)) return e;
        t.lastEvent = s;
        const i = [];
        let a = !1;
        for (const e of s.choices) {
          if (!F4e(e)) continue;
          const r = "number" == typeof e.index ? e.index : 0;
          if (F4e(e.delta)) {
            const n = e.delta,
              o = A4e(n);
            void 0 !== o && o.length > 0 && t.pendingByChoice.set(r, `${t.pendingByChoice.get(r) ?? ""}${o}`);
            const l = t.pendingByChoice.get(r) ?? "";
            if (0 === l.length) continue;
            if (C4e(n)) {
              I4e(n, l), t.injected.add(r), t.pendingByChoice.delete(r), a = !0;
              continue;
            }
            "string" == typeof e.finish_reason && (i.push(E4e(s, r, l, "\n\n")), t.injected.add(r), t.pendingByChoice.delete(r));
          } else if (F4e(e.message) && !t.injected.has(r)) {
            const n = A4e(e.message),
              o = `${t.pendingByChoice.get(r) ?? ""}${n ?? ""}`;
            o.length > 0 && (I4e(e.message, o), t.injected.add(r), t.pendingByChoice.delete(r), a = !0);
          }
        }
        const l = a ? `data: ${JSON.stringify(s)}${r}` : e;
        return i.length > 0 ? `${i.join("")}${l}` : l;
      }
      function k4e(e) {
        return Array.isArray(e.tool_calls) && e.tool_calls.length > 0 ? null : "";
      }
      function T4e(e) {
        if (0 === e.pendingByChoice.size) return "";
        const t = e.lastEvent ?? {
            choices: []
          },
          r = [];
        for (const [n, o] of e.pendingByChoice) 0 !== o.length && r.push(E4e(t, n, o, "\n\n"));
        return e.pendingByChoice.clear(), r.join("");
      }
      function E4e(e, t, r, n) {
        return `data: ${JSON.stringify({
          ...e,
          choices: [{
            index: t,
            delta: {
              role: "assistant",
              content: v4e(r)
            },
            finish_reason: null
          }]
        })}${n}`;
      }
      function C4e(e) {
        return "string" == typeof e.content && e.content.length > 0 || !!(Array.isArray(e.content) && e.content.length > 0) || Array.isArray(e.tool_calls) && e.tool_calls.length > 0;
      }
      function I4e(e, t) {
        const r = v4e(t);
        "string" != typeof e.content ? Array.isArray(e.content) ? e.content = [{
          type: "text",
          text: r
        }, ...e.content] : e.content = r : e.content = `${r}${e.content}`;
      }
      function A4e(e) {
        return "string" == typeof e.reasoning_content && e.reasoning_content.length > 0 ? e.reasoning_content : "string" == typeof e.reasoning && e.reasoning.length > 0 ? e.reasoning : void 0;
      }
      function P4e(e) {
        return {
          ...e,
          prompt: (t = e.prompt, t.map(e => {
            if ("assistant" !== e.role) return e;
            const t = e.content.filter(e => "reasoning" === e.type && e.text.length > 0).map(e => e.text).join("");
            if (0 === t.length) return e;
            const r = v4e(t),
              n = e.content.filter(e => "reasoning" !== e.type),
              o = n.find(e => "text" === e.type);
            return void 0 !== o && "text" === o.type ? {
              ...e,
              content: n.map(e => e === o ? {
                ...e,
                text: `${r}${e.text}`
              } : e)
            } : {
              ...e,
              content: [{
                type: "text",
                text: r
              }, ...n]
            };
          }))
        };
        var t;
      }