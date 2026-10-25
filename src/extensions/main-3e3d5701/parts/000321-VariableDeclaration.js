const ZPe = (e = {}) => {
          const t = !0 === e.replyTo,
            r = (n = !0 === e.workerFileLinks, ys.Ik({
              message: ys.Yj().trim().min(1, "Message must be non-empty").max(1e5, "Message must be at most 100000 characters").superRefine(n ? YPe : GPe).describe("User-visible message to send."),
              reply_to: ys.Yj().trim().optional().describe("Optional. Id of an earlier message to reply to: an <incoming_message_id>, or the id an earlier SendMessage result returned. Omit to send a plain message.")
            }));
          var n;
          const s = t ? r : r.omit({
            reply_to: !0
          });
          return Vz("SEND_MESSAGE", {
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
                const i = BPe(o, (0, Ju.VI)(e.withName("sendMessageExecute")), !1).ctx;
                let a = "";
                for await (const e of r) a += e;
                const c = oW(a, s),
                  l = new KO.wl({
                    args: XPe({
                      message: c.message,
                      replyTo: c.reply_to
                    })
                  });
                return t.executeToolCall(i, QPe(l), n.toolCallId, async () => new KO.HU({
                  result: {
                    case: "success",
                    value: new KO.P7({
                      timestamp: BigInt(Date.now()),
                      messageId: n.toolCallId
                    })
                  }
                }), e => QPe(new KO.wl({
                  ...l,
                  result: e
                })));
              } catch (e) {
                o.error = e, o.hasError = !0;
              } finally {
                DPe(o);
              }
            },
            previewStreamingArgs: (e, r, n) => {
              let s = "",
                o = "",
                i = "",
                a = "";
              const c = new $oe({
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
                0 === s.length || s === i && o === a || (i = s, a = o, r.emitPartialToolCall(e, n, QPe(new KO.wl({
                  args: XPe({
                    message: s,
                    replyTo: o
                  })
                }))));
              };
            },
            render: async (e, r, n) => {
              switch (r.result.case) {
                case "error":
                  return sc(`Failed to send the message to the user: ${r.result.value.error}`, !0);
                case "success":
                  {
                    const e = t ? r.result.value.messageId.trim() : "";
                    return sc(e.length > 0 ? `Message sent to user. (id: ${e})` : "Message sent to user.");
                  }
                case void 0:
                  return sc("Message sent to user.");
                default:
                  {
                    const e = r.result;
                    throw new Error(`Unhandled result case: ${String(e)}`);
                  }
              }
            },
            serializeError: e => QPe(new KO.wl({
              result: new KO.HU({
                result: {
                  case: "error",
                  value: new KO._M({
                    error: e instanceof Error ? e.message : "Unknown error"
                  })
                }
              })
            }))
          });
        },
        eAe = (e, t, r) => {
          const n = ys.Ik({
            agent_id: ys.Yj().min(1, "agent_id is required").describe("The agent_id returned by create-agent for the agent you want to message."),
            prompt: ys.Yj().min(1, "prompt is required").describe("The follow-up prompt to send to the agent"),
            responding_to_message_ids: ys.YO(ys.Yj()).min(1, "responding_to_message_ids must contain at least one message id").describe("Array of user message IDs this tool call is responding to. Usually this is the latest user message ID, but include older IDs for delayed actions or when a later message clarifies an earlier one. List multiple IDs when replying to multiple user messages."),
            attachments: dPe("agent")
          });
          return Vz("SEND_TO_TASK", {
            name: "send-message-to-agent",
            descriptionGenerator: () => "Send a prompt to an existing asynchronous agent after it has completed. If the agent is still running, the request fails; wait for its completion before sending a follow-up.",
            parameters: n,
            execute: iW(n, async (n, s, o, i) => {
              const a = r.stateHandler?.getSubagentThreadId(o.agent_id),
                c = await yPe({
                  parentCtx: n,
                  stateHandler: r.stateHandler,
                  respondingToMessageIds: o.responding_to_message_ids,
                  preferredThreadId: a
                }),
                l = await vPe({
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
                const e = wPe(l);
                void 0 !== e && e.length > 0 && e !== o.agent_id && r.stateHandler.setSubagentThreadId(e, c.threadId);
              }
              return l;
            }, pPe(new L.U4S())),
            render: async (e, t) => mPe({
              taskResult: t,
              action: "send"
            }),
            serializeError: e => pPe(new L.U4S({
              result: new L.$$B({
                result: {
                  case: "error",
                  value: new L.IkE({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          });
        };
      var tAe = function (e, t, r) {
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
        rAe = function (e) {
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
      const nAe = ys.Ik({
        message: ys.Yj().describe("The content to display to the user, exactly as written.")
      });
      function sAe(e) {
        return new L.Dm_({
          tool: {
            case: "sendToUserToolCall",
            value: e
          }
        });
      }
      var oAe = r(83407),
        iAe = r(98837),
        aAe = r(83426),
        cAe = r(71125),
        lAe = r(53996),
        uAe = r(39857),
        dAe = r(43464),
        pAe = function (e, t, r) {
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
        mAe = function (e) {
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
      const hAe = ys.Ik({
          oldText: ys.Yj().describe("Exact text for one targeted replacement. It must be unique in the original file and must not overlap with any other edits[].oldText in the same call."),
          newText: ys.Yj().describe("Replacement text for this targeted edit.")
        }),
        fAe = ys.Ik({
          path: ys.Yj().describe("Path to the file to read (relative or absolute)"),
          offset: ys.ai().optional().describe("Line number to start reading from (1-indexed)"),
          limit: ys.ai().optional().describe("Maximum number of lines to read")
        }),
        gAe = ys.Ik({
          command: ys.Yj().describe("Bash command to execute"),
          timeout: ys.ai().optional().describe("Timeout in seconds (optional, no default timeout)")
        }),
        yAe = ys.Ik({
          path: ys.Yj().describe("Path to the file to edit (relative or absolute)"),
          edits: ys.YO(hAe).describe("One or more targeted replacements.")
        }),
        wAe = ys.Ik({
          path: ys.Yj().describe("Path to the file to write (relative or absolute)"),
          content: ys.Yj().describe("Content to write to the file")
        }),
        vAe = ys.Ik({
          pattern: ys.Yj().describe("Search pattern (regex or literal string)"),
          path: ys.Yj().optional().describe("Directory or file to search (default: current directory)"),
          glob: ys.Yj().optional().describe("Filter files by glob pattern, e.g. '*.ts' or '**/*.spec.ts'"),
          ignoreCase: ys.zM().optional().describe("Case-insensitive search (default: false)"),
          literal: ys.zM().optional().describe("Treat pattern as literal string instead of regex (default: false)"),
          context: ys.ai().optional().describe("Number of lines to show before and after each match (default: 0)"),
          limit: ys.ai().optional().describe("Maximum number of matches to return (default: 100)")
        }),
        _Ae = ys.Ik({
          pattern: ys.Yj().describe("Glob pattern to match files, e.g. '*.ts', '**/*.json', or 'src/**/*.spec.ts'"),
          path: ys.Yj().optional().describe("Directory to search in (default: current directory)"),
          limit: ys.ai().optional().describe("Maximum number of results (default: 1000)")
        }),
        bAe = ys.Ik({
          path: ys.Yj().optional().describe("Directory to list (default: current directory)"),
          limit: ys.ai().optional().describe("Maximum number of entries to return (default: 500)")
        });
      function SAe(e) {
        return sc(function (e) {
          const t = e.result.value;
          if (null != t && "object" == typeof t) {
            if ("output" in t && "string" == typeof t.output) return t.output;
            if ("error" in t && "string" == typeof t.error) return t.error;
            if ("reason" in t && "string" == typeof t.reason) return t.reason;
          }
          return "Pi tool returned no result.";
        }(e), "error" === e.result.case);
      }
      async function kAe(e, t, r) {
        return SAe(t);
      }
      async function xAe(e, t, r) {
        return SAe(t);
      }
      async function EAe(e, t, r) {
        return SAe(t);
      }
      async function IAe(e, t, r) {
        return SAe(t);
      }
      async function TAe(e, t, r) {
        return SAe(t);
      }
      async function CAe(e, t, r) {
        return SAe(t);
      }
      async function PAe(e, t, r) {
        return SAe(t);
      }
      function AAe(e) {
        return e instanceof Error ? e.message : "Unknown Pi tool error";
      }
      function RAe(e, t) {
        return new L.Dm_({
          tool: {
            case: e,
            value: t
          }
        });
      }
      function MAe(e) {
        const t = e.get(DG.T0F);
        return Vz("PI_READ", {
          name: "pi_read",
          descriptionGenerator: () => "Read the contents of a file using pi-compatible semantics.",
          parameters: fAe,
          execute: iW(fAe, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = pAe(o, (0, Ju.VI)(e.withName("piReadExecute")), !1),
                a = new UT.tC({
                  path: ibe(n.path),
                  offset: n.offset,
                  limit: n.limit
                });
              return await r.executeToolCall(i.ctx, RAe("piReadToolCall", new UT.oT({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new UT.z1({
                      result: {
                        case: "success",
                        value: new UT.ni(e.result.value)
                      }
                    });
                  case "error":
                    return new UT.z1({
                      result: {
                        case: "error",
                        value: new UT.oS(e.result.value)
                      }
                    });
                  default:
                    throw new Yz({
                      error: "Unknown Pi_read result",
                      clientVisibleErrorMessage: "Unknown Pi_read result",
                      modelVisibleErrorMessage: "Unknown Pi_read result"
                    });
                }
              }(await t.execute(e, new uAe.cE(a), {
                execId: qz(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => RAe("piReadToolCall", new UT.oT({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              mAe(o);
            }
          }, RAe("piReadToolCall", new UT.oT())),
          render: kAe,
          serializeError: e => RAe("piReadToolCall", new UT.oT({
            result: {
              result: {
                case: "error",
                value: new UT.oS({
                  error: AAe(e)
                })
              }
            }
          }))
        });
      }
      function JAe(e) {
        const t = e.get(DG.TZ);
        return Vz("PI_BASH", {
          name: "pi_bash",
          descriptionGenerator: () => "Execute a bash command using pi-compatible output and timeout semantics.",
          parameters: gAe,
          execute: iW(gAe, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = pAe(o, (0, Ju.VI)(e.withName("piBashExecute")), !1),
                a = new xI.TI(n);
              return await r.executeToolCall(i.ctx, RAe("piBashToolCall", new xI.WJ({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new xI.To({
                      result: {
                        case: "success",
                        value: new xI.XL(e.result.value)
                      }
                    });
                  case "error":
                    return new xI.To({
                      result: {
                        case: "error",
                        value: new xI.eC(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_bash result");
                }
              }(await t.execute(e, new oAe.CU(a), {
                execId: qz(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => RAe("piBashToolCall", new xI.WJ({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              mAe(o);
            }
          }, RAe("piBashToolCall", new xI.WJ())),
          render: xAe,
          serializeError: e => RAe("piBashToolCall", new xI.WJ({
            result: {
              result: {
                case: "error",
                value: new xI.eC({
                  error: AAe(e)
                })
              }
            }
          }))
        });
      }
      function OAe(e) {
        const t = e.get(DG.PiX);
        return Vz("PI_EDIT", {
          name: "pi_edit",
          descriptionGenerator: () => "Edit a single file using pi-compatible exact text replacements.",
          parameters: yAe,
          execute: iW(yAe, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = pAe(o, (0, Ju.VI)(e.withName("piEditExecute")), !1),
                a = new UI.$V({
                  path: ibe(n.path),
                  edits: n.edits.map(e => new UI.mR(e))
                });
              return await r.executeToolCall(i.ctx, RAe("piEditToolCall", new UI.EN({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new UI.nX({
                      result: {
                        case: "success",
                        value: new UI.Bz(e.result.value)
                      }
                    });
                  case "error":
                    return new UI.nX({
                      result: {
                        case: "error",
                        value: new UI.uX(e.result.value)
                      }
                    });
                  case "rejected":
                    return new UI.nX({
                      result: {
                        case: "rejected",
                        value: new UI.AM(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_edit result");
                }
              }(await t.execute(e, new iAe.yZ(a), {
                execId: qz(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => RAe("piEditToolCall", new UI.EN({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              mAe(o);
            }
          }, RAe("piEditToolCall", new UI.EN())),
          render: EAe,
          serializeError: e => RAe("piEditToolCall", new UI.EN({
            result: {
              result: {
                case: "error",
                value: new UI.uX({
                  error: AAe(e)
                })
              }
            }
          }))
        });
      }
      function BAe(e) {
        const t = e.get(DG.ohZ);
        return Vz("PI_WRITE", {
          name: "pi_write",
          descriptionGenerator: () => "Write content to a file using pi-compatible semantics.",
          parameters: wAe,
          execute: iW(wAe, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = pAe(o, (0, Ju.VI)(e.withName("piWriteExecute")), !1),
                a = new ZT.w0({
                  path: ibe(n.path),
                  content: n.content
                });
              return await r.executeToolCall(i.ctx, RAe("piWriteToolCall", new ZT.xP({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new ZT.gY({
                      result: {
                        case: "success",
                        value: new ZT.qb(e.result.value)
                      }
                    });
                  case "error":
                    return new ZT.gY({
                      result: {
                        case: "error",
                        value: new ZT.jE(e.result.value)
                      }
                    });
                  case "rejected":
                    return new ZT.gY({
                      result: {
                        case: "rejected",
                        value: new ZT.Fe(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_write result");
                }
              }(await t.execute(e, new dAe.VA(a), {
                execId: qz(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => RAe("piWriteToolCall", new ZT.xP({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              mAe(o);
            }
          }, RAe("piWriteToolCall", new ZT.xP())),
          render: IAe,
          serializeError: e => RAe("piWriteToolCall", new ZT.xP({
            result: {
              result: {
                case: "error",
                value: new ZT.jE({
                  error: AAe(e)
                })
              }
            }
          }))
        });
      }
      function DAe(e) {
        const t = e.get(DG.Rdb);
        return Vz("PI_GREP", {
          name: "pi_grep",
          descriptionGenerator: () => "Search file contents for a pattern using pi-compatible grep semantics.",
          parameters: vAe,
          execute: iW(vAe, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = pAe(o, (0, Ju.VI)(e.withName("piGrepExecute")), !1),
                a = new hT.NQ({
                  ...n,
                  path: n.path ? ibe(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, RAe("piGrepToolCall", new hT.Os({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new hT.xS({
                      result: {
                        case: "success",
                        value: new hT.N1(e.result.value)
                      }
                    });
                  case "error":
                    return new hT.xS({
                      result: {
                        case: "error",
                        value: new hT.AM(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_grep result");
                }
              }(await t.execute(e, new cAe.gK(a), {
                execId: qz(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => RAe("piGrepToolCall", new hT.Os({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              mAe(o);
            }
          }, RAe("piGrepToolCall", new hT.Os())),
          render: TAe,
          serializeError: e => RAe("piGrepToolCall", new hT.Os({
            result: {
              result: {
                case: "error",
                value: new hT.AM({
                  error: AAe(e)
                })
              }
            }
          }))
        });
      }
      function qAe(e) {
        const t = e.get(DG.ghi);
        return Vz("PI_FIND", {
          name: "pi_find",
          descriptionGenerator: () => "Search for files by glob pattern using pi-compatible find semantics.",
          parameters: _Ae,
          execute: iW(_Ae, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = pAe(o, (0, Ju.VI)(e.withName("piFindExecute")), !1),
                a = new tT.YE({
                  ...n,
                  path: n.path ? ibe(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, RAe("piFindToolCall", new tT.h1({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new tT.k4({
                      result: {
                        case: "success",
                        value: new tT.mZ(e.result.value)
                      }
                    });
                  case "error":
                    return new tT.k4({
                      result: {
                        case: "error",
                        value: new tT.xD(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_find result");
                }
              }(await t.execute(e, new aAe.Vo(a), {
                execId: qz(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => RAe("piFindToolCall", new tT.h1({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              mAe(o);
            }
          }, RAe("piFindToolCall", new tT.h1())),
          render: CAe,
          serializeError: e => RAe("piFindToolCall", new tT.h1({
            result: {
              result: {
                case: "error",
                value: new tT.xD({
                  error: AAe(e)
                })
              }
            }
          }))
        });
      }
      function NAe(e) {
        const t = e.get(DG.qNu);
        return Vz("PI_LS", {
          name: "pi_ls",
          descriptionGenerator: () => "List directory contents using pi-compatible flat listing semantics.",
          parameters: bAe,
          execute: iW(bAe, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = pAe(o, (0, Ju.VI)(e.withName("piLsExecute")), !1),
                a = new TT.ag({
                  ...n,
                  path: n.path ? ibe(n.path) : void 0
                });
              return await r.executeToolCall(i.ctx, RAe("piLsToolCall", new TT.Tf({
                args: a
              })), s.toolCallId, async e => function (e) {
                switch (e.result.case) {
                  case "success":
                    return new TT.G6({
                      result: {
                        case: "success",
                        value: new TT.e6(e.result.value)
                      }
                    });
                  case "error":
                    return new TT.G6({
                      result: {
                        case: "error",
                        value: new TT.XJ(e.result.value)
                      }
                    });
                  default:
                    throw new Error("Unknown Pi_ls result");
                }
              }(await t.execute(e, new lAe.D8(a), {
                execId: qz(s.toolCallId),
                hookContextCollector: s.hookContextCollector
              })), e => RAe("piLsToolCall", new TT.Tf({
                args: a,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              mAe(o);
            }
          }, RAe("piLsToolCall", new TT.Tf())),
          render: PAe,
          serializeError: e => RAe("piLsToolCall", new TT.Tf({
            result: {
              result: {
                case: "error",
                value: new TT.XJ({
                  error: AAe(e)
                })
              }
            }
          }))
        });
      }
      const FAe = "Connect GitHub prompt shown to the user (interaction ";
      function UAe(e) {
        return void 0 !== function (e) {
          const t = (e ?? "").trim();
          if (!t.startsWith(FAe) || !t.endsWith(")")) return;
          const r = t.slice(53, t.length - 1).trim();
          return r.length > 0 ? r : void 0;
        }(e);
      }
      const LAe = {
        github: "GitHub",
        gitlab: "GitLab",
        bitbucket: "Bitbucket",
        azureDevops: "Azure DevOps"
      };
      function $Ae(e) {
        return LAe[(e ?? "").split(":")[0] ?? ""] ?? "GitHub";
      }
      var jAe = function (e, t, r) {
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
        GAe = function (e) {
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
      function zAe(e) {
        return new L.Dm_({
          tool: {
            case: "connectScmToolCall",
            value: e
          }
        });
      }
      const WAe = ys.Yj().regex(/^[^\s/]+\/[^\s/]+$/, "Expected repository in 'owner/name' form").optional().describe("Optional repository in 'owner/name' form that the user wants connected. Provide it when the user named a specific repo so the connect flow can also prompt to install the app there."),
        HAe = ys.Ik({
          github_repo: WAe
        }),
        KAe = ys.Ik({
          provider: ys.k5(["github", "gitlab", "bitbucket", "azure_devops"]).optional().describe("Source control provider to connect. Defaults to github."),
          github_repo: WAe,
          instance_id: ys.Yj().optional().describe("GitHub Enterprise or self-hosted instance id. Prefer repo_url, whose host names the instance; pass this only with an id you were given."),
          repo_url: ys.Yj().optional().describe("URL of the repository the user wants changed, when you know it. Required for a repository that is not on github.com: its host decides the provider and the GitHub Enterprise or self-hosted instance."),
          reconnect: ys.zM().optional().describe("True when a worker start refusal says to reconnect the integration.")
        });