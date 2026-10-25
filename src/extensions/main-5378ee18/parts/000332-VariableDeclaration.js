const ZKe = (e = {}) => {
          const t = !0 === e.replyTo,
            r = (n = !0 === e.workerFileLinks, ys.Ik({
              message: ys.Yj().trim().min(1, "Message must be non-empty").max(1e5, "Message must be at most 100000 characters").superRefine(n ? YKe : jKe).describe("User-visible message to send."),
              reply_to: ys.Yj().trim().optional().describe("Optional. Id of an earlier message to reply to: an <incoming_message_id>, or the id an earlier SendMessage result returned. Omit to send a plain message.")
            }));
          var n;
          const o = t ? r : r.omit({
            reply_to: !0
          });
          return OY("SEND_MESSAGE", {
            name: "SendMessage",
            descriptionGenerator: () => "Send a message to the user. This is the only channel the user sees; ordinary assistant text is hidden thinking. Send only when there is something the user needs — a result, a blocker, a question. Many turns (e.g. an irrelevant notification) end without any message. When you do send the turn's final message, make it the last thing you do.",
            parameters: o,
            execute: async (e, t, r, n) => {
              const s = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const i = OKe(s, (0, ph.VI)(e.withName("sendMessageExecute")), !1).ctx;
                let a = "";
                for await (const e of r) a += e;
                const l = JY(a, o),
                  c = new vL.wl({
                    args: KKe({
                      message: l.message,
                      replyTo: l.reply_to
                    })
                  });
                return t.executeToolCall(i, VKe(c), n.toolCallId, async () => new vL.HU({
                  result: {
                    case: "success",
                    value: new vL.P7({
                      timestamp: BigInt(Date.now()),
                      messageId: n.toolCallId
                    })
                  }
                }), e => VKe(new vL.wl({
                  ...c,
                  result: e
                })));
              } catch (e) {
                s.error = e, s.hasError = !0;
              } finally {
                DKe(s);
              }
            },
            previewStreamingArgs: (e, r, n) => {
              let o = "",
                s = "",
                i = "",
                a = "";
              const l = new QEe({
                emitPartialTokens: !0,
                emitPartialValues: !0
              });
              return l.onValue = ({
                value: e,
                key: r,
                stack: n,
                partial: i
              }) => {
                1 === n.length && "string" == typeof e && ("message" === r ? o = e : t && "reply_to" === r && !0 !== i && (s = e.trim()));
              }, t => {
                try {
                  l.write(t);
                } catch {}
                0 === o.length || o === i && s === a || (i = o, a = s, r.emitPartialToolCall(e, n, VKe(new vL.wl({
                  args: KKe({
                    message: o,
                    replyTo: s
                  })
                }))));
              };
            },
            render: async (e, r, n) => {
              switch (r.result.case) {
                case "error":
                  return $c(`Failed to send the message to the user: ${r.result.value.error}`, !0);
                case "success":
                  {
                    const e = t ? r.result.value.messageId.trim() : "";
                    return $c(e.length > 0 ? `Message sent to user. (id: ${e})` : "Message sent to user.");
                  }
                case void 0:
                  return $c("Message sent to user.");
                default:
                  {
                    const e = r.result;
                    throw new Error(`Unhandled result case: ${String(e)}`);
                  }
              }
            },
            serializeError: e => VKe(new vL.wl({
              result: new vL.HU({
                result: {
                  case: "error",
                  value: new vL._M({
                    error: e instanceof Error ? e.message : "Unknown error"
                  })
                }
              })
            }))
          });
        },
        XKe = (e, t, r) => {
          const n = ys.Ik({
            agent_id: ys.Yj().min(1, "agent_id is required").describe("The agent_id returned by create-agent for the agent you want to message."),
            prompt: ys.Yj().min(1, "prompt is required").describe("The follow-up prompt to send to the agent"),
            responding_to_message_ids: ys.YO(ys.Yj()).min(1, "responding_to_message_ids must contain at least one message id").describe("Array of user message IDs this tool call is responding to. Usually this is the latest user message ID, but include older IDs for delayed actions or when a later message clarifies an earlier one. List multiple IDs when replying to multiple user messages."),
            attachments: cKe("agent")
          });
          return OY("SEND_TO_TASK", {
            name: "send-message-to-agent",
            descriptionGenerator: () => "Send a prompt to an existing asynchronous agent after it has completed. If the agent is still running, the request fails; wait for its completion before sending a follow-up.",
            parameters: n,
            execute: zY(n, async (n, o, s, i) => {
              const a = r.stateHandler?.getSubagentThreadId(s.agent_id),
                l = await fKe({
                  parentCtx: n,
                  stateHandler: r.stateHandler,
                  respondingToMessageIds: s.responding_to_message_ids,
                  preferredThreadId: a
                }),
                c = await yKe({
                  parentCtx: n,
                  interactionHandler: o,
                  meta: i,
                  taskArgs: {
                    description: `Follow up for agent ${s.agent_id}`,
                    prompt: s.prompt,
                    respondingToMessageIds: s.responding_to_message_ids,
                    resumeTaskId: s.agent_id,
                    attachments: s.attachments
                  },
                  parentModelInfo: t,
                  resourceAccessor: e,
                  options: r
                });
              if (void 0 !== r.stateHandler && "success" === c.result.case) {
                void 0 !== l.threadId && l.threadId.length > 0 && (await r.stateHandler.canonicalizePromptReferenceMatchThreads({
                  ctx: n,
                  matches: l.matches,
                  canonicalThreadId: l.threadId,
                  additionalThreadIds: void 0 !== a ? [a] : []
                })), r.stateHandler.setSubagentThreadId(s.agent_id, l.threadId);
                const e = gKe(c);
                void 0 !== e && e.length > 0 && e !== s.agent_id && r.stateHandler.setSubagentThreadId(e, l.threadId);
              }
              return c;
            }, uKe(new X.U4S())),
            render: async (e, t) => dKe({
              taskResult: t,
              action: "send"
            }),
            serializeError: e => uKe(new X.U4S({
              result: new X.$$B({
                result: {
                  case: "error",
                  value: new X.IkE({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          });
        };
      var QKe = function (e, t, r) {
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
        eZe = function (e) {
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
      const tZe = ys.Ik({
        message: ys.Yj().describe("The content to display to the user, exactly as written.")
      });
      function rZe(e) {
        return new X.Dm_({
          tool: {
            case: "sendToUserToolCall",
            value: e
          }
        });
      }
      var nZe = function (e, t, r) {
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
        oZe = function (e) {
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
      const sZe = ys.Ik({
          oldText: ys.Yj().describe("Exact text for one targeted replacement. It must be unique in the original file and must not overlap with any other edits[].oldText in the same call."),
          newText: ys.Yj().describe("Replacement text for this targeted edit.")
        }),
        iZe = ys.Ik({
          path: ys.Yj().describe("Path to the file to read (relative or absolute)"),
          offset: ys.ai().optional().describe("Line number to start reading from (1-indexed)"),
          limit: ys.ai().optional().describe("Maximum number of lines to read")
        }),
        aZe = ys.Ik({
          command: ys.Yj().describe("Bash command to execute"),
          timeout: ys.ai().optional().describe("Timeout in seconds (optional, no default timeout)")
        }),
        lZe = ys.Ik({
          path: ys.Yj().describe("Path to the file to edit (relative or absolute)"),
          edits: ys.YO(sZe).describe("One or more targeted replacements.")
        }),
        cZe = ys.Ik({
          path: ys.Yj().describe("Path to the file to write (relative or absolute)"),
          content: ys.Yj().describe("Content to write to the file")
        }),
        uZe = ys.Ik({
          pattern: ys.Yj().describe("Search pattern (regex or literal string)"),
          path: ys.Yj().optional().describe("Directory or file to search (default: current directory)"),
          glob: ys.Yj().optional().describe("Filter files by glob pattern, e.g. '*.ts' or '**/*.spec.ts'"),
          ignoreCase: ys.zM().optional().describe("Case-insensitive search (default: false)"),
          literal: ys.zM().optional().describe("Treat pattern as literal string instead of regex (default: false)"),
          context: ys.ai().optional().describe("Number of lines to show before and after each match (default: 0)"),
          limit: ys.ai().optional().describe("Maximum number of matches to return (default: 100)")
        }),
        dZe = ys.Ik({
          pattern: ys.Yj().describe("Glob pattern to match files, e.g. '*.ts', '**/*.json', or 'src/**/*.spec.ts'"),
          path: ys.Yj().optional().describe("Directory to search in (default: current directory)"),
          limit: ys.ai().optional().describe("Maximum number of results (default: 1000)")
        }),
        pZe = ys.Ik({
          path: ys.Yj().optional().describe("Directory to list (default: current directory)"),
          limit: ys.ai().optional().describe("Maximum number of entries to return (default: 500)")
        });
      function hZe(e) {
        return $c(function (e) {
          const t = e.result.value;
          if (null != t && "object" == typeof t) {
            if ("output" in t && "string" == typeof t.output) return t.output;
            if ("error" in t && "string" == typeof t.error) return t.error;
            if ("reason" in t && "string" == typeof t.reason) return t.reason;
          }
          return "Pi tool returned no result.";
        }(e), "error" === e.result.case);
      }
      async function mZe(e, t, r) {
        return hZe(t);
      }
      async function fZe(e, t, r) {
        return hZe(t);
      }
      async function gZe(e, t, r) {
        return hZe(t);
      }
      async function yZe(e, t, r) {
        return hZe(t);
      }
      async function vZe(e, t, r) {
        return hZe(t);
      }
      async function wZe(e, t, r) {
        return hZe(t);
      }
      async function bZe(e, t, r) {
        return hZe(t);
      }
      function _Ze(e) {
        return e instanceof Error ? e.message : "Unknown Pi tool error";
      }
      function SZe(e, t) {
        return new X.Dm_({
          tool: {
            case: e,
            value: t
          }
        });
      }
      function xZe(e) {
        const t = e.get(GW.T0F);
        return OY("PI_READ", {
          name: "pi_read",
          descriptionGenerator: () => "Read the contents of a file using pi-compatible semantics.",
          parameters: iZe,
          execute: zY(iZe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = nZe(s, (0, ph.VI)(e.withName("piReadExecute")), !1),
                a = new gP.tC({
                  path: aje(n.path),
                  offset: n.offset,
                  limit: n.limit
                });
              return await r.executeToolCall(i.ctx, SZe("piReadToolCall", new gP.oT({
                args: a
              })), o.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new gP.z1({
                      result: {
                        case: "success",
                        value: new gP.ni(e.result.value)
                      }
                    });
                  case "error":
                    return new gP.z1({
                      result: {
                        case: "error",
                        value: new gP.oS(e.result.value)
                      }
                    });
                  default:
                    throw new DY({
                      error: "Unknown Pi_read result",
                      clientVisibleErrorMessage: "Unknown Pi_read result",
                      modelVisibleErrorMessage: "Unknown Pi_read result"
                    });
                }
              }(await t.execute(e, new Vhe.cE(a), {
                execId: _Y(o.toolCallId),
                hookContextCollector: o.hookContextCollector
              })), e => SZe("piReadToolCall", new gP.oT({
                args: a,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              oZe(s);
            }
          }, SZe("piReadToolCall", new gP.oT())),
          render: mZe,
          serializeError: e => SZe("piReadToolCall", new gP.oT({
            result: {
              result: {
                case: "error",
                value: new gP.oS({
                  error: _Ze(e)
                })
              }
            }
          }))
        });
      }
      function kZe(e) {
        const t = e.get(GW.TZ);
        return OY("PI_BASH", {
          name: "pi_bash",
          descriptionGenerator: () => "Execute a bash command using pi-compatible output and timeout semantics.",
          parameters: aZe,
          execute: zY(aZe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = nZe(s, (0, ph.VI)(e.withName("piBashExecute")), !1),
                a = new eA.TI(n);
              return await r.executeToolCall(i.ctx, SZe("piBashToolCall", new eA.WJ({
                args: a
              })), o.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new eA.To({
                      result: {
                        case: "success",
                        value: new eA.XL(e.result.value)
                      }
                    });
                  case "error":
                    return new eA.To({
                      result: {
                        case: "error",
                        value: new eA.eC(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_bash result");
                }
              }(await t.execute(e, new Uhe.CU(a), {
                execId: _Y(o.toolCallId),
                hookContextCollector: o.hookContextCollector
              })), e => SZe("piBashToolCall", new eA.WJ({
                args: a,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              oZe(s);
            }
          }, SZe("piBashToolCall", new eA.WJ())),
          render: fZe,
          serializeError: e => SZe("piBashToolCall", new eA.WJ({
            result: {
              result: {
                case: "error",
                value: new eA.eC({
                  error: _Ze(e)
                })
              }
            }
          }))
        });
      }
      function TZe(e) {
        const t = e.get(GW.PiX);
        return OY("PI_EDIT", {
          name: "pi_edit",
          descriptionGenerator: () => "Edit a single file using pi-compatible exact text replacements.",
          parameters: lZe,
          execute: zY(lZe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = nZe(s, (0, ph.VI)(e.withName("piEditExecute")), !1),
                a = new gA.$V({
                  path: aje(n.path),
                  edits: n.edits.map(e => new gA.mR(e))
                });
              return await r.executeToolCall(i.ctx, SZe("piEditToolCall", new gA.EN({
                args: a
              })), o.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new gA.nX({
                      result: {
                        case: "success",
                        value: new gA.Bz(e.result.value)
                      }
                    });
                  case "error":
                    return new gA.nX({
                      result: {
                        case: "error",
                        value: new gA.uX(e.result.value)
                      }
                    });
                  case "rejected":
                    return new gA.nX({
                      result: {
                        case: "rejected",
                        value: new gA.AM(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_edit result");
                }
              }(await t.execute(e, new Bhe.yZ(a), {
                execId: _Y(o.toolCallId),
                hookContextCollector: o.hookContextCollector
              })), e => SZe("piEditToolCall", new gA.EN({
                args: a,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              oZe(s);
            }
          }, SZe("piEditToolCall", new gA.EN())),
          render: gZe,
          serializeError: e => SZe("piEditToolCall", new gA.EN({
            result: {
              result: {
                case: "error",
                value: new gA.uX({
                  error: _Ze(e)
                })
              }
            }
          }))
        });
      }
      function EZe(e) {
        const t = e.get(GW.ohZ);
        return OY("PI_WRITE", {
          name: "pi_write",
          descriptionGenerator: () => "Write content to a file using pi-compatible semantics.",
          parameters: cZe,
          execute: zY(cZe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = nZe(s, (0, ph.VI)(e.withName("piWriteExecute")), !1),
                a = new AP.w0({
                  path: aje(n.path),
                  content: n.content
                });
              return await r.executeToolCall(i.ctx, SZe("piWriteToolCall", new AP.xP({
                args: a
              })), o.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new AP.gY({
                      result: {
                        case: "success",
                        value: new AP.qb(e.result.value)
                      }
                    });
                  case "error":
                    return new AP.gY({
                      result: {
                        case: "error",
                        value: new AP.jE(e.result.value)
                      }
                    });
                  case "rejected":
                    return new AP.gY({
                      result: {
                        case: "rejected",
                        value: new AP.Fe(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_write result");
                }
              }(await t.execute(e, new Khe.VA(a), {
                execId: _Y(o.toolCallId),
                hookContextCollector: o.hookContextCollector
              })), e => SZe("piWriteToolCall", new AP.xP({
                args: a,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              oZe(s);
            }
          }, SZe("piWriteToolCall", new AP.xP())),
          render: yZe,
          serializeError: e => SZe("piWriteToolCall", new AP.xP({
            result: {
              result: {
                case: "error",
                value: new AP.jE({
                  error: _Ze(e)
                })
              }
            }
          }))
        });
      }
      function CZe(e) {
        const t = e.get(GW.Rdb);
        return OY("PI_GREP", {
          name: "pi_grep",
          descriptionGenerator: () => "Search file contents for a pattern using pi-compatible grep semantics.",
          parameters: uZe,
          execute: zY(uZe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = nZe(s, (0, ph.VI)(e.withName("piGrepExecute")), !1),
                a = new zA.NQ({
                  ...n,
                  path: n.path ? aje(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, SZe("piGrepToolCall", new zA.Os({
                args: a
              })), o.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new zA.xS({
                      result: {
                        case: "success",
                        value: new zA.N1(e.result.value)
                      }
                    });
                  case "error":
                    return new zA.xS({
                      result: {
                        case: "error",
                        value: new zA.AM(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_grep result");
                }
              }(await t.execute(e, new Ghe.gK(a), {
                execId: _Y(o.toolCallId),
                hookContextCollector: o.hookContextCollector
              })), e => SZe("piGrepToolCall", new zA.Os({
                args: a,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              oZe(s);
            }
          }, SZe("piGrepToolCall", new zA.Os())),
          render: vZe,
          serializeError: e => SZe("piGrepToolCall", new zA.Os({
            result: {
              result: {
                case: "error",
                value: new zA.AM({
                  error: _Ze(e)
                })
              }
            }
          }))
        });
      }
      function IZe(e) {
        const t = e.get(GW.ghi);
        return OY("PI_FIND", {
          name: "pi_find",
          descriptionGenerator: () => "Search for files by glob pattern using pi-compatible find semantics.",
          parameters: dZe,
          execute: zY(dZe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = nZe(s, (0, ph.VI)(e.withName("piFindExecute")), !1),
                a = new MA.YE({
                  ...n,
                  path: n.path ? aje(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, SZe("piFindToolCall", new MA.h1({
                args: a
              })), o.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new MA.k4({
                      result: {
                        case: "success",
                        value: new MA.mZ(e.result.value)
                      }
                    });
                  case "error":
                    return new MA.k4({
                      result: {
                        case: "error",
                        value: new MA.xD(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_find result");
                }
              }(await t.execute(e, new Whe.Vo(a), {
                execId: _Y(o.toolCallId),
                hookContextCollector: o.hookContextCollector
              })), e => SZe("piFindToolCall", new MA.h1({
                args: a,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              oZe(s);
            }
          }, SZe("piFindToolCall", new MA.h1())),
          render: wZe,
          serializeError: e => SZe("piFindToolCall", new MA.h1({
            result: {
              result: {
                case: "error",
                value: new MA.xD({
                  error: _Ze(e)
                })
              }
            }
          }))
        });
      }
      function AZe(e) {
        const t = e.get(GW.qNu);
        return OY("PI_LS", {
          name: "pi_ls",
          descriptionGenerator: () => "List directory contents using pi-compatible flat listing semantics.",
          parameters: pZe,
          execute: zY(pZe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = nZe(s, (0, ph.VI)(e.withName("piLsExecute")), !1),
                a = new nP.ag({
                  ...n,
                  path: n.path ? aje(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, SZe("piLsToolCall", new nP.Tf({
                args: a
              })), o.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new nP.G6({
                      result: {
                        case: "success",
                        value: new nP.e6(e.result.value)
                      }
                    });
                  case "error":
                    return new nP.G6({
                      result: {
                        case: "error",
                        value: new nP.XJ(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_ls result");
                }
              }(await t.execute(e, new Yhe.D8(a), {
                execId: _Y(o.toolCallId),
                hookContextCollector: o.hookContextCollector
              })), e => SZe("piLsToolCall", new nP.Tf({
                args: a,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              oZe(s);
            }
          }, SZe("piLsToolCall", new nP.Tf())),
          render: bZe,
          serializeError: e => SZe("piLsToolCall", new nP.Tf({
            result: {
              result: {
                case: "error",
                value: new nP.XJ({
                  error: _Ze(e)
                })
              }
            }
          }))
        });
      }
      const PZe = "Connect GitHub prompt shown to the user (interaction ";
      function MZe(e) {
        return void 0 !== function (e) {
          const t = (e ?? "").trim();
          if (!t.startsWith(PZe) || !t.endsWith(")")) return;
          const r = t.slice(53, t.length - 1).trim();
          return r.length > 0 ? r : void 0;
        }(e);
      }
      const RZe = {
        github: "GitHub",
        gitlab: "GitLab",
        bitbucket: "Bitbucket",
        azureDevops: "Azure DevOps"
      };
      function OZe(e) {
        return RZe[(e ?? "").split(":")[0] ?? ""] ?? "GitHub";
      }
      var DZe = function (e, t, r) {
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
        NZe = function (e) {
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
      function FZe(e) {
        return new X.Dm_({
          tool: {
            case: "connectScmToolCall",
            value: e
          }
        });
      }
      const LZe = ys.Yj().regex(/^[^\s/]+\/[^\s/]+$/, "Expected repository in 'owner/name' form").optional().describe("Optional repository in 'owner/name' form that the user wants connected. Provide it when the user named a specific repo so the connect flow can also prompt to install the app there."),
        UZe = ys.Ik({
          github_repo: LZe
        }),
        BZe = ys.Ik({
          provider: ys.k5(["github", "gitlab", "bitbucket", "azure_devops"]).optional().describe("Source control provider to connect. Defaults to github."),
          github_repo: LZe,
          instance_id: ys.Yj().optional().describe("GitHub Enterprise or self-hosted instance id. Prefer repo_url, whose host names the instance; pass this only with an id you were given."),
          repo_url: ys.Yj().optional().describe("URL of the repository the user wants changed, when you know it. Required for a repository that is not on github.com: its host decides the provider and the GitHub Enterprise or self-hosted instance."),
          reconnect: ys.zM().optional().describe("True when a worker start refusal says to reconnect the integration.")
        });