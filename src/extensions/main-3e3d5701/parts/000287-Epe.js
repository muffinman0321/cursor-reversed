function Epe(e, {
        modelsBySlug: t,
        normalizeSlugAlias: r
      }, n) {
        const s = e.trim(),
          o = function (e, t) {
            const r = e.trim();
            return function (e) {
              return ![...e.keys()].some(e => e !== e.toLowerCase() || e.includes("_"));
            }(t) ? r.toLowerCase().replaceAll("_", "-") : r;
          }(e, t),
          i = r?.(o) ?? o,
          a = function (e, t, r) {
            if (!e.startsWith(Spe)) return;
            const n = e.slice(7);
            if (!t(n)) return;
            const s = r?.(n) ?? n;
            return s === n || s === e ? n : void 0;
          }(o, e => t.has(e) || e === n, r),
          c = t.has(o),
          l = i !== o && !c;
        if (void 0 !== n) {
          const e = e => ({
            kind: "parent",
            modelId: n,
            spelling: e
          });
          if (s === n) return e("exact");
          if (i === n) return e(l ? "catalog_alias" : "normalized");
          if (!c && !t.has(i) && a === n) return e("cursor_prefix");
        }
        const u = (e, t) => ({
            kind: "listed",
            modelId: kpe(e),
            spelling: t
          }),
          d = t.get(o)?.slug;
        if (void 0 !== d) {
          const e = kpe(d);
          return {
            kind: "listed",
            modelId: e,
            spelling: e === s ? "exact" : "normalized"
          };
        }
        const p = function (e, t, r) {
          if (void 0 === r) return;
          const n = r(e);
          return n !== e ? t.get(n)?.slug : void 0;
        }(o, t, r);
        if (void 0 !== p) return u(p, "catalog_alias");
        const m = void 0 === a ? void 0 : t.get(a)?.slug;
        return void 0 !== m ? u(m, "cursor_prefix") : function (e) {
          const t = e.toLowerCase();
          if ("default" === t || "auto" === t) return {
            kind: "composer_hint",
            modelId: _1
          };
          if (!t.endsWith("-fast")) return {
            kind: "unknown"
          };
          const r = e.slice(0, -5);
          return t.includes("composer") || ["", "auto", "default"].includes(r.toLowerCase()) ? {
            kind: "composer_hint",
            modelId: b1
          } : {
            kind: "composer_hint",
            modelId: b1,
            withoutFastSuffix: r
          };
        }(o);
      }
      const Ipe = (e, t) => {
        if (!(e => /<img\s+[^>]*src=["']([^"']+)["'][^>]*\/?>/gi.test(e))(e)) return;
        const r = (e => {
          const t = new Map();
          for (const r of e) {
            if ("toolCall" !== r.message.case || "computerUseToolCall" !== r.message.value.tool.case) continue;
            const e = r.message.value.tool.value.result;
            if (void 0 === e) continue;
            const n = e.result.value;
            if (void 0 === n) continue;
            const {
              screenshotPath: s,
              screenshot: o
            } = n;
            void 0 !== s && "" !== s && void 0 !== o && "" !== o && t.set(s, {
              base64: o,
              mimeType: YV
            });
          }
          return t;
        })(t);
        if (0 === r.size) return;
        const n = ((e, t) => {
          const r = (e => {
              const t = /<img\s+[^>]*src=["']([^"']+)["'][^>]*\/?>/gi,
                r = [];
              let n = t.exec(e);
              for (; null !== n;) {
                const s = n[1];
                void 0 !== s && r.push({
                  filepath: s,
                  startIndex: n.index,
                  endIndex: n.index + n[0].length
                }), n = t.exec(e);
              }
              return r;
            })(e),
            n = [];
          if (0 === r.length) return [{
            type: "text",
            text: e
          }];
          let s = 0;
          for (const o of r) {
            const r = e.slice(s, o.endIndex);
            "" !== r && n.push({
              type: "text",
              text: r
            });
            const i = t.get(o.filepath);
            void 0 !== i && n.push({
              type: "image",
              data: i.base64,
              mimeType: i.mimeType
            }), s = o.endIndex;
          }
          const o = e.slice(s);
          return "" !== o && n.push({
            type: "text",
            text: o
          }), n;
        })(e, r);
        return {
          content: n,
          isError: !1
        };
      };
      function Tpe(e, t, r) {
        const n = new Map();
        for (const r of Object.values(e)) t?.(r.slug) || n.set(r.slug, r);
        return {
          modelsBySlug: n,
          description: r
        };
      }
      const Cpe = /[{},]/,
        Ppe = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];
      function Ape(e, t) {
        return Ppe.indexOf(e) - Ppe.indexOf(t) || e.localeCompare(t);
      }
      function Rpe(e) {
        const t = e.lastIndexOf("-");
        return t > 0 && t < e.length - 1 ? [e.slice(0, t), e.slice(t + 1)] : void 0;
      }
      function Mpe(e) {
        if (void 0 === e.description) return function (e) {
          if (e.some(e => Cpe.test(e))) return;
          const t = new Set(e),
            r = new Map();
          for (const e of t) {
            const n = Rpe(e);
            if (void 0 === n || !t.has(n[0])) continue;
            const s = r.get(n[0]) ?? [];
            s.push(`-${n[1]}`), r.set(n[0], s);
          }
          const n = new Map(),
            s = new Set();
          for (const [e, t] of r) {
            const [o] = t,
              i = `${e}${o}`;
            1 !== t.length || r.has(i) || (n.set(e, o), s.add(i));
          }
          const o = new Map();
          for (const e of t) {
            if (s.has(e)) continue;
            const t = n.get(e),
              [r, i] = Rpe(e) ?? [void 0, e],
              a = void 0 === r ? `\0${e}` : `${r}\0${t ?? ""}`,
              c = o.get(a);
            void 0 === c ? o.set(a, {
              prefix: r,
              values: [i],
              optionalSuffix: t
            }) : c.values.push(i);
          }
          return o.size !== t.size ? [...o.values()].map(({
            prefix: e,
            values: t,
            optionalSuffix: r
          }) => {
            t.sort(Ape);
            const n = void 0 === e ? t[0] : 1 === t.length ? `${e}-${t[0]}` : `${e}-{${t.join(",")}}`;
            return void 0 === r ? n : `${n}{,${r}}`;
          }).sort() : void 0;
        }([...e.modelsBySlug.keys()]);
      }
      const Jpe = "<user_query>",
        Ope = /<system_reminder>[\s\S]*?<\/system_reminder>/g;
      function Bpe(e) {
        return "user" === e.role ? function (e) {
          const t = e.content;
          if ("string" == typeof t) return [t];
          if (!Array.isArray(t)) return [];
          const r = [];
          for (const e of t) "text" === e.type && r.push(e.text);
          return r;
        }(e).join("\n") : "";
      }
      function Dpe(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.isSummary;
      }
      function qpe(e, t, r) {
        if ("user" !== e.role || Dpe(e)) return;
        const n = Bpe(e),
          s = CH(e);
        if (!n.includes(Jpe) && !s) return;
        const o = s ? MH(e) : void 0,
          i = function (e) {
            return e.replace(Ope, "").trim();
          }(o ?? function (e) {
            const t = e.lastIndexOf(Jpe);
            if (t < 0) return;
            const r = t + 12,
              n = e.indexOf("</user_query>", r);
            return e.slice(r, n < 0 ? void 0 : n);
          }(n) ?? "");
        return {
          index: t,
          query: i,
          synthetic: s && void 0 === o || Ol(e) || 0 === i.length || !0 === r.isSyntheticUserQuery?.(i),
          relayed: i.length > 0 && (void 0 !== o || !0 === r.isRelayedUserQuery?.(i))
        };
      }
      function Npe(e, t) {
        return e.flatMap((e, r) => qpe(e, r, t) ?? []);
      }
      function Fpe(e, t, r) {
        const n = e[0]?.index ?? r,
          s = e.filter(e => !e.synthetic);
        return "all" === t || s.length <= t ? n : s[s.length - t]?.index ?? n;
      }
      function Upe(e) {
        if ("all" !== e && (!Number.isInteger(e) || e < 1)) throw new Error(`forkTurns must be "all" or a positive integer, got ${String(e)}`);
      }
      function Lpe(e, t, r) {
        if (Upe(r), t.length !== e.rootPromptMessagesJson.length) return;
        const n = function (e, t = {}) {
            return Npe(e, t).map(e => e.index);
          }(t),
          s = n[0],
          o = function (e, t, r = {}) {
            return Fpe(Npe(e, r), t, e.length);
          }(t, r);
        if (void 0 === s || o <= s) return e;
        const i = n.filter(e => e >= o).length,
          a = e.clone();
        return a.rootPromptMessagesJson = [...e.rootPromptMessagesJson.slice(0, s), ...e.rootPromptMessagesJson.slice(o)], a.turns = e.turns.slice(-i), a;
      }
      const $pe = ap({
        name: "stringified_boolean"
      });
      function jpe(e) {
        return "true" === e || "false" === e ? pp($pe.applied("true" === e)).value : e;
      }
      function Gpe(e) {
        return ys.vk(jpe, e ?? ys.zM());
      }
      const zpe = "none",
        Wpe = "parent_pin",
        Hpe = "request_based_composer";
      function Kpe(e, t) {
        return e === Hpe && void 0 === t;
      }
      function Vpe(e, t, r) {
        return t === Wpe && void 0 !== r ? function (e, t) {
          return {
            modelsBySlug: new Map([[t, e.modelsBySlug.get(t) ?? {
              slug: t
            }]]),
            ...(void 0 !== e.normalizeSlugAlias ? {
              normalizeSlugAlias: e.normalizeSlugAlias
            } : {})
          };
        }(e, r) : e;
      }
      function Ype(e, t, r) {
        return e !== zpe && void 0 !== t && r(t);
      }
      async function Qpe(e) {
        const {
          forceModelId: t,
          subagentModelForcePolicy: r,
          isModelBlocked: n,
          isMaxModeCompatible: s,
          logForcedModel: o
        } = e;
        if (void 0 !== t && !n(t) && (await s(t))) return o({
          candidateModelId: t,
          modelResolutionReason: "force_model",
          reasonDetails: {
            forceModelId: t,
            subagentModelForcePolicy: r
          }
        });
      }
      async function Xpe(e) {
        const {
          subagentModelForcePolicy: t,
          forceModelId: r,
          userRequestedModelId: n,
          isModelBlocked: s,
          isModelValid: o,
          isMaxModeCompatible: i,
          logForcedModel: a
        } = e;
        switch (t) {
          case Hpe:
            {
              if (void 0 === r) return;
              const e = void 0 !== n && (c = n, bpe.test(kpe(c))) && !s(n) && o(n) && (await i(n)) ? n : void 0;
              return void 0 !== e ? a({
                candidateModelId: e,
                modelResolutionReason: "force_model_user_composer_selection",
                reasonDetails: {
                  forceModelId: r,
                  userSelectedForcedComposerModelId: e,
                  subagentModelForcePolicy: t
                }
              }) : Qpe({
                forceModelId: r,
                subagentModelForcePolicy: t,
                isModelBlocked: s,
                isMaxModeCompatible: i,
                logForcedModel: a
              });
            }
          case Wpe:
            return Qpe({
              forceModelId: r,
              subagentModelForcePolicy: t,
              isModelBlocked: s,
              isMaxModeCompatible: i,
              logForcedModel: a
            });
          case zpe:
            return;
          default:
            throw new Error(`Unhandled subagent model force policy: ${String(t)}`);
        }
        var c;
      }
      class Zpe {
        constructor() {
          this.subagents = new Map(), this.toolCallIdToSubagentId = new Map();
        }
        get lastAbortOptions() {
          return this._lastAbortOptions;
        }
        register(e, t, r) {
          if (this.subagents.has(e)) {
            const t = this.subagents.get(e);
            this.subagents.delete(e);
            for (const [t, r] of this.toolCallIdToSubagentId) if (r === e) {
              this.toolCallIdToSubagentId.delete(t);
              break;
            }
            t.cancel();
          }
          this.subagents.set(e, t), void 0 !== r && this.toolCallIdToSubagentId.set(r, e);
        }
        cancel(e, t) {
          this._lastAbortOptions = t;
          let r = this.subagents.get(e),
            n = e;
          if (void 0 === r) {
            const t = this.toolCallIdToSubagentId.get(e);
            void 0 !== t && (r = this.subagents.get(t), n = t, this.toolCallIdToSubagentId.delete(e));
          }
          if (void 0 !== r) try {
            r.cancel(t);
          } finally {
            this.subagents.delete(n);
            for (const [e, t] of this.toolCallIdToSubagentId) if (t === n) {
              this.toolCallIdToSubagentId.delete(e);
              break;
            }
          }
        }
        cleanup(e) {
          this.subagents.delete(e);
          for (const [t, r] of this.toolCallIdToSubagentId) if (r === e) {
            this.toolCallIdToSubagentId.delete(t);
            break;
          }
        }
        get(e) {
          return this.subagents.get(e);
        }
        has(e) {
          return this.subagents.has(e);
        }
        get size() {
          return this.subagents.size;
        }
        cancelAll(e) {
          this._lastAbortOptions = e;
          const t = new Set(e?.excludeToolCallIds ?? []),
            r = new Set();
          for (const e of t) {
            const t = this.toolCallIdToSubagentId.get(e);
            void 0 !== t && r.add(t);
          }
          const n = Array.from(this.subagents.entries()).filter(([e]) => !r.has(e));
          for (const [e] of n) {
            this.subagents.delete(e);
            for (const [t, r] of this.toolCallIdToSubagentId) if (r === e) {
              this.toolCallIdToSubagentId.delete(t);
              break;
            }
          }
          for (const [, t] of n) try {
            t.cancel(e);
          } catch {}
        }
      }
      const eme = (0, DG.Zg0)("agent/subagent-registry", e => new Zpe(), (e, t) => {});
      const tme = (0, pe.h)("task-subagent-completion");
      async function rme(e, t, r, n, s, o, i) {
        const {
            ctx: a,
            blobStore: c,
            registry: l
          } = s,
          {
            subagentId: u,
            subagentRequestId: d,
            toolCallId: p,
            typeName: m,
            overriddenModelId: h,
            executionStartTime: f
          } = n,
          g = Date.now() - f;
        tme.info(a, "Subagent runStream completed", {
          toolCallId: p,
          subagentType: m,
          durationMs: g,
          finalTurnsCount: e.turns.length,
          loopCount: r.loopCount,
          subagentId: u,
          subagentRequestId: d
        }), o(a, u, i, new L.aK_({
          conversationState: e,
          modelId: h
        })), tme.info(a, "Persisted subagent state", {
          toolCallId: p,
          subagentType: m,
          subagentId: u,
          subagentRequestId: d
        });
        const y = e.turns.slice(t),
          w = await async function (e, t, r, n) {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = bme(s, (0, Ju.VI)(e.withName("extractLastAssistantMessage")), !1),
                i = o.ctx;
              o.span.setAttribute("turn_count", t.length);
              for (let e = t.length - 1; e >= 0; e--) {
                const s = t[e],
                  o = await r.getBlob(i, s);
                if (void 0 === o) {
                  kme.warn(i, "Turn blob not found when extracting result", {
                    toolCallId: n.toolCallId,
                    subagentType: n.subagentType,
                    turnIndex: n.turnsOffset + e
                  });
                  continue;
                }
                const a = L.cmU.fromBinary(o);
                if ("agentConversationTurn" === a.turn.case) {
                  const t = a.turn.value.steps,
                    s = await Pme({
                      ctx: i,
                      stepBlobIds: t,
                      blobStore: r,
                      logContext: {
                        toolCallId: n.toolCallId,
                        subagentType: n.subagentType,
                        turnIndex: n.turnsOffset + e
                      }
                    });
                  for (let e = s.length - 1; e >= 0; e--) {
                    const t = s[e];
                    if ("assistantMessage" === t.message.case) return t.message.value.text;
                  }
                }
              }
              return;
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              Sme(s);
            }
          }(a, y, c, {
            toolCallId: p,
            subagentType: m,
            turnsOffset: t
          }),
          v = await async function (e, t, r) {
            const {
              toolCallCount: n
            } = await Ame(e, t, r);
            return n;
          }(a, y, c),
          _ = Date.now() - f;
        let b;
        void 0 === w && tme.warn(a, "Subagent completed without an assistant message", {
          toolCallId: p,
          subagentType: m,
          durationMs: _,
          newTurnsCount: y.length,
          totalTurnsCount: e.turns.length,
          toolCallCount: v,
          subagentId: u,
          subagentRequestId: d
        }), tme.info(a, "Subagent runStream iteration completed", {
          toolCallId: p,
          subagentType: m,
          durationMs: _,
          newTurnsCount: y.length,
          totalTurnsCount: e.turns.length,
          lastAssistantLength: w?.length ?? 0,
          loopCount: r.loopCount,
          subagentId: u,
          subagentRequestId: d
        });
        try {
          b = await Cme({
            ...s.hookContext,
            status: "completed",
            durationMs: _,
            messageCount: e.turns.length,
            toolCallCount: v,
            summary: w,
            loopCount: r.loopCount,
            task: n.rawArgsPrompt,
            description: n.rawArgsDescription
          }), r.subagentStopCalled = !0;
        } catch (e) {
          r.subagentStopCalled = !0, tme.error(a, "Error executing subagentStop hook (success case)", e, {
            toolCallId: p,
            subagentType: m,
            subagentId: u,
            subagentRequestId: d
          });
        }
        if (void 0 !== b && b.length > 0) {
          tme.info(a, "SubagentStop hook returned followup message, continuing subagent", {
            toolCallId: p,
            subagentType: m,
            loopCount: r.loopCount + 1,
            followupMessageLength: b.length,
            subagentId: u,
            subagentRequestId: d
          }), r.loopCount++;
          const e = function ({
            followupMessage: e,
            toolCallId: t,
            loopCount: r,
            useAskMode: n,
            selectedContext: s
          }) {
            return new L.QFf({
              action: {
                case: "userMessageAction",
                value: new L.Vtf({
                  userMessage: new L.RGk({
                    text: e,
                    messageId: qz(`${t}-followup-${r}`),
                    mode: n ? L.xyI.ASK : L.xyI.AGENT,
                    selectedContext: s
                  })
                })
              }
            });
          }({
            followupMessage: b,
            toolCallId: p,
            loopCount: r.loopCount,
            useAskMode: n.useAskModeForSubagent,
            selectedContext: n.selectedContext
          });
          return {
            shouldContinue: !0,
            nextAction: e
          };
        }
        return async function (e, t, r, n) {
          const {
              ctx: s,
              blobStore: o,
              registry: i
            } = n,
            {
              subagentId: a,
              analyticsSubagentType: c,
              overriddenModelId: l,
              effectiveReadonly: u,
              isParallel: d,
              initialTurnsCount: p,
              executionStartTime: m,
              toolCallId: h,
              parentModelName: f,
              resultSuffix: g,
              plugin: y,
              marketplace: w,
              pluginId: v,
              marketplaceId: _
            } = r,
            b = e.turns.slice(p),
            {
              conversationSteps: S,
              toolCallCount: k
            } = await Ame(s, b, o),
            x = Date.now() - m,
            E = Ep(s);
          E.trackSubagentCompleted(s, {
            subagentType: c,
            subagentModel: l,
            parentModel: f,
            status: "success",
            durationMs: x,
            messageCount: b.length,
            toolCallCount: k,
            isReadonly: u,
            isParallel: d,
            toolCallId: h,
            plugin: y,
            marketplace: w,
            pluginId: v,
            marketplaceId: _
          }), i.cleanup(a);
          const I = new L.$$B({
            result: {
              case: "success",
              value: new L.Xg3({
                conversationSteps: S,
                agentId: a,
                durationMs: BigInt(x),
                resultSuffix: g
              })
            }
          });
          if (n.enableTaskToolHooksExec) try {
            await oz({
              ctx: s,
              toolName: n.toolName,
              toolInput: n.postToolUseHookInput,
              toolOutput: JSON.stringify({
                status: "success",
                agentId: a,
                durationMs: x,
                messageCount: b.length,
                toolCallCount: k
              }),
              durationMs: x,
              requestContext: {
                toolCallId: h,
                model: l
              },
              options: {
                resourceAccessor: n.resourceAccessor,
                enableExecuteHookExec: n.enableTaskToolHooksExec,
                configuredSteps: n.configuredSteps
              }
            });
          } catch (e) {
            tme.error(s, "Error executing postToolUse hook", e, {
              toolCallId: h,
              subagentType: r.typeName,
              subagentId: a
            });
          }
          return {
            shouldContinue: !1,
            finalResult: I
          };
        }(e, 0, n, s);
      }
      async function nme(e, t, r, n, s, o, i) {
        const {
            ctx: a
          } = s,
          {
            subagentId: c,
            subagentRequestId: l,
            toolCallId: u,
            typeName: d,
            overriddenModelId: p,
            executionStartTime: m
          } = n,
          h = Date.now() - m,
          f = o && !0 === i?.intentional,
          g = {
            toolCallId: u,
            subagentType: d,
            modelId: p,
            durationMs: h,
            subagentId: c,
            subagentRequestId: l,
            intentionalAbort: f,
            abortReason: i?.reason,
            errorName: e instanceof Error ? e.name : "unknown",
            errorMessage: e instanceof Error ? e.message : String(e),
            errorStack: e instanceof Error ? e.stack : void 0
          };
        f ? tme.info(a, "Subagent runStream aborted (intentional cancellation)", g) : tme.error(a, "Subagent runStream failed with exception", e, g);
        try {
          await Cme({
            ...s.hookContext,
            status: "error",
            durationMs: h,
            messageCount: t.turns.length,
            toolCallCount: 0,
            errorMessage: e instanceof Error ? e.message : String(e),
            loopCount: r.loopCount,
            task: n.rawArgsPrompt,
            description: n.rawArgsDescription
          }), r.subagentStopCalled = !0;
        } catch (e) {
          r.subagentStopCalled = !0, tme.error(a, "Error executing subagentStop hook (error case)", e, {
            toolCallId: u,
            subagentType: d,
            subagentId: c,
            subagentRequestId: l
          });
        }
        throw e;
      }
      async function sme(e, t, r, n, s, o, i) {
        const {
            ctx: a,
            registry: c
          } = s,
          {
            subagentId: l,
            subagentRequestId: u,
            toolCallId: d,
            typeName: p,
            analyticsSubagentType: m,
            overriddenModelId: h,
            effectiveReadonly: f,
            isParallel: g,
            executionStartTime: y,
            parentModelName: w,
            plugin: v,
            marketplace: _,
            pluginId: b,
            marketplaceId: S
          } = n,
          k = Date.now() - y,
          x = o && !0 === i?.intentional,
          E = {
            toolCallId: d,
            subagentType: p,
            durationMs: k,
            subagentId: l,
            subagentRequestId: u,
            intentionalAbort: x,
            abortReason: i?.reason,
            errorName: e instanceof Error ? e.name : "unknown",
            errorMessage: e instanceof Error ? e.message : String(e),
            errorStack: e instanceof Error ? e.stack : void 0,
            taskErrorShape: Bme(e)
          };
        if (x ? tme.info(a, "Task tool execution aborted (intentional cancellation)", E) : tme.error(a, "Task tool execution failed with exception", e, E), r.runStreamCompleted && !r.subagentStopCalled && void 0 !== l && void 0 !== h) try {
          await Cme({
            ...s.hookContext,
            status: "error",
            durationMs: k,
            messageCount: t?.turns.length ?? 0,
            toolCallCount: 0,
            errorMessage: e instanceof Error ? e.message : String(e),
            loopCount: r.loopCount,
            task: n.rawArgsPrompt,
            description: n.rawArgsDescription
          });
        } catch (e) {
          tme.error(a, "Error executing subagentStop hook (post-execution error case)", e, {
            toolCallId: d,
            subagentType: p,
            subagentId: l,
            subagentRequestId: u
          });
        }
        if (Ep(a).trackSubagentCompleted(a, {
          subagentType: m,
          subagentModel: h,
          parentModel: w,
          status: "error",
          durationMs: k,
          messageCount: t?.turns.length ?? 0,
          toolCallCount: 0,
          isReadonly: f,
          isParallel: g,
          toolCallId: d,
          plugin: v,
          marketplace: _,
          pluginId: b,
          marketplaceId: S
        }), c.cleanup(l), s.enableTaskToolHooksExec) try {
          await iz({
            ctx: a,
            toolName: s.toolName,
            toolInput: s.postToolUseHookInput,
            errorMessage: e instanceof Error ? e.message : String(e),
            failureType: "error",
            durationMs: k,
            isInterrupt: !1,
            requestContext: {
              toolCallId: d,
              model: h
            },
            options: {
              resourceAccessor: s.resourceAccessor,
              enableExecuteHookExec: s.enableTaskToolHooksExec,
              configuredSteps: s.configuredSteps
            }
          });
        } catch (e) {
          tme.error(a, "Error executing postToolUseFailure hook", e, {
            toolCallId: d,
            subagentType: p,
            subagentId: l
          });
        }
        if (function (e, t, r) {
          if (!Sd(e) || r) return !1;
          const n = Ume(t);
          if (void 0 !== n && n.classification === Ez.PROVIDER_ERROR) return !0;
          const s = BG(t);
          return s === Xu.C.Unavailable || s === Xu.C.DeadlineExceeded || s === Xu.C.ResourceExhausted;
        }(a, e, r.runStreamCompleted)) {
          const t = e instanceof Error ? e : new Error(String(e));
          throw new nW(t.message, {
            cause: t
          });
        }
        const I = Ume(e);
        if (void 0 !== I) throw I;
        throw e;
      }
      const ome = (0, pe.h)("task-subagent-preparation");
      function ime(e, t) {
        const r = [e, ...Une(t)].filter(e => void 0 !== e && e.length > 0);
        return r.length > 0 ? r.join("\n\n") : void 0;
      }
      function ame(e) {
        switch (e) {
          case CR.dU.CLOUD:
            return "cloud";
          case CR.dU.LOCAL:
            return "local";
          default:
            return;
        }
      }
      function cme(e, t) {
        if (void 0 !== e.machine) return jme(e.machine);
        const r = function (e) {
          switch (e) {
            case "cloud":
              return CR.dU.CLOUD;
            case "local":
              return CR.dU.LOCAL;
            default:
              return CR.dU.UNSPECIFIED;
          }
        }(e.environment);
        if (r !== CR.dU.UNSPECIFIED) return r;
        const n = Wme(t?.machine);
        return void 0 !== n ? jme(n) : t?.environment === CR.dU.CLOUD ? CR.dU.CLOUD : t?.environment === CR.dU.LOCAL ? CR.dU.LOCAL : void 0 !== t?.cloudSubagent ? CR.dU.CLOUD : CR.dU.UNSPECIFIED;
      }
      const lme = {
        mp4: "video/mp4",
        webm: "video/webm",
        mov: "video/quicktime",
        avi: "video/x-msvideo",
        mkv: "video/x-matroska",
        wmv: "video/x-ms-wmv",
        flv: "video/x-flv",
        m4v: "video/x-m4v"
      };
      function ume(e) {
        const t = function (e) {
          const t = e.split(".").pop()?.toLowerCase();
          return t ? lme[t] : void 0;
        }(e);
        if (void 0 !== t) return t;
        const r = (0, CK.lookup)(e);
        return "string" == typeof r && r.startsWith("video/") ? r : void 0;
      }
      function dme(e) {
        return new Error(`Attachment path is not trusted: ${e}. Only videos the user attached to this conversation, or files under this agent's own uploads/artifacts roots, can be passed in file_attachments — copying the file somewhere else, onto the user's computer especially, cannot make it trusted.`);
      }
      function pme(e) {
        const t = kr.posix.normalize(e.attachmentPath);
        if ((e.trustedVideoAttachmentRoots ?? []).some(e => e.startsWith("/") && e.length > 1 && t.startsWith(`${e}/`))) return t;
        const r = kr.resolve(e.attachmentPath),
          n = e.requestContext.env;
        if ([...(n?.projectFolder ? [kr.join(n.projectFolder, "uploads"), kr.join(n.projectFolder, "attachments")] : []), ...(n?.workspacePaths.flatMap(e => [kr.join(e, "uploads"), kr.join(e, "attachments")]) ?? []), n?.artifactsFolder].filter(e => void 0 !== e).some(e => function (e) {
          const t = kr.resolve(e.targetPath),
            r = kr.resolve(e.prefix);
          return t === r || t.startsWith(r + kr.sep);
        }({
          targetPath: r,
          prefix: e
        }))) return r;
        return (e.userAttachedVideoPaths ?? []).map(e => kr.resolve(e)).includes(r) ? r : void 0;
      }
      async function mme(e) {
        const t = e.resourceAccessor.get(DG.MZM),
          r = await t.execute(e.ctx, new cM._K());
        if ("success" !== r.result.case || void 0 === r.result.value.requestContext) throw new Error("Failed to validate attachment paths");
        return r.result.value.requestContext;
      }
      function hme(e) {
        return !e.isResume && !e.isSelfForkRequested && D6(e.subagentType);
      }
      async function fme(e, t, r, n, s) {
        if (0 === t.length) return;
        const o = t.some(e => void 0 !== ume(e)),
          i = !0 !== s?.skipTrustedPathValidation && o ? await mme({
            ctx: e,
            resourceAccessor: r
          }) : void 0,
          a = r.get(DG._As),
          c = [],
          l = [];
        for (const r of t) {
          const t = void 0 !== i && void 0 !== ume(r) ? pme({
            attachmentPath: r,
            requestContext: i
          }) : r;
          if (void 0 === t) throw dme(r);
          const o = new ioe.a2({
              path: t,
              toolCallId: n
            }),
            u = await a.execute(e, o, {
              execId: qz(`${n}:${t}`)
            });
          if ("success" !== u.result.case) throw new Error(`Failed to read attachment: ${t}`);
          const d = u.result.value.output;
          if ("data" !== d.case) throw new Error(`Attachment is not binary data: ${t}`);
          const p = d.value,
            m = PK(p, t),
            h = ume(t),
            f = (0, CK.lookup)(t),
            g = m ?? h ?? ("string" == typeof f ? f : void 0);
          if (!g) throw new Error(`Could not detect mime type for attachment: ${t}`);
          const y = u.result.value.outputBlobId,
            w = y && y.length > 0 ? {
              case: "blobIdWithData",
              value: {
                blobId: new Uint8Array(y),
                data: new Uint8Array(p)
              }
            } : {
              case: "data",
              value: new Uint8Array(p)
            };
          if (g.startsWith("video/")) {
            const r = s?.resolvedModelId?.trim();
            if (void 0 !== r && r.length > 0 && !$H(r)) throw new Error("Video attachments are only supported for Gemini models");
            const n = LH(s?.privacyMode) && void 0 !== s?.attachedMediaUrlProvider,
              o = n ? !0 === s?.useGeminiDeveloperVideoUpload && D6(s.subagentType) ? 1073741824 : s?.signedUrlVideoMaxBytes ?? UH({}) : s?.inlineVideoMaxBytes ?? FH({});
            if (p.length > o) throw new Error(`Video exceeds maximum size of ${o} bytes (${Math.round(o / 1024 / 1024)}MB)`);
            if (n) {
              const r = s.conversationId ?? "",
                n = await s.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(e, {
                  conversationId: r,
                  mimeType: g,
                  contentLengthBytes: p.length
                });
              await jH({
                putUrl: n.putUrl,
                data: new Uint8Array(p),
                mimeType: g,
                signal: e.signal
              }), l.push(new WM.zE({
                dataOrBlobId: {
                  case: "signedUrl",
                  value: new WM.tS({
                    url: n.getUrl,
                    key: n.key,
                    expiresAtUnixMs: n.expiresAtUnixMs,
                    refreshAfterUnixMs: n.refreshAfterUnixMs,
                    conversationId: r
                  })
                },
                uuid: qz(`video-${t}`),
                path: t,
                mimeType: g,
                fps: 4
              }));
              continue;
            }
            l.push(new WM.zE({
              dataOrBlobId: w,
              uuid: qz(`video-${t}`),
              path: t,
              mimeType: g,
              fps: 4
            }));
          } else {
            if (!g.startsWith("image/")) throw new Error(`Attachment must be image/* or video/*; got ${g} for ${t}`);
            c.push(new WM.d({
              dataOrBlobId: w,
              uuid: qz(`image-${t}`),
              path: t,
              mimeType: g
            }));
          }
        }
        return 0 !== c.length || 0 !== l.length ? new WM.xv({
          selectedImages: c,
          selectedVideos: l
        }) : void 0;
      }
      async function gme(e, t, r, n, s, o, i, a) {
        if (s) {
          const t = await r.getConversationState(e);
          if ("all" === a) return t;
          const n = Lpe(t, r.getRootPromptMessages?.() ?? [], a);
          return void 0 === n ? (ome.warn(e, "Self-fork root prompt misaligned; forking the whole conversation", {
            toolCallId: o,
            selfForkTurns: a
          }), t) : n;
        }
        if (n) {
          const t = r.restoreSubagentState(e, n);
          if (t?.conversationState) return ome.info(e, "Restored subagent conversation state", {
            toolCallId: o,
            subagentType: i,
            subagentIdToResume: n,
            turnsCount: t.conversationState.turns.length
          }), t.conversationState;
          if (void 0 !== t?.cloudSubagent) return new L.Y9z();
          ome.info(e, "Created new conversation state (restore failed)", {
            toolCallId: o,
            subagentType: i
          });
        }
        return c = t, l = await r.getConversationState(e), c.conversationStateMapper ? c.conversationStateMapper(l) : new L.Y9z();
        var c, l;
      }