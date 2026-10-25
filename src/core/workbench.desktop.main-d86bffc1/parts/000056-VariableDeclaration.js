var Mos,
  fBt,
  _n,
  TY,
  vBt,
  dwi,
  Dos,
  Zbn,
  Pos,
  Vn = W({
    "storage.js"() {
      "use strict";

      I(), gn(), Ct(), we(), Sx(), Ir(), Sos(), nt(), SC(), Mos = "__$__isNewStorageMarker", fBt = "__$__targetStorageMarker", _n = vn("storageService"), TY = (e => (e[e.NONE = 0] = "NONE", e[e.SHUTDOWN = 1] = "SHUTDOWN", e))(TY || {}), vBt = (e => (e[e.APPLICATION = -1] = "APPLICATION", e[e.PROFILE = 0] = "PROFILE", e[e.WORKSPACE = 1] = "WORKSPACE", e))(vBt || {}), dwi = (e => (e[e.USER = 0] = "USER", e[e.MACHINE = 1] = "MACHINE", e))(dwi || {}), Dos = class LKm extends Ee {
        constructor(t = {
          flushInterval: LKm.DEFAULT_FLUSH_INTERVAL
        }) {
          super(), this._onDidChangeValue = this._register(new _V()), this._onDidChangeTarget = this._register(new _V()), this.onDidChangeTarget = this._onDidChangeTarget.event, this._onWillSaveState = this._register(new be()), this.onWillSaveState = this._onWillSaveState.event, this.runFlushWhenIdle = this._register(new on()), this._workspaceKeyTargets = void 0, this._profileKeyTargets = void 0, this._applicationKeyTargets = void 0, this.onDiskShouldSaveCallbacks = [], this.flushWhenIdleScheduler = this._register(new sc(() => this.doFlushWhenIdle(), t.flushInterval));
        }
        get vscodeService() {
          return this;
        }
        onDidChangeValue(t, n, i) {
          return It.filter(this._onDidChangeValue.event, r => r.scope === t && (n === void 0 || r.key === n), i);
        }
        doFlushWhenIdle() {
          this.runFlushWhenIdle.value = jfe(() => {
            this.shouldFlushWhenIdle() && this.flush(), this.flushWhenIdleScheduler.schedule();
          });
        }
        shouldFlushWhenIdle() {
          return !0;
        }
        stopFlushWhenIdle() {
          Oo([this.runFlushWhenIdle, this.flushWhenIdleScheduler]);
        }
        initialize() {
          return this.initializationPromise || (this.initializationPromise = (async () => {
            Vl("code/willInitStorage");
            try {
              await this.doInitialize();
            } finally {
              Vl("code/didInitStorage");
            }
            this.flushWhenIdleScheduler.schedule();
          })()), this.initializationPromise;
        }
        emitDidChangeValue(t, n) {
          const {
            key: i,
            external: r
          } = n;
          if (i === fBt) {
            switch (t) {
              case -1:
                this._applicationKeyTargets = void 0;
                break;
              case 0:
                this._profileKeyTargets = void 0;
                break;
              case 1:
                this._workspaceKeyTargets = void 0;
                break;
            }
            this._onDidChangeTarget.fire({
              scope: t
            });
          } else this._onDidChangeValue.fire({
            scope: t,
            key: i,
            target: this.getKeyTargets(t)[i],
            external: r
          });
        }
        emitWillSaveState(t) {
          this._onWillSaveState.fire({
            reason: t
          });
        }
        get(t, n, i) {
          return this.getStorage(n)?.get(t, i) ?? i;
        }
        getBoolean(t, n, i) {
          return this.getStorage(n)?.getBoolean(t, i) ?? i;
        }
        getNumber(t, n, i) {
          return this.getStorage(n)?.getNumber(t, i) ?? i;
        }
        getObject(t, n, i) {
          return this.getStorage(n)?.getObject(t, i) ?? i;
        }
        storeAll(t, n) {
          this.withPausedEmitters(() => {
            for (const i of t) this.store(i.key, i.value, i.scope, i.target, n);
          });
        }
        store(t, n, i, r, s = !1) {
          if (wf(n)) {
            this.remove(t, i, s);
            return;
          }
          this.withPausedEmitters(() => {
            this.updateKeyTarget(t, i, r), this.getStorage(i)?.set(t, n, s);
          });
        }
        remove(t, n, i = !1) {
          this.withPausedEmitters(() => {
            this.updateKeyTarget(t, n, void 0), this.getStorage(n)?.delete(t, i);
          });
        }
        withPausedEmitters(t) {
          this._onDidChangeValue.pause(), this._onDidChangeTarget.pause();
          try {
            t();
          } finally {
            this._onDidChangeValue.resume(), this._onDidChangeTarget.resume();
          }
        }
        keys(t, n) {
          const i = [],
            r = this.getKeyTargets(t);
          for (const s of Object.keys(r)) r[s] === n && i.push(s);
          return i;
        }
        updateKeyTarget(t, n, i, r = !1) {
          const s = this.getKeyTargets(n);
          typeof i == "number" ? s[t] !== i && (s[t] = i, this.getStorage(n)?.set(fBt, JSON.stringify(s), r)) : typeof s[t] == "number" && (delete s[t], this.getStorage(n)?.set(fBt, JSON.stringify(s), r));
        }
        get workspaceKeyTargets() {
          return this._workspaceKeyTargets || (this._workspaceKeyTargets = this.loadKeyTargets(1)), this._workspaceKeyTargets;
        }
        get profileKeyTargets() {
          return this._profileKeyTargets || (this._profileKeyTargets = this.loadKeyTargets(0)), this._profileKeyTargets;
        }
        get applicationKeyTargets() {
          return this._applicationKeyTargets || (this._applicationKeyTargets = this.loadKeyTargets(-1)), this._applicationKeyTargets;
        }
        getKeyTargets(t) {
          switch (t) {
            case -1:
              return this.applicationKeyTargets;
            case 0:
              return this.profileKeyTargets;
            default:
              return this.workspaceKeyTargets;
          }
        }
        loadKeyTargets(t) {
          const n = this.getStorage(t);
          return n ? jjc(n) : Object.create(null);
        }
        isNew(t) {
          return this.getBoolean(Mos, t) === !0;
        }
        async collectionBulkInsert(t, n) {
          return this.getStorage(-1)?.collectionBulkInsert(t, n);
        }
        async collectionUpsertIfPreferred(t, n) {
          return this.getStorage(-1)?.collectionUpsertIfPreferred(t, n) ?? {
            applied: 0,
            rejected: n.map(i => i.pk)
          };
        }
        async collectionDeleteMany(t, n) {
          return this.getStorage(-1)?.collectionDeleteMany(t, n);
        }
        async collectionQuery(t, n) {
          return this.getStorage(-1)?.collectionQuery(t, n) ?? [];
        }
        async cursorDiskKVGet(t, n) {
          return this.getStorage(-1)?.cursorDiskKVGet(t, n);
        }
        async cursorDiskKVGetWithLogs(t) {
          return (await this.getStorage(-1)?.cursorDiskKVGetWithLogs(t)) ?? {
            result: void 0,
            logs: [`[storage] StorageService.cursorDiskKVGetWithLogs: ${t} undefined storage`]
          };
        }
        async cursorDiskKVGetBatch(t) {
          return (await this.getStorage(-1)?.cursorDiskKVGetBatch(t)) ?? [];
        }
        async cursorDiskKVSet(t, n) {
          return this.getStorage(-1)?.cursorDiskKVSet(t, n);
        }
        async cursorDiskKVSetIfAbsent(t, n) {
          return this.getStorage(-1)?.cursorDiskKVSetIfAbsent(t, n) ?? !1;
        }
        async cursorDiskKVReplaceIfEquals(t, n, i) {
          return this.getStorage(-1)?.cursorDiskKVReplaceIfEquals(t, n, i) ?? !1;
        }
        async cursorDiskKVSetBinary(t, n) {
          return this.getStorage(-1)?.cursorDiskKVSetBinary(t, n);
        }
        async cursorDiskKVSetBinaryBatch(t) {
          return this.getStorage(-1)?.cursorDiskKVSetBinaryBatch(t);
        }
        async cursorDiskKVSetBatch(t, n) {
          return (await this.getStorage(-1)?.cursorDiskKVSetBatch(t, n)) ?? !1;
        }
        async cursorDiskKVGetBinary(t) {
          return this.getStorage(-1)?.cursorDiskKVGetBinary(t);
        }
        async cursorDiskKVDelete(t, n) {
          return this.getStorage(-1)?.cursorDiskKVDelete(t, n);
        }
        async cursorDiskKVClearPrefix(t) {
          return this.getStorage(-1)?.cursorDiskKVClearPrefix(t);
        }
        async cursorDiskKVGetPrefix(t) {
          return this.getStorage(-1)?.cursorDiskKVGetPrefix(t) ?? [];
        }
        async cursorDiskKVGetPrefixKeys(t) {
          return this.getStorage(-1)?.cursorDiskKVGetPrefixKeys(t) ?? [];
        }
        async cursorDiskKVGetPrefixBinary(t) {
          return this.getStorage(-1)?.cursorDiskKVGetPrefixBinary(t) ?? [];
        }
        cursorDiskKVOnShouldSave(t) {
          return this.onDiskShouldSaveCallbacks.push(t), {
            dispose: () => {
              this.onDiskShouldSaveCallbacks = this.onDiskShouldSaveCallbacks.filter(n => n !== t);
            }
          };
        }
        async flushStorage(t) {
          await this.getStorage(t)?.flush(0);
        }
        async flush(t = 0) {
          this._onWillSaveState.fire({
            reason: t
          });
          const n = this.getStorage(-1),
            i = this.getStorage(0),
            r = this.getStorage(1);
          switch (t) {
            case 0:
              for (const s of this.onDiskShouldSaveCallbacks) try {
                s(t).catch(console.error);
              } catch {}
              await Lm.settled([n?.whenFlushed() ?? Promise.resolve(), i?.whenFlushed() ?? Promise.resolve(), r?.whenFlushed() ?? Promise.resolve()]);
              break;
            case 1:
              for (const s of this.onDiskShouldSaveCallbacks) try {
                await s(t);
              } catch (o) {
                console.error(o);
              }
              await Lm.settled([n?.flush(0) ?? Promise.resolve(), i?.flush(0) ?? Promise.resolve(), r?.flush(0) ?? Promise.resolve()]);
              break;
          }
        }
        async log() {
          const t = this.getStorage(-1)?.items ?? new Map(),
            n = this.getStorage(0)?.items ?? new Map(),
            i = this.getStorage(1)?.items ?? new Map();
          return Vjc(t, n, i, this.getLogDetails(-1) ?? "", this.getLogDetails(0) ?? "", this.getLogDetails(1) ?? "");
        }
        async optimize(t, n) {
          return await this.flush(), this.getStorage(t)?.optimize(n);
        }
        async getStorageStats(t) {
          return this.getStorage(t)?.getStorageStats();
        }
        async getVacuumState(t) {
          return this.getStorage(t)?.getVacuumState();
        }
        async getStorageSizeBreakdown(t, n) {
          return this.getStorage(t)?.getStorageSizeBreakdown(n);
        }
        async cancelStorageSizeBreakdown(t) {
          await this.getStorage(t)?.cancelStorageSizeBreakdown();
        }
        async switch(t, n) {
          return this.emitWillSaveState(0), AYe(t) ? this.switchToProfile(t, n) : this.switchToWorkspace(t, n);
        }
        canSwitchProfile(t, n) {
          return !(t.id === n.id || Xbn(n) && Xbn(t));
        }
        switchData(t, n, i) {
          this.withPausedEmitters(() => {
            const r = new Set();
            for (const [s, o] of t) r.add(s), n.get(s) !== o && this.emitDidChangeValue(i, {
              key: s,
              external: !0
            });
            for (const [s] of n.items) r.has(s) || this.emitDidChangeValue(i, {
              key: s,
              external: !0
            });
          });
        }
      }, Dos.DEFAULT_FLUSH_INTERVAL = 60 * 1e3, Zbn = Dos, Pos = class extends Zbn {
        constructor() {
          super(), this.applicationStorage = this._register(new O9e(new qbn(), {
            hint: lBt.STORAGE_IN_MEMORY
          })), this.profileStorage = this._register(new O9e(new qbn(), {
            hint: lBt.STORAGE_IN_MEMORY
          })), this.workspaceStorage = this._register(new O9e(new qbn(), {
            hint: lBt.STORAGE_IN_MEMORY
          })), this._register(this.workspaceStorage.onDidChangeStorage(e => this.emitDidChangeValue(1, e))), this._register(this.profileStorage.onDidChangeStorage(e => this.emitDidChangeValue(0, e))), this._register(this.applicationStorage.onDidChangeStorage(e => this.emitDidChangeValue(-1, e)));
        }
        getStorage(e) {
          switch (e) {
            case -1:
              return this.applicationStorage;
            case 0:
              return this.profileStorage;
            default:
              return this.workspaceStorage;
          }
        }
        getLogDetails(e) {
          switch (e) {
            case -1:
              return "inMemory (application)";
            case 0:
              return "inMemory (profile)";
            default:
              return "inMemory (workspace)";
          }
        }
        async doInitialize() {}
        async switchToProfile() {}
        async switchToWorkspace() {}
        shouldFlushWhenIdle() {
          return !1;
        }
        hasScope(e) {
          return !1;
        }
      };
    }
  }),
  Qbn,
  qjc,
  jHg = W({
    "tooltipPipelines.js"() {
      "use strict";

      I(), qn(), Qbn = Di ? "\u2318" : "Ctrl", qjc = [{
        name: "terminal.cmdk",
        showOn: {
          sequences: [{
            events: [["*", "terminal.show", "terminal.focus", "terminal.type"], ["*", "chat.open", "chat.input.focus", "chat.insert_selection.terminal.empty"], ["*", "chat.type", "chat.paste", "_"], "chat.submit", ["*", "!", "chat.submit", "editor.paste", "_"], "chat.copy.codeblock", ["*", "!", "chat.submit", "editor.type", "editor.paste", "_"], ["*", "terminal.type", "_"], "terminal.paste"],
            timeout_ms: 12e4
          }],
          gracePeriod_ms: 720 * 60 * 6e4
        },
        popup: {
          header: `Generate Terminal Command (${Qbn} + K)`,
          subheader: `You can use ${Qbn} + K to generate commands directly inside the terminal`,
          location: "terminal"
        },
        disableOn: {
          sequences: [{
            events: ["terminal.cmdk.submit"],
            timeout_ms: 1 / 0
          }],
          gracePeriod_ms: 720 * 60 * 6e4
        }
      }, {
        name: "editor.cmdk",
        showOn: {
          sequences: [{
            events: ["editor.copy", ["*", "chat.open", "chat.input.focus", "chat.insert_selection.editor.empty"], ["*", "chat.type", "_"], ["*", "chat.paste"], ["*", "chat.type", "_"], "chat.submit", ["*", "!", "chat.submit", "editor.paste", "_"], "chat.copy.codeblock", ["*", "!", "chat.submit", "terminal.paste", "terminal.type", "_"], ["*", "editor.type", "_"], "editor.paste"],
            timeout_ms: 12e4
          }, {
            events: ["chat.open", "chat.insert_selection.editor.non_empty", ["*", "_", "chat.input.focus"], ["*", "chat.type", "_"], "chat.submit", ["*", "!", "chat.submit", "terminal.paste", "_"], "chat.copy.codeblock", ["*", "!", "chat.submit", "terminal.paste", "terminal.type", "_"], ["*", "editor.type", "_"], "editor.paste"],
            timeout_ms: 12e4
          }],
          gracePeriod_ms: 720 * 60 * 6e4
        },
        popup: {
          header: `Edit Code (${Qbn} + K)`,
          subheader: `You can select code and edit it in your editor using ${Qbn} + K`,
          location: "editor"
        },
        disableOn: {
          sequences: [{
            events: ["editor.cmdk.submit"],
            timeout_ms: 1 / 0
          }],
          gracePeriod_ms: 720 * 60 * 6e4
        }
      }];
    }
  }),
  hwi,
  Los,
  zjc,
  Kjc,
  Yjc,
  Nos,
  IMe,
  lft,
  Xjc,
  Jbn,
  EY,
  pwi,
  lse = W({
    "tooltipService.js"() {
      "use strict";

      I(), Mn(), nt(), we(), Vn(), jHg(), t_(), wi(), xo(), ni(), hwi = "tooltipServicePipelines", Los = "lastShownTooltipTime", zjc = 14400 * 1e3, Kjc = 336 * 60 * 60 * 1e3, Yjc = 3600 * 1e3, Nos = !1, IMe = !1, lft = !1, Xjc = !1, Jbn = [], EY = vn("tooltipService"), pwi = class extends Ee {
        constructor(e, t) {
          super(), this._storageService = e, this._commandService = t, this._sequenceConfigToSequenceHashMap = new Map(), this._initializedState = !1, this._numActivePromises = 0, this._pipelineConfigs = qjc, this._loadEventPipelineStates();
        }
        _initializeEmptyStates() {
          const e = {
            state: []
          };
          this._pipelineConfigs.forEach(t => {
            e.state.push({
              name: t.name,
              disableStatus: void 0,
              createdAt: Date.now()
            });
          }), this.pipelinesState_persistent = e, this._initializeEmptySequenceState();
        }
        _initializeEmptySequenceState() {
          const e = {
            sequences: []
          };
          this._pipelineConfigs.forEach(t => {
            t.showOn.sequences.forEach(n => {
              e.sequences.push({
                activeEventIndices: [],
                sequenceHash: this._getSequenceConfigHash(n)
              });
            }), t.disableOn.sequences.forEach(n => {
              e.sequences.push({
                activeEventIndices: [],
                sequenceHash: this._getSequenceConfigHash(n)
              });
            });
          }), this._sequenceStates_nonPersistent = e;
        }
        _getSavedEventPipelineStateByName(e) {
          if (lft) return;
          const t = this._storageService.get(hwi, -1);
          if (!t || t === "") {
            IMe && console.log("[Tooltip][Initializing Empty Pipeline State]"), this._initializeEmptyStates();
            return;
          }
          return JSON.parse(t).state.find(r => r.name === e);
        }
        _updatePipelineStateIfDisabledInBackgroundIsHigher(e) {
          if (lft) return this.pipelinesState_persistent?.state.find(s => s.name === e);
          if (this.pipelinesState_persistent === void 0) return;
          const t = this.pipelinesState_persistent.state.findIndex(s => s.name === e);
          if (t === -1) return;
          const n = this._getSavedEventPipelineStateByName(e),
            i = n?.disableStatus?.disabledUntil,
            r = this.pipelinesState_persistent.state[t].disableStatus?.disabledUntil;
          return n === void 0 || i === void 0 ? this.pipelinesState_persistent.state[t] : r !== void 0 && r >= i ? this.pipelinesState_persistent.state[t] : (this.pipelinesState_persistent.state[t] = n, n);
        }
        _loadEventPipelineStates() {
          try {
            const e = this._storageService.get(hwi, -1);
            if (lft || !e || e === "") {
              IMe && console.log("[Tooltip][Initializing Empty Pipeline State]"), this._initializeEmptyStates();
              return;
            }
            IMe && console.log("[Tooltip][Loading Pipeline State]");
            const t = JSON.parse(e);
            IMe && console.log("[Tooltip][Current Pipelines State]", t);
            const n = {
              state: []
            };
            for (let i of this._pipelineConfigs) {
              const r = t.state.find(s => s.name === i.name);
              r ? n.state.push(r) : n.state.push({
                name: i.name,
                disableStatus: void 0,
                createdAt: Date.now()
              });
            }
            this.pipelinesState_persistent = n;
          } catch (e) {
            IMe && console.log("[Tooltip][Error Loading Pipeline State]", e), this._initializeEmptyStates();
          } finally {
            this._initializeEmptySequenceState(), this._initializedState = !0;
          }
        }
        _getSequenceConfigHash(e) {
          const t = {
            ...e
          };
          return "debug" in t && delete t.debug, vC(JSON.stringify(t));
        }
        _getSequenceState(e) {
          const t = {
            ...e
          };
          "debug" in t && delete t.debug;
          let n = this._sequenceConfigToSequenceHashMap.get(t);
          return n === void 0 && (n = this._getSequenceConfigHash(e), this._sequenceConfigToSequenceHashMap.set(e, n)), this._sequenceStates_nonPersistent.sequences.find(i => i.sequenceHash === n);
        }
        _resetSequence(e) {
          const t = this._getSequenceState(e);
          t && (t.activeEventIndices = []);
        }
        _savePipelineState() {
          lft || (IMe && console.log("[Tooltip][Saving Pipeline State]", this.pipelinesState_persistent), this._storageService.store(hwi, JSON.stringify(this.pipelinesState_persistent), -1, 1), this._lastStateSaveTime = Date.now());
        }
        _maybeSavePipelineState() {
          this._lastStateSaveTime && Date.now() - this._lastStateSaveTime < Yjc || this._savePipelineState();
        }
        _triggerPipeline(e) {
          if (this.pipelinesState_persistent === void 0) return;
          e.showOn.sequences.forEach(n => this._resetSequence(n));
          const t = this.pipelinesState_persistent.state.find(n => n.name === e.name);
          t && (t.disableStatus = {
            disabledUntil: Date.now() + e.showOn.gracePeriod_ms
          }, this._commandService.executeCommand(Kns, {
            location: e.popup.location,
            header: e.popup.header,
            subheader: e.popup.subheader,
            name: e.name
          }), console.log(`[Tooltip][Show Tooltip]
${e.popup.header}
---
${e.popup.subheader}`), Nos || this._storageService.store(Los, new Date().getTime().toString(), -1, 1), lft || this._savePipelineState());
        }
        _disablePipeline(e) {
          if (this.pipelinesState_persistent === void 0) return;
          const t = this._pipelineConfigs.find(r => r.name === e);
          let n = this.pipelinesState_persistent.state.find(r => r.name === e);
          if (!t || !n || (IMe && console.log(`[Tooltip][Disable Tooltip]
${t.name}`), n = this._updatePipelineStateIfDisabledInBackgroundIsHigher(e), !n)) return;
          const i = Date.now() + t.disableOn.gracePeriod_ms;
          n?.disableStatus !== void 0 && n.disableStatus.disabledUntil > i || (t.showOn.sequences.forEach(r => this._resetSequence(r)), t.disableOn.sequences.forEach(r => this._resetSequence(r)), n.disableStatus = {
            disabledUntil: i
          }, this._savePipelineState());
        }
        _processEventInSequenceEvent(e, t) {
          if (typeof t == "string") return {
            isEventAccepted: e.startsWith(t),
            shouldAllowMultipleOfCurrentEvent: !1,
            isSkippingAllowed: !1
          };
          if (t.length == 2 && t[0] === "*" && t[1] === "*") return {
            isEventAccepted: !0,
            shouldAllowMultipleOfCurrentEvent: !0,
            isSkippingAllowed: !1
          };
          if (t.length === 3 && t.filter(o => o === "*").length === 2 && t.filter(o => o === "_").length === 1) return {
            isEventAccepted: !0,
            shouldAllowMultipleOfCurrentEvent: !0,
            isSkippingAllowed: !0
          };
          if (t.length === 1 && t[0] === "*") return {
            isEventAccepted: !0,
            shouldAllowMultipleOfCurrentEvent: !1,
            isSkippingAllowed: !1
          };
          if (t.length == 2 && t.filter(o => o === "*").length === 1 && t.filter(o => o === "_").length === 1) return {
            isEventAccepted: !0,
            shouldAllowMultipleOfCurrentEvent: !1,
            isSkippingAllowed: !0
          };
          const n = t.includes("!"),
            i = t.includes("*"),
            r = t.includes("_");
          return {
            isEventAccepted: n ? !t.some(o => e.startsWith(o)) : t.some(o => e.startsWith(o)),
            shouldAllowMultipleOfCurrentEvent: i,
            isSkippingAllowed: r
          };
        }
        _processEventInSequence(e, t, n, i, r) {
          const s = this._getSequenceState(t);
          if (!s) return;
          s.activeEventIndices.length === 0 && s.activeEventIndices.push(0), s.startTime && Date.now() - s.startTime > t.timeout_ms && this._resetSequence(t);
          const o = s.activeEventIndices;
          let a = !1,
            c = !1,
            l = [],
            u = [];
          for (let h = 0; h < o.length; h++) {
            const p = o[h],
              g = t.events[p],
              {
                shouldAllowMultipleOfCurrentEvent: f,
                isEventAccepted: v,
                isSkippingAllowed: b
              } = this._processEventInSequenceEvent(n, g);
            if (b) {
              if (p + 1 === t.events.length) {
                c = !0, i();
                break;
              }
              o.includes(p + 1) || o.push(p + 1);
            }
            if (v && (a = !0, s.startTime === void 0 && (s.activeEventIndices.length === 1 && s.activeEventIndices[0] === 0 && !f || s.activeEventIndices.some(y => y > 0)) && (s.startTime = Date.now()), s.activeEventIndices.includes(p + 1) || (Jbn.includes(e) && t.debug && console.log(`[Accepted Event ${n} as Event ${g}. Adding index ${p + 1}]`), l.push(p + 1)), f || u.push(h), p + 1 === t.events.length)) {
              c = !0, i();
              break;
            }
          }
          if (!c) {
            u.sort((h, p) => p - h);
            for (const h of u) s.activeEventIndices.splice(h, 1), Jbn.includes(e) && t.debug && console.log("[Finished Removing]", s.activeEventIndices);
            for (const h of l) s.activeEventIndices.includes(h) || s.activeEventIndices.push(h), Jbn.includes(e) && t.debug && console.log("[Finished Adding]", s.activeEventIndices);
            a || (Jbn.includes(e) && t.debug && console.log(`[Failed Sequence], ${JSON.stringify(t)}`), r());
          }
        }
        async _registerEvent(e) {
          if (!(!this._initializedState || this.pipelinesState_persistent === void 0)) {
            IMe && console.log("[Tooltip][Registering event]", e);
            for (const t of this._pipelineConfigs) {
              let n = this.pipelinesState_persistent.state.find(s => s.name === t.name);
              if (n === void 0) continue;
              for (const s of t.disableOn.sequences) this._processEventInSequence(t.name, s, e, () => {
                this._disablePipeline(t.name);
              }, () => {
                this._resetSequence(s);
              });
              if (n.disableStatus) if (n.disableStatus.disabledUntil < Date.now()) n.disableStatus = void 0, t.showOn.sequences.forEach(s => this._resetSequence(s));else continue;
              const i = n.createdAt ? Date.now() - n.createdAt : 0,
                r = t.initialDisabledPeriod_ms ?? Kjc;
              if (!Xjc && i <= r) {
                IMe && console.log("[Tooltip][Initial Disable Period]", t.name, i, r);
                continue;
              }
              for (const s of t.showOn.sequences) this._processEventInSequence(t.name, s, e, () => {
                if (n = this._updatePipelineStateIfDisabledInBackgroundIsHigher(t.name), n?.disableStatus !== void 0 && n.disableStatus.disabledUntil > Date.now()) return;
                const o = Number(this._storageService.get(Los, -1)),
                  a = Date.now() - o;
                (Nos || a > zjc || isNaN(a) || isNaN(o)) && this._triggerPipeline(t);
              }, () => {
                this._resetSequence(s);
              });
            }
            lft || this._maybeSavePipelineState();
          }
        }
        async registerEvent(e) {
          if (this._numActivePromises > 1e3) {
            console.error("Too many active promises from tooltipservice. Possible leak");
            return;
          }
          Promise.resolve().then(async () => {
            const t = new Promise((n, i) => setTimeout(() => i(new Error("Timeout")), 1));
            this._numActivePromises++, Promise.race([t, new Promise(n => {
              this._registerEvent(e).then(() => {
                n(!0);
              });
            })]).then(() => {
              this._numActivePromises--;
            }).catch(n => {
              console.error(n), this._numActivePromises--;
            });
          }).catch(t => {
            console.error("tooltipservice timeout!");
          });
        }
        async registerUserCloseTooltip(e) {
          if (this.pipelinesState_persistent === void 0) return;
          const t = this.pipelinesState_persistent.state.find(n => n.name === e);
          t !== void 0 && (t.disableStatus = {
            disabledUntil: Date.now() + 10 * 365 * 24 * 60 * 60 * 1e3
          }, this._savePipelineState());
        }
      }, pwi = re([C(0, _n), C(1, Wn)], pwi), un(EY, pwi, 1), Ye(class extends vt {
        constructor() {
          super({
            id: Yns,
            title: "Register Close Tooltip",
            category: "Tooltip",
            f1: !1
          });
        }
        run(e, t) {
          const {
            tooltipName: n
          } = t;
          e.get(EY).registerUserCloseTooltip(n);
        }
      });
    }
  });
