var j$p = S.makeEnum("origin.v1.AtlasFreshness", [{
    no: 0,
    name: "ATLAS_FRESHNESS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ATLAS_FRESHNESS_EAGER",
    localName: "EAGER"
  }, {
    no: 2,
    name: "ATLAS_FRESHNESS_BALANCED",
    localName: "BALANCED"
  }, {
    no: 3,
    name: "ATLAS_FRESHNESS_RELAXED",
    localName: "RELAXED"
  }, {
    no: 4,
    name: "ATLAS_FRESHNESS_MANUAL",
    localName: "MANUAL"
  }]),
  UTy = S.makeMessageType("origin.v1.GetAtlasNodeRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  $Ty = S.makeMessageType("origin.v1.AtlasNodeLayerContent", () => [{
    no: 1,
    name: "layer",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content_markdown",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "digest_json",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "last_gen_at",
    kind: "scalar",
    T: 9
  }]),
  HTy = S.makeMessageType("origin.v1.GetAtlasNodeResponse", () => [{
    no: 1,
    name: "last_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "layers",
    kind: "message",
    T: $Ty,
    repeated: !0
  }]),
  WTy = S.makeMessageType("origin.v1.AtlasLayerStatus", () => [{
    no: 1,
    name: "layer",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "generated_nodes",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "pending_nodes",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "last_gen_at",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "failed_nodes",
    kind: "scalar",
    T: 5
  }]),
  GTy = S.makeMessageType("origin.v1.GetAtlasRepoStatusRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }]),
  V$p = S.makeMessageType("origin.v1.GetAtlasRepoStatusResponse", () => [{
    no: 1,
    name: "configured",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "node_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "layers",
    kind: "message",
    T: WTy,
    repeated: !0
  }, {
    no: 6,
    name: "refreshing",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "freshness",
    kind: "enum",
    T: S.getEnumType(j$p)
  }]),
  jTy = S.makeMessageType("origin.v1.SetAtlasRepoConfigRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "enabled_layers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "freshness",
    kind: "enum",
    T: S.getEnumType(j$p)
  }]),
  VTy = S.makeMessageType("origin.v1.SetAtlasRepoConfigResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: V$p
  }]),
  qTy = S.makeMessageType("origin.v1.RefreshAtlasRepoRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }]),
  zTy = S.makeMessageType("origin.v1.RefreshAtlasRepoResponse", () => [{
    no: 1,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }]),
  KTy = S.makeMessageType("origin.v1.ListAtlasNodePathsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  YTy = S.makeMessageType("origin.v1.AtlasNodePathEntry", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagram_kinds",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  XTy = S.makeMessageType("origin.v1.ListAtlasNodePathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entries",
    kind: "message",
    T: YTy,
    repeated: !0
  }]);
