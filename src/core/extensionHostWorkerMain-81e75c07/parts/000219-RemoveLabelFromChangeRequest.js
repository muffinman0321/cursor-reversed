RemoveLabelFromChangeRequest = proto3.makeMessageType("origin.v1.RemoveLabelFromChangeRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  RemoveLabelFromChangeResponse = proto3.makeMessageType("origin.v1.RemoveLabelFromChangeResponse", []),
  WatchChangeSyncEventsRequest = proto3.makeMessageType("origin.v1.WatchChangeSyncEventsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  WatchChangeSyncEventsResponse = proto3.makeMessageType("origin.v1.WatchChangeSyncEventsResponse", () => [{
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
    T: SyncEventHeartbeat,
    oneof: "frame"
  }]),
  SyncEventHeartbeat = proto3.makeMessageType("origin.v1.SyncEventHeartbeat", []),
  ChangeSyncTarget = proto3.makeMessageType("origin.v1.ChangeSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "resume",
    kind: "message",
    T: SyncResumeCursor,
    opt: !0
  }]),
  SyncResumeCursor = proto3.makeMessageType("origin.v1.SyncResumeCursor", () => [{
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
  ShaSyncTarget = proto3.makeMessageType("origin.v1.ShaSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  RepoSyncTarget = proto3.makeMessageType("origin.v1.RepoSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  RefSyncTarget = proto3.makeMessageType("origin.v1.RefSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }]),
  QueueSyncTarget = proto3.makeMessageType("origin.v1.QueueSyncTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "target_ref",
    kind: "scalar",
    T: 9
  }]),
  SyncTarget = proto3.makeMessageType("origin.v1.SyncTarget", () => [{
    no: 1,
    name: "sha",
    kind: "message",
    T: ShaSyncTarget,
    oneof: "kind"
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: RepoSyncTarget,
    oneof: "kind"
  }, {
    no: 3,
    name: "ref",
    kind: "message",
    T: RefSyncTarget,
    oneof: "kind"
  }, {
    no: 4,
    name: "queue",
    kind: "message",
    T: QueueSyncTarget,
    oneof: "kind"
  }]),
  WatchChangeSyncEventsV2Request = proto3.makeMessageType("origin.v1.WatchChangeSyncEventsV2Request", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: ChangeSyncTarget,
    repeated: !0
  }, {
    no: 2,
    name: "targets",
    kind: "message",
    T: SyncTarget,
    repeated: !0
  }]),
  WatchSyncSessionStarted = proto3.makeMessageType("origin.v1.WatchSyncSessionStarted", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }]),
  TaggedSyncSnapshot = proto3.makeMessageType("origin.v1.TaggedSyncSnapshot", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: ChangeSyncTarget
  }, {
    no: 2,
    name: "snapshot_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sync_target",
    kind: "message",
    T: SyncTarget
  }]),
  TaggedSyncEvent = proto3.makeMessageType("origin.v1.TaggedSyncEvent", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: ChangeSyncTarget
  }, {
    no: 2,
    name: "event_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sync_target",
    kind: "message",
    T: SyncTarget
  }]),
  WatchSyncSubscriptionNack = proto3.makeMessageType("origin.v1.WatchSyncSubscriptionNack", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: ChangeSyncTarget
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
    T: SyncTarget
  }, {
    no: 5,
    name: "update_id",
    kind: "scalar",
    T: 9
  }]),
  WatchSyncSubscriptionRemoved = proto3.makeMessageType("origin.v1.WatchSyncSubscriptionRemoved", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: ChangeSyncTarget
  }, {
    no: 2,
    name: "sync_target",
    kind: "message",
    T: SyncTarget
  }]),
  WatchSyncSubscriptionResumed = proto3.makeMessageType("origin.v1.WatchSyncSubscriptionResumed", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: ChangeSyncTarget
  }]),
  WatchChangeSyncEventsV2Response = proto3.makeMessageType("origin.v1.WatchChangeSyncEventsV2Response", () => [{
    no: 1,
    name: "session",
    kind: "message",
    T: WatchSyncSessionStarted,
    oneof: "frame"
  }, {
    no: 2,
    name: "snapshot",
    kind: "message",
    T: TaggedSyncSnapshot,
    oneof: "frame"
  }, {
    no: 3,
    name: "event",
    kind: "message",
    T: TaggedSyncEvent,
    oneof: "frame"
  }, {
    no: 4,
    name: "heartbeat",
    kind: "message",
    T: SyncEventHeartbeat,
    oneof: "frame"
  }, {
    no: 5,
    name: "nack",
    kind: "message",
    T: WatchSyncSubscriptionNack,
    oneof: "frame"
  }, {
    no: 6,
    name: "removed",
    kind: "message",
    T: WatchSyncSubscriptionRemoved,
    oneof: "frame"
  }, {
    no: 7,
    name: "resumed",
    kind: "message",
    T: WatchSyncSubscriptionResumed,
    oneof: "frame"
  }]),
  UpdateWatchChangeSyncSubscriptionsRequest = proto3.makeMessageType("origin.v1.UpdateWatchChangeSyncSubscriptionsRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "add",
    kind: "message",
    T: ChangeSyncTarget,
    repeated: !0
  }, {
    no: 3,
    name: "remove",
    kind: "message",
    T: ChangeSyncTarget,
    repeated: !0
  }, {
    no: 4,
    name: "add_targets",
    kind: "message",
    T: SyncTarget,
    repeated: !0
  }, {
    no: 5,
    name: "remove_targets",
    kind: "message",
    T: SyncTarget,
    repeated: !0
  }, {
    no: 6,
    name: "update_id",
    kind: "scalar",
    T: 9
  }]),
  UpdateWatchChangeSyncSubscriptionsResponse = proto3.makeMessageType("origin.v1.UpdateWatchChangeSyncSubscriptionsResponse", []),
  GetChangeSyncSnapshotRequest = proto3.makeMessageType("origin.v1.GetChangeSyncSnapshotRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  GetChangeSyncSnapshotResponse = proto3.makeMessageType("origin.v1.GetChangeSyncSnapshotResponse", () => [{
    no: 1,
    name: "snapshot_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "viewer_state",
    kind: "message",
    T: ChangeSyncViewerState
  }]),
  ChangeSyncViewerState = proto3.makeMessageType("origin.v1.ChangeSyncViewerState", () => [{
    no: 1,
    name: "timeline_viewed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 2,
    name: "pending_reviews",
    kind: "message",
    T: Review,
    repeated: !0
  }, {
    no: 3,
    name: "pending_threads",
    kind: "message",
    T: CommentThread,
    repeated: !0
  }, {
    no: 4,
    name: "conflict_resolution_events_visible",
    kind: "scalar",
    T: 8
  }]),
  GithubOutageDrillProbeRequest = proto3.makeMessageType("origin.v1.GithubOutageDrillProbeRequest", []),
  GithubOutageDrillProbeResponse = proto3.makeMessageType("origin.v1.GithubOutageDrillProbeResponse", () => [{
    no: 1,
    name: "intercepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "attempt_count",
    kind: "scalar",
    T: 13
  }])