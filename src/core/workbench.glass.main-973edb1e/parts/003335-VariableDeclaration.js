var S1b = x.makeEnum("origin.v1.AtlasFreshness", [{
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
  SjE = x.makeMessageType("origin.v1.GetAtlasNodeRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  kjE = x.makeMessageType("origin.v1.AtlasNodeLayerContent", () => [{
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
  wjE = x.makeMessageType("origin.v1.GetAtlasNodeResponse", () => [{
    no: 1,
    name: "last_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "layers",
    kind: "message",
    T: kjE,
    repeated: !0
  }]),
  CjE = x.makeMessageType("origin.v1.AtlasLayerStatus", () => [{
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
  TjE = x.makeMessageType("origin.v1.GetAtlasRepoStatusRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
  }]),
  k1b = x.makeMessageType("origin.v1.GetAtlasRepoStatusResponse", () => [{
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
    T: CjE,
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
    T: x.getEnumType(S1b)
  }]),
  EjE = x.makeMessageType("origin.v1.SetAtlasRepoConfigRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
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
    T: x.getEnumType(S1b)
  }]),
  IjE = x.makeMessageType("origin.v1.SetAtlasRepoConfigResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: k1b
  }]),
  xjE = x.makeMessageType("origin.v1.RefreshAtlasRepoRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
  }]),
  AjE = x.makeMessageType("origin.v1.RefreshAtlasRepoResponse", () => [{
    no: 1,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }]),
  RjE = x.makeMessageType("origin.v1.ListAtlasNodePathsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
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
  PjE = x.makeMessageType("origin.v1.AtlasNodePathEntry", () => [{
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
  MjE = x.makeMessageType("origin.v1.ListAtlasNodePathsResponse", () => [{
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
    T: PjE,
    repeated: !0
  }]);
E(), hr(), j$();
var w1b = x.makeEnum("origin.v1.RulesetEnforcement", [{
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
  C1b = x.makeEnum("origin.v1.RulesetKind", [{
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
  T1b = x.makeEnum("origin.v1.RulesetBypassMode", [{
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
  E1b = x.makeEnum("origin.v1.RulesetBypassActorKind", [{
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
  DjE = x.makeMessageType("origin.v1.RulesetRule", () => [{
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
    T: _h
  }]),
  NjE = x.makeMessageType("origin.v1.RulesetBypassActor", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bypass_mode",
    kind: "enum",
    T: x.getEnumType(T1b)
  }, {
    no: 3,
    name: "actor_kind",
    kind: "enum",
    T: x.getEnumType(E1b)
  }, {
    no: 4,
    name: "actor_payload",
    kind: "message",
    T: _h
  }]),
  CUc = x.makeMessageType("origin.v1.Ruleset", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: Ic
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
    T: x.getEnumType(w1b)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: x.getEnumType(C1b)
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
    T: DjE,
    repeated: !0
  }, {
    no: 10,
    name: "bypass_actors",
    kind: "message",
    T: NjE,
    repeated: !0
  }]),
  LjE = x.makeMessageType("origin.v1.RulesetRuleInput", () => [{
    no: 1,
    name: "rule_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: _h
  }]),
  OjE = x.makeMessageType("origin.v1.RulesetBypassActorInput", () => [{
    no: 1,
    name: "bypass_mode",
    kind: "enum",
    T: x.getEnumType(T1b)
  }, {
    no: 2,
    name: "actor_kind",
    kind: "enum",
    T: x.getEnumType(E1b)
  }, {
    no: 3,
    name: "actor_payload",
    kind: "message",
    T: _h
  }]),
  FjE = x.makeMessageType("origin.v1.ListRulesetsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
  }]),
  BjE = x.makeMessageType("origin.v1.ListRulesetsResponse", () => [{
    no: 1,
    name: "rulesets",
    kind: "message",
    T: CUc,
    repeated: !0
  }]),
  UjE = x.makeMessageType("origin.v1.GetRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  jjE = x.makeMessageType("origin.v1.GetRulesetResponse", () => [{
    no: 1,
    name: "ruleset",
    kind: "message",
    T: CUc
  }]),
  $jE = x.makeMessageType("origin.v1.UpsertRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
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
    T: x.getEnumType(w1b)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: x.getEnumType(C1b)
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
    T: LjE,
    repeated: !0
  }, {
    no: 10,
    name: "bypass_actors",
    kind: "message",
    T: OjE,
    repeated: !0
  }]),
  HjE = x.makeMessageType("origin.v1.UpsertRulesetResponse", () => [{
    no: 1,
    name: "ruleset",
    kind: "message",
    T: CUc
  }]),
  WjE = x.makeMessageType("origin.v1.DeleteRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  GjE = x.makeMessageType("origin.v1.DeleteRulesetResponse", () => [{
    no: 1,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]);
E(), hr(), j$(), yye();
var AKs = x.makeMessageType("origin.v1.Label", () => [{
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
    T: Fs
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: Fs
  }]),
  qjE = x.makeMessageType("origin.v1.CreateLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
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
  zjE = x.makeMessageType("origin.v1.CreateLabelResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: AKs
  }]),
  VjE = x.makeMessageType("origin.v1.UpdateLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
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
  KjE = x.makeMessageType("origin.v1.UpdateLabelResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: AKs
  }]),
  YjE = x.makeMessageType("origin.v1.DeleteLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  XjE = x.makeMessageType("origin.v1.DeleteLabelResponse", []),
  QjE = x.makeMessageType("origin.v1.ListLabelsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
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
  ZjE = x.makeMessageType("origin.v1.ListLabelsResponse", () => [{
    no: 1,
    name: "labels",
    kind: "message",
    T: AKs,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  JjE = x.makeMessageType("origin.v1.GetLabelByNameRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  e$E = x.makeMessageType("origin.v1.GetLabelByNameResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: AKs,
    opt: !0
  }]),
  t$E = x.makeMessageType("origin.v1.AddLabelToChangeRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  n$E = x.makeMessageType("origin.v1.AddLabelToChangeResponse", []),
  i$E = x.makeMessageType("origin.v1.RemoveLabelFromChangeRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  r$E = x.makeMessageType("origin.v1.RemoveLabelFromChangeResponse", []);
E(), hr(), j$();
var s$E = x.makeMessageType("origin.v1.WatchChangeSyncEventsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  o$E = x.makeMessageType("origin.v1.WatchChangeSyncEventsResponse", () => [{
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
    T: I1b,
    oneof: "frame"
  }]),
  I1b = x.makeMessageType("origin.v1.SyncEventHeartbeat", []),
  b3t = x.makeMessageType("origin.v1.ChangeSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "resume",
    kind: "message",
    T: a$E,
    opt: !0
  }]),
  a$E = x.makeMessageType("origin.v1.SyncResumeCursor", () => [{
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
  l$E = x.makeMessageType("origin.v1.ShaSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  c$E = x.makeMessageType("origin.v1.RepoSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }]),
  u$E = x.makeMessageType("origin.v1.RefSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }]),
  d$E = x.makeMessageType("origin.v1.QueueSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "target_ref",
    kind: "scalar",
    T: 9
  }]),
  asn = x.makeMessageType("origin.v1.SyncTarget", () => [{
    no: 1,
    name: "sha",
    kind: "message",
    T: l$E,
    oneof: "kind"
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: c$E,
    oneof: "kind"
  }, {
    no: 3,
    name: "ref",
    kind: "message",
    T: u$E,
    oneof: "kind"
  }, {
    no: 4,
    name: "queue",
    kind: "message",
    T: d$E,
    oneof: "kind"
  }]),
  h$E = x.makeMessageType("origin.v1.WatchChangeSyncEventsV2Request", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: b3t,
    repeated: !0
  }, {
    no: 2,
    name: "targets",
    kind: "message",
    T: asn,
    repeated: !0
  }]),
  p$E = x.makeMessageType("origin.v1.WatchSyncSessionStarted", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }]),
  m$E = x.makeMessageType("origin.v1.TaggedSyncSnapshot", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: b3t
  }, {
    no: 2,
    name: "snapshot_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sync_target",
    kind: "message",
    T: asn
  }]),
  f$E = x.makeMessageType("origin.v1.TaggedSyncEvent", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: b3t
  }, {
    no: 2,
    name: "event_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sync_target",
    kind: "message",
    T: asn
  }]),
  g$E = x.makeMessageType("origin.v1.WatchSyncSubscriptionNack", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: b3t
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
    T: asn
  }, {
    no: 5,
    name: "update_id",
    kind: "scalar",
    T: 9
  }]),
  v$E = x.makeMessageType("origin.v1.WatchSyncSubscriptionRemoved", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: b3t
  }, {
    no: 2,
    name: "sync_target",
    kind: "message",
    T: asn
  }]),
  _$E = x.makeMessageType("origin.v1.WatchSyncSubscriptionResumed", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: b3t
  }]),
  b$E = x.makeMessageType("origin.v1.WatchChangeSyncEventsV2Response", () => [{
    no: 1,
    name: "session",
    kind: "message",
    T: p$E,
    oneof: "frame"
  }, {
    no: 2,
    name: "snapshot",
    kind: "message",
    T: m$E,
    oneof: "frame"
  }, {
    no: 3,
    name: "event",
    kind: "message",
    T: f$E,
    oneof: "frame"
  }, {
    no: 4,
    name: "heartbeat",
    kind: "message",
    T: I1b,
    oneof: "frame"
  }, {
    no: 5,
    name: "nack",
    kind: "message",
    T: g$E,
    oneof: "frame"
  }, {
    no: 6,
    name: "removed",
    kind: "message",
    T: v$E,
    oneof: "frame"
  }, {
    no: 7,
    name: "resumed",
    kind: "message",
    T: _$E,
    oneof: "frame"
  }]),
  y$E = x.makeMessageType("origin.v1.UpdateWatchChangeSyncSubscriptionsRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "add",
    kind: "message",
    T: b3t,
    repeated: !0
  }, {
    no: 3,
    name: "remove",
    kind: "message",
    T: b3t,
    repeated: !0
  }, {
    no: 4,
    name: "add_targets",
    kind: "message",
    T: asn,
    repeated: !0
  }, {
    no: 5,
    name: "remove_targets",
    kind: "message",
    T: asn,
    repeated: !0
  }, {
    no: 6,
    name: "update_id",
    kind: "scalar",
    T: 9
  }]),
  S$E = x.makeMessageType("origin.v1.UpdateWatchChangeSyncSubscriptionsResponse", []);
E(), hr(), j$(), yye();
var k$E = x.makeMessageType("origin.v1.GetChangeSyncSnapshotRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  x1b = x.makeMessageType("origin.v1.GetChangeSyncSnapshotResponse", () => [{
    no: 1,
    name: "snapshot_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "viewer_state",
    kind: "message",
    T: w$E
  }]),
  w$E = x.makeMessageType("origin.v1.ChangeSyncViewerState", () => [{
    no: 1,
    name: "timeline_viewed_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 2,
    name: "pending_reviews",
    kind: "message",
    T: ZVe,
    repeated: !0
  }, {
    no: 3,
    name: "pending_threads",
    kind: "message",
    T: $zi,
    repeated: !0
  }, {
    no: 4,
    name: "conflict_resolution_events_visible",
    kind: "scalar",
    T: 8
  }]);
E(), hr();