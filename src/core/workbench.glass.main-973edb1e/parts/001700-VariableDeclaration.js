var Uof,
  Kil,
  jof,
  $of,
  WD,
  Hof,
  MO = L({
    "backgroundWorkRegistry.js"() {
      "use strict";

      E(), uie(), qt(), Ve(), Un(), kt(), Xk(), Uof = ["id", "kind", "composerId", "title", "startTimeMs", "subagentComposerId", "toolCallId"], Kil = class Ady extends at {
        constructor(e = Ady.defaultMaxSettledTerminalShellIdsPerConversation) {
          super(), this.maxSettledTerminalShellIdsPerConversation = e, this.shellWorkById = new Map(), this.subagentWorkById = new Map(), this.hostMirroredSessions = new Set(), this.hostCompletionDeliveryOwners = new Map(), this.pendingToolCallIdsByShellId = new Map(), this.hostOwnedWorkIds = new Map(), this.hostSnapshotWorkIds = new Map(), this.wakeups = new JJa(), this.settledTerminalShellIdsByConversation = new Map(), this.mutedComposerIds = new Set(), this.subagentKillers = [], this._onDidEnqueueCompletion = this._register(new Ze()), this.onDidEnqueueCompletion = this._onDidEnqueueCompletion.event, this._onDidSettleCompletion = this._register(new Ze()), this.onDidSettleCompletion = this._onDidSettleCompletion.event, this.backgroundWorkItems = this._register(new Pb([])), this.pendingCompletionsRevision = this._register(new Pb(0)), this.unsettledCompletionCount = this._register(new Pb(0));
        }
        _rememberSettledTerminalShell(e, n) {
          const i = Bof(n);
          if (i === void 0) return;
          let r = this.settledTerminalShellIdsByConversation.get(e);
          for (r === void 0 && (r = new Set(), this.settledTerminalShellIdsByConversation.set(e, r)), r.add(i); r.size > this.maxSettledTerminalShellIdsPerConversation;) {
            const s = r.values().next().value;
            if (s === void 0) break;
            r.delete(s);
          }
        }
        _bumpPendingCompletionsRevision() {
          this.pendingCompletionsRevision.change(this.pendingCompletionsRevision.value + 1);
        }
        _syncUnsettledCompletionCount() {
          const e = this.wakeups.getUnsettledCount();
          e !== this.unsettledCompletionCount.value && this.unsettledCompletionCount.change(e);
        }
        _publish() {
          const e = [...this.subagentWorkById.values(), ...this.shellWorkById.values()],
            n = this.backgroundWorkItems.value;
          n.length === e.length && n.every((i, r) => uLk(i, e[r])) || this.backgroundWorkItems.change(e);
        }
        getComposerBackgroundWork(e) {
          return this.backgroundWorkItems.value.filter(n => n.composerId === e);
        }
        enqueue(e) {
          if (this.mutedComposerIds.has(e.conversationId)) return;
          const n = Bof(e.id);
          if (Fof(e) && n !== void 0 && this.settledTerminalShellIdsByConversation.get(e.conversationId)?.has(n)) return;
          const i = this.wakeups.getRevision();
          this.wakeups.enqueue(e), this.wakeups.getRevision() !== i && (this._syncUnsettledCompletionCount(), this._bumpPendingCompletionsRevision(), this._onDidEnqueueCompletion.fire({
            composerId: e.conversationId
          }));
        }
        setHostSessionMirrorActive(e, n) {
          if (n) {
            this.hostMirroredSessions.add(e);
            return;
          }
          this.hostMirroredSessions.delete(e);
          for (const [i, r] of this.pendingToolCallIdsByShellId) r.composerId === e && this.pendingToolCallIdsByShellId.delete(i);
          for (const [i, r] of this.hostSnapshotWorkIds) r === e && this.hostSnapshotWorkIds.delete(i);
        }
        isHostSessionMirrorActive(e) {
          return this.hostMirroredSessions.has(e);
        }
        acquireHostCompletionDelivery(e) {
          const n = Symbol(e);
          return this.hostCompletionDeliveryOwners.set(e, n), On(() => {
            this.hostCompletionDeliveryOwners.get(e) === n && this.hostCompletionDeliveryOwners.delete(e);
          });
        }
        pull(e) {
          const n = this.wakeups.getRevision(),
            i = this.wakeups.pull(e);
          return this._syncUnsettledCompletionCount(), this.wakeups.getRevision() !== n && this._bumpPendingCompletionsRevision(), i;
        }
        ack(e) {
          const n = this.wakeups.ack(e);
          this._syncUnsettledCompletionCount();
          for (const i of n) Fof(i) && this._rememberSettledTerminalShell(i.conversationId, i.id), this._onDidSettleCompletion.fire({
            conversationId: i.conversationId,
            taskId: i.id,
            ...(i.payload.toolCallId ? {
              toolCallId: i.payload.toolCallId
            } : {})
          });
        }
        nack(e, n) {
          const i = this.wakeups.getRevision();
          this.wakeups.nack(e, n), this._syncUnsettledCompletionCount(), this.wakeups.getRevision() !== i && this._bumpPendingCompletionsRevision();
        }
        suppress(e, n) {
          const i = this.wakeups.getRevision();
          this.wakeups.suppress(e, n), this._syncUnsettledCompletionCount(), this.wakeups.getRevision() !== i && this._bumpPendingCompletionsRevision(), this._onDidSettleCompletion.fire({
            conversationId: e,
            taskId: n
          });
        }
        enqueueCompletion(e) {
          e.kind === "shell" && this.hostCompletionDeliveryOwners.has(e.composerId) || this.enqueue({
            conversationId: e.composerId,
            id: e.taskId,
            payload: e,
            source: e.kind
          });
        }
        markAwaitedCompletion(e, n) {
          this.suppress(e, n);
        }
        unmarkAwaitedCompletion(e, n) {
          this.wakeups.unsuppress(e, n);
        }
        clearComposerCompletionState(e) {
          const n = this.wakeups.getRevision();
          this.wakeups.clear(e), this.settledTerminalShellIdsByConversation.delete(e), this._syncUnsettledCompletionCount(), this.wakeups.getRevision() !== n && this._bumpPendingCompletionsRevision();
        }
        muteComposerCompletions(e) {
          this.mutedComposerIds.add(e), this.clearComposerCompletionState(e);
        }
        unmuteComposerCompletions(e) {
          this.mutedComposerIds.delete(e);
        }
        hasPendingCompletions(e) {
          return this.wakeups.hasPending(e);
        }
        drainCompletions(e) {
          const n = this.pull(e);
          return this.ack(n.map(i => i.id)), n.map(i => i.payload);
        }
        replaceShellWorkSnapshot(e) {
          const n = new Map();
          for (const [i, r] of this.shellWorkById) this.hostMirroredSessions.has(r.composerId) && n.set(i, r);
          this.shellWorkById.clear();
          for (const [i, r] of n) this.shellWorkById.set(i, r);
          for (const i of e) i.kind === "shell" && (this.hostMirroredSessions.has(i.composerId) || this.shellWorkById.set(i.id, i));
          this._publish();
        }
        replaceSessionBackgroundWork(e, n, i) {
          const r = new Set(i.map(s => s.id));
          for (const s of n) r.has(s) || (this.shellWorkById.delete(s), this.subagentWorkById.delete(s), this.pendingToolCallIdsByShellId.delete(s), this.hostOwnedWorkIds.get(s) === e && this.hostOwnedWorkIds.delete(s), this.hostSnapshotWorkIds.get(s) === e && this.hostSnapshotWorkIds.delete(s));
          for (const s of i) {
            this.hostOwnedWorkIds.set(s.id, e), this.hostSnapshotWorkIds.set(s.id, e);
            const o = this.pendingToolCallIdsByShellId.get(s.id),
              a = o?.composerId === s.composerId ? o : void 0;
            a && this.pendingToolCallIdsByShellId.delete(s.id);
            const l = !s.toolCallId && a?.toolCallId ? {
              ...s,
              toolCallId: a.toolCallId
            } : s;
            l.kind === "shell" ? this.shellWorkById.set(l.id, this._mergeLocalExtras(l, this.shellWorkById.get(l.id))) : l.kind === "subagent" && this.subagentWorkById.set(l.id, this._mergeLocalExtras(l, this.subagentWorkById.get(l.id)));
          }
          this._publish();
        }
        _mergeLocalExtras(e, n) {
          return !n?.toolCallId || e.toolCallId ? e : {
            ...e,
            toolCallId: n.toolCallId
          };
        }
        _resolveMirroredShellOwner(e, n) {
          if (this.hostMirroredSessions.has(n)) return n;
          const i = this.shellWorkById.get(e);
          if (i && this.hostMirroredSessions.has(i.composerId)) return i.composerId;
          const r = this.hostOwnedWorkIds.get(e);
          if (r && this.hostMirroredSessions.has(r)) return r;
          const s = this.subagentWorkById.get(n)?.composerId ?? this.hostOwnedWorkIds.get(n);
          if (s && this.hostMirroredSessions.has(s)) return s;
        }
        upsertShellWork(e) {
          if (e.kind !== "shell") return;
          const n = this.shellWorkById.get(e.id),
            i = this._resolveMirroredShellOwner(e.id, e.composerId);
          if (i !== void 0) {
            e.toolCallId && this.annotateShellWorkToolCallId(e.id, i, e.toolCallId);
            return;
          }
          this.shellWorkById.set(e.id, this._mergeLocalExtras(e, n)), this._publish();
        }
        annotateShellWorkToolCallId(e, n, i) {
          const r = i.trim();
          if (!r) return;
          const s = this.shellWorkById.get(e);
          if (s) {
            if (!this.hostMirroredSessions.has(s.composerId) || s.toolCallId === r) return;
            this.shellWorkById.set(e, {
              ...s,
              toolCallId: r
            }), this._publish();
            return;
          }
          this.hostMirroredSessions.has(n) && this.pendingToolCallIdsByShellId.set(e, {
            composerId: n,
            toolCallId: r
          });
        }
        clearShellWork(e) {
          const n = this.shellWorkById.get(e),
            i = this.hostOwnedWorkIds.get(e),
            r = this.pendingToolCallIdsByShellId.get(e);
          n !== void 0 && this.hostMirroredSessions.has(n.composerId) || i !== void 0 && this.hostMirroredSessions.has(i) || r !== void 0 && this.hostMirroredSessions.has(r.composerId) || this.pendingToolCallIdsByShellId.delete(e), this.shellWorkById.delete(e) && this._publish();
        }
        async openBackgroundShell(e) {
          return this.shellOpener?.(e) ?? !1;
        }
        upsertSubagentWork(e) {
          if (e.kind !== "subagent") return;
          this.hostMirroredSessions.has(e.composerId) && this.hostOwnedWorkIds.set(e.id, e.composerId);
          const n = this.subagentWorkById.get(e.id);
          n && this.hostMirroredSessions.has(n.composerId) && this.hostOwnedWorkIds.set(e.id, n.composerId), !(this.hostSnapshotWorkIds.has(e.id) && (this.hostMirroredSessions.has(e.composerId) || n !== void 0 && this.hostMirroredSessions.has(n.composerId))) && (this.subagentWorkById.set(e.id, e), this._publish());
        }
        clearSubagentWork(e) {
          this.hostSnapshotWorkIds.has(e) || this.subagentWorkById.delete(e) && this._publish();
        }
        async killBackgroundWork(e) {
          switch (e.kind) {
            case "shell":
              {
                const n = await this.shellKiller?.(e.id);
                return n && this.clearShellWork(e.id), n ?? !1;
              }
            case "subagent":
              {
                for (const n of this.subagentKillers.slice().reverse()) if (await n.killer(e.id)) return this.clearSubagentWork(e.id), !0;
                return !1;
              }
            default:
              return hLk(e.kind);
          }
        }
        registerShellKiller(e) {
          return this.shellKiller = e, On(() => {
            this.shellKiller === e && (this.shellKiller = void 0);
          });
        }
        registerShellOpener(e) {
          return this.shellOpener = e, On(() => {
            this.shellOpener === e && (this.shellOpener = void 0);
          });
        }
        registerSubagentKiller(e) {
          const n = {
            killer: e
          };
          return this.subagentKillers.push(n), On(() => {
            const i = this.subagentKillers.indexOf(n);
            i !== -1 && this.subagentKillers.splice(i, 1);
          });
        }
      }, Kil.defaultMaxSettledTerminalShellIdsPerConversation = 1024, jof = Kil, $of = new jof(), WD = Qn("backgroundWorkService"), Hof = class extends at {
        constructor(t = $of) {
          super(), this.store = t, this.onDidEnqueueCompletion = t.onDidEnqueueCompletion, this.onDidSettleCompletion = t.onDidSettleCompletion, this.backgroundWorkItems = t.backgroundWorkItems, this.pendingCompletionsRevision = t.pendingCompletionsRevision, this.unsettledCompletionCount = t.unsettledCompletionCount;
        }
        getComposerBackgroundWork(t) {
          return this.store.getComposerBackgroundWork(t);
        }
        enqueue(t) {
          this.store.enqueue(t);
        }
        pull(t) {
          return this.store.pull(t);
        }
        ack(t) {
          this.store.ack(t);
        }
        nack(t, e) {
          this.store.nack(t, e);
        }
        suppress(t, e) {
          this.store.suppress(t, e);
        }
        enqueueCompletion(t) {
          this.store.enqueueCompletion(t);
        }
        markAwaitedCompletion(t, e) {
          this.store.markAwaitedCompletion(t, e);
        }
        unmarkAwaitedCompletion(t, e) {
          this.store.unmarkAwaitedCompletion(t, e);
        }
        clearComposerCompletionState(t) {
          this.store.clearComposerCompletionState(t);
        }
        muteComposerCompletions(t) {
          this.store.muteComposerCompletions(t);
        }
        unmuteComposerCompletions(t) {
          this.store.unmuteComposerCompletions(t);
        }
        hasPendingCompletions(t) {
          return this.store.hasPendingCompletions(t);
        }
        drainCompletions(t) {
          return this.store.drainCompletions(t);
        }
        replaceShellWorkSnapshot(t) {
          this.store.replaceShellWorkSnapshot(t);
        }
        replaceSessionBackgroundWork(t, e, n) {
          this.store.replaceSessionBackgroundWork(t, e, n);
        }
        setHostSessionMirrorActive(t, e) {
          this.store.setHostSessionMirrorActive(t, e);
        }
        isHostSessionMirrorActive(t) {
          return this.store.isHostSessionMirrorActive(t);
        }
        acquireHostCompletionDelivery(t) {
          return this.store.acquireHostCompletionDelivery(t);
        }
        upsertShellWork(t) {
          this.store.upsertShellWork(t);
        }
        annotateShellWorkToolCallId(t, e, n) {
          this.store.annotateShellWorkToolCallId(t, e, n);
        }
        clearShellWork(t) {
          this.store.clearShellWork(t);
        }
        async openBackgroundShell(t) {
          return this.store.openBackgroundShell(t);
        }
        upsertSubagentWork(t) {
          this.store.upsertSubagentWork(t);
        }
        clearSubagentWork(t) {
          this.store.clearSubagentWork(t);
        }
        async killBackgroundWork(t) {
          return this.store.killBackgroundWork(t);
        }
        registerShellKiller(t) {
          return this.store.registerShellKiller(t);
        }
        registerShellOpener(t) {
          return this.store.registerShellOpener(t);
        }
        registerSubagentKiller(t) {
          return this.store.registerSubagentKiller(t);
        }
      }, Cn(WD, Hof, 1);
    }
  }),
  aAn,
  Wof,
  Gof,
  qof,
  YEi = L({
    "transcriptVisibilityService.js"() {
      "use strict";

      E(), Ve(), qt(), Un(), kt(), aAn = Qn("transcriptVisibilityService"), Wof = class extends at {
        constructor() {
          super(...arguments), this.refCounts = new Map(), this.windowRefCounts = new Map(), this._onDidHideTranscript = this._register(new Ze()), this.onDidHideTranscript = this._onDidHideTranscript.event;
        }
        register(t, e) {
          if (this.refCounts.set(t, (this.refCounts.get(t) ?? 0) + 1), e !== void 0) {
            const i = this.windowRefCounts.get(t) ?? new Map();
            i.set(e, (i.get(e) ?? 0) + 1), this.windowRefCounts.set(t, i);
          }
          let n = !1;
          return On(() => {
            if (n) return;
            n = !0, e !== void 0 && this.releaseWindow(t, e);
            const i = this.refCounts.get(t);
            i !== void 0 && (i <= 1 ? (this.refCounts.delete(t), this._onDidHideTranscript.fire(t)) : this.refCounts.set(t, i - 1));
          });
        }
        isVisible(t) {
          return this.refCounts.has(t);
        }
        windowIds(t) {
          return [...(this.windowRefCounts.get(t)?.keys() ?? [])];
        }
        releaseWindow(t, e) {
          const n = this.windowRefCounts.get(t),
            i = n?.get(e);
          if (!(n === void 0 || i === void 0)) {
            if (i > 1) {
              n.set(e, i - 1);
              return;
            }
            n.delete(e), n.size === 0 && this.windowRefCounts.delete(t);
          }
        }
      }, Gof = new Wof(), qof = class {
        constructor(t = Gof) {
          this.store = t;
        }
        registerVisibleTranscript(t, e) {
          return this.store.register(t, e);
        }
        isTranscriptVisible(t) {
          return this.store.isVisible(t);
        }
        getTranscriptWindowIds(t) {
          return this.store.windowIds(t);
        }
        get onDidHideTranscript() {
          return this.store.onDidHideTranscript;
        }
      }, Cn(aAn, qof, 1);
    }
  }),
  zof,
  Vof,
  Kof,
  Yof,
  Xqe,
  xPe,
  Qqe = L({
    "constants.js"() {
      "use strict";

      E(), zof = "workbench.view.extension.backgroundAgent", Vof = "workbench.view.backgroundAgent.content", Kof = "workbench.action.backgroundComposer.openWindowIdForBc", Yof = "workbench.action.backgroundComposer.updateWindowControls", Xqe = "New Cloud Agent", xPe = "fake-composer-placeholder-bc-id";
    }
  });
