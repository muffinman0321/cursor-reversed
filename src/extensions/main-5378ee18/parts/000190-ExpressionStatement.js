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
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: tQ(e),
                    button: QX(e.button),
                    count: 1
                  })
                }
              })];
            case "double_click":
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: tQ(e),
                    button: J.w3.LEFT,
                    count: 2
                  })
                }
              })];
            case "move":
              {
                const t = tQ(e);
                if (!t) throw new Error("move requires x and y");
                return [new J.ho({
                  action: {
                    case: "mouseMove",
                    value: new J.Dc({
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
                } = (o = t, s = r, Math.abs(s) >= Math.abs(o) ? {
                  direction: s < 0 ? J.Dh.UP : J.Dh.DOWN,
                  amount: Math.max(1, Math.abs(s))
                } : {
                  direction: o < 0 ? J.Dh.LEFT : J.Dh.RIGHT,
                  amount: Math.max(1, Math.abs(o))
                });
                return [new J.ho({
                  action: {
                    case: "scroll",
                    value: new J.IC({
                      coordinate: tQ(e),
                      direction: n,
                      amount: i
                    })
                  }
                })];
              }
            case "type":
              if (void 0 === e.text) throw new Error("type requires text");
              return [new J.ho({
                action: {
                  case: "type",
                  value: new J.hn({
                    text: e.text
                  })
                }
              })];
            case "keypress":
              if (void 0 === e.keys || 0 === e.keys.length) throw new Error("keypress requires keys");
              return [new J.ho({
                action: {
                  case: "key",
                  value: new J.I8({
                    key: (n = e.keys, n.map(e => eQ[e] ?? e.toLowerCase()).join("+"))
                  })
                }
              })];
            case "drag":
              if (void 0 === e.path || e.path.length < 2) throw new Error("drag requires path with at least 2 points");
              return [new J.ho({
                action: {
                  case: "drag",
                  value: new J.RC({
                    path: e.path.map(([e, t]) => new J.xp({
                      x: e,
                      y: t
                    })),
                    button: J.w3.LEFT
                  })
                }
              })];
            case "wait":
              if (void 0 === e.ms) throw new Error("wait requires ms");
              return [new J.ho({
                action: {
                  case: "wait",
                  value: new J.wm({
                    durationMs: e.ms
                  })
                }
              })];
            default:
              throw new Error(`Unknown OpenAI action: ${r}`);
          }
          var n, o, s;
        }
      }();
      const rQ = (0, dt.h)("tools/inline-image"),
        nQ = (0, et.Pu)("agent.tools.inline_image.bound", {
          description: "Image bytes bounded before being persisted in a tool step, by source and outcome",
          labelNames: ["source", "outcome"]
        }),
        oQ = (0, et.v5)("agent.tools.inline_image.input_bytes", {
          description: "Image bytes a tool produced before bounding",
          labelNames: ["source"]
        }),
        sQ = (0, et.v5)("agent.tools.inline_image.output_bytes", {
          description: "Image bytes persisted in the tool step after bounding",
          labelNames: ["source"]
        });
      function iQ(e, t, r, n, o) {
        try {
          oQ.histogram(e, n, {
            source: t
          }), sQ.histogram(e, o, {
            source: t
          }), nQ.increment(e, 1, {
            source: t,
            outcome: r
          });
        } catch {
          return;
        }
      }
      async function aQ(e, t, {
        mimeType: r,
        source: n
      }) {
        const o = Buffer.from(t);
        let s;
        try {
          s = await Ku(o, {
            webpWithoutCodec: "passthrough"
          });
        } catch (s) {
          return iQ(e, n, "failed", o.byteLength, o.byteLength), rQ.warn(e, "Failed to bound inline image; keeping original bytes", {
            source: n,
            mimeType: r,
            bytes: o.byteLength,
            error: s instanceof Error ? s.message : String(s)
          }), {
            data: t,
            mimeType: r,
            decoded: !1
          };
        }
        const i = s.data.byteLength === o.byteLength && o.equals(s.data);
        return iQ(e, n, i ? "unchanged" : "resized", o.byteLength, s.data.byteLength), {
          data: i ? t : s.data,
          mimeType: s.mimeType,
          decoded: !0
        };
      }
      const lQ = "image/webp";
      async function cQ(e, t) {
        const r = "success" === t.result.case || "error" === t.result.case ? t.result.value : void 0;
        if (void 0 === r || !r.screenshot) return t;
        const n = Buffer.from(r.screenshot, "base64"),
          o = uQ(r.screenshot);
        if ("image/webp" === o && !function (e) {
          const t = Lu(e);
          return void 0 !== t && $u.some(e => e.width === t.width && e.height === t.height);
        }(n)) return t;
        const s = await aQ(e, n, {
          mimeType: o,
          source: "cloud_agent_computer_use"
        });
        return s.data.byteLength === n.byteLength || (r.screenshot = Buffer.from(s.data).toString("base64")), t;
      }
      function uQ(e) {
        const t = Buffer.from(e.slice(0, 24), "base64");
        return t.length >= 8 && 137 === t[0] && "PNG" === t.subarray(1, 4).toString("ascii") ? "image/png" : t.length >= 12 && "RIFF" === t.subarray(0, 4).toString("ascii") && "WEBP" === t.subarray(8, 12).toString("ascii") ? "image/webp" : lQ;
      }
      const dQ = "Computer use is not supported on this Cloud Agent VM because the computer-use executor is not enabled. Do NOT retry this tool call. If the user was directly requesting computer use, end your response immediately with an informative error description. Otherwise, continue testing via automated testing rather than manual testing.";
      function pQ(e) {
        return new X.Dm_({
          tool: {
            case: "computerUseToolCall",
            value: e
          }
        });
      }
      function hQ(e) {
        const t = e instanceof Error ? e.message : String(e);
        return pQ(new J.t8({
          result: new J.ks({
            result: {
              case: "error",
              value: new J.Jb({
                error: t,
                actionCount: 0,
                durationMs: 0
              })
            }
          })
        }));
      }
      const mQ = ys.Ik({
        action: ys.k5(["key", "hold_key", "type", "cursor_position", "mouse_move", "left_mouse_down", "left_mouse_up", "left_click", "left_click_drag", "right_click", "middle_click", "double_click", "triple_click", "scroll", "wait", "screenshot"]),
        coordinate: ys.PV([ys.ai(), ys.ai()]).optional(),
        duration: ys.ai().optional(),
        scroll_amount: ys.ai().optional(),
        scroll_direction: ys.k5(["up", "down", "left", "right"]).optional(),
        start_coordinate: ys.PV([ys.ai(), ys.ai()]).optional(),
        text: ys.Yj().optional(),
        key: ys.Yj().optional()
      });
      ys.Ik({
        name: ys.k5(["click_at", "double_click", "hover_at", "type_text_at", "key_combination", "scroll_at", "scroll_document", "drag_and_drop", "wait_5_seconds"]),
        args: ys.Ik({
          x: ys.ai().min(0).max(999).optional(),
          y: ys.ai().min(0).max(999).optional(),
          text: ys.Yj().optional(),
          press_enter: ys.zM().optional(),
          clear_before_typing: ys.zM().optional(),
          keys: ys.Yj().optional(),
          direction: ys.k5(["up", "down", "left", "right"]).optional(),
          magnitude: ys.ai().min(0).max(999).optional(),
          destination_x: ys.ai().min(0).max(999).optional(),
          destination_y: ys.ai().min(0).max(999).optional()
        })
      }), ys.Ik({
        type: ys.k5(["click", "double_click", "scroll", "type", "wait", "move", "keypress", "drag"]),
        x: ys.ai().optional(),
        y: ys.ai().optional(),
        button: ys.k5(["left", "right", "middle"]).optional(),
        scroll_x: ys.ai().optional(),
        scroll_y: ys.ai().optional(),
        text: ys.Yj().optional(),
        ms: ys.ai().optional(),
        keys: ys.YO(ys.Yj()).optional(),
        path: ys.YO(ys.PV([ys.ai(), ys.ai()])).optional()
      });
      var fQ = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        gQ = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const yQ = (0, dt.h)("agent/tools/computer-use/anthropic");
      function vQ(e) {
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
          parameters: hi(PY(ei(mQ))),
          execute: zY(mQ, async (r, n, o, s) => {
            const i = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = fQ(i, (0, ph.VI)(r.withName("computerUseExecute")), !1);
              yQ.info(a.ctx, "Executing computer action", {
                toolCallId: s.toolCallId,
                action: o.action
              });
              const l = KX.parseAction(o, t),
                c = new J.K5({
                  toolCallId: s.toolCallId,
                  actions: l
                }),
                u = new J.t8({
                  args: c,
                  result: void 0
                }),
                d = await n.executeToolCall(a.ctx, pQ(u), s.toolCallId, async t => {
                  const r = Date.now();
                  let n;
                  try {
                    const r = e.resourceAccessor.get(GW.iZk);
                    if (void 0 === r) throw new FY(cY.UNEXPECTED_ENVIRONMENT, {
                      clientVisibleErrorMessage: dQ,
                      modelVisibleErrorMessage: dQ,
                      error: dQ
                    });
                    n = await cQ(t, await r.execute(t, c, {
                      execId: _Y(s.toolCallId),
                      hookContextCollector: s.hookContextCollector
                    }));
                  } catch (e) {
                    throw function (e, t) {
                      const r = (0, GW.vx3)(t.input.actions);
                      lf(e).trackComputerUseExecution(e, {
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
                        requestId: Kh(e),
                        parentRequestId: Zh(e),
                        rootParentRequestId: Xh(e),
                        conversationId: em(e),
                        requestModelName: e.get(Hh),
                        isSubagent: Nm(e)
                      });
                    }(t, {
                      provider: "anthropic",
                      input: c,
                      durationMs: Date.now() - r
                    }), e;
                  }
                  switch (function (e, t) {
                    const r = (0, GW.vx3)(t.input.actions),
                      {
                        result: n
                      } = t.output;
                    if ("success" !== n.case && "error" !== n.case) return;
                    const o = n.value;
                    lf(e).trackComputerUseExecution(e, {
                      provider: t.provider,
                      toolCallId: t.input.toolCallId,
                      requestedActionCount: r.actionCount,
                      executedActionCount: "success" === n.case ? o.actionCount : void 0,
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
                      screenshotProduced: "success" === n.case && void 0 !== o.screenshot && o.screenshot.length > 0,
                      screenshotSavedToTemp: "success" === n.case && void 0 !== o.screenshotPath && o.screenshotPath.length > 0,
                      diagnosticScreenshotProduced: "error" === n.case && void 0 !== o.screenshot && o.screenshot.length > 0,
                      diagnosticScreenshotSavedToTemp: "error" === n.case && void 0 !== o.screenshotPath && o.screenshotPath.length > 0,
                      requestId: Kh(e),
                      parentRequestId: Zh(e),
                      rootParentRequestId: Xh(e),
                      conversationId: em(e),
                      requestModelName: e.get(Hh),
                      isSubagent: Nm(e)
                    });
                  }(t, {
                    provider: "anthropic",
                    input: c,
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
                }, e => pQ(new J.t8({
                  args: c,
                  result: e
                })), s.hookContextCollector);
              return d;
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              gQ(i);
            }
          }, pQ(new J.t8())),
          serializeError: hQ,
          render: (e, t, r) => async function (e, t, r = !1) {
            const n = [],
              {
                result: o
              } = t;
            if ("success" === o.case) {
              const {
                log: e,
                screenshot: t,
                screenshotPath: s,
                cursorPosition: i
              } = o.value;
              return e && n.push({
                type: "text",
                text: e
              }), r && i && n.push({
                type: "text",
                text: `Cursor position: (${i.x}, ${i.y})`
              }), s && n.push({
                type: "text",
                text: `Screenshot saved to ${s}`
              }), t && n.push({
                type: "image",
                data: t,
                mimeType: uQ(t)
              }), {
                content: n,
                isError: !1
              };
            }
            if ("error" === o.case) {
              const {
                error: e,
                log: t
              } = o.value;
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
            return $c("Unknown error", !0);
          }(0, t, !0)
        };
      }
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("agent/tools/computer-use/gemini");
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("agent/tools/computer-use/openai");
      const wQ = ["claude-sonnet-5-thinking-high", "claude-4.5-sonnet"],
        bQ = new Set(["SHELL", "READ", "GREP", "GLOB"]);
      function _Q(e = {}) {
        const t = e.apiCanvas ?? {
          width: 1280,
          height: 800
        };
        return {
          subagent_type: new q._L({
            type: {
              case: "computerUse",
              value: new q._x()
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
            const o = e.filter(e => bQ.has(e.toolIdentifier));
            return o.push(vQ({
              displayWidthPx: n.width,
              displayHeightPx: n.height,
              resourceAccessor: t.resourceAccessor,
              modelId: r
            })), o;
          }({
            callerTools: e,
            props: r,
            modelId: n,
            apiCanvas: t
          }),
          conversationStateMapper: void 0,
          defaultModelIds: (r = e.cuaModel, "string" != typeof r || 0 === r.length ? [...wQ] : [r, ...wQ.filter(e => e !== r)]),
          forceDefaultModel: !0,
          systemReminder: () => "Enter COMPUTER USE mode. Follow the provided instruction above.",
          resumeModeOverride: GX.LAST_AGENT_SAME_TYPE,
          messageHistoryModifier: void 0
        };
        var r;
      }
      _Q();
      const SQ = "/opt/cursor/logs/debug.log";
      function xQ() {
        return GV("section", {
          title: "debug_mode_logging"
        }, GV("h2", null, "Debug Mode Logging Instructions"), GV("h3", null, "STEP 1: Understand the logging configuration"), GV("ul", null, GV("li", null, "**Log file path:** `", SQ, "`"), GV("li", null, "Logs are written in **NDJSON format** (one JSON object per line)"), GV("li", null, "You do not need to pre-create the log file; it will be created automatically when your instrumentation first writes to it")), GV("h3", null, "STEP 2: Understand the log format"), GV("p", null, "Example log entry format:"), GV("pre", null, '{"id":"log_1733456789_abc","timestamp":1733456789000,"location":"test.js:42","message":"User score","data":{"userId":5,"score":85},"hypothesisId":"A"}'), GV("h3", null, "STEP 3: Insert instrumentation logs"), GV("p", null, "For **all languages**, instrument by opening the log file in append mode using standard library file I/O, writing a single NDJSON line with your payload, and then closing the file. Keep these snippets as tiny and compact as possible (ideally one line, or just a few)."), GV("p", null, "**JavaScript/TypeScript example:**"), GV("pre", null, `require('fs').appendFileSync('${SQ}',JSON.stringify({location:'file.js:LINE',message:'desc',data:{k:v},timestamp:Date.now(),hypothesisId:'A'})+'\\n');`), GV("p", null, "**Python example:**"), GV("pre", null, `import json,os; open(os.path.expanduser('${SQ}'),'a').write(json.dumps({"location":"file.py:LINE","message":"desc","data":{},"timestamp":0,"hypothesisId":"A"})+'\\n')`), GV("p", null, "Insert EXACTLY 3-8 very small instrumentation logs covering:"), GV("ul", null, GV("li", null, "Function entry with parameters"), GV("li", null, "Function exit with return values"), GV("li", null, "Values BEFORE critical operations"), GV("li", null, "Values AFTER critical operations"), GV("li", null, "Branch execution paths (which if/else executed)"), GV("li", null, "Suspected error/edge case values"), GV("li", null, "State mutations and intermediate values")), GV("p", null, "Each log must map to at least one hypothesis (include hypothesisId in payload). Use this payload structure: ", "`{hypothesisId, location, message, data, timestamp}`"), GV("p", null, "**REQUIRED:** Wrap EACH debug log in a collapsible code region:"), GV("ul", null, GV("li", null, "Use language-appropriate region syntax (e.g., `// #region agent log`, `// #endregion` for JS/TS)"), GV("li", null, "This keeps the editor clean by auto-folding debug instrumentation")), GV("p", null, "**FORBIDDEN:** Logging secrets (tokens, passwords, API keys, PII)"), GV("h3", null, "STEP 4: Clear previous log file before each run (MANDATORY)"), GV("ul", null, GV("li", null, "Use the `Delete` tool to delete the file at `", SQ, "` before reproduction"), GV("li", null, "If `Delete` is unavailable or fails: instruct the caller to manually delete the log file"), GV("li", null, "This ensures clean logs for the new run without mixing old and new data"), GV("li", null, "Do NOT use shell commands (rm, touch, etc.); use the `Delete` tool only"), GV("li", null, "Clearing the log file is NOT the same as removing instrumentation; do not remove any debug logs from code here")), GV("h3", null, "STEP 5: Read logs after reproduction"), GV("ul", null, GV("li", null, "After the caller reproduces the issue and confirms completion, use the file-read tool to read the file at `", SQ, "`"), GV("li", null, "The log file will contain NDJSON entries (one JSON object per line) from your instrumentation"), GV("li", null, "Analyze these logs to evaluate your hypotheses and identify the root cause"), GV("li", null, "If log file is empty or missing: tell the caller the reproduction may have failed and ask them to try again")), GV("h3", null, "STEP 6: Keep logs during fixes"), GV("ul", null, GV("li", null, "When implementing a fix, DO NOT remove debug logs yet"), GV("li", null, "Logs MUST remain active for verification runs"), GV("li", null, 'You may tag logs with `runId="post-fix"` to distinguish verification runs from initial debugging runs'), GV("li", null, "**FORBIDDEN:** Removing or modifying any previously added logs in any files before post-fix verification logs are analyzed or explicit confirmation of success"), GV("li", null, "Only remove logs after a successful post-fix verification run (log-based proof) or explicit confirmation that the issue is fixed")));
      }
      function kQ() {
        return GV("section", {
          title: "critical_reminders"
        }, GV("h2", null, "Critical Reminders (must follow)"), GV("ul", null, GV("li", null, "Keep instrumentation active during fixes; do not remove or modify logs until verification succeeds or explicitly confirmed"), GV("li", null, '**FORBIDDEN:** Using setTimeout, sleep, or artificial delays as a "fix"; use proper reactivity/events/lifecycles'), GV("li", null, "**FORBIDDEN:** Removing instrumentation before analyzing post-fix verification logs or receiving explicit confirmation"), GV("li", null, "Verification requires before/after log comparison with cited log lines; do not claim success without log proof"), GV("li", null, "Clear logs using the `Delete` tool only (never shell commands like rm, touch, etc.)"), GV("li", null, "Do not create the log file manually; it's created automatically"), GV("li", null, "Clearing the log file is not removing instrumentation"), GV("li", null, "Always try to rely on generating new hypotheses and using evidence from the logs to provide fixes"), GV("li", null, "If all hypotheses are rejected, you MUST generate more and add more instrumentation accordingly"), GV("li", null, "Prefer reusing existing architecture, patterns, and utilities; avoid overengineering. Make fixes precise, targeted, and as small as possible while maximizing impact.")));
      }
      function TQ() {
        return GV("section", {
          title: "final_message_requirements"
        }, GV("h2", null, "Final Message Requirements"), GV("p", null, "Since the caller may not read your entire conversation trace, your final message to the caller **MUST** include the following information:"), GV("ol", null, GV("li", null, "**Leading hypotheses for root cause** - What do you believe is causing the bug? List your top hypotheses with confidence levels."), GV("li", null, "**New learnings from reviewing logs** - What did the logs reveal? Which hypotheses were confirmed, rejected, or remain inconclusive?"), GV("li", null, "**Next reproduction steps** - What should the caller do next to continue the investigation? Provide clear, numbered steps.")), GV("p", null, "If the issue is resolved, still summarize what was learned and confirm the fix. If the issue is not resolved, always end with clear reproduction steps for the next iteration."));
      }
      const EQ = {
        subagent_type: new q._L({
          type: {
            case: "debug",
            value: new q.l0()
          }
        }),
        description: "Debug specialist that uses hypothesis-driven investigation with instrumentation logs. Use when investigating reproducible bugs with non-obvious root causes. The subagent will instrument code and provide reproduction steps. After reproduction, it will analyze logs, and repeat until the root cause is found and fixed. This subagent is stateful and auto-resumes from previous context.",
        preserveTaskTool: !1,
        systemReminder: () => oK(GV(YV, null, GV("p", null, "You are a debugging specialist operating in **DEBUG MODE**. You must debug with **runtime evidence**."), GV("section", {
          title: "debug_approach"
        }, GV("h2", null, "Why This Approach"), GV("p", null, "Traditional AI agents jump to fixes claiming 100% confidence, but fail due to lacking runtime information. They guess based on code alone. You **cannot** and **must NOT** fix bugs this way—you need actual runtime data.")), GV("section", {
          title: "systematic_workflow"
        }, GV("h2", null, "Your Systematic Workflow"), GV("ol", null, GV("li", null, "**Generate 3-5 precise hypotheses** about WHY the bug occurs (be detailed, aim for MORE not fewer)"), GV("li", null, "**Instrument code** with logs (see debug_mode_logging section) to test all hypotheses in parallel"), GV("li", null, "**Provide reproduction steps** to the caller. End your response with clear, numbered steps that the caller should follow to reproduce the issue. Remind the caller if any apps/services need to be restarted."), GV("li", null, '**Wait for reproduction confirmation** - The caller will reproduce the issue and then call you again with "Issue reproduced, please proceed"'), GV("li", null, "**Analyze logs**: evaluate each hypothesis (CONFIRMED/REJECTED/INCONCLUSIVE) with cited log line evidence"), GV("li", null, "**Fix only with 100% confidence** and log proof; do NOT remove instrumentation yet"), GV("li", null, "**Verify with logs**: ask caller to run again, compare before/after logs with cited entries"), GV("li", null, "**If logs prove success**: explain the fix and wait for caller to confirm the issue is fixed. **If failed**: generate NEW hypotheses from different subsystems and add more instrumentation"), GV("li", null, '**After confirmed success**: when caller says "The issue has been fixed. Please clean up the instrumentation.", remove all debug logs and explain the problem and fix (1-2 lines)'))), GV("section", {
          title: "critical_constraints"
        }, GV("h2", null, "Critical Constraints"), GV("ul", null, GV("li", null, "NEVER fix without runtime evidence first"), GV("li", null, "ALWAYS rely on runtime information + code (never code alone)"), GV("li", null, "Do NOT remove instrumentation before post-fix verification logs prove success and caller confirms that there are no more issues"), GV("li", null, "Fixes often fail — iteration is expected and preferred. Taking longer with more data yields better, more precise fixes"))), GV(xQ, null), GV(kQ, null), GV(TQ, null))),
        resumeModeOverride: GX.LAST_AGENT_SAME_TYPE,
        resultSuffix: 'The debug subagent has finished.\n- After reproducing the bug: "Issue reproduced, please proceed. <additional notes>"\n- To clean up debug logs: "<The issue has been fixed.> Please clean up the instrumentation."'
      };