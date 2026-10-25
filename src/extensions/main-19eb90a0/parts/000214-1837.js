1837(e, t, r) {
      "use strict";

      r.d(t, {
        Ax: () => k
      });
      var n = r(78877),
        s = r(95981),
        o = r(33002),
        i = r(37949),
        a = r(46144),
        c = r(8844),
        l = r(49273);
      const u = (0, i.h)("@anysphere/agent-host:local-loop-memory-telemetry"),
        d = "agent_host_surface",
        p = (0, a.v5)("agent_host.local_loop.memory.attempts", {
          description: "Local-loop attempts in memory, by state (live, held_summary, held_failed).",
          labelNames: [d, "trigger", "state"]
        }),
        m = (0, a.v5)("agent_host.local_loop.memory.released_uncollected_attempts", {
          description: "Released attempts whose agent has not been garbage collected yet; `age:stale` ones were released at least one sampling interval ago.",
          labelNames: [d, "trigger", "age"]
        }),
        h = (0, a.v5)("agent_host.local_loop.memory.retained_root_prompt_total_bytes", {
          description: "Root prompt bytes restored by attempts whose agent is not yet collected.",
          labelNames: [d, "trigger"]
        }),
        f = (0, a.v5)("agent_host.local_loop.memory.retained_root_prompt_max_bytes", {
          description: "Root prompt bytes restored by the largest attempt whose agent is not yet collected.",
          labelNames: [d, "trigger"]
        }),
        g = (0, a.v5)("agent_host.local_loop.memory.oldest_attempt_age_ms", {
          description: "Age of the oldest live or held attempt; 0 with none.",
          labelNames: [d, "trigger"]
        }),
        y = (0, a.v5)("agent_host.local_loop.memory.blob_cache_bytes", {
          description: "Bytes the client keeps in its root prompt blob cache.",
          labelNames: [d, "trigger", "cache"]
        }),
        w = (0, a.v5)("agent_host.local_loop.memory.heap_at_invoke_mb", {
          description: "V8 heap in use as an invoke_model frame is written.",
          labelNames: [d, "purpose"]
        });
      function v(e) {
        switch (e) {
          case c.NN.UNSPECIFIED:
            return "conversation";
          case c.NN.CONTEXT_SUMMARIZATION:
            return "summarization";
          default:
            return "other";
        }
      }
      const _ = (0, o.cF)(Symbol("localLoopInvokeHeapRecorder"), void 0),
        b = (0, o.cF)(Symbol("localLoopMemoryTelemetry"), void 0);
      function S(e) {
        const t = new FinalizationRegistry(e);
        return {
          track: (e, r) => {
            t.register(e, r);
          }
        };
      }
      class k {
        constructor(e) {
          this.options = e, this.attempts = new Map(), this.nextToken = 1, this.surface = "unknown", this.clock = e.clock ?? l.l, this.now = e.now ?? Date.now, this.readHeapUsedBytes = e.readHeapUsedBytes ?? (() => (0, n.getHeapStatistics)().used_heap_size), this.collection = (e.createCollectionTracker ?? S)(e => this.onCollected(e));
        }
        instrumentAttemptContext(e) {
          const t = e.get(b);
          if (void 0 === t) return e;
          const r = t.surface,
            n = this.readHeapUsedBytes;
          return e.with(_, (e, t) => {
            try {
              w.histogram(e, (s = n(), Math.round(s / 1048576)), {
                [d]: r,
                purpose: v(t)
              });
            } catch (t) {
              u.debug(e, "Heap at invoke sample failed", {
                error: String(t)
              });
            }
            var s;
          });
        }
        beginAttempt(e) {
          try {
            return this.tryBeginAttempt(e);
          } catch (t) {
            return void u.debug(e, "Local loop memory telemetry did not count an attempt", {
              error: String(t)
            });
          }
        }
        tryBeginAttempt(e) {
          const t = e.get(b);
          if (void 0 === t) return;
          this.metrics = e.get(a.Fm), this.surface = t.surface;
          const r = this.nextToken++,
            n = {
              startedAtMs: this.now(),
              state: "live",
              releasedAtMs: void 0,
              rootPromptBytes: 0,
              tracked: !1,
              collected: !1
            };
          this.attempts.set(r, n), this.ensureTimer();
          const i = () => this.release(r);
          return {
            withRestoreRecorder: e => {
              const t = e.get(s.SP3);
              return e.with(s.SP3, e => {
                t?.(e), n.rootPromptBytes += e.bytes;
              });
            },
            trackAgent: e => {
              if (!n.tracked) try {
                this.collection.track(e, r), n.tracked = !0;
              } catch (e) {
                u.debug((0, o.q6)(), "Local loop attempt agent not tracked", {
                  error: String(e)
                });
              }
            },
            markHeld: e => {
              "released" !== n.state && (n.state = "summary" === e ? "held_summary" : "held_failed");
            },
            releasingWith: e => ({
              finish: async t => {
                try {
                  await e?.finish(t);
                } finally {
                  i();
                }
              }
            })
          };
        }
        noteTurnEnded() {
          if (void 0 === this.metrics) return;
          let e;
          try {
            e = this.now();
          } catch (e) {
            return void u.debug((0, o.q6)(), "Local loop memory turn end clock read threw", {
              error: String(e)
            });
          }
          void 0 !== this.lastTurnEndSampleAt && e - this.lastTurnEndSampleAt < 5e3 || (this.lastTurnEndSampleAt = e, this.sample("turn_end"));
        }
        snapshot() {
          const e = this.now();
          let t = 0,
            r = 0,
            n = 0,
            s = 0,
            o = 0,
            i = 0,
            a = 0,
            c = 0;
          for (const l of this.attempts.values()) {
            switch (l.state) {
              case "live":
                t += 1;
                break;
              case "held_summary":
                r += 1;
                break;
              case "held_failed":
                n += 1;
                break;
              case "released":
                (l.releasedAtMs ?? e) <= e - 6e4 ? o += 1 : s += 1;
            }
            "released" !== l.state && (c = Math.max(c, e - l.startedAtMs)), l.collected || (i += l.rootPromptBytes, a = Math.max(a, l.rootPromptBytes));
          }
          return {
            live: t,
            heldSummary: r,
            heldFailed: n,
            releasedUncollectedRecent: s,
            releasedUncollectedStale: o,
            retainedRootPromptBytesTotal: i,
            retainedRootPromptBytesMax: a,
            oldestAttemptAgeMs: c,
            blobCacheBytes: this.options.blobCacheBytes()
          };
        }
        release(e) {
          const t = this.attempts.get(e);
          void 0 !== t && "released" !== t.state && (t.tracked && !t.collected ? (t.state = "released", t.releasedAtMs = this.now()) : this.attempts.delete(e));
        }
        onCollected(e) {
          const t = this.attempts.get(e);
          void 0 !== t && ("released" !== t.state ? t.collected = !0 : this.attempts.delete(e));
        }
        ensureTimer() {
          void 0 === this.timer && (this.timer = (0, l.H)(this.clock, 6e4, async () => {
            this.sample("interval"), 0 === this.attempts.size && (this.timer?.dispose(), this.timer = void 0);
          }));
        }
        sample(e) {
          const t = this.metrics;
          if (void 0 === t) return;
          const r = (0, o.q6)().with(a.Fm, t);
          try {
            const t = this.snapshot(),
              n = {
                [d]: this.surface,
                trigger: e
              };
            p.histogram(r, t.live, {
              ...n,
              state: "live"
            }), p.histogram(r, t.heldSummary, {
              ...n,
              state: "held_summary"
            }), p.histogram(r, t.heldFailed, {
              ...n,
              state: "held_failed"
            }), m.histogram(r, t.releasedUncollectedRecent, {
              ...n,
              age: "recent"
            }), m.histogram(r, t.releasedUncollectedStale, {
              ...n,
              age: "stale"
            }), h.histogram(r, t.retainedRootPromptBytesTotal, n), f.histogram(r, t.retainedRootPromptBytesMax, n), g.histogram(r, t.oldestAttemptAgeMs, n), y.histogram(r, t.blobCacheBytes, {
              ...n,
              cache: "root_prompt"
            });
          } catch (e) {
            u.warn(r, "Local loop memory telemetry sample failed", {
              error: String(e)
            });
          }
        }
      }
      r.d(t, ["lz", 0, b, "t8", 0, _]);
    },
    28780(e, t, r) {
      "use strict";

      function n(e) {
        switch (e.action.case) {
          case "userMessageAction":
          case "subscriptionNotificationAction":
          case "resumeAction":
          case "executePlanAction":
          case "backgroundTaskCompletionAction":
          case "asyncAskQuestionCompletionAction":
            return e.action.value;
          default:
            return;
        }
      }
      function s(e) {
        return n(e)?.requestContext;
      }
      r.d(t, {
        B: () => n,
        D: () => s
      });
    },
    11247(e, t, r) {
      "use strict";

      r.d(t, {
        L: () => s
      });
      const n = (0, r(33002).cF)(Symbol.for("cursor.agentHostTurnRuntime"), void 0);
      function s(e) {
        return e.get(n);
      }
      r.d(t, ["y", 0, n]);
    },
    52774(e, t, r) {
      "use strict";

      r.d(t, {
        F: () => s
      });
      var n = r(95226);
      class s extends n.SK {
        constructor(e, t) {
          super(`Local loop cannot construct prompts for the resolved model: ${e}`, {
            displayInfo: {
              title: "Local loop can't run this model",
              detail: o(e, t),
              isRetryable: !1
            }
          }), this.reason = e, this.resolvedModelId = t;
        }
      }
      function o(e, t) {
        const r = void 0 === t ? "the resolved model" : `"${t}"`;
        switch (e) {
          case "metadata-unavailable":
            return `The server sent no prompt metadata for ${r}. The backend may predate prompt-metadata delivery; retry later or disable agent_host_local_loop.`;
          case "unrecognized-model-family":
            return `This build does not recognize the model family of ${r}. Update Cursor or disable agent_host_local_loop.`;
          case "dsv3-harness-not-supported":
            return `${r} uses the Composer (DSV3) prompt path, which the local loop does not construct yet. Pick a non-Composer model or disable agent_host_local_loop.`;
          case "dsv3-persona-unavailable":
            return `The server sent no self-identification persona for ${r}. The backend may predate persona delivery, or this build does not recognize the persona; update Cursor, retry later, or disable agent_host_local_loop.`;
          case "mode-config-unavailable":
            return `The server sent no per-mode tool decisions for ${r}, which Plan, Ask and Debug turns need. The backend may predate their delivery; switch to Agent mode, retry later, or disable agent_host_local_loop.`;
          default:
            return e;
        }
      }
    },
    11578(e, t, r) {
      "use strict";

      r.d(t, {
        zC: () => _.zC,
        wB: () => S.wB,
        _9: () => E,
        qU: () => S.qU,
        CG: () => w,
        JY: () => v,
        Z5: () => C.Z,
        Z9: () => o.Z9,
        JM: () => _.JM,
        LQ: () => n.L,
        XJ: () => _.XJ,
        Tz: () => b.oF,
        AO: () => s.A,
        Gh: () => i
      });
      r(62778), r(49296), r(75345);
      var n = r(11247),
        s = r(829),
        o = r(60544);
      function i(e) {
        const t = e.action;
        if (void 0 === t) throw new Error("Agent-host action request is missing an action");
        return {
          sessionId: e.sessionId,
          modelId: e.modelId,
          modelDetails: e.modelDetails,
          requestedModel: e.requestedModel,
          action: t,
          baseHistory: e.baseHistory,
          turnOptions: e.turnOptions,
          requestContextDecoration: e.requestContextDecoration,
          delivery: e.delivery,
          replaceQueuedTurnId: e.replaceQueuedTurnId,
          clientInstanceId: e.clientInstanceId
        };
      }
      var a = r(33002),
        c = r(10598),
        l = r(60525),
        u = r(80227),
        d = r(17479),
        p = r(78069);
      function m(e) {
        switch (e) {
          case "user":
            return l.Ze.USER;
          case "project":
            return l.Ze.PROJECT;
          case "enterprise":
            return l.Ze.ENTERPRISE;
          case "team":
            return l.Ze.TEAM;
          default:
            return;
        }
      }
      function h(e) {
        const t = "outOfWorkspace" === (r = e.details.blockReason) ? l.kr.OUT_OF_WORKSPACE : "protectedConfig" === r ? l.kr.PROTECTED_CONFIG : "workspaceWrite" === r ? l.kr.WORKSPACE_WRITE : void 0;
        var r;
        return new l.G_({
          path: e.details.path,
          reason: e.details.reason,
          isNewFile: e.details.isNewFile,
          diffString: e.details.diffString,
          ...(void 0 === e.details.before ? {} : {
            before: e.details.before
          }),
          ...(void 0 === e.details.after ? {} : {
            after: e.details.after
          }),
          ...(void 0 === t ? {} : {
            blockReason: t
          })
        });
      }
      function f(e) {
        const t = m(e.details.hookSource);
        return new l.J3({
          command: e.details.command,
          workingDirectory: e.details.workingDirectory,
          timeout: e.details.timeout,
          ...(void 0 === e.details.reason ? {} : {
            reason: e.details.reason
          }),
          ...(void 0 === e.details.isSandboxAvailable ? {} : {
            isSandboxAvailable: e.details.isSandboxAvailable
          }),
          ...(void 0 === e.details.isSandboxEnabled ? {} : {
            isSandboxEnabled: e.details.isSandboxEnabled
          }),
          ...(void 0 === e.details.canAllowlist ? {} : {
            canAllowlist: e.details.canAllowlist
          }),
          notAllowedCommands: e.details.notAllowedCommands ?? [],
          suggestedAllowlistEntries: e.details.suggestedAllowlistEntries ?? [],
          ...(void 0 === e.details.smartModeApprovalReason ? {} : {
            smartModeApprovalReason: e.details.smartModeApprovalReason
          }),
          ...(void 0 === e.details.smartModeApprovalRequestId ? {} : {
            smartModeApprovalRequestId: e.details.smartModeApprovalRequestId
          }),
          ...(void 0 === t ? {} : {
            hookSource: t
          })
        });
      }
      function g(e) {
        const t = m(e.details.hookSource);
        return new l.$b({
          name: e.details.name,
          toolName: e.details.toolName,
          providerIdentifier: e.details.providerIdentifier,
          args: e.details.args,
          ...(void 0 === e.details.source ? {} : {
            source: e.details.source
          }),
          ...(void 0 === e.details.reason ? {} : {
            reason: e.details.reason
          }),
          ...(void 0 === e.details.canAllowlist ? {} : {
            canAllowlist: e.details.canAllowlist
          }),
          ...(void 0 === e.details.smartModeApprovalReason ? {} : {
            smartModeApprovalReason: e.details.smartModeApprovalReason
          }),
          ...(void 0 === e.details.smartModeApprovalRequestId ? {} : {
            smartModeApprovalRequestId: e.details.smartModeApprovalRequestId
          }),
          ...(void 0 === t ? {} : {
            hookSource: t
          })
        });
      }
      function y(e) {
        switch (e.type) {
          case c.S5n.Write:
            return new l.yu({
              type: l.cj.WRITE,
              details: {
                case: "write",
                value: h(e)
              }
            });
          case c.S5n.Shell:
            return new l.yu({
              type: l.cj.SHELL,
              details: {
                case: "shell",
                value: f(e)
              }
            });
          case c.S5n.Delete:
            return new l.yu({
              type: l.cj.DELETE,
              details: {
                case: "delete",
                value: new l.s({
                  path: e.details.path
                })
              }
            });
          case c.S5n.Mcp:
            return new l.yu({
              type: l.cj.MCP,
              details: {
                case: "mcp",
                value: g(e)
              }
            });
          default:
            return e;
        }
      }
      function w(e) {
        return async t => {
          const r = t.type === c.S5n.Read ? function (e) {
            return new l.oX({
              toolCallId: e.toolCallId ?? "",
              operation: new l.yu({
                type: l.cj.READ,
                details: {
                  case: "read",
                  value: new l.x5({
                    path: e.details.path,
                    ...(void 0 === e.details.reason ? {} : {
                      reason: e.details.reason
                    })
                  })
                }
              })
            });
          }(t) : function (e) {
            return new l.oX({
              toolCallId: e.toolCallId ?? "",
              operation: y(e)
            });
          }(t);
          r.offeredAllowlistEntries = function (e) {
            const t = e?.details;
            switch (t?.case) {
              case "shell":
                return !0 === t.value.canAllowlist ? t.value.notAllowedCommands.filter(e => !(0, u.hr)(e)) : [];
              case "mcp":
                {
                  if (!0 !== t.value.canAllowlist) return [];
                  const e = t.value.providerIdentifier.trim().toLowerCase(),
                    r = t.value.toolName.trim().toLowerCase(),
                    n = e => e.length > 0 && e.length <= 256 && !/[:*]/.test(e);
                  return n(e) && n(r) ? [`${e}:${r}`] : [];
                }
              default:
                return [];
            }
          }(r.operation);
          const n = {
              case: "execApproval",
              value: r
            },
            s = await e((0, a.q6)(), n).catch(e => (0, p.sJ)(n, `The approval ended without an answer: ${(0, d.g)(e)}`));
          return "execApproval" !== s.case ? {
            approved: !1,
            reason: "The approval was answered with a different kind of answer"
          } : s.value.approved ? {
            approved: !0
          } : void 0 === s.value.reason ? {
            approved: !1
          } : {
            approved: !1,
            reason: s.value.reason
          };
        };
      }
      function v(e) {
        return async (t, r, n, s, o) => {
          const i = {
              case: "mcpElicitation",
              value: new l.Gb({
                serverName: t,
                toolName: r,
                ...(void 0 === n ? {} : {
                  toolCallId: n
                }),
                elicitation: new l.vb({
                  message: s.message,
                  requestedSchemaJson: JSON.stringify(s.requestedSchema)
                })
              })
            },
            c = await e(void 0 === o ? (0, a.q6)() : function (e) {
              const [t, r] = (0, a.q6)().withCancel();
              e.aborted ? r(e.reason) : e.addEventListener("abort", () => r(e.reason), {
                once: !0
              });
              return t;
            }(o), i).catch(e => (0, p.sJ)(i, `The form ended without an answer: ${(0, d.g)(e)}`));
          if ("mcpElicitation" !== c.case) return {
            action: "cancel"
          };
          switch (c.value.action) {
            case l.M.ACCEPT:
              {
                const e = c.value.content?.toJson();
                return "object" != typeof e || null === e || Array.isArray(e) ? {
                  action: "accept"
                } : {
                  action: "accept",
                  content: e
                };
              }
            case l.M.DECLINE:
              return {
                action: "decline"
              };
            default:
              return {
                action: "cancel"
              };
          }
        };
      }
      var _ = r(75405),
        b = r(80962),
        S = (r(69457), r(91693), r(65687), r(48677), r(15493), r(66797), r(35072), r(98428), r(72760)),
        k = r(60431),
        I = r(17714),
        x = r(95750);
      function E(e, t = {}) {
        const r = (t.createContextClient ?? ((e, t) => (0, k.Zj)(e, t)))(I.N, e);
        return (0, x.u)({
          run: (e, t, n) => r.run(e, t, n)
        });
      }
      var C = r(87339);
    },
    66608(e, t, r) {
      "use strict";

      r.d(t, {
        P7: () => a,
        PJ: () => o,
        yj: () => c
      });
      var n = r(43955),
        s = r(89396);
      function o(e) {
        return void 0 !== e && (void 0 !== e.smartModeClassifierAutoModeEnabled || e.disabledTeamRules.length > 0 || void 0 !== e.adminCommandDenylist || void 0 !== e.commitAttributionMessage || void 0 !== e.prAttributionMessage || void 0 !== e.mountedAgentStores || void 0 !== e.webSearchEnabled || void 0 !== e.webFetchEnabled || void 0 !== e.readLintsEnabled || void 0 !== e.searchConversationsEnabled || e.appendedRules.length > 0 || e.filteredBrowserMcpProviderIds.length > 0 || void 0 !== e.gitRepoBranchAncestry || void 0 !== e.adminPermissionsAutoRun || void 0 !== e.userPermissionsAutoRun || void 0 !== e.projectPermissionsAutoRun || void 0 !== e.hooksConfig || void 0 !== e.hooksAdditionalContext || void 0 !== e.debugModeConfig || void 0 !== e.recentlyAddedPlugin || (e.prefetchFileUris ?? []).length > 0 || void 0 !== e.sandboxEnabled);
      }
      function i(e, t) {
        return e.source === n.gv.TEAM && !0 !== e.isRequired && t.has(function (e) {
          return e.fullPath.split("/").pop() ?? e.fullPath;
        }(e));
      }
      function a(e, t) {
        if (!o(t)) return e;
        if (t.disabledTeamRules.length > 0) {
          const r = new Set([...e.disabledTeamRules, ...t.disabledTeamRules]);
          e.disabledTeamRules = [...r], e.rules = e.rules.filter(e => !i(e, r)), e.nonFileRules = e.nonFileRules.filter(e => !i(e, r));
        }
        if (t.filteredBrowserMcpProviderIds.length > 0) {
          const r = new Set(t.filteredBrowserMcpProviderIds);
          e.tools = e.tools.filter(e => !r.has(e.providerIdentifier));
        }
        var r, n;
        t.appendedRules.length > 0 && (e.rules = function (e, t) {
          if (0 === t.length) return [...e];
          const r = new Set(e.map(e => e.fullPath)),
            n = [...e];
          for (const e of t) r.has(e.fullPath) || (r.add(e.fullPath), n.push(e));
          return n;
        }(e.rules, t.appendedRules)), void 0 !== t.gitRepoBranchAncestry && (e.gitRepos = (r = e.gitRepos, void 0 === (n = t.gitRepoBranchAncestry) ? [...r] : r.map(e => e.path !== n.repoPath ? e : new s.DS({
          ...e,
          branchName: n.currentBranch,
          previousBranchIsAncestor: n.isAncestor
        })))), void 0 !== t.adminCommandDenylist && (e.adminCommandDenylist = [...t.adminCommandDenylist.values]), void 0 !== t.commitAttributionMessage && (e.commitAttributionMessage = t.commitAttributionMessage), void 0 !== t.prAttributionMessage && (e.prAttributionMessage = t.prAttributionMessage), void 0 !== t.webSearchEnabled && (e.webSearchEnabled = t.webSearchEnabled), void 0 !== t.webFetchEnabled && (e.webFetchEnabled = t.webFetchEnabled), void 0 !== t.readLintsEnabled && (e.readLintsEnabled = t.readLintsEnabled), void 0 !== t.searchConversationsEnabled && (e.searchConversationsEnabled = t.searchConversationsEnabled), void 0 !== t.adminPermissionsAutoRun && (e.adminPermissionsAutoRun = t.adminPermissionsAutoRun), void 0 !== t.userPermissionsAutoRun && (e.userPermissionsAutoRun = t.userPermissionsAutoRun), void 0 !== t.projectPermissionsAutoRun && (e.projectPermissionsAutoRun = t.projectPermissionsAutoRun), void 0 !== t.hooksConfig && (e.hooksConfig = t.hooksConfig), void 0 !== t.hooksAdditionalContext && (e.hooksAdditionalContext = t.hooksAdditionalContext), void 0 !== t.debugModeConfig && (e.debugModeConfig = t.debugModeConfig), void 0 !== t.recentlyAddedPlugin && (e.recentlyAddedPlugin = t.recentlyAddedPlugin);
        return (void 0 !== t.smartModeClassifierAutoModeEnabled || void 0 !== t.mountedAgentStores || void 0 !== t.sandboxEnabled) && (e.env ??= new s.GE(), void 0 !== t.smartModeClassifierAutoModeEnabled && (e.env.smartModeClassifierAutoModeEnabled = t.smartModeClassifierAutoModeEnabled), void 0 !== t.mountedAgentStores && (e.env.mountedAgentStores = [...t.mountedAgentStores.values]), void 0 !== t.sandboxEnabled && (e.env.sandboxEnabled = t.sandboxEnabled)), e;
      }
      function c(e) {
        const t = e.clone();
        return t.fileContents = {}, t.precomputedHumanChanges = [], t.recentlyAddedPlugin = void 0, t.matchedInstalledPlugin = void 0, t.debugModeConfig = void 0, t.hooksAdditionalContext = void 0, void 0 !== t.env && (t.env.devForceNextSmartModeClassifierBlockToken = void 0, t.env.devDelayNextSmartModeClassifierToken = void 0), t;
      }
    },
    18130(e, t, r) {
      "use strict";

      r.d(t, {
        $l: () => i,
        He: () => o
      });
      var n = r(60525);
      const s = ["cursor-ide-browser", "cursor-browser-extension"];
      function o(e) {
        const t = e.gitRepos.find(e => void 0 !== e.previousBranchIsAncestor && e.branchName.length > 0);
        return new n.hV({
          ...(void 0 !== e.env?.smartModeClassifierAutoModeEnabled ? {
            smartModeClassifierAutoModeEnabled: e.env.smartModeClassifierAutoModeEnabled
          } : {}),
          disabledTeamRules: [...e.disabledTeamRules],
          adminCommandDenylist: new n.Yv({
            values: [...e.adminCommandDenylist]
          }),
          ...(void 0 !== e.commitAttributionMessage ? {
            commitAttributionMessage: e.commitAttributionMessage
          } : {}),
          ...(void 0 !== e.prAttributionMessage ? {
            prAttributionMessage: e.prAttributionMessage
          } : {}),
          ...(void 0 !== e.env ? {
            mountedAgentStores: new n.kc({
              values: [...e.env.mountedAgentStores]
            })
          } : {}),
          ...(!1 === e.env?.sandboxEnabled ? {
            sandboxEnabled: !1
          } : {}),
          ...(void 0 !== e.webSearchEnabled ? {
            webSearchEnabled: e.webSearchEnabled
          } : {}),
          ...(void 0 !== e.webFetchEnabled ? {
            webFetchEnabled: e.webFetchEnabled
          } : {}),
          ...(void 0 !== e.readLintsEnabled ? {
            readLintsEnabled: e.readLintsEnabled
          } : {}),
          ...(void 0 !== e.searchConversationsEnabled ? {
            searchConversationsEnabled: e.searchConversationsEnabled
          } : {}),
          appendedRules: [...e.rules],
          ...(void 0 !== t ? {
            gitRepoBranchAncestry: new n.ky({
              repoPath: t.path,
              currentBranch: t.branchName,
              isAncestor: !0 === t.previousBranchIsAncestor
            })
          } : {}),
          ...(void 0 !== e.adminPermissionsAutoRun ? {
            adminPermissionsAutoRun: e.adminPermissionsAutoRun
          } : {}),
          ...(void 0 !== e.userPermissionsAutoRun ? {
            userPermissionsAutoRun: e.userPermissionsAutoRun
          } : {}),
          ...(void 0 !== e.projectPermissionsAutoRun ? {
            projectPermissionsAutoRun: e.projectPermissionsAutoRun
          } : {}),
          ...(void 0 !== e.hooksConfig ? {
            hooksConfig: e.hooksConfig
          } : {}),
          ...(void 0 !== e.hooksAdditionalContext ? {
            hooksAdditionalContext: e.hooksAdditionalContext
          } : {}),
          ...(void 0 !== e.debugModeConfig ? {
            debugModeConfig: e.debugModeConfig
          } : {}),
          ...(void 0 !== e.recentlyAddedPlugin ? {
            recentlyAddedPlugin: e.recentlyAddedPlugin
          } : {}),
          filteredBrowserMcpProviderIds: i(s, e.tools.map(e => e.providerIdentifier)),
          prefetchFileUris: Object.keys(e.fileContents)
        });
      }
      function i(e, t) {
        if (void 0 === t) return [];
        const r = new Set(t);
        return s.filter(t => e.includes(t) && !r.has(t));
      }
    },
    18951(e, t, r) {
      "use strict";

      r.d(t, {
        DS: () => u,
        P7: () => o.P7,
        ko: () => a,
        rw: () => l,
        tY: () => i,
        yj: () => o.yj
      });
      var n = r(57736),
        s = r(28780),
        o = r(66608);
      function i(e) {
        const t = (0, s.B)(e);
        void 0 !== t && (t.requestContext = void 0);
      }
      function a(e, t) {
        if (!(0, o.PJ)(t)) return;
        const r = (0, s.D)(e);
        void 0 !== r && (0, o.P7)(r, t);
      }
      function c(e, t, r) {
        return {
          async execute(n, s, i) {
            const a = await e.execute(n, s, i);
            return "success" === a.result.case && void 0 !== a.result.value.requestContext && ((0, o.P7)(a.result.value.requestContext, t), r?.(a.result.value.requestContext)), a;
          }
        };
      }
      function l(e) {
        for (const [t] of e.entries()) if (t.symbol === n.MZM.symbol) {
          const t = e.get(n.MZM);
          return "function" == typeof t?.execute ? t : void 0;
        }
      }
      function u(e, t, r) {
        if (!(0, o.PJ)(t) && void 0 === r) return e;
        const s = l(e);
        return void 0 === s ? e : new n.dwX(e, [(0, n.VNS)(n.MZM, c(s, t, r))]);
      }
    },
    829(e, t, r) {
      "use strict";

      r.d(t, {
        A: () => s,
        G: () => o
      });
      const n = new WeakMap();
      function s(e, t) {
        n.set(e, t);
      }
      function o(e) {
        return n.get(e);
      }
    }