async function Xof(t, e) {
  if (t === void 0 || t.length === 0) return;
  const n = await e(t);
  if (n === void 0) return;
  const i = new TextDecoder().decode(n).trim();
  return i.length > 0 ? i : void 0;
}
var Qof = L({
  "cloudAgentNameBlob.js"() {
    "use strict";

    E();
  }
});
function Zof(t) {
  return `${t}:cloudAgent:metadata`;
}
function Jof(t) {
  if (!t) return;
  const e = dYa.fromBinary(jbt.dec(t));
  if (e.version === Yil) return e;
}
var Yil,
  eaf = L({
    "cloudAgentPersistedMetadata.js"() {
      "use strict";

      E(), Hu(), hr(), Yil = hYa.PERSISTED_METADATA_VERSION_1;
    }
  });
function Xil(t) {
  if (t === xPe) throw new Error(`Cannot use FAKE_COMPOSER_ID (${xPe}) for cloud agent storage operations`);
  return Zof(t);
}
var taf,
  pVt,
  naf,
  yss,
  lAn = L({
    "cloudAgentStorageService.js"() {
      "use strict";

      E(), TE(), q0r(), Ef(), zo(), Kg(), Ve(), Hu(), er(), Qqe(), kt(), Un(), Xk(), cG(), jm(), Hl(), Qof(), eaf(), taf = class {
        constructor() {
          this.isMetadataLoaded = !1;
        }
        hasLoadedMetadata() {
          return this.isMetadataLoaded;
        }
        getMetadata() {
          return this.metadata;
        }
        setMetadata(t) {
          this.isMetadataLoaded = !0, this.metadata = t;
        }
        setMetadataMissing() {
          this.isMetadataLoaded = !0, this.metadata = void 0;
        }
        setState(t, e) {
          this.currentStateBlobIdHex = t, this.currentState = e;
        }
        getState(t) {
          if (this.currentStateBlobIdHex === t) return this.currentState;
        }
        clear() {
          this.isMetadataLoaded = !1, this.metadata = void 0, this.currentStateBlobIdHex = void 0, this.currentState = void 0;
        }
      }, pVt = Qn("cloudAgentStorageService"), naf = 50, yss = class extends at {
        constructor(t, e, n) {
          super(), this.storageService = t, this.structuredLogService = e, this.composerDataService = n, this.composerBlobStores = new Map(), this.stateCachesByBcId = new Map(), this.metadataProperties = new Map(), this.cloudAgentStateProperties = new Map(), this.metadataLoadPromises = new Map(), this.bcIdToComposerId = new Map(), this.blobWriteQueuesByComposerId = new Map(), this.pendingWritesByComposerId = new Map(), this.releaseGuard = new fPe(), this.deletedAgentChats = new Map();
        }
        getComposerBlobStore(t, e) {
          if (this.deletedAgentChats.get(t) !== e) if (!this.bcIdToComposerId.has(t)) this.bcIdToComposerId.set(t, e);else {
            const i = this.bcIdToComposerId.get(t);
            i !== e && this.structuredLogService.debug("background_composer", "bcId has multiple composerIds", {
              bcId: t,
              existingComposerId: i,
              composerId: e
            });
          }
          let n = this.composerBlobStores.get(e);
          return n === void 0 && (n = new UD(this.storageService, e), this.composerBlobStores.set(e, n)), n;
        }
        getStateCache(t) {
          let e = this.stateCachesByBcId.get(t);
          return e === void 0 && (e = new taf(), this.stateCachesByBcId.set(t, e)), e;
        }
        async getMetadataIfExists(t) {
          const e = this.getStateCache(t);
          if (e.hasLoadedMetadata()) return e.getMetadata();
          const n = this.metadataLoadPromises.get(t);
          if (n) return n;
          const i = this.loadMetadataFromDisk(t).finally(() => {
            this.metadataLoadPromises.delete(t);
          });
          return this.metadataLoadPromises.set(t, i), i;
        }
        async loadMetadataFromDisk(t) {
          const e = this.releaseGuard.capture(t),
            n = Xil(t),
            i = await this.storageService.cursorDiskKVGet(n),
            r = Jof(i);
          if (e.isCurrent()) {
            const s = this.getStateCache(t);
            r === void 0 ? s.setMetadataMissing() : s.setMetadata(r);
          }
          return r;
        }
        async getMetadata(t) {
          const e = await this.getMetadataIfExists(t);
          if (e === void 0) throw new Error(`Metadata not found for bcId: ${t}`);
          return e;
        }
        async setMetadata(t, e) {
          const n = this.releaseGuard.capture(t),
            i = Xil(t);
          await this.storageService.cursorDiskKVSet(i, jbt.enc(e.toBinary())), n.isCurrent() && this.getStateCache(t).setMetadata(e);
        }
        async getMetadataAsync(t) {
          return this.getMetadata(t);
        }
        getMetadataProperty(t) {
          let e = this.metadataProperties.get(t);
          if (!e) {
            e = new Pb("not_loaded"), this.metadataProperties.set(t, e);
            const n = e,
              i = this.releaseGuard.capture(t);
            this.getMetadataIfExists(t).then(r => {
              r && i.isCurrent() && n.change(r);
            });
          }
          return e;
        }
        async getBlob(t) {
          const {
            bcId: e,
            composerId: n,
            blobId: i
          } = t;
          return await this.getComposerBlobStore(e, n).getBlob(Yp(), i);
        }
        async storePreFetchedBlobs(t) {
          const {
            bcId: e,
            composerId: n,
            blobs: i
          } = t;
          if (i.length === 0) return;
          const r = this.getComposerBlobStore(e, n),
            s = this.getBlobWriteQueue(n),
            o = Yp();
          await s.enqueueList(i, async a => {
            await r.setBlob(o, a.id, a.value);
          });
        }
        getBlobWriteQueue(t) {
          let e = this.blobWriteQueuesByComposerId.get(t);
          return e || (e = new Dqm({
            max: naf
          }), this.blobWriteQueuesByComposerId.set(t, e)), e;
        }
        getPendingWrites(t) {
          let e = this.pendingWritesByComposerId.get(t);
          return e || (e = new Set(), this.pendingWritesByComposerId.set(t, e)), e;
        }
        enqueueSetBlobs(t) {
          const {
            bcId: e,
            composerId: n,
            blobs: i
          } = t;
          if (i.length === 0) return;
          const r = this.getComposerBlobStore(e, n),
            s = this.getBlobWriteQueue(n),
            o = this.getPendingWrites(n),
            a = Yp();
          for (const l of i) {
            const c = s.enqueue(async () => {
              await r.setBlob(a, l.id, l.value);
            }).catch(u => {
              this.structuredLogService.error("background_composer", "Error in enqueueSetBlobs", u, {
                bcId: e,
                composerId: n
              });
            }).finally(() => {
              o.delete(c);
            });
            o.add(c);
          }
        }
        async waitForPendingWrites(t) {
          const {
              composerId: e
            } = t,
            n = this.pendingWritesByComposerId.get(e);
          !n || n.size === 0 || (await Promise.all(n));
        }
        async getCloudAgentStateFromDiskOrCache(t, e) {
          const {
              bcId: n,
              composerId: i
            } = t,
            r = this.releaseGuard.capture(n),
            s = av(e),
            o = this.getStateCache(n).getState(s);
          if (o !== void 0) return o;
          const a = await this.getBlob({
            bcId: n,
            composerId: i,
            blobId: e
          });
          if (a === void 0) throw new Error(`Cloud agent state blob not found for bcId: ${n}, composerId: ${i}`);
          const l = Aqe.fromBinary(a);
          return r.isCurrent() && this.getStateCache(n).setState(s, l), l;
        }
        async getPRUrlFromState(t, e) {
          const {
            bcId: n,
            composerId: i
          } = t;
          if (!e.prUrl) return;
          const r = e.prUrl;
          if (!r) return;
          const s = await this.getBlob({
            bcId: n,
            composerId: i,
            blobId: r
          });
          if (s) return new TextDecoder().decode(s);
        }
        async getAgentNameFromState(t, e) {
          const {
            bcId: n,
            composerId: i
          } = t;
          return Xof(e.agentName, r => this.getBlob({
            bcId: n,
            composerId: i,
            blobId: r
          }));
        }
        async getBranchNameFromState(t, e) {
          const {
            bcId: n,
            composerId: i
          } = t;
          if (!e.branchName || e.branchName.length === 0) return;
          const r = await this.getBlob({
            bcId: n,
            composerId: i,
            blobId: e.branchName
          });
          if (r) return new TextDecoder().decode(r);
        }
        getNumTurnsFromState(t) {
          return t.conversationState ? t.conversationState.turns.length : 0;
        }
        async getDerivedPropertiesFromState(t, e) {
          const [n, i, r] = await Promise.all([this.getPRUrlFromState(t, e), this.getAgentNameFromState(t, e), this.getBranchNameFromState(t, e)]),
            s = this.getNumTurnsFromState(e),
            o = e.baseBranch,
            a = e.originalRequestStartUnixMs ? new Date(Number(e.originalRequestStartUnixMs)) : void 0,
            l = e.initialSource;
          return {
            prUrl: n,
            numTurns: s,
            agentName: i,
            branchName: r,
            baseBranch: o,
            originalRequestStartTime: a,
            initialSource: l
          };
        }
        getCloudAgentStateProperty(t) {
          const {
            bcId: e,
            composerId: n
          } = t;
          let i = this.cloudAgentStateProperties.get(e);
          if (!i) {
            i = new Pb("not_loaded"), this.cloudAgentStateProperties.set(e, i);
            const r = i,
              s = this.releaseGuard.capture(e);
            this.getMetadataIfExists(e).then(async o => {
              if (!o?.cloudAgentStateBlobId || !s.isCurrent()) return;
              const a = await this.getCloudAgentStateFromDiskOrCache({
                  bcId: e,
                  composerId: n
                }, o.cloudAgentStateBlobId),
                l = await this.getDerivedPropertiesFromState({
                  bcId: e,
                  composerId: n
                }, a);
              s.isCurrent() && r.change(l);
            });
          }
          return i;
        }
        async getCloudAgentState(t) {
          const {
              bcId: e,
              composerId: n
            } = t,
            i = await this.getMetadata(e);
          return {
            value: await this.getCloudAgentStateFromDiskOrCache({
              bcId: e,
              composerId: n
            }, i.cloudAgentStateBlobId),
            metadata: i
          };
        }
        async getConversationStateWithLastInteraction(t) {
          const {
              bcId: e,
              composerId: n
            } = t,
            i = await this.getCloudAgentState({
              bcId: e,
              composerId: n
            });
          return {
            value: {
              conversationState: i.value.conversationState,
              lastInteractionUpdateOffsetKey: i.value.lastInteractionUpdateOffsetKey
            },
            metadata: i.metadata
          };
        }
        async updateMetadata(t, e) {
          if (this.deletedAgentChats.has(t)) return;
          const n = await this.getMetadataIfExists(t);
          if (this.deletedAgentChats.has(t)) return;
          const i = new dYa({
            cloudAgentStateBlobId: n?.cloudAgentStateBlobId,
            offsetKey: n?.offsetKey,
            workflowStatus: n?.workflowStatus,
            ...e,
            version: Yil,
            timestampMs: Date.now()
          });
          await this.setMetadata(t, i), this.metadataProperties.get(t)?.change(i);
        }
        async saveNewCloudAgentState(t) {
          const {
            bcId: e,
            composerId: n,
            blobId: i,
            state: r,
            offsetKey: s
          } = t;
          if (this.deletedAgentChats.get(e) === n) return;
          this.deletedAgentChats.delete(e);
          const o = this.releaseGuard.capture(e),
            a = this.getComposerBlobStore(e, n),
            l = Yp(),
            c = await this.composerDataService.getComposerHandleById(n);
          if (!c) throw new Error(`Composer handle not found for composerId: ${n}`);
          const u = r.toBinary();
          if (await a.setBlob(l, i, u), r.conversationState && c.setData("conversationState", r.conversationState), await this.updateMetadata(e, {
            cloudAgentStateBlobId: i,
            offsetKey: s
          }), o.isCurrent() && this.getStateCache(e).setState(av(i), r), this.cloudAgentStateProperties.has(e)) {
            const d = await this.getDerivedPropertiesFromState({
              bcId: e,
              composerId: n
            }, r);
            this.cloudAgentStateProperties.get(e).change(d);
          }
        }
        async saveNewWorkflowStatus(t, e, n) {
          await this.updateMetadata(t, {
            workflowStatus: e,
            offsetKey: n
          });
        }
        async releaseCloudAgent(t) {
          this.releaseGuard.delete(t), this.stateCachesByBcId.get(t)?.clear(), this.stateCachesByBcId.delete(t), this.metadataLoadPromises.delete(t), this.metadataProperties.get(t)?.dispose(), this.metadataProperties.delete(t), this.cloudAgentStateProperties.get(t)?.dispose(), this.cloudAgentStateProperties.delete(t);
          const e = this.bcIdToComposerId.get(t);
          this.bcIdToComposerId.delete(t), e !== void 0 && (await this.releaseComposer(e));
        }
        async deleteCloudAgentMetadata({
          bcId: t,
          composerId: e
        }) {
          this.deletedAgentChats.set(t, e);
          const n = this.releaseCloudAgent(t);
          await this.storageService.cursorDiskKVSet(Xil(t), void 0), await n;
        }
        async releaseComposer(t) {
          const e = this.composerBlobStores.get(t),
            n = this.pendingWritesByComposerId.get(t);
          n !== void 0 && n.size > 0 && (await Promise.all(n)), e !== void 0 && (await e.flush(Yp())), !this.isComposerMapped(t) && (this.composerBlobStores.delete(t), this.blobWriteQueuesByComposerId.delete(t), this.pendingWritesByComposerId.delete(t));
        }
        isComposerMapped(t) {
          for (const e of this.bcIdToComposerId.values()) if (e === t) return !0;
          return !1;
        }
        retainedEntryCountsForTests() {
          return {
            composerBlobStores: this.composerBlobStores.size,
            stateCachesByBcId: this.stateCachesByBcId.size,
            metadataProperties: this.metadataProperties.size,
            cloudAgentStateProperties: this.cloudAgentStateProperties.size,
            metadataLoadPromises: this.metadataLoadPromises.size,
            bcIdToComposerId: this.bcIdToComposerId.size,
            blobWriteQueuesByComposerId: this.blobWriteQueuesByComposerId.size,
            pendingWritesByComposerId: this.pendingWritesByComposerId.size,
            releaseGuard: this.releaseGuard.size,
            deletedAgentChats: this.deletedAgentChats.size
          };
        }
        dispose() {
          for (const t of this.metadataProperties.values()) t.dispose();
          for (const t of this.cloudAgentStateProperties.values()) t.dispose();
          for (const t of this.stateCachesByBcId.values()) t.clear();
          this.composerBlobStores.clear(), this.stateCachesByBcId.clear(), this.metadataProperties.clear(), this.cloudAgentStateProperties.clear(), this.metadataLoadPromises.clear(), this.bcIdToComposerId.clear(), this.blobWriteQueuesByComposerId.clear(), this.pendingWritesByComposerId.clear(), this.releaseGuard.clear(), this.deletedAgentChats.clear(), super.dispose();
        }
      }, yss = Ae([F(0, yi), F(1, qh), F(2, no)], yss), Cn(pVt, yss, 1);
    }
  });
