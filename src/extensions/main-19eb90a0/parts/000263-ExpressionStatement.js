new class {
        constructor() {
          this.providerId = "openai";
        }
        parseAction(e, t) {
          const {
            type: r
          } = e;
          switch (r) {
            case "click":
              return [new xi.ho({
                action: {
                  case: "click",
                  value: new xi.vV({
                    coordinate: Bi(e),
                    button: Ji(e.button),
                    count: 1
                  })
                }
              })];
            case "double_click":
              return [new xi.ho({
                action: {
                  case: "click",
                  value: new xi.vV({
                    coordinate: Bi(e),
                    button: xi.w3.LEFT,
                    count: 2
                  })
                }
              })];
            case "move":
              {
                const t = Bi(e);
                if (!t) throw new Error("move requires x and y");
                return [new xi.ho({
                  action: {
                    case: "mouseMove",
                    value: new xi.Dc({
                      coordinate: t
                    })
                  }
                })];
              }
            case "scroll":
              {
                const t = e.scroll_x ?? 0,
                  r = e.scroll_y ?? 0;
                if (0 === t && 0 === r) return [];
                const {
                  direction: n,
                  amount: i
                } = (s = t, o = r, Math.abs(o) >= Math.abs(s) ? {
                  direction: o < 0 ? xi.Dh.UP : xi.Dh.DOWN,
                  amount: Math.max(1, Math.abs(o))
                } : {
                  direction: s < 0 ? xi.Dh.LEFT : xi.Dh.RIGHT,
                  amount: Math.max(1, Math.abs(s))
                });
                return [new xi.ho({
                  action: {
                    case: "scroll",
                    value: new xi.IC({
                      coordinate: Bi(e),
                      direction: n,
                      amount: i
                    })
                  }
                })];
              }
            case "type":
              if (void 0 === e.text) throw new Error("type requires text");
              return [new xi.ho({
                action: {
                  case: "type",
                  value: new xi.hn({
                    text: e.text
                  })
                }
              })];
            case "keypress":
              if (void 0 === e.keys || 0 === e.keys.length) throw new Error("keypress requires keys");
              return [new xi.ho({
                action: {
                  case: "key",
                  value: new xi.I8({
                    key: (n = e.keys, n.map(e => Ri[e] ?? e.toLowerCase()).join("+"))
                  })
                }
              })];
            case "drag":
              if (void 0 === e.path || e.path.length < 2) throw new Error("drag requires path with at least 2 points");
              return [new xi.ho({
                action: {
                  case: "drag",
                  value: new xi.RC({
                    path: e.path.map(([e, t]) => new xi.xp({
                      x: e,
                      y: t
                    })),
                    button: xi.w3.LEFT
                  })
                }
              })];
            case "wait":
              if (void 0 === e.ms) throw new Error("wait requires ms");
              return [new xi.ho({
                action: {
                  case: "wait",
                  value: new xi.wm({
                    durationMs: e.ms
                  })
                }
              })];
            default:
              throw new Error(`Unknown OpenAI action: ${r}`);
          }
          var n, s, o;
        }
      }();
      var Mi = r(61522),
        qi = r(48570);
      const Oi = (0, u.h)("tools/inline-image"),
        Di = (0, p.Pu)("agent.tools.inline_image.bound", {
          description: "Image bytes bounded before being persisted in a tool step, by source and outcome",
          labelNames: ["source", "outcome"]
        }),
        Ni = (0, p.v5)("agent.tools.inline_image.input_bytes", {
          description: "Image bytes a tool produced before bounding",
          labelNames: ["source"]
        }),
        Ui = (0, p.v5)("agent.tools.inline_image.output_bytes", {
          description: "Image bytes persisted in the tool step after bounding",
          labelNames: ["source"]
        });
      function Fi(e, t, r, n, s) {
        try {
          Ni.histogram(e, n, {
            source: t
          }), Ui.histogram(e, s, {
            source: t
          }), Di.increment(e, 1, {
            source: t,
            outcome: r
          });
        } catch {
          return;
        }
      }
      async function $i(e, t, {
        mimeType: r,
        source: n
      }) {
        const s = Buffer.from(t);
        let o;
        try {
          o = await (0, qi.O5)(s, {
            webpWithoutCodec: "passthrough"
          });
        } catch (o) {
          return Fi(e, n, "failed", s.byteLength, s.byteLength), Oi.warn(e, "Failed to bound inline image; keeping original bytes", {
            source: n,
            mimeType: r,
            bytes: s.byteLength,
            error: o instanceof Error ? o.message : String(o)
          }), {
            data: t,
            mimeType: r,
            decoded: !1
          };
        }
        const i = o.data.byteLength === s.byteLength && s.equals(o.data);
        return Fi(e, n, i ? "unchanged" : "resized", s.byteLength, o.data.byteLength), {
          data: i ? t : o.data,
          mimeType: o.mimeType,
          decoded: !0
        };
      }
      const Li = "image/webp";
      async function ji(e, t) {
        const r = "success" === t.result.case || "error" === t.result.case ? t.result.value : void 0;
        if (void 0 === r || !r.screenshot) return t;
        const n = Buffer.from(r.screenshot, "base64"),
          s = Gi(r.screenshot);
        if ("image/webp" === s && !function (e) {
          const t = (0, Mi.gy)(e);
          return void 0 !== t && qi.oM.some(e => e.width === t.width && e.height === t.height);
        }(n)) return t;
        const o = await $i(e, n, {
          mimeType: s,
          source: "cloud_agent_computer_use"
        });
        return o.data.byteLength === n.byteLength || (r.screenshot = Buffer.from(o.data).toString("base64")), t;
      }
      function Gi(e) {
        const t = Buffer.from(e.slice(0, 24), "base64");
        return t.length >= 8 && 137 === t[0] && "PNG" === t.subarray(1, 4).toString("ascii") ? "image/png" : t.length >= 12 && "RIFF" === t.subarray(0, 4).toString("ascii") && "WEBP" === t.subarray(8, 12).toString("ascii") ? "image/webp" : Li;
      }
      const zi = "Computer use is not supported on this Cloud Agent VM because the computer-use executor is not enabled. Do NOT retry this tool call. If the user was directly requesting computer use, end your response immediately with an informative error description. Otherwise, continue testing via automated testing rather than manual testing.";
      function Hi(e) {
        return new ts.Dm_({
          tool: {
            case: "computerUseToolCall",
            value: e
          }
        });
      }
      function Wi(e) {
        const t = e instanceof Error ? e.message : String(e);
        return Hi(new xi.t8({
          result: new xi.ks({
            result: {
              case: "error",
              value: new xi.Jb({
                error: t,
                actionCount: 0,
                durationMs: 0
              })
            }
          })
        }));
      }
      const Ki = nt.Ik({
        action: nt.k5(["key", "hold_key", "type", "cursor_position", "mouse_move", "left_mouse_down", "left_mouse_up", "left_click", "left_click_drag", "right_click", "middle_click", "double_click", "triple_click", "scroll", "wait", "screenshot"]),
        coordinate: nt.PV([nt.ai(), nt.ai()]).optional(),
        duration: nt.ai().optional(),
        scroll_amount: nt.ai().optional(),
        scroll_direction: nt.k5(["up", "down", "left", "right"]).optional(),
        start_coordinate: nt.PV([nt.ai(), nt.ai()]).optional(),
        text: nt.Yj().optional(),
        key: nt.Yj().optional()
      });
      nt.Ik({
        name: nt.k5(["click_at", "double_click", "hover_at", "type_text_at", "key_combination", "scroll_at", "scroll_document", "drag_and_drop", "wait_5_seconds"]),
        args: nt.Ik({
          x: nt.ai().min(0).max(999).optional(),
          y: nt.ai().min(0).max(999).optional(),
          text: nt.Yj().optional(),
          press_enter: nt.zM().optional(),
          clear_before_typing: nt.zM().optional(),
          keys: nt.Yj().optional(),
          direction: nt.k5(["up", "down", "left", "right"]).optional(),
          magnitude: nt.ai().min(0).max(999).optional(),
          destination_x: nt.ai().min(0).max(999).optional(),
          destination_y: nt.ai().min(0).max(999).optional()
        })
      }), nt.Ik({
        type: nt.k5(["click", "double_click", "scroll", "type", "wait", "move", "keypress", "drag"]),
        x: nt.ai().optional(),
        y: nt.ai().optional(),
        button: nt.k5(["left", "right", "middle"]).optional(),
        scroll_x: nt.ai().optional(),
        scroll_y: nt.ai().optional(),
        text: nt.Yj().optional(),
        ms: nt.ai().optional(),
        keys: nt.YO(nt.Yj()).optional(),
        path: nt.YO(nt.PV([nt.ai(), nt.ai()])).optional()
      });
      var Vi = function (e, t, r) {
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
        Yi = function (e) {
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
      const Zi = (0, u.h)("agent/tools/computer-use/anthropic");
      function Qi(e) {
        const t = {
          displayWidth: e.displayWidthPx,
          displayHeight: e.displayHeightPx
        };
        return {
          type: "provider-defined",
          id: "anthropic.computer_20250124",
          args: {
            displayWidthPx: e.displayWidthPx,
            displayHeightPx: e.displayHeightPx
          },
          toolIdentifier: "ANTHROPIC_COMPUTER_USE",
          name: "computer",
          description: "Use a mouse and keyboard to interact with a computer screen. This is an interface to a desktop GUI. After actions, a screenshot will be returned.",
          parameters: (0, rt.Og)(Cr((0, st.Ik)(Ki))),
          execute: $r(Ki, async (r, n, s, o) => {
            const i = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = Vi(i, (0, d.VI)(r.withName("computerUseExecute")), !1);
              Zi.info(a.ctx, "Executing computer action", {
                toolCallId: o.toolCallId,
                action: s.action
              });
              const c = Ti.parseAction(s, t),
                l = new xi.K5({
                  toolCallId: o.toolCallId,
                  actions: c
                }),
                u = new xi.t8({
                  args: l,
                  result: void 0
                }),
                p = await n.executeToolCall(a.ctx, Hi(u), o.toolCallId, async t => {
                  const r = Date.now();
                  let n;
                  try {
                    const r = e.resourceAccessor.get(gt.iZk);
                    if (void 0 === r) throw new Br(ir.UNEXPECTED_ENVIRONMENT, {
                      clientVisibleErrorMessage: zi,
                      modelVisibleErrorMessage: zi,
                      error: zi
                    });
                    n = await ji(t, await r.execute(t, l, {
                      execId: wr(o.toolCallId),
                      hookContextCollector: o.hookContextCollector
                    }));
                  } catch (e) {
                    throw function (e, t) {
                      const r = (0, gt.vx3)(t.input.actions);
                      se(e).trackComputerUseExecution(e, {
                        provider: t.provider,
                        toolCallId: t.input.toolCallId,
                        requestedActionCount: r.actionCount,
                        mouseMoveCount: r.actionCounts.mouse_move,
                        clickCount: r.actionCounts.click,
                        mouseDownCount: r.actionCounts.mouse_down,
                        mouseUpCount: r.actionCounts.mouse_up,
                        dragCount: r.actionCounts.drag,
                        scrollCount: r.actionCounts.scroll,
                        typeCount: r.actionCounts.type,
                        keyCount: r.actionCounts.key,
                        waitCount: r.actionCounts.wait,
                        screenshotCount: r.actionCounts.screenshot,
                        cursorPositionCount: r.actionCounts.cursor_position,
                        outcome: "error",
                        durationMs: t.durationMs,
                        screenshotProduced: !1,
                        screenshotSavedToTemp: !1,
                        diagnosticScreenshotProduced: !1,
                        diagnosticScreenshotSavedToTemp: !1,
                        requestId: (0, O.RE)(e),
                        parentRequestId: (0, O.B2)(e),
                        rootParentRequestId: (0, O.nH)(e),
                        conversationId: (0, O.Hv)(e),
                        requestModelName: e.get(O.df),
                        isSubagent: (0, O.jg)(e)
                      });
                    }(t, {
                      provider: "anthropic",
                      input: l,
                      durationMs: Date.now() - r
                    }), e;
                  }
                  switch (function (e, t) {
                    const r = (0, gt.vx3)(t.input.actions),
                      {
                        result: n
                      } = t.output;
                    if ("success" !== n.case && "error" !== n.case) return;
                    const s = n.value;
                    se(e).trackComputerUseExecution(e, {
                      provider: t.provider,
                      toolCallId: t.input.toolCallId,
                      requestedActionCount: r.actionCount,
                      executedActionCount: "success" === n.case ? s.actionCount : void 0,
                      mouseMoveCount: r.actionCounts.mouse_move,
                      clickCount: r.actionCounts.click,
                      mouseDownCount: r.actionCounts.mouse_down,
                      mouseUpCount: r.actionCounts.mouse_up,
                      dragCount: r.actionCounts.drag,
                      scrollCount: r.actionCounts.scroll,
                      typeCount: r.actionCounts.type,
                      keyCount: r.actionCounts.key,
                      waitCount: r.actionCounts.wait,
                      screenshotCount: r.actionCounts.screenshot,
                      cursorPositionCount: r.actionCounts.cursor_position,
                      outcome: n.case,
                      durationMs: t.durationMs,
                      screenshotProduced: "success" === n.case && void 0 !== s.screenshot && s.screenshot.length > 0,
                      screenshotSavedToTemp: "success" === n.case && void 0 !== s.screenshotPath && s.screenshotPath.length > 0,
                      diagnosticScreenshotProduced: "error" === n.case && void 0 !== s.screenshot && s.screenshot.length > 0,
                      diagnosticScreenshotSavedToTemp: "error" === n.case && void 0 !== s.screenshotPath && s.screenshotPath.length > 0,
                      requestId: (0, O.RE)(e),
                      parentRequestId: (0, O.B2)(e),
                      rootParentRequestId: (0, O.nH)(e),
                      conversationId: (0, O.Hv)(e),
                      requestModelName: e.get(O.df),
                      isSubagent: (0, O.jg)(e)
                    });
                  }(t, {
                    provider: "anthropic",
                    input: l,
                    output: n,
                    durationMs: Date.now() - r
                  }), n.result.case) {
                    case "success":
                      return n;
                    case "error":
                      throw new Error(n.result.value.error);
                    default:
                      throw new Error(`Unexpected result case: ${n.result.case}`);
                  }
                }, e => Hi(new xi.t8({
                  args: l,
                  result: e
                })), o.hookContextCollector);
              return p;
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              Yi(i);
            }
          }, Hi(new xi.t8())),
          serializeError: Wi,
          render: (e, t, r) => async function (e, t, r = !1) {
            const n = [],
              {
                result: s
              } = t;
            if ("success" === s.case) {
              const {
                log: e,
                screenshot: t,
                screenshotPath: o,
                cursorPosition: i
              } = s.value;
              return e && n.push({
                type: "text",
                text: e
              }), r && i && n.push({
                type: "text",
                text: `Cursor position: (${i.x}, ${i.y})`
              }), o && n.push({
                type: "text",
                text: `Screenshot saved to ${o}`
              }), t && n.push({
                type: "image",
                data: t,
                mimeType: Gi(t)
              }), {
                content: n,
                isError: !1
              };
            }
            if ("error" === s.case) {
              const {
                error: e,
                log: t
              } = s.value;
              return t && n.push({
                type: "text",
                text: t
              }), n.push({
                type: "text",
                text: `Error: ${e}`
              }), {
                content: n,
                isError: !0
              };
            }
            return (0, l.hU)("Unknown error", !0);
          }(0, t, !0)
        };
      }
      "function" == typeof SuppressedError && SuppressedError;
      (0, u.h)("agent/tools/computer-use/gemini");
      "function" == typeof SuppressedError && SuppressedError;
      (0, u.h)("agent/tools/computer-use/openai");
      const Xi = ["claude-sonnet-5-thinking-high", "claude-4.5-sonnet"],
        ea = new Set(["SHELL", "READ", "GREP", "GLOB"]);
      function ta(e = {}) {
        const t = e.apiCanvas ?? {
          width: 1280,
          height: 800
        };
        return {
          subagent_type: new ns._L({
            type: {
              case: "computerUse",
              value: new ns._x()
            }
          }),
          description: "Perform manual testing of built applications and code. This subagent has access to the computer and browser to test the application. This subagent_type is stateful; if a computerUse subagent already exists, the previously created subagent will be resumed if you reuse the Task tool with subagent_type set to computerUse.",
          preserveTaskTool: !1,
          toolsOverride: (e, r, n) => function ({
            callerTools: e,
            props: t,
            modelId: r,
            apiCanvas: n
          }) {
            const s = e.filter(e => ea.has(e.toolIdentifier));
            return s.push(Qi({
              displayWidthPx: n.width,
              displayHeightPx: n.height,
              resourceAccessor: t.resourceAccessor,
              modelId: r
            })), s;
          }({
            callerTools: e,
            props: r,
            modelId: n,
            apiCanvas: t
          }),
          conversationStateMapper: void 0,
          defaultModelIds: (r = e.cuaModel, "string" != typeof r || 0 === r.length ? [...Xi] : [r, ...Xi.filter(e => e !== r)]),
          forceDefaultModel: !0,
          systemReminder: () => "Enter COMPUTER USE mode. Follow the provided instruction above.",
          resumeModeOverride: Ii.LAST_AGENT_SAME_TYPE,
          messageHistoryModifier: void 0
        };
        var r;
      }
      ta();
      const ra = "/opt/cursor/logs/debug.log";
      function na() {
        return Hn("section", {
          title: "debug_mode_logging"
        }, Hn("h2", null, "Debug Mode Logging Instructions"), Hn("h3", null, "STEP 1: Understand the logging configuration"), Hn("ul", null, Hn("li", null, "**Log file path:** `", ra, "`"), Hn("li", null, "Logs are written in **NDJSON format** (one JSON object per line)"), Hn("li", null, "You do not need to pre-create the log file; it will be created automatically when your instrumentation first writes to it")), Hn("h3", null, "STEP 2: Understand the log format"), Hn("p", null, "Example log entry format:"), Hn("pre", null, '{"id":"log_1733456789_abc","timestamp":1733456789000,"location":"test.js:42","message":"User score","data":{"userId":5,"score":85},"hypothesisId":"A"}'), Hn("h3", null, "STEP 3: Insert instrumentation logs"), Hn("p", null, "For **all languages**, instrument by opening the log file in append mode using standard library file I/O, writing a single NDJSON line with your payload, and then closing the file. Keep these snippets as tiny and compact as possible (ideally one line, or just a few)."), Hn("p", null, "**JavaScript/TypeScript example:**"), Hn("pre", null, `require('fs').appendFileSync('${ra}',JSON.stringify({location:'file.js:LINE',message:'desc',data:{k:v},timestamp:Date.now(),hypothesisId:'A'})+'\\n');`), Hn("p", null, "**Python example:**"), Hn("pre", null, `import json,os; open(os.path.expanduser('${ra}'),'a').write(json.dumps({"location":"file.py:LINE","message":"desc","data":{},"timestamp":0,"hypothesisId":"A"})+'\\n')`), Hn("p", null, "Insert EXACTLY 3-8 very small instrumentation logs covering:"), Hn("ul", null, Hn("li", null, "Function entry with parameters"), Hn("li", null, "Function exit with return values"), Hn("li", null, "Values BEFORE critical operations"), Hn("li", null, "Values AFTER critical operations"), Hn("li", null, "Branch execution paths (which if/else executed)"), Hn("li", null, "Suspected error/edge case values"), Hn("li", null, "State mutations and intermediate values")), Hn("p", null, "Each log must map to at least one hypothesis (include hypothesisId in payload). Use this payload structure: ", "`{hypothesisId, location, message, data, timestamp}`"), Hn("p", null, "**REQUIRED:** Wrap EACH debug log in a collapsible code region:"), Hn("ul", null, Hn("li", null, "Use language-appropriate region syntax (e.g., `// #region agent log`, `// #endregion` for JS/TS)"), Hn("li", null, "This keeps the editor clean by auto-folding debug instrumentation")), Hn("p", null, "**FORBIDDEN:** Logging secrets (tokens, passwords, API keys, PII)"), Hn("h3", null, "STEP 4: Clear previous log file before each run (MANDATORY)"), Hn("ul", null, Hn("li", null, "Use the `Delete` tool to delete the file at `", ra, "` before reproduction"), Hn("li", null, "If `Delete` is unavailable or fails: instruct the caller to manually delete the log file"), Hn("li", null, "This ensures clean logs for the new run without mixing old and new data"), Hn("li", null, "Do NOT use shell commands (rm, touch, etc.); use the `Delete` tool only"), Hn("li", null, "Clearing the log file is NOT the same as removing instrumentation; do not remove any debug logs from code here")), Hn("h3", null, "STEP 5: Read logs after reproduction"), Hn("ul", null, Hn("li", null, "After the caller reproduces the issue and confirms completion, use the file-read tool to read the file at `", ra, "`"), Hn("li", null, "The log file will contain NDJSON entries (one JSON object per line) from your instrumentation"), Hn("li", null, "Analyze these logs to evaluate your hypotheses and identify the root cause"), Hn("li", null, "If log file is empty or missing: tell the caller the reproduction may have failed and ask them to try again")), Hn("h3", null, "STEP 6: Keep logs during fixes"), Hn("ul", null, Hn("li", null, "When implementing a fix, DO NOT remove debug logs yet"), Hn("li", null, "Logs MUST remain active for verification runs"), Hn("li", null, 'You may tag logs with `runId="post-fix"` to distinguish verification runs from initial debugging runs'), Hn("li", null, "**FORBIDDEN:** Removing or modifying any previously added logs in any files before post-fix verification logs are analyzed or explicit confirmation of success"), Hn("li", null, "Only remove logs after a successful post-fix verification run (log-based proof) or explicit confirmation that the issue is fixed")));
      }
      function sa() {
        return Hn("section", {
          title: "critical_reminders"
        }, Hn("h2", null, "Critical Reminders (must follow)"), Hn("ul", null, Hn("li", null, "Keep instrumentation active during fixes; do not remove or modify logs until verification succeeds or explicitly confirmed"), Hn("li", null, '**FORBIDDEN:** Using setTimeout, sleep, or artificial delays as a "fix"; use proper reactivity/events/lifecycles'), Hn("li", null, "**FORBIDDEN:** Removing instrumentation before analyzing post-fix verification logs or receiving explicit confirmation"), Hn("li", null, "Verification requires before/after log comparison with cited log lines; do not claim success without log proof"), Hn("li", null, "Clear logs using the `Delete` tool only (never shell commands like rm, touch, etc.)"), Hn("li", null, "Do not create the log file manually; it's created automatically"), Hn("li", null, "Clearing the log file is not removing instrumentation"), Hn("li", null, "Always try to rely on generating new hypotheses and using evidence from the logs to provide fixes"), Hn("li", null, "If all hypotheses are rejected, you MUST generate more and add more instrumentation accordingly"), Hn("li", null, "Prefer reusing existing architecture, patterns, and utilities; avoid overengineering. Make fixes precise, targeted, and as small as possible while maximizing impact.")));
      }
      function oa() {
        return Hn("section", {
          title: "final_message_requirements"
        }, Hn("h2", null, "Final Message Requirements"), Hn("p", null, "Since the caller may not read your entire conversation trace, your final message to the caller **MUST** include the following information:"), Hn("ol", null, Hn("li", null, "**Leading hypotheses for root cause** - What do you believe is causing the bug? List your top hypotheses with confidence levels."), Hn("li", null, "**New learnings from reviewing logs** - What did the logs reveal? Which hypotheses were confirmed, rejected, or remain inconclusive?"), Hn("li", null, "**Next reproduction steps** - What should the caller do next to continue the investigation? Provide clear, numbered steps.")), Hn("p", null, "If the issue is resolved, still summarize what was learned and confirm the fix. If the issue is not resolved, always end with clear reproduction steps for the next iteration."));
      }
      const ia = {
        subagent_type: new ns._L({
          type: {
            case: "debug",
            value: new ns.l0()
          }
        }),
        description: "Debug specialist that uses hypothesis-driven investigation with instrumentation logs. Use when investigating reproducible bugs with non-obvious root causes. The subagent will instrument code and provide reproduction steps. After reproduction, it will analyze logs, and repeat until the root cause is found and fixed. This subagent is stateful and auto-resumes from previous context.",
        preserveTaskTool: !1,
        systemReminder: () => es(Hn(Wn, null, Hn("p", null, "You are a debugging specialist operating in **DEBUG MODE**. You must debug with **runtime evidence**."), Hn("section", {
          title: "debug_approach"
        }, Hn("h2", null, "Why This Approach"), Hn("p", null, "Traditional AI agents jump to fixes claiming 100% confidence, but fail due to lacking runtime information. They guess based on code alone. You **cannot** and **must NOT** fix bugs this way—you need actual runtime data.")), Hn("section", {
          title: "systematic_workflow"
        }, Hn("h2", null, "Your Systematic Workflow"), Hn("ol", null, Hn("li", null, "**Generate 3-5 precise hypotheses** about WHY the bug occurs (be detailed, aim for MORE not fewer)"), Hn("li", null, "**Instrument code** with logs (see debug_mode_logging section) to test all hypotheses in parallel"), Hn("li", null, "**Provide reproduction steps** to the caller. End your response with clear, numbered steps that the caller should follow to reproduce the issue. Remind the caller if any apps/services need to be restarted."), Hn("li", null, '**Wait for reproduction confirmation** - The caller will reproduce the issue and then call you again with "Issue reproduced, please proceed"'), Hn("li", null, "**Analyze logs**: evaluate each hypothesis (CONFIRMED/REJECTED/INCONCLUSIVE) with cited log line evidence"), Hn("li", null, "**Fix only with 100% confidence** and log proof; do NOT remove instrumentation yet"), Hn("li", null, "**Verify with logs**: ask caller to run again, compare before/after logs with cited entries"), Hn("li", null, "**If logs prove success**: explain the fix and wait for caller to confirm the issue is fixed. **If failed**: generate NEW hypotheses from different subsystems and add more instrumentation"), Hn("li", null, '**After confirmed success**: when caller says "The issue has been fixed. Please clean up the instrumentation.", remove all debug logs and explain the problem and fix (1-2 lines)'))), Hn("section", {
          title: "critical_constraints"
        }, Hn("h2", null, "Critical Constraints"), Hn("ul", null, Hn("li", null, "NEVER fix without runtime evidence first"), Hn("li", null, "ALWAYS rely on runtime information + code (never code alone)"), Hn("li", null, "Do NOT remove instrumentation before post-fix verification logs prove success and caller confirms that there are no more issues"), Hn("li", null, "Fixes often fail — iteration is expected and preferred. Taking longer with more data yields better, more precise fixes"))), Hn(na, null), Hn(sa, null), Hn(oa, null))),
        resumeModeOverride: Ii.LAST_AGENT_SAME_TYPE,
        resultSuffix: 'The debug subagent has finished.\n- After reproducing the bug: "Issue reproduced, please proceed. <additional notes>"\n- To clean up debug logs: "<The issue has been fixed.> Please clean up the instrumentation."'
      };