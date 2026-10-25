class Tr extends ct {
        constructor(e) {
          super(), this.submoduleDiffs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tr, e, t);
        }
        static $() {
          return ["GetOptimizedDiffDetailsResponse|1 diff #0|2 submodule_diffs #1*", s.o$, Cr];
        }
      }
      class Cr extends ct {
        constructor(e) {
          super(), this.relativePath = "", this.errored = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cr, e, t);
        }
        static $() {
          return ["GetOptimizedDiffDetailsResponse.SubmoduleDiff|1 relative_path 9|2 diff #0|3 errored 8", s.o$];
        }
      }
      class Pr extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pr, e, t);
        }
        static $() {
          return ["NotifyBackgroundComposerShownRequest|1 bc_id 9"];
        }
      }
      class Ar extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ar().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ar().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ar().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ar, e, t);
        }
        static $() {
          return ["NotifyBackgroundComposerShownResponse"];
        }
      }
      class Rr extends ct {
        constructor(e) {
          super(), this.bcId = "", this.newName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rr, e, t);
        }
        static $() {
          return ["RenameBackgroundComposerRequest|1 bc_id 9|2 new_name 9"];
        }
      }
      class Mr extends ct {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mr, e, t);
        }
        static $() {
          return ["RenameBackgroundComposerResponse|1 name 9"];
        }
      }
      class Jr extends ct {
        constructor(e) {
          super(), this.icon = "", this.colorId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jr, e, t);
        }
        static $() {
          return ["ProjectAppearance|1 icon 9|2 color_id 9"];
        }
      }
      class Or extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Or().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Or().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Or().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Or, e, t);
        }
        static $() {
          return ["ProjectMetadata|1 appearance #0?", Jr];
        }
      }
      class Br extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Br().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Br().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Br().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Br, e, t);
        }
        static $() {
          return ["UpdateProjectAppearanceRequest|1 bc_id 9|2 appearance #0", Jr];
        }
      }
      class Dr extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dr, e, t);
        }
        static $() {
          return ["UpdateProjectAppearanceResponse|1 project_metadata #0", Or];
        }
      }
      class qr extends ct {
        constructor(e) {
          super(), this.bcId = "", this.name = "", this.description = "", this.repoUrl = "", this.createdAtMs = n.protoInt64.zero, this.instantCreateEligible = !1, this.instantCreateIneligibleReason = Nr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qr, e, t);
        }
        static $() {
          return ["StagedProject|1 bc_id 9|2 name 9|3 description 9|4 appearance #0|5 repo_url 9|6 environment_public_id 9?|7 environment_name 9?|8 created_at_ms 3|9 instant_create_eligible 8|10 instant_create_ineligible_reason #1", Jr, Nr];
        }
      }
      var Nr = (0, i.QT)(n.proto3, at, "StagedProject.InstantCreateIneligibleReason", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT_NOT_USABLE"], [2, "REPO_NOT_IN_ENVIRONMENT"], [3, "ACCOUNT_CANNOT_START"], [4, "REPO_ACCESS_UNVERIFIED"], [5, "REPO_PROTECTED_SCOPE"]], 1);
      class Fr extends ct {
        constructor(e) {
          super(), this.alias = "", this.title = "", this.branch = "", this.repoUrl = "", this.createdAtMs = n.protoInt64.zero, this.lastActiveAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fr, e, t);
        }
        static $() {
          return ["LocalChatEvidence|1 alias 9|2 title 9|3 branch 9|4 repo_url 9|5 created_at_ms 3|6 last_active_at_ms 3|7 pr_url 9?|8 local_conversation_id 9?|9 cloud_lineage_bc_id 9?"];
        }
      }
      class Ur extends ct {
        constructor(e) {
          super(), this.schemaVersion = 0, this.consent = Lr.UNSPECIFIED, this.chats = [], this.eligibleCount = 0, this.droppedNotTopLevel = 0, this.droppedProjectLineage = 0, this.droppedCloudLineage = 0, this.droppedNoRemote = 0, this.droppedAmbiguousRepo = 0, this.droppedStale = 0, this.droppedUntitled = 0, this.clientFilterVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ur().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ur().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ur().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ur, e, t);
        }
        static $() {
          return ["LocalEvidencePayload|1 schema_version 13|2 consent #0|3 chats #1*|4 eligible_count 13|5 dropped_not_top_level 13|6 dropped_project_lineage 13|7 dropped_cloud_lineage 13|8 dropped_no_remote 13|9 dropped_ambiguous_repo 13|10 dropped_stale 13|11 dropped_untitled 13|12 client_filter_version 9", Lr, Fr];
        }
      }
      var Lr = (0, i.QT)(n.proto3, at, "LocalEvidencePayload.Consent", [[0, "UNSPECIFIED"], [1, "HEADERS_ONLY"]], 1);
      class $r extends ct {
        constructor(e) {
          super(), this.allowExistingProjects = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $r().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $r().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $r().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($r, e, t);
        }
        static $() {
          return ["SeedStagedProjectsRequest|1 local_evidence #0|2 allow_existing_projects 8", Ur];
        }
      }
      class jr extends ct {
        constructor(e) {
          super(), this.outcome = Gr.UNSPECIFIED, this.stagedProjects = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jr, e, t);
        }
        static $() {
          return ["SeedStagedProjectsResponse|1 outcome #0|2 staged_projects #1*", Gr, qr];
        }
      }
      var Gr = (0, i.QT)(n.proto3, at, "SeedStagedProjectsResponse.Outcome", [[0, "UNSPECIFIED"], [1, "SEEDED"], [2, "ALREADY_SEEDED"], [3, "INELIGIBLE_GATE"], [4, "INELIGIBLE_PRIVACY"], [5, "INELIGIBLE_HAS_PROJECTS"], [6, "INELIGIBLE_NO_EVIDENCE"], [7, "INELIGIBLE_NO_SCM_CONNECTION"], [8, "INELIGIBLE_PLAN"]], 1);
      class zr extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zr, e, t);
        }
        static $() {
          return ["ListStagedProjectsRequest"];
        }
      }
      class Wr extends ct {
        constructor(e) {
          super(), this.stagedProjects = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wr, e, t);
        }
        static $() {
          return ["ListStagedProjectsResponse|1 staged_projects #0*", qr];
        }
      }
      class Hr extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hr, e, t);
        }
        static $() {
          return ["DismissStagedProjectRequest|1 bc_id 9"];
        }
      }
      class Kr extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kr, e, t);
        }
        static $() {
          return ["DismissStagedProjectResponse"];
        }
      }
      class Vr extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vr, e, t);
        }
        static $() {
          return ["PreviewStagedProjectsRequest|1 local_evidence #0", Ur];
        }
      }
      class Yr extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yr, e, t);
        }
        static $() {
          return ["DeleteStagedProjectsRequest"];
        }
      }
      class Qr extends ct {
        constructor(e) {
          super(), this.deletedStagedProjects = 0, this.deletedSeeds = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qr, e, t);
        }
        static $() {
          return ["DeleteStagedProjectsResponse|1 deleted_staged_projects 13|2 deleted_seeds 13"];
        }
      }
      class Xr extends ct {
        constructor(e) {
          super(), this.name = "", this.description = "", this.icon = "", this.initDescription = "", this.repoLabel = "", this.targetKey = "", this.evidenceAliases = [], this.evidenceCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xr, e, t);
        }
        static $() {
          return ["PreviewStagedProjectCandidate|1 name 9|2 description 9|3 icon 9|4 init_description 9|5 repo_label 9|6 environment_name 9?|7 target_key 9|8 evidence_aliases 9*|9 evidence_count 13"];
        }
      }
      class Zr extends ct {
        constructor(e) {
          super(), this.promptAttribution = "", this.model = "", this.latencyMs = 0, this.evidenceChatCount = 0, this.groupCount = 0, this.deniedGroupCount = 0, this.selectedChatCount = 0, this.resultTextCount = 0, this.rejectedCount = 0, this.resultTextPolicy = en.UNSPECIFIED, this.guidanceSource = tn.UNSPECIFIED, this.hasRootProjects = !1, this.alreadySeeded = !1, this.malformedShape = rn.UNSPECIFIED, this.malformedHasProjectsKey = !1, this.malformedTopLevelKeyCount = 0, this.replyLength = 0, this.replySha8 = "", this.rejectedUnknownGroup = 0, this.rejectedBadField = 0, this.rejectedTooFewChats = 0, this.rejectedOverlappingChats = 0, this.rejectedDuplicateName = 0, this.localEvidencePolicy = nn.UNSPECIFIED, this.localPayloadRejection = sn.UNSPECIFIED, this.localChatCountReceived = 0, this.localChatCountAdmitted = 0, this.localDroppedCloudLineage = 0, this.localDroppedBadTitle = 0, this.localDroppedUnsafeText = 0, this.localDroppedBadRepo = 0, this.localDroppedStale = 0, this.localDroppedDuplicate = 0, this.localDroppedMovedToCloud = 0, this.localDroppedNotOwned = 0, this.localSelectedChatCount = 0, this.mixedGroupCount = 0, this.localOnlyGroupCount = 0, this.noEvidenceReason = on.UNSPECIFIED, this.privacyMode = o.Y.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zr, e, t);
        }
        static $() {
          return ["PreviewStagedProjectsDiagnostics|1 prompt_attribution 9|2 model 9|3 latency_ms 13|4 evidence_chat_count 13|5 group_count 13|6 denied_group_count 13|7 selected_chat_count 13|8 result_text_count 13|9 rejected_count 13|10 result_text_policy #0|11 guidance_source #1|12 has_root_projects 8|13 already_seeded 8|14 malformed_shape #2|15 malformed_has_projects_key 8|16 malformed_top_level_key_count 13|17 reply_length 13|18 reply_sha8 9|19 rejected_unknown_group 13|20 rejected_bad_field 13|21 rejected_too_few_chats 13|22 rejected_overlapping_chats 13|23 rejected_duplicate_name 13|24 local_evidence_policy #3|25 local_payload_rejection #4|26 local_chat_count_received 13|27 local_chat_count_admitted 13|28 local_dropped_cloud_lineage 13|29 local_dropped_bad_title 13|30 local_dropped_unsafe_text 13|31 local_dropped_bad_repo 13|32 local_dropped_stale 13|33 local_dropped_duplicate 13|34 local_dropped_moved_to_cloud 13|35 local_dropped_not_owned 13|36 local_selected_chat_count 13|37 mixed_group_count 13|38 local_only_group_count 13|39 no_evidence_reason #5|40 privacy_mode #6", en, tn, rn, nn, sn, on, o.Y];
        }
      }
      var en = (0, i.QT)(n.proto3, at, "PreviewStagedProjectsDiagnostics.ResultTextPolicy", [[0, "UNSPECIFIED"], [1, "TRAINING_ALLOWED"], [2, "HEADER_ONLY"]], 1),
        tn = (0, i.QT)(n.proto3, at, "PreviewStagedProjectsDiagnostics.GuidanceSource", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "CONFIG"], [3, "MIXED"]], 1),
        rn = (0, i.QT)(n.proto3, at, "PreviewStagedProjectsDiagnostics.MalformedShape", [[0, "UNSPECIFIED"], [1, "NO_OBJECT"], [2, "UNTERMINATED_OBJECT"], [3, "INVALID_JSON"], [4, "NO_PROJECTS_ARRAY"]], 1),
        nn = (0, i.QT)(n.proto3, at, "PreviewStagedProjectsDiagnostics.LocalEvidencePolicy", [[0, "UNSPECIFIED"], [1, "DISALLOWED"], [2, "HEADERS"]], 1),
        sn = (0, i.QT)(n.proto3, at, "PreviewStagedProjectsDiagnostics.LocalPayloadRejection", [[0, "UNSPECIFIED"], [1, "POLICY"], [2, "UNKNOWN_SCHEMA"], [3, "TOO_MANY_CHATS"], [4, "PAYLOAD_TOO_LARGE"], [5, "DEDUPE_UNAVAILABLE"]], 1),
        on = (0, i.QT)(n.proto3, at, "PreviewStagedProjectsDiagnostics.NoEvidenceReason", [[0, "UNSPECIFIED"], [1, "TOO_FEW_CHATS"], [2, "NO_REPO_GROUP"], [3, "ALL_GROUPS_DENIED"]], 1);
      class an extends ct {
        constructor(e) {
          super(), this.outcome = cn.UNSPECIFIED, this.candidates = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new an().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new an().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new an().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(an, e, t);
        }
        static $() {
          return ["PreviewStagedProjectsResponse|1 outcome #0|2 candidates #1*|3 diagnostics #2", cn, Xr, Zr];
        }
      }
      var cn = (0, i.QT)(n.proto3, at, "PreviewStagedProjectsResponse.Outcome", [[0, "UNSPECIFIED"], [1, "GENERATED"], [2, "NO_EVIDENCE"], [3, "MALFORMED"], [4, "INELIGIBLE_GATE"], [5, "INELIGIBLE_PRIVACY"]], 1);
      class ln extends ct {
        constructor(e) {
          super(), this.bcId = "", this.newName = "", this.visibility = un.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ln().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ln().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ln().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ln, e, t);
        }
        static $() {
          return ["PublishBackgroundComposerTempRepoRequest|1 bc_id 9|2 new_name 9|3 visibility #0", un];
        }
      }
      var un = (0, i.QT)(n.proto3, at, "PublishBackgroundComposerTempRepoRequest.Visibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "INTERNAL"]], 1);
      class dn extends ct {
        constructor(e) {
          super(), this.owner = "", this.name = "", this.canonicalRepoUrl = "", this.published = !1, this.visibility = un.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dn, e, t);
        }
        static $() {
          return ["PublishBackgroundComposerTempRepoResponse|1 owner 9|2 name 9|3 canonical_repo_url 9|4 published 8|5 visibility #0", un];
        }
      }
      class pn extends ct {
        constructor(e) {
          super(), this.bcId = "", this.parentAgentId = "", this.parentAgentType = It.UNSPECIFIED, this.subagentType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pn, e, t);
        }
        static $() {
          return ["ReparentBackgroundComposerRequest|1 bc_id 9|2 parent_agent_id 9|3 parent_agent_type #0|4 subagent_type 9", It];
        }
      }
      class mn extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mn, e, t);
        }
        static $() {
          return ["ReparentBackgroundComposerResponse"];
        }
      }
      class hn extends ct {
        constructor(e) {
          super(), this.workerBcId = "", this.managerBcId = "", this.spawnKind = lt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hn, e, t);
        }
        static $() {
          return ["SetWorkerManagerRequest|1 worker_bc_id 9|2 manager_bc_id 9|3 spawn_kind #0|4 tool_call_id 9?", lt];
        }
      }
      class fn extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fn, e, t);
        }
        static $() {
          return ["SetWorkerManagerResponse"];
        }
      }
      class gn extends ct {
        constructor(e) {
          super(), this.managerBcId = "", this.creationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gn, e, t);
        }
        static $() {
          return ["CreateProjectWorkerRequest|1 manager_bc_id 9|2 creation_id 9|3 start_request #0", Ri];
        }
      }
      class yn extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yn, e, t);
        }
        static $() {
          return ["CreateProjectWorkerResponse|1 composer #0|2 was_swapped_to_default 8?|3 initial_run_id 9?", Ho];
        }
      }
      class wn extends ct {
        constructor(e) {
          super(), this.bcId = "", this.firstMessage = "", this.kickoff = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wn, e, t);
        }
        static $() {
          return ["JoinProjectRequest|1 bc_id 9|2 first_message 9|3 kickoff 8"];
        }
      }
      class vn extends ct {
        constructor(e) {
          super(), this.sessionBcId = "", this.created = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vn, e, t);
        }
        static $() {
          return ["JoinProjectResponse|1 session_bc_id 9|2 created 8"];
        }
      }
      class _n extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_n, e, t);
        }
        static $() {
          return ["ListProjectSessionsRequest|1 bc_id 9"];
        }
      }
      class bn extends ct {
        constructor(e) {
          super(), this.sessionBcId = "", this.displayName = "", this.isRoot = !1, this.isCaller = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bn, e, t);
        }
        static $() {
          return ["ProjectSessionInfo|1 session_bc_id 9|2 display_name 9|3 is_root 8|4 is_caller 8|5 user_id 5?|6 email 9?|7 profile_picture_url 9?"];
        }
      }
      class Sn extends ct {
        constructor(e) {
          super(), this.userId = 0, this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sn, e, t);
        }
        static $() {
          return ["ProjectInviteeInfo|1 user_id 5|2 display_name 9|3 email 9?|4 profile_picture_url 9?"];
        }
      }
      class kn extends ct {
        constructor(e) {
          super(), this.projectBcId = "", this.sessions = [], this.joinable = !1, this.invitees = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kn, e, t);
        }
        static $() {
          return ["ListProjectSessionsResponse|1 project_bc_id 9|2 sessions #0*|3 joinable 8|4 not_joinable_reason #1?|5 invitees #2*", bn, ut, Sn];
        }
      }
      class xn extends ct {
        constructor(e) {
          super(), this.bcId = "", this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xn, e, t);
        }
        static $() {
          return ["InviteToProjectRequest|1 bc_id 9|2 user_id 5"];
        }
      }
      class En extends ct {
        constructor(e) {
          super(), this.created = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new En().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new En().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new En().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(En, e, t);
        }
        static $() {
          return ["InviteToProjectResponse|1 created 8"];
        }
      }
      class In extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new In().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new In().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new In().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(In, e, t);
        }
        static $() {
          return ["ListMyProjectInvitesRequest"];
        }
      }
      class Tn extends ct {
        constructor(e) {
          super(), this.projectBcId = "", this.name = "", this.invitedByName = "", this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tn, e, t);
        }
        static $() {
          return ["MyProjectInvite|1 project_bc_id 9|2 name 9|3 project_metadata #0?|4 invited_by_name 9|5 created_at_ms 3", Or];
        }
      }
      class Cn extends ct {
        constructor(e) {
          super(), this.invites = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cn, e, t);
        }
        static $() {
          return ["ListMyProjectInvitesResponse|1 invites #0*", Tn];
        }
      }
      class Pn extends ct {
        constructor(e) {
          super(), this.projectBcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pn, e, t);
        }
        static $() {
          return ["DeclineProjectInviteRequest|1 project_bc_id 9"];
        }
      }
      class An extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new An().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new An().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new An().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(An, e, t);
        }
        static $() {
          return ["DeclineProjectInviteResponse"];
        }
      }
      class Rn extends ct {
        constructor(e) {
          super(), this.bcId = "", this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rn, e, t);
        }
        static $() {
          return ["RemoveFromProjectRequest|1 bc_id 9|2 user_id 5"];
        }
      }
      class Mn extends ct {
        constructor(e) {
          super(), this.removed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mn, e, t);
        }
        static $() {
          return ["RemoveFromProjectResponse|1 removed 8"];
        }
      }
      class Jn extends ct {
        constructor(e) {
          super(), this.projectBcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jn, e, t);
        }
        static $() {
          return ["GetProjectTrackedTasksRequest|1 project_bc_id 9|2 since_seq 3?"];
        }
      }