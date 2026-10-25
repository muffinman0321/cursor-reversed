var bDe = {
        bash_20241022: function (e = {}) {
          return {
            type: "provider-defined",
            id: "anthropic.bash_20241022",
            args: {},
            parameters: fDe,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        },
        bash_20250124: function (e = {}) {
          return {
            type: "provider-defined",
            id: "anthropic.bash_20250124",
            args: {},
            parameters: gDe,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        },
        textEditor_20241022: function (e = {}) {
          return {
            type: "provider-defined",
            id: "anthropic.text_editor_20241022",
            args: {},
            parameters: yDe,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        },
        textEditor_20250124: function (e = {}) {
          return {
            type: "provider-defined",
            id: "anthropic.text_editor_20250124",
            args: {},
            parameters: wDe,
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
            parameters: vDe,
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
            parameters: _De,
            execute: e.execute,
            experimental_toToolResultContent: e.experimental_toToolResultContent
          };
        }
      };
      function SDe(e = {}) {
        var t;
        const r = null != (t = fs(e.baseURL)) ? t : "https://api.anthropic.com/v1",
          n = () => ({
            "anthropic-version": "2023-06-01",
            "x-api-key": Kn({
              apiKey: e.apiKey,
              environmentVariableName: "ANTHROPIC_API_KEY",
              description: "Anthropic"
            }),
            ...e.headers
          }),
          s = (t, s = {}) => new dDe(t, s, {
            provider: "anthropic.messages",
            baseURL: r,
            headers: n,
            fetch: e.fetch,
            supportsImageUrls: !0
          }),
          o = function (e, t) {
            if (new.target) throw new Error("The Anthropic model function cannot be called with the new keyword.");
            return s(e, t);
          };
        return o.languageModel = s, o.chat = s, o.messages = s, o.textEmbeddingModel = e => {
          throw new kn({
            modelId: e,
            modelType: "textEmbeddingModel"
          });
        }, o.tools = bDe, o;
      }
      SDe();
      function kDe(e, t) {
        return function (e) {
          const t = e.toLowerCase(),
            r = t.includes("opus") && ["4.6", "4-6", "4.7", "4-7", "4.8", "4-8"].some(e => t.includes(e)),
            n = t.includes("sonnet") && (t.includes("4.6") || t.includes("4-6")),
            s = t.includes("sonnet-5") || t.includes("sonnet 5"),
            o = t.includes("opus-5") || t.includes("opus 5"),
            i = t.includes("fable-5");
          return !(r || o || n || s || i);
        }(t) ? e : {
          getExecutor: t => Nc()(xc()(e.getExecutor(t))),
          getModelId: () => e.getModelId()
        };
      }
      async function xDe(e, t, r) {
        const n = function (e) {
            if ("string" == typeof e) return e;
            if (e instanceof URL) return e.href;
            return e.url;
          }(e),
          s = function (e) {
            if (null == e) return "";
            if ("string" == typeof e) return e;
            if (e instanceof Uint8Array) return new TextDecoder().decode(e);
            if (e instanceof ArrayBuffer) return new TextDecoder().decode(new Uint8Array(e));
            return String(e);
          }(t?.body),
          o = function (e) {
            const t = new URL(e.url),
              r = new Headers(e.headers);
            r.set("host", t.host);
            const n = function (e) {
                return e.toISOString().replace(/[:-]|\.\d{3}/gu, "");
              }(e.now),
              s = n.slice(0, 8);
            r.set("x-amz-date", n), void 0 !== e.credentials.sessionToken && r.set("x-amz-security-token", e.credentials.sessionToken);
            const {
                canonicalHeaders: o,
                signedHeaders: i
              } = function (e) {
                const t = [];
                e.forEach((e, r) => {
                  t.push([r, e]);
                });
                const r = t.map(([e, t]) => [e.toLowerCase(), t.replace(/\s+/gu, " ").trim()]).filter(([e]) => !CDe.has(e)).sort(([e], [t]) => e < t ? -1 : e > t ? 1 : 0);
                return {
                  canonicalHeaders: `${r.map(([e, t]) => `${e}:${t}`).join("\n")}\n`,
                  signedHeaders: r.map(([e]) => e).join(";")
                };
              }(r),
              a = `${s}/${e.credentials.region}/bedrock/aws4_request`,
              c = [e.method.toUpperCase(), IDe(t), TDe(t), o, i, PDe(e.body)].join("\n"),
              l = ["AWS4-HMAC-SHA256", n, a, PDe(c)].join("\n"),
              u = (d = function (e, t, r, n) {
                const s = ADe(`AWS4${e}`, t),
                  o = ADe(s, r),
                  i = ADe(o, n);
                return ADe(i, "aws4_request");
              }(e.credentials.secretAccessKey, s, e.credentials.region, "bedrock"), p = l, (0, Vu.createHmac)("sha256", d).update(p).digest("hex"));
            var d, p;
            return r.set("authorization", `AWS4-HMAC-SHA256 Credential=${e.credentials.accessKeyId}/${a}, SignedHeaders=${i}, Signature=${u}`), r.delete("host"), r;
          }({
            url: n,
            method: t?.method ?? "POST",
            headers: EDe(t?.headers),
            body: s,
            credentials: r,
            now: new Date()
          });
        return {
          ...t,
          body: s,
          headers: MDe(o)
        };
      }
      function EDe(e) {
        const t = new Headers(e);
        return t.delete("authorization"), t.delete("x-amz-date"), t.delete("x-amz-security-token"), t;
      }
      function IDe(e) {
        return (e.pathname || "/").split("/").map(e => RDe(encodeURIComponent(function (e) {
          try {
            return decodeURIComponent(e);
          } catch {
            return e;
          }
        }(e)))).join("/");
      }
      function TDe(e) {
        return Array.from(e.searchParams.entries()).filter(([e]) => "" !== e).sort(([e, t], [r, n]) => e !== r ? e < r ? -1 : 1 : t === n ? 0 : t < n ? -1 : 1).map(([e, t]) => `${RDe(encodeURIComponent(e))}=${RDe(encodeURIComponent(t))}`).join("&");
      }
      const CDe = new Set(["authorization", "content-length", "expect", "user-agent", "x-amzn-trace-id"]);
      function PDe(e) {
        return (0, Vu.createHash)("sha256").update(e).digest("hex");
      }
      function ADe(e, t) {
        return (0, Vu.createHmac)("sha256", e).update(t).digest();
      }
      function RDe(e) {
        return e.replace(/[!'()*]/gu, e => `%${e.charCodeAt(0).toString(16).toUpperCase()}`);
      }
      function MDe(e) {
        const t = {};
        return e.forEach((e, r) => {
          t[r] = e;
        }), t;
      }
      class JDe {
        constructor(e) {
          this.value = e;
        }
      }
      function ODe(e) {
        return e instanceof JDe;
      }
      function BDe(e) {
        const t = e?.body;
        if (t instanceof JDe) return t.value;
        var r;
        if ("string" == typeof t) try {
          const e = JSON.parse(t);
          return "object" != typeof (r = e) || null === r || Array.isArray(r) ? void 0 : e;
        } catch {
          return;
        }
      }
      function DDe(e, t) {
        return {
          ...e,
          body: new JDe(t)
        };
      }
      function qDe(e, t) {
        return ODe(e?.body) ? DDe(e, t) : {
          ...e,
          body: JSON.stringify(t)
        };
      }
      const NDe = ["off", "chat", "responses", "all"];
      function FDe(e) {
        if (void 0 === e) return;
        const t = e.trim().toLowerCase();
        return NDe.find(e => e === t);
      }
      function UDe(e, t) {
        const r = e ?? "all";
        return "all" === r || r === t;
      }
      function LDe(e = $De) {
        const t = new Set(),
          r = (e, t) => `${t} ${e}`;
        return {
          isDisabled: (e, n) => t.has(r(e, n)),
          disable: (n, s, o) => {
            t.has(r(n, s)) || (t.add(r(n, s)), e({
              ...o,
              origin: n,
              dialect: s
            }));
          }
        };
      }
      function $De(e) {
        console.warn(`Local agent: ${e.origin} rejected replayed ${e.matched} (HTTP ${e.status}); re-sent without it and disabled ${e.dialect} reasoning replay for this origin. Set CURSOR_LOCAL_AGENT_REASONING_REPLAY=off to skip the first failed request.`);
      }
      function jDe(e) {
        const t = "string" == typeof e ? e : e instanceof URL ? e.href : e.url;
        try {
          return new URL(t).origin;
        } catch {
          return t;
        }
      }
      const GDe = new Set([400, 422]);
      async function zDe(e, t, r) {
        if (!GDe.has(e.status)) return;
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
      function WDe(e) {
        return e.includes("reasoning_content");
      }
      const HDe = "__cursor_responses_reasoning:",
        KDe = new RegExp(`${HDe}[A-Za-z0-9_-]+\\.`, "g");
      function VDe(e) {
        return "string" == typeof e && e.startsWith(HDe);
      }
      function YDe(e) {
        return e.replace(KDe, "");
      }
      function QDe(e) {
        return `${HDe}${Buffer.from(JSON.stringify({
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
      function XDe(e) {
        if (!VDe(e) || !e.endsWith(".") || e.length <= 30) return;
        const t = e.slice(29, -1);
        if (/^[A-Za-z0-9_-]+$/.test(t)) try {
          const e = JSON.parse(Buffer.from(t, "base64url").toString("utf8"));
          if (!xqe(e) || !Array.isArray(e.items)) return;
          const r = [];
          for (const t of e.items) {
            const e = bqe(t);
            void 0 !== e && r.push(e);
          }
          return r.length > 0 ? r : void 0;
        } catch {
          return;
        }
      }
      function ZDe(e) {
        const t = [...e.captured.values()].filter(e => e.text.length > 0);
        if (0 !== t.length) return {
          signature: QDe(t),
          items: t
        };
      }
      function eqe() {
        return {
          captured: new Map(),
          carried: new Map()
        };
      }
      function tqe(e, t, r = eqe(), n) {
        return async (s, o) => {
          if (!t) return e(s, o);
          const i = jDe(s),
            a = void 0 !== n && n.isDisabled(i, "responses") ? {
              init: o,
              splicedIds: []
            } : function (e, t) {
              if (0 === t.captured.size && 0 === t.carried.size) return {
                init: e,
                splicedIds: []
              };
              const r = BDe(e);
              if (void 0 === r || !Array.isArray(r.input)) return {
                init: e,
                splicedIds: []
              };
              const n = [],
                s = function (e, t, r) {
                  const n = new Set(),
                    s = new Set();
                  for (const t of e) {
                    const e = lqe(t);
                    void 0 !== e && n.add(e);
                    const r = dqe(t);
                    void 0 !== r && s.add(r);
                  }
                  const o = [...t.carried.values(), ...t.captured.values()],
                    i = [];
                  let a = 0;
                  for (const c of e) {
                    const e = dqe(c),
                      l = uqe(c) ? a : void 0;
                    void 0 !== l && (a += 1);
                    for (const a of o) aqe(a, e, l, s) && cqe(i, n, t, a.id, r);
                    i.push(c);
                  }
                  return i;
                }(r.input, t, n);
              return {
                init: qDe(e, {
                  ...r,
                  input: s
                }),
                splicedIds: n
              };
            }(o, r),
            c = await e(s, a.init);
          if (void 0 !== n && a.splicedIds.length > 0 && !0 !== o?.signal?.aborted) {
            const t = await zDe(c, "reasoning item", e => function (e, t) {
              if (t.some(t => t.length > 0 && e.includes(t))) return !0;
              const r = e.toLowerCase();
              return !/reasoning[._ ]?effort/.test(r) && r.includes("reasoning") && /\b(input|item)\b/.test(r);
            }(e, a.splicedIds));
            if (void 0 !== t) return n.disable(i, "responses", t), pqe(await e(s, o), r);
          }
          return pqe(c, r);
        };
      }
      function rqe(e, t) {
        e.captured.clear(), e.carried.clear();
        let r = 0;
        for (const n of t) {
          if ("assistant" !== n.role || !Array.isArray(n.content)) continue;
          let t;
          for (const e of n.content) "text" === e.type && (t ??= r, r += 1);
          for (const r of n.content) {
            if ("reasoning" !== r.type || "string" != typeof r.signature) continue;
            const n = XDe(r.signature);
            if (void 0 !== n) for (const r of n) nqe(e.carried, {
              ...r,
              ...(void 0 !== t ? {
                textOrdinal: t
              } : {})
            });
          }
        }
      }
      function nqe(e, t) {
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
      function sqe(e, t) {
        return e.captured.get(t) ?? e.carried.get(t);
      }
      function oqe(e, t) {
        let r = !1,
          n = !1;
        return e.pipeThrough(new TransformStream({
          transform(e, s) {
            "reasoning" === e.type && (r = !0), "finish" === e.type && (iqe(s, t, r), n = !0), s.enqueue(e);
          },
          flush(e) {
            n || iqe(e, t, r);
          }
        }));
      }
      function iqe(e, t, r) {
        const n = ZDe(t);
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
      function aqe(e, t, r, n) {
        return void 0 !== e.callId && n.has(e.callId) ? t === e.callId : void 0 !== r && void 0 !== e.textOrdinal && r === e.textOrdinal;
      }
      function cqe(e, t, r, n, s) {
        if (t.has(n)) return;
        const o = sqe(r, n);
        if (void 0 === o) return;
        const i = function (e) {
          return {
            type: "reasoning",
            id: jc(e.id) ?? e.id,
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
        }(o);
        e.push(i), t.add(n), s.push(i.id);
      }
      function lqe(e) {
        if (xqe(e) && "reasoning" === e.type) return "string" == typeof e.id && e.id.length > 0 ? e.id : void 0;
      }
      function uqe(e) {
        return xqe(e) && "assistant" === e.role;
      }
      function dqe(e) {
        if (!xqe(e) || "function_call" !== e.type) return;
        if ("string" != typeof e.call_id || 0 === e.call_id.length) return;
        const t = Gc(e.call_id);
        return t.length > 0 ? t : void 0;
      }
      async function pqe(e, t) {
        if (null === e.body) return e;
        const r = e.headers.get("content-type") ?? "";
        if (r.includes("text/event-stream")) return new Response(function (e, t) {
          const r = new TextDecoder(),
            n = new TextEncoder();
          let s = "",
            o = "";
          const i = mqe(),
            a = (e, t) => {
              0 !== t.length && (e.enqueue(n.encode(t)), o = `${o}${t}`.slice(-4));
            };
          return e.pipeThrough(new TransformStream({
            transform(e, n) {
              s += r.decode(e, {
                stream: !0
              });
              const o = s.split(/(?<=\n)/u);
              s = o.pop() ?? "";
              for (const e of o) a(n, hqe(e, i, t));
            },
            flush(e) {
              var r;
              s.length > 0 && a(e, hqe((r = s).endsWith("\n") ? r : `${r}\n\n`, i, t));
              const n = vqe(i, t);
              var c;
              n.length > 0 && (0 === (c = o).length || c.endsWith("\n\n") || c.endsWith("\r\n\r\n") || a(e, "\n"), a(e, n));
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
            if (!xqe(r) || !Array.isArray(r.output)) return;
            const n = mqe();
            for (const e of r.output) gqe(t, n, e, !0);
          } catch {
            return;
          }
        }(n, t), new Response(n, {
          status: e.status,
          statusText: e.statusText,
          headers: e.headers
        });
      }
      function mqe() {
        return {
          unboundReasoningIds: [],
          capturedForUi: new Set(),
          boundCalls: new Set(),
          hasUi: new Map()
        };
      }
      function hqe(e, t, r) {
        const n = e.endsWith("\r\n\r\n") ? "\r\n\r\n" : e.endsWith("\n\n") ? "\n\n" : e.endsWith("\r\n") ? "\r\n" : e.endsWith("\n") ? "\n" : "",
          s = e.slice(0, e.length - n.length);
        if (!s.startsWith("data:")) return e;
        const o = s.slice(5).trimStart();
        if ("[DONE]" === o) return fqe(e, t, r);
        if ("" === o) return e;
        let i;
        try {
          i = JSON.parse(o);
        } catch {
          return e;
        }
        if (!xqe(i) || "string" != typeof i.type) return e;
        if (function (e, t, r) {
          switch (e.type) {
            case "response.output_item.added":
            case "response.output_item.done":
              return void gqe(r, t, e.item, !0);
            case "response.reasoning_summary_text.delta":
              {
                const r = Sqe(e.item_id);
                return void (void 0 === r || t.hasUi.has(r) || t.hasUi.set(r, "summary"));
              }
            case "response.reasoning_text.delta":
              {
                const n = Sqe(e.item_id),
                  s = "string" == typeof e.delta ? e.delta : "";
                if (void 0 === n || 0 === s.length) return;
                const o = sqe(r, n);
                return void wqe(r, t, {
                  id: n,
                  text: `${o?.text ?? ""}${s}`,
                  summary: o?.summary ?? [],
                  encryptedContent: o?.encryptedContent,
                  status: o?.status
                }, !0);
              }
            case "response.output_text.delta":
              return void yqe(t);
            case "response.completed":
            case "response.incomplete":
              if (xqe(e.response) && Array.isArray(e.response.output)) for (const n of e.response.output) gqe(r, t, n, !1);
          }
        }(i, t, r), "response.reasoning_summary_text.delta" === i.type) {
          const e = Sqe(i.item_id);
          if (void 0 !== e && "raw" === t.hasUi.get(e)) return "";
        }
        if ("response.reasoning_text.delta" === i.type) {
          const r = Sqe(i.item_id),
            n = "string" == typeof i.delta ? i.delta : "";
          if (void 0 !== r && n.length > 0 && "summary" !== t.hasUi.get(r)) return t.hasUi.set(r, "raw"), `${_qe(r, i.output_index, n)}${e}`;
        }
        return "response.completed" === i.type || "response.incomplete" === i.type ? fqe(e, t, r) : e;
      }
      function fqe(e, t, r) {
        const n = vqe(t, r);
        return n.length > 0 ? `${n}${e}` : e;
      }
      function gqe(e, t, r, n) {
        if (xqe(r)) if ("reasoning" !== r.type) n && ("function_call" === r.type ? function (e, t, r) {
          if (void 0 === r || 0 === r.length || e.boundCalls.has(r)) return;
          e.boundCalls.add(r);
          for (; e.unboundReasoningIds.length > 0;) {
            const n = e.unboundReasoningIds.shift();
            if (void 0 === n) break;
            const s = sqe(t, n);
            void 0 !== s && 0 !== s.text.length && t.captured.set(s.id, {
              ...s,
              ...(void 0 === s.callId ? {
                callId: r
              } : {})
            });
          }
        }(t, e, dqe(r)) : "message" === r.type && yqe(t));else {
          const s = function (e) {
            if (!xqe(e) || "reasoning" !== e.type) return;
            const t = "string" == typeof e.id ? e.id : "";
            if (0 === t.length) return;
            return {
              id: t,
              text: kqe(e),
              summary: Array.isArray(e.summary) ? e.summary : [],
              encryptedContent: Sqe(e.encrypted_content),
              status: Sqe(e.status)
            };
          }(r);
          void 0 !== s && wqe(e, t, s, n);
        }
      }
      function yqe(e) {
        e.unboundReasoningIds.length = 0;
      }
      function wqe(e, t, r, n) {
        const s = nqe(e.captured, r);
        0 === s.text.length || t.capturedForUi.has(s.id) || (t.capturedForUi.add(s.id), n && t.unboundReasoningIds.push(s.id));
      }
      function vqe(e, t) {
        const r = [];
        for (const n of e.capturedForUi) {
          if (e.hasUi.has(n)) continue;
          const s = t.captured.get(n);
          void 0 !== s && 0 !== s.text.length && (e.hasUi.set(n, "raw"), r.push(_qe(n, 0, s.text)));
        }
        return r.join("");
      }
      function _qe(e, t, r) {
        return `data: ${JSON.stringify({
          type: "response.reasoning_summary_text.delta",
          item_id: e,
          output_index: t ?? 0,
          summary_index: 0,
          delta: r
        })}\n\n`;
      }
      function bqe(e) {
        if (!xqe(e) || !xqe(e.item)) return;
        const t = e.item;
        if ("string" != typeof t.id || 0 === t.id.trim().length || "string" != typeof t.text || 0 === t.text.length) return;
        const r = "string" == typeof e.callId && e.callId.length > 0 ? Gc(e.callId) : void 0;
        return {
          id: t.id,
          text: t.text,
          summary: Array.isArray(t.summary) ? t.summary : [],
          encryptedContent: Sqe(t.encryptedContent),
          status: Sqe(t.status),
          ...(void 0 !== r && r.length > 0 ? {
            callId: r
          } : {})
        };
      }
      function Sqe(e) {
        return "string" == typeof e && e.length > 0 ? e : void 0;
      }
      function kqe(e) {
        if (!Array.isArray(e.content)) return "";
        const t = [];
        for (const r of e.content) xqe(r) && "reasoning_text" === r.type && "string" == typeof r.text && r.text.length > 0 && t.push(r.text);
        return t.join("");
      }
      function xqe(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      const Eqe = "__cursor_chat_reasoning:",
        Iqe = ".",
        Tqe = /__cursor_chat_reasoning:([A-Za-z0-9_-]*)\./g;
      function Cqe(e, t) {
        if (!t) return e;
        const r = async t => {
            const r = await e.doStream(Lqe(t));
            return {
              ...r,
              stream: $qe(r.stream)
            };
          },
          n = async t => {
            const r = await e.doGenerate(Lqe(t)),
              n = Aqe(r.text ?? "");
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
            const s = Reflect.get(e, t, e);
            return "function" == typeof s ? s.bind(e) : s;
          }
        });
      }
      function Pqe(e) {
        return `${Eqe}${Buffer.from(e, "utf8").toString("base64url")}${Iqe}`;
      }
      function Aqe(e) {
        const t = [],
          r = e.replace(Tqe, (e, r) => {
            const n = Rqe(r);
            return void 0 !== n && n.length > 0 ? (t.push(n), "") : e;
          });
        return {
          reasoning: t.join(""),
          text: r
        };
      }
      function Rqe(e) {
        if (0 !== e.length && /^[A-Za-z0-9_-]+$/.test(e)) try {
          const t = Buffer.from(e, "base64url").toString("utf8");
          return t.length > 0 ? t : void 0;
        } catch {
          return;
        }
      }
      function Mqe(e, t) {
        const r = e?.body;
        if ("string" == typeof r && !t && !r.includes(Eqe) && !r.includes(HDe)) return {
          init: e,
          attachedMessages: 0
        };
        const n = BDe(e);
        if (void 0 === n || !Array.isArray(n.messages)) return {
          init: e,
          attachedMessages: 0
        };
        let s = 0;
        const o = n.messages.map(e => {
          if (!Hqe(e) || "assistant" !== e.role) return e;
          const r = {
            ...e
          };
          return function (e, t) {
            const r = function (e) {
              if ("string" == typeof e) return Aqe(e);
              if (!Array.isArray(e)) return {
                reasoning: "",
                text: ""
              };
              const t = [],
                r = [];
              for (const n of e) {
                if (!Hqe(n) || "string" != typeof n.text) continue;
                const e = Aqe(n.text);
                e.reasoning.length > 0 && t.push(e.reasoning), e.text.length > 0 && r.push(e.text);
              }
              return {
                reasoning: t.join(""),
                text: r.join("")
              };
            }(e.content);
            if (0 === r.reasoning.length) return "string" == typeof e.content && (e.content = r.text), !1;
            if ("string" == typeof e.content) e.content = r.text.length > 0 ? r.text : Bqe(e);else if (Array.isArray(e.content)) {
              const t = e.content.flatMap(e => {
                if (!Hqe(e) || "string" != typeof e.text) return [e];
                const t = Aqe(e.text);
                return 0 === t.text.length ? [] : [{
                  ...e,
                  text: t.text
                }];
              });
              e.content = t.length > 0 ? t : Bqe(e);
            }
            if (!t) return !1;
            const n = "string" == typeof e.reasoning_content ? e.reasoning_content : "";
            return e.reasoning_content = `${n}${r.reasoning}`, !0;
          }(r, t) && (s += 1), function (e) {
            if ("string" == typeof e.content) return void (e.content = YDe(e.content));
            if (!Array.isArray(e.content)) return;
            e.content = e.content.map(e => {
              if (!Hqe(e) || "string" != typeof e.text) return e;
              const t = YDe(e.text);
              return t === e.text ? e : {
                ...e,
                text: t
              };
            });
          }(r), r;
        });
        return {
          init: qDe(e, {
            ...n,
            messages: o
          }),
          attachedMessages: s
        };
      }
      async function Jqe(e) {
        if (null === e.body) return e;
        const t = e.headers.get("content-type") ?? "";
        if (t.includes("text/event-stream")) return new Response(function (e) {
          const t = new TextDecoder(),
            r = new TextEncoder();
          let n = "",
            s = "";
          const o = {
              pendingByChoice: new Map(),
              injected: new Set(),
              lastEvent: void 0
            },
            i = (e, t) => {
              0 !== t.length && (e.enqueue(r.encode(t)), s = `${s}${t}`.slice(-4));
            };
          return e.pipeThrough(new TransformStream({
            transform(e, r) {
              n += t.decode(e, {
                stream: !0
              });
              const s = n.split(/(?<=\n)/u);
              n = s.pop() ?? "";
              for (const e of s) i(r, Oqe(e, o));
            },
            flush(e) {
              var t;
              n.length > 0 && i(e, Oqe((t = n).endsWith("\n") ? t : `${t}\n\n`, o));
              const r = Dqe(o);
              var a;
              r.length > 0 && (0 === (a = s).length || a.endsWith("\n\n") || a.endsWith("\r\n\r\n") || i(e, "\n"), i(e, r));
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
            if (!Hqe(e) || !Array.isArray(e.choices)) return t;
            let r = !1;
            for (const t of e.choices) {
              if (!Hqe(t) || !Hqe(t.message)) continue;
              const e = Uqe(t.message);
              void 0 !== e && (Fqe(t.message, e), r = !0);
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
      function Oqe(e, t) {
        const r = e.endsWith("\r\n\r\n") ? "\r\n\r\n" : e.endsWith("\n\n") ? "\n\n" : e.endsWith("\r\n") ? "\r\n" : e.endsWith("\n") ? "\n" : "",
          n = e.slice(0, e.length - r.length);
        if (!n.startsWith("data:")) return e;
        const s = n.slice(5).trimStart();
        if ("" === s) return e;
        if ("[DONE]" === s) {
          const r = Dqe(t);
          return r.length > 0 ? `${r}${e}` : e;
        }
        let o;
        try {
          o = JSON.parse(s);
        } catch {
          return e;
        }
        if (!Hqe(o) || !Array.isArray(o.choices)) return e;
        t.lastEvent = o;
        const i = [];
        let a = !1;
        for (const e of o.choices) {
          if (!Hqe(e)) continue;
          const r = "number" == typeof e.index ? e.index : 0;
          if (Hqe(e.delta)) {
            const n = e.delta,
              s = Uqe(n);
            void 0 !== s && s.length > 0 && t.pendingByChoice.set(r, `${t.pendingByChoice.get(r) ?? ""}${s}`);
            const c = t.pendingByChoice.get(r) ?? "";
            if (0 === c.length) continue;
            if (Nqe(n)) {
              Fqe(n, c), t.injected.add(r), t.pendingByChoice.delete(r), a = !0;
              continue;
            }
            "string" == typeof e.finish_reason && (i.push(qqe(o, r, c, "\n\n")), t.injected.add(r), t.pendingByChoice.delete(r));
          } else if (Hqe(e.message) && !t.injected.has(r)) {
            const n = Uqe(e.message),
              s = `${t.pendingByChoice.get(r) ?? ""}${n ?? ""}`;
            s.length > 0 && (Fqe(e.message, s), t.injected.add(r), t.pendingByChoice.delete(r), a = !0);
          }
        }
        const c = a ? `data: ${JSON.stringify(o)}${r}` : e;
        return i.length > 0 ? `${i.join("")}${c}` : c;
      }
      function Bqe(e) {
        return Array.isArray(e.tool_calls) && e.tool_calls.length > 0 ? null : "";
      }
      function Dqe(e) {
        if (0 === e.pendingByChoice.size) return "";
        const t = e.lastEvent ?? {
            choices: []
          },
          r = [];
        for (const [n, s] of e.pendingByChoice) 0 !== s.length && r.push(qqe(t, n, s, "\n\n"));
        return e.pendingByChoice.clear(), r.join("");
      }
      function qqe(e, t, r, n) {
        return `data: ${JSON.stringify({
          ...e,
          choices: [{
            index: t,
            delta: {
              role: "assistant",
              content: Pqe(r)
            },
            finish_reason: null
          }]
        })}${n}`;
      }
      function Nqe(e) {
        return "string" == typeof e.content && e.content.length > 0 || !!(Array.isArray(e.content) && e.content.length > 0) || Array.isArray(e.tool_calls) && e.tool_calls.length > 0;
      }
      function Fqe(e, t) {
        const r = Pqe(t);
        "string" != typeof e.content ? Array.isArray(e.content) ? e.content = [{
          type: "text",
          text: r
        }, ...e.content] : e.content = r : e.content = `${r}${e.content}`;
      }
      function Uqe(e) {
        return "string" == typeof e.reasoning_content && e.reasoning_content.length > 0 ? e.reasoning_content : "string" == typeof e.reasoning && e.reasoning.length > 0 ? e.reasoning : void 0;
      }
      function Lqe(e) {
        return {
          ...e,
          prompt: (t = e.prompt, t.map(e => {
            if ("assistant" !== e.role) return e;
            const t = e.content.filter(e => "reasoning" === e.type && e.text.length > 0).map(e => e.text).join("");
            if (0 === t.length) return e;
            const r = Pqe(t),
              n = e.content.filter(e => "reasoning" !== e.type),
              s = n.find(e => "text" === e.type);
            return void 0 !== s && "text" === s.type ? {
              ...e,
              content: n.map(e => e === s ? {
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