function lu(e) {
  if (!e || typeof e != "object" || e instanceof RegExp) return e;
  const t = Array.isArray(e) ? [] : {};
  return Object.entries(e).forEach(([n, i]) => {
    t[n] = i && typeof i == "object" ? lu(i) : i;
  }), t;
}
function VHg(e) {
  if (!e || typeof e != "object") return e;
  const t = [e];
  for (; t.length > 0;) {
    const n = t.shift();
    Object.freeze(n);
    for (const i in n) if (Uos.call(n, i)) {
      const r = n[i];
      typeof r == "object" && !Object.isFrozen(r) && !C4g(r) && t.push(r);
    }
  }
  return e;
}
function mwi(e, t) {
  return Oos(e, t, new Set());
}
function Oos(e, t, n) {
  if (wf(e)) return e;
  const i = t(e);
  if (typeof i < "u") return i;
  if (Array.isArray(e)) {
    const r = [];
    for (const s of e) r.push(Oos(s, t, n));
    return r;
  }
  if (up(e)) {
    if (n.has(e)) throw new Error("Cannot clone recursive data-structure");
    n.add(e);
    const r = {};
    for (const s in e) Uos.call(e, s) && (r[s] = Oos(e[s], t, n));
    return n.delete(e), r;
  }
  return e;
}
function $3(e, t, n = !0) {
  return up(e) ? (up(t) && Object.keys(t).forEach(i => {
    i in e ? n && (up(e[i]) && up(t[i]) ? $3(e[i], t[i], n) : e[i] = t[i]) : e[i] = t[i];
  }), e) : t;
}
function Wd(e, t) {
  if (e === t) return !0;
  if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
  let n, i;
  if (Array.isArray(e)) {
    if (e.length !== t.length) return !1;
    for (n = 0; n < e.length; n++) if (!Wd(e[n], t[n])) return !1;
  } else {
    const r = [];
    for (i in e) r.push(i);
    r.sort();
    const s = [];
    for (i in t) s.push(i);
    if (s.sort(), !Wd(r, s)) return !1;
    for (n = 0; n < r.length; n++) if (!Wd(e[r[n]], t[r[n]])) return !1;
  }
  return !0;
}
function eyn(e) {
  const t = new Set();
  return JSON.stringify(e, (n, i) => {
    if (up(i) || Array.isArray(i)) {
      if (t.has(i)) return "[Circular]";
      t.add(i);
    }
    return typeof i == "bigint" ? `[BigInt ${i.toString()}]` : i;
  });
}
function Fos(e, t) {
  const n = Object.create(null);
  return !e || !t || Object.keys(t).forEach(r => {
    const s = e[r],
      o = t[r];
    Wd(s, o) || (n[r] = o);
  }), n;
}
function Bos(e, t) {
  const n = Object.create(null);
  for (const [i, r] of Object.entries(e)) t(i, r) && (n[i] = r);
  return n;
}
function qHg(e, t) {
  const n = {};
  for (const [i, r] of Object.entries(e)) n[i] = t(r, i);
  return n;
}
var Uos,
  bu = W({
    "objects.js"() {
      "use strict";

      I(), Ir(), Uos = Object.prototype.hasOwnProperty;
    }
  });
function $os(e, t) {
  const n = t - e;
  return function (i) {
    return e + n * YHg(i);
  };
}
function zHg(e, t, n) {
  return function (i) {
    return i < n ? e(i / n) : t((i - n) / (1 - n));
  };
}
function KHg(e) {
  return Math.pow(e, 3);
}
function YHg(e) {
  return 1 - KHg(1 - e);
}