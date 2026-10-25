function Cnx(t) {
  const e = [...t.comments.values()].map(Tnx).sort((n, i) => n.id.localeCompare(i.id));
  return {
    id: t.id,
    versionId: t.versionId,
    reviewId: t.reviewId,
    path: t.path,
    side: t.side,
    startLine: t.startLine,
    endLine: t.endLine,
    externalId: t.externalId,
    portingStatus: t.portingStatus,
    portedToVersionId: t.portedToVersionId,
    portedPath: t.portedPath,
    portedStartLine: t.portedStartLine,
    portedEndLine: t.portedEndLine,
    createdAt: t.createdAt,
    resolved: t.resolved,
    resolvedAt: t.resolvedAt,
    resolvedBy: t.resolvedBy === void 0 ? void 0 : {
      ...t.resolvedBy
    },
    comments: e
  };
}
function Tnx(t) {
  const e = [...t.reactions.values()].sort((n, i) => {
    const r = n.actor.kind.localeCompare(i.actor.kind);
    if (r !== 0) return r;
    const s = n.actor.id.localeCompare(i.actor.id);
    return s !== 0 ? s : n.content.localeCompare(i.content);
  }).map(n => ({
    ...n,
    actor: {
      ...n.actor
    }
  }));
  return {
    id: t.id,
    threadId: t.threadId,
    author: {
      ...t.author
    },
    body: t.body,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
    reactions: e
  };
}
var Enx = class {
  constructor(t) {
    this.sha = t;
  }
  inner = new tGb();
  cached;
  applySnapshot(t) {
    this.inner.applySnapshot({
      headSha: this.sha,
      suites: t.suites,
      checks: t.checks,
      streamSeqs: t.streamSeqs
    });
  }
  apply(t) {
    return this.inner.apply(t);
  }
  data() {
    const t = this.inner.data();
    if (t !== void 0) return this.cached?.source !== t && (this.cached = {
      source: t,
      data: {
        sha: this.sha,
        suites: t.suites,
        checks: t.checks
      }
    }), this.cached.data;
  }
};
E();
var Inx = {
    changed: !1,
    repair: !1,
    gap: !1
  },
  nGb = class {
    cursor = new Map();
    current;
    applySnapshot(t) {
      const e = this.advance(t.streamSeqs ?? {});
      this.current === void 0 ? this.current = {
        revision: 0
      } : e && (this.current = {
        revision: this.current.revision + 1
      });
    }
    apply(t) {
      return this.current === void 0 || !this.advance({
        [t.streamKey]: t.seq
      }) ? Inx : (this.current = {
        revision: this.current.revision + 1
      }, {
        changed: !0,
        repair: !1,
        gap: !1
      });
    }
    data() {
      return this.current;
    }
    advance(t) {
      let e = !1;
      for (const [n, i] of Object.entries(t)) i > (this.cursor.get(n) ?? 0) && (this.cursor.set(n, i), e = !0);
      return e;
    }
  };
E();
var xnx = {
    changed: !1,
    repair: !1,
    gap: !1
  },
  Anx = {
    changed: !0,
    repair: !1,
    gap: !1
  },
  Rnx = class {
    cursors = new Map();
    current;
    applySnapshot(t) {
      this.cursors.clear();
      for (const [e, n] of Object.entries(t.streamSeqs ?? {})) this.cursors.set(e, n);
      this.bump();
    }
    apply(t) {
      const e = this.cursors.get(t.streamKey);
      return e !== void 0 && t.seq <= e ? xnx : (this.cursors.set(t.streamKey, t.seq), this.bump(), Anx);
    }
    data() {
      return this.current;
    }
    bump() {
      this.current = {
        revision: (this.current?.revision ?? 0) + 1
      };
    }
  },
  _su = {
    sha: {
      keyId: t => `sha:${KZi(t.org, t.name)}@${t.sha.toLowerCase()}`,
      toWire: t => ({
        identifier: {
          org: t.org,
          name: t.name
        },
        sha: t.sha
      }),
      fromWire: t => ({
        kind: "sha",
        org: t.identifier?.org ?? "",
        name: t.identifier?.name ?? "",
        sha: t.sha
      }),
      parseSnapshot: dtx,
      createFold: t => new Enx(t.sha.toLowerCase())
    },
    repo: {
      keyId: t => `repo:${KZi(t.org, t.name)}`,
      toWire: t => ({
        identifier: {
          org: t.org,
          name: t.name
        }
      }),
      fromWire: t => ({
        kind: "repo",
        org: t.identifier?.org ?? "",
        name: t.identifier?.name ?? ""
      }),
      parseSnapshot: ptx,
      createFold: () => new nGb()
    },
    ref: {
      keyId: jtx,
      toWire: t => ({
        identifier: {
          org: t.org,
          name: t.name
        },
        ref: t.ref
      }),
      fromWire: t => ({
        kind: "ref",
        org: t.identifier?.org ?? "",
        name: t.identifier?.name ?? "",
        ref: t.ref
      }),
      parseSnapshot: htx,
      createFold: () => new nGb()
    },
    queue: {
      keyId: t => `queue:${KZi(t.org, t.name)}@${AWb(t.targetRef.trim())}`,
      toWire: t => ({
        identifier: {
          org: t.org,
          name: t.name
        },
        targetRef: t.targetRef
      }),
      fromWire: t => ({
        kind: "queue",
        org: t.identifier?.org ?? "",
        name: t.identifier?.name ?? "",
        targetRef: t.targetRef
      }),
      parseSnapshot: mtx,
      createFold: () => new Rnx()
    }
  };
