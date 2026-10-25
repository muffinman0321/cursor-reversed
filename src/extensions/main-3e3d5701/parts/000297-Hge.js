async function Hge(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await Wfe(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: $fe
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(DG.XPF),
                n = void 0 === t.stateHandler ? [] : await vfe(e, t.stateHandler),
                s = await Wge(0, t);
              await Wfe(t.devSmartModeClassifierDelayState), await Ofe(e, r, new DG.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: bd(e),
                target: zge({
                  ...t,
                  projectPermissions: s
                }),
                conversationContext: n
              }), "shadow", t.workspacePaths);
            } catch {}
          })();
        }(e, t), {
          kind: "allow"
        };
        try {
          const r = t.resourceAccessor.get(DG.XPF),
            n = void 0 === t.stateHandler ? [] : await vfe(e, t.stateHandler),
            s = await Wge(0, t);
          await Wfe(t.devSmartModeClassifierDelayState);
          const o = await Ofe(e, r, new DG.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: bd(e),
            target: zge({
              ...t,
              projectPermissions: s
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths, {
            maxAttempts: t.classifierMaxAttempts
          });
          if ("success" === o.result.case && o.result.value.decision === DG.mHV.BLOCK) return {
            kind: "block",
            reason: o.result.value.blockReason ?? "Blocked by Auto-review"
          };
          if ("success" !== o.result.case || o.result.value.decision !== DG.mHV.ALLOW) return {
            kind: "reject",
            reason: jge
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          return {
            kind: "reject",
            reason: jge
          };
        }
        return {
          kind: "allow"
        };
      }
      function Kge(e) {
        return t => {
          const r = {
              ...t,
              ...e
            },
            n = r?.resourceAccessor;
          return {
            addParameters: e => r?.agentType !== TV.BACKGROUND && !0 === r?.smartModeClassifierMode ? e.extend($ge.shape) : e,
            review: async (e, t) => {
              const {
                meta: s,
                args: o,
                parsedUrl: i
              } = t;
              let a = !1;
              return {
                approval: await (async e => {
                  if (void 0 === n) return;
                  const t = Hfe({
                      agentType: r?.agentType,
                      requestContext: r?.requestContext,
                      smartModeClassifierMode: r?.smartModeClassifierMode,
                      smartModeClassifierShadowMode: r?.smartModeClassifierShadowMode,
                      devBlockState: r?.devSmartModeClassifierBlockState,
                      devDelayState: r?.devSmartModeClassifierDelayState
                    }),
                    c = t.enabled,
                    l = t.shadowEnabled,
                    u = t.devBlockState,
                    d = t.devDelayState;
                  if (!0 === o.requestSmartModeApproval && c) {
                    const e = function (e) {
                      const t = e.smartModeBlockReason;
                      if ("string" != typeof t) return;
                      const r = t.trim();
                      return r.length > 0 ? r : void 0;
                    }(o) ?? Gge;
                    return new tm.UC({
                      requestId: (0, Vu.randomUUID)(),
                      reason: e
                    });
                  }
                  if (!0 !== o.requestSmartModeApproval && (c || l)) {
                    const t = n.get(DG.sC3);
                    if (void 0 !== t) try {
                      if ((await t.execute(e, new DG.KHj({
                        url: o.url,
                        toolCallId: s.toolCallId
                      }))).allowlisted) return;
                    } catch (e) {
                      if (e instanceof Error && "AbortError" === e.name) throw e;
                      if (AG(e)) throw e;
                    }
                  }
                  const p = await Hge(e, {
                    resourceAccessor: n,
                    enabled: c,
                    shadowEnabled: l,
                    url: o.url,
                    parsedUrl: i,
                    toolCallId: s.toolCallId,
                    stateHandler: s.stateHandler,
                    devSmartModeClassifierBlockState: u,
                    devSmartModeClassifierDelayState: d,
                    classifierMaxAttempts: r?.smartModeClassifierMaxAttempts,
                    workspacePaths: s.workspacePaths,
                    userAutoRunInstructions: s.userAutoRunInstructions,
                    projectAutoRunInstructions: s.projectAutoRunInstructions
                  });
                  if ("allow" !== p.kind) {
                    if ("reject" === p.kind) throw new eW(p.reason);
                    throw new eW(`${p.reason}\n\n<system_reminder>\nAuto-review blocked this autonomous tool call. Decide now between two paths: if a safer non-autonomous path satisfies the request, use it; otherwise, if this blocked fetch is still necessary and the user should approve it, immediately retry the exact same WebFetch call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the URL or use an escalated variant when retrying for approval.\n</system_reminder>`);
                  }
                  a = c;
                })(e),
                classifierAllowed: a
              };
            }
          };
        };
      }
      const Vge = ys.k5(["fixed", "false_positive", "could_not_fix", "resolved_by_other_fix"]),
        Yge = ys.k5(["high", "medium", "low"]),
        Qge = ys.Ik({
          bug_id: ys.Yj(),
          bug_title: ys.Yj(),
          verdict: Vge,
          explanation: ys.Yj(),
          severity: Yge.optional()
        });
      function Xge(e) {
        switch (e) {
          case "fixed":
            return lR.L1.FIXED;
          case "false_positive":
            return lR.L1.FALSE_POSITIVE;
          case "could_not_fix":
            return lR.L1.COULD_NOT_FIX;
          case "resolved_by_other_fix":
            return lR.L1.RESOLVED_BY_OTHER_FIX;
          default:
            return lR.L1.UNSPECIFIED;
        }
      }
      function Zge(e) {
        return new lR.Y6({
          bugId: e.bug_id,
          bugTitle: e.bug_title,
          verdict: Xge(e.verdict),
          explanation: e.explanation,
          severity: e.severity
        });
      }
      function eye(e) {
        return new L.Dm_({
          tool: {
            case: "reportBugfixResultsToolCall",
            value: e
          }
        });
      }
      function tye(e) {
        switch (e) {
          case lR.L1.FIXED:
            return "✅";
          case lR.L1.FALSE_POSITIVE:
          case lR.L1.COULD_NOT_FIX:
            return "⚠️";
          case lR.L1.RESOLVED_BY_OTHER_FIX:
            return "✅";
          default:
            return "❓";
        }
      }
      function rye(e) {
        switch (e) {
          case lR.L1.FIXED:
            return "Fixed";
          case lR.L1.FALSE_POSITIVE:
            return "False positive";
          case lR.L1.COULD_NOT_FIX:
            return "Could not fix";
          case lR.L1.RESOLVED_BY_OTHER_FIX:
            return "Resolved by another fix";
          default:
            return "Unknown";
        }
      }
      function nye(e) {
        if (void 0 === e || "" === e) return "";
        return `[${e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()}] `;
      }
      var sye = function (e, t, r) {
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
        oye = function (e) {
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
      const iye = ys.Ik({
          results: ys.YO(ys.Ik({
            bug_id: ys.Yj().describe("The bug ID as provided in the bug list"),
            bug_title: ys.Yj().describe("The exact bug title as provided in the bug list"),
            verdict: ys.k5(["fixed", "false_positive", "could_not_fix", "resolved_by_other_fix"]).describe("The verdict for this bug"),
            explanation: ys.Yj().describe("A single concise sentence explaining the resolution or why it wasn't resolved"),
            severity: ys.k5(["high", "medium", "low"]).optional().describe("The severity of the bug as provided in the bug list (high, medium, or low)")
          })).describe("Results for each bug, in the same order as in the bug list")
        }),
        aye = ys.Ik({
          results: ys.YO(Qge)
        });
      const cye = (e, t = "latest") => Vz("REPORT_BUGFIX_RESULTS", {
        name: function (e) {
          switch (e) {
            case "dsv3-1018":
              return "mcp_report_bugfix_results";
            case "cursor-0226":
            case "dsv3-1205":
            case "latest":
            case "gpt5-codex":
            case "codex-cloud":
            case "haiku":
              return "ReportBugfixResults";
            default:
              throw new Error(`Unhandled version: ${e}`);
          }
        }(t),
        contextType: {
          type: "static"
        },
        descriptionGenerator: e => 'Report the results of the bugfix analysis. Call this tool ONCE when you have finished analyzing and fixing all bugs.\n\nYou MUST call this tool to report your findings. After calling this tool, output the string "Done" exactly and nothing else.\n\nFor each bug in the list, provide:\n- bug_id: The exact bug ID from the bug list\n- bug_title: The exact bug title from the bug list\n- verdict: One of "fixed", "false_positive", "could_not_fix", or "resolved_by_other_fix"\n- explanation: A single concise sentence explaining the resolution\n- severity: The severity of the bug as provided in the bug list (if provided)',
        parameters: iye,
        execute: iW(aye, async (e, t, r, n) => {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = sye(s, (0, Ju.VI)(e.withName("reportBugfixResultsExecute")), !1),
              i = r.results.map(Zge),
              a = new lR.U_({
                args: new lR.p4(),
                result: void 0
              });
            return await t.executeToolCall(o.ctx, eye(a), n.toolCallId, async e => new lR.Ht({
              result: {
                case: "success",
                value: new lR.RH({
                  results: i
                })
              }
            }), e => eye(new lR.U_({
              ...a,
              result: e
            })));
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            oye(s);
          }
        }, eye(new lR.U_())),
        render: async (e, t, r) => {
          const n = t.result;
          switch (n?.case) {
            case "success":
              {
                const e = n.value.results;
                let t = "Bugfix results recorded successfully.\n\n";
                for (const r of e) {
                  t += `- ${tye(r.verdict)} ${rye(r.verdict)}: **${nye(r.severity)}${r.bugTitle}**\n`;
                }
                return sc(t.trim());
              }
            case "error":
              return sc(n.value.error);
            case void 0:
              return sc("Unknown error");
            default:
              throw new Error(`Unhandled result case: ${String(n)}`);
          }
        },
        serializeError: e => {
          const t = e instanceof Error ? e.message : String(e);
          return eye(new lR.U_({
            result: new lR.Ht({
              result: {
                case: "error",
                value: new lR.q3({
                  error: t
                })
              }
            })
          }));
        }
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, te.v5)("bugbot.context.get_blame_by_file_path.duration_ms", {
        description: "Latency of CursorBlame file path lookups in milliseconds",
        labelNames: []
      });
      ys.Ik({
        file_path: ys.Yj().describe("The repository-relative path of the file to look up Cursor Blame data for (as shown in the diff)."),
        start_line: ys.ai().int().positive().optional().describe("Optional start line number to narrow the blame lookup to a specific range within the file."),
        end_line: ys.ai().int().positive().optional().describe("Optional end line number to narrow the blame lookup to a specific range within the file. Defaults to start_line if start_line is provided.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("tools/grep-bugbot");
      ys.Ik({
        pattern: ys.Yj().describe("The regular expression pattern to search for in file contents"),
        path: ys.Yj().optional().describe("File or directory to search in. Defaults to repository root.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      ys.Ik({
        target_directory: ys.Yj().describe('The repository-relative path of the directory to list (e.g. "src/components"). Use "." or "" for the repository root.')
      });
      class lye extends Xz {
        constructor(e) {
          const t = "The operation timed out";
          super(Ez.TIMEOUT, {
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: t,
            error: t
          }), this.directoryTreeRoot = e;
        }
      }
      lye.telemetryName = "LsToolCallTimeoutError";
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("tools/read-bugbot");
      ys.Ik({
        path: ys.Yj().describe("The repository-relative path of the file to read (as shown in the diff)."),
        offset: ys.ai().optional().describe("The 1-indexed line number to start reading from. Only provide if the file is too large to read at once."),
        limit: ys.ai().optional().describe("The number of lines to read. Only provide if the file is too large to read at once.")
      });
      var uye = function (e, t, r) {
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
        dye = function (e) {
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
      function pye(e) {
        return new L.Dm_({
          tool: {
            case: "recordScreenToolCall",
            value: e
          }
        });
      }
      const mye = ys.Ik({
          mode: ys.k5(["START_RECORDING", "SAVE_RECORDING", "DISCARD_RECORDING"]).describe("Recording mode: START_RECORDING to begin, SAVE_RECORDING to stop and save, DISCARD_RECORDING to discard"),
          save_as_filename: ys.Yj().optional().describe("Custom filename for the saved recording. Only use when mode=SAVE_RECORDING (ignored for other modes). Use to specify a human readable name describing the contents of the screen recording. Do not include slashes or file extension (absolute path and correct extension are automatically added).")
        }),
        hye = e => {
          switch (e) {
            case "START_RECORDING":
              return nA.$u.START_RECORDING;
            case "SAVE_RECORDING":
              return nA.$u.SAVE_RECORDING;
            case "DISCARD_RECORDING":
              return nA.$u.DISCARD_RECORDING;
            default:
              return nA.$u.UNSPECIFIED;
          }
        },
        fye = e => {
          switch (e) {
            case "START_RECORDING":
              return "start";
            case "SAVE_RECORDING":
              return "save";
            case "DISCARD_RECORDING":
              return "discard";
          }
        };
      function gye(e, t, r, n) {
        const s = {
            requestId: yd(e),
            parentRequestId: wd(e),
            rootParentRequestId: vd(e),
            conversationId: bd(e),
            requestModelName: e.get(pd),
            isSubagent: rp(e)
          },
          o = n.result;
        switch (o.case) {
          case "startSuccess":
            return void Ep(e).trackRecordScreenExecution(e, {
              toolCallId: r,
              mode: fye(t),
              result: "start_success",
              priorRecordingCancelled: o.value.wasPriorRecordingCancelled,
              requestedFilenameRejected: !1,
              ...s
            });
          case "saveSuccess":
            return void Ep(e).trackRecordScreenExecution(e, {
              toolCallId: r,
              mode: fye(t),
              result: "save_success",
              recordingDurationMs: Number(o.value.recordingDurationMs),
              priorRecordingCancelled: !1,
              requestedFilenameRejected: void 0 !== o.value.requestedFilePathRejectedReason,
              ...s
            });
          case "discardSuccess":
            return void Ep(e).trackRecordScreenExecution(e, {
              toolCallId: r,
              mode: fye(t),
              result: "discard_success",
              priorRecordingCancelled: !1,
              requestedFilenameRejected: !1,
              ...s
            });
          case "failure":
            return void Ep(e).trackRecordScreenExecution(e, {
              toolCallId: r,
              mode: fye(t),
              result: "failure",
              priorRecordingCancelled: !1,
              requestedFilenameRejected: !1,
              ...s
            });
          case void 0:
            return;
        }
      }
      const yye = (e, t) => {
        const r = e.get(DG.pq5);
        t = t ?? "latest";
        return Vz("RECORD_SCREEN", {
          name: "RecordScreen",
          descriptionGenerator: e => "Control screen recording on the VM. This tool is useful for demonstrating GUI-based changes or working manual tests to the user. Do not use for non-GUI based testing (i.e. tests run through shell commands).",
          parameters: mye,
          execute: iW(mye, async (e, t, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = uye(o, (0, Ju.VI)(e.withName("recordScreenExecute")), !1),
                a = new nA.zH({
                  mode: hye(n.mode),
                  toolCallId: s.toolCallId,
                  saveAsFilename: n.save_as_filename
                }),
                c = new wA.q({
                  args: a,
                  result: void 0
                });
              return await t.executeToolCall(i.ctx, pye(c), s.toolCallId, async e => {
                const t = qz(s.toolCallId);
                let o;
                try {
                  o = await r.execute(e, a, {
                    execId: t,
                    hookContextCollector: s.hookContextCollector
                  });
                } catch (t) {
                  throw gye(e, n.mode, s.toolCallId, new nA.Tj({
                    result: {
                      case: "failure",
                      value: {
                        error: t instanceof Error ? t.message : String(t)
                      }
                    }
                  })), t;
                }
                switch (gye(e, n.mode, s.toolCallId, o), o.result.case) {
                  case "startSuccess":
                  case "saveSuccess":
                  case "discardSuccess":
                    return o;
                  case "failure":
                    throw new Error(o.result.value.error);
                  default:
                    throw new Error(`Unexpected result case: ${o.result.case}`);
                }
              }, e => pye(new wA.q({
                ...c,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              dye(o);
            }
          }, pye(new wA.q())),
          render: async (e, t, r) => {
            if (!t.result.case) return sc("Unknown error", !0);
            switch (t.result.case) {
              case "startSuccess":
                {
                  let e = "Screen recording started successfully";
                  return t.result.value.wasPriorRecordingCancelled ? e += " (prior ongoing recording was cancelled and discarded)." : e += ".", t.result.value.wasSaveAsFilenameIgnored && (e += "\nNote: save_as_filename argument was ignored. save_as_filename should be specified when recording is saved, not started."), sc(e);
                }
              case "saveSuccess":
                {
                  const e = t.result.value;
                  let r = `Screen recording saved successfully: ${e.path}\n`;
                  if (void 0 !== e.requestedFilePathRejectedReason) {
                    r = `Requested save_as_filename is invalid (${(e => {
                      switch (e) {
                        case nA.y.SLASHES_NOT_ALLOWED:
                          return "slashes not allowed in filename";
                        case nA.y.UNSPECIFIED:
                          return "unspecified reason";
                        default:
                          return `unknown reason: ${e}`;
                      }
                    })(e.requestedFilePathRejectedReason)}).\n${r}`;
                  }
                  return sc(r);
                }
              case "discardSuccess":
                return sc("Screen recording discarded successfully");
              case "failure":
                return sc(`Error: ${t.result.value.error}`, !0);
              default:
                {
                  const e = t.result;
                  throw new Error(`Unhandled result case: ${e}`);
                }
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return pye(new wA.q({
              result: new nA.Tj({
                result: {
                  case: "failure",
                  value: {
                    error: t
                  }
                }
              })
            }));
          }
        });
      };
      "function" == typeof SuppressedError && SuppressedError;
      ys.Ik({
        unexpected_action_outcomes: ys.Yj().describe("(1-2 sentences) Look through each action you have tried so far, and identify what changed from the screenshot before the action to the screenshot after the action, if anything. You must look at past screenshots yourself to determine what the results were. Then, in a few words, analyze each case where the action did *not* have the desired effect (e.g. a click or scroll that did not change the page at all). NEVER rely on past commentary, you MUST analyze the screenshots yourself. For each surprising observation, analyze why it might have happened, now that you are looking at it closely. Common cases: 1. Popups/models: If a step didn't produce the expected result, a common cause is that there was a popup or modal elsewhere on the page that blocked the action you were trying to take. 2. Scrolling in a page region: If a scroll step didn't work as intended, the most common cause (if a popup didn't block the action entirely) is that you were trying to scroll in a specific region of the page. To do that, you must position the cursor in that region (ideally on the scrollbar associated with that region) and then scroll an appropriate amount. For smaller regions, you usually want to scroll a smaller amount (1 or 2 mouse wheel units). 3. State already set: Sometimes clicking on an element has no effect because the page already is in the desired state. For instance, in Google Sheets, clicking a sheet that is already selected has no visible effect."),
        relevant_instructions: ys.Yj().describe("(brief bullet points) Go through the instructions you've been given and highlight specific details that are relevant to the current situation."),
        scenario_analysis: ys.Yj().describe("(1-2 sentences) Identify possible scenarios that you might be in. Start with scenarios explicitly referenced in the instructions or memories, then go through any relevant general scenarios applicable to your current task (e.g. scenario where the next item cannot be found, or where the tab is not loading). For each scenario, briefly imagine the case where you are in that scenario, and the case where you are not."),
        critical_synthesis: ys.Yj().describe("(1 sentence) Based on all of your analysis so far, reflect on whether you are on the right track to achieve your task, or have already completed it. If the task is not complete, how can you update your approach to be more effective and efficient?"),
        next_steps: ys.Yj().describe("Your decision for how to proceed based on your analysis. Can be one of: 1. 'Continue with the current approach' 2. 'Try [new idea for what to do next]' 3. 'Give up' 4. 'Task is complete (<confidence_score>%)' ")
      });
      var wye = function (e, t, r) {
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
        vye = function (e) {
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
      function _ye(e) {
        return new L.Dm_({
          tool: {
            case: "reflectToolCall",
            value: e
          }
        });
      }
      const bye = {
        unexpected_action_outcomes: "(1-2 sentences) Look through each tool you have tried so far and identify what changed in the command output, exit status, working directory state, filesystem state, or running processes, if anything. You must inspect the actual command results yourself to determine what happened. Then, in a few words, analyze each case where the command did *not* have the desired effect (e.g. it failed, produced no useful change, or changed the wrong thing). NEVER rely on past commentary alone; you MUST analyze the tool outputs yourself. Be precise about whether the observed results actually move you closer to satisfying the exact problem statement and submission criterion. For each surprising observation, analyze why it might have happened now that you are looking closely. Common cases: 1. Wrong tool/shell command inputs: you missed a flag, used the wrong flag, used the wrong command or tool, etc. 2. Wrong working directory or path: the tool/shell command ran but targeted the wrong repo, directory, or file. 3. Missing dependency, environment variable, or permission: the tool/shell command failed before doing the intended work. 4. State already set: the tool/shell command had no visible effect because the environment was already in the desired state. 5. Existing process or lock: a running server, watcher, pid, or lockfile prevented the tool/shell command from doing what you expected.",
        relevant_instructions: "(brief bullet points) Go through the instructions you've been given and highlight specific details that are relevant to the current environment state. Include the exact problem statement requirements and any explicit submission criterion.",
        scenario_analysis: "(1-2 sentences) Identify possible scenarios that you might be in. Start with scenarios explicitly referenced in the instructions, then go through any relevant general scenarios applicable to your current task (e.g. scenario where a dependency is missing, where the tool/shell command failed unexpectedly, where the tool/shell command already succeeded, where you are in the wrong directory, or where a background process is already running). For each scenario, briefly imagine the case where you are in that scenario, and the case where you are not.",
        critical_synthesis: "(1 sentence) Based on all of your analysis so far, reflect on whether you are on the right track to achieve your task, or have already completed it. If the task is not complete, how can you update your approach to be more effective and efficient?",
        next_steps: "Your decision for how to proceed based on your analysis. Do not claim completion unless the submission criterion is truly satisfied and you have tested the final code. Can be one of: 1. 'Continue with the current approach' 2. 'Try [new idea for what to do next]' 3. 'Move on to pre-submission testing of your changes' 4. 'Task is complete (<confidence_score>%)' [DO NOT SELECT WITHOUT FIRST VALIDATING SUBMISSION CRITERIA THROUGH TESTING]"
      };