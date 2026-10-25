function ote(e) {
        if (!ete(e.storeDir) || !tte(e.subagentId)) return;
        const t = !1 === e.includeCloudStoreMapping ? void 0 : nte(e.storeDir),
          r = `Only if the detail is too much for a conversational reply, write it as a Markdown report under the \`internal/\` directory in the Project Agent Store at \`${e.storeDir}\`. Choose a concise, relevant, human-readable kebab-case filename that is unique within \`internal/\`, such as \`<relevant-name>.md\`. Assigned user-facing deliverables go under \`docs/\` and media under \`media/\` in this store — not under \`internal/\`.\n\nBegin every report with exactly this YAML frontmatter. This is model-authored attribution metadata, not authoritative or attested provenance:\n\n---\ncursor:\n  subagentId: "${e.subagentId}"\n---\n\nBefore writing, inspect and reuse the existing \`internal/\` structure. You may update an existing report only when its \`cursor\` frontmatter has a complete \`subagentId\` that exactly matches \`${e.subagentId}\`. Never overwrite or replace the frontmatter of a coordinator document, a report attributed to another subagent, or a document without matching report frontmatter. If relevant material is not owned by this subagent, create this subagent's uniquely named report and cross-link it instead of editing that material. Do not create a new folder for one file; introduce a descriptive subfolder only when several related documents justify it. Keep document and directory names human-readable.\n\nReply conversationally, like telling a teammate what happened. If you wrote a report, give a brief summary that cites its absolute path without duplicating its detail. Tell the parent coordinator about every created, renamed, or moved document and every directory-structure change.`;
        return void 0 === t ? r : `${r}\n\n${t}`;
      }
      function ite() {
        return new Promise(e => {
          "function" == typeof setImmediate ? setImmediate(e) : setTimeout(e, 0);
        });
      }
      function ate(e, t) {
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
      function cte(e, t, r) {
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
      function lte(e) {
        let t = 0;
        for (const r of e) t += r.byteLength;
        const r = new Uint8Array(t);
        let n = 0;
        for (const t of e) r.set(t, n), n += t.byteLength;
        return r;
      }
      function ute(e) {
        return null !== e && "object" == typeof e;
      }
      async function dte(e, t, r, n) {
        if (Array.isArray(e)) {
          const s = await async function (e, t, r) {
            const n = [];
            let s = [],
              o = 0;
            const i = async () => {
              0 !== s.length && (n.push(Ux.ListValue.fromJson(s).toBinary()), s = [], o = 0, await r.yieldToEventLoop());
            };
            for (const a of e) {
              const e = ate(a, r.batchValues);
              if (e >= r.batchValues && ute(a) && t < 8) {
                await i();
                const e = await dte(a, t, r, e => new Ux.ListValue({
                  values: [e]
                }).toBinary());
                if (void 0 === e) return;
                n.push(e), await r.yieldToEventLoop();
              } else o + e > r.batchValues && (await i()), s.push(a), o += e;
            }
            return await i(), lte(n);
          }(e, t + 1, r);
          if (void 0 === s) return;
          const o = new Ux.ListValue(),
            i = new Ux.Value({
              kind: {
                case: "listValue",
                value: o
              }
            });
          return cte(o, s, () => n(i));
        }
        const s = await pte(e, t + 1, r);
        if (void 0 === s) return;
        const o = new Ux.Struct(),
          i = new Ux.Value({
            kind: {
              case: "structValue",
              value: o
            }
          });
        return cte(o, s, () => n(i));
      }
      async function pte(e, t, r) {
        const n = [];
        let s = {},
          o = 0;
        const i = async () => {
          0 !== o && (n.push(Ux.Struct.fromJson(s).toBinary()), s = {}, o = 0, await r.yieldToEventLoop());
        };
        for (const a of Object.keys(e)) {
          const c = e[a],
            l = ate(c, r.batchValues);
          if (l >= r.batchValues && ute(c) && t < 8 && "__proto__" !== a) {
            await i();
            const e = await dte(c, t, r, e => new Ux.Struct({
              fields: {
                [a]: e
              }
            }).toBinary());
            if (void 0 === e) return;
            n.push(e), await r.yieldToEventLoop();
          } else o + l > r.batchValues && (await i()), s[a] = c, o += l;
        }
        return await i(), lte(n);
      }
      function mte(e, t) {
        return t instanceof Uint8Array ? {
          __type: "Uint8Array",
          hex: ae(t)
        } : "bigint" == typeof t ? t.toString() : t;
      }
      function hte(e, t) {
        if (t && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex) {
          return ce(t.hex);
        }
        return t;
      }
      let fte = !1;
      const gte = /^[0-9a-f]*$/;
      function yte(e) {
        if (Array.isArray(e)) {
          for (let t = 0; t < e.length; t++) e[t] = yte(e[t]);
          return e;
        }
        if (null !== e && "object" == typeof e) {
          const r = e;
          for (const e of Object.keys(r)) r[e] = yte(r[e]);
          return null !== (t = e) && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex ? function (e) {
            const t = e.trim().toLowerCase();
            if (t.length % 2 != 0) throw new Error("Invalid hex string length");
            if (gte.test(t)) try {
              const e = new Uint8Array(t.length / 2);
              return Buffer.from(e.buffer, e.byteOffset, e.byteLength).write(t, "hex"), e;
            } catch {}
            return ce(t);
          }(e.hex) : e;
        }
        var t;
        return e;
      }
      function wte(e) {
        return fte ? function (e) {
          const t = JSON.parse(e);
          return e.includes('"__type":"Uint8Array"') ? yte(t) : t;
        }(e) : JSON.parse(e, hte);
      }
      function vte(e) {
        return JSON.stringify(e, mte);
      }
      const _te = new class {
        serialize(e) {
          return se.serialize(vte(e));
        }
        deserialize(e) {
          return wte(se.deserialize(e));
        }
        getBlobType() {
          return {
            kind: "json"
          };
        }
      }();
      class bte {
        constructor(e) {
          this.privacyMode = e;
        }
        serialize(e) {
          const t = Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED);
          return se.serialize(vte(t));
        }
        deserialize(e) {
          return Ot(wte(se.deserialize(e)), this.privacyMode);
        }
        getBlobType() {
          return {
            kind: "json"
          };
        }
      }
      function Ste(e) {
        return new bte(e);
      }
      class kte {
        constructor(e, t, r, n) {
          this.protoType = e, this.toRedacted = t, this.fromRedacted = r, this.privacyMode = n;
        }
        serialize(e) {
          return this.fromRedacted(e, Xe.UNSAFE_ALWAYS_ALLOWED).toBinary();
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
      function xte(e, t, r, n) {
        return new kte(e, t, r, n);
      }
      class Ete {
        constructor(e, t) {
          this.minValues = t, this.protoSerde = new kte(L.kJk, yU, vU, e);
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
            if (void 0 === a || ate(a, t) < t) return;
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
          const r = vU(t.rest, Xe.UNSAFE_ALWAYS_ALLOWED),
            n = function (e) {
              const t = e.message;
              if ("toolCall" !== t.case || "mcpToolCall" !== t.value.tool.case) return;
              const r = t.value.tool.value.result?.result;
              return "success" === r?.case ? r.value : void 0;
            }(r);
          if (void 0 === n) return this.serialize(e);
          const s = new Ux.Struct();
          n.structuredContent = s;
          const o = await (i = t.structuredContent, a = {
            batchValues: 5e3,
            yieldToEventLoop: ite
          }, pte(i, 0, a));
          var i, a;
          return (void 0 === o ? void 0 : cte(s, o, () => r.toBinary())) ?? this.serialize(e);
        }
        deserialize(e) {
          return this.protoSerde.deserialize(e);
        }
        getBlobType() {
          return this.protoSerde.getBlobType();
        }
      }
      function Ite(e, t) {
        return void 0 === t ? new kte(L.kJk, yU, vU, e) : new Ete(e, t.minValues);
      }
      new oe(L.j97), new oe(ee.kW), new oe(L.rq$), new oe(L.RGk), new oe(L.kJk);
      const Tte = new oe(L.Y9z),
        Cte = new oe(L.cmU);
      new oe(L.KRq), new oe(L.Anz), new oe(L.ThX), new oe(L.oIR), new oe(L.qKL), new oe(L.Mzv);
      function Pte(e) {
        const t = e?.trim();
        return void 0 !== t && t.length > 0 ? t : void 0;
      }
      function Ate(e) {
        switch (e) {
          case L.lq6.SUCCESS:
          case L.lq6.ERROR:
          case L.lq6.ABORTED:
            return !0;
          case L.lq6.UNSPECIFIED:
          case L.lq6.RUNNING:
          case L.lq6.BACKGROUNDED:
            return !1;
          default:
            return e;
        }
      }
      function Rte(e) {
        if (e.kind === L.aZc.SUBAGENT && e.reason !== CR.U6.TASK_PROGRESS && e.reason !== CR.U6.WORKER_MESSAGE) return Pte(e.toolCallId);
      }
      function Mte(e) {
        const {
            completion: t,
            existingRun: r,
            persistedSubagentState: n,
            omitDetail: s = !1
          } = e,
          o = Rte(t);
        if (void 0 === o) return;
        if (void 0 !== r && Ate(r.status) && void 0 !== t.completedAtMs && void 0 !== r.completedTimestampMs && t.completedAtMs < r.completedTimestampMs) return;
        const i = Pte(t.subagentId) ?? Pte(t.taskId),
          a = void 0 !== n?.environment && n.environment !== CR.dU.UNSPECIFIED ? n.environment : void 0,
          c = void 0 !== r?.environment && r.environment !== CR.dU.UNSPECIFIED ? r.environment : void 0,
          l = t.reason !== CR.U6.UNSPECIFIED ? t.reason : r?.completionReason,
          u = t.status !== L.uHL.UNSPECIFIED ? function (e) {
            switch (e) {
              case L.uHL.SUCCESS:
                return L.lq6.SUCCESS;
              case L.uHL.ERROR:
                return L.lq6.ERROR;
              case L.uHL.ABORTED:
                return L.lq6.ABORTED;
              case L.uHL.UNSPECIFIED:
                return L.lq6.UNSPECIFIED;
              default:
                return e;
            }
          }(t.status) : r?.status ?? L.lq6.UNSPECIFIED;
        return new L.ayE({
          parentToolCallId: o,
          subagentId: i,
          environment: a ?? c ?? CR.dU.UNSPECIFIED,
          status: u,
          title: Pte(t.title) ?? r?.title,
          detail: s ? void 0 : Pte(t.detail) ?? r?.detail,
          transcriptPath: Pte(n?.cloudSubagent?.transcriptPath) ?? r?.transcriptPath,
          outputPath: Pte(t.outputPath) ?? r?.outputPath,
          completedTimestampMs: t.completedAtMs ?? r?.completedTimestampMs ?? BigInt(Date.now()),
          completionReason: l
        });
      }
      const Jte = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
        Ote = "[A-Za-z0-9]{7}",
        Bte = "<user_message_id>",
        Dte = "</user_message_id>",
        qte = new RegExp(`^${Ote}$`),
        Nte = new RegExp(`^${Bte}\\s*(${Ote})\\s*${Dte}\\n?`),
        Fte = new RegExp(`^${Bte}\\s*message_id=(${Ote})\\s*${Dte}\\n?`);
      function Ute(e) {
        const t = e?.trim();
        if (void 0 !== t && t.length > 0) return function (e) {
          const t = (0, Vu.createHash)("sha256").update(e).digest();
          let r = "";
          for (let e = 0; e < 7; e++) r += Jte[t[e] % 62];
          return r;
        }(t);
        let r = "";
        for (let e = 0; e < 7; e++) r += Jte[(0, Vu.randomInt)(0, 62)];
        return r;
      }
      function Lte(e) {
        return qte.test(e);
      }
      function $te(e) {
        const t = e.trim();
        if (0 === t.length) return "";
        const r = t.lastIndexOf("_");
        if (r < 0) return t;
        const n = t.slice(r + 1);
        if (n.length >= 7) {
          const e = n.slice(0, 7);
          if (Lte(e)) return e;
        }
        return t;
      }
      function jte(e) {
        const t = Nte.exec(e) ?? Fte.exec(e);
        if (null !== t) return {
          id: t[1],
          strippedText: e.slice(t[0].length)
        };
      }
      const Gte = `<${pH} source="${PH}">`;
      function zte(e, t) {
        return void 0 !== e && !0 === t?.(e);
      }
      function Wte(e) {
        const t = e.forkedContext ? `${e.forkedContext}\n` : "",
          r = e.eagerEditingNote ?? "";
        return zte(e.sender, e.frameMessageSender) ? `${t}${r}${n = e.sender, s = e.text, [Gte, "<message>", `from: ${r2(n.displayName)}`, `agent_id: ${r2(n.id)}`, `text: ${r2(s)}`, "</message>", `</${pH}>`].join("\n")}` : CH({
          role: "user",
          content: e.text
        }) ? e.text : `${t}<user_query>\n${r}${e.text}\n</user_query>`;
        var n, s;
      }
      function Hte(e) {
        const t = e.lastIndexOf(Gte);
        return -1 === t ? void 0 : e.slice(t).trim();
      }
      function Kte(e) {
        return `category:${e}`;
      }
      function Vte(e) {
        return 2 === e?.schemaVersion ? e.nodes : void 0;
      }
      function Yte(e) {
        const t = e.tokenDetails;
        void 0 !== t?.promptContextUsageTree && void 0 === Vte(t.promptContextUsageTree) && (t.promptContextUsageTree = void 0);
        for (const t of Object.values(e.subagentStates)) void 0 !== t.conversationState && Yte(t.conversationState);
      }
      var Qte,
        Xte,
        Zte,
        ere = function (e, t, r) {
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
        tre = function (e) {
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
        rre = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        };
      function nre(e) {
        return "idle_timer" === e.triggerReason;
      }
      const sre = (0, pe.h)("@anysphere/agent:state"),
        ore = new TextDecoder(),
        ire = "<system_reminder>\nEarlier turns were produced by a different AI model. It may have called tools that are no longer available to you. Call only the tools currently defined for you, using your current schemas, and follow your own response style rather than imitating the prior model's behavior.\n</system_reminder>";
      function are(e) {
        return ure("incoming_message_id", e);
      }
      const cre = {
        isSimulatedMsg: void 0,
        simulatedMsgReason: void 0
      };
      function lre(e) {
        return {
          isSimulatedMsg: e.isSimulatedMsg,
          simulatedMsgReason: e.simulatedMsgReason
        };
      }
      function ure(e, t) {
        const r = t?.trim();
        if (void 0 !== r && 0 !== r.length && !function (e) {
          for (let t = 0; t < e.length; t += 1) {
            const r = e.charCodeAt(t);
            if (r < 32 && 9 !== r && 10 !== r && 13 !== r) return !0;
          }
          return !1;
        }(r)) return `<${e}>${r2(r)}</${e}>`;
      }
      const dre = (0, te.v5)("agent.ttft.createTurn.stateSnapshotMs", {
          description: "Time for computeNewStructure + serialize + getBlobId at the start of createAgentTurn",
          labelNames: ["overlap"]
        }),
        pre = (0, te.v5)("agent.ttft.createTurn.snapshotJoinWaitMs", {
          description: "Time the overlap treatment waits for the pre-turn snapshot after selected-context processing"
        }),
        mre = (0, te.v5)("agent.ttft.createTurn.overlapSavedMs", {
          description: "Wall-clock pre-turn snapshot time hidden by concurrent turn preparation in the overlap treatment"
        }),
        hre = (0, te.Pu)("agent.dynamic_tools.offload_reminder_injected", {
          description: "Turns whose prompt received the dynamic-tools offload system reminder",
          labelNames: ["named", "user.is_dev"]
        }),
        fre = (0, te.v5)("agent.ttft.createTurn.userMessageBlobMs", {
          description: "Time to serialize, hash, and persist the user message blob at the end of createAgentTurn"
        }),
        gre = (0, te.v5)("agent.dynamic_tool_count.scan_turns", {
          description: "Turns inspected looking for the previous recorded dynamic tool count.",
          labelNames: ["outcome"]
        });
      function yre(e) {
        return "text" === e.type;
      }
      function wre(e) {
        const t = e?.trim();
        return void 0 !== t && t.length > 0 ? t : void 0;
      }
      function vre(e) {
        if (null != e) return "string" == typeof e ? e : e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED);
      }
      function _re(e, t) {
        void 0 === t.name ? delete e.name : e.name = t.name, void 0 === t.initDescription ? delete e.initDescription : e.initDescription = t.initDescription;
      }
      function bre(e) {
        return {
          history: (e.history ?? []).map(e => new L.NH9({
            step: vre(e.step) ?? "",
            messageIndex: e.messageIndex
          })),
          finalSummary: wre(vre(e.finalSummary)),
          completedSubtitle: wre(vre(e.completedSubtitle))
        };
      }
      function Sre(e) {
        return wre(e.threadId);
      }
      function kre(e) {
        return Sre(e) ?? wre(e.promptReferenceId) ?? wre(e.messageId);
      }
      function xre(e, t) {
        return {
          ...e,
          threadId: t
        };
      }
      function Ere(e, t, r, n) {
        const s = function (e) {
            if (0 === e.length) return !1;
            const t = e[0];
            return !!yre(t) && void 0 !== jte(t.text);
          }(n),
          o = s && n.length > 0 && yre(n[0]) ? jte(n[0].text) : void 0,
          i = void 0 !== t && t.length > 0;
        let a = i ? t : o?.id;
        const c = e && !i && !s;
        return c && void 0 === a && (a = Ute(r)), {
          hasStructuredPromptReferenceId: i,
          promptReferenceId: a,
          shouldIncludePromptReferenceIdTag: c
        };
      }
      const Ire = (0, te.v5)("agent.conversation_state.restore.duration_ms", {
          description: "Wall time for fromConversationStateStructure (KV blob loads + handle setup).",
          labelNames: ["crossed_large_threshold"]
        }),
        Tre = (0, te.v5)("agent.conversation_state.restore.root_prompt_message_count", {
          description: "Count of root prompt message blobs loaded (one getBlob per persisted message).",
          labelNames: ["crossed_large_threshold"]
        }),
        Cre = (0, te.v5)("agent.conversation_state.restore.turn_reference_count", {
          description: "Count of lazy turn references in persisted state (not materialized here).",
          labelNames: ["crossed_large_threshold"]
        }),
        Pre = (0, te.v5)("agent.conversation_state.restore.file_state_path_count", {
          description: "Number of paths in file_states_v2.",
          labelNames: ["crossed_large_threshold"]
        }),
        Are = (0, te.v5)("agent.conversation_state.restore.total_restored_bytes", {
          description: "Bytes eagerly loaded during restore (root prompt blobs).",
          labelNames: ["crossed_large_threshold"]
        }),
        Rre = (0, te.v5)("agent.conversation_state.restore.phase_ms", {
          description: "Wall time for each phase of fromConversationStateStructure (root prompt blob loads, file-state wiring, subagent state refs, other setup). Sum ≈ restore.duration_ms.",
          labelNames: ["phase", "crossed_large_threshold"]
        }),
        Mre = (0, te.v5)("agent.conversation_state.restore.blob_fetch_concurrency", {
          description: "Effective max concurrent blob reads for this restore (agent_state_restore_config.blob_fetch_concurrency after schema validation; the 32 fallback means the console value was absent or failed to parse)."
        }),
        Jre = (0, te.Pu)("agent.conversation_state.compute.root_prompt_mode", {
          description: "Counts whether computeNewStructure rebuilt root prompt blobs or reused a persisted prefix.",
          labelNames: ["mode"]
        }),
        Ore = (0, te.Pu)("agent.conversation_state.ask_question_settlement", {
          description: "Delivered ask_question answers by whether their open `async` step was rewritten, had already settled, or was not found within the search bounds.",
          labelNames: ["outcome"]
        });
      function Bre(e, t) {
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
      function Dre(e) {
        try {
          return new Intl.DateTimeFormat("en-US", {
            timeZone: e
          }), !0;
        } catch {
          return !1;
        }
      }
      function qre(e, t) {
        const r = new Date(Number(e)),
          n = new Intl.DateTimeFormat("en-CA", {
            timeZone: Dre(t) ? t : "UTC",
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
      const Nre = new WeakMap(),
        Fre = new WeakMap(),
        Ure = new WeakMap();
      function Lre(e, t) {
        return {
          shellCommand: xte(L.oIR, f$, g$, e),
          shellOutput: xte(L.qKL, y$, w$, e),
          userMessage: xte(L.RGk, o$, i$, e),
          conversationStep: Ite(e, t),
          conversationSummary: xte(L.KRq, E$, I$, e),
          conversationSummaryArchive: xte(L.Anz, T$, C$, e),
          conversationPlan: xte(L.ThX, v$, _$, e),
          todoItem: xte(ee.kW, Cv, Pv, e),
          subagentPersistedState: xte(L.aK_, W$, H$, e),
          coreMessage: Ste(e)
        };
      }
      function $re(e, t) {
        return void 0 !== t ? new qe(se, e, t) : void 0;
      }
      function jre(e) {
        switch (e) {
          case TV.IDE:
          case TV.CLI:
          case TV.BACKGROUND:
          case TV.BUGBOT:
            return e;
          default:
            return;
        }
      }
      function Gre(e) {
        return e.map(e => ({
          repoPath: e.path,
          branchName: e.branchName
        }));
      }
      function zre(e, t, r) {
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
        }(e, Gre(t));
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
      class Wre extends De {
        constructor(e, t, r, n = void 0) {
          super(), this.blobStore = e, this.serdes = t, this.turnStructure = r, this.blobId = n, this.dirty = !1, this.mutations = 0, this.shellCommand = new Ne(t.shellCommand, e, this.turnStructure.shellCommand), this.shellOutput = new Ne(t.shellOutput, e, this.turnStructure.shellOutput);
        }
        serialize() {
          return Cte.serialize(new L.cmU({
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
            s = new L.sk_({
              shellCommand: new Uint8Array(r),
              shellOutput: new Uint8Array(n)
            }),
            o = Cte.serialize(new L.cmU({
              turn: {
                case: "shellConversationTurn",
                value: s
              }
            })),
            i = await de(o);
          return void 0 !== this.blobId && OH(this.blobId, i) ? (this.mutations === t && (this.dirty = !1), this.blobId) : (Re(this.blobStore)?.({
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