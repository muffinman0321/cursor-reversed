class eLt extends bDt {
      constructor(t) {
        super(), this.schemaVersion = 0, this.consent = nLt.UNSPECIFIED, this.chats = [], this.eligibleCount = 0, this.droppedNotTopLevel = 0, this.droppedProjectLineage = 0, this.droppedCloudLineage = 0, this.droppedNoRemote = 0, this.droppedAmbiguousRepo = 0, this.droppedStale = 0, this.droppedUntitled = 0, this.clientFilterVersion = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eLt, t, r);
      }
      static $() {
        return ["LocalEvidencePayload|1 schema_version 13|2 consent #0|3 chats #1*|4 eligible_count 13|5 dropped_not_top_level 13|6 dropped_project_lineage 13|7 dropped_cloud_lineage 13|8 dropped_no_remote 13|9 dropped_ambiguous_repo 13|10 dropped_stale 13|11 dropped_untitled 13|12 client_filter_version 9", nLt, rLt];
      }
    }
    var nLt = (0, u.QT)(a.proto3, qDt, "LocalEvidencePayload.Consent", [[0, "UNSPECIFIED"], [1, "HEADERS_ONLY"]], 1);
    class sLt extends bDt {
      constructor(t) {
        super(), this.allowExistingProjects = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sLt, t, r);
      }
      static $() {
        return ["SeedStagedProjectsRequest|1 local_evidence #0|2 allow_existing_projects 8", eLt];
      }
    }
    class iLt extends bDt {
      constructor(t) {
        super(), this.outcome = oLt.UNSPECIFIED, this.stagedProjects = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iLt, t, r);
      }
      static $() {
        return ["SeedStagedProjectsResponse|1 outcome #0|2 staged_projects #1*", oLt, ZFt];
      }
    }
    var oLt = (0, u.QT)(a.proto3, qDt, "SeedStagedProjectsResponse.Outcome", [[0, "UNSPECIFIED"], [1, "SEEDED"], [2, "ALREADY_SEEDED"], [3, "INELIGIBLE_GATE"], [4, "INELIGIBLE_PRIVACY"], [5, "INELIGIBLE_HAS_PROJECTS"], [6, "INELIGIBLE_NO_EVIDENCE"], [7, "INELIGIBLE_NO_SCM_CONNECTION"], [8, "INELIGIBLE_PLAN"]], 1);
    class aLt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aLt, t, r);
      }
      static $() {
        return ["ListStagedProjectsRequest"];
      }
    }
    class uLt extends bDt {
      constructor(t) {
        super(), this.stagedProjects = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uLt, t, r);
      }
      static $() {
        return ["ListStagedProjectsResponse|1 staged_projects #0*", ZFt];
      }
    }
    class cLt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cLt, t, r);
      }
      static $() {
        return ["DismissStagedProjectRequest|1 bc_id 9"];
      }
    }
    class lLt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lLt, t, r);
      }
      static $() {
        return ["DismissStagedProjectResponse"];
      }
    }
    class mLt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mLt, t, r);
      }
      static $() {
        return ["PreviewStagedProjectsRequest|1 local_evidence #0", eLt];
      }
    }
    class dLt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dLt, t, r);
      }
      static $() {
        return ["DeleteStagedProjectsRequest"];
      }
    }
    class fLt extends bDt {
      constructor(t) {
        super(), this.deletedStagedProjects = 0, this.deletedSeeds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fLt, t, r);
      }
      static $() {
        return ["DeleteStagedProjectsResponse|1 deleted_staged_projects 13|2 deleted_seeds 13"];
      }
    }
    class pLt extends bDt {
      constructor(t) {
        super(), this.name = "", this.description = "", this.icon = "", this.initDescription = "", this.repoLabel = "", this.targetKey = "", this.evidenceAliases = [], this.evidenceCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pLt, t, r);
      }
      static $() {
        return ["PreviewStagedProjectCandidate|1 name 9|2 description 9|3 icon 9|4 init_description 9|5 repo_label 9|6 environment_name 9?|7 target_key 9|8 evidence_aliases 9*|9 evidence_count 13"];
      }
    }
    class hLt extends bDt {
      constructor(t) {
        super(), this.promptAttribution = "", this.model = "", this.latencyMs = 0, this.evidenceChatCount = 0, this.groupCount = 0, this.deniedGroupCount = 0, this.selectedChatCount = 0, this.resultTextCount = 0, this.rejectedCount = 0, this.resultTextPolicy = gLt.UNSPECIFIED, this.guidanceSource = _Lt.UNSPECIFIED, this.hasRootProjects = !1, this.alreadySeeded = !1, this.malformedShape = yLt.UNSPECIFIED, this.malformedHasProjectsKey = !1, this.malformedTopLevelKeyCount = 0, this.replyLength = 0, this.replySha8 = "", this.rejectedUnknownGroup = 0, this.rejectedBadField = 0, this.rejectedTooFewChats = 0, this.rejectedOverlappingChats = 0, this.rejectedDuplicateName = 0, this.localEvidencePolicy = wLt.UNSPECIFIED, this.localPayloadRejection = JLt.UNSPECIFIED, this.localChatCountReceived = 0, this.localChatCountAdmitted = 0, this.localDroppedCloudLineage = 0, this.localDroppedBadTitle = 0, this.localDroppedUnsafeText = 0, this.localDroppedBadRepo = 0, this.localDroppedStale = 0, this.localDroppedDuplicate = 0, this.localDroppedMovedToCloud = 0, this.localDroppedNotOwned = 0, this.localSelectedChatCount = 0, this.mixedGroupCount = 0, this.localOnlyGroupCount = 0, this.noEvidenceReason = SLt.UNSPECIFIED, this.privacyMode = Ye.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hLt, t, r);
      }
      static $() {
        return ["PreviewStagedProjectsDiagnostics|1 prompt_attribution 9|2 model 9|3 latency_ms 13|4 evidence_chat_count 13|5 group_count 13|6 denied_group_count 13|7 selected_chat_count 13|8 result_text_count 13|9 rejected_count 13|10 result_text_policy #0|11 guidance_source #1|12 has_root_projects 8|13 already_seeded 8|14 malformed_shape #2|15 malformed_has_projects_key 8|16 malformed_top_level_key_count 13|17 reply_length 13|18 reply_sha8 9|19 rejected_unknown_group 13|20 rejected_bad_field 13|21 rejected_too_few_chats 13|22 rejected_overlapping_chats 13|23 rejected_duplicate_name 13|24 local_evidence_policy #3|25 local_payload_rejection #4|26 local_chat_count_received 13|27 local_chat_count_admitted 13|28 local_dropped_cloud_lineage 13|29 local_dropped_bad_title 13|30 local_dropped_unsafe_text 13|31 local_dropped_bad_repo 13|32 local_dropped_stale 13|33 local_dropped_duplicate 13|34 local_dropped_moved_to_cloud 13|35 local_dropped_not_owned 13|36 local_selected_chat_count 13|37 mixed_group_count 13|38 local_only_group_count 13|39 no_evidence_reason #5|40 privacy_mode #6", gLt, _Lt, yLt, wLt, JLt, SLt, Ye];
      }
    }
    var gLt = (0, u.QT)(a.proto3, qDt, "PreviewStagedProjectsDiagnostics.ResultTextPolicy", [[0, "UNSPECIFIED"], [1, "TRAINING_ALLOWED"], [2, "HEADER_ONLY"]], 1),
      _Lt = (0, u.QT)(a.proto3, qDt, "PreviewStagedProjectsDiagnostics.GuidanceSource", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "CONFIG"], [3, "MIXED"]], 1),
      yLt = (0, u.QT)(a.proto3, qDt, "PreviewStagedProjectsDiagnostics.MalformedShape", [[0, "UNSPECIFIED"], [1, "NO_OBJECT"], [2, "UNTERMINATED_OBJECT"], [3, "INVALID_JSON"], [4, "NO_PROJECTS_ARRAY"]], 1),
      wLt = (0, u.QT)(a.proto3, qDt, "PreviewStagedProjectsDiagnostics.LocalEvidencePolicy", [[0, "UNSPECIFIED"], [1, "DISALLOWED"], [2, "HEADERS"]], 1),
      JLt = (0, u.QT)(a.proto3, qDt, "PreviewStagedProjectsDiagnostics.LocalPayloadRejection", [[0, "UNSPECIFIED"], [1, "POLICY"], [2, "UNKNOWN_SCHEMA"], [3, "TOO_MANY_CHATS"], [4, "PAYLOAD_TOO_LARGE"], [5, "DEDUPE_UNAVAILABLE"]], 1),
      SLt = (0, u.QT)(a.proto3, qDt, "PreviewStagedProjectsDiagnostics.NoEvidenceReason", [[0, "UNSPECIFIED"], [1, "TOO_FEW_CHATS"], [2, "NO_REPO_GROUP"], [3, "ALL_GROUPS_DENIED"]], 1);
    class BLt extends bDt {
      constructor(t) {
        super(), this.outcome = qLt.UNSPECIFIED, this.candidates = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BLt, t, r);
      }
      static $() {
        return ["PreviewStagedProjectsResponse|1 outcome #0|2 candidates #1*|3 diagnostics #2", qLt, pLt, hLt];
      }
    }
    var qLt = (0, u.QT)(a.proto3, qDt, "PreviewStagedProjectsResponse.Outcome", [[0, "UNSPECIFIED"], [1, "GENERATED"], [2, "NO_EVIDENCE"], [3, "MALFORMED"], [4, "INELIGIBLE_GATE"], [5, "INELIGIBLE_PRIVACY"]], 1);
    class bLt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.newName = "", this.visibility = vLt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bLt, t, r);
      }
      static $() {
        return ["PublishBackgroundComposerTempRepoRequest|1 bc_id 9|2 new_name 9|3 visibility #0", vLt];
      }
    }
    var vLt = (0, u.QT)(a.proto3, qDt, "PublishBackgroundComposerTempRepoRequest.Visibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "INTERNAL"]], 1);
    class kLt extends bDt {
      constructor(t) {
        super(), this.owner = "", this.name = "", this.canonicalRepoUrl = "", this.published = !1, this.visibility = vLt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kLt, t, r);
      }
      static $() {
        return ["PublishBackgroundComposerTempRepoResponse|1 owner 9|2 name 9|3 canonical_repo_url 9|4 published 8|5 visibility #0", vLt];
      }
    }
    class PLt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.parentAgentId = "", this.parentAgentType = LDt.UNSPECIFIED, this.subagentType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PLt, t, r);
      }
      static $() {
        return ["ReparentBackgroundComposerRequest|1 bc_id 9|2 parent_agent_id 9|3 parent_agent_type #0|4 subagent_type 9", LDt];
      }
    }
    class ILt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ILt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ILt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ILt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ILt, t, r);
      }
      static $() {
        return ["ReparentBackgroundComposerResponse"];
      }
    }
    class TLt extends bDt {
      constructor(t) {
        super(), this.workerBcId = "", this.managerBcId = "", this.spawnKind = vDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TLt, t, r);
      }
      static $() {
        return ["SetWorkerManagerRequest|1 worker_bc_id 9|2 manager_bc_id 9|3 spawn_kind #0|4 tool_call_id 9?", vDt];
      }
    }
    class xLt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xLt, t, r);
      }
      static $() {
        return ["SetWorkerManagerResponse"];
      }
    }
    class ELt extends bDt {
      constructor(t) {
        super(), this.managerBcId = "", this.creationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ELt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ELt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ELt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ELt, t, r);
      }
      static $() {
        return ["CreateProjectWorkerRequest|1 manager_bc_id 9|2 creation_id 9|3 start_request #0", KKt];
      }
    }
    class RLt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RLt, t, r);
      }
      static $() {
        return ["CreateProjectWorkerResponse|1 composer #0|2 was_swapped_to_default 8?|3 initial_run_id 9?", aKt];
      }
    }
    class CLt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.firstMessage = "", this.kickoff = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CLt, t, r);
      }
      static $() {
        return ["JoinProjectRequest|1 bc_id 9|2 first_message 9|3 kickoff 8"];
      }
    }
    class ULt extends bDt {
      constructor(t) {
        super(), this.sessionBcId = "", this.created = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ULt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ULt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ULt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ULt, t, r);
      }
      static $() {
        return ["JoinProjectResponse|1 session_bc_id 9|2 created 8"];
      }
    }
    class ALt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ALt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ALt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ALt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ALt, t, r);
      }
      static $() {
        return ["ListProjectSessionsRequest|1 bc_id 9"];
      }
    }
    class OLt extends bDt {
      constructor(t) {
        super(), this.sessionBcId = "", this.displayName = "", this.isRoot = !1, this.isCaller = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OLt, t, r);
      }
      static $() {
        return ["ProjectSessionInfo|1 session_bc_id 9|2 display_name 9|3 is_root 8|4 is_caller 8|5 user_id 5?|6 email 9?|7 profile_picture_url 9?"];
      }
    }
    class NLt extends bDt {
      constructor(t) {
        super(), this.userId = 0, this.displayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NLt, t, r);
      }
      static $() {
        return ["ProjectInviteeInfo|1 user_id 5|2 display_name 9|3 email 9?|4 profile_picture_url 9?"];
      }
    }
    class MLt extends bDt {
      constructor(t) {
        super(), this.projectBcId = "", this.sessions = [], this.joinable = !1, this.invitees = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MLt, t, r);
      }
      static $() {
        return ["ListProjectSessionsResponse|1 project_bc_id 9|2 sessions #0*|3 joinable 8|4 not_joinable_reason #1?|5 invitees #2*", OLt, kDt, NLt];
      }
    }
    class $Lt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Lt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Lt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Lt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Lt, t, r);
      }
      static $() {
        return ["InviteToProjectRequest|1 bc_id 9|2 user_id 5"];
      }
    }
    class DLt extends bDt {
      constructor(t) {
        super(), this.created = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DLt, t, r);
      }
      static $() {
        return ["InviteToProjectResponse|1 created 8"];
      }
    }
    class FLt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FLt, t, r);
      }
      static $() {
        return ["ListMyProjectInvitesRequest"];
      }
    }
    class LLt extends bDt {
      constructor(t) {
        super(), this.projectBcId = "", this.name = "", this.invitedByName = "", this.createdAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LLt, t, r);
      }
      static $() {
        return ["MyProjectInvite|1 project_bc_id 9|2 name 9|3 project_metadata #0?|4 invited_by_name 9|5 created_at_ms 3", QFt];
      }
    }
    class GLt extends bDt {
      constructor(t) {
        super(), this.invites = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GLt, t, r);
      }
      static $() {
        return ["ListMyProjectInvitesResponse|1 invites #0*", LLt];
      }
    }
    class zLt extends bDt {
      constructor(t) {
        super(), this.projectBcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zLt, t, r);
      }
      static $() {
        return ["DeclineProjectInviteRequest|1 project_bc_id 9"];
      }
    }
    class KLt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KLt, t, r);
      }
      static $() {
        return ["DeclineProjectInviteResponse"];
      }
    }
    class jLt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jLt, t, r);
      }
      static $() {
        return ["RemoveFromProjectRequest|1 bc_id 9|2 user_id 5"];
      }
    }
    class VLt extends bDt {
      constructor(t) {
        super(), this.removed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VLt, t, r);
      }
      static $() {
        return ["RemoveFromProjectResponse|1 removed 8"];
      }
    }
    class HLt extends bDt {
      constructor(t) {
        super(), this.projectBcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HLt, t, r);
      }
      static $() {
        return ["GetProjectTrackedTasksRequest|1 project_bc_id 9|2 since_seq 3?"];
      }
    }
    class WLt extends bDt {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WLt, t, r);
      }
      static $() {
        return ["GetProjectTrackedTasksResponse|1 snapshot #0 result|2 not_available #1 result", QLt, YLt];
      }
    }
    class QLt extends bDt {
      constructor(t) {
        super(), this.asOfSeq = a.protoInt64.zero, this.full = !1, this.keyPrefix = "", this.statuses = [], this.members = [], this.tasks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QLt, t, r);
      }
      static $() {
        return ["ProjectTrackedTasks|1 as_of_seq 3|2 full 8|3 key_prefix 9|4 statuses #0*|5 members #1*|6 tasks #2*", sGt, iGt, ZLt];
      }
    }
    class YLt extends bDt {
      constructor(t) {
        super(), this.reason = XLt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YLt, t, r);
      }
      static $() {
        return ["TrackedTasksNotAvailable|1 reason #0", XLt];
      }
    }
    var XLt = (0, u.QT)(a.proto3, qDt, "TrackedTasksNotAvailable.Reason", [[0, "UNSPECIFIED"], [1, "NOT_ENABLED"]], 1);
    class ZLt extends bDt {
      constructor(t) {
        super(), this.key = "", this.number = 0, this.title = "", this.statusId = "", this.orderKey = "", this.links = [], this.statusChangedAtMs = a.protoInt64.zero, this.updatedAtMs = a.protoInt64.zero, this.updatedSeq = a.protoInt64.zero, this.deleted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZLt, t, r);
      }
      static $() {
        return ["TrackedTask|1 key 9|2 number 5|3 title 9|4 status_id 9|5 owner_user_id 3?|6 parent_number 5?|7 order_key 9|8 links #0*|9 status_changed_at_ms 3|10 updated_at_ms 3|11 updated_seq 3|12 deleted 8", tGt];
      }
    }
    class tGt extends bDt {
      constructor(t) {
        super(), this.target = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tGt, t, r);
      }
      static $() {
        return ["TrackedTaskLink|1 agent_bc_id 9 target|2 pr #0 target|3 document #1 target|4 url #2 target", rGt, eGt, nGt];
      }
    }
    class rGt extends bDt {
      constructor(t) {
        super(), this.url = "", this.source = "", this.openedByAgentBcId = "", this.countsForCompletion = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rGt, t, r);
      }
      static $() {
        return ["TrackedTaskPrLink|1 url 9|2 source 9|3 opened_by_agent_bc_id 9|4 counts_for_completion 8|5 number 5?"];
      }
    }
    class eGt extends bDt {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eGt, t, r);
      }
      static $() {
        return ["TrackedTaskDocumentLink|1 path 9|2 label 9?"];
      }
    }
    class nGt extends bDt {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nGt, t, r);
      }
      static $() {
        return ["TrackedTaskUrlLink|1 url 9|2 label 9?"];
      }
    }
    class sGt extends bDt {
      constructor(t) {
        super(), this.id = "", this.label = "", this.icon = "", this.category = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sGt, t, r);
      }
      static $() {
        return ["TrackedTaskStatus|1 id 9|2 label 9|3 icon 9|4 category 9"];
      }
    }
    class iGt extends bDt {
      constructor(t) {
        super(), this.userId = a.protoInt64.zero, this.displayName = "", this.isProjectOwner = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iGt, t, r);
      }
      static $() {
        return ["TrackedTaskMember|1 user_id 3|2 display_name 9|3 avatar_url 9?|4 is_project_owner 8"];
      }
    }
    class oGt extends bDt {
      constructor(t) {
        super(), this.projectBcId = "", this.edits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oGt, t, r);
      }
      static $() {
        return ["MutateProjectTrackedTasksRequest|1 project_bc_id 9|3 edits #0*", aGt];
      }
    }
    class aGt extends bDt {
      constructor(t) {
        super(), this.number = 0, this.statusId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aGt, t, r);
      }
      static $() {
        return ["TrackedTaskEdit|1 number 5|2 status_id 9"];
      }
    }
    class uGt extends bDt {
      constructor(t) {
        super(), this.asOfSeq = a.protoInt64.zero, this.tasks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uGt, t, r);
      }
      static $() {
        return ["MutateProjectTrackedTasksResponse|1 as_of_seq 3|2 tasks #0*", ZLt];
      }
    }
    class cGt extends bDt {
      constructor(t) {
        super(), this.workerBcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cGt, t, r);
      }
      static $() {
        return ["ClearWorkerManagerRequest|1 worker_bc_id 9"];
      }
    }