function Weo(t) {
  return _su[t.kind];
}
function Pnx(t) {
  return Weo(t).createFold(t);
}
function iGb(t) {
  return typeof t == "string" && Object.hasOwn(_su, t);
}
function zNt(t) {
  return "kind" in t && iGb(t.kind);
}
function bsu(t) {
  return Weo(t).keyId(t);
}
function d0(t) {
  return zNt(t) ? bsu(t) : EHn(t);
}
function Mnx(t) {
  return {
    kind: {
      case: t.kind,
      value: Weo(t).toWire(t)
    }
  };
}
function Dnx(t) {
  const e = t.kind;
  if (!(e.case === void 0 || !iGb(e.case))) return Nnx(e.case, e.value);
}
function Nnx(t, e) {
  return _su[t].fromWire(e);
}
function Lnx(t, e) {
  return {
    kind: "target-snapshot",
    key: t,
    snapshot: Weo(t).parseSnapshot(e)
  };
}
function Onx(t, e) {
  return kWb(e, [t.kind]);
}
function Fnx(t) {
  const e = [],
    n = [];
  for (const i of t) zNt(i) ? n.push(i) : e.push(i);
  return {
    prs: e,
    targets: n
  };
}
E(), hr(), E(), hr(), E(), hr();
var AHn = class orr extends Rm {
    org = "";
    name = "";
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.ClientRepoIdentifier";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "org",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new orr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new orr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new orr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(orr, e, n);
    }
  },
  pn2 = class arr extends Rm {
    owner = "";
    repo = "";
    enterpriseId;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.GithubRepoIdentifier";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "owner",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "enterprise_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);
    static fromBinary(e, n) {
      return new arr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new arr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new arr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(arr, e, n);
    }
  },
  mn2 = class lrr extends Rm {
    identifier;
    changeNumber = X9.zero;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.WatchChangeSyncEventsRequest";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "identifier",
      kind: "message",
      T: AHn
    }, {
      no: 2,
      name: "change_number",
      kind: "scalar",
      T: 4
    }]);
    static fromBinary(e, n) {
      return new lrr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lrr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lrr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(lrr, e, n);
    }
  },
  fn2 = class crr extends Rm {
    frame = {
      case: void 0
    };
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.WatchChangeSyncEventsResponse";
    static fields = x.util.newFieldList(() => [{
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
      T: rGb,
      oneof: "frame"
    }]);
    static fromBinary(e, n) {
      return new crr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new crr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new crr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(crr, e, n);
    }
  },
  rGb = class urr extends Rm {
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.SyncEventHeartbeat";
    static fields = x.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new urr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new urr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new urr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(urr, e, n);
    }
  },
  VNt = class drr extends Rm {
    identifier;
    changeNumber = X9.zero;
    resume;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.ChangeSyncTarget";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "identifier",
      kind: "message",
      T: AHn
    }, {
      no: 2,
      name: "change_number",
      kind: "scalar",
      T: 4
    }, {
      no: 3,
      name: "resume",
      kind: "message",
      T: Bnx,
      opt: !0
    }]);
    static fromBinary(e, n) {
      return new drr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new drr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new drr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(drr, e, n);
    }
  },
  Bnx = class hrr extends Rm {
    streamSeqs = {};
    headSha = "";
    headVersionNumber = 0;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.SyncResumeCursor";
    static fields = x.util.newFieldList(() => [{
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
    }]);
    static fromBinary(e, n) {
      return new hrr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hrr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hrr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(hrr, e, n);
    }
  },
  Unx = class prr extends Rm {
    identifier;
    sha = "";
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.ShaSyncTarget";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "identifier",
      kind: "message",
      T: AHn
    }, {
      no: 2,
      name: "sha",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new prr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new prr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new prr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(prr, e, n);
    }
  },
  jnx = class mrr extends Rm {
    identifier;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.RepoSyncTarget";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "identifier",
      kind: "message",
      T: AHn
    }]);
    static fromBinary(e, n) {
      return new mrr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mrr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mrr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(mrr, e, n);
    }
  },
  $nx = class frr extends Rm {
    identifier;
    ref = "";
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.RefSyncTarget";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "identifier",
      kind: "message",
      T: AHn
    }, {
      no: 2,
      name: "ref",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new frr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new frr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new frr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(frr, e, n);
    }
  },
  Hnx = class grr extends Rm {
    identifier;
    targetRef = "";
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.QueueSyncTarget";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "identifier",
      kind: "message",
      T: AHn
    }, {
      no: 2,
      name: "target_ref",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new grr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new grr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new grr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(grr, e, n);
    }
  },
  Kon = class vrr extends Rm {
    kind = {
      case: void 0
    };
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.SyncTarget";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "sha",
      kind: "message",
      T: Unx,
      oneof: "kind"
    }, {
      no: 2,
      name: "repo",
      kind: "message",
      T: jnx,
      oneof: "kind"
    }, {
      no: 3,
      name: "ref",
      kind: "message",
      T: $nx,
      oneof: "kind"
    }, {
      no: 4,
      name: "queue",
      kind: "message",
      T: Hnx,
      oneof: "kind"
    }]);
    static fromBinary(e, n) {
      return new vrr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vrr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vrr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(vrr, e, n);
    }
  },
  Wnx = class _rr extends Rm {
    subscriptions = [];
    targets = [];
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.WatchChangeSyncEventsV2Request";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "subscriptions",
      kind: "message",
      T: VNt,
      repeated: !0
    }, {
      no: 2,
      name: "targets",
      kind: "message",
      T: Kon,
      repeated: !0
    }]);
    static fromBinary(e, n) {
      return new _rr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _rr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _rr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(_rr, e, n);
    }
  },
  Gnx = class brr extends Rm {
    connectionId = "";
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.WatchSyncSessionStarted";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new brr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new brr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new brr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(brr, e, n);
    }
  },
  qnx = class yrr extends Rm {
    target;
    snapshotJson = "";
    syncTarget;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.TaggedSyncSnapshot";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "target",
      kind: "message",
      T: VNt
    }, {
      no: 2,
      name: "snapshot_json",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "sync_target",
      kind: "message",
      T: Kon
    }]);
    static fromBinary(e, n) {
      return new yrr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yrr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yrr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(yrr, e, n);
    }
  },
  znx = class Srr extends Rm {
    target;
    eventJson = "";
    syncTarget;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.TaggedSyncEvent";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "target",
      kind: "message",
      T: VNt
    }, {
      no: 2,
      name: "event_json",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "sync_target",
      kind: "message",
      T: Kon
    }]);
    static fromBinary(e, n) {
      return new Srr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Srr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Srr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(Srr, e, n);
    }
  },
  Vnx = class krr extends Rm {
    target;
    reason = "";
    message = "";
    syncTarget;
    updateId = "";
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.WatchSyncSubscriptionNack";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "target",
      kind: "message",
      T: VNt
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
      T: Kon
    }, {
      no: 5,
      name: "update_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new krr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new krr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new krr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(krr, e, n);
    }
  },
  Knx = class wrr extends Rm {
    target;
    syncTarget;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.WatchSyncSubscriptionRemoved";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "target",
      kind: "message",
      T: VNt
    }, {
      no: 2,
      name: "sync_target",
      kind: "message",
      T: Kon
    }]);
    static fromBinary(e, n) {
      return new wrr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new wrr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new wrr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(wrr, e, n);
    }
  },
  Ynx = class Crr extends Rm {
    target;
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.WatchSyncSubscriptionResumed";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "target",
      kind: "message",
      T: VNt
    }]);
    static fromBinary(e, n) {
      return new Crr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Crr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Crr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(Crr, e, n);
    }
  },
  Xnx = class Trr extends Rm {
    frame = {
      case: void 0
    };
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.WatchChangeSyncEventsV2Response";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "session",
      kind: "message",
      T: Gnx,
      oneof: "frame"
    }, {
      no: 2,
      name: "snapshot",
      kind: "message",
      T: qnx,
      oneof: "frame"
    }, {
      no: 3,
      name: "event",
      kind: "message",
      T: znx,
      oneof: "frame"
    }, {
      no: 4,
      name: "heartbeat",
      kind: "message",
      T: rGb,
      oneof: "frame"
    }, {
      no: 5,
      name: "nack",
      kind: "message",
      T: Vnx,
      oneof: "frame"
    }, {
      no: 6,
      name: "removed",
      kind: "message",
      T: Knx,
      oneof: "frame"
    }, {
      no: 7,
      name: "resumed",
      kind: "message",
      T: Ynx,
      oneof: "frame"
    }]);
    static fromBinary(e, n) {
      return new Trr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Trr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Trr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(Trr, e, n);
    }
  },
  Qnx = class Err extends Rm {
    connectionId = "";
    add = [];
    remove = [];
    addTargets = [];
    removeTargets = [];
    updateId = "";
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.UpdateWatchChangeSyncSubscriptionsRequest";
    static fields = x.util.newFieldList(() => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "add",
      kind: "message",
      T: VNt,
      repeated: !0
    }, {
      no: 3,
      name: "remove",
      kind: "message",
      T: VNt,
      repeated: !0
    }, {
      no: 4,
      name: "add_targets",
      kind: "message",
      T: Kon,
      repeated: !0
    }, {
      no: 5,
      name: "remove_targets",
      kind: "message",
      T: Kon,
      repeated: !0
    }, {
      no: 6,
      name: "update_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Err().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Err().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Err().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(Err, e, n);
    }
  },
  Znx = class Irr extends Rm {
    constructor(e) {
      super(), x.util.initPartial(e, this);
    }
    static runtime = x;
    static typeName = "origin.v1.UpdateWatchChangeSyncSubscriptionsResponse";
    static fields = x.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Irr().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Irr().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Irr().fromJsonString(e, n);
    }
    static equals(e, n) {
      return x.util.equals(Irr, e, n);
    }
  },
  Jnx = {
    typeName: "origin.v1.OriginService",
    methods: {
      watchChangeSyncEventsV2: {
        name: "WatchChangeSyncEventsV2",
        I: Wnx,
        O: Xnx,
        kind: Se.ServerStreaming
      },
      updateWatchChangeSyncSubscriptions: {
        name: "UpdateWatchChangeSyncSubscriptions",
        I: Qnx,
        O: Znx,
        kind: Se.Unary
      }
    }
  };