I(), yi(), EH();
var q$p = S.makeEnum("origin.v1.RulesetEnforcement", [{
    no: 0,
    name: "RULESET_ENFORCEMENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RULESET_ENFORCEMENT_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "RULESET_ENFORCEMENT_EVALUATE",
    localName: "EVALUATE"
  }, {
    no: 3,
    name: "RULESET_ENFORCEMENT_DISABLED",
    localName: "DISABLED"
  }]),
  z$p = S.makeEnum("origin.v1.RulesetKind", [{
    no: 0,
    name: "RULESET_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RULESET_KIND_MERGE_BRANCH",
    localName: "MERGE_BRANCH"
  }, {
    no: 2,
    name: "RULESET_KIND_PUSH_BRANCH",
    localName: "PUSH_BRANCH"
  }, {
    no: 3,
    name: "RULESET_KIND_PUSH_TAG",
    localName: "PUSH_TAG"
  }, {
    no: 4,
    name: "RULESET_KIND_PUSH_REPOSITORY",
    localName: "PUSH_REPOSITORY"
  }]),
  K$p = S.makeEnum("origin.v1.RulesetBypassMode", [{
    no: 0,
    name: "RULESET_BYPASS_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RULESET_BYPASS_MODE_ALWAYS",
    localName: "ALWAYS"
  }, {
    no: 2,
    name: "RULESET_BYPASS_MODE_PULL_REQUEST_ONLY",
    localName: "PULL_REQUEST_ONLY"
  }]),
  Y$p = S.makeEnum("origin.v1.RulesetBypassActorKind", [{
    no: 0,
    name: "RULESET_BYPASS_ACTOR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RULESET_BYPASS_ACTOR_KIND_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "RULESET_BYPASS_ACTOR_KIND_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "RULESET_BYPASS_ACTOR_KIND_APP",
    localName: "APP"
  }, {
    no: 6,
    name: "RULESET_BYPASS_ACTOR_KIND_ORIGIN_ROLE",
    localName: "ORIGIN_ROLE"
  }]),
  ZTy = S.makeMessageType("origin.v1.RulesetRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rule_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "parameters",
    kind: "message",
    T: rd
  }]),
  QTy = S.makeMessageType("origin.v1.RulesetBypassActor", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bypass_mode",
    kind: "enum",
    T: S.getEnumType(K$p)
  }, {
    no: 3,
    name: "actor_kind",
    kind: "enum",
    T: S.getEnumType(Y$p)
  }, {
    no: 4,
    name: "actor_payload",
    kind: "message",
    T: rd
  }]),
  qea = S.makeMessageType("origin.v1.Ruleset", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "enforcement",
    kind: "enum",
    T: S.getEnumType(q$p)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(z$p)
  }, {
    no: 7,
    name: "included_ref_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "excluded_ref_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "rules",
    kind: "message",
    T: ZTy,
    repeated: !0
  }, {
    no: 10,
    name: "bypass_actors",
    kind: "message",
    T: QTy,
    repeated: !0
  }]),
  JTy = S.makeMessageType("origin.v1.RulesetRuleInput", () => [{
    no: 1,
    name: "rule_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: rd
  }]),
  eEy = S.makeMessageType("origin.v1.RulesetBypassActorInput", () => [{
    no: 1,
    name: "bypass_mode",
    kind: "enum",
    T: S.getEnumType(K$p)
  }, {
    no: 2,
    name: "actor_kind",
    kind: "enum",
    T: S.getEnumType(Y$p)
  }, {
    no: 3,
    name: "actor_payload",
    kind: "message",
    T: rd
  }]),
  tEy = S.makeMessageType("origin.v1.ListRulesetsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }]),
  nEy = S.makeMessageType("origin.v1.ListRulesetsResponse", () => [{
    no: 1,
    name: "rulesets",
    kind: "message",
    T: qea,
    repeated: !0
  }]),
  iEy = S.makeMessageType("origin.v1.GetRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  rEy = S.makeMessageType("origin.v1.GetRulesetResponse", () => [{
    no: 1,
    name: "ruleset",
    kind: "message",
    T: qea
  }]),
  sEy = S.makeMessageType("origin.v1.UpsertRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "enforcement",
    kind: "enum",
    T: S.getEnumType(q$p)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(z$p)
  }, {
    no: 7,
    name: "included_ref_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "excluded_ref_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "rules",
    kind: "message",
    T: JTy,
    repeated: !0
  }, {
    no: 10,
    name: "bypass_actors",
    kind: "message",
    T: eEy,
    repeated: !0
  }]),
  oEy = S.makeMessageType("origin.v1.UpsertRulesetResponse", () => [{
    no: 1,
    name: "ruleset",
    kind: "message",
    T: qea
  }]),
  aEy = S.makeMessageType("origin.v1.DeleteRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  cEy = S.makeMessageType("origin.v1.DeleteRulesetResponse", () => [{
    no: 1,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]);
