function dWe(e) {
  return Object.prototype.hasOwnProperty.call(aW, e);
}
function uWe(e) {
  return e === "composerHeaders" ? "composerIndex" : "otherKv";
}
function tW() {
  return "LENGTH(key) + COALESCE(LENGTH(value), 0)";
}
function nW(e, t) {
  const n = FC.flatMap(s => s.prefixes.map(i => `${e} GLOB '${rW(i)}*'`));
  if (t === "otherKv") return n.length === 0 ? "1" : `NOT (${n.join(" OR ")})`;
  const r = FC.find(s => s.id === t);
  if (r) return r.prefixes.map(s => `${e} GLOB '${rW(s)}*'`).join(" OR ");
}
function mWe(e) {
  return e === "overview" || e === Td || typeof e == "string" && dWe(e);
}
function pWe(e) {
  if (e == null || typeof e != "object" || !("phase" in e)) return;
  const t = e.phase;
  return mWe(t) ? {
    phase: t
  } : void 0;
}
function xC(e, t) {
  const n = new Map();
  for (const s of e.categories) n.set(s.id, s);
  const r = t.fileBytes > 0;
  r && (n.delete("wal"), n.delete("sqliteFree"), n.delete("sqliteOverhead"));
  for (const s of t.categories) n.set(s.id, s);
  return {
    fileBytes: r ? t.fileBytes : e.fileBytes,
    walBytes: r ? t.walBytes : e.walBytes,
    freeBytes: r ? t.freeBytes : e.freeBytes,
    categories: [...n.values()]
  };
}
function hWe(e) {
  const t = e.categories.filter(s => s.id !== "sqliteFree" && s.id !== "wal" && s.id !== "sqliteOverhead").reduce((s, i) => s + i.bytes, 0),
    n = Math.max(0, e.fileBytes - e.freeBytes),
    r = Math.max(0, n - t);
  return r <= 0 ? {
    ...e,
    categories: e.categories.filter(s => s.id !== "sqliteOverhead")
  } : xC(e, {
    fileBytes: 0,
    walBytes: 0,
    freeBytes: 0,
    categories: [{
      id: "sqliteOverhead",
      bytes: r,
      keyCount: 0
    }]
  });
}
function rW(e) {
  return e.replaceAll("'", "''").replaceAll("[", "[[]").replaceAll("*", "[*]").replaceAll("?", "[?]");
}
var sW,
  iW,
  FC,
  aW,
  WC,
  gWe,
  fWe,
  oW,
  Dp,
  Td,
  cW,
  lW,
  _We,
  vWe,
  dW,
  BC,
  Op = g({
    "storageSizeBreakdown.js"() {
      "use strict";

      p(), sW = "composerConversationState:", iW = "composerConvHeaders:", FC = [{
        id: "agentBlobs",
        prefixes: ["agentKv:blob:"]
      }, {
        id: "agentCheckpoints",
        prefixes: ["agentKv:checkpoint:", "agentKv:bubbleCheckpoint:"]
      }, {
        id: "agentArtifacts",
        prefixes: ["agentKv:artifact:"]
      }, {
        id: "chats",
        prefixes: ["composerData:", sW, iW]
      }, {
        id: "messages",
        prefixes: ["bubbleId:"]
      }, {
        id: "checkpoints",
        prefixes: ["checkpointId:"]
      }, {
        id: "diffs",
        prefixes: ["codeBlockPartialInlineDiffFates:", "codeBlockDiff:", "inlineDiffUndoRedo", "inlineDiff"]
      }, {
        id: "cloudAgents",
        prefixes: ["bcCachedDetails:", "cloudAgent:"]
      }], aW = {
        chats: {
          label: "Chat conversations",
          description: "Per-chat composerData payloads and optional composerConversationState sidecars"
        },
        messages: {
          label: "Chat messages",
          description: "Per-bubble message bodies (bubbleId:*)"
        },
        agentBlobs: {
          label: "Agent blobs",
          description: "Conversation-state blobs (agentKv:blob:*)"
        },
        agentCheckpoints: {
          label: "Agent checkpoints",
          description: "Turn and bubble checkpoints (agentKv:checkpoint:* / bubbleCheckpoint:*)"
        },
        agentArtifacts: {
          label: "Agent artifacts",
          description: "Persisted agent artifacts (agentKv:artifact:*)"
        },
        checkpoints: {
          label: "File checkpoints",
          description: "Composer file checkpoints (checkpointId:*)"
        },
        diffs: {
          label: "Code diffs",
          description: "Inline diffs, code-block diffs, and undo/redo snapshots"
        },
        cloudAgents: {
          label: "Cloud agents",
          description: "Cached cloud-agent details and metadata"
        },
        composerIndex: {
          label: "Chat index",
          description: "Composer header collection and composer.* ItemTable keys"
        },
        settings: {
          label: "Settings & state",
          description: "VS Code / Cursor ItemTable keys (window state, auth, UI)"
        },
        otherKv: {
          label: "Other KV data",
          description: "cursorDiskKV keys that do not match a known prefix"
        },
        wal: {
          label: "Write-ahead log",
          description: "SQLite WAL sidecar; checkpointed on close or vacuum"
        },
        sqliteOverhead: {
          label: "SQLite overhead",
          description: "B-tree, indexes, and page rounding not counted in value lengths"
        },
        sqliteFree: {
          label: "Reclaimable free space",
          description: "Freelist pages Reclaim can return to the OS"
        }
      }, WC = ["chats", "messages", "agentBlobs", "agentCheckpoints", "agentArtifacts", "checkpoints", "diffs", "cloudAgents", "composerIndex", "settings", "otherKv", "sqliteOverhead", "wal", "sqliteFree"], gWe = new Map(WC.map((e, t) => [e, t])), fWe = WC.filter(e => e !== "wal" && e !== "sqliteFree" && e !== "sqliteOverhead"), oW = ["cloudAgents", "diffs", "checkpoints", "agentArtifacts", "agentCheckpoints"], Dp = ["chats", "messages", "agentBlobs", "otherKv"], Td = "kv", cW = ["settings", "composerIndex", ...oW], lW = [...cW, ...Dp], _We = 3600 * 1e3, vWe = 1024 * 1024, dW = 512 * 1024 * 1024, BC = 900 * 1e3;
    }
  }),
  bc,
  Rc,
  GC,
  Lp,
  VC,
  uW = g({
    "storage.js"() {
      "use strict";

      p(), le(), re(), j(), LT(), tt(), Op(), bc = (e => (e[e.STORAGE_DOES_NOT_EXIST = 0] = "STORAGE_DOES_NOT_EXIST", e[e.STORAGE_IN_MEMORY = 1] = "STORAGE_IN_MEMORY", e))(bc || {}), Rc = (e => (e[e.None = 0] = "None", e[e.Initialized = 1] = "Initialized", e[e.Closed = 2] = "Closed", e))(Rc || {}), GC = class $5e extends Y {
        constructor(t, n = Object.create(null)) {
          super(), this.database = t, this.options = n, this._onDidChangeStorage = this._register(new mT()), this.onDidChangeStorage = this._onDidChangeStorage.event, this.state = 0, this.cache = new Map(), this.flushDelayer = this._register(new va($5e.DEFAULT_FLUSH_DELAY)), this.pendingDeletes = new Set(), this.pendingInserts = new Map(), this.unacknowledgedKeys = new Set(), this.pendingClose = void 0, this.whenFlushedCallbacks = [], this.registerListeners();
        }
        registerListeners() {
          this._register(this.database.onDidChangeItemsExternal(t => this.onDidChangeItemsExternal(t)));
        }
        onDidChangeItemsExternal(t) {
          this._onDidChangeStorage.pause();
          try {
            t.changed?.forEach((n, r) => this.acceptExternal(r, n)), t.deleted?.forEach(n => this.acceptExternal(n, void 0));
          } finally {
            this._onDidChangeStorage.resume();
          }
        }
        acceptExternal(t, n) {
          if (this.state === 2 || this.hasUnacknowledgedWrite(t)) return;
          let r = !1;
          yr(n) ? r = this.cache.delete(t) : this.cache.get(t) !== n && (this.cache.set(t, n), r = !0), r && this._onDidChangeStorage.fire({
            key: t,
            external: !0
          });
        }
        get items() {
          return this.cache;
        }
        get size() {
          return this.cache.size;
        }
        async init() {
          this.state === 0 && (this.state = 1, this.options.hint !== 0 && (this.cache = await this.database.getItems()));
        }
        collectionBulkInsert(t, n) {
          return this.database.collectionBulkInsert(t, n);
        }
        collectionUpsertIfPreferred(t, n) {
          return this.database.collectionUpsertIfPreferred(t, n);
        }
        collectionDeleteMany(t, n) {
          return this.database.collectionDeleteMany(t, n);
        }
        collectionQuery(t, n) {
          return this.database.collectionQuery(t, n);
        }
        cursorDiskKVGet(t, n) {
          return this.database.cursorDiskKVGet(t, n);
        }
        cursorDiskKVGetWithLogs(t) {
          return this.database.cursorDiskKVGetWithLogs(t);
        }
        cursorDiskKVGetBatch(t) {
          return this.database.cursorDiskKVGetBatch(t);
        }
        cursorDiskKVSet(t, n) {
          return this.database.cursorDiskKVSet(t, n);
        }
        cursorDiskKVSetIfAbsent(t, n) {
          return this.database.cursorDiskKVSetIfAbsent(t, n);
        }
        cursorDiskKVReplaceIfEquals(t, n, r) {
          return this.database.cursorDiskKVReplaceIfEquals(t, n, r);
        }
        cursorDiskKVSetBinary(t, n) {
          return this.database.cursorDiskKVSetBinary(t, n);
        }
        cursorDiskKVSetBinaryBatch(t) {
          return this.database.cursorDiskKVSetBinaryBatch(t);
        }
        cursorDiskKVSetBatch(t, n) {
          return this.database.cursorDiskKVSetBatch(t, n);
        }
        cursorDiskKVGetBinary(t) {
          return this.database.cursorDiskKVGetBinary(t);
        }
        cursorDiskKVDelete(t, n) {
          return this.database.cursorDiskKVDelete(t, n);
        }
        cursorDiskKVClearPrefix(t) {
          return this.database.cursorDiskKVClearPrefix(t);
        }
        cursorDiskKVGetPrefix(t) {
          return this.database.cursorDiskKVGetPrefix(t);
        }
        cursorDiskKVGetPrefixKeys(t) {
          return this.database.cursorDiskKVGetPrefixKeys(t);
        }
        cursorDiskKVGetPrefixBinary(t) {
          return this.database.cursorDiskKVGetPrefixBinary(t);
        }
        get(t, n) {
          const r = this.cache.get(t);
          return yr(r) ? n : r;
        }
        getBoolean(t, n) {
          const r = this.get(t);
          return yr(r) ? n : r === "true";
        }
        getNumber(t, n) {
          const r = this.get(t);
          return yr(r) ? n : parseFloat(r);
        }
        getObject(t, n) {
          const r = this.get(t);
          return yr(r) ? n : $6e(r);
        }
        async set(t, n, r = !1) {
          if (this.state === 2) return;
          if (yr(n)) return this.delete(t, r);
          const s = Un(n) || Array.isArray(n) ? V6e(n) : String(n);
          if (this.cache.get(t) !== s) return this.cache.set(t, s), this.pendingInserts.set(t, s), this.pendingDeletes.delete(t), this._onDidChangeStorage.fire({
            key: t,
            external: r
          }), this.doFlush();
        }
        async delete(t, n = !1) {
          if (!(this.state === 2 || !this.cache.delete(t))) return this.pendingDeletes.has(t) || this.pendingDeletes.add(t), this.pendingInserts.delete(t), this._onDidChangeStorage.fire({
            key: t,
            external: n
          }), this.doFlush();
        }
        async optimize(t) {
          if (this.state !== 2) return await this.flush(0), this.database.optimize(t);
        }
        async getStorageStats() {
          return this.database.getStorageStats?.();
        }
        async getVacuumState() {
          if (this.state !== 2) return this.database.getVacuumState?.();
        }
        async getStorageSizeBreakdown(t) {
          return this.database.getStorageSizeBreakdown?.(t);
        }
        async cancelStorageSizeBreakdown() {
          await this.database.cancelStorageSizeBreakdown?.();
        }
        async close() {
          return this.pendingClose || (this.pendingClose = this.doClose()), this.pendingClose;
        }
        async doClose() {
          this.state = 2;
          try {
            await this.doFlush(0);
          } catch {}
          await this.database.close(() => this.cache), this.cache = new Map(), this.pendingInserts = new Map(), this.pendingDeletes = new Set();
        }
        get hasPending() {
          return this.pendingInserts.size > 0 || this.pendingDeletes.size > 0;
        }
        hasUnacknowledgedWrite(t) {
          return this.pendingInserts.has(t) || this.pendingDeletes.has(t) || this.unacknowledgedKeys.has(t);
        }
        markAcknowledged(t) {
          t.insert?.forEach((n, r) => this.unacknowledgedKeys.delete(r)), t.delete?.forEach(n => this.unacknowledgedKeys.delete(n));
        }
        async flushPending() {
          if (!this.hasPending) return;
          const t = {
            insert: this.pendingInserts,
            delete: this.pendingDeletes
          };
          return this.pendingDeletes = new Set(), this.pendingInserts = new Map(), t.insert.forEach((n, r) => this.unacknowledgedKeys.add(r)), t.delete.forEach(n => this.unacknowledgedKeys.add(n)), this.database.updateItems(t, n => this.markAcknowledged(n)).finally(() => {
            if (this.markAcknowledged(t), !this.hasPending) for (; this.whenFlushedCallbacks.length;) this.whenFlushedCallbacks.pop()?.();
          });
        }
        async flush(t) {
          if (!(this.state === 2 || this.pendingClose)) return this.doFlush(t);
        }
        async doFlush(t) {
          return this.options.hint === 1 ? this.flushPending() : this.flushDelayer.trigger(() => this.flushPending(), t);
        }
        async whenFlushed() {
          if (this.hasPending) return new Promise(t => this.whenFlushedCallbacks.push(t));
        }
        isInMemory() {
          return this.options.hint === 1;
        }
      }, GC.DEFAULT_FLUSH_DELAY = 100, Lp = GC, VC = class {
        constructor() {
          this.onDidChangeItemsExternal = O.None, this.items = new Map();
        }
        async getItems() {
          return this.items;
        }
        async collectionBulkInsert(e, t) {}
        async collectionUpsertIfPreferred(e, t) {
          return {
            applied: 0,
            rejected: []
          };
        }
        async collectionDeleteMany(e, t) {}
        async collectionQuery(e, t) {
          return [];
        }
        async cursorDiskKVGet(e, t) {
          t?.(`[storage] InMemoryStorageDatabase.cursorDiskKVGet: ${e} undefined`);
        }
        async cursorDiskKVGetWithLogs(e) {
          return {
            result: void 0,
            logs: [`[storage] InMemoryStorageDatabase.cursorDiskKVGetWithLogs: ${e} undefined`]
          };
        }
        async cursorDiskKVGetBatch(e) {
          return [];
        }
        async cursorDiskKVSet(e, t) {}
        async cursorDiskKVSetIfAbsent(e, t) {
          return !0;
        }
        async cursorDiskKVReplaceIfEquals(e, t, n) {
          return !1;
        }
        async cursorDiskKVSetBinary(e, t) {}
        async cursorDiskKVSetBinaryBatch(e) {}
        async cursorDiskKVSetBatch(e, t) {
          return t === void 0;
        }
        async cursorDiskKVGetBinary(e) {}
        async cursorDiskKVDelete(e) {}
        async cursorDiskKVClearPrefix(e) {}
        async cursorDiskKVGetPrefix(e) {
          return [];
        }
        async cursorDiskKVGetPrefixKeys(e) {
          return [];
        }
        async getStorageSizeBreakdown(e) {
          return UC();
        }
        async cancelStorageSizeBreakdown() {}
        async cursorDiskKVGetPrefixBinary(e) {
          return [];
        }
        async updateItems(e) {
          e.insert?.forEach((t, n) => this.items.set(n, t)), e.delete?.forEach(t => this.items.delete(t));
        }
        async optimize(e) {}
        async close() {}
      };
    }
  });
