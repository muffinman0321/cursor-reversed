var Kph,
  tko,
  Yph,
  Xph,
  Zq,
  Zph,
  kZ = W({
    "backgroundWorkRegistry.js"() {
      "use strict";

      I(), _Z(), Ct(), we(), Mn(), nt(), Yy(), Kph = ["id", "kind", "composerId", "title", "startTimeMs", "subagentComposerId", "toolCallId"], tko = class tZm extends Ee {
        constructor(t = tZm.defaultMaxSettledTerminalShellIdsPerConversation) {
          super(), this.maxSettledTerminalShellIdsPerConversation = t, this.shellWorkById = new Map(), this.subagentWorkById = new Map(), this.hostMirroredSessions = new Set(), this.hostCompletionDeliveryOwners = new Map(), this.pendingToolCallIdsByShellId = new Map(), this.hostOwnedWorkIds = new Map(), this.hostSnapshotWorkIds = new Map(), this.wakeups = new coh(), this.settledTerminalShellIdsByConversation = new Map(), this.mutedComposerIds = new Set(), this.subagentKillers = [], this._onDidEnqueueCompletion = this._register(new be()), this.onDidEnqueueCompletion = this._onDidEnqueueCompletion.event, this._onDidSettleCompletion = this._register(new be()), this.onDidSettleCompletion = this._onDidSettleCompletion.event, this.backgroundWorkItems = this._register(new vv([])), this.pendingCompletionsRevision = this._register(new vv(0)), this.unsettledCompletionCount = this._register(new vv(0));
        }
        _rememberSettledTerminalShell(t, n) {
          const i = zph(n);
          if (i === void 0) return;
          let r = this.settledTerminalShellIdsByConversation.get(t);
          for (r === void 0 && (r = new Set(), this.settledTerminalShellIdsByConversation.set(t, r)), r.add(i); r.size > this.maxSettledTerminalShellIdsPerConversation;) {
            const s = r.values().next().value;
            if (s === void 0) break;
            r.delete(s);
          }
        }
        _bumpPendingCompletionsRevision() {
          this.pendingCompletionsRevision.change(this.pendingCompletionsRevision.value + 1);
        }
        _syncUnsettledCompletionCount() {
          const t = this.wakeups.getUnsettledCount();
          t !== this.unsettledCompletionCount.value && this.unsettledCompletionCount.change(t);
        }
        _publish() {
          const t = [...this.subagentWorkById.values(), ...this.shellWorkById.values()],
            n = this.backgroundWorkItems.value;
          n.length === t.length && n.every((i, r) => Ea_(i, t[r])) || this.backgroundWorkItems.change(t);
        }
        getComposerBackgroundWork(t) {
          return this.backgroundWorkItems.value.filter(n => n.composerId === t);
        }
        enqueue(t) {
          if (this.mutedComposerIds.has(t.conversationId)) return;
          const n = zph(t.id);
          if (qph(t) && n !== void 0 && this.settledTerminalShellIdsByConversation.get(t.conversationId)?.has(n)) return;
          const i = this.wakeups.getRevision();
          this.wakeups.enqueue(t), this.wakeups.getRevision() !== i && (this._syncUnsettledCompletionCount(), this._bumpPendingCompletionsRevision(), this._onDidEnqueueCompletion.fire({
            composerId: t.conversationId
          }));
        }
        setHostSessionMirrorActive(t, n) {
          if (n) {
            this.hostMirroredSessions.add(t);
            return;
          }
          this.hostMirroredSessions.delete(t);
          for (const [i, r] of this.pendingToolCallIdsByShellId) r.composerId === t && this.pendingToolCallIdsByShellId.delete(i);
          for (const [i, r] of this.hostSnapshotWorkIds) r === t && this.hostSnapshotWorkIds.delete(i);
        }
        isHostSessionMirrorActive(t) {
          return this.hostMirroredSessions.has(t);
        }
        acquireHostCompletionDelivery(t) {
          const n = Symbol(t);
          return this.hostCompletionDeliveryOwners.set(t, n), en(() => {
            this.hostCompletionDeliveryOwners.get(t) === n && this.hostCompletionDeliveryOwners.delete(t);
          });
        }
        pull(t) {
          const n = this.wakeups.getRevision(),
            i = this.wakeups.pull(t);
          return this._syncUnsettledCompletionCount(), this.wakeups.getRevision() !== n && this._bumpPendingCompletionsRevision(), i;
        }
        ack(t) {
          const n = this.wakeups.ack(t);
          this._syncUnsettledCompletionCount();
          for (const i of n) qph(i) && this._rememberSettledTerminalShell(i.conversationId, i.id), this._onDidSettleCompletion.fire({
            conversationId: i.conversationId,
            taskId: i.id,
            ...(i.payload.toolCallId ? {
              toolCallId: i.payload.toolCallId
            } : {})
          });
        }
        nack(t, n) {
          const i = this.wakeups.getRevision();
          this.wakeups.nack(t, n), this._syncUnsettledCompletionCount(), this.wakeups.getRevision() !== i && this._bumpPendingCompletionsRevision();
        }
        suppress(t, n) {
          const i = this.wakeups.getRevision();
          this.wakeups.suppress(t, n), this._syncUnsettledCompletionCount(), this.wakeups.getRevision() !== i && this._bumpPendingCompletionsRevision(), this._onDidSettleCompletion.fire({
            conversationId: t,
            taskId: n
          });
        }
        enqueueCompletion(t) {
          t.kind === "shell" && this.hostCompletionDeliveryOwners.has(t.composerId) || this.enqueue({
            conversationId: t.composerId,
            id: t.taskId,
            payload: t,
            source: t.kind
          });
        }
        markAwaitedCompletion(t, n) {
          this.suppress(t, n);
        }
        unmarkAwaitedCompletion(t, n) {
          this.wakeups.unsuppress(t, n);
        }
        clearComposerCompletionState(t) {
          const n = this.wakeups.getRevision();
          this.wakeups.clear(t), this.settledTerminalShellIdsByConversation.delete(t), this._syncUnsettledCompletionCount(), this.wakeups.getRevision() !== n && this._bumpPendingCompletionsRevision();
        }
        muteComposerCompletions(t) {
          this.mutedComposerIds.add(t), this.clearComposerCompletionState(t);
        }
        unmuteComposerCompletions(t) {
          this.mutedComposerIds.delete(t);
        }
        hasPendingCompletions(t) {
          return this.wakeups.hasPending(t);
        }
        drainCompletions(t) {
          const n = this.pull(t);
          return this.ack(n.map(i => i.id)), n.map(i => i.payload);
        }
        replaceShellWorkSnapshot(t) {
          const n = new Map();
          for (const [i, r] of this.shellWorkById) this.hostMirroredSessions.has(r.composerId) && n.set(i, r);
          this.shellWorkById.clear();
          for (const [i, r] of n) this.shellWorkById.set(i, r);
          for (const i of t) i.kind === "shell" && (this.hostMirroredSessions.has(i.composerId) || this.shellWorkById.set(i.id, i));
          this._publish();
        }
        replaceSessionBackgroundWork(t, n, i) {
          const r = new Set(i.map(s => s.id));
          for (const s of n) r.has(s) || (this.shellWorkById.delete(s), this.subagentWorkById.delete(s), this.pendingToolCallIdsByShellId.delete(s), this.hostOwnedWorkIds.get(s) === t && this.hostOwnedWorkIds.delete(s), this.hostSnapshotWorkIds.get(s) === t && this.hostSnapshotWorkIds.delete(s));
          for (const s of i) {
            this.hostOwnedWorkIds.set(s.id, t), this.hostSnapshotWorkIds.set(s.id, t);
            const o = this.pendingToolCallIdsByShellId.get(s.id),
              a = o?.composerId === s.composerId ? o : void 0;
            a && this.pendingToolCallIdsByShellId.delete(s.id);
            const c = !s.toolCallId && a?.toolCallId ? {
              ...s,
              toolCallId: a.toolCallId
            } : s;
            c.kind === "shell" ? this.shellWorkById.set(c.id, this._mergeLocalExtras(c, this.shellWorkById.get(c.id))) : c.kind === "subagent" && this.subagentWorkById.set(c.id, this._mergeLocalExtras(c, this.subagentWorkById.get(c.id)));
          }
          this._publish();
        }
        _mergeLocalExtras(t, n) {
          return !n?.toolCallId || t.toolCallId ? t : {
            ...t,
            toolCallId: n.toolCallId
          };
        }
        _resolveMirroredShellOwner(t, n) {
          if (this.hostMirroredSessions.has(n)) return n;
          const i = this.shellWorkById.get(t);
          if (i && this.hostMirroredSessions.has(i.composerId)) return i.composerId;
          const r = this.hostOwnedWorkIds.get(t);
          if (r && this.hostMirroredSessions.has(r)) return r;
          const s = this.subagentWorkById.get(n)?.composerId ?? this.hostOwnedWorkIds.get(n);
          if (s && this.hostMirroredSessions.has(s)) return s;
        }
        upsertShellWork(t) {
          if (t.kind !== "shell") return;
          const n = this.shellWorkById.get(t.id),
            i = this._resolveMirroredShellOwner(t.id, t.composerId);
          if (i !== void 0) {
            t.toolCallId && this.annotateShellWorkToolCallId(t.id, i, t.toolCallId);
            return;
          }
          this.shellWorkById.set(t.id, this._mergeLocalExtras(t, n)), this._publish();
        }
        annotateShellWorkToolCallId(t, n, i) {
          const r = i.trim();
          if (!r) return;
          const s = this.shellWorkById.get(t);
          if (s) {
            if (!this.hostMirroredSessions.has(s.composerId) || s.toolCallId === r) return;
            this.shellWorkById.set(t, {
              ...s,
              toolCallId: r
            }), this._publish();
            return;
          }
          this.hostMirroredSessions.has(n) && this.pendingToolCallIdsByShellId.set(t, {
            composerId: n,
            toolCallId: r
          });
        }
        clearShellWork(t) {
          const n = this.shellWorkById.get(t),
            i = this.hostOwnedWorkIds.get(t),
            r = this.pendingToolCallIdsByShellId.get(t);
          n !== void 0 && this.hostMirroredSessions.has(n.composerId) || i !== void 0 && this.hostMirroredSessions.has(i) || r !== void 0 && this.hostMirroredSessions.has(r.composerId) || this.pendingToolCallIdsByShellId.delete(t), this.shellWorkById.delete(t) && this._publish();
        }
        async openBackgroundShell(t) {
          return this.shellOpener?.(t) ?? !1;
        }
        upsertSubagentWork(t) {
          if (t.kind !== "subagent") return;
          this.hostMirroredSessions.has(t.composerId) && this.hostOwnedWorkIds.set(t.id, t.composerId);
          const n = this.subagentWorkById.get(t.id);
          n && this.hostMirroredSessions.has(n.composerId) && this.hostOwnedWorkIds.set(t.id, n.composerId), !(this.hostSnapshotWorkIds.has(t.id) && (this.hostMirroredSessions.has(t.composerId) || n !== void 0 && this.hostMirroredSessions.has(n.composerId))) && (this.subagentWorkById.set(t.id, t), this._publish());
        }
        clearSubagentWork(t) {
          this.hostSnapshotWorkIds.has(t) || this.subagentWorkById.delete(t) && this._publish();
        }
        async killBackgroundWork(t) {
          switch (t.kind) {
            case "shell":
              {
                const n = await this.shellKiller?.(t.id);
                return n && this.clearShellWork(t.id), n ?? !1;
              }
            case "subagent":
              {
                for (const n of this.subagentKillers.slice().reverse()) if (await n.killer(t.id)) return this.clearSubagentWork(t.id), !0;
                return !1;
              }
            default:
              return Ia_(t.kind);
          }
        }
        registerShellKiller(t) {
          return this.shellKiller = t, en(() => {
            this.shellKiller === t && (this.shellKiller = void 0);
          });
        }
        registerShellOpener(t) {
          return this.shellOpener = t, en(() => {
            this.shellOpener === t && (this.shellOpener = void 0);
          });
        }
        registerSubagentKiller(t) {
          const n = {
            killer: t
          };
          return this.subagentKillers.push(n), en(() => {
            const i = this.subagentKillers.indexOf(n);
            i !== -1 && this.subagentKillers.splice(i, 1);
          });
        }
      }, tko.defaultMaxSettledTerminalShellIdsPerConversation = 1024, Yph = tko, Xph = new Yph(), Zq = vn("backgroundWorkService"), Zph = class extends Ee {
        constructor(e = Xph) {
          super(), this.store = e, this.onDidEnqueueCompletion = e.onDidEnqueueCompletion, this.onDidSettleCompletion = e.onDidSettleCompletion, this.backgroundWorkItems = e.backgroundWorkItems, this.pendingCompletionsRevision = e.pendingCompletionsRevision, this.unsettledCompletionCount = e.unsettledCompletionCount;
        }
        getComposerBackgroundWork(e) {
          return this.store.getComposerBackgroundWork(e);
        }
        enqueue(e) {
          this.store.enqueue(e);
        }
        pull(e) {
          return this.store.pull(e);
        }
        ack(e) {
          this.store.ack(e);
        }
        nack(e, t) {
          this.store.nack(e, t);
        }
        suppress(e, t) {
          this.store.suppress(e, t);
        }
        enqueueCompletion(e) {
          this.store.enqueueCompletion(e);
        }
        markAwaitedCompletion(e, t) {
          this.store.markAwaitedCompletion(e, t);
        }
        unmarkAwaitedCompletion(e, t) {
          this.store.unmarkAwaitedCompletion(e, t);
        }
        clearComposerCompletionState(e) {
          this.store.clearComposerCompletionState(e);
        }
        muteComposerCompletions(e) {
          this.store.muteComposerCompletions(e);
        }
        unmuteComposerCompletions(e) {
          this.store.unmuteComposerCompletions(e);
        }
        hasPendingCompletions(e) {
          return this.store.hasPendingCompletions(e);
        }
        drainCompletions(e) {
          return this.store.drainCompletions(e);
        }
        replaceShellWorkSnapshot(e) {
          this.store.replaceShellWorkSnapshot(e);
        }
        replaceSessionBackgroundWork(e, t, n) {
          this.store.replaceSessionBackgroundWork(e, t, n);
        }
        setHostSessionMirrorActive(e, t) {
          this.store.setHostSessionMirrorActive(e, t);
        }
        isHostSessionMirrorActive(e) {
          return this.store.isHostSessionMirrorActive(e);
        }
        acquireHostCompletionDelivery(e) {
          return this.store.acquireHostCompletionDelivery(e);
        }
        upsertShellWork(e) {
          this.store.upsertShellWork(e);
        }
        annotateShellWorkToolCallId(e, t, n) {
          this.store.annotateShellWorkToolCallId(e, t, n);
        }
        clearShellWork(e) {
          this.store.clearShellWork(e);
        }
        async openBackgroundShell(e) {
          return this.store.openBackgroundShell(e);
        }
        upsertSubagentWork(e) {
          this.store.upsertSubagentWork(e);
        }
        clearSubagentWork(e) {
          this.store.clearSubagentWork(e);
        }
        async killBackgroundWork(e) {
          return this.store.killBackgroundWork(e);
        }
        registerShellKiller(e) {
          return this.store.registerShellKiller(e);
        }
        registerShellOpener(e) {
          return this.store.registerShellOpener(e);
        }
        registerSubagentKiller(e) {
          return this.store.registerSubagentKiller(e);
        }
      }, un(Zq, Zph, 1);
    }
  }),
  vqt,
  Qph,
  Jph,
  emh,
  IBn = W({
    "transcriptVisibilityService.js"() {
      "use strict";

      I(), we(), Ct(), Mn(), nt(), vqt = vn("transcriptVisibilityService"), Qph = class extends Ee {
        constructor() {
          super(...arguments), this.refCounts = new Map(), this.windowRefCounts = new Map(), this._onDidHideTranscript = this._register(new be()), this.onDidHideTranscript = this._onDidHideTranscript.event;
        }
        register(e, t) {
          if (this.refCounts.set(e, (this.refCounts.get(e) ?? 0) + 1), t !== void 0) {
            const i = this.windowRefCounts.get(e) ?? new Map();
            i.set(t, (i.get(t) ?? 0) + 1), this.windowRefCounts.set(e, i);
          }
          let n = !1;
          return en(() => {
            if (n) return;
            n = !0, t !== void 0 && this.releaseWindow(e, t);
            const i = this.refCounts.get(e);
            i !== void 0 && (i <= 1 ? (this.refCounts.delete(e), this._onDidHideTranscript.fire(e)) : this.refCounts.set(e, i - 1));
          });
        }
        isVisible(e) {
          return this.refCounts.has(e);
        }
        windowIds(e) {
          return [...(this.windowRefCounts.get(e)?.keys() ?? [])];
        }
        releaseWindow(e, t) {
          const n = this.windowRefCounts.get(e),
            i = n?.get(t);
          if (!(n === void 0 || i === void 0)) {
            if (i > 1) {
              n.set(t, i - 1);
              return;
            }
            n.delete(t), n.size === 0 && this.windowRefCounts.delete(e);
          }
        }
      }, Jph = new Qph(), emh = class {
        constructor(e = Jph) {
          this.store = e;
        }
        registerVisibleTranscript(e, t) {
          return this.store.register(e, t);
        }
        isTranscriptVisible(e) {
          return this.store.isVisible(e);
        }
        getTranscriptWindowIds(e) {
          return this.store.windowIds(e);
        }
        get onDidHideTranscript() {
          return this.store.onDidHideTranscript;
        }
      }, un(vqt, emh, 1);
    }
  }),
  tmh,
  nmh,
  imh,
  rmh,
  sNe,
  Hbe,
  oNe = W({
    "constants.js"() {
      "use strict";

      I(), tmh = "workbench.view.extension.backgroundAgent", nmh = "workbench.view.backgroundAgent.content", imh = "workbench.action.backgroundComposer.openWindowIdForBc", rmh = "workbench.action.backgroundComposer.updateWindowControls", sNe = "New Cloud Agent", Hbe = "fake-composer-placeholder-bc-id";
    }
  });