I(), yi(), EH();
var Nbr = S.makeMessageType("origin.v1.Label", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "color",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Mr
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: Mr
  }]),
  lEy = S.makeMessageType("origin.v1.CreateLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "color",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  uEy = S.makeMessageType("origin.v1.CreateLabelResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: Nbr
  }]),
  dEy = S.makeMessageType("origin.v1.UpdateLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "color",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hEy = S.makeMessageType("origin.v1.UpdateLabelResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: Nbr
  }]),
  pEy = S.makeMessageType("origin.v1.DeleteLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  mEy = S.makeMessageType("origin.v1.DeleteLabelResponse", []),
  gEy = S.makeMessageType("origin.v1.ListLabelsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "search_query",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  fEy = S.makeMessageType("origin.v1.ListLabelsResponse", () => [{
    no: 1,
    name: "labels",
    kind: "message",
    T: Nbr,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  vEy = S.makeMessageType("origin.v1.GetLabelByNameRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  _Ey = S.makeMessageType("origin.v1.GetLabelByNameResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: Nbr,
    opt: !0
  }]),
  bEy = S.makeMessageType("origin.v1.AddLabelToChangeRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: gg
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  yEy = S.makeMessageType("origin.v1.AddLabelToChangeResponse", []),
  SEy = S.makeMessageType("origin.v1.RemoveLabelFromChangeRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: gg
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  kEy = S.makeMessageType("origin.v1.RemoveLabelFromChangeResponse", []);
I(), yi(), EH();
var wEy = S.makeMessageType("origin.v1.WatchChangeSyncEventsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  CEy = S.makeMessageType("origin.v1.WatchChangeSyncEventsResponse", () => [{
    no: 1,
    name: "snapshot_json",
    kind: "scalar",
    T: 9,
    oneof: "frame"
  }, {
    no: 2,
    name: "event_json",
    kind: "scalar",
    T: 9,
    oneof: "frame"
  }, {
    no: 3,
    name: "heartbeat",
    kind: "message",
    T: X$p,
    oneof: "frame"
  }]),
  X$p = S.makeMessageType("origin.v1.SyncEventHeartbeat", []),
  Rot = S.makeMessageType("origin.v1.ChangeSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "resume",
    kind: "message",
    T: TEy,
    opt: !0
  }]),
  TEy = S.makeMessageType("origin.v1.SyncResumeCursor", () => [{
    no: 1,
    name: "stream_seqs",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 4
    }
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_version_number",
    kind: "scalar",
    T: 13
  }]),
  EEy = S.makeMessageType("origin.v1.ShaSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  IEy = S.makeMessageType("origin.v1.RepoSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }]),
  xEy = S.makeMessageType("origin.v1.RefSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }]),
  AEy = S.makeMessageType("origin.v1.QueueSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "target_ref",
    kind: "scalar",
    T: 9
  }]),
  Rxt = S.makeMessageType("origin.v1.SyncTarget", () => [{
    no: 1,
    name: "sha",
    kind: "message",
    T: EEy,
    oneof: "kind"
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: IEy,
    oneof: "kind"
  }, {
    no: 3,
    name: "ref",
    kind: "message",
    T: xEy,
    oneof: "kind"
  }, {
    no: 4,
    name: "queue",
    kind: "message",
    T: AEy,
    oneof: "kind"
  }]),
  REy = S.makeMessageType("origin.v1.WatchChangeSyncEventsV2Request", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: Rot,
    repeated: !0
  }, {
    no: 2,
    name: "targets",
    kind: "message",
    T: Rxt,
    repeated: !0
  }]),
  MEy = S.makeMessageType("origin.v1.WatchSyncSessionStarted", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }]),
  DEy = S.makeMessageType("origin.v1.TaggedSyncSnapshot", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: Rot
  }, {
    no: 2,
    name: "snapshot_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sync_target",
    kind: "message",
    T: Rxt
  }]),
  PEy = S.makeMessageType("origin.v1.TaggedSyncEvent", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: Rot
  }, {
    no: 2,
    name: "event_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sync_target",
    kind: "message",
    T: Rxt
  }]),
  LEy = S.makeMessageType("origin.v1.WatchSyncSubscriptionNack", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: Rot
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sync_target",
    kind: "message",
    T: Rxt
  }, {
    no: 5,
    name: "update_id",
    kind: "scalar",
    T: 9
  }]),
  NEy = S.makeMessageType("origin.v1.WatchSyncSubscriptionRemoved", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: Rot
  }, {
    no: 2,
    name: "sync_target",
    kind: "message",
    T: Rxt
  }]),
  OEy = S.makeMessageType("origin.v1.WatchSyncSubscriptionResumed", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: Rot
  }]),
  FEy = S.makeMessageType("origin.v1.WatchChangeSyncEventsV2Response", () => [{
    no: 1,
    name: "session",
    kind: "message",
    T: MEy,
    oneof: "frame"
  }, {
    no: 2,
    name: "snapshot",
    kind: "message",
    T: DEy,
    oneof: "frame"
  }, {
    no: 3,
    name: "event",
    kind: "message",
    T: PEy,
    oneof: "frame"
  }, {
    no: 4,
    name: "heartbeat",
    kind: "message",
    T: X$p,
    oneof: "frame"
  }, {
    no: 5,
    name: "nack",
    kind: "message",
    T: LEy,
    oneof: "frame"
  }, {
    no: 6,
    name: "removed",
    kind: "message",
    T: NEy,
    oneof: "frame"
  }, {
    no: 7,
    name: "resumed",
    kind: "message",
    T: OEy,
    oneof: "frame"
  }]),
  BEy = S.makeMessageType("origin.v1.UpdateWatchChangeSyncSubscriptionsRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "add",
    kind: "message",
    T: Rot,
    repeated: !0
  }, {
    no: 3,
    name: "remove",
    kind: "message",
    T: Rot,
    repeated: !0
  }, {
    no: 4,
    name: "add_targets",
    kind: "message",
    T: Rxt,
    repeated: !0
  }, {
    no: 5,
    name: "remove_targets",
    kind: "message",
    T: Rxt,
    repeated: !0
  }, {
    no: 6,
    name: "update_id",
    kind: "scalar",
    T: 9
  }]),
  UEy = S.makeMessageType("origin.v1.UpdateWatchChangeSyncSubscriptionsResponse", []);
I(), yi(), EH();
var $Ey = S.makeMessageType("origin.v1.GetChangeSyncSnapshotRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  Z$p = S.makeMessageType("origin.v1.GetChangeSyncSnapshotResponse", () => [{
    no: 1,
    name: "snapshot_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "viewer_state",
    kind: "message",
    T: HEy
  }]),
  HEy = S.makeMessageType("origin.v1.ChangeSyncViewerState", () => [{
    no: 1,
    name: "timeline_viewed_at",
    kind: "message",
    T: Mr,
    opt: !0
  }, {
    no: 2,
    name: "pending_reviews",
    kind: "message",
    T: mWe,
    repeated: !0
  }, {
    no: 3,
    name: "pending_threads",
    kind: "message",
    T: bGn,
    repeated: !0
  }, {
    no: 4,
    name: "conflict_resolution_events_visible",
    kind: "scalar",
    T: 8
  }]);
I(), yi();