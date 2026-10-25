var uce = t.makeEnum("origin.v1.AtlasFreshness", [{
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
  cst = t.makeMessageType("origin.v1.GetAtlasNodeRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  dst = t.makeMessageType("origin.v1.AtlasNodeLayerContent", () => [{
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
  ust = t.makeMessageType("origin.v1.GetAtlasNodeResponse", () => [{
    no: 1,
    name: "last_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "layers",
    kind: "message",
    T: dst,
    repeated: !0
  }]),
  pst = t.makeMessageType("origin.v1.AtlasLayerStatus", () => [{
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
  _st = t.makeMessageType("origin.v1.GetAtlasRepoStatusRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }]),
  pce = t.makeMessageType("origin.v1.GetAtlasRepoStatusResponse", () => [{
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
    T: pst,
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
    T: t.getEnumType(uce)
  }]),
  Tst = t.makeMessageType("origin.v1.SetAtlasRepoConfigRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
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
    T: t.getEnumType(uce)
  }]),
  gst = t.makeMessageType("origin.v1.SetAtlasRepoConfigResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: pce
  }]),
  kst = t.makeMessageType("origin.v1.RefreshAtlasRepoRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }]),
  vst = t.makeMessageType("origin.v1.RefreshAtlasRepoResponse", () => [{
    no: 1,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }]),
  hst = t.makeMessageType("origin.v1.ListAtlasNodePathsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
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
  fst = t.makeMessageType("origin.v1.AtlasNodePathEntry", () => [{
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
  Est = t.makeMessageType("origin.v1.ListAtlasNodePathsResponse", () => [{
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
    T: fst,
    repeated: !0
  }]);
T();
var _ce = t.makeEnum("origin.v1.RulesetEnforcement", [{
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
  Tce = t.makeEnum("origin.v1.RulesetKind", [{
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
  gce = t.makeEnum("origin.v1.RulesetBypassMode", [{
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
  kce = t.makeEnum("origin.v1.RulesetBypassActorKind", [{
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
  Rst = t.makeMessageType("origin.v1.RulesetRule", () => [{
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
    T: ge
  }]),
  Sst = t.makeMessageType("origin.v1.RulesetBypassActor", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bypass_mode",
    kind: "enum",
    T: t.getEnumType(gce)
  }, {
    no: 3,
    name: "actor_kind",
    kind: "enum",
    T: t.getEnumType(kce)
  }, {
    no: 4,
    name: "actor_payload",
    kind: "message",
    T: ge
  }]),
  hG = t.makeMessageType("origin.v1.Ruleset", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: ne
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
    T: t.getEnumType(_ce)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(Tce)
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
    T: Rst,
    repeated: !0
  }, {
    no: 10,
    name: "bypass_actors",
    kind: "message",
    T: Sst,
    repeated: !0
  }]),
  yst = t.makeMessageType("origin.v1.RulesetRuleInput", () => [{
    no: 1,
    name: "rule_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: ge
  }]),
  Cst = t.makeMessageType("origin.v1.RulesetBypassActorInput", () => [{
    no: 1,
    name: "bypass_mode",
    kind: "enum",
    T: t.getEnumType(gce)
  }, {
    no: 2,
    name: "actor_kind",
    kind: "enum",
    T: t.getEnumType(kce)
  }, {
    no: 3,
    name: "actor_payload",
    kind: "message",
    T: ge
  }]),
  Ist = t.makeMessageType("origin.v1.ListRulesetsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }]),
  Ast = t.makeMessageType("origin.v1.ListRulesetsResponse", () => [{
    no: 1,
    name: "rulesets",
    kind: "message",
    T: hG,
    repeated: !0
  }]),
  Nst = t.makeMessageType("origin.v1.GetRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  Mst = t.makeMessageType("origin.v1.GetRulesetResponse", () => [{
    no: 1,
    name: "ruleset",
    kind: "message",
    T: hG
  }]),
  Ost = t.makeMessageType("origin.v1.UpsertRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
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
    T: t.getEnumType(_ce)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(Tce)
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
    T: yst,
    repeated: !0
  }, {
    no: 10,
    name: "bypass_actors",
    kind: "message",
    T: Cst,
    repeated: !0
  }]),
  Pst = t.makeMessageType("origin.v1.UpsertRulesetResponse", () => [{
    no: 1,
    name: "ruleset",
    kind: "message",
    T: hG
  }]),
  bst = t.makeMessageType("origin.v1.DeleteRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  Dst = t.makeMessageType("origin.v1.DeleteRulesetResponse", () => [{
    no: 1,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]);
T();
var tI = t.makeMessageType("origin.v1.Label", () => [{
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
    T: D
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: D
  }]),
  Ust = t.makeMessageType("origin.v1.CreateLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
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
  wst = t.makeMessageType("origin.v1.CreateLabelResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: tI
  }]),
  Lst = t.makeMessageType("origin.v1.UpdateLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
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
  Gst = t.makeMessageType("origin.v1.UpdateLabelResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: tI
  }]),
  xst = t.makeMessageType("origin.v1.DeleteLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  Bst = t.makeMessageType("origin.v1.DeleteLabelResponse", []),
  Fst = t.makeMessageType("origin.v1.ListLabelsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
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
  qst = t.makeMessageType("origin.v1.ListLabelsResponse", () => [{
    no: 1,
    name: "labels",
    kind: "message",
    T: tI,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Hst = t.makeMessageType("origin.v1.GetLabelByNameRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  Vst = t.makeMessageType("origin.v1.GetLabelByNameResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: tI,
    opt: !0
  }]),
  Wst = t.makeMessageType("origin.v1.AddLabelToChangeRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: Me
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  Kst = t.makeMessageType("origin.v1.AddLabelToChangeResponse", []),
  $st = t.makeMessageType("origin.v1.RemoveLabelFromChangeRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: Me
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  zst = t.makeMessageType("origin.v1.RemoveLabelFromChangeResponse", []);
T();
var Yst = t.makeMessageType("origin.v1.WatchChangeSyncEventsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  jst = t.makeMessageType("origin.v1.WatchChangeSyncEventsResponse", () => [{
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
    T: vce,
    oneof: "frame"
  }]),
  vce = t.makeMessageType("origin.v1.SyncEventHeartbeat", []),
  pl = t.makeMessageType("origin.v1.ChangeSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "resume",
    kind: "message",
    T: Xst,
    opt: !0
  }]),
  Xst = t.makeMessageType("origin.v1.SyncResumeCursor", () => [{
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
  Jst = t.makeMessageType("origin.v1.ShaSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  Qst = t.makeMessageType("origin.v1.RepoSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }]),
  Zst = t.makeMessageType("origin.v1.RefSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }]),
  eot = t.makeMessageType("origin.v1.QueueSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "target_ref",
    kind: "scalar",
    T: 9
  }]),
  oc = t.makeMessageType("origin.v1.SyncTarget", () => [{
    no: 1,
    name: "sha",
    kind: "message",
    T: Jst,
    oneof: "kind"
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: Qst,
    oneof: "kind"
  }, {
    no: 3,
    name: "ref",
    kind: "message",
    T: Zst,
    oneof: "kind"
  }, {
    no: 4,
    name: "queue",
    kind: "message",
    T: eot,
    oneof: "kind"
  }]),
  not = t.makeMessageType("origin.v1.WatchChangeSyncEventsV2Request", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: pl,
    repeated: !0
  }, {
    no: 2,
    name: "targets",
    kind: "message",
    T: oc,
    repeated: !0
  }]),
  aot = t.makeMessageType("origin.v1.WatchSyncSessionStarted", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }]),
  tot = t.makeMessageType("origin.v1.TaggedSyncSnapshot", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: pl
  }, {
    no: 2,
    name: "snapshot_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sync_target",
    kind: "message",
    T: oc
  }]),
  rot = t.makeMessageType("origin.v1.TaggedSyncEvent", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: pl
  }, {
    no: 2,
    name: "event_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sync_target",
    kind: "message",
    T: oc
  }]),
  sot = t.makeMessageType("origin.v1.WatchSyncSubscriptionNack", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: pl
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
    T: oc
  }, {
    no: 5,
    name: "update_id",
    kind: "scalar",
    T: 9
  }]),
  oot = t.makeMessageType("origin.v1.WatchSyncSubscriptionRemoved", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: pl
  }, {
    no: 2,
    name: "sync_target",
    kind: "message",
    T: oc
  }]),
  iot = t.makeMessageType("origin.v1.WatchSyncSubscriptionResumed", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: pl
  }]),
  lot = t.makeMessageType("origin.v1.WatchChangeSyncEventsV2Response", () => [{
    no: 1,
    name: "session",
    kind: "message",
    T: aot,
    oneof: "frame"
  }, {
    no: 2,
    name: "snapshot",
    kind: "message",
    T: tot,
    oneof: "frame"
  }, {
    no: 3,
    name: "event",
    kind: "message",
    T: rot,
    oneof: "frame"
  }, {
    no: 4,
    name: "heartbeat",
    kind: "message",
    T: vce,
    oneof: "frame"
  }, {
    no: 5,
    name: "nack",
    kind: "message",
    T: sot,
    oneof: "frame"
  }, {
    no: 6,
    name: "removed",
    kind: "message",
    T: oot,
    oneof: "frame"
  }, {
    no: 7,
    name: "resumed",
    kind: "message",
    T: iot,
    oneof: "frame"
  }]),
  mot = t.makeMessageType("origin.v1.UpdateWatchChangeSyncSubscriptionsRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "add",
    kind: "message",
    T: pl,
    repeated: !0
  }, {
    no: 3,
    name: "remove",
    kind: "message",
    T: pl,
    repeated: !0
  }, {
    no: 4,
    name: "add_targets",
    kind: "message",
    T: oc,
    repeated: !0
  }, {
    no: 5,
    name: "remove_targets",
    kind: "message",
    T: oc,
    repeated: !0
  }, {
    no: 6,
    name: "update_id",
    kind: "scalar",
    T: 9
  }]),
  cot = t.makeMessageType("origin.v1.UpdateWatchChangeSyncSubscriptionsResponse", []);
T();
var dot = t.makeMessageType("origin.v1.GetChangeSyncSnapshotRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  hce = t.makeMessageType("origin.v1.GetChangeSyncSnapshotResponse", () => [{
    no: 1,
    name: "snapshot_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "viewer_state",
    kind: "message",
    T: uot
  }]),
  uot = t.makeMessageType("origin.v1.ChangeSyncViewerState", () => [{
    no: 1,
    name: "timeline_viewed_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 2,
    name: "pending_reviews",
    kind: "message",
    T: Yo,
    repeated: !0
  }, {
    no: 3,
    name: "pending_threads",
    kind: "message",
    T: $g,
    repeated: !0
  }, {
    no: 4,
    name: "conflict_resolution_events_visible",
    kind: "scalar",
    T: 8
  }]);
T();