const yQ = (e = {}) => {
          const t = !0 === e.replyTo,
            r = (n = !0 === e.workerFileLinks, nt.Ik({
              message: nt.Yj().trim().min(1, "Message must be non-empty").max(1e5, "Message must be at most 100000 characters").superRefine(n ? hQ : cQ).describe("User-visible message to send."),
              reply_to: nt.Yj().trim().optional().describe("Optional. Id of an earlier message to reply to: an <incoming_message_id>, or the id an earlier SendMessage result returned. Omit to send a plain message.")
            }));
          var n;
          const s = t ? r : r.omit({
            reply_to: !0
          });
          return Ar("SEND_MESSAGE", {
            name: "SendMessage",
            descriptionGenerator: () => "Send a message to the user. This is the only channel the user sees; ordinary assistant text is hidden thinking. Send only when there is something the user needs — a result, a blocker, a question. Many turns (e.g. an irrelevant notification) end without any message. When you do send the turn's final message, make it the last thing you do.",
            parameters: s,
            execute: async (e, t, r, n) => {
              const o = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const i = XZ(o, (0, d.VI)(e.withName("sendMessageExecute")), !1).ctx;
                let a = "";
                for await (const e of r) a += e;
                const c = Fr(a, s),
                  l = new NZ.wl({
                    args: gQ({
                      message: c.message,
                      replyTo: c.reply_to
                    })
                  });
                return t.executeToolCall(i, fQ(l), n.toolCallId, async () => new NZ.HU({
                  result: {
                    case: "success",
                    value: new NZ.P7({
                      timestamp: BigInt(Date.now()),
                      messageId: n.toolCallId
                    })
                  }
                }), e => fQ(new NZ.wl({
                  ...l,
                  result: e
                })));
              } catch (e) {
                o.error = e, o.hasError = !0;
              } finally {
                eQ(o);
              }
            },
            previewStreamingArgs: (e, r, n) => {
              let s = "",
                o = "",
                i = "",
                a = "";
              const c = new $E({
                emitPartialTokens: !0,
                emitPartialValues: !0
              });
              return c.onValue = ({
                value: e,
                key: r,
                stack: n,
                partial: i
              }) => {
                1 === n.length && "string" == typeof e && ("message" === r ? s = e : t && "reply_to" === r && !0 !== i && (o = e.trim()));
              }, t => {
                try {
                  c.write(t);
                } catch {}
                0 === s.length || s === i && o === a || (i = s, a = o, r.emitPartialToolCall(e, n, fQ(new NZ.wl({
                  args: gQ({
                    message: s,
                    replyTo: o
                  })
                }))));
              };
            },
            render: async (e, r, n) => {
              switch (r.result.case) {
                case "error":
                  return (0, l.hU)(`Failed to send the message to the user: ${r.result.value.error}`, !0);
                case "success":
                  {
                    const e = t ? r.result.value.messageId.trim() : "";
                    return (0, l.hU)(e.length > 0 ? `Message sent to user. (id: ${e})` : "Message sent to user.");
                  }
                case void 0:
                  return (0, l.hU)("Message sent to user.");
                default:
                  {
                    const e = r.result;
                    throw new Error(`Unhandled result case: ${String(e)}`);
                  }
              }
            },
            serializeError: e => fQ(new NZ.wl({
              result: new NZ.HU({
                result: {
                  case: "error",
                  value: new NZ._M({
                    error: e instanceof Error ? e.message : "Unknown error"
                  })
                }
              })
            }))
          });
        },
        wQ = (e, t, r) => {
          const n = nt.Ik({
            agent_id: nt.Yj().min(1, "agent_id is required").describe("The agent_id returned by create-agent for the agent you want to message."),
            prompt: nt.Yj().min(1, "prompt is required").describe("The follow-up prompt to send to the agent"),
            responding_to_message_ids: nt.YO(nt.Yj()).min(1, "responding_to_message_ids must contain at least one message id").describe("Array of user message IDs this tool call is responding to. Usually this is the latest user message ID, but include older IDs for delayed actions or when a later message clarifies an earlier one. List multiple IDs when replying to multiple user messages."),
            attachments: TZ("agent")
          });
          return Ar("SEND_TO_TASK", {
            name: "send-message-to-agent",
            descriptionGenerator: () => "Send a prompt to an existing asynchronous agent after it has completed. If the agent is still running, the request fails; wait for its completion before sending a follow-up.",
            parameters: n,
            execute: $r(n, async (n, s, o, i) => {
              const a = r.stateHandler?.getSubagentThreadId(o.agent_id),
                c = await MZ({
                  parentCtx: n,
                  stateHandler: r.stateHandler,
                  respondingToMessageIds: o.responding_to_message_ids,
                  preferredThreadId: a
                }),
                l = await OZ({
                  parentCtx: n,
                  interactionHandler: s,
                  meta: i,
                  taskArgs: {
                    description: `Follow up for agent ${o.agent_id}`,
                    prompt: o.prompt,
                    respondingToMessageIds: o.responding_to_message_ids,
                    resumeTaskId: o.agent_id,
                    attachments: o.attachments
                  },
                  parentModelInfo: t,
                  resourceAccessor: e,
                  options: r
                });
              if (void 0 !== r.stateHandler && "success" === l.result.case) {
                void 0 !== c.threadId && c.threadId.length > 0 && (await r.stateHandler.canonicalizePromptReferenceMatchThreads({
                  ctx: n,
                  matches: c.matches,
                  canonicalThreadId: c.threadId,
                  additionalThreadIds: void 0 !== a ? [a] : []
                })), r.stateHandler.setSubagentThreadId(o.agent_id, c.threadId);
                const e = qZ(l);
                void 0 !== e && e.length > 0 && e !== o.agent_id && r.stateHandler.setSubagentThreadId(e, c.threadId);
              }
              return l;
            }, PZ(new ts.U4S())),
            render: async (e, t) => AZ({
              taskResult: t,
              action: "send"
            }),
            serializeError: e => PZ(new ts.U4S({
              result: new ts.$$B({
                result: {
                  case: "error",
                  value: new ts.IkE({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          });
        };
      var vQ = r(12522),
        _Q = function (e, t, r) {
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
        bQ = function (e) {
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
      const SQ = nt.Ik({
        message: nt.Yj().describe("The content to display to the user, exactly as written.")
      });
      function kQ(e) {
        return new ts.Dm_({
          tool: {
            case: "sendToUserToolCall",
            value: e
          }
        });
      }
      var IQ = r(83407),
        xQ = r(41834),
        EQ = r(98837),
        CQ = r(82628),
        TQ = r(83426),
        PQ = r(78639),
        AQ = r(71125),
        JQ = r(64772),
        RQ = r(53996),
        BQ = r(35733),
        MQ = r(39857),
        qQ = r(26880),
        OQ = r(43464),
        DQ = r(75377),
        NQ = function (e, t, r) {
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
        UQ = function (e) {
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
      const FQ = nt.Ik({
          oldText: nt.Yj().describe("Exact text for one targeted replacement. It must be unique in the original file and must not overlap with any other edits[].oldText in the same call."),
          newText: nt.Yj().describe("Replacement text for this targeted edit.")
        }),
        $Q = nt.Ik({
          path: nt.Yj().describe("Path to the file to read (relative or absolute)"),
          offset: nt.ai().optional().describe("Line number to start reading from (1-indexed)"),
          limit: nt.ai().optional().describe("Maximum number of lines to read")
        }),
        LQ = nt.Ik({
          command: nt.Yj().describe("Bash command to execute"),
          timeout: nt.ai().optional().describe("Timeout in seconds (optional, no default timeout)")
        }),
        jQ = nt.Ik({
          path: nt.Yj().describe("Path to the file to edit (relative or absolute)"),
          edits: nt.YO(FQ).describe("One or more targeted replacements.")
        }),
        GQ = nt.Ik({
          path: nt.Yj().describe("Path to the file to write (relative or absolute)"),
          content: nt.Yj().describe("Content to write to the file")
        }),
        zQ = nt.Ik({
          pattern: nt.Yj().describe("Search pattern (regex or literal string)"),
          path: nt.Yj().optional().describe("Directory or file to search (default: current directory)"),
          glob: nt.Yj().optional().describe("Filter files by glob pattern, e.g. '*.ts' or '**/*.spec.ts'"),
          ignoreCase: nt.zM().optional().describe("Case-insensitive search (default: false)"),
          literal: nt.zM().optional().describe("Treat pattern as literal string instead of regex (default: false)"),
          context: nt.ai().optional().describe("Number of lines to show before and after each match (default: 0)"),
          limit: nt.ai().optional().describe("Maximum number of matches to return (default: 100)")
        }),
        HQ = nt.Ik({
          pattern: nt.Yj().describe("Glob pattern to match files, e.g. '*.ts', '**/*.json', or 'src/**/*.spec.ts'"),
          path: nt.Yj().optional().describe("Directory to search in (default: current directory)"),
          limit: nt.ai().optional().describe("Maximum number of results (default: 1000)")
        }),
        WQ = nt.Ik({
          path: nt.Yj().optional().describe("Directory to list (default: current directory)"),
          limit: nt.ai().optional().describe("Maximum number of entries to return (default: 500)")
        });
      function KQ(e) {
        return (0, l.hU)(function (e) {
          const t = e.result.value;
          if (null != t && "object" == typeof t) {
            if ("output" in t && "string" == typeof t.output) return t.output;
            if ("error" in t && "string" == typeof t.error) return t.error;
            if ("reason" in t && "string" == typeof t.reason) return t.reason;
          }
          return "Pi tool returned no result.";
        }(e), "error" === e.result.case);
      }
      async function VQ(e, t, r) {
        return KQ(t);
      }
      async function YQ(e, t, r) {
        return KQ(t);
      }
      async function ZQ(e, t, r) {
        return KQ(t);
      }
      async function QQ(e, t, r) {
        return KQ(t);
      }
      async function XQ(e, t, r) {
        return KQ(t);
      }
      async function eX(e, t, r) {
        return KQ(t);
      }
      async function tX(e, t, r) {
        return KQ(t);
      }
      function rX(e) {
        return e instanceof Error ? e.message : "Unknown Pi tool error";
      }
      function nX(e, t) {
        return new ts.Dm_({
          tool: {
            case: e,
            value: t
          }
        });
      }
      function sX(e) {
        const t = e.get(gt.T0F);
        return Ar("PI_READ", {
          name: "pi_read",
          descriptionGenerator: () => "Read the contents of a file using pi-compatible semantics.",
          parameters: $Q,
          execute: $r($Q, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = NQ(o, (0, d.VI)(e.withName("piReadExecute")), !1),
                a = new qQ.tC({
                  path: YL(n.path),
                  offset: n.offset,
                  limit: n.limit
                });
              return await r.executeToolCall(i.ctx, nX("piReadToolCall", new qQ.oT({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new qQ.z1({
                      result: {
                        case: "success",
                        value: new qQ.ni(e.result.value)
                      }
                    });
                  case "error":
                    return new qQ.z1({
                      result: {
                        case: "error",
                        value: new qQ.oS(e.result.value)
                      }
                    });
                  default:
                    throw new Jr({
                      error: "Unknown Pi_read result",
                      clientVisibleErrorMessage: "Unknown Pi_read result",
                      modelVisibleErrorMessage: "Unknown Pi_read result"
                    });
                }
              }(await t.execute(e, new MQ.cE(a), {
                execId: wr(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => nX("piReadToolCall", new qQ.oT({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              UQ(o);
            }
          }, nX("piReadToolCall", new qQ.oT())),
          render: VQ,
          serializeError: e => nX("piReadToolCall", new qQ.oT({
            result: {
              result: {
                case: "error",
                value: new qQ.oS({
                  error: rX(e)
                })
              }
            }
          }))
        });
      }
      function oX(e) {
        const t = e.get(gt.TZ);
        return Ar("PI_BASH", {
          name: "pi_bash",
          descriptionGenerator: () => "Execute a bash command using pi-compatible output and timeout semantics.",
          parameters: LQ,
          execute: $r(LQ, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = NQ(o, (0, d.VI)(e.withName("piBashExecute")), !1),
                a = new xQ.TI(n);
              return await r.executeToolCall(i.ctx, nX("piBashToolCall", new xQ.WJ({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new xQ.To({
                      result: {
                        case: "success",
                        value: new xQ.XL(e.result.value)
                      }
                    });
                  case "error":
                    return new xQ.To({
                      result: {
                        case: "error",
                        value: new xQ.eC(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_bash result");
                }
              }(await t.execute(e, new IQ.CU(a), {
                execId: wr(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => nX("piBashToolCall", new xQ.WJ({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              UQ(o);
            }
          }, nX("piBashToolCall", new xQ.WJ())),
          render: YQ,
          serializeError: e => nX("piBashToolCall", new xQ.WJ({
            result: {
              result: {
                case: "error",
                value: new xQ.eC({
                  error: rX(e)
                })
              }
            }
          }))
        });
      }
      function iX(e) {
        const t = e.get(gt.PiX);
        return Ar("PI_EDIT", {
          name: "pi_edit",
          descriptionGenerator: () => "Edit a single file using pi-compatible exact text replacements.",
          parameters: jQ,
          execute: $r(jQ, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = NQ(o, (0, d.VI)(e.withName("piEditExecute")), !1),
                a = new CQ.$V({
                  path: YL(n.path),
                  edits: n.edits.map(e => new CQ.mR(e))
                });
              return await r.executeToolCall(i.ctx, nX("piEditToolCall", new CQ.EN({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new CQ.nX({
                      result: {
                        case: "success",
                        value: new CQ.Bz(e.result.value)
                      }
                    });
                  case "error":
                    return new CQ.nX({
                      result: {
                        case: "error",
                        value: new CQ.uX(e.result.value)
                      }
                    });
                  case "rejected":
                    return new CQ.nX({
                      result: {
                        case: "rejected",
                        value: new CQ.AM(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_edit result");
                }
              }(await t.execute(e, new EQ.yZ(a), {
                execId: wr(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => nX("piEditToolCall", new CQ.EN({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              UQ(o);
            }
          }, nX("piEditToolCall", new CQ.EN())),
          render: ZQ,
          serializeError: e => nX("piEditToolCall", new CQ.EN({
            result: {
              result: {
                case: "error",
                value: new CQ.uX({
                  error: rX(e)
                })
              }
            }
          }))
        });
      }
      function aX(e) {
        const t = e.get(gt.ohZ);
        return Ar("PI_WRITE", {
          name: "pi_write",
          descriptionGenerator: () => "Write content to a file using pi-compatible semantics.",
          parameters: GQ,
          execute: $r(GQ, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = NQ(o, (0, d.VI)(e.withName("piWriteExecute")), !1),
                a = new DQ.w0({
                  path: YL(n.path),
                  content: n.content
                });
              return await r.executeToolCall(i.ctx, nX("piWriteToolCall", new DQ.xP({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new DQ.gY({
                      result: {
                        case: "success",
                        value: new DQ.qb(e.result.value)
                      }
                    });
                  case "error":
                    return new DQ.gY({
                      result: {
                        case: "error",
                        value: new DQ.jE(e.result.value)
                      }
                    });
                  case "rejected":
                    return new DQ.gY({
                      result: {
                        case: "rejected",
                        value: new DQ.Fe(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_write result");
                }
              }(await t.execute(e, new OQ.VA(a), {
                execId: wr(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => nX("piWriteToolCall", new DQ.xP({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              UQ(o);
            }
          }, nX("piWriteToolCall", new DQ.xP())),
          render: QQ,
          serializeError: e => nX("piWriteToolCall", new DQ.xP({
            result: {
              result: {
                case: "error",
                value: new DQ.jE({
                  error: rX(e)
                })
              }
            }
          }))
        });
      }
      function cX(e) {
        const t = e.get(gt.Rdb);
        return Ar("PI_GREP", {
          name: "pi_grep",
          descriptionGenerator: () => "Search file contents for a pattern using pi-compatible grep semantics.",
          parameters: zQ,
          execute: $r(zQ, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = NQ(o, (0, d.VI)(e.withName("piGrepExecute")), !1),
                a = new JQ.NQ({
                  ...n,
                  path: n.path ? YL(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, nX("piGrepToolCall", new JQ.Os({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new JQ.xS({
                      result: {
                        case: "success",
                        value: new JQ.N1(e.result.value)
                      }
                    });
                  case "error":
                    return new JQ.xS({
                      result: {
                        case: "error",
                        value: new JQ.AM(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_grep result");
                }
              }(await t.execute(e, new AQ.gK(a), {
                execId: wr(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => nX("piGrepToolCall", new JQ.Os({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              UQ(o);
            }
          }, nX("piGrepToolCall", new JQ.Os())),
          render: XQ,
          serializeError: e => nX("piGrepToolCall", new JQ.Os({
            result: {
              result: {
                case: "error",
                value: new JQ.AM({
                  error: rX(e)
                })
              }
            }
          }))
        });
      }
      function lX(e) {
        const t = e.get(gt.ghi);
        return Ar("PI_FIND", {
          name: "pi_find",
          descriptionGenerator: () => "Search for files by glob pattern using pi-compatible find semantics.",
          parameters: HQ,
          execute: $r(HQ, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = NQ(o, (0, d.VI)(e.withName("piFindExecute")), !1),
                a = new PQ.YE({
                  ...n,
                  path: n.path ? YL(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, nX("piFindToolCall", new PQ.h1({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new PQ.k4({
                      result: {
                        case: "success",
                        value: new PQ.mZ(e.result.value)
                      }
                    });
                  case "error":
                    return new PQ.k4({
                      result: {
                        case: "error",
                        value: new PQ.xD(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_find result");
                }
              }(await t.execute(e, new TQ.Vo(a), {
                execId: wr(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => nX("piFindToolCall", new PQ.h1({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              UQ(o);
            }
          }, nX("piFindToolCall", new PQ.h1())),
          render: eX,
          serializeError: e => nX("piFindToolCall", new PQ.h1({
            result: {
              result: {
                case: "error",
                value: new PQ.xD({
                  error: rX(e)
                })
              }
            }
          }))
        });
      }
      function uX(e) {
        const t = e.get(gt.qNu);
        return Ar("PI_LS", {
          name: "pi_ls",
          descriptionGenerator: () => "List directory contents using pi-compatible flat listing semantics.",
          parameters: WQ,
          execute: $r(WQ, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = NQ(o, (0, d.VI)(e.withName("piLsExecute")), !1),
                a = new BQ.ag({
                  ...n,
                  path: n.path ? YL(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, nX("piLsToolCall", new BQ.Tf({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new BQ.G6({
                      result: {
                        case: "success",
                        value: new BQ.e6(e.result.value)
                      }
                    });
                  case "error":
                    return new BQ.G6({
                      result: {
                        case: "error",
                        value: new BQ.XJ(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_ls result");
                }
              }(await t.execute(e, new RQ.D8(a), {
                execId: wr(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => nX("piLsToolCall", new BQ.Tf({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              UQ(o);
            }
          }, nX("piLsToolCall", new BQ.Tf())),
          render: tX,
          serializeError: e => nX("piLsToolCall", new BQ.Tf({
            result: {
              result: {
                case: "error",
                value: new BQ.XJ({
                  error: rX(e)
                })
              }
            }
          }))
        });
      }
      const dX = "Connect GitHub prompt shown to the user (interaction ";
      function pX(e) {
        return void 0 !== function (e) {
          const t = (e ?? "").trim();
          if (!t.startsWith(dX) || !t.endsWith(")")) return;
          const r = t.slice(53, t.length - 1).trim();
          return r.length > 0 ? r : void 0;
        }(e);
      }
      const mX = {
        github: "GitHub",
        gitlab: "GitLab",
        bitbucket: "Bitbucket",
        azureDevops: "Azure DevOps"
      };
      function hX(e) {
        return mX[(e ?? "").split(":")[0] ?? ""] ?? "GitHub";
      }
      var fX = r(90028),
        gX = function (e, t, r) {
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
        yX = function (e) {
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
      function wX(e) {
        return new ts.Dm_({
          tool: {
            case: "connectScmToolCall",
            value: e
          }
        });
      }
      const vX = nt.Yj().regex(/^[^\s/]+\/[^\s/]+$/, "Expected repository in 'owner/name' form").optional().describe("Optional repository in 'owner/name' form that the user wants connected. Provide it when the user named a specific repo so the connect flow can also prompt to install the app there."),
        _X = nt.Ik({
          github_repo: vX
        }),
        bX = nt.Ik({
          provider: nt.k5(["github", "gitlab", "bitbucket", "azure_devops"]).optional().describe("Source control provider to connect. Defaults to github."),
          github_repo: vX,
          instance_id: nt.Yj().optional().describe("GitHub Enterprise or self-hosted instance id. Prefer repo_url, whose host names the instance; pass this only with an id you were given."),
          repo_url: nt.Yj().optional().describe("URL of the repository the user wants changed, when you know it. Required for a repository that is not on github.com: its host decides the provider and the GitHub Enterprise or self-hosted instance."),
          reconnect: nt.zM().optional().describe("True when a worker start refusal says to reconnect the integration.")
        });