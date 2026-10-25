function MOe(e, {
        modelsBySlug: t,
        normalizeSlugAlias: r
      }, n) {
        const o = e.trim(),
          s = function (e, t) {
            const r = e.trim();
            return function (e) {
              return ![...e.keys()].some(e => e !== e.toLowerCase() || e.includes("_"));
            }(t) ? r.toLowerCase().replaceAll("_", "-") : r;
          }(e, t),
          i = r?.(s) ?? s,
          a = function (e, t, r) {
            if (!e.startsWith(IOe)) return;
            const n = e.slice(7);
            if (!t(n)) return;
            const o = r?.(n) ?? n;
            return o === n || o === e ? n : void 0;
          }(s, e => t.has(e) || e === n, r),
          l = t.has(s),
          c = i !== s && !l;
        if (void 0 !== n) {
          const e = e => ({
            kind: "parent",
            modelId: n,
            spelling: e
          });
          if (o === n) return e("exact");
          if (i === n) return e(c ? "catalog_alias" : "normalized");
          if (!l && !t.has(i) && a === n) return e("cursor_prefix");
        }
        const u = (e, t) => ({
            kind: "listed",
            modelId: AOe(e),
            spelling: t
          }),
          d = t.get(s)?.slug;
        if (void 0 !== d) {
          const e = AOe(d);
          return {
            kind: "listed",
            modelId: e,
            spelling: e === o ? "exact" : "normalized"
          };
        }
        const p = function (e, t, r) {
          if (void 0 === r) return;
          const n = r(e);
          return n !== e ? t.get(n)?.slug : void 0;
        }(s, t, r);
        if (void 0 !== p) return u(p, "catalog_alias");
        const h = void 0 === a ? void 0 : t.get(a)?.slug;
        return void 0 !== h ? u(h, "cursor_prefix") : function (e) {
          const t = e.toLowerCase();
          if ("default" === t || "auto" === t) return {
            kind: "composer_hint",
            modelId: F5
          };
          if (!t.endsWith("-fast")) return {
            kind: "unknown"
          };
          const r = e.slice(0, -5);
          return t.includes("composer") || ["", "auto", "default"].includes(r.toLowerCase()) ? {
            kind: "composer_hint",
            modelId: L5
          } : {
            kind: "composer_hint",
            modelId: L5,
            withoutFastSuffix: r
          };
        }(s);
      }
      const ROe = (e, t) => {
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
              screenshotPath: o,
              screenshot: s
            } = n;
            void 0 !== o && "" !== o && void 0 !== s && "" !== s && t.set(o, {
              base64: s,
              mimeType: lQ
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
                const o = n[1];
                void 0 !== o && r.push({
                  filepath: o,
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
          let o = 0;
          for (const s of r) {
            const r = e.slice(o, s.endIndex);
            "" !== r && n.push({
              type: "text",
              text: r
            });
            const i = t.get(s.filepath);
            void 0 !== i && n.push({
              type: "image",
              data: i.base64,
              mimeType: i.mimeType
            }), o = s.endIndex;
          }
          const s = e.slice(o);
          return "" !== s && n.push({
            type: "text",
            text: s
          }), n;
        })(e, r);
        return {
          content: n,
          isError: !1
        };
      };
      function OOe(e, t, r) {
        const n = new Map();
        for (const r of Object.values(e)) t?.(r.slug) || n.set(r.slug, r);
        return {
          modelsBySlug: n,
          description: r
        };
      }
      const DOe = /[{},]/,
        NOe = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];
      function FOe(e, t) {
        return NOe.indexOf(e) - NOe.indexOf(t) || e.localeCompare(t);
      }
      function LOe(e) {
        const t = e.lastIndexOf("-");
        return t > 0 && t < e.length - 1 ? [e.slice(0, t), e.slice(t + 1)] : void 0;
      }
      function UOe(e) {
        if (void 0 === e.description) return function (e) {
          if (e.some(e => DOe.test(e))) return;
          const t = new Set(e),
            r = new Map();
          for (const e of t) {
            const n = LOe(e);
            if (void 0 === n || !t.has(n[0])) continue;
            const o = r.get(n[0]) ?? [];
            o.push(`-${n[1]}`), r.set(n[0], o);
          }
          const n = new Map(),
            o = new Set();
          for (const [e, t] of r) {
            const [s] = t,
              i = `${e}${s}`;
            1 !== t.length || r.has(i) || (n.set(e, s), o.add(i));
          }
          const s = new Map();
          for (const e of t) {
            if (o.has(e)) continue;
            const t = n.get(e),
              [r, i] = LOe(e) ?? [void 0, e],
              a = void 0 === r ? `\0${e}` : `${r}\0${t ?? ""}`,
              l = s.get(a);
            void 0 === l ? s.set(a, {
              prefix: r,
              values: [i],
              optionalSuffix: t
            }) : l.values.push(i);
          }
          return s.size !== t.size ? [...s.values()].map(({
            prefix: e,
            values: t,
            optionalSuffix: r
          }) => {
            t.sort(FOe);
            const n = void 0 === e ? t[0] : 1 === t.length ? `${e}-${t[0]}` : `${e}-{${t.join(",")}}`;
            return void 0 === r ? n : `${n}{,${r}}`;
          }).sort() : void 0;
        }([...e.modelsBySlug.keys()]);
      }
      const BOe = "<user_query>",
        $Oe = /<system_reminder>[\s\S]*?<\/system_reminder>/g;
      function qOe(e) {
        return "user" === e.role ? function (e) {
          const t = e.content;
          if ("string" == typeof t) return [t];
          if (!Array.isArray(t)) return [];
          const r = [];
          for (const e of t) "text" === e.type && r.push(e.text);
          return r;
        }(e).join("\n") : "";
      }
      function jOe(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.isSummary;
      }
      function JOe(e, t, r) {
        if ("user" !== e.role || jOe(e)) return;
        const n = qOe(e),
          o = pK(e);
        if (!n.includes(BOe) && !o) return;
        const s = o ? gK(e) : void 0,
          i = function (e) {
            return e.replace($Oe, "").trim();
          }(s ?? function (e) {
            const t = e.lastIndexOf(BOe);
            if (t < 0) return;
            const r = t + 12,
              n = e.indexOf("</user_query>", r);
            return e.slice(r, n < 0 ? void 0 : n);
          }(n) ?? "");
        return {
          index: t,
          query: i,
          synthetic: o && void 0 === s || hp(e) || 0 === i.length || !0 === r.isSyntheticUserQuery?.(i),
          relayed: i.length > 0 && (void 0 !== s || !0 === r.isRelayedUserQuery?.(i))
        };
      }
      function zOe(e, t) {
        return e.flatMap((e, r) => JOe(e, r, t) ?? []);
      }
      function HOe(e, t, r) {
        const n = e[0]?.index ?? r,
          o = e.filter(e => !e.synthetic);
        return "all" === t || o.length <= t ? n : o[o.length - t]?.index ?? n;
      }
      function WOe(e) {
        if ("all" !== e && (!Number.isInteger(e) || e < 1)) throw new Error(`forkTurns must be "all" or a positive integer, got ${String(e)}`);
      }
      function GOe(e, t, r) {
        if (WOe(r), t.length !== e.rootPromptMessagesJson.length) return;
        const n = function (e, t = {}) {
            return zOe(e, t).map(e => e.index);
          }(t),
          o = n[0],
          s = function (e, t, r = {}) {
            return HOe(zOe(e, r), t, e.length);
          }(t, r);
        if (void 0 === o || s <= o) return e;
        const i = n.filter(e => e >= s).length,
          a = e.clone();
        return a.rootPromptMessagesJson = [...e.rootPromptMessagesJson.slice(0, o), ...e.rootPromptMessagesJson.slice(s)], a.turns = e.turns.slice(-i), a;
      }
      const YOe = $m({
        name: "stringified_boolean"
      });
      function VOe(e) {
        return "true" === e || "false" === e ? Hm(YOe.applied("true" === e)).value : e;
      }
      function KOe(e) {
        return ys.vk(VOe, e ?? ys.zM());
      }
      const ZOe = "none",
        XOe = "parent_pin",
        QOe = "request_based_composer";
      function eDe(e, t) {
        return e === QOe && void 0 === t;
      }
      function tDe(e, t, r) {
        return t === XOe && void 0 !== r ? function (e, t) {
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
      function rDe(e, t, r) {
        return e !== ZOe && void 0 !== t && r(t);
      }
      async function nDe(e) {
        const {
          forceModelId: t,
          subagentModelForcePolicy: r,
          isModelBlocked: n,
          isMaxModeCompatible: o,
          logForcedModel: s
        } = e;
        if (void 0 !== t && !n(t) && (await o(t))) return s({
          candidateModelId: t,
          modelResolutionReason: "force_model",
          reasonDetails: {
            forceModelId: t,
            subagentModelForcePolicy: r
          }
        });
      }
      async function oDe(e) {
        const {
          subagentModelForcePolicy: t,
          forceModelId: r,
          userRequestedModelId: n,
          isModelBlocked: o,
          isModelValid: s,
          isMaxModeCompatible: i,
          logForcedModel: a
        } = e;
        switch (t) {
          case QOe:
            {
              if (void 0 === r) return;
              const e = void 0 !== n && (l = n, COe.test(AOe(l))) && !o(n) && s(n) && (await i(n)) ? n : void 0;
              return void 0 !== e ? a({
                candidateModelId: e,
                modelResolutionReason: "force_model_user_composer_selection",
                reasonDetails: {
                  forceModelId: r,
                  userSelectedForcedComposerModelId: e,
                  subagentModelForcePolicy: t
                }
              }) : nDe({
                forceModelId: r,
                subagentModelForcePolicy: t,
                isModelBlocked: o,
                isMaxModeCompatible: i,
                logForcedModel: a
              });
            }
          case XOe:
            return nDe({
              forceModelId: r,
              subagentModelForcePolicy: t,
              isModelBlocked: o,
              isMaxModeCompatible: i,
              logForcedModel: a
            });
          case ZOe:
            return;
          default:
            throw new Error(`Unhandled subagent model force policy: ${String(t)}`);
        }
        var l;
      }
      class sDe {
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
      const iDe = (0, GW.Zg0)("agent/subagent-registry", e => new sDe(), (e, t) => {});
      const aDe = (0, dt.h)("task-subagent-completion");
      async function lDe(e, t, r, n, o, s, i) {
        const {
            ctx: a,
            blobStore: l,
            registry: c
          } = o,
          {
            subagentId: u,
            subagentRequestId: d,
            toolCallId: p,
            typeName: h,
            overriddenModelId: m,
            executionStartTime: f
          } = n,
          g = Date.now() - f;
        aDe.info(a, "Subagent runStream completed", {
          toolCallId: p,
          subagentType: h,
          durationMs: g,
          finalTurnsCount: e.turns.length,
          loopCount: r.loopCount,
          subagentId: u,
          subagentRequestId: d
        }), s(a, u, i, new X.aK_({
          conversationState: e,
          modelId: m
        })), aDe.info(a, "Persisted subagent state", {
          toolCallId: p,
          subagentType: h,
          subagentId: u,
          subagentRequestId: d
        });
        const y = e.turns.slice(t),
          v = await async function (e, t, r, n) {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const s = CDe(o, (0, ph.VI)(e.withName("extractLastAssistantMessage")), !1),
                i = s.ctx;
              s.span.setAttribute("turn_count", t.length);
              for (let e = t.length - 1; e >= 0; e--) {
                const o = t[e],
                  s = await r.getBlob(i, o);
                if (void 0 === s) {
                  ADe.warn(i, "Turn blob not found when extracting result", {
                    toolCallId: n.toolCallId,
                    subagentType: n.subagentType,
                    turnIndex: n.turnsOffset + e
                  });
                  continue;
                }
                const a = X.cmU.fromBinary(s);
                if ("agentConversationTurn" === a.turn.case) {
                  const t = a.turn.value.steps,
                    o = await NDe({
                      ctx: i,
                      stepBlobIds: t,
                      blobStore: r,
                      logContext: {
                        toolCallId: n.toolCallId,
                        subagentType: n.subagentType,
                        turnIndex: n.turnsOffset + e
                      }
                    });
                  for (let e = o.length - 1; e >= 0; e--) {
                    const t = o[e];
                    if ("assistantMessage" === t.message.case) return t.message.value.text;
                  }
                }
              }
              return;
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              IDe(o);
            }
          }(a, y, l, {
            toolCallId: p,
            subagentType: h,
            turnsOffset: t
          }),
          w = await async function (e, t, r) {
            const {
              toolCallCount: n
            } = await FDe(e, t, r);
            return n;
          }(a, y, l),
          b = Date.now() - f;
        let _;
        void 0 === v && aDe.warn(a, "Subagent completed without an assistant message", {
          toolCallId: p,
          subagentType: h,
          durationMs: b,
          newTurnsCount: y.length,
          totalTurnsCount: e.turns.length,
          toolCallCount: w,
          subagentId: u,
          subagentRequestId: d
        }), aDe.info(a, "Subagent runStream iteration completed", {
          toolCallId: p,
          subagentType: h,
          durationMs: b,
          newTurnsCount: y.length,
          totalTurnsCount: e.turns.length,
          lastAssistantLength: v?.length ?? 0,
          loopCount: r.loopCount,
          subagentId: u,
          subagentRequestId: d
        });
        try {
          _ = await DDe({
            ...o.hookContext,
            status: "completed",
            durationMs: b,
            messageCount: e.turns.length,
            toolCallCount: w,
            summary: v,
            loopCount: r.loopCount,
            task: n.rawArgsPrompt,
            description: n.rawArgsDescription
          }), r.subagentStopCalled = !0;
        } catch (e) {
          r.subagentStopCalled = !0, aDe.error(a, "Error executing subagentStop hook (success case)", e, {
            toolCallId: p,
            subagentType: h,
            subagentId: u,
            subagentRequestId: d
          });
        }
        if (void 0 !== _ && _.length > 0) {
          aDe.info(a, "SubagentStop hook returned followup message, continuing subagent", {
            toolCallId: p,
            subagentType: h,
            loopCount: r.loopCount + 1,
            followupMessageLength: _.length,
            subagentId: u,
            subagentRequestId: d
          }), r.loopCount++;
          const e = function ({
            followupMessage: e,
            toolCallId: t,
            loopCount: r,
            useAskMode: n,
            selectedContext: o
          }) {
            return new X.QFf({
              action: {
                case: "userMessageAction",
                value: new X.Vtf({
                  userMessage: new X.RGk({
                    text: e,
                    messageId: _Y(`${t}-followup-${r}`),
                    mode: n ? X.xyI.ASK : X.xyI.AGENT,
                    selectedContext: o
                  })
                })
              }
            });
          }({
            followupMessage: _,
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
              ctx: o,
              blobStore: s,
              registry: i
            } = n,
            {
              subagentId: a,
              analyticsSubagentType: l,
              overriddenModelId: c,
              effectiveReadonly: u,
              isParallel: d,
              initialTurnsCount: p,
              executionStartTime: h,
              toolCallId: m,
              parentModelName: f,
              resultSuffix: g,
              plugin: y,
              marketplace: v,
              pluginId: w,
              marketplaceId: b
            } = r,
            _ = e.turns.slice(p),
            {
              conversationSteps: S,
              toolCallCount: x
            } = await FDe(o, _, s),
            k = Date.now() - h,
            T = lf(o);
          T.trackSubagentCompleted(o, {
            subagentType: l,
            subagentModel: c,
            parentModel: f,
            status: "success",
            durationMs: k,
            messageCount: _.length,
            toolCallCount: x,
            isReadonly: u,
            isParallel: d,
            toolCallId: m,
            plugin: y,
            marketplace: v,
            pluginId: w,
            marketplaceId: b
          }), i.cleanup(a);
          const E = new X.$$B({
            result: {
              case: "success",
              value: new X.Xg3({
                conversationSteps: S,
                agentId: a,
                durationMs: BigInt(k),
                resultSuffix: g
              })
            }
          });
          if (n.enableTaskToolHooksExec) try {
            await JG({
              ctx: o,
              toolName: n.toolName,
              toolInput: n.postToolUseHookInput,
              toolOutput: JSON.stringify({
                status: "success",
                agentId: a,
                durationMs: k,
                messageCount: _.length,
                toolCallCount: x
              }),
              durationMs: k,
              requestContext: {
                toolCallId: m,
                model: c
              },
              options: {
                resourceAccessor: n.resourceAccessor,
                enableExecuteHookExec: n.enableTaskToolHooksExec,
                configuredSteps: n.configuredSteps
              }
            });
          } catch (e) {
            aDe.error(o, "Error executing postToolUse hook", e, {
              toolCallId: m,
              subagentType: r.typeName,
              subagentId: a
            });
          }
          return {
            shouldContinue: !1,
            finalResult: E
          };
        }(e, 0, n, o);
      }
      async function cDe(e, t, r, n, o, s, i) {
        const {
            ctx: a
          } = o,
          {
            subagentId: l,
            subagentRequestId: c,
            toolCallId: u,
            typeName: d,
            overriddenModelId: p,
            executionStartTime: h
          } = n,
          m = Date.now() - h,
          f = s && !0 === i?.intentional,
          g = {
            toolCallId: u,
            subagentType: d,
            modelId: p,
            durationMs: m,
            subagentId: l,
            subagentRequestId: c,
            intentionalAbort: f,
            abortReason: i?.reason,
            errorName: e instanceof Error ? e.name : "unknown",
            errorMessage: e instanceof Error ? e.message : String(e),
            errorStack: e instanceof Error ? e.stack : void 0
          };
        f ? aDe.info(a, "Subagent runStream aborted (intentional cancellation)", g) : aDe.error(a, "Subagent runStream failed with exception", e, g);
        try {
          await DDe({
            ...o.hookContext,
            status: "error",
            durationMs: m,
            messageCount: t.turns.length,
            toolCallCount: 0,
            errorMessage: e instanceof Error ? e.message : String(e),
            loopCount: r.loopCount,
            task: n.rawArgsPrompt,
            description: n.rawArgsDescription
          }), r.subagentStopCalled = !0;
        } catch (e) {
          r.subagentStopCalled = !0, aDe.error(a, "Error executing subagentStop hook (error case)", e, {
            toolCallId: u,
            subagentType: d,
            subagentId: l,
            subagentRequestId: c
          });
        }
        throw e;
      }
      async function uDe(e, t, r, n, o, s, i) {
        const {
            ctx: a,
            registry: l
          } = o,
          {
            subagentId: c,
            subagentRequestId: u,
            toolCallId: d,
            typeName: p,
            analyticsSubagentType: h,
            overriddenModelId: m,
            effectiveReadonly: f,
            isParallel: g,
            executionStartTime: y,
            parentModelName: v,
            plugin: w,
            marketplace: b,
            pluginId: _,
            marketplaceId: S
          } = n,
          x = Date.now() - y,
          k = s && !0 === i?.intentional,
          T = {
            toolCallId: d,
            subagentType: p,
            durationMs: x,
            subagentId: c,
            subagentRequestId: u,
            intentionalAbort: k,
            abortReason: i?.reason,
            errorName: e instanceof Error ? e.name : "unknown",
            errorMessage: e instanceof Error ? e.message : String(e),
            errorStack: e instanceof Error ? e.stack : void 0,
            taskErrorShape: qDe(e)
          };
        if (k ? aDe.info(a, "Task tool execution aborted (intentional cancellation)", T) : aDe.error(a, "Task tool execution failed with exception", e, T), r.runStreamCompleted && !r.subagentStopCalled && void 0 !== c && void 0 !== m) try {
          await DDe({
            ...o.hookContext,
            status: "error",
            durationMs: x,
            messageCount: t?.turns.length ?? 0,
            toolCallCount: 0,
            errorMessage: e instanceof Error ? e.message : String(e),
            loopCount: r.loopCount,
            task: n.rawArgsPrompt,
            description: n.rawArgsDescription
          });
        } catch (e) {
          aDe.error(a, "Error executing subagentStop hook (post-execution error case)", e, {
            toolCallId: d,
            subagentType: p,
            subagentId: c,
            subagentRequestId: u
          });
        }
        if (lf(a).trackSubagentCompleted(a, {
          subagentType: h,
          subagentModel: m,
          parentModel: v,
          status: "error",
          durationMs: x,
          messageCount: t?.turns.length ?? 0,
          toolCallCount: 0,
          isReadonly: f,
          isParallel: g,
          toolCallId: d,
          plugin: w,
          marketplace: b,
          pluginId: _,
          marketplaceId: S
        }), l.cleanup(c), o.enableTaskToolHooksExec) try {
          await zG({
            ctx: a,
            toolName: o.toolName,
            toolInput: o.postToolUseHookInput,
            errorMessage: e instanceof Error ? e.message : String(e),
            failureType: "error",
            durationMs: x,
            isInterrupt: !1,
            requestContext: {
              toolCallId: d,
              model: m
            },
            options: {
              resourceAccessor: o.resourceAccessor,
              enableExecuteHookExec: o.enableTaskToolHooksExec,
              configuredSteps: o.configuredSteps
            }
          });
        } catch (e) {
          aDe.error(a, "Error executing postToolUseFailure hook", e, {
            toolCallId: d,
            subagentType: p,
            subagentId: c
          });
        }
        if (function (e, t, r) {
          if (!tm(e) || r) return !1;
          const n = WDe(t);
          if (void 0 !== n && n.classification === cY.PROVIDER_ERROR) return !0;
          const o = kG(t);
          return o === Ih.Unavailable || o === Ih.DeadlineExceeded || o === Ih.ResourceExhausted;
        }(a, e, r.runStreamCompleted)) {
          const t = e instanceof Error ? e : new Error(String(e));
          throw new qY(t.message, {
            cause: t
          });
        }
        const E = WDe(e);
        if (void 0 !== E) throw E;
        throw e;
      }
      const dDe = (0, dt.h)("task-subagent-preparation");
      function pDe(e, t) {
        const r = [e, ...Qke(t)].filter(e => void 0 !== e && e.length > 0);
        return r.length > 0 ? r.join("\n\n") : void 0;
      }
      function hDe(e) {
        switch (e) {
          case q.dU.CLOUD:
            return "cloud";
          case q.dU.LOCAL:
            return "local";
          default:
            return;
        }
      }
      function mDe(e, t) {
        if (void 0 !== e.machine) return VDe(e.machine);
        const r = function (e) {
          switch (e) {
            case "cloud":
              return q.dU.CLOUD;
            case "local":
              return q.dU.LOCAL;
            default:
              return q.dU.UNSPECIFIED;
          }
        }(e.environment);
        if (r !== q.dU.UNSPECIFIED) return r;
        const n = XDe(t?.machine);
        return void 0 !== n ? VDe(n) : t?.environment === q.dU.CLOUD ? q.dU.CLOUD : t?.environment === q.dU.LOCAL ? q.dU.LOCAL : void 0 !== t?.cloudSubagent ? q.dU.CLOUD : q.dU.UNSPECIFIED;
      }
      const fDe = {
        mp4: "video/mp4",
        webm: "video/webm",
        mov: "video/quicktime",
        avi: "video/x-msvideo",
        mkv: "video/x-matroska",
        wmv: "video/x-ms-wmv",
        flv: "video/x-flv",
        m4v: "video/x-m4v"
      };
      function gDe(e) {
        const t = function (e) {
          const t = e.split(".").pop()?.toLowerCase();
          return t ? fDe[t] : void 0;
        }(e);
        if (void 0 !== t) return t;
        const r = (0, dZ.lookup)(e);
        return "string" == typeof r && r.startsWith("video/") ? r : void 0;
      }
      function yDe(e) {
        return new Error(`Attachment path is not trusted: ${e}. Only videos the user attached to this conversation, or files under this agent's own uploads/artifacts roots, can be passed in file_attachments — copying the file somewhere else, onto the user's computer especially, cannot make it trusted.`);
      }
      function vDe(e) {
        const t = xn.posix.normalize(e.attachmentPath);
        if ((e.trustedVideoAttachmentRoots ?? []).some(e => e.startsWith("/") && e.length > 1 && t.startsWith(`${e}/`))) return t;
        const r = xn.resolve(e.attachmentPath),
          n = e.requestContext.env;
        if ([...(n?.projectFolder ? [xn.join(n.projectFolder, "uploads"), xn.join(n.projectFolder, "attachments")] : []), ...(n?.workspacePaths.flatMap(e => [xn.join(e, "uploads"), xn.join(e, "attachments")]) ?? []), n?.artifactsFolder].filter(e => void 0 !== e).some(e => function (e) {
          const t = xn.resolve(e.targetPath),
            r = xn.resolve(e.prefix);
          return t === r || t.startsWith(r + xn.sep);
        }({
          targetPath: r,
          prefix: e
        }))) return r;
        return (e.userAttachedVideoPaths ?? []).map(e => xn.resolve(e)).includes(r) ? r : void 0;
      }
      async function wDe(e) {
        const t = e.resourceAccessor.get(GW.MZM),
          r = await t.execute(e.ctx, new Q._K());
        if ("success" !== r.result.case || void 0 === r.result.value.requestContext) throw new Error("Failed to validate attachment paths");
        return r.result.value.requestContext;
      }
      function bDe(e) {
        return !e.isResume && !e.isSelfForkRequested && eve(e.subagentType);
      }
      async function _De(e, t, r, n, o) {
        if (0 === t.length) return;
        const s = t.some(e => void 0 !== gDe(e)),
          i = !0 !== o?.skipTrustedPathValidation && s ? await wDe({
            ctx: e,
            resourceAccessor: r
          }) : void 0,
          a = r.get(GW._As),
          l = [],
          c = [];
        for (const r of t) {
          const t = void 0 !== i && void 0 !== gDe(r) ? vDe({
            attachmentPath: r,
            requestContext: i
          }) : r;
          if (void 0 === t) throw yDe(r);
          const s = new mG.a2({
              path: t,
              toolCallId: n
            }),
            u = await a.execute(e, s, {
              execId: _Y(`${n}:${t}`)
            });
          if ("success" !== u.result.case) throw new Error(`Failed to read attachment: ${t}`);
          const d = u.result.value.output;
          if ("data" !== d.case) throw new Error(`Attachment is not binary data: ${t}`);
          const p = d.value,
            h = pZ(p, t),
            m = gDe(t),
            f = (0, dZ.lookup)(t),
            g = h ?? m ?? ("string" == typeof f ? f : void 0);
          if (!g) throw new Error(`Could not detect mime type for attachment: ${t}`);
          const y = u.result.value.outputBlobId,
            v = y && y.length > 0 ? {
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
            const r = o?.resolvedModelId?.trim();
            if (void 0 !== r && r.length > 0 && !TK(r)) throw new Error("Video attachments are only supported for Gemini models");
            const n = kK(o?.privacyMode) && void 0 !== o?.attachedMediaUrlProvider,
              s = n ? !0 === o?.useGeminiDeveloperVideoUpload && eve(o.subagentType) ? 1073741824 : o?.signedUrlVideoMaxBytes ?? xK({}) : o?.inlineVideoMaxBytes ?? SK({});
            if (p.length > s) throw new Error(`Video exceeds maximum size of ${s} bytes (${Math.round(s / 1024 / 1024)}MB)`);
            if (n) {
              const r = o.conversationId ?? "",
                n = await o.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(e, {
                  conversationId: r,
                  mimeType: g,
                  contentLengthBytes: p.length
                });
              await EK({
                putUrl: n.putUrl,
                data: new Uint8Array(p),
                mimeType: g,
                signal: e.signal
              }), c.push(new ee.zE({
                dataOrBlobId: {
                  case: "signedUrl",
                  value: new ee.tS({
                    url: n.getUrl,
                    key: n.key,
                    expiresAtUnixMs: n.expiresAtUnixMs,
                    refreshAfterUnixMs: n.refreshAfterUnixMs,
                    conversationId: r
                  })
                },
                uuid: _Y(`video-${t}`),
                path: t,
                mimeType: g,
                fps: 4
              }));
              continue;
            }
            c.push(new ee.zE({
              dataOrBlobId: v,
              uuid: _Y(`video-${t}`),
              path: t,
              mimeType: g,
              fps: 4
            }));
          } else {
            if (!g.startsWith("image/")) throw new Error(`Attachment must be image/* or video/*; got ${g} for ${t}`);
            l.push(new ee.d({
              dataOrBlobId: v,
              uuid: _Y(`image-${t}`),
              path: t,
              mimeType: g
            }));
          }
        }
        return 0 !== l.length || 0 !== c.length ? new ee.xv({
          selectedImages: l,
          selectedVideos: c
        }) : void 0;
      }
      async function SDe(e, t, r, n, o, s, i, a) {
        if (o) {
          const t = await r.getConversationState(e);
          if ("all" === a) return t;
          const n = GOe(t, r.getRootPromptMessages?.() ?? [], a);
          return void 0 === n ? (dDe.warn(e, "Self-fork root prompt misaligned; forking the whole conversation", {
            toolCallId: s,
            selfForkTurns: a
          }), t) : n;
        }
        if (n) {
          const t = r.restoreSubagentState(e, n);
          if (t?.conversationState) return dDe.info(e, "Restored subagent conversation state", {
            toolCallId: s,
            subagentType: i,
            subagentIdToResume: n,
            turnsCount: t.conversationState.turns.length
          }), t.conversationState;
          if (void 0 !== t?.cloudSubagent) return new X.Y9z();
          dDe.info(e, "Created new conversation state (restore failed)", {
            toolCallId: s,
            subagentType: i
          });
        }
        return l = t, c = await r.getConversationState(e), l.conversationStateMapper ? l.conversationStateMapper(c) : new X.Y9z();
        var l, c;
      }