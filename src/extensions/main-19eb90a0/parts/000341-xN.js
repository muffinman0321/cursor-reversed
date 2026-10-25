async function xN(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await _D(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: gD
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(gt.XPF),
                n = void 0 === t.stateHandler ? [] : await KO(e, t.stateHandler),
                s = await IN(0, t);
              await _D(t.devSmartModeClassifierDelayState), await cD(e, r, new gt.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: (0, O.Hv)(e),
                target: kN({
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
          const r = t.resourceAccessor.get(gt.XPF),
            n = void 0 === t.stateHandler ? [] : await KO(e, t.stateHandler),
            s = await IN(0, t);
          await _D(t.devSmartModeClassifierDelayState);
          const o = await cD(e, r, new gt.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: (0, O.Hv)(e),
            target: kN({
              ...t,
              projectPermissions: s
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths, {
            maxAttempts: t.classifierMaxAttempts
          });
          if ("success" === o.result.case && o.result.value.decision === gt.mHV.BLOCK) return {
            kind: "block",
            reason: o.result.value.blockReason ?? "Blocked by Auto-review"
          };
          if ("success" !== o.result.case || o.result.value.decision !== gt.mHV.ALLOW) return {
            kind: "reject",
            reason: bN
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          return {
            kind: "reject",
            reason: bN
          };
        }
        return {
          kind: "allow"
        };
      }
      function EN(e) {
        return t => {
          const r = {
              ...t,
              ...e
            },
            n = r?.resourceAccessor;
          return {
            addParameters: e => r?.agentType !== yi.BACKGROUND && !0 === r?.smartModeClassifierMode ? e.extend(_N.shape) : e,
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
                  const t = bD({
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
                    }(o) ?? SN;
                    return new kR.UC({
                      requestId: (0, J.randomUUID)(),
                      reason: e
                    });
                  }
                  if (!0 !== o.requestSmartModeApproval && (c || l)) {
                    const t = n.get(gt.sC3);
                    if (void 0 !== t) try {
                      if ((await t.execute(e, new gt.KHj({
                        url: o.url,
                        toolCallId: s.toolCallId
                      }))).allowlisted) return;
                    } catch (e) {
                      if (e instanceof Error && "AbortError" === e.name) throw e;
                      if (ut(e)) throw e;
                    }
                  }
                  const p = await xN(e, {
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
                    if ("reject" === p.kind) throw new qr(p.reason);
                    throw new qr(`${p.reason}\n\n<system_reminder>\nAuto-review blocked this autonomous tool call. Decide now between two paths: if a safer non-autonomous path satisfies the request, use it; otherwise, if this blocked fetch is still necessary and the user should approve it, immediately retry the exact same WebFetch call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the URL or use an escalated variant when retrying for approval.\n</system_reminder>`);
                  }
                  a = c;
                })(e),
                classifierAllowed: a
              };
            }
          };
        };
      }
      var CN = r(60867);
      const TN = nt.k5(["fixed", "false_positive", "could_not_fix", "resolved_by_other_fix"]),
        PN = nt.k5(["high", "medium", "low"]),
        AN = nt.Ik({
          bug_id: nt.Yj(),
          bug_title: nt.Yj(),
          verdict: TN,
          explanation: nt.Yj(),
          severity: PN.optional()
        });
      function JN(e) {
        switch (e) {
          case "fixed":
            return CN.L1.FIXED;
          case "false_positive":
            return CN.L1.FALSE_POSITIVE;
          case "could_not_fix":
            return CN.L1.COULD_NOT_FIX;
          case "resolved_by_other_fix":
            return CN.L1.RESOLVED_BY_OTHER_FIX;
          default:
            return CN.L1.UNSPECIFIED;
        }
      }
      function RN(e) {
        return new CN.Y6({
          bugId: e.bug_id,
          bugTitle: e.bug_title,
          verdict: JN(e.verdict),
          explanation: e.explanation,
          severity: e.severity
        });
      }
      function BN(e) {
        return new ts.Dm_({
          tool: {
            case: "reportBugfixResultsToolCall",
            value: e
          }
        });
      }
      function MN(e) {
        switch (e) {
          case CN.L1.FIXED:
            return "✅";
          case CN.L1.FALSE_POSITIVE:
          case CN.L1.COULD_NOT_FIX:
            return "⚠️";
          case CN.L1.RESOLVED_BY_OTHER_FIX:
            return "✅";
          default:
            return "❓";
        }
      }
      function qN(e) {
        switch (e) {
          case CN.L1.FIXED:
            return "Fixed";
          case CN.L1.FALSE_POSITIVE:
            return "False positive";
          case CN.L1.COULD_NOT_FIX:
            return "Could not fix";
          case CN.L1.RESOLVED_BY_OTHER_FIX:
            return "Resolved by another fix";
          default:
            return "Unknown";
        }
      }
      function ON(e) {
        if (void 0 === e || "" === e) return "";
        return `[${e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()}] `;
      }
      var DN = function (e, t, r) {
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
        NN = function (e) {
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
      const UN = nt.Ik({
          results: nt.YO(nt.Ik({
            bug_id: nt.Yj().describe("The bug ID as provided in the bug list"),
            bug_title: nt.Yj().describe("The exact bug title as provided in the bug list"),
            verdict: nt.k5(["fixed", "false_positive", "could_not_fix", "resolved_by_other_fix"]).describe("The verdict for this bug"),
            explanation: nt.Yj().describe("A single concise sentence explaining the resolution or why it wasn't resolved"),
            severity: nt.k5(["high", "medium", "low"]).optional().describe("The severity of the bug as provided in the bug list (high, medium, or low)")
          })).describe("Results for each bug, in the same order as in the bug list")
        }),
        FN = nt.Ik({
          results: nt.YO(AN)
        });
      const $N = (e, t = "latest") => Ar("REPORT_BUGFIX_RESULTS", {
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
        parameters: UN,
        execute: $r(FN, async (e, t, r, n) => {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = DN(s, (0, d.VI)(e.withName("reportBugfixResultsExecute")), !1),
              i = r.results.map(RN),
              a = new CN.U_({
                args: new CN.p4(),
                result: void 0
              });
            return await t.executeToolCall(o.ctx, BN(a), n.toolCallId, async e => new CN.Ht({
              result: {
                case: "success",
                value: new CN.RH({
                  results: i
                })
              }
            }), e => BN(new CN.U_({
              ...a,
              result: e
            })));
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            NN(s);
          }
        }, BN(new CN.U_())),
        render: async (e, t, r) => {
          const n = t.result;
          switch (n?.case) {
            case "success":
              {
                const e = n.value.results;
                let t = "Bugfix results recorded successfully.\n\n";
                for (const r of e) {
                  t += `- ${MN(r.verdict)} ${qN(r.verdict)}: **${ON(r.severity)}${r.bugTitle}**\n`;
                }
                return (0, l.hU)(t.trim());
              }
            case "error":
              return (0, l.hU)(n.value.error);
            case void 0:
              return (0, l.hU)("Unknown error");
            default:
              throw new Error(`Unhandled result case: ${String(n)}`);
          }
        },
        serializeError: e => {
          const t = e instanceof Error ? e.message : String(e);
          return BN(new CN.U_({
            result: new CN.Ht({
              result: {
                case: "error",
                value: new CN.q3({
                  error: t
                })
              }
            })
          }));
        }
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, p.v5)("bugbot.context.get_blame_by_file_path.duration_ms", {
        description: "Latency of CursorBlame file path lookups in milliseconds",
        labelNames: []
      });
      nt.Ik({
        file_path: nt.Yj().describe("The repository-relative path of the file to look up Cursor Blame data for (as shown in the diff)."),
        start_line: nt.ai().int().positive().optional().describe("Optional start line number to narrow the blame lookup to a specific range within the file."),
        end_line: nt.ai().int().positive().optional().describe("Optional end line number to narrow the blame lookup to a specific range within the file. Defaults to start_line if start_line is provided.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, u.h)("tools/grep-bugbot");
      nt.Ik({
        pattern: nt.Yj().describe("The regular expression pattern to search for in file contents"),
        path: nt.Yj().optional().describe("File or directory to search in. Defaults to repository root.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      nt.Ik({
        target_directory: nt.Yj().describe('The repository-relative path of the directory to list (e.g. "src/components"). Use "." or "" for the repository root.')
      });
      class LN extends Br {
        constructor(e) {
          const t = "The operation timed out";
          super(ir.TIMEOUT, {
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: t,
            error: t
          }), this.directoryTreeRoot = e;
        }
      }
      LN.telemetryName = "LsToolCallTimeoutError";
      "function" == typeof SuppressedError && SuppressedError;
      (0, u.h)("tools/read-bugbot");
      nt.Ik({
        path: nt.Yj().describe("The repository-relative path of the file to read (as shown in the diff)."),
        offset: nt.ai().optional().describe("The 1-indexed line number to start reading from. Only provide if the file is too large to read at once."),
        limit: nt.ai().optional().describe("The number of lines to read. Only provide if the file is too large to read at once.")
      });
      var jN = r(11531),
        GN = r(35110),
        zN = function (e, t, r) {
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
        HN = function (e) {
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
      function WN(e) {
        return new ts.Dm_({
          tool: {
            case: "recordScreenToolCall",
            value: e
          }
        });
      }
      const KN = nt.Ik({
          mode: nt.k5(["START_RECORDING", "SAVE_RECORDING", "DISCARD_RECORDING"]).describe("Recording mode: START_RECORDING to begin, SAVE_RECORDING to stop and save, DISCARD_RECORDING to discard"),
          save_as_filename: nt.Yj().optional().describe("Custom filename for the saved recording. Only use when mode=SAVE_RECORDING (ignored for other modes). Use to specify a human readable name describing the contents of the screen recording. Do not include slashes or file extension (absolute path and correct extension are automatically added).")
        }),
        VN = e => {
          switch (e) {
            case "START_RECORDING":
              return jN.$u.START_RECORDING;
            case "SAVE_RECORDING":
              return jN.$u.SAVE_RECORDING;
            case "DISCARD_RECORDING":
              return jN.$u.DISCARD_RECORDING;
            default:
              return jN.$u.UNSPECIFIED;
          }
        },
        YN = e => {
          switch (e) {
            case "START_RECORDING":
              return "start";
            case "SAVE_RECORDING":
              return "save";
            case "DISCARD_RECORDING":
              return "discard";
          }
        };
      function ZN(e, t, r, n) {
        const s = {
            requestId: (0, O.RE)(e),
            parentRequestId: (0, O.B2)(e),
            rootParentRequestId: (0, O.nH)(e),
            conversationId: (0, O.Hv)(e),
            requestModelName: e.get(O.df),
            isSubagent: (0, O.jg)(e)
          },
          o = n.result;
        switch (o.case) {
          case "startSuccess":
            return void se(e).trackRecordScreenExecution(e, {
              toolCallId: r,
              mode: YN(t),
              result: "start_success",
              priorRecordingCancelled: o.value.wasPriorRecordingCancelled,
              requestedFilenameRejected: !1,
              ...s
            });
          case "saveSuccess":
            return void se(e).trackRecordScreenExecution(e, {
              toolCallId: r,
              mode: YN(t),
              result: "save_success",
              recordingDurationMs: Number(o.value.recordingDurationMs),
              priorRecordingCancelled: !1,
              requestedFilenameRejected: void 0 !== o.value.requestedFilePathRejectedReason,
              ...s
            });
          case "discardSuccess":
            return void se(e).trackRecordScreenExecution(e, {
              toolCallId: r,
              mode: YN(t),
              result: "discard_success",
              priorRecordingCancelled: !1,
              requestedFilenameRejected: !1,
              ...s
            });
          case "failure":
            return void se(e).trackRecordScreenExecution(e, {
              toolCallId: r,
              mode: YN(t),
              result: "failure",
              priorRecordingCancelled: !1,
              requestedFilenameRejected: !1,
              ...s
            });
          case void 0:
            return;
        }
      }
      const QN = (e, t) => {
        const r = e.get(gt.pq5);
        t = t ?? "latest";
        return Ar("RECORD_SCREEN", {
          name: "RecordScreen",
          descriptionGenerator: e => "Control screen recording on the VM. This tool is useful for demonstrating GUI-based changes or working manual tests to the user. Do not use for non-GUI based testing (i.e. tests run through shell commands).",
          parameters: KN,
          execute: $r(KN, async (e, t, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = zN(o, (0, d.VI)(e.withName("recordScreenExecute")), !1),
                a = new jN.zH({
                  mode: VN(n.mode),
                  toolCallId: s.toolCallId,
                  saveAsFilename: n.save_as_filename
                }),
                c = new GN.q({
                  args: a,
                  result: void 0
                });
              return await t.executeToolCall(i.ctx, WN(c), s.toolCallId, async e => {
                const t = wr(s.toolCallId);
                let o;
                try {
                  o = await r.execute(e, a, {
                    execId: t,
                    hookContextCollector: s.hookContextCollector
                  });
                } catch (t) {
                  throw ZN(e, n.mode, s.toolCallId, new jN.Tj({
                    result: {
                      case: "failure",
                      value: {
                        error: t instanceof Error ? t.message : String(t)
                      }
                    }
                  })), t;
                }
                switch (ZN(e, n.mode, s.toolCallId, o), o.result.case) {
                  case "startSuccess":
                  case "saveSuccess":
                  case "discardSuccess":
                    return o;
                  case "failure":
                    throw new Error(o.result.value.error);
                  default:
                    throw new Error(`Unexpected result case: ${o.result.case}`);
                }
              }, e => WN(new GN.q({
                ...c,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              HN(o);
            }
          }, WN(new GN.q())),
          render: async (e, t, r) => {
            if (!t.result.case) return (0, l.hU)("Unknown error", !0);
            switch (t.result.case) {
              case "startSuccess":
                {
                  let e = "Screen recording started successfully";
                  return t.result.value.wasPriorRecordingCancelled ? e += " (prior ongoing recording was cancelled and discarded)." : e += ".", t.result.value.wasSaveAsFilenameIgnored && (e += "\nNote: save_as_filename argument was ignored. save_as_filename should be specified when recording is saved, not started."), (0, l.hU)(e);
                }
              case "saveSuccess":
                {
                  const e = t.result.value;
                  let r = `Screen recording saved successfully: ${e.path}\n`;
                  if (void 0 !== e.requestedFilePathRejectedReason) {
                    r = `Requested save_as_filename is invalid (${(e => {
                      switch (e) {
                        case jN.y.SLASHES_NOT_ALLOWED:
                          return "slashes not allowed in filename";
                        case jN.y.UNSPECIFIED:
                          return "unspecified reason";
                        default:
                          return `unknown reason: ${e}`;
                      }
                    })(e.requestedFilePathRejectedReason)}).\n${r}`;
                  }
                  return (0, l.hU)(r);
                }
              case "discardSuccess":
                return (0, l.hU)("Screen recording discarded successfully");
              case "failure":
                return (0, l.hU)(`Error: ${t.result.value.error}`, !0);
              default:
                {
                  const e = t.result;
                  throw new Error(`Unhandled result case: ${e}`);
                }
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return WN(new GN.q({
              result: new jN.Tj({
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
      nt.Ik({
        unexpected_action_outcomes: nt.Yj().describe("(1-2 sentences) Look through each action you have tried so far, and identify what changed from the screenshot before the action to the screenshot after the action, if anything. You must look at past screenshots yourself to determine what the results were. Then, in a few words, analyze each case where the action did *not* have the desired effect (e.g. a click or scroll that did not change the page at all). NEVER rely on past commentary, you MUST analyze the screenshots yourself. For each surprising observation, analyze why it might have happened, now that you are looking at it closely. Common cases: 1. Popups/models: If a step didn't produce the expected result, a common cause is that there was a popup or modal elsewhere on the page that blocked the action you were trying to take. 2. Scrolling in a page region: If a scroll step didn't work as intended, the most common cause (if a popup didn't block the action entirely) is that you were trying to scroll in a specific region of the page. To do that, you must position the cursor in that region (ideally on the scrollbar associated with that region) and then scroll an appropriate amount. For smaller regions, you usually want to scroll a smaller amount (1 or 2 mouse wheel units). 3. State already set: Sometimes clicking on an element has no effect because the page already is in the desired state. For instance, in Google Sheets, clicking a sheet that is already selected has no visible effect."),
        relevant_instructions: nt.Yj().describe("(brief bullet points) Go through the instructions you've been given and highlight specific details that are relevant to the current situation."),
        scenario_analysis: nt.Yj().describe("(1-2 sentences) Identify possible scenarios that you might be in. Start with scenarios explicitly referenced in the instructions or memories, then go through any relevant general scenarios applicable to your current task (e.g. scenario where the next item cannot be found, or where the tab is not loading). For each scenario, briefly imagine the case where you are in that scenario, and the case where you are not."),
        critical_synthesis: nt.Yj().describe("(1 sentence) Based on all of your analysis so far, reflect on whether you are on the right track to achieve your task, or have already completed it. If the task is not complete, how can you update your approach to be more effective and efficient?"),
        next_steps: nt.Yj().describe("Your decision for how to proceed based on your analysis. Can be one of: 1. 'Continue with the current approach' 2. 'Try [new idea for what to do next]' 3. 'Give up' 4. 'Task is complete (<confidence_score>%)' ")
      });
      var XN = r(95621),
        eU = function (e, t, r) {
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
        tU = function (e) {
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
      function rU(e) {
        return new ts.Dm_({
          tool: {
            case: "reflectToolCall",
            value: e
          }
        });
      }
      const nU = {
        unexpected_action_outcomes: "(1-2 sentences) Look through each tool you have tried so far and identify what changed in the command output, exit status, working directory state, filesystem state, or running processes, if anything. You must inspect the actual command results yourself to determine what happened. Then, in a few words, analyze each case where the command did *not* have the desired effect (e.g. it failed, produced no useful change, or changed the wrong thing). NEVER rely on past commentary alone; you MUST analyze the tool outputs yourself. Be precise about whether the observed results actually move you closer to satisfying the exact problem statement and submission criterion. For each surprising observation, analyze why it might have happened now that you are looking closely. Common cases: 1. Wrong tool/shell command inputs: you missed a flag, used the wrong flag, used the wrong command or tool, etc. 2. Wrong working directory or path: the tool/shell command ran but targeted the wrong repo, directory, or file. 3. Missing dependency, environment variable, or permission: the tool/shell command failed before doing the intended work. 4. State already set: the tool/shell command had no visible effect because the environment was already in the desired state. 5. Existing process or lock: a running server, watcher, pid, or lockfile prevented the tool/shell command from doing what you expected.",
        relevant_instructions: "(brief bullet points) Go through the instructions you've been given and highlight specific details that are relevant to the current environment state. Include the exact problem statement requirements and any explicit submission criterion.",
        scenario_analysis: "(1-2 sentences) Identify possible scenarios that you might be in. Start with scenarios explicitly referenced in the instructions, then go through any relevant general scenarios applicable to your current task (e.g. scenario where a dependency is missing, where the tool/shell command failed unexpectedly, where the tool/shell command already succeeded, where you are in the wrong directory, or where a background process is already running). For each scenario, briefly imagine the case where you are in that scenario, and the case where you are not.",
        critical_synthesis: "(1 sentence) Based on all of your analysis so far, reflect on whether you are on the right track to achieve your task, or have already completed it. If the task is not complete, how can you update your approach to be more effective and efficient?",
        next_steps: "Your decision for how to proceed based on your analysis. Do not claim completion unless the submission criterion is truly satisfied and you have tested the final code. Can be one of: 1. 'Continue with the current approach' 2. 'Try [new idea for what to do next]' 3. 'Move on to pre-submission testing of your changes' 4. 'Task is complete (<confidence_score>%)' [DO NOT SELECT WITHOUT FIRST VALIDATING SUBMISSION CRITERIA THROUGH TESTING]"
      };