async function smh(e, t) {
  if (e === void 0 || e.length === 0) return;
  const n = await t(e);
  if (n === void 0) return;
  const i = new TextDecoder().decode(n).trim();
  return i.length > 0 ? i : void 0;
}
var omh = W({
  "cloudAgentNameBlob.js"() {
    "use strict";

    I();
  }
});
function amh(e) {
  return `${e}:cloudAgent:metadata`;
}
function cmh(e) {
  if (!e) return;
  const t = Vho.fromBinary(qXe.dec(e));
  if (t.version === nko) return t;
}
var nko,
  lmh = W({
    "cloudAgentPersistedMetadata.js"() {
      "use strict";

      I(), Rp(), yi(), nko = qho.PERSISTED_METADATA_VERSION_1;
    }
  });
function iko(e) {
  if (e === Hbe) throw new Error(`Cannot use FAKE_COMPOSER_ID (${Hbe}) for cloud agent storage operations`);
  return amh(e);
}
var umh,
  B0t,
  dmh,
  dQi,
  _qt = W({
    "cloudAgentStorageService.js"() {
      "use strict";

      I(), E1(), _Ti(), Np(), Il(), Ov(), we(), Rp(), Vn(), oNe(), nt(), Mn(), Yy(), y8(), em(), rl(), omh(), lmh(), umh = class {
        constructor() {
          this.isMetadataLoaded = !1;
        }
        hasLoadedMetadata() {
          return this.isMetadataLoaded;
        }
        getMetadata() {
          return this.metadata;
        }
        setMetadata(e) {
          this.isMetadataLoaded = !0, this.metadata = e;
        }
        setMetadataMissing() {
          this.isMetadataLoaded = !0, this.metadata = void 0;
        }
        setState(e, t) {
          this.currentStateBlobIdHex = e, this.currentState = t;
        }
        getState(e) {
          if (this.currentStateBlobIdHex === e) return this.currentState;
        }
        clear() {
          this.isMetadataLoaded = !1, this.metadata = void 0, this.currentStateBlobIdHex = void 0, this.currentState = void 0;
        }
      }, B0t = vn("cloudAgentStorageService"), dmh = 50, dQi = class extends Ee {
        constructor(e, t, n) {
          super(), this.storageService = e, this.structuredLogService = t, this.composerDataService = n, this.composerBlobStores = new Map(), this.stateCachesByBcId = new Map(), this.metadataProperties = new Map(), this.cloudAgentStateProperties = new Map(), this.metadataLoadPromises = new Map(), this.bcIdToComposerId = new Map(), this.blobWriteQueuesByComposerId = new Map(), this.pendingWritesByComposerId = new Map(), this.releaseGuard = new RTe(), this.deletedAgentChats = new Map();
        }
        getComposerBlobStore(e, t) {
          if (this.deletedAgentChats.get(e) !== t) if (!this.bcIdToComposerId.has(e)) this.bcIdToComposerId.set(e, t);else {
            const i = this.bcIdToComposerId.get(e);
            i !== t && this.structuredLogService.debug("background_composer", "bcId has multiple composerIds", {
              bcId: e,
              existingComposerId: i,
              composerId: t
            });
          }
          let n = this.composerBlobStores.get(t);
          return n === void 0 && (n = new AN(this.storageService, t), this.composerBlobStores.set(t, n)), n;
        }
        getStateCache(e) {
          let t = this.stateCachesByBcId.get(e);
          return t === void 0 && (t = new umh(), this.stateCachesByBcId.set(e, t)), t;
        }
        async getMetadataIfExists(e) {
          const t = this.getStateCache(e);
          if (t.hasLoadedMetadata()) return t.getMetadata();
          const n = this.metadataLoadPromises.get(e);
          if (n) return n;
          const i = this.loadMetadataFromDisk(e).finally(() => {
            this.metadataLoadPromises.delete(e);
          });
          return this.metadataLoadPromises.set(e, i), i;
        }
        async loadMetadataFromDisk(e) {
          const t = this.releaseGuard.capture(e),
            n = iko(e),
            i = await this.storageService.cursorDiskKVGet(n),
            r = cmh(i);
          if (t.isCurrent()) {
            const s = this.getStateCache(e);
            r === void 0 ? s.setMetadataMissing() : s.setMetadata(r);
          }
          return r;
        }
        async getMetadata(e) {
          const t = await this.getMetadataIfExists(e);
          if (t === void 0) throw new Error(`Metadata not found for bcId: ${e}`);
          return t;
        }
        async setMetadata(e, t) {
          const n = this.releaseGuard.capture(e),
            i = iko(e);
          await this.storageService.cursorDiskKVSet(i, qXe.enc(t.toBinary())), n.isCurrent() && this.getStateCache(e).setMetadata(t);
        }
        async getMetadataAsync(e) {
          return this.getMetadata(e);
        }
        getMetadataProperty(e) {
          let t = this.metadataProperties.get(e);
          if (!t) {
            t = new vv("not_loaded"), this.metadataProperties.set(e, t);
            const n = t,
              i = this.releaseGuard.capture(e);
            this.getMetadataIfExists(e).then(r => {
              r && i.isCurrent() && n.change(r);
            });
          }
          return t;
        }
        async getBlob(e) {
          const {
            bcId: t,
            composerId: n,
            blobId: i
          } = e;
          return await this.getComposerBlobStore(t, n).getBlob(Vh(), i);
        }
        async storePreFetchedBlobs(e) {
          const {
            bcId: t,
            composerId: n,
            blobs: i
          } = e;
          if (i.length === 0) return;
          const r = this.getComposerBlobStore(t, n),
            s = this.getBlobWriteQueue(n),
            o = Vh();
          await s.enqueueList(i, async a => {
            await r.setBlob(o, a.id, a.value);
          });
        }
        getBlobWriteQueue(e) {
          let t = this.blobWriteQueuesByComposerId.get(e);
          return t || (t = new QKd({
            max: dmh
          }), this.blobWriteQueuesByComposerId.set(e, t)), t;
        }
        getPendingWrites(e) {
          let t = this.pendingWritesByComposerId.get(e);
          return t || (t = new Set(), this.pendingWritesByComposerId.set(e, t)), t;
        }
        enqueueSetBlobs(e) {
          const {
            bcId: t,
            composerId: n,
            blobs: i
          } = e;
          if (i.length === 0) return;
          const r = this.getComposerBlobStore(t, n),
            s = this.getBlobWriteQueue(n),
            o = this.getPendingWrites(n),
            a = Vh();
          for (const c of i) {
            const l = s.enqueue(async () => {
              await r.setBlob(a, c.id, c.value);
            }).catch(u => {
              this.structuredLogService.error("background_composer", "Error in enqueueSetBlobs", u, {
                bcId: t,
                composerId: n
              });
            }).finally(() => {
              o.delete(l);
            });
            o.add(l);
          }
        }
        async waitForPendingWrites(e) {
          const {
              composerId: t
            } = e,
            n = this.pendingWritesByComposerId.get(t);
          !n || n.size === 0 || (await Promise.all(n));
        }
        async getCloudAgentStateFromDiskOrCache(e, t) {
          const {
              bcId: n,
              composerId: i
            } = e,
            r = this.releaseGuard.capture(n),
            s = av(t),
            o = this.getStateCache(n).getState(s);
          if (o !== void 0) return o;
          const a = await this.getBlob({
            bcId: n,
            composerId: i,
            blobId: t
          });
          if (a === void 0) throw new Error(`Cloud agent state blob not found for bcId: ${n}, composerId: ${i}`);
          const c = BLe.fromBinary(a);
          return r.isCurrent() && this.getStateCache(n).setState(s, c), c;
        }
        async getPRUrlFromState(e, t) {
          const {
            bcId: n,
            composerId: i
          } = e;
          if (!t.prUrl) return;
          const r = t.prUrl;
          if (!r) return;
          const s = await this.getBlob({
            bcId: n,
            composerId: i,
            blobId: r
          });
          if (s) return new TextDecoder().decode(s);
        }
        async getAgentNameFromState(e, t) {
          const {
            bcId: n,
            composerId: i
          } = e;
          return smh(t.agentName, r => this.getBlob({
            bcId: n,
            composerId: i,
            blobId: r
          }));
        }
        async getBranchNameFromState(e, t) {
          const {
            bcId: n,
            composerId: i
          } = e;
          if (!t.branchName || t.branchName.length === 0) return;
          const r = await this.getBlob({
            bcId: n,
            composerId: i,
            blobId: t.branchName
          });
          if (r) return new TextDecoder().decode(r);
        }
        getNumTurnsFromState(e) {
          return e.conversationState ? e.conversationState.turns.length : 0;
        }
        async getDerivedPropertiesFromState(e, t) {
          const [n, i, r] = await Promise.all([this.getPRUrlFromState(e, t), this.getAgentNameFromState(e, t), this.getBranchNameFromState(e, t)]),
            s = this.getNumTurnsFromState(t),
            o = t.baseBranch,
            a = t.originalRequestStartUnixMs ? new Date(Number(t.originalRequestStartUnixMs)) : void 0,
            c = t.initialSource;
          return {
            prUrl: n,
            numTurns: s,
            agentName: i,
            branchName: r,
            baseBranch: o,
            originalRequestStartTime: a,
            initialSource: c
          };
        }
        getCloudAgentStateProperty(e) {
          const {
            bcId: t,
            composerId: n
          } = e;
          let i = this.cloudAgentStateProperties.get(t);
          if (!i) {
            i = new vv("not_loaded"), this.cloudAgentStateProperties.set(t, i);
            const r = i,
              s = this.releaseGuard.capture(t);
            this.getMetadataIfExists(t).then(async o => {
              if (!o?.cloudAgentStateBlobId || !s.isCurrent()) return;
              const a = await this.getCloudAgentStateFromDiskOrCache({
                  bcId: t,
                  composerId: n
                }, o.cloudAgentStateBlobId),
                c = await this.getDerivedPropertiesFromState({
                  bcId: t,
                  composerId: n
                }, a);
              s.isCurrent() && r.change(c);
            });
          }
          return i;
        }
        async getCloudAgentState(e) {
          const {
              bcId: t,
              composerId: n
            } = e,
            i = await this.getMetadata(t);
          return {
            value: await this.getCloudAgentStateFromDiskOrCache({
              bcId: t,
              composerId: n
            }, i.cloudAgentStateBlobId),
            metadata: i
          };
        }
        async getConversationStateWithLastInteraction(e) {
          const {
              bcId: t,
              composerId: n
            } = e,
            i = await this.getCloudAgentState({
              bcId: t,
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
        async updateMetadata(e, t) {
          if (this.deletedAgentChats.has(e)) return;
          const n = await this.getMetadataIfExists(e);
          if (this.deletedAgentChats.has(e)) return;
          const i = new Vho({
            cloudAgentStateBlobId: n?.cloudAgentStateBlobId,
            offsetKey: n?.offsetKey,
            workflowStatus: n?.workflowStatus,
            ...t,
            version: nko,
            timestampMs: Date.now()
          });
          await this.setMetadata(e, i), this.metadataProperties.get(e)?.change(i);
        }
        async saveNewCloudAgentState(e) {
          const {
            bcId: t,
            composerId: n,
            blobId: i,
            state: r,
            offsetKey: s
          } = e;
          if (this.deletedAgentChats.get(t) === n) return;
          this.deletedAgentChats.delete(t);
          const o = this.releaseGuard.capture(t),
            a = this.getComposerBlobStore(t, n),
            c = Vh(),
            l = await this.composerDataService.getComposerHandleById(n);
          if (!l) throw new Error(`Composer handle not found for composerId: ${n}`);
          const u = r.toBinary();
          if (await a.setBlob(c, i, u), r.conversationState && l.setData("conversationState", r.conversationState), await this.updateMetadata(t, {
            cloudAgentStateBlobId: i,
            offsetKey: s
          }), o.isCurrent() && this.getStateCache(t).setState(av(i), r), this.cloudAgentStateProperties.has(t)) {
            const h = await this.getDerivedPropertiesFromState({
              bcId: t,
              composerId: n
            }, r);
            this.cloudAgentStateProperties.get(t).change(h);
          }
        }
        async saveNewWorkflowStatus(e, t, n) {
          await this.updateMetadata(e, {
            workflowStatus: t,
            offsetKey: n
          });
        }
        async releaseCloudAgent(e) {
          this.releaseGuard.delete(e), this.stateCachesByBcId.get(e)?.clear(), this.stateCachesByBcId.delete(e), this.metadataLoadPromises.delete(e), this.metadataProperties.get(e)?.dispose(), this.metadataProperties.delete(e), this.cloudAgentStateProperties.get(e)?.dispose(), this.cloudAgentStateProperties.delete(e);
          const t = this.bcIdToComposerId.get(e);
          this.bcIdToComposerId.delete(e), t !== void 0 && (await this.releaseComposer(t));
        }
        async deleteCloudAgentMetadata({
          bcId: e,
          composerId: t
        }) {
          this.deletedAgentChats.set(e, t);
          const n = this.releaseCloudAgent(e);
          await this.storageService.cursorDiskKVSet(iko(e), void 0), await n;
        }
        async releaseComposer(e) {
          const t = this.composerBlobStores.get(e),
            n = this.pendingWritesByComposerId.get(e);
          n !== void 0 && n.size > 0 && (await Promise.all(n)), t !== void 0 && (await t.flush(Vh())), !this.isComposerMapped(e) && (this.composerBlobStores.delete(e), this.blobWriteQueuesByComposerId.delete(e), this.pendingWritesByComposerId.delete(e));
        }
        isComposerMapped(e) {
          for (const t of this.bcIdToComposerId.values()) if (t === e) return !0;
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
          for (const e of this.metadataProperties.values()) e.dispose();
          for (const e of this.cloudAgentStateProperties.values()) e.dispose();
          for (const e of this.stateCachesByBcId.values()) e.clear();
          this.composerBlobStores.clear(), this.stateCachesByBcId.clear(), this.metadataProperties.clear(), this.cloudAgentStateProperties.clear(), this.metadataLoadPromises.clear(), this.bcIdToComposerId.clear(), this.blobWriteQueuesByComposerId.clear(), this.pendingWritesByComposerId.clear(), this.releaseGuard.clear(), this.deletedAgentChats.clear(), super.dispose();
        }
      }, dQi = re([C(0, _n), C(1, Yh), C(2, Qs)], dQi), un(B0t, dQi, 1);
    }
  });
function A7e({
  group: e,
  killSwitch: t,
  isEnterprise: n
}) {
  return e === "treatment" && !t && !n;
}
function xa_(e) {
  return e.isDevOverride || A7e(e);
}
function hmh(e) {
  return e !== void 0 && e !== yw.UNSPECIFIED;
}
function Aa_(e) {
  return hmh(e) && e !== yw.AUTO_SWITCH;
}
function Ra_(e) {
  return e === yw.HARD_BLOCK;
}
function pmh(e) {
  return e === yw.WEEKLY_LIMIT;
}
function hQi(e) {
  return Aa_(e) && !pmh(e);
}
function Ma_(e) {
  return A7e(e) && hQi(e.stage);
}
function Da_(e) {
  return A7e(e) && Ra_(e.stage);
}
function Pa_({
  stage: e,
  isInSlowPool: t,
  isEnterprise: n,
  inRequestLimitBubbleActive: i = !1
}) {
  return (hmh(e) || t) && !pmh(e) && !n && !i;
}
var R7e,
  Hnt = W({
    "limitHitExperimentUtils.js"() {
      "use strict";

      I(), $u(), R7e = "limit_hit_ui_2027_07";
    }
  });
function La_(e) {
  return e.replace(/([A-Z])/g, " $1").replace(/^./, t => t.toUpperCase()).trim();
}
var I8,
  pQi,
  Bte = W({
    "debugNamespaceService.js"() {
      "use strict";

      I(), nt(), we(), Mn(), Xn(), ti(), Ct(), I8 = Zu("devConsoleService"), pQi = class extends Ee {
        constructor(e) {
          super(), this.logService = e, this._onDidRegisterFunction = this._register(new be()), this.onDidRegisterFunction = this._onDidRegisterFunction.event, this.debugFunctions = new Map(), this.registrationStacks = new Map();
        }
        register(e, t) {
          this.debugFunctions.has(e) && this.logService.trace(`[Debug] Function '${e}' already registered, shadowing the previous registration until this one is disposed`);
          const n = (...s) => yr(() => t(...s)),
            i = {
              fn: n
            };
          let r = this.registrationStacks.get(e);
          return r || (r = [], this.registrationStacks.set(e, r)), r.push(i), this.debugFunctions.set(e, n), this._onDidRegisterFunction.fire({
            name: e,
            fn: n
          }), en(() => {
            const s = this.registrationStacks.get(e);
            if (!s) return;
            const o = s.indexOf(i);
            if (o === -1) return;
            const a = o === s.length - 1;
            s.splice(o, 1), s.length === 0 ? (this.registrationStacks.delete(e), this.debugFunctions.delete(e)) : a && this.debugFunctions.set(e, s[s.length - 1].fn);
          });
        }
        getDebugFunctions() {
          return this.debugFunctions;
        }
      }, pQi = re([C(0, Gn)], pQi), un(I8, pQi, 1, 1);
    }
  });
function Na_(e) {
  return e?.sourceModel !== void 0 && e.targetModel !== void 0;
}
function Oa_(e) {
  switch (e) {
    case "auto_switch":
      return yw.AUTO_SWITCH;
    case "hard_block":
      return yw.HARD_BLOCK;
    case "slow_pool":
      return yw.SLOW_POOL;
  }
}
function Fa_(e) {
  switch (e) {
    case yw.AUTO_SWITCH:
      return "auto_switch";
    case yw.HARD_BLOCK:
      return "hard_block";
    case yw.SLOW_POOL:
      return "slow_pool";
    default:
      return;
  }
}