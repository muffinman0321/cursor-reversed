var init_conversation_root_state_difference = __esm({
  "../agent-client/dist/conversation-root-state-difference.js"() {
    "use strict";
  }
});
function withGatewayHeaders(customHeaders, ids) {
  const configured = new Set(Object.keys(customHeaders ?? {}).map(name17 => name17.toLowerCase()));
  const added = Object.entries({
    [GATEWAY_REQUEST_ID_HEADER]: ids.requestId,
    [GATEWAY_AGENT_ID_HEADER]: ids.agentId
  }).flatMap(([name17, value]) => value === void 0 || configured.has(name17.toLowerCase()) ? [] : [[name17, sanitizeHeaderValue(value)]]);
  return {
    ...customHeaders,
    ...Object.fromEntries(added)
  };
}
function withGatewayRequestIdHeader(customHeaders, requestId) {
  return withGatewayHeaders(customHeaders, {
    requestId,
    agentId: void 0
  });
}
var GATEWAY_REQUEST_ID_HEADER, GATEWAY_AGENT_ID_HEADER;
var init_gateway_headers = __esm({
  "../agent-client/dist/gateway-headers.js"() {
    "use strict";

    init_common2();
    GATEWAY_REQUEST_ID_HEADER = "X-Request-Id";
    GATEWAY_AGENT_ID_HEADER = "X-Agent-Id";
  }
});
function instrumentGatewayFetch(baseFetch, options2) {
  const now2 = options2.now ?? (() => performance.now());
  const epochNow = options2.epochNow ?? (() => Date.now());
  let nextRequestIndex = 0;
  return async (input, init) => {
    const identity = {
      requestId: options2.requestId,
      attempt: options2.attempt ?? 0,
      requestIndex: nextRequestIndex++,
      sentAtEpochMs: epochNow()
    };
    const sentAt = now2();
    const signal = init?.signal ?? (input instanceof Request ? input.signal : void 0);
    const report = fields => {
      try {
        options2.onTiming(withoutUndefined({
          ...identity,
          modelId: options2.modelId,
          ...fields
        }));
      } catch {}
    };
    let response;
    try {
      response = await baseFetch(input, init);
    } catch (error3) {
      report({
        totalMs: now2() - sentAt,
        ...failureOf(error3, signal)
      });
      throw error3;
    }
    const ttfbMs = now2() - sentAt;
    const headerFields = {
      ttfbMs,
      httpStatus: response.status,
      gatewayRequestId: gatewayRequestIdOf(response.headers)
    };
    const statusOutcome = response.status >= 400 ? "http_error" : "ok";
    const isEventStream = response.headers.get("content-type")?.includes("text/event-stream") === true;
    if (response.body === null || !isEventStream) {
      report({
        ...headerFields,
        totalMs: ttfbMs,
        outcome: statusOutcome
      });
      return response;
    }
    const [callerBody, scannedBody] = response.body.tee();
    const reported = scanEventStream(scannedBody, () => now2() - sentAt).then(scan2 => {
      const totalMs = now2() - sentAt;
      const streamMs = scan2.firstContentMs === void 0 ? void 0 : Math.max(0, totalMs - scan2.firstContentMs);
      report({
        ...headerFields,
        firstEventMs: scan2.firstEventMs,
        firstContentMs: scan2.firstContentMs,
        streamMs,
        totalMs,
        outputTokens: scan2.outputTokens,
        outputTokensPerSecond: scan2.outputTokens !== void 0 && streamMs !== void 0 && streamMs > 0 ? scan2.outputTokens / streamMs * 1e3 : void 0,
        ...(scan2.modelId === void 0 ? {} : {
          modelId: scan2.modelId
        }),
        ...(scan2.failure === void 0 ? {
          outcome: statusOutcome
        } : failureOf(scan2.failure, signal))
      });
    });
    return new Response(endAfter(callerBody, reported), {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers
    });
  };
}
function isGatewayContentEvent(data) {
  return CONTENT_EVENT_PATTERN.test(data);
}
async function scanEventStream(body, elapsed) {
  const scan2 = {};
  const observe = block => {
    const data = eventData(block);
    if (data === void 0) {
      return;
    }
    scan2.firstEventMs ??= elapsed();
    if (scan2.firstContentMs === void 0 && isGatewayContentEvent(data)) {
      scan2.firstContentMs = elapsed();
    }
    scan2.modelId ??= MODEL_PATTERN.exec(data)?.[1];
    if (data.includes('"usage"')) {
      const tokens = OUTPUT_TOKENS_PATTERN.exec(data)?.[1];
      if (tokens !== void 0) {
        scan2.outputTokens = Number(tokens);
      }
    }
  };
  const reader = body.getReader();
  const decoder2 = new TextDecoder();
  let buffer = "";
  try {
    for (;;) {
      const {
        done,
        value
      } = await reader.read();
      if (done) {
        break;
      }
      const searchFrom = Math.max(0, buffer.length - 3);
      buffer += decoder2.decode(value, {
        stream: true
      });
      let boundary = findEventBoundary(buffer, searchFrom);
      while (boundary !== void 0) {
        observe(buffer.slice(0, boundary.index));
        buffer = buffer.slice(boundary.index + boundary.length);
        boundary = findEventBoundary(buffer, 0);
      }
    }
    buffer += decoder2.decode();
    if (buffer.trim().length > 0) {
      observe(buffer);
    }
  } catch (error3) {
    scan2.failure = error3;
  } finally {
    reader.releaseLock();
  }
  return scan2;
}
function eventData(block) {
  const data = [];
  let isEvent = false;
  for (const rawLine of block.split("\n")) {
    const line = rawLine.endsWith("\r") ? rawLine.slice(0, -1) : rawLine;
    if (line.length === 0 || line.startsWith(":")) {
      continue;
    }
    isEvent = true;
    if (line.startsWith("data:")) {
      data.push(line.slice("data:".length).trimStart());
    }
  }
  return isEvent ? data.join("\n") : void 0;
}
function findEventBoundary(buffer, from2) {
  const lf = buffer.indexOf("\n\n", from2);
  const crlf = buffer.indexOf("\r\n\r\n", from2);
  if (crlf !== -1 && (lf === -1 || crlf < lf)) {
    return {
      index: crlf,
      length: 4
    };
  }
  return lf === -1 ? void 0 : {
    index: lf,
    length: 2
  };
}
function endAfter(body, settled) {
  const reader = body.getReader();
  return new ReadableStream({
    async pull(controller) {
      let chunk;
      try {
        chunk = await reader.read();
      } catch (error3) {
        await settled;
        controller.error(error3);
        return;
      }
      if (chunk.done) {
        await settled;
        controller.close();
        return;
      }
      controller.enqueue(chunk.value);
    },
    cancel(reason) {
      return reader.cancel(reason);
    }
  });
}
function gatewayRequestIdOf(headers) {
  for (const name17 of GATEWAY_REQUEST_ID_RESPONSE_HEADERS) {
    const value = headers.get(name17)?.trim();
    if (value !== void 0 && isGatewayRequestId(value)) {
      return value;
    }
  }
  return void 0;
}
function failureOf(error3, signal) {
  const name17 = typeof error3 === "object" && error3 !== null && "name" in error3 && typeof error3.name === "string" ? error3.name : void 0;
  const aborted2 = signal?.aborted === true || name17 === "AbortError" || name17 === "CancelledError";
  return {
    outcome: aborted2 ? "aborted" : "error",
    errorName: name17 !== void 0 && name17 !== "" ? name17 : error3 instanceof Error ? "Error" : typeof error3
  };
}
function withoutUndefined(value) {
  return Object.fromEntries(Object.entries(value).filter(([, field2]) => field2 !== void 0));
}
var GATEWAY_REQUEST_ID_RESPONSE_HEADERS, CONTENT_EVENT_PATTERN, MODEL_PATTERN, OUTPUT_TOKENS_PATTERN;
var init_gateway_request_timing = __esm({
  "../agent-client/dist/gateway-request-timing.js"() {
    "use strict";

    init_dist3();
    GATEWAY_REQUEST_ID_RESPONSE_HEADERS = ["x-request-id", "request-id", "apim-request-id"];
    CONTENT_EVENT_PATTERN = new RegExp([String.raw`"type"\s*:\s*"response\.(?:output_text|reasoning_summary_text|reasoning_text|function_call_arguments|refusal)\.(?:delta|done)"`, String.raw`"(?:content|reasoning_content|reasoning|refusal)"\s*:\s*"(?!")`, String.raw`"tool_calls"\s*:\s*\[\s*\{`, String.raw`"type"\s*:\s*"content_block_delta"`].join("|"));
    MODEL_PATTERN = /"model"\s*:\s*"([^"\\\s]{1,256})"/;
    OUTPUT_TOKENS_PATTERN = /"(?:output_tokens|completion_tokens)"\s*:\s*(\d+)/;
  }
});
var init_mock_transport = __esm({
  "../agent-client/dist/mock-transport.js"() {
    "use strict";
  }
});
var RENDERER_ROOT_WRITER_DIAGNOSTIC_MAX_BYTES, RENDERER_ROOT_WRITER_DIAGNOSTIC_TTL_MS;
var init_renderer_root_writer_diagnostic = __esm({
  "../agent-client/dist/renderer-root-writer-diagnostic.js"() {
    "use strict";

    RENDERER_ROOT_WRITER_DIAGNOSTIC_MAX_BYTES = 4 * 1024;
    RENDERER_ROOT_WRITER_DIAGNOSTIC_TTL_MS = 7 * 24 * 60 * 60 * 1e3;
  }
});
var init_ttft_breakdown = __esm({
  "../agent-client/dist/ttft-breakdown.js"() {
    "use strict";
  }
});
var init_dist9 = __esm({
  "../agent-client/dist/index.js"() {
    "use strict";

    init_agent_host_interaction_projection();
    init_checkpoint_controller();
    init_common2();
    init_connect();
    init_transport_timings();
    init_conversation_root_state_difference();
    init_errors2();
    init_relayed_attempt_failure();
    init_exec_controller();
    init_gateway_headers();
    init_gateway_request_timing();
    init_interaction_controller();
    init_mcp_tools_proto();
    init_mock_transport();
    init_renderer_root_writer_diagnostic();
    init_request_context_blob();
    init_request_context_outcome();
    init_retry_policy();
    init_stall_detector();
    init_transport_failure_kind();
    init_ttft_breakdown();
    init_turn_runner();
    init_common2();
  }
});
function compareConversationRoots(roots) {
  if (bytesEqual(roots.host, roots.renderer)) {
    return "equal";
  }
  const host = decode(roots.host);
  const renderer = decode(roots.renderer);
  if (host === void 0 || renderer === void 0) {
    return "diverged";
  }
  return compareDecodedTranscripts(host, renderer);
}
function transcriptTurnCounts(roots) {
  const host = decode(roots.host);
  const renderer = decode(roots.renderer);
  return {
    hostTurns: host?.turns.length,
    rendererTurns: renderer?.turns.length,
    commonPrefixTurns: host === void 0 || renderer === void 0 ? void 0 : commonPrefixLength(host.turns, renderer.turns)
  };
}
function decode(bytes) {
  try {
    return ConversationStateStructure.fromBinary(bytes);
  } catch {
    return void 0;
  }
}
function compareDecodedTranscripts(host, renderer) {
  if (sameTranscript(host, renderer)) {
    return "equal";
  }
  if (extendsTranscript(host, renderer)) {
    return "renderer-ahead";
  }
  if (extendsTranscript(renderer, host)) {
    return "host-ahead";
  }
  return "diverged";
}
function sameTranscript(left, right) {
  return sameBlobIds(left.turns, right.turns) && sameOptionalBytes(left.summary, right.summary) && sameOptionalBytes(left.summaryArchive, right.summaryArchive) && sameBlobIds(left.summaryArchives, right.summaryArchives);
}
function extendsTranscript(behind, ahead) {
  return isStrictPrefix(behind.turns, ahead.turns) && isUnchangedWhenHeld(behind.summary, ahead.summary) && isUnchangedWhenHeld(behind.summaryArchive, ahead.summaryArchive) && (behind.summaryArchives.length === 0 || sameBlobIds(behind.summaryArchives, ahead.summaryArchives));
}
function isStrictPrefix(prefix, whole) {
  return prefix.length < whole.length && commonPrefixLength(prefix, whole) === prefix.length;
}
function sameBlobIds(left, right) {
  return left.length === right.length && commonPrefixLength(left, right) === left.length;
}
function commonPrefixLength(left, right) {
  const bound = Math.min(left.length, right.length);
  let length = 0;
  while (length < bound && bytesEqual(left[length], right[length])) {
    length++;
  }
  return length;
}
function sameOptionalBytes(left, right) {
  return left === void 0 || right === void 0 ? left === right : bytesEqual(left, right);
}
function isUnchangedWhenHeld(behind, ahead) {
  return behind === void 0 || ahead !== void 0 && bytesEqual(behind, ahead);
}
function bytesEqual(left, right) {
  return Buffer.compare(left, right) === 0;
}
var init_conversation_root_compare = __esm({
  "../agent-host/dist/storage/conversation-root-compare.js"() {
    "use strict";

    init_agent_pb();
    init_dist9();
  }
});
function isContention(sqliteErrcode) {
  return sqliteErrcode === SQLITE_BUSY || sqliteErrcode === SQLITE_LOCKED;
}
function setAttributes(span, attributes) {
  for (const [key, value] of Object.entries(attributes)) {
    span.setAttribute(key, value);
  }
}
function errorAttributes(error3) {
  const {
    code,
    sqliteErrcode
  } = errorCode(error3);
  return {
    outcome: "error",
    "error.type": error3 instanceof Error ? error3.name : typeof error3,
    ...(code === void 0 ? {} : {
      "error.code": code
    }),
    ...(sqliteErrcode === void 0 ? {} : {
      "error.sqlite_errcode": sqliteErrcode
    })
  };
}
function scrubStorageError(error3, storageDir) {
  if (error3 === void 0) {
    return void 0;
  }
  const scrub = text4 => text4.split(storageDir).join("<storageDir>");
  if (!(error3 instanceof Error)) {
    return new Error(scrub(String(error3)));
  }
  const copy = new Error(scrub(error3.message));
  copy.name = error3.name;
  copy.stack = error3.stack === void 0 ? void 0 : scrub(error3.stack);
  return copy;
}
function warnOnConsole(message, error3) {
  try {
    console.warn(message, error3 instanceof Error ? error3.name : typeof error3);
  } catch (consoleError) {
    void (consoleError instanceof Error ? consoleError.name : typeof consoleError);
  }
}
var SQLITE_BUSY, SQLITE_LOCKED, SLOW_PEER_WAIT_MS, WARN_INTERVAL_MS, METRIC_PREFIX, COMPONENT, logger14, SPAN_NAME, HOST_OWNED_LEGACY_BLOB_READ_MESSAGE, AgentHostStorageInstruments;
var init_instruments = __esm({
  "../agent-host/dist/storage/instruments.js"() {
    "use strict";

    init_dist();
    init_blob_read_summary();
    init_sqlite_store();
    SQLITE_BUSY = 5;
    SQLITE_LOCKED = 6;
    SLOW_PEER_WAIT_MS = 1e3;
    WARN_INTERVAL_MS = 6e4;
    METRIC_PREFIX = "agent_host.storage.";
    COMPONENT = {
      component: "storage"
    };
    logger14 = createLogger("agent-host:storage");
    SPAN_NAME = {
      hydrate: "agentHostStorage.hydrateSession",
      checkpoint: "agentHostStorage.writeCheckpoint",
      list: "agentHostStorage.listSessions"
    };
    HOST_OWNED_LEGACY_BLOB_READ_MESSAGE = "Host-owned session attempted a legacy blob read";
    AgentHostStorageInstruments = class {
      constructor(args, deps) {
        this.args = args;
        this.lastWarnAtMs = new Map();
        this.storageObserver = event => {
          try {
            this.observe(event);
          } catch (error3) {
            this.reportSinkFailure(error3);
          }
        };
        this.runWithSpan = deps?.runWithSpan ?? runWithSpan;
        this.sessionEnabled = args.ctx !== void 0 || args.metrics !== void 0 || args.onStorageFault !== void 0;
      }
      reportBlobReads(ctx, sessionId, source, counts) {
        const count2 = counts.hits + counts.misses + counts.errors;
        this.distribution("blob_read_count", counts.hits, {
          source,
          result: "hit"
        });
        this.distribution("blob_read_count", counts.misses, {
          source,
          result: "miss"
        });
        this.distribution("blob_read_count", counts.errors, {
          source,
          result: "error"
        });
        this.observeSink(() => {
          const span = getSpan2(ctx);
          if (span !== void 0) {
            setAttributes(span, {
              "agent_host.storage.blob_read.source": source,
              "agent_host.storage.blob_read.count": count2,
              "agent_host.storage.blob_read.hit_count": counts.hits,
              "agent_host.storage.blob_read.miss_count": counts.misses,
              "agent_host.storage.blob_read.error_count": counts.errors
            });
          }
        });
        this.observeSink(() => {
          logger14.info(ctx, "Turn terminal blob reads", {
            ...COMPONENT,
            sessionId,
            source,
            count: count2,
            hits: counts.hits,
            misses: counts.misses,
            errors: counts.errors
          });
        });
        if (source === "host_sqlite" && counts.misses > 0) {
          this.runtimeFault("host_blob_missing");
        }
      }
      beginBlobReadSummary(ctx, sessionId, source) {
        if (source === void 0) {
          return {
            ctx,
            finish: () => {}
          };
        }
        const summary = beginAgentHostBlobReadSummary(ctx, source);
        return {
          ctx: summary.ctx,
          finish: () => this.reportBlobReads(summary.ctx, sessionId, summary.source, summary.counts)
        };
      }
      runtimeFault(kind) {
        this.distribution(kind, 1, {
          store: "session"
        });
        this.fault({
          kind,
          store: "session"
        });
      }
      rejectHostOwnedLegacyBlobRead() {
        this.runtimeFault("host_owned_legacy_blob_read");
        throw new Error(HOST_OWNED_LEGACY_BLOB_READ_MESSAGE);
      }
      async timeAsync(phase, ctx, fn, attributes) {
        if (!this.sessionEnabled) {
          return fn(ctx);
        }
        const started = performance.now();
        try {
          const result = await this.runWithParentedSpan(phase, ctx, fn, attributes);
          this.distribution(`${phase}_ms`, performance.now() - started, {
            outcome: "ok"
          });
          return result;
        } catch (error3) {
          this.distribution(`${phase}_ms`, performance.now() - started, {
            outcome: "error"
          });
          throw error3;
        }
      }
      time(phase, ctx, fn, attributes) {
        if (!this.sessionEnabled) {
          return fn();
        }
        const startedAtMs = Date.now();
        const started = performance.now();
        try {
          const result = fn();
          const durationMs2 = performance.now() - started;
          this.distribution(`${phase}_ms`, durationMs2, {
            outcome: "ok"
          });
          this.recordCompletedSpan(phase, ctx, startedAtMs, durationMs2, () => ({
            outcome: "ok",
            ...attributes?.(result)
          }));
          return result;
        } catch (error3) {
          const durationMs2 = performance.now() - started;
          this.distribution(`${phase}_ms`, durationMs2, {
            outcome: "error"
          });
          this.recordCompletedSpan(phase, ctx, startedAtMs, durationMs2, () => errorAttributes(error3));
          throw error3;
        }
      }
      async runWithParentedSpan(phase, ctx, fn, attributes) {
        if (getSpan2(ctx) === void 0 || ctx.get(SUPPRESS_CHILD_SPANS_KEY) === true) {
          return fn(ctx);
        }
        let operation;
        try {
          return await this.runWithSpan(ctx.withName(SPAN_NAME[phase]), async (spanCtx, span) => {
            operation = (async () => {
              try {
                return {
                  kind: "ok",
                  value: await fn(spanCtx)
                };
              } catch (error3) {
                return {
                  kind: "error",
                  error: error3
                };
              }
            })();
            const outcome = await operation;
            if (outcome.kind === "ok") {
              this.observeSink(() => {
                setAttributes(span, {
                  outcome: "ok",
                  ...attributes?.(outcome.value)
                });
              });
              return outcome.value;
            }
            this.observeSink(() => {
              setAttributes(span, errorAttributes(outcome.error));
            });
            throw outcome.error;
          });
        } catch (error3) {
          if (operation !== void 0) {
            const outcome = await operation;
            if (outcome.kind === "error") {
              if (error3 !== outcome.error) {
                this.reportSinkFailure(error3);
              }
              throw outcome.error;
            }
            this.reportSinkFailure(error3);
            return outcome.value;
          }
          this.reportSinkFailure(error3);
          return fn(ctx);
        }
      }
      recordCompletedSpan(phase, ctx, startedAtMs, durationMs2, attributes) {
        if (getSpan2(ctx) === void 0 || ctx.get(SUPPRESS_CHILD_SPANS_KEY) === true) {
          return;
        }
        this.observeSink(() => {
          recordCompletedSpanIfParented(ctx.withName(SPAN_NAME[phase]), {
            startTime: startedAtMs,
            attributes: attributes()
          }, startedAtMs + durationMs2);
        });
      }
      observeSink(observe) {
        try {
          observe();
        } catch (error3) {
          this.reportSinkFailure(error3);
        }
      }
      observe(event) {
        const where = {
          ...COMPONENT,
          store: event.store,
          relPath: event.relPath
        };
        switch (event.kind) {
          case "opened":
            this.distribution("open_ms", event.durationMs, {
              store: event.store,
              outcome: "ok",
              created: String(event.created)
            });
            this.debug("Agent host store opened", {
              ...where,
              created: event.created,
              durationMs: event.durationMs
            });
            this.warnIfSlow(event, where);
            return;
          case "open_failed":
            this.distribution("open_ms", event.durationMs, {
              store: event.store,
              outcome: "error"
            });
            if (event.error instanceof AgentHostStoreEmptyError) {
              this.debug("Agent host store is not committed yet", {
                ...where,
                durationMs: event.durationMs
              });
              return;
            }
            if (!this.warnIfContention(event, where)) {
              this.fault({
                ...event,
                kind: "open_failed"
              });
              this.debug("Agent host store open failed", {
                ...where,
                code: event.code,
                sqliteErrcode: event.sqliteErrcode,
                durationMs: event.durationMs
              });
            }
            return;
          case "transaction":
            this.distribution("transaction_ms", event.durationMs, {
              store: event.store,
              outcome: event.outcome
            });
            if (event.outcome === "committed") {
              this.debug("Agent host store transaction committed", {
                ...where,
                durationMs: event.durationMs
              });
              this.warnIfSlow(event, where);
            } else if (event.outcome === "rollback_failed") {
              this.fault({
                kind: "rollback_failed",
                store: event.store,
                relPath: event.relPath,
                durationMs: event.durationMs,
                code: event.code,
                sqliteErrcode: event.sqliteErrcode
              });
              this.error("Agent host store transaction failed and could not roll back; the file may be inconsistent", {
                ...where,
                code: event.code,
                sqliteErrcode: event.sqliteErrcode,
                durationMs: event.durationMs
              });
            } else if (!this.warnIfContention(event, where)) {
              this.debug("Agent host store transaction rolled back", {
                ...where,
                code: event.code,
                sqliteErrcode: event.sqliteErrcode,
                durationMs: event.durationMs
              });
            }
            return;
          case "closed_store_use":
            this.warnRateLimited("closed", event.relPath, "Agent host store used after close", where);
            return;
        }
      }
      fault(fault) {
        try {
          this.args.onStorageFault?.(fault);
        } catch (error3) {
          this.reportSinkFailure(error3);
        }
      }
      distribution(stat25, value, tags) {
        try {
          this.args.metrics?.distribution({
            stat: `${METRIC_PREFIX}${stat25}`,
            value,
            ...(tags === void 0 ? {} : {
              tags
            })
          });
        } catch (error3) {
          this.reportSinkFailure(error3);
        }
      }
      reportSinkFailure(error3) {
        const now2 = Date.now();
        const last = this.lastWarnAtMs.get("sink:");
        if (last !== void 0 && now2 - last < WARN_INTERVAL_MS) {
          return;
        }
        this.lastWarnAtMs.set("sink:", now2);
        warnOnConsole("Agent host storage sink failed", error3);
      }
      ctx() {
        return this.args.ctx?.() ?? createContext();
      }
      debug(message, metadata) {
        if (this.args.ctx !== void 0) {
          logger14.debug(this.args.ctx(), message, metadata);
        }
      }
      error(message, metadata) {
        logger14.error(this.ctx(), message, void 0, metadata);
      }
      warnIfSlow(event, where) {
        if (event.durationMs > SLOW_PEER_WAIT_MS) {
          this.warnRateLimited("slow", event.relPath, `Agent host store ${event.kind === "opened" ? "open" : "transaction"} waited on a peer`, {
            ...where,
            durationMs: event.durationMs
          });
        }
      }
      warnIfContention(event, where) {
        if (!isContention(event.sqliteErrcode)) {
          return false;
        }
        this.fault({
          kind: "busy_exhausted",
          store: event.store,
          relPath: event.relPath,
          durationMs: event.durationMs,
          code: event.code,
          sqliteErrcode: event.sqliteErrcode
        });
        this.warnRateLimited("busy", event.relPath, `Agent host store ${event.kind === "open_failed" ? "open" : "transaction"} gave up waiting for a peer`, {
          ...where,
          sqliteErrcode: event.sqliteErrcode,
          durationMs: event.durationMs
        });
        return true;
      }
      warnRateLimited(reason, relPath, message, metadata) {
        const key = `${reason}:${relPath}`;
        const now2 = Date.now();
        const last = this.lastWarnAtMs.get(key);
        if (last !== void 0 && now2 - last < WARN_INTERVAL_MS) {
          return;
        }
        this.lastWarnAtMs.set(key, now2);
        logger14.warn(this.ctx(), message, metadata);
      }
    };
    AgentHostStorageInstruments.none = new AgentHostStorageInstruments({});
  }
});
function cachedCheckpointBytes(checkpoint) {
  if (cachedCheckpoint?.checkpoint !== checkpoint) {
    cachedCheckpoint = {
      checkpoint,
      bytes: conversationStateStructureSerde.serialize(checkpoint)
    };
  }
  return cachedCheckpoint.bytes;
}
var conversationStateStructureSerde, cachedCheckpoint, logger15, HostSessionAdvancedError, DurableHostSessionStore;
var init_durable_session_store = __esm({
  "../agent-host/dist/storage/durable-session-store.js"() {
    "use strict";

    init_dist5();
    init_dist();
    init_agent_pb();
    init_instruments();
    init_session_blob_store();
    init_session_listing_projection();
    init_session_manifest();
    conversationStateStructureSerde = new ProtoSerde(ConversationStateStructure);
    logger15 = createLogger("agent-host:storage");
    HostSessionAdvancedError = class extends Error {
      constructor(args) {
        super(`Session ${args.sessionId} advanced under this host: root ${args.expectedRootBlobIdHex.slice(0, 12)}\u2026 is now ${args.actualRootBlobIdHex?.slice(0, 12) ?? "gone"}\u2026; reopen the session to continue`);
        this.name = "HostSessionAdvancedError";
        this.expectedRootBlobIdHex = args.expectedRootBlobIdHex;
        this.actualRootBlobIdHex = args.actualRootBlobIdHex;
      }
    };
    DurableHostSessionStore = class _DurableHostSessionStore {
      constructor(db, blobStore, forkStore, manifest, initialState, onRootAdvanced, instruments, now2) {
        this.db = db;
        this.blobStore = blobStore;
        this.forkStore = forkStore;
        this.onRootAdvanced = onRootAdvanced;
        this.instruments = instruments;
        this.now = now2;
        this.persisting = Promise.resolve();
        this.manifest = manifest;
        this.latestState = initialState;
        this.committedState = initialState;
      }
      static hydrate(args) {
        const {
          manifest
        } = args;
        if (manifest.sessionId !== args.expectedSessionId) {
          throw new Error(`Host session DB for session ${args.expectedSessionId} belongs to session ${manifest.sessionId}`);
        }
        const rootBytes = args.db.blobs.get(sessionBlobKey(manifest.latestRootBlobIdHex));
        if (rootBytes === void 0) {
          throw new Error(`Host session root blob ${manifest.latestRootBlobIdHex} is missing from the local DB for session ${manifest.sessionId}`);
        }
        return new _DurableHostSessionStore(args.db, args.blobStore, args.forkStore, manifest, conversationStateStructureSerde.deserialize(rootBytes), args.onRootAdvanced, args.instruments ?? AgentHostStorageInstruments.none, args.now ?? Date.now);
      }
      readListingProjection() {
        return readListingProjection(this.db);
      }
      writeListingProjection(patch) {
        this.db.transaction(() => {
          mergeListingProjection(this.db, patch);
        });
      }
      getConversationState() {
        return this.latestState;
      }
      getBlobStore() {
        return this.blobStore;
      }
      getManifest() {
        return this.manifest;
      }
      readCommittedRoot() {
        return readManifest(this.db)?.latestRootBlobIdHex;
      }
      async handleCheckpoint(ctx, checkpoint) {
        this.latestState = checkpoint;
        const persisted = this.persisting.then(() => this.persistCheckpoint(ctx, checkpoint), () => this.persistCheckpoint(ctx, checkpoint));
        this.persisting = persisted;
        try {
          await persisted;
        } catch (error3) {
          if (this.latestState === checkpoint) {
            this.latestState = this.committedState;
          }
          throw error3;
        }
      }
      async persistCheckpoint(ctx, checkpoint) {
        const expectedRootBlobIdHex = this.manifest.latestRootBlobIdHex;
        const {
          manifest: nextManifest
        } = await this.instruments.timeAsync("checkpoint", ctx, spanCtx => this.writeCheckpoint(spanCtx, checkpoint, expectedRootBlobIdHex), ({
          bytes
        }) => ({
          bytes
        }));
        this.manifest = nextManifest;
        this.committedState = checkpoint;
        try {
          this.onRootAdvanced?.(nextManifest.latestRootBlobIdHex);
        } catch (error3) {
          logger15.error(ctx, "Agent host session root-advanced listener failed", void 0, {
            component: "storage",
            errorName: error3 instanceof Error ? error3.name : typeof error3
          });
        }
      }
      async writeCheckpoint(ctx, checkpoint, expectedRootBlobIdHex) {
        const rootBytes = cachedCheckpointBytes(checkpoint);
        const rootBlobId = await getBlobId(rootBytes);
        await this.blobStore.setBlob(ctx, rootBlobId, rootBytes);
        await this.blobStore.flush(ctx);
        const manifest = {
          ...this.manifest,
          latestRootBlobIdHex: toHex(rootBlobId)
        };
        const outcome = commitRoot(this.db, {
          expectRoot: expectedRootBlobIdHex,
          pieces: new Map(),
          manifest,
          listingUpdatedAtMs: this.now()
        });
        if (!outcome.committed) {
          this.instruments.runtimeFault("root_commit_conflict");
          throw new HostSessionAdvancedError({
            sessionId: this.manifest.sessionId,
            expectedRootBlobIdHex,
            actualRootBlobIdHex: outcome.onDisk?.latestRootBlobIdHex
          });
        }
        return {
          manifest,
          bytes: rootBytes.byteLength
        };
      }
      async createFork(ctx, args) {
        return this.forkStore({
          sessionId: args.sessionId,
          history: conversationStateStructureSerde.serialize(args.initialHistory ?? this.latestState),
          readParentBlob: blobId => this.blobStore.getBlob(ctx, blobId)
        });
      }
      dispose() {
        this.db.close();
      }
    };
  }
});
var init_host_session_inspection = __esm({
  "../agent-host/dist/storage/host-session-inspection.js"() {
    "use strict";

    init_error_message();
    init_session_blob_store();
    init_session_listing_projection();
    init_session_manifest();
    init_session_meta();
  }
});
function getBlobReferenceMessageMetadata(messageType) {
  if (!Object.prototype.hasOwnProperty.call(BLOB_REFERENCE_METADATA_BY_MESSAGE_ID, messageType)) {
    return void 0;
  }
  return BLOB_REFERENCE_METADATA_BY_MESSAGE_ID[messageType];
}
function isProtoBlobReferenceTypeName(blobReferenceType) {
  return Object.prototype.hasOwnProperty.call(BLOB_REFERENCE_MESSAGE_TYPE_BY_NAME, blobReferenceType);
}
var BLOB_REFERENCE_METADATA_BY_MESSAGE_ID, BLOB_REFERENCE_MESSAGE_TYPE_BY_NAME;