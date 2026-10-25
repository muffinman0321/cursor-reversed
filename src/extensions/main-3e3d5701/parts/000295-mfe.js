function mfe(e, t) {
        const r = i$(e, Xe.UNSAFE_ALWAYS_ALLOWED),
          n = t.trustedUserMessageTextPrefixes.find(e => r.text.startsWith(e));
        if (void 0 === n && (!0 === t.trustedUserMessagesOnly || t.excludedUserMessageTextPrefixes.some(e => r.text.startsWith(e)))) return;
        if (r.simulatedMsgReason === L.c_h.BACKGROUND_TASK_COMPLETION || r.simulatedMsgReason === L.c_h.GOAL_CONTINUATION) return;
        const s = r.text.slice(n?.length ?? 0).trim();
        let o = s.length > 0 ? s : void 0;
        if (void 0 !== o && void 0 !== t.projectUserMessageText && (o = t.projectUserMessageText(o)), !0 === r.isSimulatedMsg) {
          const e = SK({
            selectedContext: r.selectedContext ?? new WM.xv(),
            simulatedMsgReason: r.simulatedMsgReason
          }).map(e => e.text.trim()).filter(e => e.length > 0).join("\n\n").trim();
          e.length > 0 && (o = e);
        }
        if (!t.includeInvokedWorkflowFilesAnnotation) return o;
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
          c = function (e) {
            if (void 0 === e) return [];
            const t = new Set();
            for (const r of e.cursorCommands) {
              const e = r.fullPath?.trim();
              void 0 !== e && e.length > 0 && t.add(e);
            }
            return [...t];
          }(r.selectedContext);
        return 0 === a.length && 0 === c.length ? o : function (e, t) {
          const r = [];
          t.skillPaths.length > 0 && r.push([afe, ...t.skillPaths.map(e => `- ${e}`), cfe].join("\n")), t.commandPaths.length > 0 && r.push([lfe, ...t.commandPaths.map(e => `- ${e}`), ufe].join("\n"));
          const n = r.join("\n\n");
          return void 0 !== e && e.length > 0 ? `${n}\n\n${e}` : n;
        }(o, {
          skillPaths: a,
          commandPaths: c
        });
      }
      async function hfe(e, t, r, n, s) {
        const o = [];
        let i = !0;
        const a = s ? function (e) {
          const t = new Set(),
            r = e.rootPromptBuilder.getState();
          for (let e = r.length - 1; e >= 0; e--) {
            const n = Bt(r[e], Xe.UNSAFE_ALWAYS_ALLOWED);
            if ("user" === n.role) {
              for (const e of pfe(n)) {
                for (const r of dfe(e)) t.add(r);
                if (e.includes("</manually_attached_skills>")) return [...t];
              }
              return [...t];
            }
          }
          return [];
        }(t) : [];
        for (let c = t.turns.length - 1; c >= 0 && o.length < r; c--) {
          const r = await t.turns[c].get(e);
          if (!(r instanceof Hre)) continue;
          const l = mfe(await r.userMessage.get(e), {
            includeInvokedWorkflowFilesAnnotation: s && i,
            currentTurnInvokedSkillPaths: i ? a : [],
            ...n
          });
          i = !1, void 0 !== l && o.push({
            content: l,
            place: [c, -1]
          });
        }
        return o.toReversed();
      }
      function ffe(e, t) {
        if ("success" !== t?.result.case) return;
        const r = new Map((e?.questions ?? []).map(e => [e.id, e])),
          n = [];
        for (const e of t.result.value.answers) {
          const t = r.get(e.questionId),
            s = new Map((t?.options ?? []).map(e => [e.id, e.label])),
            o = e.selectedOptionIds.map(e => s.get(e) ?? e),
            i = e.freeformText?.trim();
          if (void 0 !== i && i.length > 0 && o.push(i), 0 === o.length) continue;
          const a = t?.prompt.trim(),
            c = o.join(", ");
          n.push(void 0 !== a && a.length > 0 ? `Q: ${a}\nA: ${c}` : `A: ${c}`);
        }
        return n.length > 0 ? n.join("\n\n") : void 0;
      }
      async function gfe(e, t, r, n) {
        const s = t.turns.length - 1,
          o = t.turns.at(-1);
        if (!o) return [];
        const i = await o.get(e);
        if (!(i instanceof Hre)) return [];
        const a = [];
        let c = 0;
        for (let t = i.steps.length - 1; t >= 0 && c < n && a.length < r; t--) {
          c++;
          const r = await i.steps[t].get(e);
          if ("toolCall" !== r.message.case || "askQuestionToolCall" !== r.message.value.tool.case) continue;
          const n = r.message.value.tool.value,
            o = ffe(void 0 !== n.args ? $m(n.args, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0, void 0 !== n.result ? Wm(n.result, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0);
          void 0 !== o && a.push({
            content: o,
            place: [s, t]
          });
        }
        return a.toReversed();
      }
      function yfe(e) {
        return {
          excludedUserMessageTextPrefixes: e?.excludedUserMessageTextPrefixes ?? [],
          trustedUserMessageTextPrefixes: e?.trustedUserMessageTextPrefixes ?? [],
          trustedUserMessagesOnly: e?.trustedUserMessagesOnly ?? !1,
          projectUserMessageText: e?.projectUserMessageText
        };
      }
      const wfe = {
        maxAssistantMessages: 2,
        maxUserMessages: 2,
        maxQuestionResults: 2,
        maxQuestionSteps: 50
      };
      async function vfe(e, t) {
        try {
          return await async function (e, t, r = wfe, n = e => function (e, t = {
            maxChars: 8e3,
            maxAssistantMessages: 2,
            maxUserMessages: 2,
            maxQuestionMessages: 2
          }) {
            const r = t.maxQuestionMessages ?? 2;
            let n = e.filter(e => "assistant" === e.role).slice(-t.maxAssistantMessages),
              s = e.filter(e => "user" === e.role).slice(-t.maxUserMessages),
              o = e.filter(e => "user_answer" === e.role).slice(-r),
              i = e.filter(e => "computer" === e.role);
            const a = new Map(),
              c = () => {
                const t = new Set(n),
                  r = new Set(s),
                  c = new Set(o),
                  l = new Set(i);
                return e.flatMap(e => ("assistant" === e.role ? t.has(e) : "user_answer" === e.role ? c.has(e) : "computer" === e.role ? l.has(e) : r.has(e)) ? [{
                  ...e,
                  content: a.get(e) ?? e.content
                }] : []);
              };
            let l = c();
            const u = e => e.reduce((e, t) => e + t.content.length, 0);
            for (; u(l) > t.maxChars && n.length > 1;) n = n.slice(1), l = c();
            for (; u(l) > t.maxChars && i.length > 1;) i = i.slice(1), l = c();
            for (; u(l) > t.maxChars && o.length > 1;) o = o.slice(1), l = c();
            for (; u(l) > t.maxChars && s.length > 1;) s = s.slice(1), l = c();
            if (u(l) > t.maxChars) {
              let e = t.maxChars;
              for (const t of [...s, ...o, ...i, ...n]) {
                if (e <= 0) {
                  a.set(t, "");
                  continue;
                }
                const r = t.content.length <= e ? t.content : t.content.slice(0, e);
                e -= r.length, a.set(t, r);
              }
              l = c();
            }
            return l.filter(e => e.content.length > 0);
          }(e), s) {
            return async function (e, t, r) {
              const {
                  limits: n,
                  userMessageFilter: s
                } = r,
                [o, i, a, c] = await Promise.all([ife(e, t, n.maxAssistantMessages), hfe(e, t, n.maxUserMessages, s, r.includeInvokedWorkflowFilesAnnotation), gfe(e, t, n.maxQuestionResults, n.maxQuestionSteps), void 0 === r.collectComputerToolCalls ? [] : r.collectComputerToolCalls(e, t, s)]),
                l = [...o.map(e => ({
                  role: "assistant",
                  ...e
                })), ...i.map(e => ({
                  role: "user",
                  ...e
                })), ...a.map(e => ({
                  role: "user_answer",
                  ...e
                }))],
                u = l.toSorted((e, t) => function (e, t) {
                  return e[0] - t[0] || e[1] - t[1];
                }(e.place, t.place)),
                d = [...l.map(e => ({
                  role: e.role,
                  content: e.content,
                  ...(!0 === r.includeMessagePositions ? {
                    position: u.indexOf(e)
                  } : {})
                })), ...c.map(e => ({
                  role: "computer",
                  content: e
                }))];
              return r.truncateMessages(d).map(e => new sfe.GR({
                role: e.role,
                content: e.content,
                ...(void 0 === e.position ? {} : {
                  position: e.position
                })
              }));
            }(e, t, {
              limits: r,
              truncateMessages: n,
              userMessageFilter: yfe(s),
              includeInvokedWorkflowFilesAnnotation: !0,
              includeMessagePositions: !0
            });
          }(e, t);
        } catch {
          return [];
        }
      }
      const _fe = 1e3;
      function bfe(e, t) {
        const r = e.slice(0, t);
        let n = r.length < e.length || e.some(e => e.length > _fe);
        return {
          values: r.map(e => {
            const t = function (e) {
              return e.length <= _fe ? {
                value: e,
                truncated: !1
              } : {
                value: `${e.slice(0, _fe)}\n...[truncated]`,
                truncated: !0
              };
            }(e);
            return n ||= t.truncated, t.value;
          }),
          truncated: n
        };
      }
      function Sfe(e, t) {
        const r = new Set(e);
        for (const n of t) r.has(n) || (r.add(n), e.push(n));
      }
      function kfe(e, t, r) {
        const n = new Set([...r, ...e]);
        for (const r of t) n.has(r) || (n.add(r), e.push(r));
      }
      function xfe(e) {
        return void 0 !== e && (e.allowInstructions.length > 0 || e.blockInstructions.length > 0);
      }
      async function Efe(e, t, r, n) {
        const s = new Set();
        if (void 0 !== t) for (const e of t) {
          if ("string" != typeof e) continue;
          const t = e.trim();
          0 !== t.length && s.add((0, kr.join)(t, ".cursor/permissions.json"));
        }
        const o = [],
          i = [];
        let a = xfe(n);
        if (xfe(n)) Sfe(o, n.allowInstructions), Sfe(i, n.blockInstructions);else for (const e of s) if ((0, br.existsSync)(e)) try {
          const t = ace(await (0, rce.readFile)(e, "utf8"));
          if (void 0 === t) continue;
          a = !0, void 0 !== t.autoRun?.allowInstructions && Sfe(o, t.autoRun.allowInstructions), void 0 !== t.autoRun?.blockInstructions && Sfe(i, t.autoRun.blockInstructions);
        } catch {}
        const c = [],
          l = [];
        if (xfe(r) && (kfe(c, r.allowInstructions, o), kfe(l, r.blockInstructions, i)), !a && !xfe(r)) return;
        const u = 20 * Math.max(t?.length ?? 1, 1),
          d = bfe(o, u),
          p = bfe(i, u),
          m = bfe(c, 20),
          h = bfe(l, 20);
        return {
          auto_run: {
            allow_instructions: [...d.values, ...m.values],
            block_instructions: [...p.values, ...h.values]
          },
          truncated: d.truncated || p.truncated || m.truncated || h.truncated
        };
      }
      const Ife = "An error occured while classifying this action. Please review manually.",
        Tfe = "\n\nSmartModeClassifierFailureMetadata:";
      function Cfe(e, t) {
        if (void 0 === t || void 0 === t.failureReason && void 0 === t.retryable) return e;
        const r = {
          failureReason: t.failureReason,
          retryable: t.retryable
        };
        return `${e}${Tfe}${JSON.stringify(r)}`;
      }
      const Pfe = (0, pe.h)("@anysphere/agent:smart-mode-classifier"),
        Afe = (0, we.cF)(Symbol("smartModeClassifierAttemptIndex"), void 0),
        Rfe = (0, we.cF)(Symbol("smartModeClassifierMode"), void 0),
        Mfe = (0, we.cF)(Symbol("smartModeClassifierWorkspacePaths"), void 0);
      function Jfe(e = 1e4) {
        return e;
      }
      async function Ofe(e, t, r, n = "enforce", s, o) {
        const i = performance.now(),
          a = function (e) {
            const t = e?.trim().toLowerCase();
            if (void 0 === t || 0 === t.length) return "unknown";
            if ("shell" === t || "mcp" === t || "sand_computer" === t || "web_fetch" === t || "fetch_mcp_resource" === t) return t;
            return "other";
          }(r.target?.action),
          c = function (e) {
            const t = e.target?.arguments?.toJson();
            if (null === t || Array.isArray(t) || "object" != typeof t) return;
            const r = t.execution_surface;
            return "host_machine" === r || "isolated_box" === r ? r : void 0;
          }(r),
          l = Math.max(1, o?.maxAttempts ?? 2);
        for (let u = 1; u <= l; u++) {
          const d = Jfe(o?.timeoutMs),
            p = `Smart Mode classifier timed out after ${d}ms`,
            m = u - 1,
            [h, f] = e.withCancel(),
            g = h.with(Afe, m).with(Rfe, n).with(Mfe, s);
          Ufe(e, {
            mode: n,
            actionKind: a,
            surfaceLabel: c,
            timeoutMs: d,
            hasTarget: void 0 !== r.target,
            hasTargetArguments: void 0 !== r.target?.arguments
          }, !0 === o?.suppressToolCallIdLogging ? void 0 : r.toolCallId);
          try {
            const s = await (0, Ec.wj)(Promise.resolve().then(() => t.execute(g, r)), d, p),
              m = Bfe(s);
            if (m.retryable && u < l) continue;
            return Ffe(e, {
              mode: n,
              actionKind: a,
              surfaceLabel: c,
              ...m.callOptions,
              latencyMs: Nfe(i),
              retryCount: u - 1
            }, !0 === o?.suppressToolCallIdLogging ? void 0 : r.toolCallId), s;
          } catch (t) {
            if (t instanceof Error && "AbortError" === t.name) throw Lfe(e, {
              mode: n,
              actionKind: a,
              surfaceLabel: c,
              latencyMs: Nfe(i),
              retryCount: u - 1
            }, !0 === o?.suppressToolCallIdLogging ? void 0 : r.toolCallId), t;
            const s = qfe(t);
            if ("timeout_exception" === s && f(new Error(p)), u < l) continue;
            throw Lfe(e, {
              mode: n,
              actionKind: a,
              surfaceLabel: c,
              latencyMs: Nfe(i),
              retryCount: u - 1,
              failureReason: s
            }, !0 === o?.suppressToolCallIdLogging ? void 0 : r.toolCallId), t;
          }
        }
        throw new Error("Smart Mode classifier retry loop exited unexpectedly");
      }
      function Bfe(e) {
        switch (e.result.case) {
          case "success":
            {
              const t = function (e) {
                  switch (e) {
                    case DG.mHV.ALLOW:
                      return "allow";
                    case DG.mHV.BLOCK:
                      return "block";
                    case DG.mHV.UNSPECIFIED:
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
                  outcome: Dfe(e.result.value.decision),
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
                const t = e.indexOf(Tfe);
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
      function Dfe(e) {
        switch (e) {
          case DG.mHV.ALLOW:
            return "allow";
          case DG.mHV.BLOCK:
            return "block";
          case DG.mHV.UNSPECIFIED:
          default:
            return "missing";
        }
      }
      function qfe(e) {
        return e instanceof Error && ("TimeoutError" === e.name || e.message.includes("Smart Mode classifier timed out")) ? "timeout_exception" : "unknown_exception";
      }
      function Nfe(e) {
        return Math.max(0, Math.round(performance.now() - e));
      }
      function Ffe(e, t, r) {
        try {
          Pfe.info(e, "smart_mode.classifier_call", {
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
          Ep(e).trackSmartModeClassifierCall(e, t);
        } catch {}
      }
      function Ufe(e, t, r) {
        try {
          Pfe.info(e, "smart_mode.classifier_call.started", {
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
      function Lfe(e, t, r) {
        Ffe(e, {
          ...t,
          outcome: "exception",
          decision: "unknown",
          hasReason: !1
        }, r);
      }
      const $fe = "This is a dev block whatever just retry it";
      function jfe(e) {
        const t = e?.trim();
        if (void 0 === t || 0 === t.length) return;
        let r = !1;
        return {
          consume: () => !r && (r = !0, !0)
        };
      }
      function Gfe(e) {
        return jfe(undefined);
      }
      function zfe(e) {
        return jfe(undefined);
      }
      async function Wfe(e) {
        !0 === e?.consume() && (await (0, Ec.cb)(1e4));
      }
      function Hfe({
        agentType: e,
        requestContext: t,
        smartModeClassifierMode: r,
        smartModeClassifierShadowMode: n,
        devBlockState: s,
        devDelayState: o
      }) {
        const i = e === TV.BACKGROUND,
          a = !0 === r && !0 === t?.env?.smartModeClassifierAutoModeEnabled,
          c = !i && a;
        return {
          autoModeSelected: a,
          enabled: c,
          shadowEnabled: !i && !c && !0 === n,
          devBlockState: s ?? Gfe(),
          devDelayState: o ?? zfe()
        };
      }
      const Kfe = ys.Ik({
          requestSmartModeApproval: ys.zM().optional().describe("Set to true when immediately retrying the exact same resource fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."),
          smartModeBlockReason: ys.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
        }),
        Vfe = Ife,
        Yfe = Vfe;
      function Qfe({
        server: e,
        uri: t,
        downloadPath: r,
        mcpMode: n,
        projectPermissions: s
      }) {
        return new DG.RZw({
          action: "fetch_mcp_resource",
          arguments: Ux.Struct.fromJson((o = {
            server: e,
            uri: t,
            download_path: r,
            mcp_mode: n,
            project_permissions: s
          }, JSON.parse(JSON.stringify(o))))
        });
        var o;
      }
      async function Xfe(e, t) {
        return await Efe(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }
      async function Zfe(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await Wfe(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: $fe
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(DG.XPF),
                n = void 0 === t.stateHandler ? [] : await vfe(e, t.stateHandler),
                s = await Xfe(0, t);
              await Wfe(t.devSmartModeClassifierDelayState), await Ofe(e, r, new DG.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: bd(e),
                target: Qfe({
                  ...t,
                  projectPermissions: s
                }),
                conversationContext: n
              }), "shadow", t.workspacePaths);
            } catch {}
          })();
        }(e, t), {
          kind: "allow"
        };
        try {
          const r = t.resourceAccessor.get(DG.XPF),
            n = void 0 === t.stateHandler ? [] : await vfe(e, t.stateHandler),
            s = await Xfe(0, t);
          await Wfe(t.devSmartModeClassifierDelayState);
          const o = await Ofe(e, r, new DG.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: bd(e),
            target: Qfe({
              ...t,
              projectPermissions: s
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths);
          if ("success" === o.result.case && o.result.value.decision === DG.mHV.BLOCK) return {
            kind: "block",
            reason: o.result.value.blockReason ?? "Blocked by Auto-review"
          };
          if ("success" !== o.result.case || o.result.value.decision !== DG.mHV.ALLOW) return {
            kind: "reject",
            reason: Vfe
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          return {
            kind: "reject",
            reason: Vfe
          };
        }
        return {
          kind: "allow"
        };
      }
      function ege(e) {
        return (t, r) => {
          const n = {
              ...r,
              ...e
            },
            s = n.agentType !== TV.BACKGROUND && !0 === n.smartModeClassifierMode;
          return {
            addParameters: e => s ? e.extend(Kfe.shape) : e,
            jsonSchemaProperties: {
              ...(s ? {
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
                meta: s,
                args: o,
                mcpMode: i
              } = r;
              return await (async e => {
                const r = Hfe({
                    agentType: n.agentType,
                    requestContext: n.requestContext,
                    smartModeClassifierMode: n.smartModeClassifierMode,
                    smartModeClassifierShadowMode: n.smartModeClassifierShadowMode,
                    devBlockState: n.devSmartModeClassifierBlockState,
                    devDelayState: n.devSmartModeClassifierDelayState
                  }),
                  a = r.enabled,
                  c = r.shadowEnabled,
                  l = r.devBlockState,
                  u = r.devDelayState;
                if (!0 === o.requestSmartModeApproval && a) {
                  const e = function (e) {
                    const t = e.smartModeBlockReason;
                    if ("string" != typeof t) return;
                    const r = t.trim();
                    return r.length > 0 ? r : void 0;
                  }(o) ?? Yfe;
                  return new tm.UC({
                    requestId: (0, Vu.randomUUID)(),
                    reason: e
                  });
                }
                const d = await Zfe(e, {
                  resourceAccessor: t,
                  enabled: a,
                  shadowEnabled: c,
                  server: o.server,
                  uri: o.uri,
                  downloadPath: o.downloadPath,
                  mcpMode: i,
                  toolCallId: s.toolCallId,
                  stateHandler: s.stateHandler,
                  devSmartModeClassifierBlockState: l,
                  devSmartModeClassifierDelayState: u,
                  workspacePaths: s.workspacePaths,
                  userAutoRunInstructions: s.userAutoRunInstructions,
                  projectAutoRunInstructions: s.projectAutoRunInstructions
                });
                if ("allow" !== d.kind) {
                  if ("reject" === d.kind) throw new eW(d.reason);
                  return new tm.UC({
                    requestId: (0, Vu.randomUUID)(),
                    reason: d.reason
                  });
                }
              })(e);
            }
          };
        };
      }
      function tge(e) {
        return Array.isArray(e) ? e.map(tge) : null !== e && "object" == typeof e ? Object.fromEntries(Object.entries(e).filter(([, e]) => void 0 !== e).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => [e, tge(t)])) : e;
      }
      function rge(e) {
        return (0, Vu.createHash)("sha256").update(JSON.stringify({
          serverIdentifier: e.serverIdentifier,
          serverName: e.serverName ?? null,
          serverDisplayName: e.serverDisplayName,
          toolName: e.toolName,
          mcpMode: e.mcpMode,
          mcpArguments: tge(e.mcpArguments ?? {}),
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
      class nge {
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
      const sge = (0, DG.Zg0)("agent/smart-mode-mcp-approval-store", () => {
        throw new Error("Auto-review MCP approval store is not configured");
      }, () => {});
      const oge = (0, pe.h)("tools/mcp"),
        ige = "Auto-review blocked this autonomous",
        age = `\n\n<system_reminder>\n${ige} tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same call_mcp_tool call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.\n</system_reminder>`,
        cge = `\n\n<system_reminder>\n${ige} MCP tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same CallDynamicTool call with mcpDetails.requestSmartModeApproval set to true AND mcpDetails.smartModeBlockReason set to the exact block reason text above. Preserve mcpDetails.description from the blocked call. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.\n</system_reminder>`,
        lge = Ife,
        uge = lge;
      async function dge(e, t) {
        return void 0 === t.stateHandler ? [] : void 0 !== t.extractSmartModeClassifierConversationContext ? await t.extractSmartModeClassifierConversationContext(e, t.stateHandler) : await vfe(e, t.stateHandler);
      }
      function pge({
        serverIdentifier: e,
        serverName: t,
        serverDisplayName: r,
        toolName: n,
        mcpMode: s,
        mcpArguments: o,
        symbolicPathArguments: i,
        toolDefinitionMetadata: a,
        projectPermissions: c
      }) {
        return new DG.RZw({
          action: "mcp",
          arguments: Ux.Struct.fromJson((l = {
            server: {
              identifier: e,
              name: t,
              display_name: r
            },
            tool_name: n,
            mcp_mode: s,
            arguments: o ?? {},
            symbolic_path_arguments: i,
            tool_definition: a,
            project_permissions: c
          }, JSON.parse(JSON.stringify(l))))
        });
        var l;
      }
      async function mge(e, t) {
        return await Efe(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }
      async function hge(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await Wfe(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: $fe
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(DG.XPF),
                n = await dge(e, t),
                s = await mge(0, t);
              await Wfe(t.devSmartModeClassifierDelayState), await Ofe(e, r, new DG.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: bd(e),
                target: pge({
                  ...t,
                  projectPermissions: s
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
          const r = t.resourceAccessor.get(DG.XPF),
            n = await dge(e, t),
            s = await mge(0, t);
          await Wfe(t.devSmartModeClassifierDelayState);
          const o = await Ofe(e, r, new DG.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: bd(e),
            target: pge({
              ...t,
              projectPermissions: s
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths, {
            suppressToolCallIdLogging: !0 === t.suppressClassifierTelemetryIds,
            maxAttempts: t.classifierMaxAttempts
          });
          if ("success" === o.result.case && o.result.value.decision === DG.mHV.BLOCK) return {
            kind: "block",
            reason: o.result.value.blockReason ?? "Blocked by Auto-review",
            ...(void 0 !== o.result.value.proposedAllowRule ? {
              proposedAllowRule: o.result.value.proposedAllowRule
            } : {}),
            ...(void 0 !== o.result.value.proposedAllowRuleReplaces ? {
              proposedAllowRuleReplaces: o.result.value.proposedAllowRuleReplaces
            } : {}),
            ...(o.result.value.appliedRules.length > 0 ? {
              appliedRules: o.result.value.appliedRules
            } : {})
          };
          if ("success" !== o.result.case || o.result.value.decision !== DG.mHV.ALLOW) return {
            kind: "reject",
            reason: lge
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          return {
            kind: "reject",
            reason: lge
          };
        }
        return {
          kind: "allow"
        };
      }
      function fge(e, t, r) {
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