E();
var RHn = class extends Error {
    code;
    nackReason;
    constructor(t, e) {
      super(t, e), this.name = "SyncStreamFatalError", this.code = e?.code, this.nackReason = e?.nackReason;
    }
  },
  sGb = class extends RHn {
    constructor(t, e) {
      super(t, e), this.name = "SyncSubscriptionRejectedError";
    }
  },
  eix = new Set([tr.InvalidArgument, tr.NotFound, tr.PermissionDenied, tr.Unauthenticated, tr.Unimplemented]);
function oGb(t) {
  return tr[t].replace(/[A-Z]/g, (e, n) => n === 0 ? e.toLowerCase() : `_${e.toLowerCase()}`);
}
var tix = new Set(["protocol error: missing EndStreamResponse", "protocol error: incomplete envelope"]);
function nix(t) {
  const e = [...t.metadata.keys()].length > 0;
  return t.code === tr.InvalidArgument && tix.has(t.rawMessage) && !e;
}
function aGb(t) {
  return !(t instanceof Ts) || !eix.has(t.code) || nix(t) ? t : new RHn(t.message, {
    cause: t,
    code: oGb(t.code)
  });
}
function iix(t) {
  return t instanceof Ts && t.code === tr.InvalidArgument ? new sGb(t.message, {
    cause: t,
    code: oGb(t.code)
  }) : aGb(t);
}
function Geo(t) {
  return t.reason instanceof Error ? t.reason : new Ts("canceled", tr.Canceled);
}
async function lGb(t, e) {
  if (e.aborted) throw Geo(e);
  let n;
  try {
    const i = Promise.resolve(t(e));
    return await Promise.race([i, new Promise((r, s) => {
      n = () => {
        s(Geo(e));
      }, e.addEventListener("abort", n, {
        once: !0
      }), e.aborted && n();
    })]);
  } finally {
    n !== void 0 && e.removeEventListener("abort", n);
  }
}
function cGb(t) {
  return {
    identifier: {
      org: t.org,
      name: t.name
    },
    changeNumber: BigInt(t.changeNumber)
  };
}
function uGb(t) {
  const e = cGb(t);
  return t.resume === void 0 ? e : {
    ...e,
    resume: rix(t.resume)
  };
}
function rix(t) {
  return {
    streamSeqs: Object.fromEntries(Object.entries(t.streamSeqs).map(([e, n]) => [e, BigInt(n)])),
    headSha: t.headSha,
    headVersionNumber: t.headVersionNumber
  };
}
function dGb(t) {
  return {
    org: t.identifier?.org ?? "",
    name: t.identifier?.name ?? "",
    changeNumber: Number(t.changeNumber)
  };
}
function qeo(t) {
  return t.target !== void 0 ? dGb(t.target) : t.syncTarget === void 0 ? void 0 : Dnx(t.syncTarget);
}
function hGb(t, e, n) {
  try {
    return n();
  } catch (i) {
    if (i instanceof vue) return {
      kind: "malformed",
      key: t,
      frame: e
    };
    throw i;
  }
}
function ysu(t, e) {
  const {
    prs: n,
    targets: i
  } = Fnx(t);
  return {
    prs: n.map(e),
    targets: i.map(Mnx)
  };
}
function six(t) {
  const e = t.transport === void 0 ? void 0 : lJa(Jnx, t.transport),
    n = t.getClient ?? (() => {
      if (e === void 0) throw new Error("Origin sync v2 client configuration is invalid");
      return e;
    });
  return {
    async *watchChangeSyncEventsV2(i, r, s) {
      try {
        const o = await lGb(n, r);
        if (r.aborted) throw Geo(r);
        const a = t.callOptions?.(s),
          {
            prs: l,
            targets: c
          } = ysu(i, uGb),
          u = o.watchChangeSyncEventsV2({
            subscriptions: l,
            ...(c.length > 0 ? {
              targets: c
            } : {})
          }, {
            ...a,
            signal: r,
            timeoutMs: void 0
          });
        for await (const d of u) {
          const h = d.frame;
          switch (h.case) {
            case "session":
              yield {
                kind: "session",
                connectionId: h.value.connectionId
              };
              break;
            case "snapshot":
              {
                const p = qeo(h.value);
                if (p === void 0) break;
                const {
                  snapshotJson: f
                } = h.value;
                yield hGb(p, "snapshot", () => zNt(p) ? Lnx(p, f) : {
                  kind: "snapshot",
                  key: p,
                  snapshot: utx(f)
                });
                break;
              }
            case "event":
              {
                const p = qeo(h.value);
                if (p === void 0) break;
                const {
                  eventJson: f
                } = h.value;
                yield hGb(p, "event", () => ({
                  kind: "event",
                  key: p,
                  envelope: zNt(p) ? Onx(p, f) : kWb(f)
                }));
                break;
              }
            case "heartbeat":
              yield {
                kind: "heartbeat"
              };
              break;
            case "nack":
              {
                const p = qeo(h.value);
                if (p === void 0) break;
                const f = h.value.updateId;
                yield {
                  kind: "nack",
                  key: p,
                  reason: h.value.reason,
                  message: h.value.message,
                  ...(f === void 0 || f === "" ? {} : {
                    updateId: f
                  })
                };
                break;
              }
            case "removed":
              {
                const p = qeo(h.value);
                if (p === void 0) break;
                yield {
                  kind: "removed",
                  key: p
                };
                break;
              }
            case "resumed":
              {
                const p = h.value.target;
                if (p === void 0) break;
                yield {
                  kind: "resumed",
                  key: dGb(p)
                };
                break;
              }
            default:
              break;
          }
        }
      } catch (o) {
        throw aGb(o);
      }
    },
    async updateWatchChangeSyncSubscriptions(i, r, s) {
      const o = s ?? new AbortController().signal;
      try {
        const a = await lGb(n, o);
        if (o.aborted) throw Geo(o);
        const l = t.callOptions?.(),
          c = ysu(r.add, uGb),
          u = ysu(r.remove, cGb);
        await a.updateWatchChangeSyncSubscriptions({
          connectionId: i,
          add: c.prs,
          remove: u.prs,
          ...(c.targets.length > 0 ? {
            addTargets: c.targets
          } : {}),
          ...(u.targets.length > 0 ? {
            removeTargets: u.targets
          } : {}),
          ...(r.updateId === void 0 ? {} : {
            updateId: r.updateId
          })
        }, {
          ...l,
          signal: o,
          timeoutMs: void 0
        });
      } catch (a) {
        throw iix(a);
      }
    }
  };
}
E(), E();
var oix = class {
  constructor(t) {
    this.reportError = t;
  }
  byId = new Map();
  add(t, e) {
    let n = this.byId.get(t);
    return n === void 0 && (n = new Set(), this.byId.set(t, n)), n.add(e), () => {
      n.delete(e), n.size === 0 && this.byId.delete(t);
    };
  }
  notify(t) {
    const e = this.byId.get(t);
    if (e !== void 0) for (const n of [...e]) try {
      n();
    } catch (i) {
      this.reportError(i, t);
    }
  }
};
E(), E();
function PHn(t, e, n) {
  const i = new AbortController();
  return t.delay(e, i.signal).then(() => {
    i.signal.aborted || n();
  }), i;
}
function Ssu(t, e, n) {
  return PHn(t, e, () => n.abort());
}
var zeo = class {
    wakeSignal;
    get waiting() {
      return this.wakeSignal !== void 0;
    }
    wake() {
      return this.wakeSignal === void 0 ? !1 : (this.wakeSignal.abort(), !0);
    }
    async wait(t, e) {
      const n = new AbortController(),
        i = () => n.abort();
      t.addEventListener("abort", i, {
        once: !0
      }), this.wakeSignal = n;
      try {
        await e(n.signal);
      } finally {
        t.removeEventListener("abort", i), this.wakeSignal === n && (this.wakeSignal = void 0);
      }
    }
  },
  ksu = 6e4,
  aix = 5,
  lix = /^[a-z][a-z0-9_]{0,63}$/;
