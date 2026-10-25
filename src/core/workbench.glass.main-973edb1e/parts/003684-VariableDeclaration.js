var tGb = class {
  lastSeqByStream = new Map();
  snapshotBaselineStreams = new Set();
  resumePosition = new Ztx();
  checks = new Map();
  suites = new Map();
  threads = new Map();
  versions = new Map();
  title = "";
  description = "";
  labelAssignments = new Map();
  reviewRequests = new Map();
  reviewRequestEvents = new Map();
  timelineEvents = new Map();
  assignees = new Map();
  reviews = new Map();
  changeId;
  createdAt;
  status = "open";
  headRef = "";
  baseRef = "";
  headSha;
  mergedAt;
  closedAt;
  author;
  mergedBy;
  mergeCommitOid;
  mergeWhenReady;
  mergeability;
  headVersion;
  checkBaseShas;
  stackUpdateSeq;
  headRefPresenceSeq;
  hasSnapshot = !1;
  cachedData;
  streamSeqs() {
    return Object.fromEntries(this.lastSeqByStream);
  }
  data() {
    if (this.hasSnapshot) return this.cachedData === void 0 && (this.cachedData = this.buildData()), this.cachedData;
  }
  resumeCursor() {
    if (this.hasSnapshot) return this.resumePosition.cursor(this.lastSeqByStream, {
      sha: this.headSha,
      version: this.headVersion
    });
  }
  invalidateResumePosition() {
    this.resumePosition.invalidate();
  }
  toSnapshot(t = {}) {
    const e = this.data();
    if (e === void 0) return {
      ...t
    };
    const n = new Map((t.suites ?? []).flatMap(u => u.id === void 0 ? [] : [[u.id, u]])),
      i = new Map((t.labelAssignments ?? []).flatMap(u => u.labelId === void 0 ? [] : [[u.labelId, u]])),
      r = new Map((t.checks ?? []).map(u => [`${u.suiteId ?? ""}:${u.check?.key ?? ""}`, u])),
      s = new Map((t.reviews ?? []).flatMap(u => u.id === void 0 ? [] : [[u.id, u]])),
      o = new Map((t.threads ?? []).flatMap(u => u.id === void 0 ? [] : [[u.id, u]])),
      a = new Map((t.reviewRequests ?? []).flatMap(u => u.id === void 0 ? [] : [[u.id, u]])),
      l = new Map((t.assignees ?? []).flatMap(u => u.id === void 0 ? [] : [[u.id, u]])),
      c = (u, d) => ({
        ...d,
        ...u
      });
    return {
      ...t,
      changeId: e.changeId,
      createdAt: e.createdAt,
      title: e.title,
      description: e.description,
      status: e.status,
      mergedAt: e.mergedAt,
      closedAt: e.closedAt,
      author: e.author,
      mergedBy: e.mergedBy,
      mergeCommitOid: e.mergeCommitOid,
      headRef: e.headRef,
      baseRef: e.baseRef,
      headSha: e.headSha,
      headVersionNumber: this.headVersion,
      checkBaseShas: this.checkBaseShas === void 0 ? void 0 : [...this.checkBaseShas],
      versions: e.versions,
      suites: e.suites.map(u => ({
        ...n.get(u.id ?? ""),
        ...u
      })),
      checks: e.checks.map(u => {
        const d = eGb(u.identity),
          h = r.get(`${u.suiteId ?? ""}:${d}`);
        return {
          ...h,
          repoId: u.repoId ?? h?.repoId,
          sha: u.sha ?? h?.sha,
          baseSha: u.baseSha,
          suiteId: u.suiteId,
          check: {
            ...h?.check,
            id: u.id,
            key: d,
            ...(u.checkExternalId === "" ? {} : {
              externalId: u.checkExternalId
            }),
            name: u.name,
            status: u.status,
            conclusion: u.conclusion,
            startedAt: u.startedAt,
            completedAt: u.completedAt,
            externalUpdatedAt: u.externalUpdatedAt,
            detailsUrl: u.detailsUrl,
            output: u.output,
            annotationsRevision: u.annotationsRevision
          }
        };
      }),
      streamSeqs: this.streamSeqs(),
      labelAssignments: e.labelAssignments.map(u => ({
        ...i.get(u.labelId),
        ...u,
        id: u.id
      })),
      mergeWhenReady: e.mergeWhenReady === void 0 ? void 0 : {
        ...t.mergeWhenReady,
        ...e.mergeWhenReady
      },
      reviewRequests: e.reviewRequests.map(u => c(u, a.get(u.id))),
      ...(Object.hasOwn(t, "reviewRequestEvents") || e.reviewRequestEvents.length > 0 ? {
        reviewRequestEvents: e.reviewRequestEvents
      } : {}),
      ...(Object.hasOwn(t, "timelineEvents") || e.timelineEvents.length > 0 ? {
        timelineEvents: e.timelineEvents
      } : {}),
      assignees: e.assignees.map(u => c(u, l.get(u.id))),
      reviews: e.reviews.map(u => {
        const d = s.get(u.id);
        return {
          ...d,
          ...u,
          dismissal: u.dismissal === void 0 ? void 0 : {
            ...d?.dismissal,
            ...u.dismissal
          }
        };
      }),
      threads: e.threads.map(u => {
        const d = o.get(u.id),
          h = new Map((d?.comments ?? []).flatMap(p => p.id === void 0 ? [] : [[p.id, p]]));
        return {
          ...d,
          id: u.id,
          versionId: u.versionId,
          reviewId: u.reviewId,
          path: u.path,
          side: u.side,
          startLine: u.startLine,
          endLine: u.endLine,
          externalId: u.externalId,
          portingStatus: u.portingStatus,
          portedToVersionId: u.portedToVersionId,
          portedPath: u.portedPath,
          portedStartLine: u.portedStartLine,
          portedEndLine: u.portedEndLine,
          createdAt: u.createdAt,
          resolvedAt: u.resolved ? u.resolvedAt : void 0,
          resolvedBy: u.resolved ? u.resolvedBy : void 0,
          comments: u.comments.map(p => {
            const f = h.get(p.id),
              g = new Map((f?.reactions ?? []).map(_ => [`${_.actor?.kind ?? ""}:${_.actor?.id ?? ""}:${_.content ?? ""}`, _]));
            return {
              ...f,
              id: p.id,
              author: p.author,
              body: p.body,
              createdAt: p.createdAt,
              updatedAt: p.updatedAt,
              reactions: p.reactions.map(_ => ({
                ...g.get(`${_.actor.kind}:${_.actor.id}:${_.content}`),
                ..._
              }))
            };
          })
        };
      })
    };
  }
  applySnapshot(t) {
    const e = this.canRetainSnapshotThreadPorting(t) ? this.copyThreadPortingById() : new Map(),
      {
        streamSeqEntries: n,
        versions: i,
        suites: r,
        checks: s,
        threads: o,
        labelAssignments: a,
        reviewRequests: l,
        reviewRequestEvents: c,
        timelineEvents: u,
        assignees: d,
        reviews: h,
        author: p,
        mergedBy: f,
        mergeWhenReady: g
      } = onx(t);
    this.hasSnapshot = !0, this.resumePosition.reset(t.streamSeqs);
    const _ = this.headSha,
      b = _ !== void 0 && t.headSha !== void 0 && _ !== t.headSha;
    if (t.changeId !== void 0 && (this.changeId = t.changeId), t.createdAt !== void 0 && (this.createdAt = t.createdAt), t.title !== void 0 ? this.title = t.title : b && (this.title = ""), t.description !== void 0 ? this.description = t.description : b && (this.description = ""), t.status !== void 0 && (this.status = t.status), t.headRef !== void 0 ? this.headRef = t.headRef : b && (this.headRef = ""), t.baseRef !== void 0 ? this.baseRef = t.baseRef : b && (this.baseRef = ""), this.headSha = t.headSha, this.headVersion = t.headVersionNumber, this.checkBaseShas = enx(t.checkBaseShas), t.mergedAt !== void 0 && (this.mergedAt = t.mergedAt), this.closedAt = t.closedAt, p !== void 0 && (this.author = p), f !== void 0 && (this.mergedBy = f), Object.hasOwn(t, "mergeCommitOid") && (this.mergeCommitOid = t.mergeCommitOid === null ? null : gd(t.mergeCommitOid)), this.mergeWhenReady = g, this.mergeability = void 0, n !== void 0) {
      this.snapshotBaselineStreams.clear();
      for (const [y, S] of n) this.lastSeqByStream.set(y, S), this.snapshotBaselineStreams.add(y);
    }
    if (this.checks.clear(), this.suites.clear(), this.threads.clear(), i !== void 0) {
      this.versions.clear();
      for (const [y, S] of i) this.versions.set(y, S);
    } else b && this.versions.clear();
    this.labelAssignments.clear(), this.reviews.clear();
    for (const [y, S] of r) this.suites.set(y, S);
    for (const y of s) this.ingestCheck(y, {
      allowUnknownSuite: !0
    });
    for (const y of o) this.ingestSnapshotThread(y, e);
    for (const y of a) this.labelAssignments.set(y.labelId, y);
    if (l !== void 0) {
      this.reviewRequests.clear();
      for (const y of l) this.reviewRequests.set(vsu(y), y);
    }
    if (c !== void 0) {
      this.reviewRequestEvents.clear();
      for (const y of c) this.reviewRequestEvents.set(y.id, y);
    }
    if (u !== void 0) {
      this.timelineEvents.clear();
      for (const y of u) this.timelineEvents.set(y.id, y);
    }
    if (d !== void 0) {
      this.assignees.clear();
      for (const y of d) this.assignees.set(vsu(y), y);
    }
    for (const y of h) this.reviews.set(y.id, y);
    this.cachedData = void 0;
  }
  apply(t) {
    const e = this.lastSeqByStream.get(t.streamKey),
      n = e ?? (this.snapshotBaselineStreams.size > 0 ? 0 : void 0);
    if (n !== void 0 && t.seq <= n) return {
      changed: !1,
      repair: !1,
      gap: !1
    };
    if (n !== void 0 && t.seq > n + 1) return {
      changed: !1,
      repair: !1,
      gap: !0
    };
    const i = this.baseRef,
      r = this.headSha,
      s = this.applyPayload(t);
    return s.changed && (this.cachedData = void 0), s.repair || (this.lastSeqByStream.set(t.streamKey, t.seq), this.resumePosition.noteApplied(t, {
      startsStream: e === void 0 && t.seq === 1,
      folded: Jtx(t.eventType),
      headMoved: this.headSha !== r,
      baseRef: i
    })), {
      ...s,
      gap: !1
    };
  }
  isFilteredOutBase(t) {
    return this.checkBaseShas !== void 0 && typeof t == "string" && !this.checkBaseShas.includes(t);
  }
  mustReseedForBaseMove(t, e) {
    return t && this.checkBaseShas !== void 0 && !this.acceptsOnlyBase(e);
  }
  acceptsOnlyBase(t) {
    return t !== void 0 && this.checkBaseShas?.length === 1 && this.checkBaseShas[0] === t;
  }
  hasFollowedHead(t) {
    for (const e of this.lastSeqByStream.keys()) if (e.startsWith("sha:") && e.endsWith(`:${t}`)) return !0;
    return !1;
  }
  applyPayload(t) {
    const e = this.applyTypedPayload(t);
    if (e.repair) return e;
    const n = this.applyAttachedTimelineEvent(t);
    return {
      changed: e.changed || n.changed,
      repair: n.repair
    };
  }
  applyAttachedTimelineEvent(t) {
    const e = Ww(t.payload) ? t.payload : {};
    if (e.timelineEvent === void 0) return {
      changed: !1,
      repair: !1
    };
    const n = QWb(e.timelineEvent);
    return n === void 0 ? {
      changed: !1,
      repair: !0
    } : {
      changed: this.upsertTimelineEvent(n),
      repair: !1
    };
  }
  applyTypedPayload(t) {
    if (jWb(t.eventType) === void 0) return {
      changed: !1,
      repair: !1
    };
    const e = t.eventType;
    switch (e) {
      case "suite.updated":
        {
          const n = Ww(t.payload) ? t.payload : {};
          if (this.isFilteredOutBase(n.baseSha)) return {
            changed: !1,
            repair: !1
          };
          const i = Ww(n.suite) ? n.suite : void 0,
            r = i === void 0 ? void 0 : zWb(i),
            s = r?.id;
          return r === void 0 || s === void 0 ? {
            changed: !1,
            repair: !0
          } : (this.evictSupersededSuiteAttempt(r, s), this.suites.set(s, r), this.resolveSuiteChecks(r, s), {
            changed: !0,
            repair: !1
          });
        }
      case "check.updated":
        {
          const n = Ww(t.payload) ? t.payload : {};
          return this.isFilteredOutBase(n.baseSha) ? {
            changed: !1,
            repair: !1
          } : this.ingestCheck(n);
        }
      case "pull_request.version.created":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = yWb(n.version);
          if (n.version !== void 0 && i === void 0) return {
            changed: !1,
            repair: !0
          };
          const r = i?.headSha ?? gd(n.headSha),
            s = i?.number ?? zon(n.versionNumber);
          if (s !== void 0 && this.headVersion !== void 0 && s < this.headVersion) return {
            changed: !1,
            repair: !1
          };
          const o = s !== void 0 && this.headVersion !== void 0 && s === this.headVersion;
          if (o && this.hasSnapshot && !this.snapshotBaselineStreams.has(t.streamKey)) return {
            changed: !1,
            repair: !1
          };
          const a = !o && r !== void 0 && r !== this.headSha,
            l = s === void 0 ? a : !o;
          if (this.mustReseedForBaseMove(l, i?.baseSha ?? gd(n.baseSha))) return {
            changed: !1,
            repair: !0
          };
          if (a && this.hasFollowedHead(r)) return {
            changed: !1,
            repair: !0
          };
          let c = !1;
          return i !== void 0 && this.upsertVersion(i) && (c = !0), this.applyPrRefs(n) && (c = !0), o ? {
            changed: c,
            repair: !1
          } : (a && (this.headSha = r, this.checks.clear(), this.suites.clear(), c = !0), s !== void 0 && (this.headVersion = s), {
            changed: c,
            repair: !1
          });
        }
      case "pull_request.metadata.updated":
        {
          const n = Ww(t.payload) ? t.payload : {};
          return {
            changed: this.applyPrMetadata(n),
            repair: !1
          };
        }
      case "pull_request.merged":
        {
          const n = Ww(t.payload) ? t.payload : {};
          let i = this.status !== "merged";
          this.status = "merged", this.closedAt !== void 0 && (this.closedAt = void 0, i = !0);
          const r = gd(n.mergedAt);
          r !== void 0 && r !== this.mergedAt && (this.mergedAt = r, i = !0);
          const s = wH(n.mergedBy),
            o = s === void 0 ? void 0 : HWb(this.mergedBy, s);
          if (o !== void 0 && !qon(this.mergedBy, o) && (this.mergedBy = o, i = !0), Object.hasOwn(n, "mergeCommitOid")) {
            const a = n.mergeCommitOid === null ? null : gd(n.mergeCommitOid);
            a !== this.mergeCommitOid && (this.mergeCommitOid = a, i = !0);
          }
          return {
            changed: i,
            repair: !1
          };
        }
      case "pull_request.closed":
        {
          const n = Ww(t.payload) ? t.payload : {};
          let i = this.status !== "closed";
          this.status = "closed";
          const r = Ww(n.timelineEvent) ? n.timelineEvent : void 0,
            s = gd(n.closedAt) ?? gd(r?.createdAt);
          return s !== void 0 && s !== this.closedAt && (this.closedAt = s, i = !0), {
            changed: i,
            repair: !1
          };
        }
      case "pull_request.thread.created":
        return this.applyThreadCreated(t.payload);
      case "pull_request.threads.ported":
        return this.applyThreadsPorted(t.payload);
      case "pull_request.comment.created":
        return this.applyCommentCreated(t.payload);
      case "pull_request.comment.updated":
        return this.applyCommentUpdated(t.payload);
      case "pull_request.comment.deleted":
        return this.applyCommentDeleted(t.payload);
      case "pull_request.thread.resolved":
        return this.applyThreadResolved(t.payload, !0);
      case "pull_request.thread.reopened":
        return this.applyThreadResolved(t.payload, !1);
      case "pull_request.comment.reaction.added":
        return this.applyReaction(t.payload, "add");
      case "pull_request.comment.reaction.removed":
        return this.applyReaction(t.payload, "remove");
      case "pull_request.merge_when_ready.updated":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = YWb(n.mergeWhenReady);
          return i === void 0 ? {
            changed: !1,
            repair: !0
          } : cnx(this.mergeWhenReady, i) ? {
            changed: !1,
            repair: !1
          } : (this.mergeWhenReady = i, {
            changed: !0,
            repair: !1
          });
        }
      case "pull_request.mergeability.updated":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = hnx(n);
          return pnx(this.mergeability, i) ? {
            changed: !1,
            repair: !1
          } : (this.mergeability = i, {
            changed: !0,
            repair: !1
          });
        }
      case "pull_request.label.assigned":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = XWb(n.assignment);
          if (i === void 0) return {
            changed: !1,
            repair: !0
          };
          const r = this.labelAssignments.get(i.labelId);
          return this.labelAssignments.set(i.labelId, i), {
            changed: r === void 0 || !mnx(r, i),
            repair: !1
          };
        }
      case "pull_request.label.unassigned":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = gd(n.labelId);
          return i === void 0 || i === "" ? {
            changed: !1,
            repair: !0
          } : {
            changed: this.labelAssignments.delete(i),
            repair: !1
          };
        }
      case "pull_request.review_request.added":
      case "pull_request.review_request.rerequested":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = Heo(n.reviewRequest);
          if (i === void 0) return {
            changed: !1,
            repair: !0
          };
          let r = this.upsertAssignment(this.reviewRequests, i);
          const s = gd(n.reviewRequestEventId),
            o = gd(n.createdAt) ?? i?.updatedAt;
          return s !== void 0 && s !== "" && i !== void 0 && o !== void 0 && o !== "" && (r = this.upsertReviewRequestEvent({
            id: s,
            action: "REQUESTED",
            target: i.target,
            actor: wH(n.actor) ?? i.createdBy,
            createdVia: i.createdVia,
            createdAt: o
          }) || r), {
            changed: r,
            repair: !1
          };
        }
      case "pull_request.review_request.removed":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = gd(n.reviewRequestId),
            r = i !== void 0 && i !== "";
          let s = this.deleteAssignmentById(this.reviewRequests, r ? i : void 0);
          const o = gd(n.reviewRequestEventId),
            a = gsu(n.target),
            l = gd(n.createdVia),
            c = gd(n.createdAt),
            u = o !== void 0 && o !== "" && a !== void 0 && l !== void 0 && c !== void 0 && c !== "";
          return u && (s = this.upsertReviewRequestEvent({
            id: o,
            action: "REMOVED",
            target: a,
            actor: wH(n.actor),
            createdVia: l,
            createdAt: c
          }) || s), !r && !u ? {
            changed: !1,
            repair: !0
          } : {
            changed: s,
            repair: !1
          };
        }
      case "pull_request.assignee.added":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = Heo(n.assignee);
          return i === void 0 ? {
            changed: !1,
            repair: !0
          } : {
            changed: this.upsertAssignment(this.assignees, i),
            repair: !1
          };
        }
      case "pull_request.assignee.removed":
        {
          const n = Ww(t.payload) ? t.payload : {},
            i = gd(n.assigneeId);
          return i === void 0 || i === "" ? {
            changed: !1,
            repair: !0
          } : {
            changed: this.deleteAssignmentById(this.assignees, i),
            repair: !1
          };
        }
      case "pull_request.review.submitted":
      case "pull_request.review.dismissed":
        {
          const n = Ww(t.payload) ? t.payload : {};
          return this.ingestReview(n.review);
        }
      case "pull_request.head_ref.deleted":
      case "pull_request.head_ref.restored":
      case "pull_request.head_ref.force_pushed":
      case "pull_request.reverted":
      case "pull_request.merge_queue.membership_changed":
        return {
          changed: !1,
          repair: (Ww(t.payload) ? t.payload : {}).timelineEvent === void 0
        };
      case "pull_request.stack.updated":
        return this.stackUpdateSeq = t.seq, {
          changed: !0,
          repair: !1
        };
      case "pull_request.head_ref.presence_changed":
        return this.headRefPresenceSeq = t.seq, {
          changed: !0,
          repair: !1
        };
      case "ref.updated":
      case "repository.ruleset.changed":
      case "repository.settings.changed":
      case "merge_queue.changed":
        return {
          changed: !1,
          repair: !1
        };
      default:
        return e;
    }
  }
  ingestSnapshotThread(t, e) {
    const {
      thread: n
    } = this.upsertThreadShell(t.id, t.wire);
    this.mergeSnapshotThreadPorting(n, t.wire, e.get(t.id)), n.comments.clear();
    for (const i of t.comments) n.comments.set(i.id, i);
    n.resolved = t.resolved, n.resolvedAt = t.resolvedAt, n.resolvedBy = t.resolvedBy;
  }
  upsertThreadShell(t, e) {
    const n = this.threads.get(t);
    if (n === void 0) {
      const p = {
        id: t,
        versionId: gd(e.versionId) ?? "",
        reviewId: gd(e.reviewId),
        path: gd(e.path),
        side: gd(e.side),
        startLine: zon(e.startLine),
        endLine: zon(e.endLine),
        externalId: gd(e.externalId),
        createdAt: gd(e.createdAt) ?? "",
        resolved: !1,
        comments: new Map()
      };
      return this.applyThreadPortingWire(p, e), this.threads.set(t, p), {
        thread: p,
        changed: !0
      };
    }
    const i = gd(e.versionId) ?? n.versionId,
      r = gd(e.reviewId) ?? n.reviewId,
      s = gd(e.path) ?? n.path,
      o = gd(e.side) ?? n.side,
      a = zon(e.startLine) ?? n.startLine,
      l = zon(e.endLine) ?? n.endLine,
      c = gd(e.externalId) ?? n.externalId,
      u = gd(e.createdAt) ?? n.createdAt,
      d = n.versionId !== i || n.reviewId !== r || n.path !== s || n.side !== o || n.startLine !== a || n.endLine !== l || n.externalId !== c || n.createdAt !== u;
    n.versionId = i, n.reviewId = r, n.path = s, n.side = o, n.startLine = a, n.endLine = l, n.externalId = c, n.createdAt = u;
    const h = this.applyThreadPortingWire(n, e);
    return {
      thread: n,
      changed: d || h
    };
  }
  applyThreadPortingWire(t, e) {
    const n = KWb(e);
    return n === void 0 ? !1 : this.setThreadPortingState(t, n);
  }
  mergeSnapshotThreadPorting(t, e, n) {
    if (n === void 0 || !this.retainedPortingIsPlaced(n)) return;
    const i = KWb(e);
    if (i === void 0 || anx(e)) {
      this.setThreadPortingState(t, n);
      return;
    }
    const r = i.portedToVersionId;
    if (r === void 0 || r === "") {
      n.portedToVersionId !== void 0 && this.setThreadPortingState(t, n);
      return;
    }
    const s = this.comparePortingTarget(r, n.portedToVersionId);
    (s === "older" || s === "unorderable" || s === "same" && !this.threadPortingFieldsEqual(n, i)) && this.setThreadPortingState(t, n);
  }
  canRetainSnapshotThreadPorting(t) {
    const e = gd(t.changeId);
    if (e !== void 0 && e !== "" && this.changeId !== void 0 && e !== this.changeId || this.snapshotClearsVersionHistory(t)) return !1;
    if (e !== void 0 && e !== "" && this.changeId !== void 0 && e === this.changeId) return !0;
    const i = gd(t.headSha);
    return !(i !== void 0 && i !== "" && this.headSha !== void 0 && i !== this.headSha);
  }
  copyThreadPortingById() {
    const t = new Map();
    for (const [e, n] of this.threads) t.set(e, lnx(n));
    return t;
  }
  setThreadPortingState(t, e) {
    return this.threadPortingFieldsEqual(t, e) ? !1 : (t.portingStatus = e.portingStatus, t.portedToVersionId = e.portedToVersionId, t.portedPath = e.portedPath, t.portedStartLine = e.portedStartLine, t.portedEndLine = e.portedEndLine, !0);
  }
  threadPortingFieldsEqual(t, e) {
    return t.portingStatus === e.portingStatus && t.portedToVersionId === e.portedToVersionId && t.portedPath === e.portedPath && t.portedStartLine === e.portedStartLine && t.portedEndLine === e.portedEndLine;
  }
  snapshotClearsVersionHistory(t) {
    return t.versions !== void 0 ? !1 : this.headSha !== void 0 && t.headSha !== void 0 && this.headSha !== t.headSha;
  }
  retainedPortingIsPlaced(t) {
    const e = t.portedToVersionId;
    return e === void 0 || e === "" ? !0 : this.versionNumberForId(e) !== void 0;
  }
  comparePortingTarget(t, e) {
    if (e === void 0) return "newer";
    if (t === e) return "same";
    const n = this.versionNumberForId(t),
      i = this.versionNumberForId(e);
    return n === void 0 || i === void 0 ? "unorderable" : n > i ? "newer" : n < i ? "older" : "unorderable";
  }
  versionNumberForId(t) {
    for (const e of this.versions.values()) if (e.id === t) return e.number;
  }
  applyThreadCreated(t) {
    const e = Ww(t) ? t : {},
      n = Ww(e.thread) ? e.thread : {},
      i = gd(n.id);
    if (i === void 0 || i === "") return {
      changed: !1,
      repair: !0
    };
    const {
      changed: r
    } = this.upsertThreadShell(i, n);
    return {
      changed: r,
      repair: !1
    };
  }
  applyThreadsPorted(t) {
    const e = Ww(t) ? t : {},
      n = gd(e.portedToVersionId);
    if (n === void 0 || n === "" || !Array.isArray(e.entries)) return {
      changed: !1,
      repair: !0
    };
    const i = [];
    for (const s of e.entries) {
      if (!Ww(s)) return {
        changed: !1,
        repair: !0
      };
      const o = gd(s.threadId);
      if (o === void 0 || o === "") return {
        changed: !1,
        repair: !0
      };
      const a = this.threads.get(o);
      if (a === void 0) continue;
      const l = nnx(s, a);
      if (l === void 0) return {
        changed: !1,
        repair: !0
      };
      i.push({
        thread: a,
        portingStatus: l.portingStatus,
        portedPath: l.portedPath,
        portedStartLine: l.portedStartLine,
        portedEndLine: l.portedEndLine
      });
    }
    for (const s of i) {
      const o = {
          portingStatus: s.portingStatus,
          portedToVersionId: n,
          portedPath: s.portedPath,
          portedStartLine: s.portedStartLine,
          portedEndLine: s.portedEndLine
        },
        a = this.comparePortingTarget(n, s.thread.portedToVersionId);
      if (a === "older" || a === "unorderable") return {
        changed: !1,
        repair: !0
      };
      if (a === "same" && !this.threadPortingFieldsEqual(s.thread, o)) return {
        changed: !1,
        repair: !0
      };
    }
    let r = !1;
    for (const s of i) this.setThreadPortingState(s.thread, {
      portingStatus: s.portingStatus,
      portedToVersionId: n,
      portedPath: s.portedPath,
      portedStartLine: s.portedStartLine,
      portedEndLine: s.portedEndLine
    }) && (r = !0);
    return {
      changed: r,
      repair: !1
    };
  }
  applyCommentCreated(t) {
    const e = Ww(t) ? t : {},
      n = Ww(e.comment) ? e.comment : {},
      i = gd(n.id),
      r = gd(n.threadId);
    if (i === void 0 || i === "" || r === void 0 || r === "") return {
      changed: !1,
      repair: !0
    };
    const s = this.threads.get(r);
    if (s === void 0) return {
      changed: !1,
      repair: !0
    };
    if (s.comments.has(i)) return {
      changed: !1,
      repair: !1
    };
    const o = wH(n.author);
    if (o === void 0) return {
      changed: !1,
      repair: !0
    };
    const a = gd(n.createdAt) ?? "";
    return s.comments.set(i, {
      id: i,
      threadId: r,
      author: o,
      body: gd(n.body) ?? "",
      createdAt: a,
      updatedAt: gd(n.updatedAt) ?? a,
      reactions: new Map()
    }), {
      changed: !0,
      repair: !1
    };
  }
  applyCommentUpdated(t) {
    const e = Ww(t) ? t : {},
      n = Ww(e.comment) ? e.comment : {},
      i = gd(n.id),
      r = gd(n.threadId);
    if (i === void 0 || i === "" || r === void 0 || r === "") return {
      changed: !1,
      repair: !0
    };
    const s = this.threads.get(r);
    if (s === void 0) return {
      changed: !1,
      repair: !0
    };
    const o = s.comments.get(i);
    if (o === void 0) return {
      changed: !1,
      repair: !0
    };
    const a = gd(n.body),
      l = gd(n.updatedAt);
    let c = !1;
    return a !== void 0 && a !== o.body && (o.body = a, c = !0), l !== void 0 && l !== o.updatedAt && (o.updatedAt = l, c = !0), {
      changed: c,
      repair: !1
    };
  }
  applyCommentDeleted(t) {
    const e = Ww(t) ? t : {},
      n = gd(e.commentId),
      i = gd(e.threadId);
    if (n === void 0 || n === "" || i === void 0 || i === "") return {
      changed: !1,
      repair: !0
    };
    const r = this.threads.get(i);
    return r === void 0 ? {
      changed: !1,
      repair: !0
    } : r.comments.has(n) ? (r.comments.delete(n), r.comments.size === 0 && this.threads.delete(i), {
      changed: !0,
      repair: !1
    }) : {
      changed: !1,
      repair: !1
    };
  }
  applyThreadResolved(t, e) {
    const n = Ww(t) ? t : {},
      i = gd(n.threadId);
    if (i === void 0 || i === "") return {
      changed: !1,
      repair: !0
    };
    const r = this.threads.get(i);
    if (r === void 0) return {
      changed: !1,
      repair: !0
    };
    if (e) {
      const s = gd(n.resolvedAt),
        o = wH(n.resolvedBy);
      return r.resolved && r.resolvedAt === s && qon(r.resolvedBy, o) ? {
        changed: !1,
        repair: !1
      } : (r.resolved = !0, r.resolvedAt = s, r.resolvedBy = o, {
        changed: !0,
        repair: !1
      });
    }
    return r.resolved ? (r.resolved = !1, r.resolvedAt = void 0, r.resolvedBy = void 0, {
      changed: !0,
      repair: !1
    }) : {
      changed: !1,
      repair: !1
    };
  }
  applyReaction(t, e) {
    const n = Ww(t) ? t : {},
      i = gd(n.commentId),
      r = gd(n.threadId),
      s = wH(n.actor),
      o = gd(n.content);
    if (s === void 0) return {
      changed: !1,
      repair: !0
    };
    if (i === void 0 || i === "" || r === void 0 || r === "" || o === void 0 || o === "") return {
      changed: !1,
      repair: !0
    };
    const a = this.threads.get(r);
    if (a === void 0) return {
      changed: !1,
      repair: !0
    };
    const l = a.comments.get(i);
    if (l === void 0) return {
      changed: !1,
      repair: !0
    };
    const c = qWb({
      actor: s,
      content: o
    });
    if (e === "add") {
      const u = {
          actor: s,
          content: o,
          createdAt: gd(n.createdAt) ?? ""
        },
        d = l.reactions.get(c);
      return d !== void 0 && qon(d.actor, u.actor) && d.createdAt === u.createdAt ? {
        changed: !1,
        repair: !1
      } : (l.reactions.set(c, u), {
        changed: !0,
        repair: !1
      });
    }
    return l.reactions.has(c) ? (l.reactions.delete(c), {
      changed: !0,
      repair: !1
    }) : {
      changed: !1,
      repair: !1
    };
  }
  applyPrMetadata(t) {
    let e = this.applyPrRefs(t);
    const n = gd(t.title);
    n !== void 0 && n !== this.title && (this.title = n, e = !0);
    const i = gd(t.description);
    i !== void 0 && i !== this.description && (this.description = i, e = !0);
    const r = gd(t.status);
    return r !== void 0 && r !== this.status && (this.status = r, e = !0), this.status !== "closed" && this.closedAt !== void 0 && (this.closedAt = void 0, e = !0), e;
  }
  applyPrRefs(t) {
    let e = !1;
    const n = gd(t.headRef);
    n !== void 0 && n !== this.headRef && (this.headRef = n, e = !0);
    const i = gd(t.baseRef);
    return i !== void 0 && i !== this.baseRef && (this.baseRef = i, e = !0), e;
  }
  upsertVersion(t) {
    const e = this.versions.get(t.number);
    return this.versions.set(t.number, t), e === void 0 || !SWb(e, t);
  }
  upsertAssignment(t, e) {
    const n = vsu(e),
      i = t.get(n);
    return t.set(n, e), i === void 0 || !bnx(i, e);
  }
  deleteAssignmentById(t, e) {
    if (e === void 0) return !1;
    if (t.delete(e)) return !0;
    for (const [n, i] of t) if (i.id === e) return t.delete(n), !0;
    return !1;
  }
  upsertReviewRequestEvent(t) {
    return this.reviewRequestEvents.has(t.id) ? !1 : (this.reviewRequestEvents.set(t.id, t), !0);
  }
  upsertTimelineEvent(t) {
    return this.timelineEvents.has(t.id) ? !1 : (this.timelineEvents.set(t.id, t), !0);
  }
  ingestCheck(t, e) {
    const n = knx(t);
    if (n === "malformed") return {
      changed: !1,
      repair: !0
    };
    const i = n ?? t.check ?? {};
    if (i.key === void 0 || i.status === void 0) return {
      changed: !1,
      repair: !0
    };
    const r = t.suiteId === void 0 ? void 0 : this.suites.get(t.suiteId);
    if (t.suiteId !== void 0 && r === void 0 && e?.allowUnknownSuite !== !0) return {
      changed: !1,
      repair: !0
    };
    const s = JWb(r, i.key, t.suiteId),
      o = this.checks.get(s),
      a = {
        identity: s,
        repoId: t.repoId ?? o?.repoId,
        sha: t.sha ?? o?.sha,
        baseSha: gd(t.baseSha),
        id: i.id,
        name: i.name ?? i.key,
        status: i.status,
        conclusion: i.conclusion,
        suiteId: t.suiteId,
        suiteActor: wH(r?.actor),
        suiteKey: r?.key,
        suiteName: r?.name,
        suiteExternalId: r?.externalId ?? "",
        suiteDetailsUrl: r?.detailsUrl,
        checkExternalId: i.externalId ?? "",
        externalUpdatedAt: i.externalUpdatedAt ?? "",
        startedAt: i.startedAt,
        completedAt: i.completedAt,
        detailsUrl: i.detailsUrl,
        output: wnx(i),
        annotationsRevision: Snx(o, i)
      },
      l = o === void 0 || n !== void 0 ? "take" : Gtx({
        held: o,
        incoming: a
      });
    return l !== "take" ? {
      changed: !1,
      repair: l === "repair"
    } : o !== void 0 && Etx(o, a) ? (this.checks.set(s, a), {
      changed: !1,
      repair: !1
    }) : (this.checks.set(s, a), {
      changed: !0,
      repair: !1
    });
  }
  evictSupersededSuiteAttempt(t, e) {
    const n = VWb(t);
    if (n === void 0) return;
    const i = new Set();
    for (const [r, s] of this.suites) r !== e && VWb(s) === n && (i.add(r), this.suites.delete(r));
    if (i.size !== 0) for (const [r, s] of this.checks) s.suiteId !== void 0 && i.has(s.suiteId) && this.checks.delete(r);
  }
  ingestReview(t) {
    const e = ZWb(t);
    if (e === void 0) return {
      changed: !1,
      repair: !0
    };
    const n = this.reviews.get(e.id);
    return this.reviews.set(e.id, e), {
      changed: n === void 0 || !Mtx(n, e),
      repair: !1
    };
  }
  resolveSuiteChecks(t, e) {
    for (const [n, i] of [...this.checks]) {
      if (i.suiteId !== e) continue;
      const r = JWb(t, eGb(n), e),
        s = {
          ...i,
          identity: r,
          suiteActor: wH(t.actor),
          suiteKey: t.key,
          suiteName: t.name,
          suiteExternalId: t.externalId ?? "",
          suiteDetailsUrl: t.detailsUrl
        },
        o = this.checks.get(r);
      n !== r && this.checks.delete(n), !(o !== void 0 && o !== i && Ueo({
        held: o,
        incoming: s
      })) && this.checks.set(r, s);
    }
  }
  buildData() {
    const t = [...this.suites.values()].sort((l, c) => (l.id ?? "").localeCompare(c.id ?? "")),
      e = [...this.checks.values()].sort((l, c) => l.identity.localeCompare(c.identity)),
      n = [...this.threads.values()].map(Cnx).sort((l, c) => l.id.localeCompare(c.id)),
      i = [...this.labelAssignments.values()].sort((l, c) => (l.labelId ?? "").localeCompare(c.labelId ?? "")),
      r = [...this.reviews.values()].sort((l, c) => l.submittedAt.localeCompare(c.submittedAt) || l.id.localeCompare(c.id)),
      s = l => [...l.values()].sort((c, u) => c.target.kind.localeCompare(u.target.kind) || c.target.id.localeCompare(u.target.id)),
      o = [...this.reviewRequestEvents.values()].sort((l, c) => l.createdAt.localeCompare(c.createdAt) || l.id.localeCompare(c.id)),
      a = [...this.timelineEvents.values()].sort((l, c) => l.createdAt.localeCompare(c.createdAt) || l.id.localeCompare(c.id));
    return {
      changeId: this.changeId,
      createdAt: this.createdAt,
      title: this.title,
      description: this.description,
      status: this.status,
      headRef: this.headRef,
      baseRef: this.baseRef,
      headSha: this.headSha,
      mergedAt: this.mergedAt,
      closedAt: this.closedAt,
      author: this.author === void 0 ? void 0 : {
        ...this.author
      },
      mergedBy: this.mergedBy === void 0 ? void 0 : {
        ...this.mergedBy
      },
      mergeCommitOid: this.mergeCommitOid,
      mergeWhenReady: this.mergeWhenReady,
      versions: [...this.versions.values()].sort((l, c) => l.number - c.number),
      suites: t,
      checks: e,
      threads: n,
      labelAssignments: i,
      reviewRequests: s(this.reviewRequests),
      reviewRequestEvents: o,
      assignees: s(this.assignees),
      reviews: r,
      timelineEvents: a,
      ...(this.stackUpdateSeq === void 0 ? {} : {
        stackUpdateSeq: this.stackUpdateSeq
      }),
      ...(this.headRefPresenceSeq === void 0 ? {} : {
        headRefPresenceSeq: this.headRefPresenceSeq
      }),
      ...(this.mergeability === void 0 ? {} : {
        mergeability: this.mergeability
      })
    };
  }
};