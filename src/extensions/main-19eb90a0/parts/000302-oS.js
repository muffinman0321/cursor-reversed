function oS(e) {
        if (!eS(e.storeDir) || !tS(e.subagentId)) return;
        const t = !1 === e.includeCloudStoreMapping ? void 0 : nS(e.storeDir),
          r = `Only if the detail is too much for a conversational reply, write it as a Markdown report under the \`internal/\` directory in the Project Agent Store at \`${e.storeDir}\`. Choose a concise, relevant, human-readable kebab-case filename that is unique within \`internal/\`, such as \`<relevant-name>.md\`. Assigned user-facing deliverables go under \`docs/\` and media under \`media/\` in this store — not under \`internal/\`.\n\nBegin every report with exactly this YAML frontmatter. This is model-authored attribution metadata, not authoritative or attested provenance:\n\n---\ncursor:\n  subagentId: "${e.subagentId}"\n---\n\nBefore writing, inspect and reuse the existing \`internal/\` structure. You may update an existing report only when its \`cursor\` frontmatter has a complete \`subagentId\` that exactly matches \`${e.subagentId}\`. Never overwrite or replace the frontmatter of a coordinator document, a report attributed to another subagent, or a document without matching report frontmatter. If relevant material is not owned by this subagent, create this subagent's uniquely named report and cross-link it instead of editing that material. Do not create a new folder for one file; introduce a descriptive subfolder only when several related documents justify it. Keep document and directory names human-readable.\n\nReply conversationally, like telling a teammate what happened. If you wrote a report, give a brief summary that cites its absolute path without duplicating its detail. Tell the parent coordinator about every created, renamed, or moved document and every directory-structure change.`;
        return void 0 === t ? r : `${r}\n\n${t}`;
      }
      function iS() {
        return new Promise(e => {
          "function" == typeof setImmediate ? setImmediate(e) : setTimeout(e, 0);
        });
      }
      function aS(e, t) {
        let r = 0;
        const n = [e];
        for (; n.length > 0;) {
          const e = n.pop();
          if (r++, r >= t) return t;
          if (Array.isArray(e)) for (const s of e) {
            if (r + n.length >= t) return t;
            n.push(s);
          } else if (null !== e && "object" == typeof e) for (const s of Object.keys(e)) {
            if (r + n.length >= t) return t;
            n.push(e[s]);
          }
        }
        return r;
      }
      function cS(e, t, r) {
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
      function lS(e) {
        let t = 0;
        for (const r of e) t += r.byteLength;
        const r = new Uint8Array(t);
        let n = 0;
        for (const t of e) r.set(t, n), n += t.byteLength;
        return r;
      }
      function uS(e) {
        return null !== e && "object" == typeof e;
      }
      async function dS(e, t, r, n) {
        if (Array.isArray(e)) {
          const s = await async function (e, t, r) {
            const n = [];
            let s = [],
              o = 0;
            const i = async () => {
              0 !== s.length && (n.push(St.ListValue.fromJson(s).toBinary()), s = [], o = 0, await r.yieldToEventLoop());
            };
            for (const a of e) {
              const e = aS(a, r.batchValues);
              if (e >= r.batchValues && uS(a) && t < 8) {
                await i();
                const e = await dS(a, t, r, e => new St.ListValue({
                  values: [e]
                }).toBinary());
                if (void 0 === e) return;
                n.push(e), await r.yieldToEventLoop();
              } else o + e > r.batchValues && (await i()), s.push(a), o += e;
            }
            return await i(), lS(n);
          }(e, t + 1, r);
          if (void 0 === s) return;
          const o = new St.ListValue(),
            i = new St.Value({
              kind: {
                case: "listValue",
                value: o
              }
            });
          return cS(o, s, () => n(i));
        }
        const s = await pS(e, t + 1, r);
        if (void 0 === s) return;
        const o = new St.Struct(),
          i = new St.Value({
            kind: {
              case: "structValue",
              value: o
            }
          });
        return cS(o, s, () => n(i));
      }
      async function pS(e, t, r) {
        const n = [];
        let s = {},
          o = 0;
        const i = async () => {
          0 !== o && (n.push(St.Struct.fromJson(s).toBinary()), s = {}, o = 0, await r.yieldToEventLoop());
        };
        for (const a of Object.keys(e)) {
          const c = e[a],
            l = aS(c, r.batchValues);
          if (l >= r.batchValues && uS(c) && t < 8 && "__proto__" !== a) {
            await i();
            const e = await dS(c, t, r, e => new St.Struct({
              fields: {
                [a]: e
              }
            }).toBinary());
            if (void 0 === e) return;
            n.push(e), await r.yieldToEventLoop();
          } else o + l > r.batchValues && (await i()), s[a] = c, o += l;
        }
        return await i(), lS(n);
      }
      function mS(e, t) {
        return t instanceof Uint8Array ? {
          __type: "Uint8Array",
          hex: (0, a.nj)(t)
        } : "bigint" == typeof t ? t.toString() : t;
      }
      function hS(e, t) {
        if (t && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex) {
          const e = t;
          return (0, a.aD)(e.hex);
        }
        return t;
      }
      let fS = !1;
      const gS = /^[0-9a-f]*$/;
      function yS(e) {
        if (Array.isArray(e)) {
          for (let t = 0; t < e.length; t++) e[t] = yS(e[t]);
          return e;
        }
        if (null !== e && "object" == typeof e) {
          const r = e;
          for (const e of Object.keys(r)) r[e] = yS(r[e]);
          return null !== (t = e) && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex ? function (e) {
            const t = e.trim().toLowerCase();
            if (t.length % 2 != 0) throw new Error("Invalid hex string length");
            if (gS.test(t)) try {
              const e = new Uint8Array(t.length / 2);
              return Buffer.from(e.buffer, e.byteOffset, e.byteLength).write(t, "hex"), e;
            } catch {}
            return (0, a.aD)(t);
          }(e.hex) : e;
        }
        var t;
        return e;
      }
      function wS(e) {
        return fS ? function (e) {
          const t = JSON.parse(e);
          return e.includes('"__type":"Uint8Array"') ? yS(t) : t;
        }(e) : JSON.parse(e, hS);
      }
      function vS(e) {
        return JSON.stringify(e, mS);
      }
      const _S = new class {
        serialize(e) {
          return a.bO.serialize(vS(e));
        }
        deserialize(e) {
          return wS(a.bO.deserialize(e));
        }
        getBlobType() {
          return {
            kind: "json"
          };
        }
      }();
      class bS {
        constructor(e) {
          this.privacyMode = e;
        }
        serialize(e) {
          const t = (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED);
          return a.bO.serialize(vS(t));
        }
        deserialize(e) {
          const t = wS(a.bO.deserialize(e));
          return (0, g.uT)(t, this.privacyMode);
        }
        getBlobType() {
          return {
            kind: "json"
          };
        }
      }
      function SS(e) {
        return new bS(e);
      }
      class kS {
        constructor(e, t, r, n) {
          this.protoType = e, this.toRedacted = t, this.fromRedacted = r, this.privacyMode = n;
        }
        serialize(e) {
          return this.fromRedacted(e, g.P$.UNSAFE_ALWAYS_ALLOWED).toBinary();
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
      function IS(e, t, r, n) {
        return new kS(e, t, r, n);
      }
      class xS {
        constructor(e, t) {
          this.minValues = t, this.protoSerde = new kS(ts.kJk, Ze.F0p, Ze.A5s, e);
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
            const s = n.tool.value,
              o = s.result;
            if (void 0 === o || "success" !== o.result.case) return;
            const i = o.result.value,
              a = i.structuredContent;
            if (void 0 === a || aS(a, t) < t) return;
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
                        ...s,
                        result: {
                          ...o,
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
          const r = (0, Ze.A5s)(t.rest, g.P$.UNSAFE_ALWAYS_ALLOWED),
            n = function (e) {
              const t = e.message;
              if ("toolCall" !== t.case || "mcpToolCall" !== t.value.tool.case) return;
              const r = t.value.tool.value.result?.result;
              return "success" === r?.case ? r.value : void 0;
            }(r);
          if (void 0 === n) return this.serialize(e);
          const s = new St.Struct();
          n.structuredContent = s;
          const o = await (i = t.structuredContent, a = {
            batchValues: 5e3,
            yieldToEventLoop: iS
          }, pS(i, 0, a));
          var i, a;
          return (void 0 === o ? void 0 : cS(s, o, () => r.toBinary())) ?? this.serialize(e);
        }
        deserialize(e) {
          return this.protoSerde.deserialize(e);
        }
        getBlobType() {
          return this.protoSerde.getBlobType();
        }
      }
      function ES(e, t) {
        return void 0 === t ? new kS(ts.kJk, Ze.F0p, Ze.A5s, e) : new xS(e, t.minValues);
      }
      new a.cm(ts.j97), new a.cm(is.kW), new a.cm(ts.rq$), new a.cm(ts.RGk), new a.cm(ts.kJk);
      const CS = new a.cm(ts.Y9z),
        TS = new a.cm(ts.cmU);
      new a.cm(ts.KRq), new a.cm(ts.Anz), new a.cm(ts.ThX), new a.cm(ts.oIR), new a.cm(ts.qKL), new a.cm(ts.Mzv);
      function PS(e) {
        const t = e?.trim();
        return void 0 !== t && t.length > 0 ? t : void 0;
      }
      function AS(e) {
        switch (e) {
          case ts.lq6.SUCCESS:
          case ts.lq6.ERROR:
          case ts.lq6.ABORTED:
            return !0;
          case ts.lq6.UNSPECIFIED:
          case ts.lq6.RUNNING:
          case ts.lq6.BACKGROUNDED:
            return !1;
          default:
            return e;
        }
      }
      function JS(e) {
        if (e.kind === ts.aZc.SUBAGENT && e.reason !== ns.U6.TASK_PROGRESS && e.reason !== ns.U6.WORKER_MESSAGE) return PS(e.toolCallId);
      }
      function RS(e) {
        const {
            completion: t,
            existingRun: r,
            persistedSubagentState: n,
            omitDetail: s = !1
          } = e,
          o = JS(t);
        if (void 0 === o) return;
        if (void 0 !== r && AS(r.status) && void 0 !== t.completedAtMs && void 0 !== r.completedTimestampMs && t.completedAtMs < r.completedTimestampMs) return;
        const i = PS(t.subagentId) ?? PS(t.taskId),
          a = void 0 !== n?.environment && n.environment !== ns.dU.UNSPECIFIED ? n.environment : void 0,
          c = void 0 !== r?.environment && r.environment !== ns.dU.UNSPECIFIED ? r.environment : void 0,
          l = t.reason !== ns.U6.UNSPECIFIED ? t.reason : r?.completionReason,
          u = t.status !== ts.uHL.UNSPECIFIED ? function (e) {
            switch (e) {
              case ts.uHL.SUCCESS:
                return ts.lq6.SUCCESS;
              case ts.uHL.ERROR:
                return ts.lq6.ERROR;
              case ts.uHL.ABORTED:
                return ts.lq6.ABORTED;
              case ts.uHL.UNSPECIFIED:
                return ts.lq6.UNSPECIFIED;
              default:
                return e;
            }
          }(t.status) : r?.status ?? ts.lq6.UNSPECIFIED;
        return new ts.ayE({
          parentToolCallId: o,
          subagentId: i,
          environment: a ?? c ?? ns.dU.UNSPECIFIED,
          status: u,
          title: PS(t.title) ?? r?.title,
          detail: s ? void 0 : PS(t.detail) ?? r?.detail,
          transcriptPath: PS(n?.cloudSubagent?.transcriptPath) ?? r?.transcriptPath,
          outputPath: PS(t.outputPath) ?? r?.outputPath,
          completedTimestampMs: t.completedAtMs ?? r?.completedTimestampMs ?? BigInt(Date.now()),
          completionReason: l
        });
      }
      const BS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
        MS = "[A-Za-z0-9]{7}",
        qS = "<user_message_id>",
        OS = "</user_message_id>",
        DS = new RegExp(`^${MS}$`),
        NS = new RegExp(`^${qS}\\s*(${MS})\\s*${OS}\\n?`),
        US = new RegExp(`^${qS}\\s*message_id=(${MS})\\s*${OS}\\n?`);
      function FS(e) {
        const t = e?.trim();
        if (void 0 !== t && t.length > 0) return function (e) {
          const t = (0, J.createHash)("sha256").update(e).digest();
          let r = "";
          for (let e = 0; e < 7; e++) r += BS[t[e] % 62];
          return r;
        }(t);
        let r = "";
        for (let e = 0; e < 7; e++) r += BS[(0, J.randomInt)(0, 62)];
        return r;
      }
      function $S(e) {
        return DS.test(e);
      }
      function LS(e) {
        const t = e.trim();
        if (0 === t.length) return "";
        const r = t.lastIndexOf("_");
        if (r < 0) return t;
        const n = t.slice(r + 1);
        if (n.length >= 7) {
          const e = n.slice(0, 7);
          if ($S(e)) return e;
        }
        return t;
      }
      function jS(e) {
        const t = NS.exec(e) ?? US.exec(e);
        if (null !== t) return {
          id: t[1],
          strippedText: e.slice(t[0].length)
        };
      }
      const GS = `<${Vn} source="${hs}">`;
      function zS(e, t) {
        return void 0 !== e && !0 === t?.(e);
      }
      function HS(e) {
        const t = e.forkedContext ? `${e.forkedContext}\n` : "",
          r = e.eagerEditingNote ?? "";
        return zS(e.sender, e.frameMessageSender) ? `${t}${r}${n = e.sender, s = e.text, [GS, "<message>", `from: ${Km(n.displayName)}`, `agent_id: ${Km(n.id)}`, `text: ${Km(s)}`, "</message>", `</${Vn}>`].join("\n")}` : ms({
          role: "user",
          content: e.text
        }) ? e.text : `${t}<user_query>\n${r}${e.text}\n</user_query>`;
        var n, s;
      }
      function WS(e) {
        const t = e.lastIndexOf(GS);
        return -1 === t ? void 0 : e.slice(t).trim();
      }
      function KS(e) {
        return `category:${e}`;
      }
      function VS(e) {
        return 2 === e?.schemaVersion ? e.nodes : void 0;
      }
      function YS(e) {
        const t = e.tokenDetails;
        void 0 !== t?.promptContextUsageTree && void 0 === VS(t.promptContextUsageTree) && (t.promptContextUsageTree = void 0);
        for (const t of Object.values(e.subagentStates)) void 0 !== t.conversationState && YS(t.conversationState);
      }
      var ZS,
        QS,
        XS,
        ek = function (e, t, r) {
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
        tk = function (e) {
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
        }),
        rk = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        };
      function nk(e) {
        return "idle_timer" === e.triggerReason;
      }
      const sk = (0, u.h)("@anysphere/agent:state"),
        ok = new TextDecoder(),
        ik = "<system_reminder>\nEarlier turns were produced by a different AI model. It may have called tools that are no longer available to you. Call only the tools currently defined for you, using your current schemas, and follow your own response style rather than imitating the prior model's behavior.\n</system_reminder>";
      function ak(e) {
        return uk("incoming_message_id", e);
      }
      const ck = {
        isSimulatedMsg: void 0,
        simulatedMsgReason: void 0
      };
      function lk(e) {
        return {
          isSimulatedMsg: e.isSimulatedMsg,
          simulatedMsgReason: e.simulatedMsgReason
        };
      }
      function uk(e, t) {
        const r = t?.trim();
        if (void 0 !== r && 0 !== r.length && !function (e) {
          for (let t = 0; t < e.length; t += 1) {
            const r = e.charCodeAt(t);
            if (r < 32 && 9 !== r && 10 !== r && 13 !== r) return !0;
          }
          return !1;
        }(r)) return `<${e}>${Km(r)}</${e}>`;
      }
      const dk = (0, p.v5)("agent.ttft.createTurn.stateSnapshotMs", {
          description: "Time for computeNewStructure + serialize + getBlobId at the start of createAgentTurn",
          labelNames: ["overlap"]
        }),
        pk = (0, p.v5)("agent.ttft.createTurn.snapshotJoinWaitMs", {
          description: "Time the overlap treatment waits for the pre-turn snapshot after selected-context processing"
        }),
        mk = (0, p.v5)("agent.ttft.createTurn.overlapSavedMs", {
          description: "Wall-clock pre-turn snapshot time hidden by concurrent turn preparation in the overlap treatment"
        }),
        hk = (0, p.Pu)("agent.dynamic_tools.offload_reminder_injected", {
          description: "Turns whose prompt received the dynamic-tools offload system reminder",
          labelNames: ["named", "user.is_dev"]
        }),
        fk = (0, p.v5)("agent.ttft.createTurn.userMessageBlobMs", {
          description: "Time to serialize, hash, and persist the user message blob at the end of createAgentTurn"
        }),
        gk = (0, p.v5)("agent.dynamic_tool_count.scan_turns", {
          description: "Turns inspected looking for the previous recorded dynamic tool count.",
          labelNames: ["outcome"]
        });
      function yk(e) {
        return "text" === e.type;
      }
      function wk(e) {
        const t = e?.trim();
        return void 0 !== t && t.length > 0 ? t : void 0;
      }
      function vk(e) {
        if (null != e) return "string" == typeof e ? e : e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED);
      }
      function _k(e, t) {
        void 0 === t.name ? delete e.name : e.name = t.name, void 0 === t.initDescription ? delete e.initDescription : e.initDescription = t.initDescription;
      }
      function bk(e) {
        return {
          history: (e.history ?? []).map(e => new ts.NH9({
            step: vk(e.step) ?? "",
            messageIndex: e.messageIndex
          })),
          finalSummary: wk(vk(e.finalSummary)),
          completedSubtitle: wk(vk(e.completedSubtitle))
        };
      }
      function Sk(e) {
        return wk(e.threadId);
      }
      function kk(e) {
        return Sk(e) ?? wk(e.promptReferenceId) ?? wk(e.messageId);
      }
      function Ik(e, t) {
        return {
          ...e,
          threadId: t
        };
      }
      function xk(e, t, r, n) {
        const s = function (e) {
            if (0 === e.length) return !1;
            const t = e[0];
            return !!yk(t) && void 0 !== jS(t.text);
          }(n),
          o = s && n.length > 0 && yk(n[0]) ? jS(n[0].text) : void 0,
          i = void 0 !== t && t.length > 0;
        let a = i ? t : o?.id;
        const c = e && !i && !s;
        return c && void 0 === a && (a = FS(r)), {
          hasStructuredPromptReferenceId: i,
          promptReferenceId: a,
          shouldIncludePromptReferenceIdTag: c
        };
      }
      const Ek = (0, p.v5)("agent.conversation_state.restore.duration_ms", {
          description: "Wall time for fromConversationStateStructure (KV blob loads + handle setup).",
          labelNames: ["crossed_large_threshold"]
        }),
        Ck = (0, p.v5)("agent.conversation_state.restore.root_prompt_message_count", {
          description: "Count of root prompt message blobs loaded (one getBlob per persisted message).",
          labelNames: ["crossed_large_threshold"]
        }),
        Tk = (0, p.v5)("agent.conversation_state.restore.turn_reference_count", {
          description: "Count of lazy turn references in persisted state (not materialized here).",
          labelNames: ["crossed_large_threshold"]
        }),
        Pk = (0, p.v5)("agent.conversation_state.restore.file_state_path_count", {
          description: "Number of paths in file_states_v2.",
          labelNames: ["crossed_large_threshold"]
        }),
        Ak = (0, p.v5)("agent.conversation_state.restore.total_restored_bytes", {
          description: "Bytes eagerly loaded during restore (root prompt blobs).",
          labelNames: ["crossed_large_threshold"]
        }),
        Jk = (0, p.v5)("agent.conversation_state.restore.phase_ms", {
          description: "Wall time for each phase of fromConversationStateStructure (root prompt blob loads, file-state wiring, subagent state refs, other setup). Sum ≈ restore.duration_ms.",
          labelNames: ["phase", "crossed_large_threshold"]
        }),
        Rk = (0, p.v5)("agent.conversation_state.restore.blob_fetch_concurrency", {
          description: "Effective max concurrent blob reads for this restore (agent_state_restore_config.blob_fetch_concurrency after schema validation; the 32 fallback means the console value was absent or failed to parse)."
        }),
        Bk = (0, p.Pu)("agent.conversation_state.compute.root_prompt_mode", {
          description: "Counts whether computeNewStructure rebuilt root prompt blobs or reused a persisted prefix.",
          labelNames: ["mode"]
        }),
        Mk = (0, p.Pu)("agent.conversation_state.ask_question_settlement", {
          description: "Delivered ask_question answers by whether their open `async` step was rewritten, had already settled, or was not found within the search bounds.",
          labelNames: ["outcome"]
        });
      function qk(e, t) {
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
      function Ok(e) {
        try {
          return new Intl.DateTimeFormat("en-US", {
            timeZone: e
          }), !0;
        } catch {
          return !1;
        }
      }
      function Dk(e, t) {
        const r = new Date(Number(e)),
          n = new Intl.DateTimeFormat("en-CA", {
            timeZone: Ok(t) ? t : "UTC",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
          }).formatToParts(r),
          s = {};
        for (const e of n) "literal" !== e.type && (s[e.type] = e.value);
        const o = s.year,
          i = s.month,
          a = s.day;
        if (!o || !i || !a) throw new Error(`Failed to build local date for timestamp ${e.toString()} in timezone ${t}`);
        return `${o}-${i}-${a}`;
      }
      const Nk = new WeakMap(),
        Uk = new WeakMap(),
        Fk = new WeakMap();
      function $k(e, t) {
        return {
          shellCommand: IS(ts.oIR, Ze.fYR, Ze.On2, e),
          shellOutput: IS(ts.qKL, Ze.x36, Ze.c3T, e),
          userMessage: IS(ts.RGk, Ze.S$T, Ze.Pj2, e),
          conversationStep: ES(e, t),
          conversationSummary: IS(ts.KRq, Ze.LHk, Ze.MM7, e),
          conversationSummaryArchive: IS(ts.Anz, Ze.DjL, Ze.gnL, e),
          conversationPlan: IS(ts.ThX, Ze.qek, Ze.xUl, e),
          todoItem: IS(is.kW, Ze.dFU, Ze.oaR, e),
          subagentPersistedState: IS(ts.aK_, Ze.TnL, Ze.iQl, e),
          coreMessage: SS(e)
        };
      }
      function Lk(e, t) {
        return void 0 !== t ? new a.aq(a.bO, e, t) : void 0;
      }
      function jk(e) {
        switch (e) {
          case yi.IDE:
          case yi.CLI:
          case yi.BACKGROUND:
          case yi.BUGBOT:
            return e;
          default:
            return;
        }
      }
      function Gk(e) {
        return e.map(e => ({
          repoPath: e.path,
          branchName: e.branchName
        }));
      }
      function zk(e, t, r) {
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
        }(e, Gk(t));
        if (0 === n.length) return "";
        if (!r) return function (e) {
          return 0 === e.length ? "" : `<system_reminder>\nThe active branch changed since the last turn:\n${e.map(e => `${e.repoPath} changed from ${e.from} to ${e.to}.`).join("\n")}\nAssume these branch changes were intentional and use the new branch state as the current working context.\n</system_reminder>`;
        }(n);
        const s = new Map(t.map(e => [e.path, e])),
          o = [];
        let i = !1;
        for (const e of n) {
          let t = `${e.repoPath}: changed from "${e.from}" to "${e.to}".`;
          const r = s.get(e.repoPath);
          !0 === r?.previousBranchIsAncestor && (t += " The previous branch is an ancestor of the current HEAD.", i = !0), o.push(t);
        }
        const a = i ? "Prior edits should be present on the current branch." : "Use the current branch as the working context.";
        return `<system_reminder>\nThe active git branch changed since the last turn:\n${o.join("\n")}\n${a}\n</system_reminder>`;
      }
      class Hk extends a.iE {
        constructor(e, t, r, n = void 0) {
          super(), this.blobStore = e, this.serdes = t, this.turnStructure = r, this.blobId = n, this.dirty = !1, this.mutations = 0, this.shellCommand = new a.wf(t.shellCommand, e, this.turnStructure.shellCommand), this.shellOutput = new a.wf(t.shellOutput, e, this.turnStructure.shellOutput);
        }
        serialize() {
          return TS.serialize(new ts.cmU({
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
            s = new ts.sk_({
              shellCommand: new Uint8Array(r),
              shellOutput: new Uint8Array(n)
            }),
            o = TS.serialize(new ts.cmU({
              turn: {
                case: "shellConversationTurn",
                value: s
              }
            })),
            i = await (0, a.Bk)(o);
          return void 0 !== this.blobId && vs(this.blobId, i) ? (this.mutations === t && (this.dirty = !1), this.blobId) : ((0, a.Yy)(this.blobStore)?.({
            blobId: i,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ConversationTurnStructure"
            }
          }), await this.blobStore.setBlob(e, i, o), this.mutations === t && (this.turnStructure = s, this.blobId = i, this.dirty = !1), i);
        }
        recordShellOutput(e) {
          this.shellOutput.set(e), this.markDirty();
        }
      }