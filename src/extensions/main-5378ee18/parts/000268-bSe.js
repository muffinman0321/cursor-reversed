function bSe(e) {
        if (!fSe(e.storeDir) || !gSe(e.subagentId)) return;
        const t = !1 === e.includeCloudStoreMapping ? void 0 : vSe(e.storeDir),
          r = `Only if the detail is too much for a conversational reply, write it as a Markdown report under the \`internal/\` directory in the Project Agent Store at \`${e.storeDir}\`. Choose a concise, relevant, human-readable kebab-case filename that is unique within \`internal/\`, such as \`<relevant-name>.md\`. Assigned user-facing deliverables go under \`docs/\` and media under \`media/\` in this store — not under \`internal/\`.\n\nBegin every report with exactly this YAML frontmatter. This is model-authored attribution metadata, not authoritative or attested provenance:\n\n---\ncursor:\n  subagentId: "${e.subagentId}"\n---\n\nBefore writing, inspect and reuse the existing \`internal/\` structure. You may update an existing report only when its \`cursor\` frontmatter has a complete \`subagentId\` that exactly matches \`${e.subagentId}\`. Never overwrite or replace the frontmatter of a coordinator document, a report attributed to another subagent, or a document without matching report frontmatter. If relevant material is not owned by this subagent, create this subagent's uniquely named report and cross-link it instead of editing that material. Do not create a new folder for one file; introduce a descriptive subfolder only when several related documents justify it. Keep document and directory names human-readable.\n\nReply conversationally, like telling a teammate what happened. If you wrote a report, give a brief summary that cites its absolute path without duplicating its detail. Tell the parent coordinator about every created, renamed, or moved document and every directory-structure change.`;
        return void 0 === t ? r : `${r}\n\n${t}`;
      }
      function _Se() {
        return new Promise(e => {
          "function" == typeof setImmediate ? setImmediate(e) : setTimeout(e, 0);
        });
      }
      function SSe(e, t) {
        let r = 0;
        const n = [e];
        for (; n.length > 0;) {
          const e = n.pop();
          if (r++, r >= t) return t;
          if (Array.isArray(e)) for (const o of e) {
            if (r + n.length >= t) return t;
            n.push(o);
          } else if (null !== e && "object" == typeof e) for (const o of Object.keys(e)) {
            if (r + n.length >= t) return t;
            n.push(e[o]);
          }
        }
        return r;
      }
      function xSe(e, t, r) {
        let n = !1;
        Object.defineProperty(e, "toBinary", {
          configurable: !0,
          value: () => (n = !0, t)
        });
        try {
          const e = r();
          return n ? e : void 0;
        } finally {
          Reflect.deleteProperty(e, "toBinary");
        }
      }
      function kSe(e) {
        let t = 0;
        for (const r of e) t += r.byteLength;
        const r = new Uint8Array(t);
        let n = 0;
        for (const t of e) r.set(t, n), n += t.byteLength;
        return r;
      }
      function TSe(e) {
        return null !== e && "object" == typeof e;
      }
      async function ESe(e, t, r, n) {
        if (Array.isArray(e)) {
          const o = await async function (e, t, r) {
            const n = [];
            let o = [],
              s = 0;
            const i = async () => {
              0 !== o.length && (n.push(M.ListValue.fromJson(o).toBinary()), o = [], s = 0, await r.yieldToEventLoop());
            };
            for (const a of e) {
              const e = SSe(a, r.batchValues);
              if (e >= r.batchValues && TSe(a) && t < 8) {
                await i();
                const e = await ESe(a, t, r, e => new M.ListValue({
                  values: [e]
                }).toBinary());
                if (void 0 === e) return;
                n.push(e), await r.yieldToEventLoop();
              } else s + e > r.batchValues && (await i()), o.push(a), s += e;
            }
            return await i(), kSe(n);
          }(e, t + 1, r);
          if (void 0 === o) return;
          const s = new M.ListValue(),
            i = new M.Value({
              kind: {
                case: "listValue",
                value: s
              }
            });
          return xSe(s, o, () => n(i));
        }
        const o = await CSe(e, t + 1, r);
        if (void 0 === o) return;
        const s = new M.Struct(),
          i = new M.Value({
            kind: {
              case: "structValue",
              value: s
            }
          });
        return xSe(s, o, () => n(i));
      }
      async function CSe(e, t, r) {
        const n = [];
        let o = {},
          s = 0;
        const i = async () => {
          0 !== s && (n.push(M.Struct.fromJson(o).toBinary()), o = {}, s = 0, await r.yieldToEventLoop());
        };
        for (const a of Object.keys(e)) {
          const l = e[a],
            c = SSe(l, r.batchValues);
          if (c >= r.batchValues && TSe(l) && t < 8 && "__proto__" !== a) {
            await i();
            const e = await ESe(l, t, r, e => new M.Struct({
              fields: {
                [a]: e
              }
            }).toBinary());
            if (void 0 === e) return;
            n.push(e), await r.yieldToEventLoop();
          } else s + c > r.batchValues && (await i()), o[a] = l, s += c;
        }
        return await i(), kSe(n);
      }
      function ISe(e, t) {
        return t instanceof Uint8Array ? {
          __type: "Uint8Array",
          hex: it(t)
        } : "bigint" == typeof t ? t.toString() : t;
      }
      function ASe(e, t) {
        if (t && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex) {
          return at(t.hex);
        }
        return t;
      }
      let PSe = !1;
      const MSe = /^[0-9a-f]*$/;
      function RSe(e) {
        if (Array.isArray(e)) {
          for (let t = 0; t < e.length; t++) e[t] = RSe(e[t]);
          return e;
        }
        if (null !== e && "object" == typeof e) {
          const r = e;
          for (const e of Object.keys(r)) r[e] = RSe(r[e]);
          return null !== (t = e) && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex ? function (e) {
            const t = e.trim().toLowerCase();
            if (t.length % 2 != 0) throw new Error("Invalid hex string length");
            if (MSe.test(t)) try {
              const e = new Uint8Array(t.length / 2);
              return Buffer.from(e.buffer, e.byteOffset, e.byteLength).write(t, "hex"), e;
            } catch {}
            return at(t);
          }(e.hex) : e;
        }
        var t;
        return e;
      }
      function OSe(e) {
        return PSe ? function (e) {
          const t = JSON.parse(e);
          return e.includes('"__type":"Uint8Array"') ? RSe(t) : t;
        }(e) : JSON.parse(e, ASe);
      }
      function DSe(e) {
        return JSON.stringify(e, ISe);
      }
      const NSe = new class {
        serialize(e) {
          return nt.serialize(DSe(e));
        }
        deserialize(e) {
          return OSe(nt.deserialize(e));
        }
        getBlobType() {
          return {
            kind: "json"
          };
        }
      }();
      class FSe {
        constructor(e) {
          this.privacyMode = e;
        }
        serialize(e) {
          const t = Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED);
          return nt.serialize(DSe(t));
        }
        deserialize(e) {
          return Or(OSe(nt.deserialize(e)), this.privacyMode);
        }
        getBlobType() {
          return {
            kind: "json"
          };
        }
      }
      function LSe(e) {
        return new FSe(e);
      }
      class USe {
        constructor(e, t, r, n) {
          this.protoType = e, this.toRedacted = t, this.fromRedacted = r, this.privacyMode = n;
        }
        serialize(e) {
          return this.fromRedacted(e, Zt.UNSAFE_ALWAYS_ALLOWED).toBinary();
        }
        deserialize(e) {
          const t = this.protoType.fromBinary(e);
          return this.toRedacted(t, this.privacyMode);
        }
        getBlobType() {
          return {
            kind: "proto",
            typeName: this.protoType.typeName
          };
        }
      }
      function BSe(e, t, r, n) {
        return new USe(e, t, r, n);
      }
      class $Se {
        constructor(e, t) {
          this.minValues = t, this.protoSerde = new USe(X.kJk, Bj, qj, e);
        }
        serialize(e) {
          return this.protoSerde.serialize(e);
        }
        async serializeAsync(e) {
          const t = function (e, t) {
            const r = e.message;
            if ("toolCall" !== r.case) return;
            const n = r.value;
            if ("mcpToolCall" !== n.tool.case) return;
            const o = n.tool.value,
              s = o.result;
            if (void 0 === s || "success" !== s.result.case) return;
            const i = s.result.value,
              a = i.structuredContent;
            if (void 0 === a || SSe(a, t) < t) return;
            return {
              structuredContent: a,
              rest: {
                ...e,
                message: {
                  case: "toolCall",
                  value: {
                    ...n,
                    tool: {
                      case: "mcpToolCall",
                      value: {
                        ...o,
                        result: {
                          ...s,
                          result: {
                            case: "success",
                            value: {
                              ...i,
                              structuredContent: void 0
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            };
          }(e, this.minValues);
          if (void 0 === t) return this.serialize(e);
          const r = qj(t.rest, Zt.UNSAFE_ALWAYS_ALLOWED),
            n = function (e) {
              const t = e.message;
              if ("toolCall" !== t.case || "mcpToolCall" !== t.value.tool.case) return;
              const r = t.value.tool.value.result?.result;
              return "success" === r?.case ? r.value : void 0;
            }(r);
          if (void 0 === n) return this.serialize(e);
          const o = new M.Struct();
          n.structuredContent = o;
          const s = await function (e, t) {
            return CSe(e, 0, t);
          }(t.structuredContent, {
            batchValues: 5e3,
            yieldToEventLoop: _Se
          });
          return (void 0 === s ? void 0 : xSe(o, s, () => r.toBinary())) ?? this.serialize(e);
        }
        deserialize(e) {
          return this.protoSerde.deserialize(e);
        }
        getBlobType() {
          return this.protoSerde.getBlobType();
        }
      }
      function qSe(e, t) {
        return void 0 === t ? new USe(X.kJk, Bj, qj, e) : new $Se(e, t.minValues);
      }
      new ot(X.j97), new ot(Qe.kW), new ot(X.rq$), new ot(X.RGk), new ot(X.kJk);
      const jSe = new ot(X.Y9z),
        JSe = new ot(X.cmU);
      new ot(X.KRq), new ot(X.Anz), new ot(X.ThX), new ot(X.oIR), new ot(X.qKL), new ot(X.Mzv);
      function zSe(e) {
        const t = e?.trim();
        return void 0 !== t && t.length > 0 ? t : void 0;
      }
      function HSe(e) {
        switch (e) {
          case X.lq6.SUCCESS:
          case X.lq6.ERROR:
          case X.lq6.ABORTED:
            return !0;
          case X.lq6.UNSPECIFIED:
          case X.lq6.RUNNING:
          case X.lq6.BACKGROUNDED:
            return !1;
          default:
            return e;
        }
      }
      function WSe(e) {
        if (e.kind === X.aZc.SUBAGENT && e.reason !== q.U6.TASK_PROGRESS && e.reason !== q.U6.WORKER_MESSAGE) return zSe(e.toolCallId);
      }
      function GSe(e) {
        const {
            completion: t,
            existingRun: r,
            persistedSubagentState: n,
            omitDetail: o = !1
          } = e,
          s = WSe(t);
        if (void 0 === s) return;
        if (void 0 !== r && HSe(r.status) && void 0 !== t.completedAtMs && void 0 !== r.completedTimestampMs && t.completedAtMs < r.completedTimestampMs) return;
        const i = zSe(t.subagentId) ?? zSe(t.taskId),
          a = void 0 !== n?.environment && n.environment !== q.dU.UNSPECIFIED ? n.environment : void 0,
          l = void 0 !== r?.environment && r.environment !== q.dU.UNSPECIFIED ? r.environment : void 0,
          c = t.reason !== q.U6.UNSPECIFIED ? t.reason : r?.completionReason,
          u = t.status !== X.uHL.UNSPECIFIED ? function (e) {
            switch (e) {
              case X.uHL.SUCCESS:
                return X.lq6.SUCCESS;
              case X.uHL.ERROR:
                return X.lq6.ERROR;
              case X.uHL.ABORTED:
                return X.lq6.ABORTED;
              case X.uHL.UNSPECIFIED:
                return X.lq6.UNSPECIFIED;
              default:
                return e;
            }
          }(t.status) : r?.status ?? X.lq6.UNSPECIFIED;
        return new X.ayE({
          parentToolCallId: s,
          subagentId: i,
          environment: a ?? l ?? q.dU.UNSPECIFIED,
          status: u,
          title: zSe(t.title) ?? r?.title,
          detail: o ? void 0 : zSe(t.detail) ?? r?.detail,
          transcriptPath: zSe(n?.cloudSubagent?.transcriptPath) ?? r?.transcriptPath,
          outputPath: zSe(t.outputPath) ?? r?.outputPath,
          completedTimestampMs: t.completedAtMs ?? r?.completedTimestampMs ?? BigInt(Date.now()),
          completionReason: c
        });
      }
      const YSe = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
        VSe = "[A-Za-z0-9]{7}",
        KSe = "<user_message_id>",
        ZSe = "</user_message_id>",
        XSe = new RegExp(`^${VSe}$`),
        QSe = new RegExp(`^${KSe}\\s*(${VSe})\\s*${ZSe}\\n?`),
        exe = new RegExp(`^${KSe}\\s*message_id=(${VSe})\\s*${ZSe}\\n?`);
      function txe(e) {
        const t = e?.trim();
        if (void 0 !== t && t.length > 0) return function (e) {
          const t = (0, Ah.createHash)("sha256").update(e).digest();
          let r = "";
          for (let e = 0; e < 7; e++) r += YSe[t[e] % 62];
          return r;
        }(t);
        let r = "";
        for (let e = 0; e < 7; e++) r += YSe[(0, Ah.randomInt)(0, 62)];
        return r;
      }
      function rxe(e) {
        return XSe.test(e);
      }
      function nxe(e) {
        const t = e.trim();
        if (0 === t.length) return "";
        const r = t.lastIndexOf("_");
        if (r < 0) return t;
        const n = t.slice(r + 1);
        if (n.length >= 7) {
          const e = n.slice(0, 7);
          if (rxe(e)) return e;
        }
        return t;
      }
      function oxe(e) {
        const t = QSe.exec(e) ?? exe.exec(e);
        if (null !== t) return {
          id: t[1],
          strippedText: e.slice(t[0].length)
        };
      }
      const sxe = `<${KV} source="${hK}">`;
      function ixe(e, t) {
        return void 0 !== e && !0 === t?.(e);
      }
      function axe(e) {
        const t = e.forkedContext ? `${e.forkedContext}\n` : "",
          r = e.eagerEditingNote ?? "";
        return ixe(e.sender, e.frameMessageSender) ? `${t}${r}${n = e.sender, o = e.text, [sxe, "<message>", `from: ${bme(n.displayName)}`, `agent_id: ${bme(n.id)}`, `text: ${bme(o)}`, "</message>", `</${KV}>`].join("\n")}` : pK({
          role: "user",
          content: e.text
        }) ? e.text : `${t}<user_query>\n${r}${e.text}\n</user_query>`;
        var n, o;
      }
      function lxe(e) {
        const t = e.lastIndexOf(sxe);
        return -1 === t ? void 0 : e.slice(t).trim();
      }
      function cxe(e) {
        return `category:${e}`;
      }
      function uxe(e) {
        return 2 === e?.schemaVersion ? e.nodes : void 0;
      }
      function dxe(e) {
        const t = e.tokenDetails;
        void 0 !== t?.promptContextUsageTree && void 0 === uxe(t.promptContextUsageTree) && (t.promptContextUsageTree = void 0);
        for (const t of Object.values(e.subagentStates)) void 0 !== t.conversationState && dxe(t.conversationState);
      }
      var pxe,
        hxe,
        mxe,
        fxe = function (e, t, r) {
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
        gxe = function (e) {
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
        }),
        yxe = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        };
      function vxe(e) {
        return "idle_timer" === e.triggerReason;
      }
      const wxe = (0, dt.h)("@anysphere/agent:state"),
        bxe = new TextDecoder(),
        _xe = "<system_reminder>\nEarlier turns were produced by a different AI model. It may have called tools that are no longer available to you. Call only the tools currently defined for you, using your current schemas, and follow your own response style rather than imitating the prior model's behavior.\n</system_reminder>";
      function Sxe(e) {
        return Txe("incoming_message_id", e);
      }
      const xxe = {
        isSimulatedMsg: void 0,
        simulatedMsgReason: void 0
      };
      function kxe(e) {
        return {
          isSimulatedMsg: e.isSimulatedMsg,
          simulatedMsgReason: e.simulatedMsgReason
        };
      }
      function Txe(e, t) {
        const r = t?.trim();
        if (void 0 !== r && 0 !== r.length && !function (e) {
          for (let t = 0; t < e.length; t += 1) {
            const r = e.charCodeAt(t);
            if (r < 32 && 9 !== r && 10 !== r && 13 !== r) return !0;
          }
          return !1;
        }(r)) return `<${e}>${bme(r)}</${e}>`;
      }
      const Exe = (0, et.v5)("agent.ttft.createTurn.stateSnapshotMs", {
          description: "Time for computeNewStructure + serialize + getBlobId at the start of createAgentTurn",
          labelNames: ["overlap"]
        }),
        Cxe = (0, et.v5)("agent.ttft.createTurn.snapshotJoinWaitMs", {
          description: "Time the overlap treatment waits for the pre-turn snapshot after selected-context processing"
        }),
        Ixe = (0, et.v5)("agent.ttft.createTurn.overlapSavedMs", {
          description: "Wall-clock pre-turn snapshot time hidden by concurrent turn preparation in the overlap treatment"
        }),
        Axe = (0, et.Pu)("agent.dynamic_tools.offload_reminder_injected", {
          description: "Turns whose prompt received the dynamic-tools offload system reminder",
          labelNames: ["named", "user.is_dev"]
        }),
        Pxe = (0, et.v5)("agent.ttft.createTurn.userMessageBlobMs", {
          description: "Time to serialize, hash, and persist the user message blob at the end of createAgentTurn"
        }),
        Mxe = (0, et.v5)("agent.dynamic_tool_count.scan_turns", {
          description: "Turns inspected looking for the previous recorded dynamic tool count.",
          labelNames: ["outcome"]
        });
      function Rxe(e) {
        return "text" === e.type;
      }
      function Oxe(e) {
        const t = e?.trim();
        return void 0 !== t && t.length > 0 ? t : void 0;
      }
      function Dxe(e) {
        if (null != e) return "string" == typeof e ? e : e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
      }
      function Nxe(e, t) {
        void 0 === t.name ? delete e.name : e.name = t.name, void 0 === t.initDescription ? delete e.initDescription : e.initDescription = t.initDescription;
      }
      function Fxe(e) {
        return {
          history: (e.history ?? []).map(e => new X.NH9({
            step: Dxe(e.step) ?? "",
            messageIndex: e.messageIndex
          })),
          finalSummary: Oxe(Dxe(e.finalSummary)),
          completedSubtitle: Oxe(Dxe(e.completedSubtitle))
        };
      }
      function Lxe(e) {
        return Oxe(e.threadId);
      }
      function Uxe(e) {
        return Lxe(e) ?? Oxe(e.promptReferenceId) ?? Oxe(e.messageId);
      }
      function Bxe(e, t) {
        return {
          ...e,
          threadId: t
        };
      }
      function $xe(e, t, r, n) {
        const o = function (e) {
            if (0 === e.length) return !1;
            const t = e[0];
            return !!Rxe(t) && void 0 !== oxe(t.text);
          }(n),
          s = o && n.length > 0 && Rxe(n[0]) ? oxe(n[0].text) : void 0,
          i = void 0 !== t && t.length > 0;
        let a = i ? t : s?.id;
        const l = e && !i && !o;
        return l && void 0 === a && (a = txe(r)), {
          hasStructuredPromptReferenceId: i,
          promptReferenceId: a,
          shouldIncludePromptReferenceIdTag: l
        };
      }
      const qxe = (0, et.v5)("agent.conversation_state.restore.duration_ms", {
          description: "Wall time for fromConversationStateStructure (KV blob loads + handle setup).",
          labelNames: ["crossed_large_threshold"]
        }),
        jxe = (0, et.v5)("agent.conversation_state.restore.root_prompt_message_count", {
          description: "Count of root prompt message blobs loaded (one getBlob per persisted message).",
          labelNames: ["crossed_large_threshold"]
        }),
        Jxe = (0, et.v5)("agent.conversation_state.restore.turn_reference_count", {
          description: "Count of lazy turn references in persisted state (not materialized here).",
          labelNames: ["crossed_large_threshold"]
        }),
        zxe = (0, et.v5)("agent.conversation_state.restore.file_state_path_count", {
          description: "Number of paths in file_states_v2.",
          labelNames: ["crossed_large_threshold"]
        }),
        Hxe = (0, et.v5)("agent.conversation_state.restore.total_restored_bytes", {
          description: "Bytes eagerly loaded during restore (root prompt blobs).",
          labelNames: ["crossed_large_threshold"]
        }),
        Wxe = (0, et.v5)("agent.conversation_state.restore.phase_ms", {
          description: "Wall time for each phase of fromConversationStateStructure (root prompt blob loads, file-state wiring, subagent state refs, other setup). Sum ≈ restore.duration_ms.",
          labelNames: ["phase", "crossed_large_threshold"]
        }),
        Gxe = (0, et.v5)("agent.conversation_state.restore.blob_fetch_concurrency", {
          description: "Effective max concurrent blob reads for this restore (agent_state_restore_config.blob_fetch_concurrency after schema validation; the 32 fallback means the console value was absent or failed to parse)."
        }),
        Yxe = (0, et.Pu)("agent.conversation_state.compute.root_prompt_mode", {
          description: "Counts whether computeNewStructure rebuilt root prompt blobs or reused a persisted prefix.",
          labelNames: ["mode"]
        }),
        Vxe = (0, et.Pu)("agent.conversation_state.ask_question_settlement", {
          description: "Delivered ask_question answers by whether their open `async` step was rewritten, had already settled, or was not found within the search bounds.",
          labelNames: ["outcome"]
        });
      function Kxe(e, t) {
        return `<timestamp>${function (e, t) {
          const r = t ?? new Date();
          try {
            const t = new Intl.DateTimeFormat("en-US", {
                timeZone: e || void 0,
                weekday: "long",
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
                hour12: !0
              }).format(r),
              n = new Intl.DateTimeFormat("en-US", {
                timeZone: e || void 0,
                timeZoneName: "shortOffset"
              }).formatToParts(r).find(e => "timeZoneName" === e.type);
            return `${t} (${(n?.value ?? "UTC").replace("GMT", "UTC")})`;
          } catch {
            return r.toISOString();
          }
        }(e, t)}</timestamp>\n`;
      }
      function Zxe(e) {
        try {
          return new Intl.DateTimeFormat("en-US", {
            timeZone: e
          }), !0;
        } catch {
          return !1;
        }
      }
      function Xxe(e, t) {
        const r = new Date(Number(e)),
          n = new Intl.DateTimeFormat("en-CA", {
            timeZone: Zxe(t) ? t : "UTC",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
          }).formatToParts(r),
          o = {};
        for (const e of n) "literal" !== e.type && (o[e.type] = e.value);
        const s = o.year,
          i = o.month,
          a = o.day;
        if (!s || !i || !a) throw new Error(`Failed to build local date for timestamp ${e.toString()} in timezone ${t}`);
        return `${s}-${i}-${a}`;
      }
      const Qxe = new WeakMap(),
        eke = new WeakMap(),
        tke = new WeakMap();
      function rke(e, t) {
        return {
          shellCommand: BSe(X.oIR, Lz, Uz, e),
          shellOutput: BSe(X.qKL, Bz, $z, e),
          userMessage: BSe(X.RGk, Cz, Iz, e),
          conversationStep: qSe(e, t),
          conversationSummary: BSe(X.KRq, Gz, Yz, e),
          conversationSummaryArchive: BSe(X.Anz, Vz, Kz, e),
          conversationPlan: BSe(X.ThX, qz, jz, e),
          todoItem: BSe(Qe.kW, aS, lS, e),
          subagentPersistedState: BSe(X.aK_, mH, fH, e),
          coreMessage: LSe(e)
        };
      }
      function nke(e, t) {
        return void 0 !== t ? new Ft(nt, e, t) : void 0;
      }
      function oke(e) {
        switch (e) {
          case $X.IDE:
          case $X.CLI:
          case $X.BACKGROUND:
          case $X.BUGBOT:
            return e;
          default:
            return;
        }
      }
      function ske(e) {
        return e.map(e => ({
          repoPath: e.path,
          branchName: e.branchName
        }));
      }
      function ike(e, t, r) {
        const n = function (e, t) {
          if (0 === e.length || 0 === t.length) return [];
          const r = new Map(e.map(e => [e.repoPath, e.branchName])),
            n = [];
          for (const e of t) {
            const t = r.get(e.repoPath);
            void 0 !== t && t !== e.branchName && n.push({
              repoPath: e.repoPath,
              from: t,
              to: e.branchName
            });
          }
          return n;
        }(e, ske(t));
        if (0 === n.length) return "";
        if (!r) return function (e) {
          return 0 === e.length ? "" : `<system_reminder>\nThe active branch changed since the last turn:\n${e.map(e => `${e.repoPath} changed from ${e.from} to ${e.to}.`).join("\n")}\nAssume these branch changes were intentional and use the new branch state as the current working context.\n</system_reminder>`;
        }(n);
        const o = new Map(t.map(e => [e.path, e])),
          s = [];
        let i = !1;
        for (const e of n) {
          let t = `${e.repoPath}: changed from "${e.from}" to "${e.to}".`;
          const r = o.get(e.repoPath);
          !0 === r?.previousBranchIsAncestor && (t += " The previous branch is an ancestor of the current HEAD.", i = !0), s.push(t);
        }
        const a = i ? "Prior edits should be present on the current branch." : "Use the current branch as the working context.";
        return `<system_reminder>\nThe active git branch changed since the last turn:\n${s.join("\n")}\n${a}\n</system_reminder>`;
      }
      class ake extends Nt {
        constructor(e, t, r, n = void 0) {
          super(), this.blobStore = e, this.serdes = t, this.turnStructure = r, this.blobId = n, this.dirty = !1, this.mutations = 0, this.shellCommand = new Lt(t.shellCommand, e, this.turnStructure.shellCommand), this.shellOutput = new Lt(t.shellOutput, e, this.turnStructure.shellOutput);
        }
        serialize() {
          return JSe.serialize(new X.cmU({
            turn: {
              case: "shellConversationTurn",
              value: this.turnStructure
            }
          }));
        }
        markDirty() {
          this.dirty = !0, this.mutations += 1;
        }
        async writeToBlobStore(e) {
          if (!this.dirty && void 0 !== this.blobId) return this.blobId;
          const t = this.mutations,
            r = await this.shellCommand.writeToBlobStore(e),
            n = await this.shellOutput.writeToBlobStore(e),
            o = new X.sk_({
              shellCommand: new Uint8Array(r),
              shellOutput: new Uint8Array(n)
            }),
            s = JSe.serialize(new X.cmU({
              turn: {
                case: "shellConversationTurn",
                value: o
              }
            })),
            i = await ut(s);
          return void 0 !== this.blobId && vK(this.blobId, i) ? (this.mutations === t && (this.dirty = !1), this.blobId) : (Pt(this.blobStore)?.({
            blobId: i,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ConversationTurnStructure"
            }
          }), await this.blobStore.setBlob(e, i, s), this.mutations === t && (this.turnStructure = o, this.blobId = i, this.dirty = !1), i);
        }
        recordShellOutput(e) {
          this.shellOutput.set(e), this.markDirty();
        }
      }