"use strict";

      r.r(t), r.d(t, {
        DEFAULT_LOCAL_REASONING_REPLAY_MODE: () => "all",
        LOCAL_BEDROCK_MODELS: () => f,
        LOCAL_REASONING_REPLAY_MODES: () => C3e,
        LocalAgentClient: () => V6e,
        LocalModelManager: () => i8e,
        buildBottlerocketPickerModels: () => Fe,
        createLocalClassifyRiskTarget: () => z6e,
        createLocalPromptSession: () => V5e,
        createReasoningReplayLatch: () => P3e,
        fetchLocalProviderModels: () => a8e,
        findProviderModelIdForCatalogModel: () => v0e,
        findUnsupportedReasoningModelIds: () => I,
        generateLocalAgentName: () => r6e,
        generateLocalBranchName: () => o6e,
        generateLocalCommitMessage: () => n6e,
        isUnsupportedReasoningModel: () => C,
        parseLocalReasoningReplayMode: () => I3e,
        primaryHttpEndpoint: () => E0e,
        resolveHttpLocalProvider: () => C0e,
        resolveLocalBedrockCredentials: () => g,
        resolveLocalProviderMetadata: () => w1e,
        runLocalSmartModeClassification: () => H6e
      });
      var n = r(99825),
        o = r(63725),
        s = r(76964),
        i = r(34661);
      const a = "AWS_EC2_METADATA_DISABLED";
      const l = e => async t => {
        let r;
        for (const n of e) try {
          return await n(t);
        } catch (e) {
          if (r = e, e?.tryNextLink) continue;
          throw e;
        }
        throw r;
      };
      let c = !1;
      const u = (e = {}) => function (e, t) {
          const r = l(e);
          let n, o, s;
          const i = async e => {
            if (e?.forceRefresh) return await r(e);
            if (s?.expiration && s?.expiration?.getTime() < Date.now() && (s = void 0), n) await n;else if (!s || t?.(s)) {
              if (!s) return n = r(e).then(e => {
                s = e;
              }).finally(() => {
                n = void 0;
              }), i(e);
              o || (o = r(e).then(e => {
                s = e;
              }).finally(() => {
                o = void 0;
              }));
            }
            return s;
          };
          return i;
        }([async () => {
          if (e.profile ?? process.env[s.Ch]) {
            if (process.env[n.yG] && process.env[n.pi] && !c) {
              (e.logger?.warn && "NoOpLogger" !== e.logger?.constructor?.name ? e.logger.warn.bind(e.logger) : console.warn)("@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:\n    Multiple credential sources detected: \n    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.\n    This SDK will proceed with the AWS_PROFILE value.\n    \n    However, a future version may change this behavior to prefer the ENV static credentials.\n    Please ensure that your environment only sets either the AWS_PROFILE or the\n    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.\n"), c = !0;
            }
            throw new o.C("AWS_PROFILE is set, skipping fromEnv provider.", {
              logger: e.logger,
              tryNextLink: !0
            });
          }
          return e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), (0, n.sF)(e)();
        }, async t => {
          e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
          const {
            ssoStartUrl: n,
            ssoAccountId: s,
            ssoRegion: i,
            ssoRoleName: a,
            ssoSession: l
          } = e;
          if (!(n || s || i || a || l)) throw new o.C("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
            logger: e.logger
          });
          const {
            fromSSO: c
          } = await r.e(889).then(r.bind(r, 61889));
          return c(e)(t);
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
            fromContainerMetadata: s,
            fromInstanceMetadata: l
          } = await r.e(516).then(r.bind(r, 41516));
          if (process.env[n] || process.env[t]) {
            e.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
            const {
              fromHttp: t
            } = await r.e(355).then(r.bind(r, 93355));
            return (0, i.c)(t(e), s(e));
          }
          return process.env[a] && "false" !== process.env[a] ? async () => {
            throw new o.C("EC2 Instance Metadata Service access disabled", {
              logger: e.logger
            });
          } : (e.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), l(e));
        })(e))()), async () => {
          throw new o.C("Could not load credentials from any providers", {
            tryNextLink: !1,
            logger: e.logger
          });
        }], d),
        d = e => void 0 !== e?.expiration && e.expiration.getTime() - Date.now() < 3e5;
      var p = r(31421);
      async function h(e) {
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
      const m = 6e4,
        f = ["us.anthropic.claude-sonnet-4-20250514-v1:0", "us.anthropic.claude-sonnet-4-5-20250929-v1:0", "us.anthropic.claude-opus-5", "us.anthropic.claude-sonnet-5", "us.anthropic.claude-fable-5", "us.anthropic.claude-3-5-haiku-20241022-v1:0", "us.anthropic.claude-haiku-4-5-20251001-v1:0", "us.anthropic.claude-opus-4-20250514-v1:0", "us.anthropic.claude-opus-4-1-20250805-v1:0", "us.anthropic.claude-opus-4-5-20251101-v1:0", "us.anthropic.claude-opus-5-5", "us.anthropic.claude-sonnet-5-5"];
      function g(e = process.env, t = {}) {
        const r = y(e, ["aws_access_key_id", "AWS_ACCESS_KEY_ID"]),
          n = y(e, ["aws_secret_access_key", "AWS_SECRET_ACCESS_KEY"]),
          o = y(e, ["aws_session_token", "AWS_SESSION_TOKEN"]);
        if (void 0 !== r || void 0 !== n || void 0 !== o) {
          if (void 0 === r || void 0 === n) throw new Error("Local Bedrock requires both aws_access_key_id and aws_secret_access_key when explicit AWS credentials are provided.");
          return {
            kind: "static",
            accessKeyId: r,
            secretAccessKey: n,
            sessionToken: o
          };
        }
        const s = t.awsAuthRefresh?.trim();
        return void 0 !== s && "" !== s ? function (e) {
          const t = function (e, t = {}) {
              const r = t.runCommand ?? h;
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
            n = e.expirationRefreshWindowMs ?? m;
          let o = e.credentialProviderFactory();
          const s = async () => {
            await t.refresh(), o = e.credentialProviderFactory();
          };
          return {
            kind: "refreshing-provider",
            credentialProvider: async () => {
              let e = await o();
              return function (e, t, r = 6e4) {
                return e.expiration instanceof Date && e.expiration.getTime() <= t + r;
              }(e, r(), n) && (await s(), e = await o()), e;
            },
            refreshCredentials: async () => (await s(), o())
          };
        }({
          awsAuthRefresh: s,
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
      const v = {
        param: "reasoning_effort",
        values: ["low", "medium", "high", "xhigh"],
        defaultValue: "medium"
      };
      function w(e) {
        const t = function (e) {
          let t = e.trim().toLowerCase();
          const r = t.lastIndexOf("/");
          -1 !== r && (t = t.slice(r + 1));
          const n = t.indexOf("@");
          return -1 !== n && (t = t.slice(0, n)), t;
        }(e);
        if (/^gpt-5(?:\.\d+)?$/u.test(t)) return v;
      }
      const b = {
          param: "output_config.effort",
          values: ["low", "medium", "high", "max"],
          defaultValue: "high"
        },
        _ = {
          param: "output_config.effort",
          values: ["low", "medium", "high", "xhigh", "max"],
          defaultValue: "high"
        },
        S = {
          param: "output_config.effort",
          values: ["low", "medium", "high", "xhigh", "max"],
          defaultValue: "medium"
        },
        x = {
          param: "reasoning_effort",
          values: ["minimal", "low", "medium", "high", "xhigh"],
          defaultValue: "high"
        },
        k = [{
          id: "anthropic-opus-5-5",
          matches: e => /^claude-opus-5[-.]5$/u.test(e),
          effort: S
        }, {
          id: "anthropic-opus-5",
          matches: e => /^claude-opus-5$/u.test(e),
          effort: _,
          outputCap: 128e3
        }, {
          id: "anthropic-opus-4-7-4-8",
          matches: e => /^claude-opus-4[-.](?:7|8)$/u.test(e),
          effort: _,
          outputCap: 128e3
        }, {
          id: "anthropic-opus-4-6",
          matches: e => /^claude-opus-4[-.]6$/u.test(e),
          effort: b,
          outputCap: 128e3
        }, {
          id: "anthropic-opus-4-5",
          matches: e => /^claude-opus-4[-.]5$/u.test(e),
          effort: b,
          outputCap: 64e3
        }, {
          id: "anthropic-sonnet-4-6",
          matches: e => /^claude-sonnet-4[-.]6$/u.test(e),
          effort: b,
          outputCap: 64e3
        }, {
          id: "anthropic-sonnet-5-5",
          matches: e => /^claude-sonnet-5[-.]5$/u.test(e),
          effort: _
        }, {
          id: "anthropic-sonnet-5",
          matches: e => /^claude-sonnet-5$/u.test(e),
          effort: _,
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
          effort: x
        }, {
          id: "grok-4.5",
          matches: e => /^grok-4[.-]5(?:-(?:batch|build|nocomp))?$/u.test(e),
          effort: x
        }, {
          id: "grok-4.6",
          matches: e => /^grok-4[.-]6(?:-(?:batch|build|nocomp))?$/u.test(e),
          effort: x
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
          effort: x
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
      function T(e) {
        let t = e.trim().toLowerCase();
        const r = t.lastIndexOf("/");
        -1 !== r && (t = t.slice(r + 1));
        const n = t.indexOf("@");
        return -1 !== n && (t = t.slice(0, n)), t;
      }
      function E(e) {
        const t = T("string" == typeof e ? e : e.id);
        for (const e of k) if (e.matches(t)) return {
          id: e.id,
          effort: e.effort,
          outputCap: e.outputCap,
          effortRequiresReasoningCapability: e.effortRequiresReasoningCapability
        };
      }
      function C(e) {
        return !0 === e.supportsReasoning && void 0 === E(e.id) && void 0 === w(e.id);
      }
      function I(e) {
        const t = new Map();
        for (const r of e) {
          const e = r.id.trim();
          if (!e) continue;
          const n = T(e);
          if (!n) continue;
          const o = t.get(n);
          void 0 === o ? t.set(n, {
            displayId: e,
            supportsReasoning: !0 === r.supportsReasoning
          }) : !0 === r.supportsReasoning && (o.supportsReasoning = !0);
        }
        const r = [];
        for (const e of t.values()) C({
          id: e.displayId,
          supportsReasoning: e.supportsReasoning
        }) && r.push(e.displayId);
        return r;
      }
      function A(e) {
        if (!e.extendedCapabilitiesDetected) return;
        const t = (r = e.modelId, E(r)?.outputCap);
        var r;
        return void 0 !== t ? t : e.advertisedMaxOutputTokens;
      }
      const P = ["claude-opus-4-8", "claude-sonnet-5", "claude-sonnet-4-6", "gemini-3-pro-preview", "grok-4.5"];
      var M = r(13342),
        R = r(67918),
        O = r(44498),
        D = r(11531),
        N = r(85814),
        F = r(97747),
        L = r(75178),
        U = r(4067),
        B = r(13574),
        $ = r(62671),
        q = r(11491),
        j = r(72730),
        J = r(43643),
        z = r(60867),
        H = r(8592);
      const W = "aiserver.v1.";
      class G extends H.HL {
        static get runtime() {
          return (0, H.kU)(this, "runtime", M.proto3);
        }
        static $p() {
          return W;
        }
      }
      M.proto3, M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      class Y extends G {
        constructor(e) {
          super(), this.answers = [], this.isAsync = !1, M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(Y, e, t);
        }
        static $() {
          return ["AskQuestionResult|1 answers #0*|2 is_async 8", V];
        }
      }
      class V extends G {
        constructor(e) {
          super(), this.questionId = "", this.selectedOptionIds = [], M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(V, e, t);
        }
        static $() {
          return ["AskQuestionResult.Answer|1 question_id 9|2 selected_option_ids 9*|3 freeform_text 9?"];
        }
      }
      const K = "aiserver.v1.";
      H.HL;
      M.proto3;
      const Z = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3;
      var X = r(69584),
        Q = r(89396),
        ee = r(89582),
        te = r(26885);
      H.HL;
      const re = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3;
      M.proto3, M.proto3;
      M.proto3, M.proto3;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3, M.proto3;
      const ne = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3;
      var oe = r(55094);
      H.HL;
      const se = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3;
      const ie = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      var ae = r(86209);
      const le = "aiserver.v1.";
      H.HL;
      M.proto3;
      M.proto3;
      M.proto3;
      H.HL;
      var ce = r(18846);
      H.HL;
      const ue = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3;
      const de = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3;
      H.HL;
      const pe = "aiserver.v1.";
      H.HL;
      M.proto3;
      const he = "aiserver.v1.";
      H.HL;
      M.proto3;
      const me = "aiserver.v1.";
      class fe extends H.HL {
        static get runtime() {
          return (0, H.kU)(this, "runtime", M.proto3);
        }
        static $p() {
          return me;
        }
      }
      M.proto3, M.proto3, M.proto3;
      var ge = (0, H.QT)(M.proto3, me, "CloudAgentEffortMode", [[0, "UNSPECIFIED"], [1, "STANDARD"], [2, "GRIND"]], 1);
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3, M.proto3, M.proto3;
      M.proto3;
      var ye = (0, H.QT)(M.proto3, me, "AvailableModelsResponse.DegradationStatus", [[0, "UNSPECIFIED"], [1, "DEGRADED"], [2, "DISABLED"]], 1),
        ve = (0, H.QT)(M.proto3, me, "AvailableModelsResponse.ModelVendorId", [[0, "UNSPECIFIED"], [1, "ANTHROPIC"], [2, "OPENAI"], [3, "GOOGLE"], [4, "XAI"], [5, "MOONSHOT"], [6, "CURSOR"], [7, "NVIDIA"], [8, "ZAI"], [9, "META"], [10, "DEEPSEEK"], [11, "ALIBABA"], [12, "MISTRAL"]], 1);
      class we extends fe {
        constructor(e) {
          super(), this.primaryText = "", this.secondaryText = "", this.secondaryWarningText = !1, this.icon = "", this.tertiaryText = "", this.tertiaryTextUrl = "", M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new we().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new we().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new we().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(we, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.TooltipData|1 primary_text 9|2 secondary_text 9|3 secondary_warning_text 8|4 icon 9|5 tertiary_text 9|6 tertiary_text_url 9|7 markdown_content 9?"];
        }
      }
      class be extends fe {
        constructor(e) {
          super(), this.id = ve.UNSPECIFIED, this.displayName = "", M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(be, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelVendor|1 id #0|2 display_name 9", ve];
        }
      }
      class _e extends fe {
        constructor(e) {
          super(), this.label = "", this.variant = Se.UNSPECIFIED, this.dismissOnSelection = !1, M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(_e, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerBadge|1 label 9|2 variant #0|3 dismiss_on_selection 8", Se];
        }
      }
      var Se = (0, H.QT)(M.proto3, me, "AvailableModelsResponse.ModelPickerBadge.Variant", [[0, "UNSPECIFIED"], [1, "ACCENT"], [2, "NEUTRAL"], [3, "SUCCESS"], [4, "WARN"], [5, "DANGER"]], 1);
      class xe extends fe {
        constructor(e) {
          super(), this.name = "", this.defaultOn = !1, this.parameterDefinitions = [], this.variants = [], this.legacySlugs = [], this.idAliases = [], this.cloudAgentEffortModes = [], this.modelPickerBadges = [], M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(xe, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.AvailableModel|1 name 9|2 default_on 8|3 is_long_context_only 8?|4 is_chat_only 8?|5 supports_agent 8?|6 degradation_status #0?|7 price 1?|8 tooltip_data #1?|20 tooltip_data_for_max_mode #1?|9 supports_thinking 8?|10 supports_images 8?|11 supports_auto_context 8?|12 auto_context_max_tokens 5?|13 auto_context_extended_max_tokens 5?|14 supports_max_mode 8?|19 supports_non_max_mode 8?|15 context_token_limit 5?|16 context_token_limit_for_max_mode 5?|17 client_display_name 9?|18 server_model_name 9?|21 is_recommended_for_background_composer 8?|22 supports_plan_mode 8?|25 supports_sandboxing 8?|23 is_user_added 8?|24 inputbox_short_model_name 9?|26 supports_cmd_k 8?|27 only_supports_cmd_k 8?|28 background_composer_sort_order 5?|29 parameter_definitions #2*|30 variants #3*|32 cloud_agent_effort_mode #4?|33 cloud_migrate_to_model 9?|34 upgrade_model_id 9?|35 is_hidden 8?|36 legacy_slugs 9*|37 id_aliases 9*|38 named_model_section_index 5?|39 tagline 9?|40 visible_in_routed_model_view 8?|41 vendor_name 9?|42 vendor #5?|43 default_disabled_in_admin_allowlist 8?|44 cloud_agent_effort_modes #4*|45 supports_smart_mode_classifier 8?|46 requires_data_retention 8?|47 reason_for_zdr_consent_block 9?|48 model_picker_badges #6*", ye, we, Ce, ke, ge, be, _e];
        }
      }
      class ke extends fe {
        constructor(e) {
          super(), this.parameterValues = [], this.displayName = "", this.isMaxMode = !1, M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(ke, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelVariantConfig|1 parameter_values #0*|2 display_name 9|8 display_name_outside_picker 9?|3 is_max_mode 8|4 is_default_max_config 8?|5 is_default_non_max_config 8?|6 tooltip_data #1?|7 tagline 9?|9 variant_string_representation 9?|10 confirmation_dialogue #2?|11 legacy_slug 9?", ae.SR, we, Te];
        }
      }
      class Te extends fe {
        constructor(e) {
          super(), this.title = "", this.body = "", this.key = "", this.blocksSubmission = !1, M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(Te, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ConfirmationDialogue|1 title 9|2 body 9|3 key 9|4 blocks_submission 8|5 presentation #0?", Ee];
        }
      }
      var Ee = (0, H.QT)(M.proto3, me, "AvailableModelsResponse.ConfirmationDialogue.Presentation", [[0, "UNSPECIFIED"], [1, "POST_PICKER_WARNING"]], 1);
      class Ce extends fe {
        constructor(e) {
          super(), this.id = "", this.name = "", M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(Ce, e, t);
        }
        static $() {
          return ["ModelParameterDefinition|1 id 9|2 name 9|3 markdown_tooltip 9?|4 parameter_type #0|5 is_cycleable_by_hotkey 8?", Ie];
        }
      }
      class Ie extends fe {
        constructor(e) {
          super(), M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(Ie, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.ModelParameterType|1 boolean_parameter #0?|2 enum_parameter #1?", Ae, Me];
        }
      }
      class Ae extends fe {
        constructor(e) {
          super(), this.values = [], M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(Ae, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.BooleanParameterDefinition|1 values #0*", Pe];
        }
      }
      class Pe extends fe {
        constructor(e) {
          super(), this.value = "", M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(Pe, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.BooleanParameterDefinition.BooleanParameterValue|1 value 9|2 display_name 9?|3 increases_model_cost 8?|4 default_blocked_in_admin_allowlist 8?|5 hide_from_user_picker_when_admin_blocked 8?|6 blocked_by_admin_allowlist 8?"];
        }
      }
      class Me extends fe {
        constructor(e) {
          super(), this.values = [], M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(Me, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.EnumParameterDefinition|1 values #0*", Re];
        }
      }
      class Re extends fe {
        constructor(e) {
          super(), this.value = "", this.modelPickerBadges = [], M.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return M.proto3.util.equals(Re, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.EnumParameterDefinition.EnumParameterValue|1 value 9|2 display_name 9?|3 increases_model_cost 8?|4 blocked_by_admin_allowlist 8?|5 markdown_tooltip 9?|6 model_picker_badges #0*", _e];
        }
      }
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      const Oe = "context";
      function De(e) {
        return String(e);
      }
      function Ne(e) {
        return e >= 1e6 ? Math.round(e / 1e6 * 10) / 10 + "M" : e >= 1e3 ? `${Math.round(e / 1e3)}K` : String(e);
      }
      function Fe(e, t) {
        const r = t?.defaultEffortTier ?? "curated",
          n = new Set(),
          o = [];
        for (const t of e) {
          const e = t.id.trim();
          e && !n.has(e) && (n.add(e), o.push(Le({
            ...t,
            id: e
          }, r)));
        }
        return o;
      }
      function Le(e, t) {
        const r = function (e) {
            const t = E(e.id);
            if (void 0 !== t?.effort) {
              if (!0 === t.effortRequiresReasoningCapability && !1 === e.supportsReasoning) return;
              return !0 === e.extendedCapabilitiesDetected ? t.effort : void 0;
            }
            return w(e.id);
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
          o = e.displayName?.trim() || e.id,
          s = [...(void 0 !== r ? [(a = r, new Ce({
            id: "reasoning",
            name: "Reasoning",
            markdownTooltip: "Controls how much reasoning effort the model uses.",
            parameterType: {
              enumParameter: {
                values: a.values.map(e => ({
                  value: e,
                  displayName: $e(e)
                }))
              }
            },
            isCycleableByHotkey: !0
          }))] : []), ...(void 0 !== n ? [(i = n, new Ce({
            id: Oe,
            name: "Context",
            markdownTooltip: "Context size the model has available. The larger window is billed at the provider's long-context rate.",
            parameterType: {
              enumParameter: {
                values: [{
                  value: De(i.defaultTokens),
                  displayName: Ne(i.defaultTokens)
                }, {
                  value: De(i.longTokens),
                  displayName: Ne(i.longTokens),
                  increasesModelCost: !0
                }]
              }
            }
          }))] : [])];
        var i, a;
        return new xe({
          name: e.id,
          serverModelName: e.id,
          defaultOn: !1,
          clientDisplayName: o,
          inputboxShortModelName: o,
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
          parameterDefinitions: s,
          variants: Ue(r, n, o, t),
          tooltipData: {
            markdownContent: qe(e, r)
          }
        });
      }
      function Ue(e, t, r, n) {
        if (void 0 === e && void 0 === t) return [];
        const o = e?.values[e.values.length - 1],
          s = "top" === n ? o : e?.defaultValue,
          i = e?.values ?? [void 0],
          a = void 0 !== t ? [t.defaultTokens, t.longTokens] : [void 0];
        return i.flatMap(e => a.map(n => {
          const o = [r, ...(void 0 !== e ? [$e(e)] : []), ...(void 0 !== n && n === t?.longTokens ? [Ne(n)] : [])].join(" "),
            i = !(void 0 !== e && e !== s || void 0 !== n && n !== t?.defaultTokens);
          return {
            parameterValues: [...(void 0 !== e ? [{
              id: "reasoning",
              value: e
            }] : []), ...(void 0 !== n ? [{
              id: Oe,
              value: De(n)
            }] : [])],
            displayName: o,
            displayNameOutsidePicker: o,
            isMaxMode: !1,
            isDefaultNonMaxConfig: i,
            isDefaultMaxConfig: i
          };
        }));
      }
      const Be = {
        none: "None",
        minimal: "Minimal",
        low: "Low",
        medium: "Medium",
        high: "High",
        xhigh: "Extra High",
        max: "Max"
      };
      function $e(e) {
        return Be[e] ?? e.charAt(0).toUpperCase() + e.slice(1);
      }
      function qe(e, t) {
        return ["Discovered from your local provider.", void 0 !== e.contextLength ? `Context: ${e.contextLength.toLocaleString()} tokens.` : void 0, void 0 !== e.maxOutputTokens ? `Max output: ${e.maxOutputTokens.toLocaleString()} tokens.` : void 0, void 0 !== t ? "Reasoning: supported." : void 0, e.supportsVision ? "Vision: supported." : void 0].filter(e => void 0 !== e).join("\n\n");
      }