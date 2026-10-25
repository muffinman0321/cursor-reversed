class fB extends YA {
        constructor() {
          super(...arguments), this.actionClass = "ResumeActionHandler", this.emptyResponseRetryAction = "ok_resume_action";
        }
        async executePendingToolCalls(e, t, r, n, s, o) {
          const i = r.getRawPendingMessages();
          if (0 === i.length) return !1;
          if (0 === r.turns.length) return !1;
          const a = r.turns[r.turns.length - 1],
            c = await a.get(e);
          if (!(c instanceof Wk)) throw new Error("Expected last turn to be an agent turn");
          const l = new mn((0, We.F)(this.interactionListener, r.getPrivacyMode()), c, o, void 0, this.config.thinkingStyle, _e(this.config)),
            u = (await c.userMessage.get(e)).mode,
            d = new Yk(),
            p = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: r,
              agentSessionId: this.config.agentSessionId,
              mcpTools: n,
              repositoryInfos: s.repositoryInfo,
              blobStore: r.getBlobStore(),
              mode: u,
              loggingContext: e,
              requestContext: s,
              fileOperationLockManager: d,
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            m = function (e) {
              const t = e.findLastIndex(e => "assistant" === e.role);
              if (-1 === t) return;
              const r = e[t];
              return {
                messages: e.slice(0, t + 1),
                lastMessage: r,
                completedToolResults: pB(e.slice(t + 1))
              };
            }(i.map(e => JSON.parse(e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED))));
          if (void 0 === m) throw new Error("No assistant message to resume from");
          const {
              messages: h,
              lastMessage: f,
              completedToolResults: y
            } = m,
            w = function (e) {
              const t = e.providerOptions?.cursor?.pendingToolExecutionContracts,
                r = new Map();
              if (null == t || "object" != typeof t) return r;
              for (const [e, n] of Object.entries(t)) {
                const t = Nx(n);
                void 0 !== t && t.toolCallId === e && r.set(e, t);
              }
              return r;
            }(f),
            {
              allowedToolNames: v,
              admittedEffectiveToolNames: _
            } = function (e) {
              const t = new Set();
              let r;
              for (const n of e.contracts) {
                r ??= new Set(n.allowedToolNames);
                for (const e of n.allowedToolNames) r.add(e);
                t.add(n.outerToolName), void 0 !== n.effectiveToolName && r.has(n.outerToolName) && t.add(n.effectiveToolName);
              }
              return {
                allowedToolNames: r,
                admittedEffectiveToolNames: t
              };
            }({
              contracts: w.values()
            }),
            b = p.getStaticTools(),
            S = void 0 === v ? b : b.filter(e => v.has(e.name) || _.has(e.name)),
            k = p.getToolExecutionSet(S),
            I = nr(k),
            x = sr(k),
            E = wx(I),
            C = {
              allTools: ur(I),
              blobStore: r.getBlobStore()
            },
            T = async e => {
              const t = [];
              if (Array.isArray(f.content)) for (const n of f.content) {
                if ("tool-call" !== n.type) continue;
                const o = y.get(n.toolCallId);
                if (void 0 !== o) {
                  t.push(Promise.resolve(o));
                  continue;
                }
                const i = w.get(n.toolCallId),
                  a = Fx({
                    toolCallId: n.toolCallId,
                    toolName: n.toolName,
                    args: n.args,
                    contract: i,
                    toolExecutionSet: k
                  }),
                  c = a.effectiveNativeToolCall?.toolName ?? a.toolName,
                  u = E[c];
                if (void 0 !== i && void 0 !== u) {
                  const e = $x({
                    contract: i,
                    tool: u,
                    descriptor: a,
                    directDynamicToolNames: x
                  });
                  if (!e.ok) {
                    t.push(Promise.resolve(Lx(a, e.reason)));
                    continue;
                  }
                }
                const d = !0 === this.config.featureFlags?.enableAgentStoreConflictNotices;
                t.push(Tx("TASK" === u?.toolIdentifier ? e.with(gt.TIN, {
                  toolCallId: n.toolCallId
                }) : e, a, E, l, {
                  repositoryInfos: s.repositoryInfo,
                  stateHandler: r,
                  workspacePaths: s.env?.workspacePaths,
                  enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
                  enableAgentStoreConflictNoticeCollector: d,
                  enableAgentStoreConflictNotices: d,
                  writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                  onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                  contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
                }, async () => {}, C, void 0, void 0, x));
              }
              return Promise.all(t);
            },
            P = await (t.runWithToolCallEventRecorder?.(e, T) ?? T(e));
          return h.push(...P), wC(e) && yC(h), c.appendPromptMessages((0, g.hr)(h, r.getPrivacyMode())), !0;
        }
        async handle(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = mB(i, (0, d.VI)(e.withName("ResumeActionHandler.handle")), !1),
              c = a.ctx,
              l = (0, hn.uw)(c);
            a.span.setAttribute("invocationId", l);
            const u = await Ev(c, t.requestContext ? (0, Ze.ROD)(t.requestContext, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0, this.resourceAccessor, Ww(this.config)),
              p = this.mergeRequestContextTools(s, u.tools);
            if ((await this.executePendingToolCalls(c, r, n, p, u, l)) && (await o(c, await n.computeNewStructure(c)), c.signal.throwIfAborted()), 0 === n.turns.length) return await n.computeNewStructure(c);
            const m = n.turns[n.turns.length - 1],
              h = await m.get(c);
            if (!(h instanceof Wk)) throw new Error("Expected last turn to be an agent turn");
            const f = h;
            return await this.runTurnLoop(c, r, n, f, this.config.toolsGenerator, p, u.repositoryInfo, u, o), await n.computeNewStructure(c);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            hB(i);
          }
        }
        async setupResumeStep(e, t, r, n, s, o) {
          const i = (0, hn.uw)(e),
            {
              requestContext: a,
              provenance: c
            } = await xv({
              parentCtx: e,
              maybeRequestContext: t.requestContext ? (0, Ze.ROD)(t.requestContext, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: Ww(this.config)
            }),
            l = this.mergeRequestContextTools(s, a.tools);
          if ((await this.executePendingToolCalls(e, r, n, l, a, i)) && (await o(e, await n.computeNewStructure(e)), e.signal.throwIfAborted()), 0 === n.turns.length) return {
            noTurns: !0
          };
          const u = n.turns[n.turns.length - 1],
            d = await u.get(e);
          if (!(d instanceof Wk)) throw new Error("Expected last turn to be an agent turn");
          return {
            turn: d,
            mergedMcpTools: l,
            requestContext: a,
            requestContextProvenance: c
          };
        }
        async handleSingleStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = mB(i, (0, d.VI)(e.withName("ResumeActionHandler.handleSingleStep")), !1),
              c = a.ctx;
            a.span.setAttribute("invocationId", (0, hn.uw)(c));
            const l = await this.setupResumeStep(c, t, r, n, s, o);
            if ("noTurns" in l) return {
              state: await n.computeNewStructure(c),
              hasToolCall: !1
            };
            const {
                turn: u,
                mergedMcpTools: p,
                requestContext: m
              } = l,
              {
                hasToolCall: h
              } = await this.runSingleStep(c, r, n, u, this.config.toolsGenerator, p, m.repositoryInfo, m, o);
            return {
              state: await n.computeNewStructure(c),
              hasToolCall: h
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            hB(i);
          }
        }
        async handleModelStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = mB(i, (0, d.VI)(e.withName("ResumeActionHandler.handleModelStep")), !1),
              c = a.ctx;
            a.span.setAttribute("invocationId", (0, hn.uw)(c));
            const l = await this.setupResumeStep(c, t, r, n, s, o);
            if ("noTurns" in l) return {
              state: await n.computeNewStructure(c),
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: []
              }
            };
            const {
                turn: u,
                mergedMcpTools: p,
                requestContext: m,
                requestContextProvenance: h
              } = l,
              {
                toolCallDescriptors: f,
                splitStepData: g
              } = await this.runModelStep(c, r, n, u, this.config.toolsGenerator, p, m.repositoryInfo, m, o);
            return {
              state: await n.computeNewStructure(c),
              toolCallDescriptors: f,
              splitStepData: {
                ...g,
                requestContextProvenance: h
              }
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            hB(i);
          }
        }
      }
      const gB = "Preferred pull request host:",
        yB = "Pull request forge (Creation Provider):";
      ["Cursor can open new pull requests on either:", "- GitHub, with the `gh` CLI (`gh pr create`)", "- Cursor Origin (Cursor's own pull-request host — not the git remote named `origin`), with the `origin` CLI (`origin pr create`)", "Prefer `gh` or `origin` over `gt`. If you use `gt`, you MUST pass `--github` or `--origin` for the intended host."].join("\n");
      const wB = new Map();
      function vB(e) {
        if (wB.has(e) || wB.size < 100) return;
        const t = wB.keys().next().value;
        void 0 !== t && wB.delete(t);
      }
      function _B(e, t) {
        if (0 === t.length) return;
        const r = wB.get(e);
        if (void 0 === r) return vB(e), void wB.set(e, t.slice(-2e4));
        wB.set(e, `${r}${t}`.slice(-2e4));
      }
      function bB(e) {
        wB.delete(e);
      }
      var SB = r(12544),
        kB = r(82590);
      const IB = /^composer-\d+(?:\.\d+)?(?:-fast)?$/,
        xB = "cursor-";
      function EB(e) {
        return "composer-1.5" === e ? yp : e;
      }
      function CB(e) {
        return IB.test(EB(e));
      }
      function TB(e, {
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
            if (!e.startsWith(xB)) return;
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
            modelId: EB(e),
            spelling: t
          }),
          d = t.get(o)?.slug;
        if (void 0 !== d) {
          const e = EB(d);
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
            modelId: yp
          };
          if (!t.endsWith("-fast")) return {
            kind: "unknown"
          };
          const r = e.slice(0, -5);
          return t.includes("composer") || ["", "auto", "default"].includes(r.toLowerCase()) ? {
            kind: "composer_hint",
            modelId: wp
          } : {
            kind: "composer_hint",
            modelId: wp,
            withoutFastSuffix: r
          };
        }(o);
      }
      const PB = (e, t) => {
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
              mimeType: Li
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
      const AB = /[{},]/,
        JB = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];
      function RB(e, t) {
        return JB.indexOf(e) - JB.indexOf(t) || e.localeCompare(t);
      }
      function BB(e) {
        const t = e.lastIndexOf("-");
        return t > 0 && t < e.length - 1 ? [e.slice(0, t), e.slice(t + 1)] : void 0;
      }
      function MB(e) {
        if (void 0 === e.description) return function (e) {
          if (e.some(e => AB.test(e))) return;
          const t = new Set(e),
            r = new Map();
          for (const e of t) {
            const n = BB(e);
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
              [r, i] = BB(e) ?? [void 0, e],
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
            t.sort(RB);
            const n = void 0 === e ? t[0] : 1 === t.length ? `${e}-${t[0]}` : `${e}-{${t.join(",")}}`;
            return void 0 === r ? n : `${n}{,${r}}`;
          }).sort() : void 0;
        }([...e.modelsBySlug.keys()]);
      }
      const qB = "<user_query>",
        OB = /<system_reminder>[\s\S]*?<\/system_reminder>/g;
      function DB(e) {
        return "user" === e.role ? function (e) {
          const t = e.content;
          if ("string" == typeof t) return [t];
          if (!Array.isArray(t)) return [];
          const r = [];
          for (const e of t) "text" === e.type && r.push(e.text);
          return r;
        }(e).join("\n") : "";
      }
      function NB(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.isSummary;
      }
      function UB(e, t, r) {
        if ("user" !== e.role || NB(e)) return;
        const n = DB(e),
          s = ms(e);
        if (!n.includes(qB) && !s) return;
        const o = s ? ys(e) : void 0,
          i = function (e) {
            return e.replace(OB, "").trim();
          }(o ?? function (e) {
            const t = e.lastIndexOf(qB);
            if (t < 0) return;
            const r = t + 12,
              n = e.indexOf("</user_query>", r);
            return e.slice(r, n < 0 ? void 0 : n);
          }(n) ?? "");
        return {
          index: t,
          query: i,
          synthetic: s && void 0 === o || (0, c.Bp)(e) || 0 === i.length || !0 === r.isSyntheticUserQuery?.(i),
          relayed: i.length > 0 && (void 0 !== o || !0 === r.isRelayedUserQuery?.(i))
        };
      }
      function FB(e, t) {
        return e.flatMap((e, r) => UB(e, r, t) ?? []);
      }
      function $B(e, t, r) {
        const n = e[0]?.index ?? r,
          s = e.filter(e => !e.synthetic);
        return "all" === t || s.length <= t ? n : s[s.length - t]?.index ?? n;
      }
      function LB(e) {
        if ("all" !== e && (!Number.isInteger(e) || e < 1)) throw new Error(`forkTurns must be "all" or a positive integer, got ${String(e)}`);
      }
      function jB(e, t, r) {
        if (LB(r), t.length !== e.rootPromptMessagesJson.length) return;
        const n = function (e, t = {}) {
            return FB(e, t).map(e => e.index);
          }(t),
          s = n[0],
          o = function (e, t, r = {}) {
            return $B(FB(e, r), t, e.length);
          }(t, r);
        if (void 0 === s || o <= s) return e;
        const i = n.filter(e => e >= o).length,
          a = e.clone();
        return a.rootPromptMessagesJson = [...e.rootPromptMessagesJson.slice(0, s), ...e.rootPromptMessagesJson.slice(o)], a.turns = e.turns.slice(-i), a;
      }
      const GB = U({
        name: "stringified_boolean"
      });
      function zB(e) {
        return "true" === e || "false" === e ? G(GB.applied("true" === e)).value : e;
      }
      function HB(e) {
        return nt.vk(zB, e ?? nt.zM());
      }
      const WB = {
        None: "none",
        ParentPin: "parent_pin",
        RequestBasedComposer: "request_based_composer"
      };
      function KB(e, t) {
        return e === WB.RequestBasedComposer && void 0 === t;
      }
      function VB(e, t, r) {
        return t === WB.ParentPin && void 0 !== r ? function (e, t) {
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
      function YB(e, t, r) {
        return e !== WB.None && void 0 !== t && r(t);
      }
      async function ZB(e) {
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
      async function QB(e) {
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
          case WB.RequestBasedComposer:
            {
              if (void 0 === r) return;
              const e = void 0 !== n && (c = n, IB.test(EB(c))) && !s(n) && o(n) && (await i(n)) ? n : void 0;
              return void 0 !== e ? a({
                candidateModelId: e,
                modelResolutionReason: "force_model_user_composer_selection",
                reasonDetails: {
                  forceModelId: r,
                  userSelectedForcedComposerModelId: e,
                  subagentModelForcePolicy: t
                }
              }) : ZB({
                forceModelId: r,
                subagentModelForcePolicy: t,
                isModelBlocked: s,
                isMaxModeCompatible: i,
                logForcedModel: a
              });
            }
          case WB.ParentPin:
            return ZB({
              forceModelId: r,
              subagentModelForcePolicy: t,
              isModelBlocked: s,
              isMaxModeCompatible: i,
              logForcedModel: a
            });
          case WB.None:
            return;
          default:
            throw new Error(`Unhandled subagent model force policy: ${String(t)}`);
        }
        var c;
      }
      class XB {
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
      const eM = (0, gt.Zg0)("agent/subagent-registry", e => new XB(), (e, t) => {});
      const tM = (0, u.h)("task-subagent-completion");
      async function rM(e, t, r, n, s, o, i) {
        const {
            ctx: a,
            blobStore: c,
            registry: l
          } = s,
          {
            subagentId: u,
            subagentRequestId: p,
            toolCallId: m,
            typeName: h,
            overriddenModelId: f,
            executionStartTime: g
          } = n,
          y = Date.now() - g;
        tM.info(a, "Subagent runStream completed", {
          toolCallId: m,
          subagentType: h,
          durationMs: y,
          finalTurnsCount: e.turns.length,
          loopCount: r.loopCount,
          subagentId: u,
          subagentRequestId: p
        }), o(a, u, i, new ts.aK_({
          conversationState: e,
          modelId: f
        })), tM.info(a, "Persisted subagent state", {
          toolCallId: m,
          subagentType: h,
          subagentId: u,
          subagentRequestId: p
        });
        const w = e.turns.slice(t),
          v = await async function (e, t, r, n) {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = bM(s, (0, d.VI)(e.withName("extractLastAssistantMessage")), !1),
                i = o.ctx;
              o.span.setAttribute("turn_count", t.length);
              for (let e = t.length - 1; e >= 0; e--) {
                const s = t[e],
                  o = await r.getBlob(i, s);
                if (void 0 === o) {
                  kM.warn(i, "Turn blob not found when extracting result", {
                    toolCallId: n.toolCallId,
                    subagentType: n.subagentType,
                    turnIndex: n.turnsOffset + e
                  });
                  continue;
                }
                const a = ts.cmU.fromBinary(o);
                if ("agentConversationTurn" === a.turn.case) {
                  const t = a.turn.value.steps,
                    s = await PM({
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
              SM(s);
            }
          }(a, w, c, {
            toolCallId: m,
            subagentType: h,
            turnsOffset: t
          }),
          _ = await async function (e, t, r) {
            const {
              toolCallCount: n
            } = await AM(e, t, r);
            return n;
          }(a, w, c),
          b = Date.now() - g;
        let S;
        void 0 === v && tM.warn(a, "Subagent completed without an assistant message", {
          toolCallId: m,
          subagentType: h,
          durationMs: b,
          newTurnsCount: w.length,
          totalTurnsCount: e.turns.length,
          toolCallCount: _,
          subagentId: u,
          subagentRequestId: p
        }), tM.info(a, "Subagent runStream iteration completed", {
          toolCallId: m,
          subagentType: h,
          durationMs: b,
          newTurnsCount: w.length,
          totalTurnsCount: e.turns.length,
          lastAssistantLength: v?.length ?? 0,
          loopCount: r.loopCount,
          subagentId: u,
          subagentRequestId: p
        });
        try {
          S = await TM({
            ...s.hookContext,
            status: "completed",
            durationMs: b,
            messageCount: e.turns.length,
            toolCallCount: _,
            summary: v,
            loopCount: r.loopCount,
            task: n.rawArgsPrompt,
            description: n.rawArgsDescription
          }), r.subagentStopCalled = !0;
        } catch (e) {
          r.subagentStopCalled = !0, tM.error(a, "Error executing subagentStop hook (success case)", e, {
            toolCallId: m,
            subagentType: h,
            subagentId: u,
            subagentRequestId: p
          });
        }
        if (void 0 !== S && S.length > 0) {
          tM.info(a, "SubagentStop hook returned followup message, continuing subagent", {
            toolCallId: m,
            subagentType: h,
            loopCount: r.loopCount + 1,
            followupMessageLength: S.length,
            subagentId: u,
            subagentRequestId: p
          }), r.loopCount++;
          const e = function ({
            followupMessage: e,
            toolCallId: t,
            loopCount: r,
            useAskMode: n,
            selectedContext: s
          }) {
            return new ts.QFf({
              action: {
                case: "userMessageAction",
                value: new ts.Vtf({
                  userMessage: new ts.RGk({
                    text: e,
                    messageId: wr(`${t}-followup-${r}`),
                    mode: n ? ts.xyI.ASK : ts.xyI.AGENT,
                    selectedContext: s
                  })
                })
              }
            });
          }({
            followupMessage: S,
            toolCallId: m,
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
            } = await AM(s, b, o),
            I = Date.now() - m,
            x = se(s);
          x.trackSubagentCompleted(s, {
            subagentType: c,
            subagentModel: l,
            parentModel: f,
            status: "success",
            durationMs: I,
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
          const E = new ts.$$B({
            result: {
              case: "success",
              value: new ts.Xg3({
                conversationSteps: S,
                agentId: a,
                durationMs: BigInt(I),
                resultSuffix: g
              })
            }
          });
          if (n.enableTaskToolHooksExec) try {
            await Ft({
              ctx: s,
              toolName: n.toolName,
              toolInput: n.postToolUseHookInput,
              toolOutput: JSON.stringify({
                status: "success",
                agentId: a,
                durationMs: I,
                messageCount: b.length,
                toolCallCount: k
              }),
              durationMs: I,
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
            tM.error(s, "Error executing postToolUse hook", e, {
              toolCallId: h,
              subagentType: r.typeName,
              subagentId: a
            });
          }
          return {
            shouldContinue: !1,
            finalResult: E
          };
        }(e, 0, n, s);
      }
      async function nM(e, t, r, n, s, o, i) {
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
        f ? tM.info(a, "Subagent runStream aborted (intentional cancellation)", g) : tM.error(a, "Subagent runStream failed with exception", e, g);
        try {
          await TM({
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
          r.subagentStopCalled = !0, tM.error(a, "Error executing subagentStop hook (error case)", e, {
            toolCallId: u,
            subagentType: d,
            subagentId: c,
            subagentRequestId: l
          });
        }
        throw e;
      }