function XZi(t) {
  if (t !== void 0) return lix.test(t) ? t : "other";
}
function Veo(t) {
  return zNt(t) ? t.kind : "pr";
}
var cix = class {
  constructor(t, e, n = {}) {
    this.clock = t, this.report = e, this.host = XZi(n.host), this.surface = XZi(n.surface);
  }
  windows = new Map();
  repairs = 0;
  repairWindow;
  host;
  surface;
  fatal(t, e) {
    this.limited({
      kind: "fatal_stream_error",
      code: XZi(t.code),
      nackReason: XZi(t.nackReason)
    }, e === void 0 ? void 0 : Veo(e));
  }
  retriedNack(t, e) {
    this.limited({
      kind: "retried_nack",
      nackReason: XZi(t)
    }, Veo(e));
  }
  parseFailure(t, e) {
    this.limited({
      kind: "parse_failure",
      frame: t
    }, Veo(e));
  }
  resumeFailed(t, e) {
    this.limited({
      kind: "resume_failure",
      reason: t
    }, Veo(e));
  }
  noSession(t) {
    this.limited({
      kind: "no_session",
      streams: t
    }, void 0);
  }
  repaired() {
    this.report !== void 0 && (this.repairs += 1, this.repairWindow === void 0 && (this.repairWindow = PHn(this.clock, ksu, () => {
      const t = this.repairs;
      this.repairs = 0, this.repairWindow = void 0, this.deliver({
        kind: "repair_loop",
        repairs: t,
        windowMs: ksu
      }, void 0);
    })));
  }
  stop() {
    this.repairWindow?.abort(), this.repairWindow = void 0, this.repairs = 0;
  }
  limited(t, e) {
    if (this.report === void 0) return;
    const n = this.clock.now();
    let i = this.windows.get(t.kind);
    (i === void 0 || n - i.startedAt >= ksu) && (i = {
      startedAt: n,
      reported: 0
    }, this.windows.set(t.kind, i)), !(i.reported >= aix) && (i.reported += 1, this.deliver(t, e));
  }
  deliver(t, e) {
    try {
      this.report?.({
        ...t,
        targetKind: e,
        host: this.host,
        surface: this.surface
      });
    } catch {}
  }
};
E(), E();