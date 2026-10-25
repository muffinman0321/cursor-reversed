function vFe(e, t) {
        const r = Iz(e, Zt.UNSAFE_ALWAYS_ALLOWED),
          n = t.trustedUserMessageTextPrefixes.find(e => r.text.startsWith(e));
        if (void 0 === n && (!0 === t.trustedUserMessagesOnly || t.excludedUserMessageTextPrefixes.some(e => r.text.startsWith(e)))) return;
        if (r.simulatedMsgReason === X.c_h.BACKGROUND_TASK_COMPLETION || r.simulatedMsgReason === X.c_h.GOAL_CONTINUATION) return;
        const o = r.text.slice(n?.length ?? 0).trim();
        let s = o.length > 0 ? o : void 0;
        if (void 0 !== s && void 0 !== t.projectUserMessageText && (s = t.projectUserMessageText(s)), !0 === r.isSimulatedMsg) {
          const e = sZ({
            selectedContext: r.selectedContext ?? new ee.xv(),
            simulatedMsgReason: r.simulatedMsgReason
          }).map(e => e.text.trim()).filter(e => e.length > 0).join("\n\n").trim();
          e.length > 0 && (s = e);
        }
        if (!t.includeInvokedWorkflowFilesAnnotation) return s;
        const i = function (e) {
            if (void 0 === e) return [];
            const t = new Set(),
              r = e.selectedSkills ?? [];
            if (r.length > 0) {
              for (const e of r) {
                const r = e.fullPath?.trim();
                void 0 !== r && r.length > 0 && t.add(r);
              }
              return [...t];
            }
            return [...t];
          }(r.selectedContext),
          a = [...new Set([...i, ...t.currentTurnInvokedSkillPaths])],
          l = function (e) {
            if (void 0 === e) return [];
            const t = new Set();
            for (const r of e.cursorCommands) {
              const e = r.fullPath?.trim();
              void 0 !== e && e.length > 0 && t.add(e);
            }
            return [...t];
          }(r.selectedContext);
        return 0 === a.length && 0 === l.length ? s : function (e, t) {
          const r = [];
          t.skillPaths.length > 0 && r.push([pFe, ...t.skillPaths.map(e => `- ${e}`), hFe].join("\n")), t.commandPaths.length > 0 && r.push([mFe, ...t.commandPaths.map(e => `- ${e}`), fFe].join("\n"));
          const n = r.join("\n\n");
          return void 0 !== e && e.length > 0 ? `${n}\n\n${e}` : n;
        }(s, {
          skillPaths: a,
          commandPaths: l
        });
      }
      async function wFe(e, t, r, n, o) {
        const s = [];
        let i = !0;
        const a = o ? function (e) {
          const t = new Set(),
            r = e.rootPromptBuilder.getState();
          for (let e = r.length - 1; e >= 0; e--) {
            const n = Dr(r[e], Zt.UNSAFE_ALWAYS_ALLOWED);
            if ("user" === n.role) {
              for (const e of yFe(n)) {
                for (const r of gFe(e)) t.add(r);
                if (e.includes("</manually_attached_skills>")) return [...t];
              }
              return [...t];
            }
          }
          return [];
        }(t) : [];
        for (let l = t.turns.length - 1; l >= 0 && s.length < r; l--) {
          const r = await t.turns[l].get(e);
          if (!(r instanceof lke)) continue;
          const c = vFe(await r.userMessage.get(e), {
            includeInvokedWorkflowFilesAnnotation: o && i,
            currentTurnInvokedSkillPaths: i ? a : [],
            ...n
          });
          i = !1, void 0 !== c && s.push({
            content: c,
            place: [l, -1]
          });
        }
        return s.toReversed();
      }
      function bFe(e, t) {
        if ("success" !== t?.result.case) return;
        const r = new Map((e?.questions ?? []).map(e => [e.id, e])),
          n = [];
        for (const e of t.result.value.answers) {
          const t = r.get(e.questionId),
            o = new Map((t?.options ?? []).map(e => [e.id, e.label])),
            s = e.selectedOptionIds.map(e => o.get(e) ?? e),
            i = e.freeformText?.trim();
          if (void 0 !== i && i.length > 0 && s.push(i), 0 === s.length) continue;
          const a = t?.prompt.trim(),
            l = s.join(", ");
          n.push(void 0 !== a && a.length > 0 ? `Q: ${a}\nA: ${l}` : `A: ${l}`);
        }
        return n.length > 0 ? n.join("\n\n") : void 0;
      }
      async function _Fe(e, t, r, n) {
        const o = t.turns.length - 1,
          s = t.turns.at(-1);
        if (!s) return [];
        const i = await s.get(e);
        if (!(i instanceof lke)) return [];
        const a = [];
        let l = 0;
        for (let t = i.steps.length - 1; t >= 0 && l < n && a.length < r; t--) {
          l++;
          const r = await i.steps[t].get(e);
          if ("toolCall" !== r.message.case || "askQuestionToolCall" !== r.message.value.tool.case) continue;
          const n = r.message.value.tool.value,
            s = bFe(void 0 !== n.args ? xg(n.args, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0, void 0 !== n.result ? Cg(n.result, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0);
          void 0 !== s && a.push({
            content: s,
            place: [o, t]
          });
        }
        return a.toReversed();
      }
      function SFe(e) {
        return {
          excludedUserMessageTextPrefixes: e?.excludedUserMessageTextPrefixes ?? [],
          trustedUserMessageTextPrefixes: e?.trustedUserMessageTextPrefixes ?? [],
          trustedUserMessagesOnly: e?.trustedUserMessagesOnly ?? !1,
          projectUserMessageText: e?.projectUserMessageText
        };
      }
      const xFe = {
        maxAssistantMessages: 2,
        maxUserMessages: 2,
        maxQuestionResults: 2,
        maxQuestionSteps: 50
      };
      async function kFe(e, t) {
        try {
          return await async function (e, t, r = xFe, n = e => function (e, t = {
            maxChars: 8e3,
            maxAssistantMessages: 2,
            maxUserMessages: 2,
            maxQuestionMessages: 2
          }) {
            const r = t.maxQuestionMessages ?? 2;
            let n = e.filter(e => "assistant" === e.role).slice(-t.maxAssistantMessages),
              o = e.filter(e => "user" === e.role).slice(-t.maxUserMessages),
              s = e.filter(e => "user_answer" === e.role).slice(-r),
              i = e.filter(e => "computer" === e.role);
            const a = new Map(),
              l = () => {
                const t = new Set(n),
                  r = new Set(o),
                  l = new Set(s),
                  c = new Set(i);
                return e.flatMap(e => ("assistant" === e.role ? t.has(e) : "user_answer" === e.role ? l.has(e) : "computer" === e.role ? c.has(e) : r.has(e)) ? [{
                  ...e,
                  content: a.get(e) ?? e.content
                }] : []);
              };
            let c = l();
            const u = e => e.reduce((e, t) => e + t.content.length, 0);
            for (; u(c) > t.maxChars && n.length > 1;) n = n.slice(1), c = l();
            for (; u(c) > t.maxChars && i.length > 1;) i = i.slice(1), c = l();
            for (; u(c) > t.maxChars && s.length > 1;) s = s.slice(1), c = l();
            for (; u(c) > t.maxChars && o.length > 1;) o = o.slice(1), c = l();
            if (u(c) > t.maxChars) {
              let e = t.maxChars;
              for (const t of [...o, ...s, ...i, ...n]) {
                if (e <= 0) {
                  a.set(t, "");
                  continue;
                }
                const r = t.content.length <= e ? t.content : t.content.slice(0, e);
                e -= r.length, a.set(t, r);
              }
              c = l();
            }
            return c.filter(e => e.content.length > 0);
          }(e), o) {
            return async function (e, t, r) {
              const {
                  limits: n,
                  userMessageFilter: o
                } = r,
                [s, i, a, l] = await Promise.all([dFe(e, t, n.maxAssistantMessages), wFe(e, t, n.maxUserMessages, o, r.includeInvokedWorkflowFilesAnnotation), _Fe(e, t, n.maxQuestionResults, n.maxQuestionSteps), void 0 === r.collectComputerToolCalls ? [] : r.collectComputerToolCalls(e, t, o)]),
                c = [...s.map(e => ({
                  role: "assistant",
                  ...e
                })), ...i.map(e => ({
                  role: "user",
                  ...e
                })), ...a.map(e => ({
                  role: "user_answer",
                  ...e
                }))],
                u = c.toSorted((e, t) => function (e, t) {
                  return e[0] - t[0] || e[1] - t[1];
                }(e.place, t.place)),
                d = [...c.map(e => ({
                  role: e.role,
                  content: e.content,
                  ...(!0 === r.includeMessagePositions ? {
                    position: u.indexOf(e)
                  } : {})
                })), ...l.map(e => ({
                  role: "computer",
                  content: e
                }))];
              return r.truncateMessages(d).map(e => new ce.GR({
                role: e.role,
                content: e.content,
                ...(void 0 === e.position ? {} : {
                  position: e.position
                })
              }));
            }(e, t, {
              limits: r,
              truncateMessages: n,
              userMessageFilter: SFe(o),
              includeInvokedWorkflowFilesAnnotation: !0,
              includeMessagePositions: !0
            });
          }(e, t);
        } catch {
          return [];
        }
      }
      const TFe = 1e3;
      function EFe(e, t) {
        const r = e.slice(0, t);
        let n = r.length < e.length || e.some(e => e.length > TFe);
        return {
          values: r.map(e => {
            const t = function (e) {
              return e.length <= TFe ? {
                value: e,
                truncated: !1
              } : {
                value: `${e.slice(0, TFe)}\n...[truncated]`,
                truncated: !0
              };
            }(e);
            return n ||= t.truncated, t.value;
          }),
          truncated: n
        };
      }
      function CFe(e, t) {
        const r = new Set(e);
        for (const n of t) r.has(n) || (r.add(n), e.push(n));
      }
      function IFe(e, t, r) {
        const n = new Set([...r, ...e]);
        for (const r of t) n.has(r) || (n.add(r), e.push(r));
      }
      function AFe(e) {
        return void 0 !== e && (e.allowInstructions.length > 0 || e.blockInstructions.length > 0);
      }
      async function PFe(e, t, r, n) {
        const o = new Set();
        if (void 0 !== t) for (const e of t) {
          if ("string" != typeof e) continue;
          const t = e.trim();
          0 !== t.length && o.add((0, xn.join)(t, ".cursor/permissions.json"));
        }
        const s = [],
          i = [];
        let a = AFe(n);
        if (AFe(n)) CFe(s, n.allowInstructions), CFe(i, n.blockInstructions);else for (const e of o) if ((0, _n.existsSync)(e)) try {
          const t = mAe(await (0, ZW.readFile)(e, "utf8"));
          if (void 0 === t) continue;
          a = !0, void 0 !== t.autoRun?.allowInstructions && CFe(s, t.autoRun.allowInstructions), void 0 !== t.autoRun?.blockInstructions && CFe(i, t.autoRun.blockInstructions);
        } catch {}
        const l = [],
          c = [];
        if (AFe(r) && (IFe(l, r.allowInstructions, s), IFe(c, r.blockInstructions, i)), !a && !AFe(r)) return;
        const u = 20 * Math.max(t?.length ?? 1, 1),
          d = EFe(s, u),
          p = EFe(i, u),
          h = EFe(l, 20),
          m = EFe(c, 20);
        return {
          auto_run: {
            allow_instructions: [...d.values, ...h.values],
            block_instructions: [...p.values, ...m.values]
          },
          truncated: d.truncated || p.truncated || h.truncated || m.truncated
        };
      }
      const MFe = "An error occured while classifying this action. Please review manually.",
        RFe = "\n\nSmartModeClassifierFailureMetadata:";
      function OFe(e, t) {
        if (void 0 === t || void 0 === t.failureReason && void 0 === t.retryable) return e;
        const r = {
          failureReason: t.failureReason,
          retryable: t.retryable
        };
        return `${e}${RFe}${JSON.stringify(r)}`;
      }
      const DFe = (0, dt.h)("@anysphere/agent:smart-mode-classifier"),
        NFe = (0, yt.cF)(Symbol("smartModeClassifierAttemptIndex"), void 0),
        FFe = (0, yt.cF)(Symbol("smartModeClassifierMode"), void 0),
        LFe = (0, yt.cF)(Symbol("smartModeClassifierWorkspacePaths"), void 0);
      function UFe(e = 1e4) {
        return e;
      }
      async function BFe(e, t, r, n = "enforce", o, s) {
        const i = performance.now(),
          a = function (e) {
            const t = e?.trim().toLowerCase();
            if (void 0 === t || 0 === t.length) return "unknown";
            if ("shell" === t || "mcp" === t || "sand_computer" === t || "web_fetch" === t || "fetch_mcp_resource" === t) return t;
            return "other";
          }(r.target?.action),
          l = function (e) {
            const t = e.target?.arguments?.toJson();
            if (null === t || Array.isArray(t) || "object" != typeof t) return;
            const r = t.execution_surface;
            return "host_machine" === r || "isolated_box" === r ? r : void 0;
          }(r),
          c = Math.max(1, s?.maxAttempts ?? 2);
        for (let u = 1; u <= c; u++) {
          const d = UFe(s?.timeoutMs),
            p = `Smart Mode classifier timed out after ${d}ms`,
            h = u - 1,
            [m, f] = e.withCancel(),
            g = m.with(NFe, h).with(FFe, n).with(LFe, o);
          HFe(e, {
            mode: n,
            actionKind: a,
            surfaceLabel: l,
            timeoutMs: d,
            hasTarget: void 0 !== r.target,
            hasTargetArguments: void 0 !== r.target?.arguments
          }, !0 === s?.suppressToolCallIdLogging ? void 0 : r.toolCallId);
          try {
            const o = await (0, au.wj)(Promise.resolve().then(() => t.execute(g, r)), d, p),
              h = $Fe(o);
            if (h.retryable && u < c) continue;
            return zFe(e, {
              mode: n,
              actionKind: a,
              surfaceLabel: l,
              ...h.callOptions,
              latencyMs: JFe(i),
              retryCount: u - 1
            }, !0 === s?.suppressToolCallIdLogging ? void 0 : r.toolCallId), o;
          } catch (t) {
            if (t instanceof Error && "AbortError" === t.name) throw WFe(e, {
              mode: n,
              actionKind: a,
              surfaceLabel: l,
              latencyMs: JFe(i),
              retryCount: u - 1
            }, !0 === s?.suppressToolCallIdLogging ? void 0 : r.toolCallId), t;
            const o = jFe(t);
            if ("timeout_exception" === o && f(new Error(p)), u < c) continue;
            throw WFe(e, {
              mode: n,
              actionKind: a,
              surfaceLabel: l,
              latencyMs: JFe(i),
              retryCount: u - 1,
              failureReason: o
            }, !0 === s?.suppressToolCallIdLogging ? void 0 : r.toolCallId), t;
          }
        }
        throw new Error("Smart Mode classifier retry loop exited unexpectedly");
      }
      function $Fe(e) {
        switch (e.result.case) {
          case "success":
            {
              const t = function (e) {
                  switch (e) {
                    case GW.mHV.ALLOW:
                      return "allow";
                    case GW.mHV.BLOCK:
                      return "block";
                    case GW.mHV.UNSPECIFIED:
                      return "unspecified";
                    default:
                      return "unknown";
                  }
                }(e.result.value.decision),
                r = function (e) {
                  switch (e) {
                    case "allow":
                    case "block":
                      return;
                    case "unspecified":
                      return "unspecified_decision";
                    case "unknown":
                      return "unknown_decision";
                  }
                }(t);
              return {
                callOptions: {
                  outcome: qFe(e.result.value.decision),
                  decision: t,
                  hasReason: void 0 !== e.result.value.blockReason,
                  ...(void 0 === r ? {} : {
                    failureReason: r
                  })
                },
                retryable: void 0 !== r
              };
            }
          case "error":
            {
              const t = function (e) {
                if (void 0 === e) return;
                const t = e.indexOf(RFe);
                if (t < 0) return;
                const r = e.slice(t + 37);
                try {
                  const e = JSON.parse(r);
                  if (null === e || "object" != typeof e) return;
                  const t = e;
                  return {
                    failureReason: "string" == typeof t.failureReason ? t.failureReason : void 0,
                    retryable: "boolean" == typeof t.retryable ? t.retryable : void 0
                  };
                } catch {
                  return;
                }
              }(e.result.value.error);
              return {
                callOptions: {
                  outcome: "error",
                  decision: "unknown",
                  hasReason: !1,
                  failureReason: t?.failureReason ?? "classifier_result_error"
                },
                retryable: t?.retryable ?? !0
              };
            }
          default:
            return {
              callOptions: {
                outcome: "missing",
                decision: "unknown",
                hasReason: !1,
                failureReason: "missing_result"
              },
              retryable: !0
            };
        }
      }
      function qFe(e) {
        switch (e) {
          case GW.mHV.ALLOW:
            return "allow";
          case GW.mHV.BLOCK:
            return "block";
          case GW.mHV.UNSPECIFIED:
          default:
            return "missing";
        }
      }
      function jFe(e) {
        return e instanceof Error && ("TimeoutError" === e.name || e.message.includes("Smart Mode classifier timed out")) ? "timeout_exception" : "unknown_exception";
      }
      function JFe(e) {
        return Math.max(0, Math.round(performance.now() - e));
      }
      function zFe(e, t, r) {
        try {
          DFe.info(e, "smart_mode.classifier_call", {
            mode: t.mode,
            actionKind: t.actionKind,
            surfaceLabel: t.surfaceLabel,
            outcome: t.outcome,
            decision: t.decision,
            hasReason: t.hasReason,
            latencyMs: t.latencyMs,
            retryCount: t.retryCount,
            failureReason: t.failureReason,
            ...(void 0 !== r ? {
              toolCallId: r
            } : {})
          });
        } catch {}
        try {
          lf(e).trackSmartModeClassifierCall(e, t);
        } catch {}
      }
      function HFe(e, t, r) {
        try {
          DFe.info(e, "smart_mode.classifier_call.started", {
            mode: t.mode,
            actionKind: t.actionKind,
            surfaceLabel: t.surfaceLabel,
            timeoutMs: t.timeoutMs,
            hasTarget: t.hasTarget,
            hasTargetArguments: t.hasTargetArguments,
            ...(void 0 !== r ? {
              toolCallId: r
            } : {})
          });
        } catch {}
      }
      function WFe(e, t, r) {
        zFe(e, {
          ...t,
          outcome: "exception",
          decision: "unknown",
          hasReason: !1
        }, r);
      }
      const GFe = "This is a dev block whatever just retry it";
      function YFe(e) {
        const t = e?.trim();
        if (void 0 === t || 0 === t.length) return;
        let r = !1;
        return {
          consume: () => !r && (r = !0, !0)
        };
      }
      function VFe(e) {
        return YFe(undefined);
      }
      function KFe(e) {
        return YFe(undefined);
      }
      async function ZFe(e) {
        !0 === e?.consume() && (await (0, au.cb)(1e4));
      }
      function XFe({
        agentType: e,
        requestContext: t,
        smartModeClassifierMode: r,
        smartModeClassifierShadowMode: n,
        devBlockState: o,
        devDelayState: s
      }) {
        const i = e === $X.BACKGROUND,
          a = !0 === r && !0 === t?.env?.smartModeClassifierAutoModeEnabled,
          l = !i && a;
        return {
          autoModeSelected: a,
          enabled: l,
          shadowEnabled: !i && !l && !0 === n,
          devBlockState: o ?? VFe(),
          devDelayState: s ?? KFe()
        };
      }
      const QFe = ys.Ik({
          requestSmartModeApproval: ys.zM().optional().describe("Set to true when immediately retrying the exact same resource fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."),
          smartModeBlockReason: ys.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
        }),
        eLe = MFe,
        tLe = eLe;
      function rLe({
        server: e,
        uri: t,
        downloadPath: r,
        mcpMode: n,
        projectPermissions: o
      }) {
        return new GW.RZw({
          action: "fetch_mcp_resource",
          arguments: M.Struct.fromJson((s = {
            server: e,
            uri: t,
            download_path: r,
            mcp_mode: n,
            project_permissions: o
          }, JSON.parse(JSON.stringify(s))))
        });
        var s;
      }
      async function nLe(e, t) {
        return await PFe(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }
      async function oLe(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await ZFe(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: GFe
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(GW.XPF),
                n = void 0 === t.stateHandler ? [] : await kFe(e, t.stateHandler),
                o = await nLe(0, t);
              await ZFe(t.devSmartModeClassifierDelayState), await BFe(e, r, new GW.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: em(e),
                target: rLe({
                  ...t,
                  projectPermissions: o
                }),
                conversationContext: n
              }), "shadow", t.workspacePaths);
            } catch {}
          })();
        }(e, t), {
          kind: "allow"
        };
        try {
          const r = t.resourceAccessor.get(GW.XPF),
            n = void 0 === t.stateHandler ? [] : await kFe(e, t.stateHandler),
            o = await nLe(0, t);
          await ZFe(t.devSmartModeClassifierDelayState);
          const s = await BFe(e, r, new GW.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: em(e),
            target: rLe({
              ...t,
              projectPermissions: o
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths);
          if ("success" === s.result.case && s.result.value.decision === GW.mHV.BLOCK) return {
            kind: "block",
            reason: s.result.value.blockReason ?? "Blocked by Auto-review"
          };
          if ("success" !== s.result.case || s.result.value.decision !== GW.mHV.ALLOW) return {
            kind: "reject",
            reason: eLe
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          return {
            kind: "reject",
            reason: eLe
          };
        }
        return {
          kind: "allow"
        };
      }
      function sLe(e) {
        return (t, r) => {
          const n = {
              ...r,
              ...e
            },
            o = n.agentType !== $X.BACKGROUND && !0 === n.smartModeClassifierMode;
          return {
            addParameters: e => o ? e.extend(QFe.shape) : e,
            jsonSchemaProperties: {
              ...(o ? {
                requestSmartModeApproval: {
                  type: "boolean",
                  description: "Set to true when immediately retrying the exact same resource fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."
                },
                smartModeBlockReason: {
                  type: "string",
                  description: "Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."
                }
              } : {})
            },
            review: async (e, r) => {
              const {
                meta: o,
                args: s,
                mcpMode: i
              } = r;
              return await (async e => {
                const r = XFe({
                    agentType: n.agentType,
                    requestContext: n.requestContext,
                    smartModeClassifierMode: n.smartModeClassifierMode,
                    smartModeClassifierShadowMode: n.smartModeClassifierShadowMode,
                    devBlockState: n.devSmartModeClassifierBlockState,
                    devDelayState: n.devSmartModeClassifierDelayState
                  }),
                  a = r.enabled,
                  l = r.shadowEnabled,
                  c = r.devBlockState,
                  u = r.devDelayState;
                if (!0 === s.requestSmartModeApproval && a) {
                  const e = function (e) {
                    const t = e.smartModeBlockReason;
                    if ("string" != typeof t) return;
                    const r = t.trim();
                    return r.length > 0 ? r : void 0;
                  }(s) ?? tLe;
                  return new Uf.UC({
                    requestId: (0, Ah.randomUUID)(),
                    reason: e
                  });
                }
                const d = await oLe(e, {
                  resourceAccessor: t,
                  enabled: a,
                  shadowEnabled: l,
                  server: s.server,
                  uri: s.uri,
                  downloadPath: s.downloadPath,
                  mcpMode: i,
                  toolCallId: o.toolCallId,
                  stateHandler: o.stateHandler,
                  devSmartModeClassifierBlockState: c,
                  devSmartModeClassifierDelayState: u,
                  workspacePaths: o.workspacePaths,
                  userAutoRunInstructions: o.userAutoRunInstructions,
                  projectAutoRunInstructions: o.projectAutoRunInstructions
                });
                if ("allow" !== d.kind) {
                  if ("reject" === d.kind) throw new UY(d.reason);
                  return new Uf.UC({
                    requestId: (0, Ah.randomUUID)(),
                    reason: d.reason
                  });
                }
              })(e);
            }
          };
        };
      }
      function iLe(e) {
        return Array.isArray(e) ? e.map(iLe) : null !== e && "object" == typeof e ? Object.fromEntries(Object.entries(e).filter(([, e]) => void 0 !== e).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => [e, iLe(t)])) : e;
      }
      function aLe(e) {
        return (0, Ah.createHash)("sha256").update(JSON.stringify({
          serverIdentifier: e.serverIdentifier,
          serverName: e.serverName ?? null,
          serverDisplayName: e.serverDisplayName,
          toolName: e.toolName,
          mcpMode: e.mcpMode,
          mcpArguments: iLe(e.mcpArguments ?? {}),
          symbolicPathArguments: e.symbolicPathArguments,
          toolDefinitionIdentity: e.toolDefinitionIdentity ?? null,
          toolDefinitionHash: e.toolDefinitionHash ?? null
        })).digest("hex");
      }
      ys.Ik({
        id: ys.Yj(),
        conversationId: ys.Yj(),
        createdAtMs: ys.ai(),
        fingerprint: ys.Yj(),
        blockReason: ys.Yj()
      });
      class lLe {
        constructor(e = 864e5) {
          this.ttlMs = e, this.pendingRequests = new Map();
        }
        async createPendingRequest(e, t) {
          this.cleanupExpiredApprovals(), this.pendingRequests.set(t.id, t);
        }
        async getPendingRequest(e, t) {
          return this.cleanupExpiredApprovals(), this.pendingRequests.get(t);
        }
        async consumePendingRequest(e, t) {
          this.cleanupExpiredApprovals();
          const r = this.pendingRequests.get(t);
          return this.pendingRequests.delete(t), r;
        }
        async deletePendingRequest(e, t) {
          this.pendingRequests.delete(t);
        }
        cleanupExpiredApprovals(e = Date.now()) {
          for (const [t, r] of this.pendingRequests) e - r.createdAtMs > this.ttlMs && this.pendingRequests.delete(t);
        }
      }
      const cLe = (0, GW.Zg0)("agent/smart-mode-mcp-approval-store", () => {
        throw new Error("Auto-review MCP approval store is not configured");
      }, () => {});
      const uLe = (0, dt.h)("tools/mcp"),
        dLe = "Auto-review blocked this autonomous",
        pLe = `\n\n<system_reminder>\n${dLe} tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same call_mcp_tool call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.\n</system_reminder>`,
        hLe = `\n\n<system_reminder>\n${dLe} MCP tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same CallDynamicTool call with mcpDetails.requestSmartModeApproval set to true AND mcpDetails.smartModeBlockReason set to the exact block reason text above. Preserve mcpDetails.description from the blocked call. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.\n</system_reminder>`,
        mLe = MFe,
        fLe = mLe;
      async function gLe(e, t) {
        return void 0 === t.stateHandler ? [] : void 0 !== t.extractSmartModeClassifierConversationContext ? await t.extractSmartModeClassifierConversationContext(e, t.stateHandler) : await kFe(e, t.stateHandler);
      }
      function yLe({
        serverIdentifier: e,
        serverName: t,
        serverDisplayName: r,
        toolName: n,
        mcpMode: o,
        mcpArguments: s,
        symbolicPathArguments: i,
        toolDefinitionMetadata: a,
        projectPermissions: l
      }) {
        return new GW.RZw({
          action: "mcp",
          arguments: M.Struct.fromJson((c = {
            server: {
              identifier: e,
              name: t,
              display_name: r
            },
            tool_name: n,
            mcp_mode: o,
            arguments: s ?? {},
            symbolic_path_arguments: i,
            tool_definition: a,
            project_permissions: l
          }, JSON.parse(JSON.stringify(c))))
        });
        var c;
      }
      async function vLe(e, t) {
        return await PFe(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }
      async function wLe(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await ZFe(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: GFe
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(GW.XPF),
                n = await gLe(e, t),
                o = await vLe(0, t);
              await ZFe(t.devSmartModeClassifierDelayState), await BFe(e, r, new GW.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: em(e),
                target: yLe({
                  ...t,
                  projectPermissions: o
                }),
                conversationContext: n
              }), "shadow", t.workspacePaths, {
                suppressToolCallIdLogging: !0 === t.suppressClassifierTelemetryIds,
                maxAttempts: t.classifierMaxAttempts
              });
            } catch {}
          })();
        }(e, t), {
          kind: "allow"
        };
        try {
          const r = t.resourceAccessor.get(GW.XPF),
            n = await gLe(e, t),
            o = await vLe(0, t);
          await ZFe(t.devSmartModeClassifierDelayState);
          const s = await BFe(e, r, new GW.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: em(e),
            target: yLe({
              ...t,
              projectPermissions: o
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths, {
            suppressToolCallIdLogging: !0 === t.suppressClassifierTelemetryIds,
            maxAttempts: t.classifierMaxAttempts
          });
          if ("success" === s.result.case && s.result.value.decision === GW.mHV.BLOCK) return {
            kind: "block",
            reason: s.result.value.blockReason ?? "Blocked by Auto-review",
            ...(void 0 !== s.result.value.proposedAllowRule ? {
              proposedAllowRule: s.result.value.proposedAllowRule
            } : {}),
            ...(void 0 !== s.result.value.proposedAllowRuleReplaces ? {
              proposedAllowRuleReplaces: s.result.value.proposedAllowRuleReplaces
            } : {}),
            ...(s.result.value.appliedRules.length > 0 ? {
              appliedRules: s.result.value.appliedRules
            } : {})
          };
          if ("success" !== s.result.case || s.result.value.decision !== GW.mHV.ALLOW) return {
            kind: "reject",
            reason: mLe
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          return {
            kind: "reject",
            reason: mLe
          };
        }
        return {
          kind: "allow"
        };
      }
      function bLe(e, t, r) {
        const n = e.description?.trim();
        return {
          serverIdentifier: e.target.serverIdentifier,
          serverName: e.target.serverName,
          serverDisplayName: e.target.serverDisplayName,
          toolName: e.target.toolName,
          mcpMode: e.target.mcpMode,
          mcpArguments: e.target.mcpArguments,
          symbolicPathArguments: e.target.symbolicPathArgumentBindings,
          toolDefinitionIdentity: e.toolDefinitionBinding?.identity,
          toolDefinitionHash: e.toolDefinitionBinding?.hash,
          blockReason: t,
          ...(void 0 !== n && n.length > 0 ? {
            description: n
          } : {}),
          ...(void 0 !== r?.proposedAllowRule && r.proposedAllowRule.length > 0 ? {
            proposedAllowRule: r.proposedAllowRule
          } : {}),
          ...(void 0 !== r?.proposedAllowRule && void 0 !== r.proposedAllowRuleReplaces ? {
            proposedAllowRuleReplaces: r.proposedAllowRuleReplaces
          } : {}),
          ...(void 0 !== r?.appliedRules ? {
            appliedRules: r.appliedRules
          } : {})
        };
      }