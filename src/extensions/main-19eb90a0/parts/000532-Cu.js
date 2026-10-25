class Cu extends et {
        constructor(e) {
          super(), this.summary = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cu, e, t);
        }
        static $() {
          return ["GetTurnSummaryBackgroundComposerResponse|1 summary 9"];
        }
      }
      class Tu extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tu, e, t);
        }
        static $() {
          return ["GetBackgroundComposerNameRequest|1 bc_id 9"];
        }
      }
      class Pu extends et {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pu, e, t);
        }
        static $() {
          return ["GetBackgroundComposerNameResponse|1 name 9"];
        }
      }
      class Au extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Au().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Au().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Au().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Au, e, t);
        }
        static $() {
          return ["GetBackgroundComposerPromptRequest|1 bc_id 9"];
        }
      }
      class Ju extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ju().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ju().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ju().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ju, e, t);
        }
        static $() {
          return ["GetBackgroundComposerPromptResponse|1 prompt #0", ue.hS];
        }
      }
      class Ru extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ru().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ru().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ru().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ru, e, t);
        }
        static $() {
          return ["ListBackgroundComposerArtifactsRequest|1 bc_id 9"];
        }
      }
      class Bu extends et {
        constructor(e) {
          super(), this.absolutePath = "", this.sizeBytes = n.protoInt64.zero, this.updatedAtUnixMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bu, e, t);
        }
        static $() {
          return ["BackgroundComposerArtifact|1 absolute_path 9|2 size_bytes 3|3 updated_at_unix_ms 3"];
        }
      }
      class Mu extends et {
        constructor(e) {
          super(), this.artifacts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mu, e, t);
        }
        static $() {
          return ["ListBackgroundComposerArtifactsResponse|1 artifacts #0*", Bu];
        }
      }
      class qu extends et {
        constructor(e) {
          super(), this.bcId = "", this.absolutePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qu, e, t);
        }
        static $() {
          return ["GetBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9"];
        }
      }
      class Ou extends et {
        constructor(e) {
          super(), this.url = "", this.expiresAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ou().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ou().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ou().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ou, e, t);
        }
        static $() {
          return ["GetBackgroundComposerArtifactResponse|1 url 9|2 expires_at 9"];
        }
      }
      class Du extends et {
        constructor(e) {
          super(), this.bcId = "", this.absolutePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Du().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Du().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Du().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Du, e, t);
        }
        static $() {
          return ["GetBackgroundComposerArtifactBytesRequest|1 bc_id 9|2 absolute_path 9"];
        }
      }
      class Nu extends et {
        constructor(e) {
          super(), this.content = new Uint8Array(0), this.contentType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nu, e, t);
        }
        static $() {
          return ["GetBackgroundComposerArtifactBytesResponse|1 content 12|2 content_type 9"];
        }
      }
      class Uu extends et {
        constructor(e) {
          super(), this.bcId = "", this.path = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uu, e, t);
        }
        static $() {
          return ["ReadBinaryFileRequest|1 bc_id 9|2 path 9"];
        }
      }
      class Fu extends et {
        constructor(e) {
          super(), this.content = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fu, e, t);
        }
        static $() {
          return ["ReadBinaryFileResponse|1 content 12"];
        }
      }
      class $u extends et {
        constructor(e) {
          super(), this.bcId = "", this.absolutePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($u, e, t);
        }
        static $() {
          return ["StreamBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9"];
        }
      }
      class Lu extends et {
        constructor(e) {
          super(), this.contentChunk = new Uint8Array(0), this.contentType = "", this.totalSize = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lu, e, t);
        }
        static $() {
          return ["StreamBackgroundComposerArtifactResponse|1 content_chunk 12|2 content_type 9|3 total_size 3"];
        }
      }
      class ju extends et {
        constructor(e) {
          super(), this.artifactId = "", this.sourceBcId = "", this.sourceAbsolutePath = "", this.publicUrl = "", this.title = "", this.contentType = "", this.shareSource = "", this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ju().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ju().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ju().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ju, e, t);
        }
        static $() {
          return ["BackgroundComposerSharedArtifact|1 artifact_id 9|2 source_bc_id 9|3 source_absolute_path 9|4 public_url 9|5 title 9|6 content_type 9|7 share_source 9|8 revoked_at_ms 3?|9 created_at_ms 3|10 updated_at_ms 3"];
        }
      }
      class Gu extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gu, e, t);
        }
        static $() {
          return ["ListSharedBackgroundComposerArtifactsRequest|1 bc_id 9"];
        }
      }
      class zu extends et {
        constructor(e) {
          super(), this.artifacts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zu, e, t);
        }
        static $() {
          return ["ListSharedBackgroundComposerArtifactsResponse|1 artifacts #0*", ju];
        }
      }
      class Hu extends et {
        constructor(e) {
          super(), this.bcId = "", this.absolutePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hu, e, t);
        }
        static $() {
          return ["ShareBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9|3 title 9?"];
        }
      }
      class Wu extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wu, e, t);
        }
        static $() {
          return ["ShareBackgroundComposerArtifactResponse|1 artifact #0", ju];
        }
      }
      class Ku extends et {
        constructor(e) {
          super(), this.artifactId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ku().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ku().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ku().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ku, e, t);
        }
        static $() {
          return ["UnshareBackgroundComposerArtifactRequest|1 artifact_id 9"];
        }
      }
      class Vu extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vu, e, t);
        }
        static $() {
          return ["UnshareBackgroundComposerArtifactResponse|1 artifact #0?", ju];
        }
      }
      class Yu extends et {
        constructor(e) {
          super(), this.artifactId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yu, e, t);
        }
        static $() {
          return ["GetPublicBackgroundComposerArtifactRequest|1 artifact_id 9"];
        }
      }
      class Zu extends et {
        constructor(e) {
          super(), this.url = "", this.contentType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zu, e, t);
        }
        static $() {
          return ["GetPublicBackgroundComposerArtifactResponse|1 url 9|2 content_type 9|3 title 9?"];
        }
      }
      class Qu extends et {
        constructor(e) {
          super(), this.allowlist = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qu, e, t);
        }
        static $() {
          return ["BackgroundComposerUserEgressPolicy|1 allowlist 9*"];
        }
      }
      class Xu extends et {
        constructor(e) {
          super(), this.id = "", this.label = "", this.templateId = "", this.subagentType = "", this.enabled = !1, this.order = 0, this.executionMode = jt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xu, e, t);
        }
        static $() {
          return ["BackgroundComposerQuickActionSubagentSlot|1 id 9|2 label 9|3 template_id 9|4 subagent_type 9|5 enabled 8|6 order 5|7 execution_mode #0", jt];
        }
      }
      class ed extends et {
        constructor(e) {
          super(), this.templateId = "", this.label = "", this.description = "", this.subagentType = "", this.scope = Gt.UNSPECIFIED, this.canEdit = !1, this.canDelete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ed().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ed().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ed().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ed, e, t);
        }
        static $() {
          return ["BackgroundComposerQuickActionSubagentTemplate|1 template_id 9|2 label 9|3 description 9|4 subagent_type 9|5 prompt 9?|6 scope #0|7 can_edit 8|8 can_delete 8|9 icon_name 9?", Gt];
        }
      }
      class td extends et {
        constructor(e) {
          super(), this.operation = zt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new td().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new td().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new td().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(td, e, t);
        }
        static $() {
          return ["BackgroundComposerQuickActionSubagentTemplateMutation|1 operation #0|2 template #1", zt, ed];
        }
      }
      class rd extends et {
        constructor(e) {
          super(), this.quickActionSubagentSlots = [], this.quickActionSubagentSlotsExplicitlySet = !1, this.quickActionSubagentTemplates = [], this.quickActionSubagentTemplateMutations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rd, e, t);
        }
        static $() {
          return ["BackgroundComposerQuickActionSettings|1 quick_action_subagent_slots #0*|2 quick_action_subagent_slots_explicitly_set 8|3 quick_action_subagent_catalog_version 13?|4 quick_action_subagent_templates #1*|5 quick_action_subagent_template_mutations #2*", Xu, ed, td];
        }
      }
      class nd extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nd, e, t);
        }
        static $() {
          return ["BackgroundComposerDefaultEnvironmentSetting|1 repo_config #0?|2 environment_public_id 9?", gi];
        }
      }
      class sd extends et {
        constructor(e) {
          super(), this.defaultEnvironmentSettings = [], this.sidebarNamedAgentIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sd, e, t);
        }
        static $() {
          return ["UpdateBackgroundComposerUserSettingsRequest|1 model_name 9?|2 slack_notifications_for_web_enabled 8?|3 ci_failure_followup_enabled 8?|4 browser_use_enabled 8?|5 auto_create_pr_setting #0?|6 pr_review_open_destination #1?|7 github_artifact_posting #2?|8 egress_protection_mode #3?|9 egress_policy #4?|10 branch_prefix 9?|11 quick_action_settings #5?|12 allow_private_workers 8?|13 bc_id 9?|14 default_environment_public_id 9?|15 default_environment_settings #6*|16 remote_control_enabled 8?|17 pr_review_open_surface #7?|18 sidebar_named_agent_ids 9*|19 sidebar_named_agent_ids_explicitly_set 8?|20 default_model_selection #8?|21 ask_question_auto_answer_timeout_minutes 5?|22 expected_scope #9", Lt, Ge.GRL, Ge.XnR, Ge.Gyw, Qu, rd, nd, Ge.B2c, s.M6, ie.Y];
        }
      }
      class od extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new od().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new od().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new od().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(od, e, t);
        }
        static $() {
          return ["UpdateBackgroundComposerUserSettingsResponse"];
        }
      }
      class id extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new id().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new id().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new id().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(id, e, t);
        }
        static $() {
          return ["GetBackgroundComposerUserSettingsRequest|1 expected_scope #0", ie.Y];
        }
      }
      class ad extends et {
        constructor(e) {
          super(), this.defaultEnvironmentSettings = [], this.sidebarNamedAgentIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ad().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ad().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ad().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ad, e, t);
        }
        static $() {
          return ["GetBackgroundComposerUserSettingsResponse|1 model_name 9?|2 slack_notifications_for_web_enabled 8?|3 ci_failure_followup_enabled 8?|4 browser_use_enabled 8?|5 auto_create_pr_setting #0?|6 pr_review_open_destination #1?|7 github_artifact_posting #2?|8 egress_protection_mode #3?|9 egress_policy #4?|10 branch_prefix 9?|11 quick_action_settings #5?|12 allow_private_workers 8?|13 default_environment_public_id 9?|14 default_environment_settings #6*|15 remote_control_enabled 8?|16 pr_review_open_surface #7?|17 sidebar_named_agent_ids 9*|18 default_model_selection #8?|19 ask_question_auto_answer_timeout_minutes 5?|22 max_multi_repo_environment_repos 5?", Lt, Ge.GRL, Ge.XnR, Ge.Gyw, Qu, rd, nd, Ge.B2c, s.M6];
        }
      }
      class cd extends et {
        constructor(e) {
          super(), this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cd, e, t);
        }
        static $() {
          return ["GetRepositoryBranchesRequest|1 repo_url 9|2 page 5?|3 query 9?|4 only_user_branches 8?|5 team_id 5?"];
        }
      }
      class ld extends et {
        constructor(e) {
          super(), this.branches = [], this.hasMore = !1, this.page = 0, this.isEmptyRepo = !1, this.bootstrapBranch = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ld().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ld().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ld().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ld, e, t);
        }
        static $() {
          return ["GetRepositoryBranchesResponse|1 branches #0*|2 has_more 8|3 page 5|4 is_empty_repo 8|5 bootstrap_branch 9", ud];
        }
      }
      class ud extends et {
        constructor(e) {
          super(), this.name = "", this.isDefault = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ud().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ud().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ud().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ud, e, t);
        }
        static $() {
          return ["GetRepositoryBranchesResponse.Branch|1 name 9|2 is_default 8"];
        }
      }
      class dd extends et {
        constructor(e) {
          super(), this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dd, e, t);
        }
        static $() {
          return ["GetRepositoryDefaultBranchRequest|1 repo_url 9|2 team_id 5?"];
        }
      }
      class pd extends et {
        constructor(e) {
          super(), this.defaultBranch = "", this.isEmptyRepo = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pd, e, t);
        }
        static $() {
          return ["GetRepositoryDefaultBranchResponse|1 default_branch 9|2 is_empty_repo 8"];
        }
      }
      class md extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new md().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new md().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new md().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(md, e, t);
        }
        static $() {
          return ["GetPullRequestMergeStatusRequest|1 pr_url 9|2 include_behind_count 8?"];
        }
      }
      class hd extends et {
        constructor(e) {
          super(), this.isMerged = !1, this.isClosed = !1, this.mergeableState = "", this.state = "", this.isDraft = !1, this.title = "", this.baseBranch = "", this.behindBy = 0, this.canUpdateBranch = !1, this.isAutoMergeEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hd, e, t);
        }
        static $() {
          return ["GetPullRequestMergeStatusResponse|1 is_merged 8|2 is_closed 8|3 mergeable_state 9|4 state 9|5 is_draft 8|6 title 9|7 base_branch 9|8 behind_by 5|9 can_update_branch 8|10 is_auto_merge_enabled 8|11 viewer_can_enable_auto_merge 8?"];
        }
      }
      class fd extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fd, e, t);
        }
        static $() {
          return ["GetDetailedPullRequestStatusRequest|1 pr_url 9|2 cache_expiration_seconds 5?"];
        }
      }
      class gd extends et {
        constructor(e) {
          super(), this.environmentUrl = "", this.logUrl = "", this.state = Wt.PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gd, e, t);
        }
        static $() {
          return ["PRDeploymentPreviewStatus|1 environment_url 9|2 log_url 9|3 state #0", Wt];
        }
      }
      class yd extends et {
        constructor(e) {
          super(), this.environment = "", this.state = Ht.PR_DEPLOYMENT_STATE_UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yd, e, t);
        }
        static $() {
          return ["PRDeploymentPreview|1 environment 9|2 state #0|3 latest_status #1", Ht, gd];
        }
      }
      class wd extends et {
        constructor(e) {
          super(), this.isMerged = !1, this.isClosed = !1, this.mergeableState = "", this.state = "", this.isDraft = !1, this.title = "", this.baseBranch = "", this.behindBy = 0, this.canUpdateBranch = !1, this.isAutoMergeEnabled = !1, this.deploymentPreviews = [], this.reviewers = [], this.requestedReviewers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wd, e, t);
        }
        static $() {
          return ["GetDetailedPullRequestStatusResponse|1 is_merged 8|2 is_closed 8|3 mergeable_state 9|4 state 9|5 is_draft 8|6 title 9|7 base_branch 9|8 behind_by 5|9 can_update_branch 8|10 check_status #0?|11 review_decision 9?|12 is_auto_merge_enabled 8|13 head_sha 9?|14 base_sha 9?|15 viewer_can_enable_auto_merge 8?|16 deployment_previews #1*|17 additions 5?|18 deletions 5?|19 commit_count 5?|20 review_count 5?|21 reviewers #2*|22 requested_reviewers #3*|23 requires_merge_queue 8?|24 is_in_merge_queue 8?|26 mergeability_verdict #4?|27 merge_queue #5?", ze.$s, yd, vd, _d, ze.nl, ze.k4];
        }
      }
      class vd extends et {
        constructor(e) {
          super(), this.authorLogin = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vd, e, t);
        }
        static $() {
          return ["PRReviewSummary|1 author_login 9|2 author_name 9?|3 author_avatar_url 9?|4 state 9?"];
        }
      }
      class _d extends et {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_d, e, t);
        }
        static $() {
          return ["PRRequestedReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 kind 9?"];
        }
      }
      class bd extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bd, e, t);
        }
        static $() {
          return ["CheckPullRequestMergeabilityRequest|1 pr_url 9"];
        }
      }
      class Sd extends et {
        constructor(e) {
          super(), this.canMerge = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sd, e, t);
        }
        static $() {
          return ["CheckPullRequestMergeabilityResponse|1 can_merge 8|2 error 9|3 mergeable_state 9?"];
        }
      }
      class kd extends et {
        constructor(e) {
          super(), this.id = "", this.authorLogin = "", this.avatarUrl = "", this.body = "", this.createdAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kd, e, t);
        }
        static $() {
          return ["PRReviewComment|1 id 9|2 author_login 9|3 avatar_url 9|4 body 9|5 created_at 9|6 diff_hunk 9?|7 body_html 9?|8 author_name 9?"];
        }
      }