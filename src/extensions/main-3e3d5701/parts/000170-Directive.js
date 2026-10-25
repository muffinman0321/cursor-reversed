"use strict";

      r.r(t), r.d(t, {
        DEFAULT_LOCAL_REASONING_REPLAY_MODE: () => "all",
        LOCAL_BEDROCK_MODELS: () => f,
        LOCAL_REASONING_REPLAY_MODES: () => NDe,
        LocalAgentClient: () => iUe,
        LocalModelManager: () => yUe,
        buildBottlerocketPickerModels: () => B,
        createLocalClassifyRiskTarget: () => tUe,
        createLocalPromptSession: () => iFe,
        createReasoningReplayLatch: () => LDe,
        fetchLocalProviderModels: () => wUe,
        findProviderModelIdForCatalogModel: () => TJe,
        findUnsupportedReasoningModelIds: () => C,
        generateLocalAgentName: () => mFe,
        generateLocalBranchName: () => fFe,
        generateLocalCommitMessage: () => hFe,
        isUnsupportedReasoningModel: () => T,
        parseLocalReasoningReplayMode: () => FDe,
        primaryHttpEndpoint: () => BJe,
        resolveHttpLocalProvider: () => DJe,
        resolveLocalBedrockCredentials: () => g,
        resolveLocalProviderMetadata: () => POe,
        runLocalSmartModeClassification: () => rUe
      });
      var n = r(99825),
        s = r(63725),
        o = r(76964),
        i = r(34661);
      const a = "AWS_EC2_METADATA_DISABLED";
      const c = e => async t => {
        let r;
        for (const n of e) try {
          return await n(t);
        } catch (e) {
          if (r = e, e?.tryNextLink) continue;
          throw e;
        }
        throw r;
      };
      let l = !1;
      const u = (e = {}) => function (e, t) {
          const r = c(e);
          let n, s, o;
          const i = async e => {
            if (e?.forceRefresh) return await r(e);
            if (o?.expiration && o?.expiration?.getTime() < Date.now() && (o = void 0), n) await n;else if (!o || t?.(o)) {
              if (!o) return n = r(e).then(e => {
                o = e;
              }).finally(() => {
                n = void 0;
              }), i(e);
              s || (s = r(e).then(e => {
                o = e;
              }).finally(() => {
                s = void 0;
              }));
            }
            return o;
          };
          return i;
        }([async () => {
          if (e.profile ?? process.env[o.Ch]) {
            if (process.env[n.yG] && process.env[n.pi] && !l) {
              (e.logger?.warn && "NoOpLogger" !== e.logger?.constructor?.name ? e.logger.warn.bind(e.logger) : console.warn)("@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:\n    Multiple credential sources detected: \n    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.\n    This SDK will proceed with the AWS_PROFILE value.\n    \n    However, a future version may change this behavior to prefer the ENV static credentials.\n    Please ensure that your environment only sets either the AWS_PROFILE or the\n    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.\n"), l = !0;
            }
            throw new s.C("AWS_PROFILE is set, skipping fromEnv provider.", {
              logger: e.logger,
              tryNextLink: !0
            });
          }
          return e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), (0, n.sF)(e)();
        }, async t => {
          e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
          const {
            ssoStartUrl: n,
            ssoAccountId: o,
            ssoRegion: i,
            ssoRoleName: a,
            ssoSession: c
          } = e;
          if (!(n || o || i || a || c)) throw new s.C("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
            logger: e.logger
          });
          const {
            fromSSO: l
          } = await r.e(889).then(r.bind(r, 61889));
          return l(e)(t);
        }, async t => {
          e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
          const {
            fromIni: n
          } = await r.e(198).then(r.bind(r, 61198));
          return n(e)(t);
        }, async t => {
          e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
          const {
            fromProcess: n
          } = await r.e(957).then(r.bind(r, 73957));
          return n(e)(t);
        }, async t => {
          e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
          const {
            fromTokenFile: n
          } = await r.e(319).then(r.bind(r, 12319));
          return n(e)(t);
        }, async () => (e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider"), (await (async e => {
          const {
            ENV_CMDS_FULL_URI: t,
            ENV_CMDS_RELATIVE_URI: n,
            fromContainerMetadata: o,
            fromInstanceMetadata: c
          } = await r.e(516).then(r.bind(r, 41516));
          if (process.env[n] || process.env[t]) {
            e.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
            const {
              fromHttp: t
            } = await r.e(355).then(r.bind(r, 93355));
            return (0, i.c)(t(e), o(e));
          }
          return process.env[a] && "false" !== process.env[a] ? async () => {
            throw new s.C("EC2 Instance Metadata Service access disabled", {
              logger: e.logger
            });
          } : (e.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), c(e));
        })(e))()), async () => {
          throw new s.C("Could not load credentials from any providers", {
            tryNextLink: !1,
            logger: e.logger
          });
        }], d),
        d = e => void 0 !== e?.expiration && e.expiration.getTime() - Date.now() < 3e5;
      var p = r(31421);
      async function m(e) {
        await new Promise((t, r) => {
          const n = (0, p.spawn)("/bin/sh", ["-c", e], {
            stdio: ["ignore", "pipe", "pipe"],
            env: process.env
          });
          n.stdout.on("data", e => {
            process.stdout.write(e);
          }), n.stderr.on("data", e => {
            process.stderr.write(e);
          }), n.on("error", e => {
            r(new Error(`Failed to run awsAuthRefresh command: ${e.message}`));
          }), n.on("close", e => {
            0 !== e ? r(new Error(`awsAuthRefresh command exited with code ${e ?? "unknown"}`)) : t();
          });
        });
      }
      const h = 6e4,
        f = ["us.anthropic.claude-sonnet-4-20250514-v1:0", "us.anthropic.claude-sonnet-4-5-20250929-v1:0", "us.anthropic.claude-opus-5", "us.anthropic.claude-sonnet-5", "us.anthropic.claude-fable-5", "us.anthropic.claude-3-5-haiku-20241022-v1:0", "us.anthropic.claude-haiku-4-5-20251001-v1:0", "us.anthropic.claude-opus-4-20250514-v1:0", "us.anthropic.claude-opus-4-1-20250805-v1:0", "us.anthropic.claude-opus-4-5-20251101-v1:0", "us.anthropic.claude-opus-5-5", "us.anthropic.claude-sonnet-5-5"];
      function g(e = process.env, t = {}) {
        const r = y(e, ["aws_access_key_id", "AWS_ACCESS_KEY_ID"]),
          n = y(e, ["aws_secret_access_key", "AWS_SECRET_ACCESS_KEY"]),
          s = y(e, ["aws_session_token", "AWS_SESSION_TOKEN"]);
        if (void 0 !== r || void 0 !== n || void 0 !== s) {
          if (void 0 === r || void 0 === n) throw new Error("Local Bedrock requires both aws_access_key_id and aws_secret_access_key when explicit AWS credentials are provided.");
          return {
            kind: "static",
            accessKeyId: r,
            secretAccessKey: n,
            sessionToken: s
          };
        }
        const o = t.awsAuthRefresh?.trim();
        return void 0 !== o && "" !== o ? function (e) {
          const t = function (e, t = {}) {
              const r = t.runCommand ?? m;
              let n;
              return {
                refresh: async () => {
                  if (void 0 !== n) return n;
                  const t = r(e).finally(() => {
                    n === t && (n = void 0);
                  });
                  return n = t, t;
                }
              };
            }(e.awsAuthRefresh, {
              runCommand: e.runAwsAuthRefresh
            }),
            r = e.now ?? Date.now,
            n = e.expirationRefreshWindowMs ?? h;
          let s = e.credentialProviderFactory();
          const o = async () => {
            await t.refresh(), s = e.credentialProviderFactory();
          };
          return {
            kind: "refreshing-provider",
            credentialProvider: async () => {
              let e = await s();
              return function (e, t, r = 6e4) {
                return e.expiration instanceof Date && e.expiration.getTime() <= t + r;
              }(e, r(), n) && (await o(), e = await s()), e;
            },
            refreshCredentials: async () => (await o(), s())
          };
        }({
          awsAuthRefresh: o,
          runAwsAuthRefresh: t.runAwsAuthRefresh,
          credentialProviderFactory: t.credentialProviderFactory ?? u,
          now: t.now,
          expirationRefreshWindowMs: t.expirationRefreshWindowMs
        }) : {
          kind: "provider",
          credentialProvider: u()
        };
      }
      function y(e, t) {
        for (const r of t) {
          const t = e[r]?.trim();
          if (t) return t;
        }
      }
      const w = {
        param: "reasoning_effort",
        values: ["low", "medium", "high", "xhigh"],
        defaultValue: "medium"
      };
      function v(e) {
        const t = function (e) {
          let t = e.trim().toLowerCase();
          const r = t.lastIndexOf("/");
          -1 !== r && (t = t.slice(r + 1));
          const n = t.indexOf("@");
          return -1 !== n && (t = t.slice(0, n)), t;
        }(e);
        if (/^gpt-5(?:\.\d+)?$/u.test(t)) return w;
      }
      const _ = {
          param: "output_config.effort",
          values: ["low", "medium", "high", "max"],
          defaultValue: "high"
        },
        b = {
          param: "output_config.effort",
          values: ["low", "medium", "high", "xhigh", "max"],
          defaultValue: "high"
        },
        S = {
          param: "output_config.effort",
          values: ["low", "medium", "high", "xhigh", "max"],
          defaultValue: "medium"
        },
        k = {
          param: "reasoning_effort",
          values: ["minimal", "low", "medium", "high", "xhigh"],
          defaultValue: "high"
        },
        x = [{
          id: "anthropic-opus-5-5",
          matches: e => /^claude-opus-5[-.]5$/u.test(e),
          effort: S
        }, {
          id: "anthropic-opus-5",
          matches: e => /^claude-opus-5$/u.test(e),
          effort: b,
          outputCap: 128e3
        }, {
          id: "anthropic-opus-4-7-4-8",
          matches: e => /^claude-opus-4[-.](?:7|8)$/u.test(e),
          effort: b,
          outputCap: 128e3
        }, {
          id: "anthropic-opus-4-6",
          matches: e => /^claude-opus-4[-.]6$/u.test(e),
          effort: _,
          outputCap: 128e3
        }, {
          id: "anthropic-opus-4-5",
          matches: e => /^claude-opus-4[-.]5$/u.test(e),
          effort: _,
          outputCap: 64e3
        }, {
          id: "anthropic-sonnet-4-6",
          matches: e => /^claude-sonnet-4[-.]6$/u.test(e),
          effort: _,
          outputCap: 64e3
        }, {
          id: "anthropic-sonnet-5-5",
          matches: e => /^claude-sonnet-5[-.]5$/u.test(e),
          effort: b
        }, {
          id: "anthropic-sonnet-5",
          matches: e => /^claude-sonnet-5$/u.test(e),
          effort: b,
          outputCap: 128e3
        }, {
          id: "anthropic-sonnet-no-effort",
          matches: e => /^claude-sonnet-4(?:[-.]5)?$/u.test(e),
          outputCap: 64e3
        }, {
          id: "anthropic-haiku-5-5",
          matches: e => /^claude-haiku-5[-.]5$/u.test(e),
          effort: S
        }, {
          id: "anthropic-haiku-4-5",
          matches: e => /^claude-haiku-4[-.]5$/u.test(e),
          outputCap: 32768
        }, {
          id: "grok-4.3",
          matches: e => /^grok-4[.-]3$/u.test(e),
          effort: k
        }, {
          id: "grok-4.5",
          matches: e => /^grok-4[.-]5(?:-(?:batch|build|nocomp))?$/u.test(e),
          effort: k
        }, {
          id: "grok-4.6",
          matches: e => /^grok-4[.-]6(?:-(?:batch|build|nocomp))?$/u.test(e),
          effort: k
        }, {
          id: "grok-4.7",
          matches: e => /^grok-4[.-]7$/u.test(e),
          effort: {
            param: "reasoning_effort",
            values: ["low", "medium", "high", "xhigh"],
            defaultValue: "medium"
          }
        }, {
          id: "grok-build-latest",
          matches: e => /^grok-build-latest$/u.test(e),
          effort: k
        }, {
          id: "grok-reasoning-no-effort",
          matches: e => /^grok-(?:composer(?:-2\.5(?:-fast)?)?|4\.20-0309-reasoning|4\.20-multi-agent-0309|420-clanker-reasoning)$/u.test(e)
        }, {
          id: "gpt-5.6",
          matches: e => /^gpt-5[.-]6-(?:luna|sol|terra)$/u.test(e),
          effort: {
            param: "reasoning_effort",
            values: ["low", "medium", "high", "xhigh"],
            defaultValue: "medium"
          }
        }, {
          id: "gemini-no-effort",
          matches: e => /^gemini-3\.[1-9].*flash-lite/u.test(e)
        }, {
          id: "gemini",
          matches: e => /^gemini-/u.test(e),
          effort: {
            param: "reasoning_effort",
            values: ["minimal", "low", "medium", "high"],
            defaultValue: "medium"
          },
          effortRequiresReasoningCapability: !0
        }];
      function E(e) {
        let t = e.trim().toLowerCase();
        const r = t.lastIndexOf("/");
        -1 !== r && (t = t.slice(r + 1));
        const n = t.indexOf("@");
        return -1 !== n && (t = t.slice(0, n)), t;
      }
      function I(e) {
        const t = E("string" == typeof e ? e : e.id);
        for (const e of x) if (e.matches(t)) return {
          id: e.id,
          effort: e.effort,
          outputCap: e.outputCap,
          effortRequiresReasoningCapability: e.effortRequiresReasoningCapability
        };
      }
      function T(e) {
        return !0 === e.supportsReasoning && void 0 === I(e.id) && void 0 === v(e.id);
      }
      function C(e) {
        const t = new Map();
        for (const r of e) {
          const e = r.id.trim();
          if (!e) continue;
          const n = E(e);
          if (!n) continue;
          const s = t.get(n);
          void 0 === s ? t.set(n, {
            displayId: e,
            supportsReasoning: !0 === r.supportsReasoning
          }) : !0 === r.supportsReasoning && (s.supportsReasoning = !0);
        }
        const r = [];
        for (const e of t.values()) T({
          id: e.displayId,
          supportsReasoning: e.supportsReasoning
        }) && r.push(e.displayId);
        return r;
      }
      function P(e) {
        if (!e.extendedCapabilitiesDetected) return;
        const t = (r = e.modelId, I(r)?.outputCap);
        var r;
        return void 0 !== t ? t : e.advertisedMaxOutputTokens;
      }
      const A = ["claude-opus-4-8", "claude-sonnet-5", "claude-sonnet-4-6", "gemini-3-pro-preview", "grok-4.5"];
      var R = r(57159);
      const M = "context";
      function J(e) {
        return String(e);
      }
      function O(e) {
        return e >= 1e6 ? Math.round(e / 1e6 * 10) / 10 + "M" : e >= 1e3 ? `${Math.round(e / 1e3)}K` : String(e);
      }
      function B(e, t) {
        const r = t?.defaultEffortTier ?? "curated",
          n = new Set(),
          s = [];
        for (const t of e) {
          const e = t.id.trim();
          e && !n.has(e) && (n.add(e), s.push(D({
            ...t,
            id: e
          }, r)));
        }
        return s;
      }
      function D(e, t) {
        const r = function (e) {
            const t = I(e.id);
            if (void 0 !== t?.effort) {
              if (!0 === t.effortRequiresReasoningCapability && !1 === e.supportsReasoning) return;
              return !0 === e.extendedCapabilitiesDetected ? t.effort : void 0;
            }
            return v(e.id);
          }(e),
          n = function (e) {
            const {
              contextLength: t,
              longContextThresholdTokens: r
            } = e;
            if (!(void 0 === t || void 0 === r || r >= t)) return {
              defaultTokens: r,
              longTokens: t
            };
          }(e),
          s = e.displayName?.trim() || e.id,
          o = [...(void 0 !== r ? [(a = r, new R.UNk({
            id: "reasoning",
            name: "Reasoning",
            markdownTooltip: "Controls how much reasoning effort the model uses.",
            parameterType: {
              enumParameter: {
                values: a.values.map(e => ({
                  value: e,
                  displayName: F(e)
                }))
              }
            },
            isCycleableByHotkey: !0
          }))] : []), ...(void 0 !== n ? [(i = n, new R.UNk({
            id: M,
            name: "Context",
            markdownTooltip: "Context size the model has available. The larger window is billed at the provider's long-context rate.",
            parameterType: {
              enumParameter: {
                values: [{
                  value: J(i.defaultTokens),
                  displayName: O(i.defaultTokens)
                }, {
                  value: J(i.longTokens),
                  displayName: O(i.longTokens),
                  increasesModelCost: !0
                }]
              }
            }
          }))] : [])];
        var i, a;
        return new R.MSu({
          name: e.id,
          serverModelName: e.id,
          defaultOn: !1,
          clientDisplayName: s,
          inputboxShortModelName: s,
          supportsAgent: !0,
          supportsPlanMode: !0,
          supportsSandboxing: !0,
          supportsNonMaxMode: !0,
          supportsCmdK: !1,
          supportsSmartModeClassifier: !0,
          supportsThinking: void 0 !== r,
          supportsImages: e.supportsVision ?? !1,
          tagline: "Local provider model",
          namedModelSectionIndex: 0,
          legacySlugs: [],
          idAliases: [],
          cloudAgentEffortModes: [],
          parameterDefinitions: o,
          variants: q(r, n, s, t),
          tooltipData: {
            markdownContent: U(e, r)
          }
        });
      }
      function q(e, t, r, n) {
        if (void 0 === e && void 0 === t) return [];
        const s = e?.values[e.values.length - 1],
          o = "top" === n ? s : e?.defaultValue,
          i = e?.values ?? [void 0],
          a = void 0 !== t ? [t.defaultTokens, t.longTokens] : [void 0];
        return i.flatMap(e => a.map(n => {
          const s = [r, ...(void 0 !== e ? [F(e)] : []), ...(void 0 !== n && n === t?.longTokens ? [O(n)] : [])].join(" "),
            i = !(void 0 !== e && e !== o || void 0 !== n && n !== t?.defaultTokens);
          return {
            parameterValues: [...(void 0 !== e ? [{
              id: "reasoning",
              value: e
            }] : []), ...(void 0 !== n ? [{
              id: M,
              value: J(n)
            }] : [])],
            displayName: s,
            displayNameOutsidePicker: s,
            isMaxMode: !1,
            isDefaultNonMaxConfig: i,
            isDefaultMaxConfig: i
          };
        }));
      }
      const N = {
        none: "None",
        minimal: "Minimal",
        low: "Low",
        medium: "Medium",
        high: "High",
        xhigh: "Extra High",
        max: "Max"
      };
      function F(e) {
        return N[e] ?? e.charAt(0).toUpperCase() + e.slice(1);
      }
      function U(e, t) {
        return ["Discovered from your local provider.", void 0 !== e.contextLength ? `Context: ${e.contextLength.toLocaleString()} tokens.` : void 0, void 0 !== e.maxOutputTokens ? `Max output: ${e.maxOutputTokens.toLocaleString()} tokens.` : void 0, void 0 !== t ? "Reasoning: supported." : void 0, e.supportsVision ? "Vision: supported." : void 0].filter(e => void 0 !== e).join("\n\n");
      }
      var L = r(69584);
      const $ = {
        textDelta: (e, t) => new L.Uq({
          messageStartedAtMs: t,
          message: {
            case: "textDelta",
            value: new L.PtE({
              text: e
            })
          }
        }),
        toolCallStarted: (e, t, r) => new L.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "toolCallStarted",
            value: new L.xuG({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        toolCallCompleted: (e, t, r) => new L.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "toolCallCompleted",
            value: new L.LLS({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        toolCallDelta: (e, t, r, n) => new L.Uq({
          messageStartedAtMs: n,
          message: {
            case: "toolCallDelta",
            value: new L.I0n({
              callId: e,
              toolCallDelta: t,
              modelCallId: r
            })
          }
        }),
        thinkingDelta: (e, t, r) => new L.Uq({
          messageStartedAtMs: r,
          message: {
            case: "thinkingDelta",
            value: new L.cHB({
              text: e,
              thinkingStyle: t
            })
          }
        }),
        thinkingCompleted: (e, t) => new L.Uq({
          messageStartedAtMs: t,
          message: {
            case: "thinkingCompleted",
            value: new L.tr3({
              thinkingDurationMs: e
            })
          }
        }),
        userMessageAppended: e => new L.Uq({
          messageStartedAtMs: e.startedAtMs,
          message: {
            case: "userMessageAppended",
            value: new L.v$T({
              userMessage: e
            })
          }
        }),
        partialToolCall: (e, t, r) => new L.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "partialToolCall",
            value: new L.fxF({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        tokenDelta: e => new L.Uq({
          message: {
            case: "tokenDelta",
            value: new L.Fyz({
              tokens: e
            })
          }
        }),
        summary: e => new L.Uq({
          message: {
            case: "summary",
            value: new L.ECk({
              summary: e
            })
          }
        }),
        summaryStarted: () => new L.Uq({
          message: {
            case: "summaryStarted",
            value: new L.lWT()
          }
        }),
        heartbeat: () => new L.Uq({
          message: {
            case: "heartbeat",
            value: new L.ih1()
          }
        }),
        summaryCompleted: (e, t) => new L.Uq({
          message: {
            case: "summaryCompleted",
            value: new L.ZM9({
              hookMessage: e,
              failed: t
            })
          }
        }),
        shellOutputDelta: e => new L.Uq({
          message: {
            case: "shellOutputDelta",
            value: new L.Nn_({
              event: e
            })
          }
        }),
        turnEnded: (e, t) => new L.Uq({
          message: {
            case: "turnEnded",
            value: new L.lJj({
              ...(e ? {
                inputTokens: BigInt(e.inputTokens),
                outputTokens: BigInt(e.outputTokens),
                cacheReadTokens: BigInt(e.cacheReadTokens),
                cacheWriteTokens: BigInt(e.cacheWriteTokens),
                reasoningTokens: BigInt(e.reasoningTokens ?? 0)
              } : {}),
              ...(void 0 !== t ? {
                endedAtMs: t
              } : {})
            })
          }
        }),
        stepStarted: e => new L.Uq({
          message: {
            case: "stepStarted",
            value: new L.dwJ({
              stepId: BigInt(e)
            })
          }
        }),
        toolRequestsListed: e => new L.Uq({
          message: {
            case: "toolRequestsListed",
            value: new L.BU$({
              callCount: Math.max(0, e)
            })
          }
        }),
        stepCompleted: (e, t) => new L.Uq({
          message: {
            case: "stepCompleted",
            value: new L.Lrv({
              stepId: BigInt(e),
              stepDurationMs: BigInt(t)
            })
          }
        }),
        activeBranchChange: (e, t) => new L.Uq({
          message: {
            case: "activeBranchChange",
            value: new L.PSN({
              path: e,
              branchName: t
            })
          }
        }),
        feedbackRequest: (e, t, r, n = [], s = {}) => new L.Uq({
          message: {
            case: "feedbackRequest",
            value: new L.apn({
              requestId: e,
              canonicalModelName: t,
              categories: [...r],
              categoryGroups: [...n],
              title: s.title,
              negativeTitle: s.negativeTitle,
              commentPlaceholder: s.commentPlaceholder
            })
          }
        })
      };
      class j extends Error {
        constructor(e, t = {}) {
          super(e), this.name = "InteractionListenerStreamClosedError", this.cause = t.cause, Object.setPrototypeOf(this, new.target.prototype);
        }
      }
      j.telemetryName = "InteractionListenerStreamClosedError";
      var G = r(90028),
        z = r(48170),
        W = r(97747),
        H = r(16821),
        K = r(70682),
        V = r(337),
        Y = r(32325);
      class Q extends Error {
        constructor(e) {
          super(`Deferred interaction response requested for query ${e.id} (${e.query.case ?? "unknown"})`), this.query = e, this.name = "DeferredInteractionResponseError", Object.setPrototypeOf(this, new.target.prototype);
        }
      }
      async function X(e, t, r) {
        const n = await e.query(t, new L.Pd7({
          query: {
            case: "webSearchRequestQuery",
            value: new Y.KL({
              args: r
            })
          }
        }));
        if ("webSearchRequestResponse" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for web search query: ${n.result.case}`);
        return n.result.value;
      }
      const Z = {
        webSearchApproved: e => new L.Y5({
          id: e,
          result: {
            case: "webSearchRequestResponse",
            value: new Y.lI({
              result: {
                case: "approved",
                value: new Y.XJ()
              }
            })
          }
        }),
        webSearchRejected: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "webSearchRequestResponse",
            value: new Y.lI({
              result: {
                case: "rejected",
                value: new Y.yc({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        webFetchApproved: e => new L.Y5({
          id: e,
          result: {
            case: "webFetchRequestResponse",
            value: new V.fS({
              result: {
                case: "approved",
                value: new V.Hs()
              }
            })
          }
        }),
        webFetchRejected: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "webFetchRequestResponse",
            value: new V.fS({
              result: {
                case: "rejected",
                value: new V.m$({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        askQuestion: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "askQuestionInteractionResponse",
            value: new L.zT({
              result: t
            })
          }
        }),
        switchModeApproved: e => new L.Y5({
          id: e,
          result: {
            case: "switchModeRequestResponse",
            value: new K.w$({
              result: {
                case: "approved",
                value: new K.q5()
              }
            })
          }
        }),
        switchModeRejected: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "switchModeRequestResponse",
            value: new K.w$({
              result: {
                case: "rejected",
                value: new K.rA({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        createPlan: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "createPlanRequestResponse",
            value: new z.gz({
              result: t
            })
          }
        }),
        setupVmEnvironment: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "setupVmEnvironmentResult",
            value: t
          }
        }),
        replaceEnv: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "replaceEnvResult",
            value: t
          }
        }),
        prManagement: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "prManagementResult",
            value: t
          }
        }),
        mcpAuthApproved: e => new L.Y5({
          id: e,
          result: {
            case: "mcpAuthRequestResponse",
            value: new H.h({
              result: {
                case: "approved",
                value: new H.D5()
              }
            })
          }
        }),
        mcpAuthRejected: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "mcpAuthRequestResponse",
            value: new H.h({
              result: {
                case: "rejected",
                value: new H.OI({
                  reason: t ?? "Authentication was rejected"
                })
              }
            })
          }
        }),
        connectScmApproved: e => new L.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new G.qG({
              result: {
                case: "approved",
                value: new G.O9()
              }
            })
          }
        }),
        connectScmRejected: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new G.qG({
              result: {
                case: "rejected",
                value: new G.lB({
                  reason: t ?? "Connecting GitHub was skipped"
                })
              }
            })
          }
        }),
        connectScmFailed: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new G.qG({
              result: {
                case: "failed",
                value: new G.ik({
                  error: t ?? "Failed to connect GitHub"
                })
              }
            })
          }
        }),
        generateImageApproved: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "generateImageRequestResponse",
            value: new W.vW({
              result: {
                case: "approved",
                value: new W.l3({
                  description: t ?? ""
                })
              }
            })
          }
        }),
        generateImageRejected: (e, t) => new L.Y5({
          id: e,
          result: {
            case: "generateImageRequestResponse",
            value: new W.vW({
              result: {
                case: "rejected",
                value: new W.Uq({
                  reason: t ?? ""
                })
              }
            })
          }
        })
      };
      var ee = r(76222),
        te = r(13807);
      const re = new TextDecoder(),
        ne = new TextEncoder();
      const se = new class {
        serialize(e) {
          return ne.encode(e);
        }
        deserialize(e) {
          return re.decode(e);
        }
        getBlobType() {
          return {
            kind: "string"
          };
        }
      }();
      class oe {
        constructor(e) {
          this.proto = e;
        }
        serialize(e) {
          return e.toBinary();
        }
        deserialize(e) {
          return this.proto.fromBinary(e);
        }
        getBlobType() {
          return {
            kind: "proto",
            typeName: this.proto.typeName
          };
        }
      }
      const ie = Array.from({
        length: 256
      }, (e, t) => t.toString(16).padStart(2, "0"));
      function ae(e) {
        if ("undefined" != typeof Buffer) return Buffer.from(e).toString("hex");
        let t = "";
        for (let r = 0; r < e.length; r++) t += ie[e[r]];
        return t;
      }
      function ce(e) {
        const t = e.trim().toLowerCase();
        if (t.length % 2 != 0) throw new Error("Invalid hex string length");
        const r = new Uint8Array(t.length / 2);
        for (let e = 0; e < t.length; e += 2) r[e / 2] = parseInt(t.slice(e, e + 2), 16);
        return r;
      }
      function le(e, t) {
        return e.isBlobDurable?.(t) ?? !0;
      }
      function ue(e) {
        const t = e.buffer;
        return "undefined" != typeof SharedArrayBuffer && t instanceof SharedArrayBuffer ? new Uint8Array(e) : new Uint8Array(t, e.byteOffset, e.byteLength);
      }
      async function de(e) {
        const t = await crypto.subtle.digest("SHA-256", ue(e));
        return new Uint8Array(t);
      }
      (0, te.v5)("agent_kv.in_memory.get_blob.duration_ms", {
        description: "Duration of InMemoryBlobStore getBlob operations in milliseconds"
      }), (0, te.v5)("agent_kv.in_memory.set_blob.duration_ms", {
        description: "Duration of InMemoryBlobStore setBlob operations in milliseconds"
      });
      var pe = r(37949);
      const me = (0, pe.h)("@anysphere/agent-kv:subagent-states"),
        he = (0, te.Pu)("agent_kv.subagent_state_ref.missing_blob", {
          description: "Subagent state refs whose blob was missing, counted per read until a checkpoint rewrites the ref. fallback=inline kept the entry saved beside the ref (usually a transcript-free summary), dropped omitted the subagent, superseded kept a newer in-memory state.",
          labelNames: ["reader", "fallback"]
        });
      function fe(e, t) {
        me.warn(e, "Subagent state ref blob not found; restoring without its transcript", t), he.increment(e, 1, {
          reader: t.reader,
          fallback: t.fallback
        });
      }
      const ge = ["default", "plan", "debug", "search"],
        ye = ["allowlist", "unrestricted", "auto-review"];
      new Set(ge);
      new Set(ye);
      new oe(ee.kW), new oe(L.RGk), new oe(L.kJk), new oe(L.cmU), new oe(L.KRq), new oe(L.oIR), new oe(L.qKL);
      var we = r(33002);
      const ve = (0, we.cF)(Symbol("blob-read-kind"), void 0);
      function _e(e, t) {
        return e.get(ve) === t ? e : e.with(ve, t);
      }
      class be extends Error {
        constructor(e, t) {
          super(`This conversation's data is missing and can't be restored. Start a new chat to continue.${function (e) {
            if (0 === e.length) return "";
            const t = e.slice(0, 3).map(e => e.slice(0, 12));
            return ` (${1 === e.length ? `missing blob ${t[0]}` : `${e.length} missing blobs: ${t.join(", ")}${e.length > t.length ? ", …" : ""}`})`;
          }(e)}`, void 0 !== t?.cause ? {
            cause: t.cause
          } : void 0), this.isUsageError = !0, this.isBlobNotFound = !0, this.name = "BlobNotFoundError", this.blobIdHexes = [...e];
        }
      }
      function Se(e) {
        return e instanceof Error && (e instanceof be || !0 === e.isBlobNotFound || "BlobNotFoundError" === e.name);
      }
      function ke(e) {
        let t = e;
        for (let e = 0; e < 10; e++) {
          if (null == t) return;
          if (Se(t)) return t;
          if ("object" != typeof t || !("cause" in t)) return;
          t = t.cause;
        }
      }
      function xe(e) {
        return void 0 !== ke(e);
      }
      "function" == typeof SuppressedError && SuppressedError;