function ts(e) {
  const t = e;
  return typeof t?.id == "string" && F.isUri(t.uri);
}
function Sk(e, t) {
  if (typeof e == "string" || typeof e > "u") return typeof e == "string" ? {
    id: kt(e)
  } : t ? pW : kd;
  const n = e;
  return n.configuration ? {
    id: n.id,
    configPath: n.configuration
  } : n.folders.length === 1 ? {
    id: n.id,
    uri: n.folders[0].uri
  } : {
    id: n.id
  };
}
function sr(e) {
  const t = e;
  return typeof t?.id == "string" && F.isUri(t.configPath);
}
function Up(e) {
  const t = e;
  if (t?.uri) return {
    id: t.id,
    uri: F.revive(t.uri)
  };
  const n = e;
  if (n?.configPath) return {
    id: n.id,
    configPath: F.revive(n.configPath)
  };
  if (e?.id) return {
    id: e.id
  };
}
function mW(e, t) {
  return yt.isEqualOrParent(e, t.untitledWorkspacesHome);
}
function mo(e) {
  return (typeof e == "string" ? ql(e) : N3(e)) === gW;
}
var TWe,
  pW,
  kd,
  hW,
  xp,
  gW,
  fW,
  $C,
  Cn = g({
    "workspace.js"() {
      "use strict";

      p(), Le(), be(), _c(), Ft(), Se(), ne(), $e(), TWe = Q("contextService"), pW = {
        id: "ext-dev"
      }, kd = {
        id: "empty-window"
      }, hW = class {
        constructor(e, t) {
          this.raw = t, this.uri = e.uri, this.index = e.index, this.name = e.name;
        }
        toResource(e) {
          return De(this.uri, e);
        }
        toJSON() {
          return {
            uri: this.uri,
            name: this.name,
            index: this.index
          };
        }
      }, xp = "code-workspace", gW = `.${xp}`, fW = [{
        name: E(2692, null),
        extensions: [xp]
      }], $C = "workspace.json";
    }
  }),
  $r,
  Wi = g({
    "uriIdentity.js"() {
      "use strict";

      p(), ne(), $r = Q("IUriIdentityService");
    }
  });
