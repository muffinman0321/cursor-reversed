function lOe(e) {
        const t = pOe();
        if (void 0 !== t) return bOe(t), async (r, n) => {
          const s = crypto.randomUUID(),
            o = Date.now(),
            i = await async function (e, t) {
              const r = e instanceof Request ? e : void 0,
                n = "string" == typeof e ? e : e instanceof URL ? e.toString() : r?.url ?? String(e),
                s = t?.method ?? r?.method ?? (void 0 !== t?.body ? "POST" : "GET"),
                o = await async function (e, t) {
                  if (void 0 === e && void 0 !== t) try {
                    return mOe(await t.clone().text());
                  } catch (e) {
                    return {
                      unreadable: e instanceof Error ? e.message : String(e)
                    };
                  }
                  if (null == e) return;
                  if ("string" == typeof e) return mOe(e);
                  if (e instanceof URLSearchParams) return Object.fromEntries(e.entries());
                  if (e instanceof FormData) {
                    const t = [];
                    return e.forEach((e, r) => {
                      t.push(r);
                    }), {
                      type: "FormData",
                      keys: t
                    };
                  }
                  if (e instanceof Blob) return {
                    type: "Blob",
                    size: e.size,
                    contentType: e.type
                  };
                  if (e instanceof ArrayBuffer) return {
                    type: "ArrayBuffer",
                    byteLength: e.byteLength
                  };
                  if (ArrayBuffer.isView(e)) return {
                    type: e.constructor.name,
                    byteLength: e.byteLength
                  };
                  return {
                    type: e.constructor.name
                  };
                }(t?.body, r),
                i = function (e) {
                  if (null === e || "object" != typeof e) return;
                  const t = e,
                    r = Array.isArray(t.messages) ? t.messages : Array.isArray(t.input) ? t.input : void 0;
                  if (void 0 !== r) for (let e = r.length - 1; e >= 0; e--) {
                    const t = r[e];
                    if (null !== t && "object" == typeof t && "user" === t.role) return hOe(t.content);
                  }
                  return "string" == typeof t.input ? t.input : void 0;
                }(o);
              return {
                method: s,
                url: n,
                headers: {
                  ...wOe(r?.headers),
                  ...wOe(t?.headers)
                },
                body: o,
                ...(void 0 !== i ? {
                  text: i
                } : {})
              };
            }(r, n),
            a = cOe.getStore(),
            c = void 0 === e ? {
              httpRequestId: s
            } : {
              httpRequestId: s,
              ...e,
              invocationId: a
            };
          _Oe(t, {
            type: "request",
            ...c,
            timestamp: new Date().toISOString(),
            ...i
          });
          try {
            const e = await fetch(r, n);
            return _Oe(t, {
              type: "response",
              ...c,
              timestamp: new Date().toISOString(),
              durationMs: Date.now() - o,
              status: e.status,
              statusText: e.statusText,
              headers: wOe(e.headers)
            }), function (e, t, r) {
              r.clone().text().then(r => {
                const n = mOe(r),
                  s = function (e) {
                    if (null === e || "object" != typeof e) return;
                    const t = e;
                    if ("string" == typeof t.text) return t.text;
                    if ("string" == typeof t.output_text) return t.output_text;
                    const r = hOe(t.content);
                    if (void 0 !== r) return r;
                    if (Array.isArray(t.choices)) return t.choices.map(e => {
                      if (null === e || "object" != typeof e) return;
                      const t = e;
                      return "string" == typeof t.text ? t.text : null !== t.message && "object" == typeof t.message ? hOe(t.message.content) : void 0;
                    }).filter(e => void 0 !== e).join("");
                    return;
                  }(n),
                  o = function (e) {
                    if (null === e || "object" != typeof e) return;
                    const t = e;
                    if (Array.isArray(t.toolCalls)) return 0 === t.toolCalls.length ? void 0 : t.toolCalls;
                    if (!Array.isArray(t.choices)) return;
                    const r = t.choices.flatMap(e => {
                      if (null === e || "object" != typeof e) return [];
                      const t = e.message;
                      if (null === t || "object" != typeof t) return [];
                      const r = t.tool_calls;
                      return Array.isArray(r) ? r : [];
                    });
                    return gOe(r);
                  }(n);
                _Oe(e, {
                  type: "responseBody",
                  ...t,
                  timestamp: new Date().toISOString(),
                  body: n,
                  ...(void 0 !== s ? {
                    text: s
                  } : {}),
                  ...(void 0 !== o ? {
                    toolCalls: o
                  } : {})
                });
              }).catch(r => {
                _Oe(e, {
                  type: "responseBody",
                  ...t,
                  timestamp: new Date().toISOString(),
                  body: {
                    unreadable: r instanceof Error ? r.message : String(r)
                  }
                });
              });
            }(t, c, e), e;
          } catch (e) {
            throw _Oe(t, {
              type: "error",
              ...c,
              timestamp: new Date().toISOString(),
              durationMs: Date.now() - o,
              error: e instanceof Error ? e.message : String(e)
            }), e;
          }
        };
      }
      function uOe(e, t) {
        return void 0 === e ? t() : cOe.run(e, t);
      }
      function dOe(e) {
        const t = [],
          r = new Set();
        let n = e;
        for (; null != n && !r.has(n);) {
          if (r.add(n), !(n instanceof Error)) {
            t.push({
              name: typeof n,
              message: String(n)
            });
            break;
          }
          if (t.push({
            name: n.name,
            message: n.message,
            ...(void 0 !== n.stack ? {
              stack: n.stack
            } : {})
          }), n = n.cause, t.length >= 6) break;
        }
        return t;
      }
      function pOe() {
        if (!function (e) {
          const t = e.CURSOR_AGENT_LOCAL_REQUEST_LOG?.trim();
          return (void 0 === t || "0" !== (r = t) && "false" !== r.toLowerCase() && "off" !== r) && (void 0 !== t || "true" === e.DEV || "development" === e.NODE_ENV);
          var r;
        }(process.env)) return;
        const e = process.env.CURSOR_AGENT_LOCAL_REQUEST_LOG?.trim(),
          t = void 0 === e || "" === e ? "/tmp/cursor-agent-local-requests.jsonl" : e,
          r = process.env.CURSOR_AGENT_LOCAL_REQUEST_LOG_HTML?.trim();
        return {
          jsonlPath: t,
          htmlPath: void 0 === r || "" === r ? SOe(t, ".html") : r
        };
      }
      function mOe(e) {
        if ("" === e.trim()) return "";
        const t = function (e) {
          const t = [],
            r = [],
            n = new Map();
          let s = !1;
          for (const o of e.split(/\r?\n\r?\n+/u)) {
            const e = o.split(/\r?\n/u).filter(e => e.startsWith("data:")).map(e => e.slice(5).trimStart());
            if (0 === e.length) continue;
            const i = e.join("\n");
            if ("[DONE]" !== i) try {
              const e = JSON.parse(i);
              yOe(e, r), fOe(e, n), t.push(e);
            } catch {
              t.push(i);
            } else s = !0;
          }
          if (0 === t.length && !s) return;
          return {
            type: "serverSentEvents",
            eventCount: t.length,
            done: s,
            text: r.join(""),
            toolCalls: gOe(Array.from(n.values())) ?? [],
            events: t
          };
        }(e);
        if (void 0 !== t) return vOe(t);
        try {
          return vOe(JSON.parse(e));
        } catch {
          return e;
        }
      }
      function hOe(e) {
        if ("string" == typeof e) return e;
        if (!Array.isArray(e)) return;
        const t = e.map(e => "string" == typeof e ? e : null !== e && "object" == typeof e && "string" == typeof e.text ? e.text : "").join("");
        return "" === t ? void 0 : t;
      }
      function fOe(e, t) {
        if (null === e || "object" != typeof e) return;
        const r = e.choices;
        if (Array.isArray(r)) for (const e of r) {
          if (null === e || "object" != typeof e) continue;
          const r = e.delta;
          if (null === r || "object" != typeof r) continue;
          const n = r.tool_calls;
          if (Array.isArray(n)) for (const [e, r] of n.entries()) {
            if (null === r || "object" != typeof r) continue;
            const n = "number" == typeof r.index ? r.index : e,
              s = t.get(n),
              o = r.function,
              i = null !== o && "object" == typeof o ? o : void 0;
            t.set(n, {
              id: "string" == typeof r.id ? r.id : s?.id,
              function: {
                name: (s?.function?.name ?? "") + ("string" == typeof i?.name ? i.name : ""),
                arguments: (s?.function?.arguments ?? "") + ("string" == typeof i?.arguments ? i.arguments : "")
              }
            });
          }
        }
      }
      function gOe(e) {
        const t = e.flatMap(e => {
          if (null === e || "object" != typeof e) return [];
          const t = e.function;
          if (null === t || "object" != typeof t) return [];
          const r = t.name;
          if ("string" != typeof r || "" === r) return [];
          const n = t.arguments;
          let s = n;
          if ("string" == typeof n && "" !== n) try {
            s = JSON.parse(n);
          } catch {}
          return [{
            ...(void 0 !== e.id && "string" == typeof e.id ? {
              id: e.id
            } : {}),
            name: r,
            arguments: s
          }];
        });
        return 0 === t.length ? void 0 : t;
      }
      function yOe(e, t) {
        if (null === e || "object" != typeof e) return;
        "string" == typeof e.type && e.type.endsWith(".delta") && "string" == typeof e.delta && t.push(e.delta);
        const r = e.delta;
        null !== r && "object" == typeof r && "string" == typeof r.text && t.push(r.text);
        const n = e.choices;
        if (Array.isArray(n)) for (const e of n) {
          if (null === e || "object" != typeof e) continue;
          const r = e.delta;
          null !== r && "object" == typeof r && "string" == typeof r.content && t.push(r.content), "string" == typeof e.text && t.push(e.text);
        }
      }
      function wOe(e) {
        if (void 0 === e) return {};
        const t = [];
        return e instanceof Headers ? e.forEach((e, r) => {
          t.push([r, e]);
        }) : Array.isArray(e) ? t.push(...e) : t.push(...Object.entries(e)), Object.fromEntries(t.map(([e, t]) => [e, iOe.test(e) ? oOe : t]));
      }
      function vOe(e) {
        return Array.isArray(e) ? e.map(e => vOe(e)) : null === e || "object" != typeof e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e, iOe.test(e) ? oOe : vOe(t)]));
      }
      function _Oe(e, t) {
        (0, br.mkdirSync)((0, kr.dirname)(e.jsonlPath), {
          recursive: !0
        }), (0, br.appendFileSync)(e.jsonlPath, `${JSON.stringify(t)}\n`), function (e) {
          (0, br.mkdirSync)((0, kr.dirname)(e.htmlPath), {
            recursive: !0
          });
          const t = function (e, t) {
            let r;
            try {
              r = (0, br.openSync)(e, "r");
              const n = (0, br.fstatSync)(r).size,
                s = Math.min(n, t),
                o = n - s,
                i = Buffer.allocUnsafe(s);
              let a = 0;
              for (; a < s;) {
                const e = (0, br.readSync)(r, i, a, s - a, o + a);
                if (0 === e) break;
                a += e;
              }
              let c = i.toString("utf8", 0, a);
              if (o > 0) {
                const e = c.indexOf("\n");
                c = e >= 0 ? c.slice(e + 1) : "";
              }
              return c;
            } catch {
              return "";
            } finally {
              void 0 !== r && (0, br.closeSync)(r);
            }
          }(e.jsonlPath, sOe);
          (0, br.writeFileSync)(e.htmlPath, function (e, t) {
            const r = JSON.stringify(t).replace(/</gu, "\\u003c"),
              n = "Cursor Agent Local Requests";
            return `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1" />\n  <title>${n}</title>\n  <style>\n    :root { color-scheme: light dark; font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }\n    body { margin: 0; background: Canvas; color: CanvasText; }\n    header { position: sticky; top: 0; z-index: 1; padding: 16px 20px; border-bottom: 1px solid color-mix(in srgb, CanvasText 16%, transparent); background: color-mix(in srgb, Canvas 92%, transparent); backdrop-filter: blur(12px); }\n    h1 { margin: 0 0 6px; font-size: 18px; }\n    .path { margin: 0; color: color-mix(in srgb, CanvasText 62%, transparent); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; }\n    main { padding: 16px 20px 32px; }\n    .summary { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }\n    .pill { border: 1px solid color-mix(in srgb, CanvasText 16%, transparent); border-radius: 999px; padding: 5px 10px; font-size: 12px; }\n    .run { border: 1px solid color-mix(in srgb, CanvasText 22%, transparent); border-radius: 14px; margin: 0 0 18px; overflow: hidden; }\n    .run-header { display: flex; gap: 12px; align-items: center; justify-content: space-between; padding: 14px; background: color-mix(in srgb, CanvasText 7%, transparent); }\n    .run-title { margin: 0; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; overflow-wrap: anywhere; }\n    .run-meta { margin: 4px 0 0; color: color-mix(in srgb, CanvasText 62%, transparent); font-size: 12px; }\n    .upload-button { flex: none; border: 1px solid color-mix(in srgb, CanvasText 24%, transparent); border-radius: 7px; padding: 7px 10px; color: CanvasText; background: Canvas; font-size: 12px; font-weight: 600; text-decoration: none; }\n    .upload-button:hover { background: color-mix(in srgb, CanvasText 8%, transparent); }\n    .attempt { margin: 12px; border: 1px solid color-mix(in srgb, CanvasText 14%, transparent); border-radius: 10px; overflow: hidden; }\n    .attempt-title { padding: 9px 12px; font-size: 12px; font-weight: 600; background: color-mix(in srgb, CanvasText 4%, transparent); }\n    .invocation { margin: 10px; }\n    .invocation-title { margin: 0 0 7px; color: color-mix(in srgb, CanvasText 70%, transparent); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; overflow-wrap: anywhere; }\n    .request { border: 1px solid color-mix(in srgb, CanvasText 18%, transparent); border-radius: 9px; margin: 0 0 10px; overflow: hidden; }\n    .request-header { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 12px 14px; background: color-mix(in srgb, CanvasText 5%, transparent); }\n    .method { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; }\n    .url { overflow-wrap: anywhere; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; }\n    .status { border-radius: 999px; padding: 4px 8px; font-size: 12px; background: color-mix(in srgb, CanvasText 9%, transparent); }\n    .status.error { background: color-mix(in srgb, red 25%, transparent); }\n    details { border-top: 1px solid color-mix(in srgb, CanvasText 12%, transparent); }\n    summary { cursor: pointer; padding: 10px 14px; font-weight: 600; }\n    pre { margin: 0; padding: 0 14px 14px; overflow: auto; font-size: 12px; line-height: 1.45; }\n    .json { padding: 0 14px 14px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.45; overflow: auto; }\n    .json details { border: 0; margin-left: 16px; }\n    .json summary { padding: 2px 0; font-weight: 400; }\n    .json-row { display: flex; gap: 8px; padding: 1px 0; }\n    .json-key { color: color-mix(in srgb, CanvasText 62%, transparent); }\n    .json-string { color: #2f8f46; }\n    .json-number, .json-boolean { color: #8b5cf6; }\n    .json-null { color: color-mix(in srgb, CanvasText 48%, transparent); }\n    .tool-list { padding: 0 14px 14px; }\n    .tool-row { border: 0; border-radius: 8px; margin: 4px 0; background: color-mix(in srgb, CanvasText 4%, transparent); }\n    .tool-row summary { display: grid; grid-template-columns: minmax(140px, max-content) minmax(0, 1fr); gap: 8px 12px; align-items: baseline; padding: 8px 10px; }\n    .tool-name { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; }\n    .tool-description { color: color-mix(in srgb, CanvasText 70%, transparent); font-weight: 400; overflow-wrap: anywhere; }\n    .tool-kind { color: color-mix(in srgb, CanvasText 58%, transparent); font-weight: 400; }\n    .tool-detail-body { padding: 0 10px 10px; }\n    .tool-detail-body details { border: 0; margin-top: 6px; }\n    .tool-detail-body summary { display: block; padding: 4px 0; }\n    .tool-description-text { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 12px; line-height: 1.45; }\n    .message { padding: 12px 14px; border-top: 1px solid color-mix(in srgb, CanvasText 12%, transparent); }\n    .message-label { margin: 0 0 6px; color: color-mix(in srgb, CanvasText 62%, transparent); font-size: 11px; font-weight: 700; text-transform: uppercase; }\n    .message-text { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 13px; line-height: 1.5; }\n    .empty { color: color-mix(in srgb, CanvasText 62%, transparent); }\n  </style>\n</head>\n<body>\n  <header>\n    <h1>${n}</h1>\n    <p class="path">${s = e, s.replace(/[&<>"']/gu, e => {
              switch (e) {
                case "&":
                  return "&amp;";
                case "<":
                  return "&lt;";
                case ">":
                  return "&gt;";
                case '"':
                  return "&quot;";
                case "'":
                  return "&#39;";
                default:
                  return e;
              }
            })}</p>\n  </header>\n  <main>\n    <div id="summary" class="summary"></div>\n    <div id="runs"></div>\n  </main>\n  <script>\n    // EMBEDDED_JSONL holds a bounded tail of the log. The agent re-embeds this\n    // tail on each append, so the page live-updates by re-reading itself — which\n    // works over file:// (where the viewer is normally opened and fetching a\n    // sibling file is blocked). Embedding only the tail keeps each rewrite cheap\n    // regardless of total log size.\n    const EMBEDDED_JSONL = ${r};\n    let currentJsonl = EMBEDDED_JSONL;\n    renderFromJsonl(currentJsonl);\n    setInterval(pollForChanges, 500);\n\n    function renderFromJsonl(jsonl, openDetails = new Set()) {\n      const events = jsonl.split("\\n").filter(Boolean).map(line => {\n        try { return JSON.parse(line); } catch (error) { return { type: "parseError", line, error: String(error) }; }\n      });\n      const groupedRequests = new Map();\n      for (const event of events) {\n        if (!event.httpRequestId) continue;\n        const group = groupedRequests.get(event.httpRequestId) ?? { httpRequestId: event.httpRequestId };\n        group[event.type] = event;\n        groupedRequests.set(event.httpRequestId, group);\n      }\n      const runsById = new Map();\n      const uncorrelatedRequests = [];\n      for (const group of groupedRequests.values()) {\n        const request = group.request ?? group.response ?? group.error ?? group.responseBody;\n        if (!request?.generationUUID) {\n          uncorrelatedRequests.push(group);\n          continue;\n        }\n        const run = getOrCreateRun(runsById, request.generationUUID, request.conversationId);\n        const attemptKey = request.attemptRequestId ?? \`attempt-\${request.attempt ?? "unknown"}\`;\n        const attempt = run.attempts.get(attemptKey) ?? {\n          attemptRequestId: attemptKey,\n          attempt: request.attempt,\n          invocations: new Map(),\n        };\n        run.attempts.set(attemptKey, attempt);\n        const invocationKey = request.invocationId ?? "Provider setup";\n        const invocation = attempt.invocations.get(invocationKey) ?? {\n          invocationId: invocationKey,\n          requests: [],\n        };\n        invocation.requests.push(group);\n        attempt.invocations.set(invocationKey, invocation);\n        run.latestTimestamp = laterTimestamp(run.latestTimestamp, request.timestamp);\n      }\n      for (const event of events) {\n        if (event.type !== "promptQualityRunSnapshot") continue;\n        const run = getOrCreateRun(runsById, event.generationUUID, event.conversationId);\n        run.snapshot = event;\n        run.latestTimestamp = laterTimestamp(run.latestTimestamp, event.timestamp);\n      }\n      const runs = Array.from(runsById.values()).sort((a, b) =>\n        String(b.latestTimestamp ?? "").localeCompare(String(a.latestTimestamp ?? ""))\n      );\n      const groups = Array.from(groupedRequests.values());\n      document.querySelector("#summary").innerHTML = [\n        ["Events", events.length],\n        ["Runs", runs.length],\n        ["Requests", groups.length],\n        ["Errors", groups.filter(group => group.error).length],\n        ["Auto-refresh", "0.5s"],\n      ].map(([label, value]) => \`<span class="pill">\${label}: \${value}</span>\`).join("");\n      document.querySelector("#runs").innerHTML = runs.length === 0 && uncorrelatedRequests.length === 0\n        ? '<p class="empty">No requests logged yet. Keep this page open while running the local agent.</p>'\n        : runs.map(renderRun).join("") + renderUncorrelatedRequests(uncorrelatedRequests);\n      restoreOpenDetails(openDetails);\n    }\n\n    function getOrCreateRun(runsById, generationUUID, conversationId) {\n      const existing = runsById.get(generationUUID);\n      if (existing) return existing;\n      const run = {\n        generationUUID,\n        conversationId,\n        attempts: new Map(),\n        snapshot: undefined,\n        latestTimestamp: undefined,\n      };\n      runsById.set(generationUUID, run);\n      return run;\n    }\n\n    function laterTimestamp(current, candidate) {\n      if (!candidate) return current;\n      return !current || candidate > current ? candidate : current;\n    }\n\n    function renderRun(run) {\n      const snapshot = run.snapshot;\n      const urlProtocol = snapshot?.urlProtocol === "cursor-dev" ? "cursor-dev" : "cursor";\n      const uploadLink = snapshot\n        ? urlProtocol + "://local-agent-prompt-quality/upload?generationUUID=" +\n          encodeURIComponent(run.generationUUID) +\n          "&nonce=" +\n          encodeURIComponent(snapshot.capabilityNonce)\n        : undefined;\n      const attempts = Array.from(run.attempts.values()).sort(\n        (a, b) => (a.attempt ?? 0) - (b.attempt ?? 0)\n      );\n      const status = snapshot\n        ? \`\${snapshot.terminalStatus} · \${snapshot.invocationCount} invocation\${snapshot.invocationCount === 1 ? "" : "s"}\`\n        : "Run in progress";\n      return \`<section class="run">\n        <div class="run-header">\n          <div>\n            <h2 class="run-title">\${escapeHtml(run.generationUUID)}</h2>\n            <p class="run-meta">\${escapeHtml(status)}\${run.conversationId ? \` · Conversation \${escapeHtml(run.conversationId)}\` : ""}</p>\n          </div>\n          \${uploadLink ? \`<a class="upload-button" href="\${escapeAttribute(uploadLink)}">Upload to Prompt Quality</a>\` : ""}\n        </div>\n        \${attempts.map(renderAttempt).join("")}\n      </section>\`;\n    }\n\n    function renderAttempt(attempt) {\n      const invocations = Array.from(attempt.invocations.values());\n      return \`<section class="attempt">\n        <div class="attempt-title">Attempt \${escapeHtml(attempt.attempt ?? "?")} · \${escapeHtml(attempt.attemptRequestId)}</div>\n        \${invocations.map(renderInvocation).join("")}\n      </section>\`;\n    }\n\n    function renderInvocation(invocation) {\n      return \`<section class="invocation">\n        <h3 class="invocation-title">\${escapeHtml(invocation.invocationId)}</h3>\n        \${invocation.requests.map(renderGroup).join("")}\n      </section>\`;\n    }\n\n    function renderUncorrelatedRequests(groups) {\n      if (groups.length === 0) return "";\n      return \`<section class="run">\n        <div class="run-header"><div><h2 class="run-title">Uncorrelated Provider Requests</h2><p class="run-meta">Auxiliary requests outside an agent run</p></div></div>\n        <div class="invocation">\${groups.map(renderGroup).join("")}</div>\n      </section>\`;\n    }\n\n    async function pollForChanges() {\n      try {\n        const viewerUrl = window.location.href.split("#")[0].split("?")[0];\n        const response = await fetch(\`\${viewerUrl}?t=\${Date.now()}\`, { cache: "no-store" });\n        const nextJsonl = extractEmbeddedJsonl(await response.text());\n        if (nextJsonl !== undefined && nextJsonl !== currentJsonl) {\n          const openDetails = captureOpenDetails();\n          currentJsonl = nextJsonl;\n          renderFromJsonl(currentJsonl, openDetails);\n        }\n      } catch {\n        // Some browsers restrict file:// fetches. In that case the page remains\n        // usable as a snapshot and can be manually refreshed.\n      }\n    }\n\n    function extractEmbeddedJsonl(html) {\n      const match = html.match(/const EMBEDDED_JSONL = ([\\s\\S]*?);\\n\\s*let currentJsonl/u);\n      if (!match) return undefined;\n      try { return JSON.parse(match[1]); } catch { return undefined; }\n    }\n\n    function captureOpenDetails() {\n      return new Set(Array.from(document.querySelectorAll("details[data-detail-key][open]")).map(details => details.dataset.detailKey));\n    }\n\n    function restoreOpenDetails(openDetails) {\n      for (const details of document.querySelectorAll("details[data-detail-key]")) {\n        details.open = openDetails.has(details.dataset.detailKey);\n      }\n    }\n\n    function renderGroup(group) {\n      const request = group.request ?? {};\n      const response = group.response;\n      const error = group.error;\n      const statusText = error ? \`Error · \${error.durationMs ?? "?"}ms\` : response ? \`\${response.status} \${response.statusText} · \${response.durationMs}ms\` : "Pending";\n      return \`<section class="request">\n        <div class="request-header">\n          <span class="method">\${escapeHtml(request.method ?? "?")}</span>\n          <span class="url">\${escapeHtml(request.url ?? group.httpRequestId)}</span>\n          <span class="status \${error ? "error" : ""}">\${escapeHtml(statusText)}</span>\n        </div>\n        \${request.text ? renderMessage("User message", request.text) : ""}\n        \${group.responseBody?.text ? renderMessage("Agent response", group.responseBody.text) : ""}\n        \${renderResponseToolCalls(group.responseBody?.toolCalls)}\n        \${request.generationUUID ? renderDetails("Correlation", {\n          httpRequestId: request.httpRequestId,\n          generationUUID: request.generationUUID,\n          attemptRequestId: request.attemptRequestId,\n          attempt: request.attempt,\n          conversationId: request.conversationId,\n          invocationId: request.invocationId,\n        }, \`\${group.httpRequestId}:correlation\`) : ""}\n        \${renderDetails("Request headers", request.headers, \`\${group.httpRequestId}:requestHeaders\`)}\n        \${renderToolsDetails(request.body, \`\${group.httpRequestId}:requestTools\`)}\n        \${renderDetails("Request body", request.body, \`\${group.httpRequestId}:requestBody\`)}\n        \${response ? renderDetails("Response headers", response.headers, \`\${group.httpRequestId}:responseHeaders\`) : ""}\n        \${group.responseBody ? renderDetails("Response body", group.responseBody.body, \`\${group.httpRequestId}:responseBody\`) : ""}\n        \${error ? renderDetails("Error", error.error, \`\${group.httpRequestId}:error\`) : ""}\n      </section>\`;\n    }\n\n    function renderMessage(label, text) {\n      return \`<div class="message"><p class="message-label">\${escapeHtml(label)}</p><p class="message-text">\${escapeHtml(text)}</p></div>\`;\n    }\n\n    function renderResponseToolCalls(toolCalls) {\n      if (!Array.isArray(toolCalls)) return "";\n      return toolCalls.map(toolCall => {\n        const args = typeof toolCall.arguments === "string"\n          ? toolCall.arguments\n          : JSON.stringify(toolCall.arguments, undefined, 2);\n        return renderMessage("Tool call · " + (toolCall.name ?? "unknown"), args ?? "");\n      }).join("");\n    }\n\n    function renderDetails(label, value, detailKey) {\n      return \`<details data-detail-key="\${escapeAttribute(detailKey)}"><summary>\${escapeHtml(label)}</summary><div class="json">\${renderJson(value, undefined, detailKey + ":json")}</div></details>\`;\n    }\n\n    function renderToolsDetails(body, detailKey) {\n      const tools = body && typeof body === "object" && Array.isArray(body.tools) ? body.tools : undefined;\n      if (!tools || tools.length === 0) return "";\n\n      return \`<details data-detail-key="\${escapeAttribute(detailKey)}"><summary>Request tools (\${tools.length})</summary><div class="tool-list">\${tools.map((tool, index) => renderTool(tool, detailKey + ":" + index)).join("")}</div></details>\`;\n    }\n\n    function renderTool(tool, detailKey) {\n      const info = describeTool(tool);\n      return \`<details class="tool-row" data-detail-key="\${escapeAttribute(detailKey)}"><summary><span class="tool-name">\${escapeHtml(info.name)}</span><span class="tool-kind">\${escapeHtml(info.kind)}</span></summary><div class="tool-detail-body">\${info.description ? \`<details data-detail-key="\${escapeAttribute(detailKey + ":description")}"><summary>Description</summary><p class="tool-description-text">\${escapeHtml(info.description)}</p></details>\` : ""}<details data-detail-key="\${escapeAttribute(detailKey + ":schema")}"><summary>Full schema</summary><div class="json">\${renderJson(tool, undefined, detailKey + ":json")}</div></details></div></details>\`;\n    }\n\n    function describeTool(tool) {\n      if (!tool || typeof tool !== "object") {\n        return { name: "unknown", kind: "", description: "" };\n      }\n      const fn = tool.function && typeof tool.function === "object" ? tool.function : undefined;\n      const name = typeof fn?.name === "string"\n        ? fn.name\n        : typeof tool.name === "string"\n          ? tool.name\n          : "unknown";\n      const kind = typeof tool.type === "string" ? tool.type : "";\n      const description = typeof fn?.description === "string"\n        ? fn.description\n        : typeof tool.description === "string"\n          ? tool.description\n          : "";\n      return { name, kind, description };\n    }\n\n    function renderJson(value, label, detailKey) {\n      const labelPrefix = label === undefined ? "" : \`<span class="json-key">\${escapeHtml(label)}:</span>\`;\n      if (Array.isArray(value)) {\n        return \`<details data-detail-key="\${escapeAttribute(detailKey)}"><summary>\${labelPrefix} Array(\${value.length})</summary>\${value.map((item, index) => renderJson(item, String(index), detailKey + ":" + index)).join("")}</details>\`;\n      }\n      if (value && typeof value === "object") {\n        const entries = Object.entries(value);\n        return \`<details data-detail-key="\${escapeAttribute(detailKey)}"><summary>\${labelPrefix} Object(\${entries.length})</summary>\${entries.map(([key, nested]) => renderJson(nested, key, detailKey + ":" + key)).join("")}</details>\`;\n      }\n      return \`<div class="json-row">\${labelPrefix}<span class="\${jsonScalarClass(value)}">\${escapeHtml(JSON.stringify(value))}</span></div>\`;\n    }\n\n    function jsonScalarClass(value) {\n      if (value === null) return "json-null";\n      return \`json-\${typeof value}\`;\n    }\n\n    function escapeHtml(value) {\n      return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));\n    }\n\n    function escapeAttribute(value) {\n      return escapeHtml(value);\n    }\n  <\/script>\n</body>\n</html>\n`;
            var s;
          }(e.jsonlPath, t));
        }(e);
      }
      function bOe(e) {
        aOe.has(e.jsonlPath) || (aOe.add(e.jsonlPath), (0, br.mkdirSync)((0, kr.dirname)(e.jsonlPath), {
          recursive: !0
        }), _Oe(e, {
          type: "sessionStart",
          timestamp: new Date().toISOString(),
          pid: process.pid
        }));
      }
      function SOe(e, t) {
        return e.replace(/\.[^/.]*$/u, "") + t;
      }
      function kOe(e) {
        return void 0 !== e && "" !== e ? e : "Cursor-CLI/unknown";
      }
      function xOe(e) {
        return {
          ...e.customHeaders,
          "User-Agent": kOe(e.userAgent)
        };
      }
      function EOe(e, t = fetch, r) {
        return (n, s) => {
          const o = new Headers(n instanceof Request ? n.headers : void 0);
          if (void 0 !== s?.headers && new Headers(s.headers).forEach((e, t) => {
            o.set(t, e);
          }), void 0 !== r) for (const [e, t] of Object.entries(r)) o.set(e, t);
          return o.set("User-Agent", kOe(e)), t(n, {
            ...s,
            headers: o
          });
        };
      }
      const IOe = new Set(["chat_completions", "responses", "openai_chat", "openai_responses"]),
        TOe = new Set([...IOe, "anthropic_messages"]);
      function COe(e) {
        return e.some(e => TOe.has(e));
      }
      async function POe(e) {
        if (UOe(e.baseUrl)) return {
          apiType: "anthropic_messages"
        };
        const t = await NOe(e);
        return MOe(t?.entry, e.modelId, t?.extendedCapabilitiesDetected ?? !1);
      }
      function AOe(e, t, r, n) {
        return UOe(e.baseUrl) ? {
          apiType: "anthropic_messages",
          ...(void 0 !== t.contextLength ? {
            contextLength: t.contextLength
          } : {}),
          ...(void 0 !== t.longContextThresholdTokens ? {
            longContextThresholdTokens: t.longContextThresholdTokens
          } : {}),
          ...(t.modelId !== r ? {
            remappedModelId: t.modelId
          } : {})
        } : MOe(t, r, n);
      }
      function ROe(e, t, r, n, s) {
        return {
          modelId: t,
          baseUrl: e.baseUrl,
          ...(void 0 !== e.apiKey ? {
            apiKey: e.apiKey
          } : {}),
          ...(void 0 !== e.apiKeyHelper ? {
            apiKeyHelper: e.apiKeyHelper
          } : {}),
          ...(void 0 !== r ? {
            userAgent: r
          } : {}),
          ...(void 0 !== n ? {
            customHeaders: n
          } : {}),
          ...(void 0 !== s ? {
            fetchImpl: s
          } : {})
        };
      }