function PCe({
  group: t,
  killSwitch: e,
  isEnterprise: n
}) {
  return t === "treatment" && !e && !n;
}
function iaf(t) {
  return t.isDevOverride || PCe(t);
}
function Sss(t) {
  return t !== void 0 && t !== Nk.UNSPECIFIED;
}
function Qil(t) {
  return Sss(t) && t !== Nk.AUTO_SWITCH;
}
function pLk(t) {
  return t === Nk.HARD_BLOCK;
}
function XEi(t) {
  return t === Nk.WEEKLY_LIMIT;
}
function kss(t) {
  return Qil(t) && !XEi(t);
}
function mLk(t) {
  return PCe(t) && kss(t.stage);
}
function raf(t) {
  return PCe(t) && pLk(t.stage);
}
function saf({
  stage: t,
  isInSlowPool: e,
  isEnterprise: n,
  inRequestLimitBubbleActive: i = !1
}) {
  return (Sss(t) || e) && !XEi(t) && !n && !i;
}
var Mpe,
  Ebe = L({
    "limitHitExperimentUtils.js"() {
      "use strict";

      E(), Mu(), Mpe = "limit_hit_ui_2027_07";
    }
  });
function oaf(t) {
  return t.replace(/([A-Z])/g, " $1").replace(/^./, e => e.toUpperCase()).trim();
}
var KB,
  wss,
  _J = L({
    "debugNamespaceService.js"() {
      "use strict";

      E(), kt(), Ve(), Un(), Xi(), _i(), qt(), KB = gl("devConsoleService"), wss = class extends at {
        constructor(t) {
          super(), this.logService = t, this._onDidRegisterFunction = this._register(new Ze()), this.onDidRegisterFunction = this._onDidRegisterFunction.event, this.debugFunctions = new Map(), this.registrationStacks = new Map();
        }
        register(t, e) {
          this.debugFunctions.has(t) && this.logService.trace(`[Debug] Function '${t}' already registered, shadowing the previous registration until this one is disposed`);
          const n = (...s) => ws(() => e(...s)),
            i = {
              fn: n
            };
          let r = this.registrationStacks.get(t);
          return r || (r = [], this.registrationStacks.set(t, r)), r.push(i), this.debugFunctions.set(t, n), this._onDidRegisterFunction.fire({
            name: t,
            fn: n
          }), On(() => {
            const s = this.registrationStacks.get(t);
            if (!s) return;
            const o = s.indexOf(i);
            if (o === -1) return;
            const a = o === s.length - 1;
            s.splice(o, 1), s.length === 0 ? (this.registrationStacks.delete(t), this.debugFunctions.delete(t)) : a && this.debugFunctions.set(t, s[s.length - 1].fn);
          });
        }
        getDebugFunctions() {
          return this.debugFunctions;
        }
      }, wss = Ae([F(0, Ni)], wss), Cn(KB, wss, 1, 1);
    }
  });
function fLk(t) {
  return t?.sourceModel !== void 0 && t.targetModel !== void 0;
}
function gLk(t) {
  switch (t) {
    case "auto_switch":
      return Nk.AUTO_SWITCH;
    case "hard_block":
      return Nk.HARD_BLOCK;
    case "slow_pool":
      return Nk.SLOW_POOL;
  }
}
function vLk(t) {
  switch (t) {
    case Nk.AUTO_SWITCH:
      return "auto_switch";
    case Nk.HARD_BLOCK:
      return "hard_block";
    case Nk.SLOW_POOL:
      return "slow_pool";
    default:
      return;
  }
}