function kWe(e) {
  const t = e;
  return !!(t && typeof t == "object" && typeof t.id == "string" && typeof t.isDefault == "boolean" && typeof t.name == "string" && F.isUri(t.location) && F.isUri(t.globalStorageHome) && F.isUri(t.settingsResource) && F.isUri(t.keybindingsResource) && F.isUri(t.tasksResource) && F.isUri(t.snippetsHome) && F.isUri(t.promptsHome) && F.isUri(t.extensionsResource));
}
function yk(e, t, n, r, s, i) {
  return {
    id: e,
    name: t,
    location: n,
    isDefault: !1,
    icon: s?.icon,
    globalStorageHome: i && s?.useDefaultFlags?.globalState ? i.globalStorageHome : De(n, "globalStorage"),
    settingsResource: i && s?.useDefaultFlags?.settings ? i.settingsResource : De(n, "settings.json"),
    keybindingsResource: i && s?.useDefaultFlags?.keybindings ? i.keybindingsResource : De(n, "keybindings.json"),
    tasksResource: i && s?.useDefaultFlags?.tasks ? i.tasksResource : De(n, "tasks.json"),
    snippetsHome: i && s?.useDefaultFlags?.snippets ? i.snippetsHome : De(n, "snippets"),
    promptsHome: i && s?.useDefaultFlags?.prompts ? i.promptsHome : De(n, "prompts"),
    extensionsResource: i && s?.useDefaultFlags?.extensions ? i.extensionsResource : De(n, "extensions.json"),
    cacheHome: De(r, e),
    useDefaultFlags: s?.useDefaultFlags,
    isTransient: s?.transient,
    workspaces: s?.workspaces
  };
}
var Fs,
  Sd,
  Ws = g({
    "userDataProfile.js"() {
      "use strict";

      p(), so(), re(), j(), Ft(), Se(), Le(), Gr(), Wt(), ne(), te(), Cn(), Wi(), le(), Bn(), Hn(), tt(), Fs = Q("IUserDataProfilesService"), Sd = class extends Y {
        constructor(e, t, n, r) {
          super(), this.environmentService = e, this.fileService = t, this.uriIdentityService = n, this.logService = r, this._onDidChangeProfiles = this._register(new N()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._onWillCreateProfile = this._register(new N()), this.onWillCreateProfile = this._onWillCreateProfile.event, this._onWillRemoveProfile = this._register(new N()), this.onWillRemoveProfile = this._onWillRemoveProfile.event, this._onDidResetWorkspaces = this._register(new N()), this.onDidResetWorkspaces = this._onDidResetWorkspaces.event, this.profileCreationPromises = new Map(), this.transientProfilesObject = {
            profiles: [],
            emptyWindows: new Map()
          }, this.profilesHome = De(this.environmentService.userRoamingDataHome, "profiles"), this.profilesCacheHome = De(this.environmentService.cacheHome, "CachedProfilesData");
        }
        get defaultProfile() {
          return this.profiles[0];
        }
        get profiles() {
          return [...this.profilesObject.profiles, ...this.transientProfilesObject.profiles];
        }
        init() {
          this._profilesObject = void 0;
        }
        get profilesObject() {
          if (!this._profilesObject) {
            const e = this.createDefaultProfile(),
              t = [e];
            try {
              for (const r of this.getStoredProfiles()) {
                if (!r.name || !Ln(r.name) || !r.location) {
                  this.logService.warn("Skipping the invalid stored profile", r.location || r.name);
                  continue;
                }
                t.push(yk(Oi(r.location), r.name, r.location, this.profilesCacheHome, {
                  icon: r.icon,
                  useDefaultFlags: r.useDefaultFlags
                }, e));
              }
            } catch (r) {
              this.logService.error(r);
            }
            const n = new Map();
            if (t.length) try {
              const r = this.getStoredProfileAssociations();
              if (r.workspaces) for (const [s, i] of Object.entries(r.workspaces)) {
                const a = F.parse(s),
                  o = t.find(l => l.id === i);
                if (o) {
                  const l = o.workspaces ? o.workspaces.slice(0) : [];
                  l.push(a), o.workspaces = l;
                }
              }
              if (r.emptyWindows) for (const [s, i] of Object.entries(r.emptyWindows)) {
                const a = t.find(o => o.id === i);
                a && n.set(s, a);
              }
            } catch (r) {
              this.logService.error(r);
            }
            this._profilesObject = {
              profiles: t,
              emptyWindows: n
            };
          }
          return this._profilesObject;
        }
        createDefaultProfile() {
          const e = yk("__default__profile__", E(2635, null), this.environmentService.userRoamingDataHome, this.profilesCacheHome);
          return {
            ...e,
            extensionsResource: this.getDefaultProfileExtensionsLocation() ?? e.extensionsResource,
            isDefault: !0
          };
        }
        async createTransientProfile(e) {
          const t = "Temp",
            n = new RegExp(`${sc(t)}\\s(\\d+)`);
          let r = 0;
          for (const i of this.profiles) {
            const a = n.exec(i.name),
              o = a ? parseInt(a[1]) : 0;
            r = o > r ? o : r;
          }
          const s = `${t} ${r + 1}`;
          return this.createProfile(ro(St()).toString(16), s, {
            transient: !0
          }, e);
        }
        async createNamedProfile(e, t, n) {
          return this.createProfile(ro(St()).toString(16), e, t, n);
        }
        async createProfile(e, t, n, r) {
          return await this.doCreateProfile(e, t, n, r);
        }
        async doCreateProfile(e, t, n, r) {
          if (!Ln(t) || !t) throw new Error("Name of the profile is mandatory and must be of type `string`");
          let s = this.profileCreationPromises.get(t);
          return s || (s = (async () => {
            try {
              if (this.profiles.find(d => d.id === e || !d.isTransient && !n?.transient && d.name === t)) throw new Error(`Profile with ${t} name already exists`);
              const a = r ? this.getWorkspace(r) : void 0;
              F.isUri(a) && (n = {
                ...n,
                workspaces: [a]
              });
              const o = yk(e, t, De(this.profilesHome, e), this.profilesCacheHome, n, this.defaultProfile);
              await this.fileService.createFolder(o.location);
              const l = [];
              return this._onWillCreateProfile.fire({
                profile: o,
                join(d) {
                  l.push(d);
                }
              }), await Zn.settled(l), a && !F.isUri(a) && this.updateEmptyWindowAssociation(a, o, !!o.isTransient), this.updateProfiles([o], [], []), o;
            } finally {
              this.profileCreationPromises.delete(t);
            }
          })(), this.profileCreationPromises.set(t, s)), s;
        }
        async updateProfile(e, t) {
          const n = [];
          for (const s of this.profiles) {
            let i;
            if (e.id === s.id) s.isDefault ? t.workspaces && (i = s, i.workspaces = t.workspaces) : i = yk(s.id, t.name ?? s.name, s.location, this.profilesCacheHome, {
              icon: t.icon === null ? void 0 : t.icon ?? s.icon,
              transient: t.transient ?? s.isTransient,
              useDefaultFlags: t.useDefaultFlags ?? s.useDefaultFlags,
              workspaces: t.workspaces ?? s.workspaces
            }, this.defaultProfile);else if (t.workspaces) {
              const a = s.workspaces?.filter(o => !t.workspaces?.some(l => this.uriIdentityService.extUri.isEqual(o, l)));
              s.workspaces?.length !== a?.length && (i = s, i.workspaces = a);
            }
            i && n.push(i);
          }
          if (!n.length) throw e.isDefault ? new Error("Cannot update default profile") : new Error(`Profile '${e.name}' does not exist`);
          this.updateProfiles([], [], n);
          const r = this.profiles.find(s => s.id === e.id);
          if (!r) throw new Error(`Profile '${e.name}' was not updated`);
          return r;
        }
        async removeProfile(e) {
          if (e.isDefault) throw new Error("Cannot remove default profile");
          const t = this.profiles.find(r => r.id === e.id);
          if (!t) throw new Error(`Profile '${e.name}' does not exist`);
          const n = [];
          this._onWillRemoveProfile.fire({
            profile: t,
            join(r) {
              n.push(r);
            }
          });
          try {
            await Promise.allSettled(n);
          } catch (r) {
            this.logService.error(r);
          }
          this.updateProfiles([], [t], []);
          try {
            await this.fileService.del(t.cacheHome, {
              recursive: !0
            });
          } catch (r) {
            li(r) !== 1 && this.logService.error(r);
          }
        }
        async setProfileForWorkspace(e, t) {
          const n = this.profiles.find(s => s.id === t.id);
          if (!n) throw new Error(`Profile '${t.name}' does not exist`);
          const r = this.getWorkspace(e);
          if (F.isUri(r)) {
            const s = n.workspaces ? [...n.workspaces] : [];
            s.some(i => this.uriIdentityService.extUri.isEqual(i, r)) || (s.push(r), await this.updateProfile(n, {
              workspaces: s
            }));
          } else this.updateEmptyWindowAssociation(r, n, !1), this.updateStoredProfiles(this.profiles);
        }
        unsetWorkspace(e, t = !1) {
          const n = this.getWorkspace(e);
          if (F.isUri(n)) {
            const r = this.getProfileForWorkspace(e);
            r && this.updateProfile(r, {
              workspaces: r.workspaces?.filter(s => !this.uriIdentityService.extUri.isEqual(s, n))
            });
          } else this.updateEmptyWindowAssociation(n, void 0, t), this.updateStoredProfiles(this.profiles);
        }
        async resetWorkspaces() {
          this.transientProfilesObject.emptyWindows.clear(), this.profilesObject.emptyWindows.clear();
          for (const e of this.profiles) e.workspaces = void 0;
          this.updateProfiles([], [], this.profiles), this._onDidResetWorkspaces.fire();
        }
        async cleanUp() {
          if (await this.fileService.exists(this.profilesHome)) {
            const e = await this.fileService.resolve(this.profilesHome);
            await Promise.all((e.children || []).filter(t => t.isDirectory && this.profiles.every(n => !this.uriIdentityService.extUri.isEqual(n.location, t.resource))).map(t => this.fileService.del(t.resource, {
              recursive: !0
            })));
          }
        }
        async cleanUpTransientProfiles() {
          const e = this.transientProfilesObject.profiles.filter(t => !this.isProfileAssociatedToWorkspace(t));
          await Promise.allSettled(e.map(t => this.removeProfile(t)));
        }
        getProfileForWorkspace(e) {
          const t = this.getWorkspace(e);
          return F.isUri(t) ? this.profiles.find(n => n.workspaces?.some(r => this.uriIdentityService.extUri.isEqual(r, t))) : this.profilesObject.emptyWindows.get(t) ?? this.transientProfilesObject.emptyWindows.get(t);
        }
        getWorkspace(e) {
          return ts(e) ? e.uri : sr(e) ? e.configPath : e.id;
        }
        isProfileAssociatedToWorkspace(e) {
          return !!(e.workspaces?.length || [...this.profilesObject.emptyWindows.values()].some(t => this.uriIdentityService.extUri.isEqual(t.location, e.location)) || [...this.transientProfilesObject.emptyWindows.values()].some(t => this.uriIdentityService.extUri.isEqual(t.location, e.location)));
        }
        updateProfiles(e, t, n) {
          const r = [...this.profiles, ...e],
            s = this.transientProfilesObject.profiles;
          this.transientProfilesObject.profiles = [];
          const i = [];
          for (let a of r) {
            if (t.some(o => a.id === o.id)) {
              for (const o of [...this.profilesObject.emptyWindows.keys()]) a.id === this.profilesObject.emptyWindows.get(o)?.id && this.profilesObject.emptyWindows.delete(o);
              continue;
            }
            if (!a.isDefault) {
              a = n.find(l => a.id === l.id) ?? a;
              const o = s.find(l => a.id === l.id);
              if (a.isTransient) this.transientProfilesObject.profiles.push(a);else if (o) {
                for (const [l, d] of this.transientProfilesObject.emptyWindows.entries()) if (a.id === d.id) {
                  this.transientProfilesObject.emptyWindows.delete(l), this.profilesObject.emptyWindows.set(l, a);
                  break;
                }
              }
            }
            a.workspaces?.length === 0 && (a.workspaces = void 0), i.push(a);
          }
          this.updateStoredProfiles(i), this.triggerProfilesChanges(e, t, n);
        }
        triggerProfilesChanges(e, t, n) {
          this._onDidChangeProfiles.fire({
            added: e,
            removed: t,
            updated: n,
            all: this.profiles
          });
        }
        updateEmptyWindowAssociation(e, t, n) {
          n = t?.isTransient ? !0 : n, n ? t ? this.transientProfilesObject.emptyWindows.set(e, t) : this.transientProfilesObject.emptyWindows.delete(e) : (this.transientProfilesObject.emptyWindows.delete(e), t ? this.profilesObject.emptyWindows.set(e, t) : this.profilesObject.emptyWindows.delete(e));
        }
        updateStoredProfiles(e) {
          const t = [],
            n = {},
            r = {};
          for (const s of e) if (!s.isTransient && (s.isDefault || t.push({
            location: s.location,
            name: s.name,
            icon: s.icon,
            useDefaultFlags: s.useDefaultFlags
          }), s.workspaces)) for (const i of s.workspaces) n[i.toString()] = s.id;
          for (const [s, i] of this.profilesObject.emptyWindows.entries()) r[s.toString()] = i.id;
          this.saveStoredProfileAssociations({
            workspaces: n,
            emptyWindows: r
          }), this.saveStoredProfiles(t), this._profilesObject = void 0;
        }
        getStoredProfiles() {
          return [];
        }
        saveStoredProfiles(e) {
          throw new Error("not implemented");
        }
        getStoredProfileAssociations() {
          return {};
        }
        saveStoredProfileAssociations(e) {
          throw new Error("not implemented");
        }
        getDefaultProfileExtensionsLocation() {}
      }, Sd.PROFILES_KEY = "userDataProfiles", Sd.PROFILE_ASSOCIATIONS_KEY = "profileAssociations", Sd = W([w(0, Li), w(1, dn), w(2, $r), w(3, Z)], Sd);
    }
  });
function jC(e) {
  const t = e.get(hs);
  if (t) try {
    return JSON.parse(t);
  } catch {}
  return Object.create(null);
}
function HC(e) {
  return e.isDefault || !!e.useDefaultFlags?.globalState;
}
async function SWe(e, t, n, r, s, i) {
  const a = S => {
      try {
        return JSON.parse(S);
      } catch {
        return S;
      }
    },
    o = new Map(),
    l = new Map();
  e.forEach((S, k) => {
    o.set(k, S), l.set(k, a(S));
  });
  const d = new Map(),
    u = new Map();
  t.forEach((S, k) => {
    d.set(k, S), u.set(k, a(S));
  });
  const m = new Map(),
    f = new Map();
  n.forEach((S, k) => {
    m.set(k, S), f.set(k, a(S));
  }), console.group(r !== s ? `Storage: Application (path: ${r})` : `Storage: Application & Profile (path: ${r}, default profile)`);
  const v = [];
  if (o.forEach((S, k) => {
    v.push({
      key: k,
      value: S
    });
  }), console.table(v), console.groupEnd(), console.log(l), r !== s) {
    console.group(`Storage: Profile (path: ${s}, profile specific)`);
    const S = [];
    d.forEach((k, y) => {
      S.push({
        key: y,
        value: k
      });
    }), console.table(S), console.groupEnd(), console.log(u);
  }
  console.group(`Storage: Workspace (path: ${i})`);
  const T = [];
  m.forEach((S, k) => {
    T.push({
      key: k,
      value: S
    });
  }), console.table(T), console.groupEnd(), console.log(f);
}