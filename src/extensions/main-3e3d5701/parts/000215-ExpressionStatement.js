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
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: $V(e),
                    button: UV(e.button),
                    count: 1
                  })
                }
              })];
            case "double_click":
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: $V(e),
                    button: Sf.w3.LEFT,
                    count: 2
                  })
                }
              })];
            case "move":
              {
                const t = $V(e);
                if (!t) throw new Error("move requires x and y");
                return [new Sf.ho({
                  action: {
                    case: "mouseMove",
                    value: new Sf.Dc({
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
                  direction: o < 0 ? Sf.Dh.UP : Sf.Dh.DOWN,
                  amount: Math.max(1, Math.abs(o))
                } : {
                  direction: s < 0 ? Sf.Dh.LEFT : Sf.Dh.RIGHT,
                  amount: Math.max(1, Math.abs(s))
                });
                return [new Sf.ho({
                  action: {
                    case: "scroll",
                    value: new Sf.IC({
                      coordinate: $V(e),
                      direction: n,
                      amount: i
                    })
                  }
                })];
              }
            case "type":
              if (void 0 === e.text) throw new Error("type requires text");
              return [new Sf.ho({
                action: {
                  case: "type",
                  value: new Sf.hn({
                    text: e.text
                  })
                }
              })];
            case "keypress":
              if (void 0 === e.keys || 0 === e.keys.length) throw new Error("keypress requires keys");
              return [new Sf.ho({
                action: {
                  case: "key",
                  value: new Sf.I8({
                    key: (n = e.keys, n.map(e => LV[e] ?? e.toLowerCase()).join("+"))
                  })
                }
              })];
            case "drag":
              if (void 0 === e.path || e.path.length < 2) throw new Error("drag requires path with at least 2 points");
              return [new Sf.ho({
                action: {
                  case: "drag",
                  value: new Sf.RC({
                    path: e.path.map(([e, t]) => new Sf.xp({
                      x: e,
                      y: t
                    })),
                    button: Sf.w3.LEFT
                  })
                }
              })];
            case "wait":
              if (void 0 === e.ms) throw new Error("wait requires ms");
              return [new Sf.ho({
                action: {
                  case: "wait",
                  value: new Sf.wm({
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
      var jV = r(61522);
      const GV = (0, pe.h)("tools/inline-image"),
        zV = (0, te.Pu)("agent.tools.inline_image.bound", {
          description: "Image bytes bounded before being persisted in a tool step, by source and outcome",
          labelNames: ["source", "outcome"]
        }),
        WV = (0, te.v5)("agent.tools.inline_image.input_bytes", {
          description: "Image bytes a tool produced before bounding",
          labelNames: ["source"]
        }),
        HV = (0, te.v5)("agent.tools.inline_image.output_bytes", {
          description: "Image bytes persisted in the tool step after bounding",
          labelNames: ["source"]
        });
      function KV(e, t, r, n, s) {
        try {
          WV.histogram(e, n, {
            source: t
          }), HV.histogram(e, s, {
            source: t
          }), zV.increment(e, 1, {
            source: t,
            outcome: r
          });
        } catch {
          return;
        }
      }
      async function VV(e, t, {
        mimeType: r,
        source: n
      }) {
        const s = Buffer.from(t);
        let o;
        try {
          o = await (0, Ic.O5)(s, {
            webpWithoutCodec: "passthrough"
          });
        } catch (o) {
          return KV(e, n, "failed", s.byteLength, s.byteLength), GV.warn(e, "Failed to bound inline image; keeping original bytes", {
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
        return KV(e, n, i ? "unchanged" : "resized", s.byteLength, o.data.byteLength), {
          data: i ? t : o.data,
          mimeType: o.mimeType,
          decoded: !0
        };
      }
      const YV = "image/webp";
      async function QV(e, t) {
        const r = "success" === t.result.case || "error" === t.result.case ? t.result.value : void 0;
        if (void 0 === r || !r.screenshot) return t;
        const n = Buffer.from(r.screenshot, "base64"),
          s = XV(r.screenshot);
        if ("image/webp" === s && !function (e) {
          const t = (0, jV.gy)(e);
          return void 0 !== t && Ic.oM.some(e => e.width === t.width && e.height === t.height);
        }(n)) return t;
        const o = await VV(e, n, {
          mimeType: s,
          source: "cloud_agent_computer_use"
        });
        return o.data.byteLength === n.byteLength || (r.screenshot = Buffer.from(o.data).toString("base64")), t;
      }
      function XV(e) {
        const t = Buffer.from(e.slice(0, 24), "base64");
        return t.length >= 8 && 137 === t[0] && "PNG" === t.subarray(1, 4).toString("ascii") ? "image/png" : t.length >= 12 && "RIFF" === t.subarray(0, 4).toString("ascii") && "WEBP" === t.subarray(8, 12).toString("ascii") ? "image/webp" : YV;
      }
      const ZV = "Computer use is not supported on this Cloud Agent VM because the computer-use executor is not enabled. Do NOT retry this tool call. If the user was directly requesting computer use, end your response immediately with an informative error description. Otherwise, continue testing via automated testing rather than manual testing.";
      function eY(e) {
        return new L.Dm_({
          tool: {
            case: "computerUseToolCall",
            value: e
          }
        });
      }
      function tY(e) {
        const t = e instanceof Error ? e.message : String(e);
        return eY(new Sf.t8({
          result: new Sf.ks({
            result: {
              case: "error",
              value: new Sf.Jb({
                error: t,
                actionCount: 0,
                durationMs: 0
              })
            }
          })
        }));
      }
      const rY = ys.Ik({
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
      var nY = function (e, t, r) {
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
        sY = function (e) {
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
      const oY = (0, pe.h)("agent/tools/computer-use/anthropic");
      function iY(e) {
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
          parameters: As(Wz((0, ws.Ik)(rY))),
          execute: iW(rY, async (r, n, s, o) => {
            const i = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = nY(i, (0, Ju.VI)(r.withName("computerUseExecute")), !1);
              oY.info(a.ctx, "Executing computer action", {
                toolCallId: o.toolCallId,
                action: s.action
              });
              const c = qV.parseAction(s, t),
                l = new Sf.K5({
                  toolCallId: o.toolCallId,
                  actions: c
                }),
                u = new Sf.t8({
                  args: l,
                  result: void 0
                }),
                d = await n.executeToolCall(a.ctx, eY(u), o.toolCallId, async t => {
                  const r = Date.now();
                  let n;
                  try {
                    const r = e.resourceAccessor.get(DG.iZk);
                    if (void 0 === r) throw new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                      clientVisibleErrorMessage: ZV,
                      modelVisibleErrorMessage: ZV,
                      error: ZV
                    });
                    n = await QV(t, await r.execute(t, l, {
                      execId: qz(o.toolCallId),
                      hookContextCollector: o.hookContextCollector
                    }));
                  } catch (e) {
                    throw function (e, t) {
                      const r = (0, DG.vx3)(t.input.actions);
                      Ep(e).trackComputerUseExecution(e, {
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
                        requestId: yd(e),
                        parentRequestId: wd(e),
                        rootParentRequestId: vd(e),
                        conversationId: bd(e),
                        requestModelName: e.get(pd),
                        isSubagent: rp(e)
                      });
                    }(t, {
                      provider: "anthropic",
                      input: l,
                      durationMs: Date.now() - r
                    }), e;
                  }
                  switch (function (e, t) {
                    const r = (0, DG.vx3)(t.input.actions),
                      {
                        result: n
                      } = t.output;
                    if ("success" !== n.case && "error" !== n.case) return;
                    const s = n.value;
                    Ep(e).trackComputerUseExecution(e, {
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
                      requestId: yd(e),
                      parentRequestId: wd(e),
                      rootParentRequestId: vd(e),
                      conversationId: bd(e),
                      requestModelName: e.get(pd),
                      isSubagent: rp(e)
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
                }, e => eY(new Sf.t8({
                  args: l,
                  result: e
                })), o.hookContextCollector);
              return d;
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              sY(i);
            }
          }, eY(new Sf.t8())),
          serializeError: tY,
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
                mimeType: XV(t)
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
            return sc("Unknown error", !0);
          }(0, t, !0)
        };
      }
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("agent/tools/computer-use/gemini");
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("agent/tools/computer-use/openai");
      const aY = ["claude-sonnet-5-thinking-high", "claude-4.5-sonnet"],
        cY = new Set(["SHELL", "READ", "GREP", "GLOB"]);
      function lY(e = {}) {
        const t = e.apiCanvas ?? {
          width: 1280,
          height: 800
        };
        return {
          subagent_type: new CR._L({
            type: {
              case: "computerUse",
              value: new CR._x()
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
            const s = e.filter(e => cY.has(e.toolIdentifier));
            return s.push(iY({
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
          defaultModelIds: (r = e.cuaModel, "string" != typeof r || 0 === r.length ? [...aY] : [r, ...aY.filter(e => e !== r)]),
          forceDefaultModel: !0,
          systemReminder: () => "Enter COMPUTER USE mode. Follow the provided instruction above.",
          resumeModeOverride: OV.LAST_AGENT_SAME_TYPE,
          messageHistoryModifier: void 0
        };
        var r;
      }
      lY();
      const uY = "/opt/cursor/logs/debug.log";
      function dY() {
        return lH("section", {
          title: "debug_mode_logging"
        }, lH("h2", null, "Debug Mode Logging Instructions"), lH("h3", null, "STEP 1: Understand the logging configuration"), lH("ul", null, lH("li", null, "**Log file path:** `", uY, "`"), lH("li", null, "Logs are written in **NDJSON format** (one JSON object per line)"), lH("li", null, "You do not need to pre-create the log file; it will be created automatically when your instrumentation first writes to it")), lH("h3", null, "STEP 2: Understand the log format"), lH("p", null, "Example log entry format:"), lH("pre", null, '{"id":"log_1733456789_abc","timestamp":1733456789000,"location":"test.js:42","message":"User score","data":{"userId":5,"score":85},"hypothesisId":"A"}'), lH("h3", null, "STEP 3: Insert instrumentation logs"), lH("p", null, "For **all languages**, instrument by opening the log file in append mode using standard library file I/O, writing a single NDJSON line with your payload, and then closing the file. Keep these snippets as tiny and compact as possible (ideally one line, or just a few)."), lH("p", null, "**JavaScript/TypeScript example:**"), lH("pre", null, `require('fs').appendFileSync('${uY}',JSON.stringify({location:'file.js:LINE',message:'desc',data:{k:v},timestamp:Date.now(),hypothesisId:'A'})+'\\n');`), lH("p", null, "**Python example:**"), lH("pre", null, `import json,os; open(os.path.expanduser('${uY}'),'a').write(json.dumps({"location":"file.py:LINE","message":"desc","data":{},"timestamp":0,"hypothesisId":"A"})+'\\n')`), lH("p", null, "Insert EXACTLY 3-8 very small instrumentation logs covering:"), lH("ul", null, lH("li", null, "Function entry with parameters"), lH("li", null, "Function exit with return values"), lH("li", null, "Values BEFORE critical operations"), lH("li", null, "Values AFTER critical operations"), lH("li", null, "Branch execution paths (which if/else executed)"), lH("li", null, "Suspected error/edge case values"), lH("li", null, "State mutations and intermediate values")), lH("p", null, "Each log must map to at least one hypothesis (include hypothesisId in payload). Use this payload structure: ", "`{hypothesisId, location, message, data, timestamp}`"), lH("p", null, "**REQUIRED:** Wrap EACH debug log in a collapsible code region:"), lH("ul", null, lH("li", null, "Use language-appropriate region syntax (e.g., `// #region agent log`, `// #endregion` for JS/TS)"), lH("li", null, "This keeps the editor clean by auto-folding debug instrumentation")), lH("p", null, "**FORBIDDEN:** Logging secrets (tokens, passwords, API keys, PII)"), lH("h3", null, "STEP 4: Clear previous log file before each run (MANDATORY)"), lH("ul", null, lH("li", null, "Use the `Delete` tool to delete the file at `", uY, "` before reproduction"), lH("li", null, "If `Delete` is unavailable or fails: instruct the caller to manually delete the log file"), lH("li", null, "This ensures clean logs for the new run without mixing old and new data"), lH("li", null, "Do NOT use shell commands (rm, touch, etc.); use the `Delete` tool only"), lH("li", null, "Clearing the log file is NOT the same as removing instrumentation; do not remove any debug logs from code here")), lH("h3", null, "STEP 5: Read logs after reproduction"), lH("ul", null, lH("li", null, "After the caller reproduces the issue and confirms completion, use the file-read tool to read the file at `", uY, "`"), lH("li", null, "The log file will contain NDJSON entries (one JSON object per line) from your instrumentation"), lH("li", null, "Analyze these logs to evaluate your hypotheses and identify the root cause"), lH("li", null, "If log file is empty or missing: tell the caller the reproduction may have failed and ask them to try again")), lH("h3", null, "STEP 6: Keep logs during fixes"), lH("ul", null, lH("li", null, "When implementing a fix, DO NOT remove debug logs yet"), lH("li", null, "Logs MUST remain active for verification runs"), lH("li", null, 'You may tag logs with `runId="post-fix"` to distinguish verification runs from initial debugging runs'), lH("li", null, "**FORBIDDEN:** Removing or modifying any previously added logs in any files before post-fix verification logs are analyzed or explicit confirmation of success"), lH("li", null, "Only remove logs after a successful post-fix verification run (log-based proof) or explicit confirmation that the issue is fixed")));
      }
      function pY() {
        return lH("section", {
          title: "critical_reminders"
        }, lH("h2", null, "Critical Reminders (must follow)"), lH("ul", null, lH("li", null, "Keep instrumentation active during fixes; do not remove or modify logs until verification succeeds or explicitly confirmed"), lH("li", null, '**FORBIDDEN:** Using setTimeout, sleep, or artificial delays as a "fix"; use proper reactivity/events/lifecycles'), lH("li", null, "**FORBIDDEN:** Removing instrumentation before analyzing post-fix verification logs or receiving explicit confirmation"), lH("li", null, "Verification requires before/after log comparison with cited log lines; do not claim success without log proof"), lH("li", null, "Clear logs using the `Delete` tool only (never shell commands like rm, touch, etc.)"), lH("li", null, "Do not create the log file manually; it's created automatically"), lH("li", null, "Clearing the log file is not removing instrumentation"), lH("li", null, "Always try to rely on generating new hypotheses and using evidence from the logs to provide fixes"), lH("li", null, "If all hypotheses are rejected, you MUST generate more and add more instrumentation accordingly"), lH("li", null, "Prefer reusing existing architecture, patterns, and utilities; avoid overengineering. Make fixes precise, targeted, and as small as possible while maximizing impact.")));
      }
      function mY() {
        return lH("section", {
          title: "final_message_requirements"
        }, lH("h2", null, "Final Message Requirements"), lH("p", null, "Since the caller may not read your entire conversation trace, your final message to the caller **MUST** include the following information:"), lH("ol", null, lH("li", null, "**Leading hypotheses for root cause** - What do you believe is causing the bug? List your top hypotheses with confidence levels."), lH("li", null, "**New learnings from reviewing logs** - What did the logs reveal? Which hypotheses were confirmed, rejected, or remain inconclusive?"), lH("li", null, "**Next reproduction steps** - What should the caller do next to continue the investigation? Provide clear, numbered steps.")), lH("p", null, "If the issue is resolved, still summarize what was learned and confirm the fix. If the issue is not resolved, always end with clear reproduction steps for the next iteration."));
      }
      const hY = {
        subagent_type: new CR._L({
          type: {
            case: "debug",
            value: new CR.l0()
          }
        }),
        description: "Debug specialist that uses hypothesis-driven investigation with instrumentation logs. Use when investigating reproducible bugs with non-obvious root causes. The subagent will instrument code and provide reproduction steps. After reproduction, it will analyze logs, and repeat until the root cause is found and fixed. This subagent is stateful and auto-resumes from previous context.",
        preserveTaskTool: !1,
        systemReminder: () => _H(lH(uH, null, lH("p", null, "You are a debugging specialist operating in **DEBUG MODE**. You must debug with **runtime evidence**."), lH("section", {
          title: "debug_approach"
        }, lH("h2", null, "Why This Approach"), lH("p", null, "Traditional AI agents jump to fixes claiming 100% confidence, but fail due to lacking runtime information. They guess based on code alone. You **cannot** and **must NOT** fix bugs this way—you need actual runtime data.")), lH("section", {
          title: "systematic_workflow"
        }, lH("h2", null, "Your Systematic Workflow"), lH("ol", null, lH("li", null, "**Generate 3-5 precise hypotheses** about WHY the bug occurs (be detailed, aim for MORE not fewer)"), lH("li", null, "**Instrument code** with logs (see debug_mode_logging section) to test all hypotheses in parallel"), lH("li", null, "**Provide reproduction steps** to the caller. End your response with clear, numbered steps that the caller should follow to reproduce the issue. Remind the caller if any apps/services need to be restarted."), lH("li", null, '**Wait for reproduction confirmation** - The caller will reproduce the issue and then call you again with "Issue reproduced, please proceed"'), lH("li", null, "**Analyze logs**: evaluate each hypothesis (CONFIRMED/REJECTED/INCONCLUSIVE) with cited log line evidence"), lH("li", null, "**Fix only with 100% confidence** and log proof; do NOT remove instrumentation yet"), lH("li", null, "**Verify with logs**: ask caller to run again, compare before/after logs with cited entries"), lH("li", null, "**If logs prove success**: explain the fix and wait for caller to confirm the issue is fixed. **If failed**: generate NEW hypotheses from different subsystems and add more instrumentation"), lH("li", null, '**After confirmed success**: when caller says "The issue has been fixed. Please clean up the instrumentation.", remove all debug logs and explain the problem and fix (1-2 lines)'))), lH("section", {
          title: "critical_constraints"
        }, lH("h2", null, "Critical Constraints"), lH("ul", null, lH("li", null, "NEVER fix without runtime evidence first"), lH("li", null, "ALWAYS rely on runtime information + code (never code alone)"), lH("li", null, "Do NOT remove instrumentation before post-fix verification logs prove success and caller confirms that there are no more issues"), lH("li", null, "Fixes often fail — iteration is expected and preferred. Taking longer with more data yields better, more precise fixes"))), lH(dY, null), lH(pY, null), lH(mY, null))),
        resumeModeOverride: OV.LAST_AGENT_SAME_TYPE,
        resultSuffix: 'The debug subagent has finished.\n- After reproducing the bug: "Issue reproduced, please proceed. <additional notes>"\n- To clean up debug logs: "<The issue has been fixed.> Please clean up the instrumentation."'
      };