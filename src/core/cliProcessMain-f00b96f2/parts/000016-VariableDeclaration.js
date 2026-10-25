var Ah = ["chats", "messages", "agentBlobs", "agentCheckpoints", "agentArtifacts", "checkpoints", "diffs", "cloudAgents", "composerIndex", "settings", "otherKv", "sqliteOverhead", "wal", "sqliteFree"],
  P5 = new Map(Ah.map((e, t) => [e, t])),
  R5 = Ah.filter(e => e !== "wal" && e !== "sqliteFree" && e !== "sqliteOverhead"),
  ov = ["cloudAgents", "diffs", "checkpoints", "agentArtifacts", "agentCheckpoints"],
  av = ["chats", "messages", "agentBlobs", "otherKv"],
  lv = ["settings", "composerIndex", ...ov],
  A5 = [...lv, ...av],
  k5 = 3600 * 1e3,
  D5 = 1024 * 1024,
  L5 = 512 * 1024 * 1024,
  T5 = 900 * 1e3,
  cv = class hd extends Q {
    constructor(t, i = Object.create(null)) {
      super(), this.database = t, this.options = i, this._onDidChangeStorage = this._register(new io()), this.onDidChangeStorage = this._onDidChangeStorage.event, this.state = 0, this.cache = new Map(), this.flushDelayer = this._register(new Ti(hd.DEFAULT_FLUSH_DELAY)), this.pendingDeletes = new Set(), this.pendingInserts = new Map(), this.unacknowledgedKeys = new Set(), this.pendingClose = void 0, this.whenFlushedCallbacks = [], this.registerListeners();
    }
    registerListeners() {
      this._register(this.database.onDidChangeItemsExternal(t => this.onDidChangeItemsExternal(t)));
    }
    onDidChangeItemsExternal(t) {
      this._onDidChangeStorage.pause();
      try {
        t.changed?.forEach((i, r) => this.acceptExternal(r, i)), t.deleted?.forEach(i => this.acceptExternal(i, void 0));
      } finally {
        this._onDidChangeStorage.resume();
      }
    }
    acceptExternal(t, i) {
      if (this.state === 2 || this.hasUnacknowledgedWrite(t)) return;
      let r = !1;
      Ze(i) ? r = this.cache.delete(t) : this.cache.get(t) !== i && (this.cache.set(t, i), r = !0), r && this._onDidChangeStorage.fire({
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
    collectionBulkInsert(t, i) {
      return this.database.collectionBulkInsert(t, i);
    }
    collectionUpsertIfPreferred(t, i) {
      return this.database.collectionUpsertIfPreferred(t, i);
    }
    collectionDeleteMany(t, i) {
      return this.database.collectionDeleteMany(t, i);
    }
    collectionQuery(t, i) {
      return this.database.collectionQuery(t, i);
    }
    cursorDiskKVGet(t, i) {
      return this.database.cursorDiskKVGet(t, i);
    }
    cursorDiskKVGetWithLogs(t) {
      return this.database.cursorDiskKVGetWithLogs(t);
    }
    cursorDiskKVGetBatch(t) {
      return this.database.cursorDiskKVGetBatch(t);
    }
    cursorDiskKVSet(t, i) {
      return this.database.cursorDiskKVSet(t, i);
    }
    cursorDiskKVSetIfAbsent(t, i) {
      return this.database.cursorDiskKVSetIfAbsent(t, i);
    }
    cursorDiskKVReplaceIfEquals(t, i, r) {
      return this.database.cursorDiskKVReplaceIfEquals(t, i, r);
    }
    cursorDiskKVSetBinary(t, i) {
      return this.database.cursorDiskKVSetBinary(t, i);
    }
    cursorDiskKVSetBinaryBatch(t) {
      return this.database.cursorDiskKVSetBinaryBatch(t);
    }
    cursorDiskKVSetBatch(t, i) {
      return this.database.cursorDiskKVSetBatch(t, i);
    }
    cursorDiskKVGetBinary(t) {
      return this.database.cursorDiskKVGetBinary(t);
    }
    cursorDiskKVDelete(t, i) {
      return this.database.cursorDiskKVDelete(t, i);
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
    get(t, i) {
      const r = this.cache.get(t);
      return Ze(r) ? i : r;
    }
    getBoolean(t, i) {
      const r = this.get(t);
      return Ze(r) ? i : r === "true";
    }
    getNumber(t, i) {
      const r = this.get(t);
      return Ze(r) ? i : parseFloat(r);
    }
    getObject(t, i) {
      const r = this.get(t);
      return Ze(r) ? i : rv(r);
    }
    async set(t, i, r = !1) {
      if (this.state === 2) return;
      if (Ze(i)) return this.delete(t, r);
      const s = Ne(i) || Array.isArray(i) ? iv(i) : String(i);
      if (this.cache.get(t) !== s) return this.cache.set(t, s), this.pendingInserts.set(t, s), this.pendingDeletes.delete(t), this._onDidChangeStorage.fire({
        key: t,
        external: r
      }), this.doFlush();
    }
    async delete(t, i = !1) {
      if (!(this.state === 2 || !this.cache.delete(t))) return this.pendingDeletes.has(t) || this.pendingDeletes.add(t), this.pendingInserts.delete(t), this._onDidChangeStorage.fire({
        key: t,
        external: i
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
      t.insert?.forEach((i, r) => this.unacknowledgedKeys.delete(r)), t.delete?.forEach(i => this.unacknowledgedKeys.delete(i));
    }
    async flushPending() {
      if (!this.hasPending) return;
      const t = {
        insert: this.pendingInserts,
        delete: this.pendingDeletes
      };
      return this.pendingDeletes = new Set(), this.pendingInserts = new Map(), t.insert.forEach((i, r) => this.unacknowledgedKeys.add(r)), t.delete.forEach(i => this.unacknowledgedKeys.add(i)), this.database.updateItems(t, i => this.markAcknowledged(i)).finally(() => {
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
  };
cv.DEFAULT_FLUSH_DELAY = 100, b(), b();
var C5 = ue("contextService");
function uv(e) {
  const t = e;
  return typeof t?.id == "string" && k.isUri(t.uri);
}
function hv(e) {
  const t = e;
  return typeof t?.id == "string" && k.isUri(t.configPath);
}
var kh = "code-workspace",
  O5 = `.${kh}`,
  U5 = [{
    name: m(2692, null),
    extensions: [kh]
  }];
b();
var je = ue("IUriIdentityService");
function fv(e) {
  const t = e;
  return !!(t && typeof t == "object" && typeof t.id == "string" && typeof t.isDefault == "boolean" && typeof t.name == "string" && k.isUri(t.location) && k.isUri(t.globalStorageHome) && k.isUri(t.settingsResource) && k.isUri(t.keybindingsResource) && k.isUri(t.tasksResource) && k.isUri(t.snippetsHome) && k.isUri(t.promptsHome) && k.isUri(t.extensionsResource));
}
var Dt = ue("IUserDataProfilesService");
function _n(e, t, i, r, s, n) {
  return {
    id: e,
    name: t,
    location: i,
    isDefault: !1,
    icon: s?.icon,
    globalStorageHome: n && s?.useDefaultFlags?.globalState ? n.globalStorageHome : z(i, "globalStorage"),
    settingsResource: n && s?.useDefaultFlags?.settings ? n.settingsResource : z(i, "settings.json"),
    keybindingsResource: n && s?.useDefaultFlags?.keybindings ? n.keybindingsResource : z(i, "keybindings.json"),
    tasksResource: n && s?.useDefaultFlags?.tasks ? n.tasksResource : z(i, "tasks.json"),
    snippetsHome: n && s?.useDefaultFlags?.snippets ? n.snippetsHome : z(i, "snippets"),
    promptsHome: n && s?.useDefaultFlags?.prompts ? n.promptsHome : z(i, "prompts"),
    extensionsResource: n && s?.useDefaultFlags?.extensions ? n.extensionsResource : z(i, "extensions.json"),
    cacheHome: z(r, e),
    useDefaultFlags: s?.useDefaultFlags,
    isTransient: s?.transient,
    workspaces: s?.workspaces
  };
}
var is = class extends Q {
  constructor(e, t, i, r) {
    super(), this.environmentService = e, this.fileService = t, this.uriIdentityService = i, this.logService = r, this._onDidChangeProfiles = this._register(new M()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._onWillCreateProfile = this._register(new M()), this.onWillCreateProfile = this._onWillCreateProfile.event, this._onWillRemoveProfile = this._register(new M()), this.onWillRemoveProfile = this._onWillRemoveProfile.event, this._onDidResetWorkspaces = this._register(new M()), this.onDidResetWorkspaces = this._onDidResetWorkspaces.event, this.profileCreationPromises = new Map(), this.transientProfilesObject = {
      profiles: [],
      emptyWindows: new Map()
    }, this.profilesHome = z(this.environmentService.userRoamingDataHome, "profiles"), this.profilesCacheHome = z(this.environmentService.cacheHome, "CachedProfilesData");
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
          if (!r.name || !Te(r.name) || !r.location) {
            this.logService.warn("Skipping the invalid stored profile", r.location || r.name);
            continue;
          }
          t.push(_n(nr(r.location), r.name, r.location, this.profilesCacheHome, {
            icon: r.icon,
            useDefaultFlags: r.useDefaultFlags
          }, e));
        }
      } catch (r) {
        this.logService.error(r);
      }
      const i = new Map();
      if (t.length) try {
        const r = this.getStoredProfileAssociations();
        if (r.workspaces) for (const [s, n] of Object.entries(r.workspaces)) {
          const o = k.parse(s),
            a = t.find(l => l.id === n);
          if (a) {
            const l = a.workspaces ? a.workspaces.slice(0) : [];
            l.push(o), a.workspaces = l;
          }
        }
        if (r.emptyWindows) for (const [s, n] of Object.entries(r.emptyWindows)) {
          const o = t.find(a => a.id === n);
          o && i.set(s, o);
        }
      } catch (r) {
        this.logService.error(r);
      }
      this._profilesObject = {
        profiles: t,
        emptyWindows: i
      };
    }
    return this._profilesObject;
  }
  createDefaultProfile() {
    const e = _n("__default__profile__", m(2635, null), this.environmentService.userRoamingDataHome, this.profilesCacheHome);
    return {
      ...e,
      extensionsResource: this.getDefaultProfileExtensionsLocation() ?? e.extensionsResource,
      isDefault: !0
    };
  }
  async createTransientProfile(e) {
    const t = "Temp",
      i = new RegExp(`${er(t)}\\s(\\d+)`);
    let r = 0;
    for (const n of this.profiles) {
      const o = i.exec(n.name),
        a = o ? parseInt(o[1]) : 0;
      r = a > r ? a : r;
    }
    const s = `${t} ${r + 1}`;
    return this.createProfile(cr(dt()).toString(16), s, {
      transient: !0
    }, e);
  }
  async createNamedProfile(e, t, i) {
    return this.createProfile(cr(dt()).toString(16), e, t, i);
  }
  async createProfile(e, t, i, r) {
    return await this.doCreateProfile(e, t, i, r);
  }
  async doCreateProfile(e, t, i, r) {
    if (!Te(t) || !t) throw new Error("Name of the profile is mandatory and must be of type `string`");
    let s = this.profileCreationPromises.get(t);
    return s || (s = (async () => {
      try {
        if (this.profiles.find(c => c.id === e || !c.isTransient && !i?.transient && c.name === t)) throw new Error(`Profile with ${t} name already exists`);
        const o = r ? this.getWorkspace(r) : void 0;
        k.isUri(o) && (i = {
          ...i,
          workspaces: [o]
        });
        const a = _n(e, t, z(this.profilesHome, e), this.profilesCacheHome, i, this.defaultProfile);
        await this.fileService.createFolder(a.location);
        const l = [];
        return this._onWillCreateProfile.fire({
          profile: a,
          join(c) {
            l.push(c);
          }
        }), await ht.settled(l), o && !k.isUri(o) && this.updateEmptyWindowAssociation(o, a, !!a.isTransient), this.updateProfiles([a], [], []), a;
      } finally {
        this.profileCreationPromises.delete(t);
      }
    })(), this.profileCreationPromises.set(t, s)), s;
  }
  async updateProfile(e, t) {
    const i = [];
    for (const s of this.profiles) {
      let n;
      if (e.id === s.id) s.isDefault ? t.workspaces && (n = s, n.workspaces = t.workspaces) : n = _n(s.id, t.name ?? s.name, s.location, this.profilesCacheHome, {
        icon: t.icon === null ? void 0 : t.icon ?? s.icon,
        transient: t.transient ?? s.isTransient,
        useDefaultFlags: t.useDefaultFlags ?? s.useDefaultFlags,
        workspaces: t.workspaces ?? s.workspaces
      }, this.defaultProfile);else if (t.workspaces) {
        const o = s.workspaces?.filter(a => !t.workspaces?.some(l => this.uriIdentityService.extUri.isEqual(a, l)));
        s.workspaces?.length !== o?.length && (n = s, n.workspaces = o);
      }
      n && i.push(n);
    }
    if (!i.length) throw e.isDefault ? new Error("Cannot update default profile") : new Error(`Profile '${e.name}' does not exist`);
    this.updateProfiles([], [], i);
    const r = this.profiles.find(s => s.id === e.id);
    if (!r) throw new Error(`Profile '${e.name}' was not updated`);
    return r;
  }
  async removeProfile(e) {
    if (e.isDefault) throw new Error("Cannot remove default profile");
    const t = this.profiles.find(r => r.id === e.id);
    if (!t) throw new Error(`Profile '${e.name}' does not exist`);
    const i = [];
    this._onWillRemoveProfile.fire({
      profile: t,
      join(r) {
        i.push(r);
      }
    });
    try {
      await Promise.allSettled(i);
    } catch (r) {
      this.logService.error(r);
    }
    this.updateProfiles([], [t], []);
    try {
      await this.fileService.del(t.cacheHome, {
        recursive: !0
      });
    } catch (r) {
      Ge(r) !== 1 && this.logService.error(r);
    }
  }
  async setProfileForWorkspace(e, t) {
    const i = this.profiles.find(s => s.id === t.id);
    if (!i) throw new Error(`Profile '${t.name}' does not exist`);
    const r = this.getWorkspace(e);
    if (k.isUri(r)) {
      const s = i.workspaces ? [...i.workspaces] : [];
      s.some(n => this.uriIdentityService.extUri.isEqual(n, r)) || (s.push(r), await this.updateProfile(i, {
        workspaces: s
      }));
    } else this.updateEmptyWindowAssociation(r, i, !1), this.updateStoredProfiles(this.profiles);
  }
  unsetWorkspace(e, t = !1) {
    const i = this.getWorkspace(e);
    if (k.isUri(i)) {
      const r = this.getProfileForWorkspace(e);
      r && this.updateProfile(r, {
        workspaces: r.workspaces?.filter(s => !this.uriIdentityService.extUri.isEqual(s, i))
      });
    } else this.updateEmptyWindowAssociation(i, void 0, t), this.updateStoredProfiles(this.profiles);
  }
  async resetWorkspaces() {
    this.transientProfilesObject.emptyWindows.clear(), this.profilesObject.emptyWindows.clear();
    for (const e of this.profiles) e.workspaces = void 0;
    this.updateProfiles([], [], this.profiles), this._onDidResetWorkspaces.fire();
  }
  async cleanUp() {
    if (await this.fileService.exists(this.profilesHome)) {
      const e = await this.fileService.resolve(this.profilesHome);
      await Promise.all((e.children || []).filter(t => t.isDirectory && this.profiles.every(i => !this.uriIdentityService.extUri.isEqual(i.location, t.resource))).map(t => this.fileService.del(t.resource, {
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
    return k.isUri(t) ? this.profiles.find(i => i.workspaces?.some(r => this.uriIdentityService.extUri.isEqual(r, t))) : this.profilesObject.emptyWindows.get(t) ?? this.transientProfilesObject.emptyWindows.get(t);
  }
  getWorkspace(e) {
    return uv(e) ? e.uri : hv(e) ? e.configPath : e.id;
  }
  isProfileAssociatedToWorkspace(e) {
    return !!(e.workspaces?.length || [...this.profilesObject.emptyWindows.values()].some(t => this.uriIdentityService.extUri.isEqual(t.location, e.location)) || [...this.transientProfilesObject.emptyWindows.values()].some(t => this.uriIdentityService.extUri.isEqual(t.location, e.location)));
  }
  updateProfiles(e, t, i) {
    const r = [...this.profiles, ...e],
      s = this.transientProfilesObject.profiles;
    this.transientProfilesObject.profiles = [];
    const n = [];
    for (let o of r) {
      if (t.some(a => o.id === a.id)) {
        for (const a of [...this.profilesObject.emptyWindows.keys()]) o.id === this.profilesObject.emptyWindows.get(a)?.id && this.profilesObject.emptyWindows.delete(a);
        continue;
      }
      if (!o.isDefault) {
        o = i.find(l => o.id === l.id) ?? o;
        const a = s.find(l => o.id === l.id);
        if (o.isTransient) this.transientProfilesObject.profiles.push(o);else if (a) {
          for (const [l, c] of this.transientProfilesObject.emptyWindows.entries()) if (o.id === c.id) {
            this.transientProfilesObject.emptyWindows.delete(l), this.profilesObject.emptyWindows.set(l, o);
            break;
          }
        }
      }
      o.workspaces?.length === 0 && (o.workspaces = void 0), n.push(o);
    }
    this.updateStoredProfiles(n), this.triggerProfilesChanges(e, t, i);
  }
  triggerProfilesChanges(e, t, i) {
    this._onDidChangeProfiles.fire({
      added: e,
      removed: t,
      updated: i,
      all: this.profiles
    });
  }
  updateEmptyWindowAssociation(e, t, i) {
    i = t?.isTransient ? !0 : i, i ? t ? this.transientProfilesObject.emptyWindows.set(e, t) : this.transientProfilesObject.emptyWindows.delete(e) : (this.transientProfilesObject.emptyWindows.delete(e), t ? this.profilesObject.emptyWindows.set(e, t) : this.profilesObject.emptyWindows.delete(e));
  }
  updateStoredProfiles(e) {
    const t = [],
      i = {},
      r = {};
    for (const s of e) if (!s.isTransient && (s.isDefault || t.push({
      location: s.location,
      name: s.name,
      icon: s.icon,
      useDefaultFlags: s.useDefaultFlags
    }), s.workspaces)) for (const n of s.workspaces) i[n.toString()] = s.id;
    for (const [s, n] of this.profilesObject.emptyWindows.entries()) r[s.toString()] = n.id;
    this.saveStoredProfileAssociations({
      workspaces: i,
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
};
is.PROFILES_KEY = "userDataProfiles", is.PROFILE_ASSOCIATIONS_KEY = "profileAssociations", is = N([x(0, ti), x(1, ke), x(2, je), x(3, pe)], is);
var dv = "__$__isNewStorageMarker",
  En = "__$__targetStorageMarker",
  pv = ue("storageService");
function gv(e) {
  const t = e.get(En);
  if (t) try {
    return JSON.parse(t);
  } catch {}
  return Object.create(null);
}
var mv = class fd extends Q {
  constructor(t = {
    flushInterval: fd.DEFAULT_FLUSH_INTERVAL
  }) {
    super(), this._onDidChangeValue = this._register(new io()), this._onDidChangeTarget = this._register(new io()), this.onDidChangeTarget = this._onDidChangeTarget.event, this._onWillSaveState = this._register(new M()), this.onWillSaveState = this._onWillSaveState.event, this.runFlushWhenIdle = this._register(new li()), this._workspaceKeyTargets = void 0, this._profileKeyTargets = void 0, this._applicationKeyTargets = void 0, this.onDiskShouldSaveCallbacks = [], this.flushWhenIdleScheduler = this._register(new Gs(() => this.doFlushWhenIdle(), t.flushInterval));
  }
  get vscodeService() {
    return this;
  }
  onDidChangeValue(t, i, r) {
    return ne.filter(this._onDidChangeValue.event, s => s.scope === t && (i === void 0 || s.key === i), r);
  }
  doFlushWhenIdle() {
    this.runFlushWhenIdle.value = au(() => {
      this.shouldFlushWhenIdle() && this.flush(), this.flushWhenIdleScheduler.schedule();
    });
  }
  shouldFlushWhenIdle() {
    return !0;
  }
  stopFlushWhenIdle() {
    ai([this.runFlushWhenIdle, this.flushWhenIdleScheduler]);
  }
  initialize() {
    return this.initializationPromise || (this.initializationPromise = (async () => {
      _a("code/willInitStorage");
      try {
        await this.doInitialize();
      } finally {
        _a("code/didInitStorage");
      }
      this.flushWhenIdleScheduler.schedule();
    })()), this.initializationPromise;
  }
  emitDidChangeValue(t, i) {
    const {
      key: r,
      external: s
    } = i;
    if (r === En) {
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
      key: r,
      target: this.getKeyTargets(t)[r],
      external: s
    });
  }
  emitWillSaveState(t) {
    this._onWillSaveState.fire({
      reason: t
    });
  }
  get(t, i, r) {
    return this.getStorage(i)?.get(t, r) ?? r;
  }
  getBoolean(t, i, r) {
    return this.getStorage(i)?.getBoolean(t, r) ?? r;
  }
  getNumber(t, i, r) {
    return this.getStorage(i)?.getNumber(t, r) ?? r;
  }
  getObject(t, i, r) {
    return this.getStorage(i)?.getObject(t, r) ?? r;
  }
  storeAll(t, i) {
    this.withPausedEmitters(() => {
      for (const r of t) this.store(r.key, r.value, r.scope, r.target, i);
    });
  }
  store(t, i, r, s, n = !1) {
    if (Ze(i)) {
      this.remove(t, r, n);
      return;
    }
    this.withPausedEmitters(() => {
      this.updateKeyTarget(t, r, s), this.getStorage(r)?.set(t, i, n);
    });
  }
  remove(t, i, r = !1) {
    this.withPausedEmitters(() => {
      this.updateKeyTarget(t, i, void 0), this.getStorage(i)?.delete(t, r);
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
  keys(t, i) {
    const r = [],
      s = this.getKeyTargets(t);
    for (const n of Object.keys(s)) s[n] === i && r.push(n);
    return r;
  }
  updateKeyTarget(t, i, r, s = !1) {
    const n = this.getKeyTargets(i);
    typeof r == "number" ? n[t] !== r && (n[t] = r, this.getStorage(i)?.set(En, JSON.stringify(n), s)) : typeof n[t] == "number" && (delete n[t], this.getStorage(i)?.set(En, JSON.stringify(n), s));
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
    const i = this.getStorage(t);
    return i ? gv(i) : Object.create(null);
  }
  isNew(t) {
    return this.getBoolean(dv, t) === !0;
  }
  async collectionBulkInsert(t, i) {
    return this.getStorage(-1)?.collectionBulkInsert(t, i);
  }
  async collectionUpsertIfPreferred(t, i) {
    return this.getStorage(-1)?.collectionUpsertIfPreferred(t, i) ?? {
      applied: 0,
      rejected: i.map(r => r.pk)
    };
  }
  async collectionDeleteMany(t, i) {
    return this.getStorage(-1)?.collectionDeleteMany(t, i);
  }
  async collectionQuery(t, i) {
    return this.getStorage(-1)?.collectionQuery(t, i) ?? [];
  }
  async cursorDiskKVGet(t, i) {
    return this.getStorage(-1)?.cursorDiskKVGet(t, i);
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
  async cursorDiskKVSet(t, i) {
    return this.getStorage(-1)?.cursorDiskKVSet(t, i);
  }
  async cursorDiskKVSetIfAbsent(t, i) {
    return this.getStorage(-1)?.cursorDiskKVSetIfAbsent(t, i) ?? !1;
  }
  async cursorDiskKVReplaceIfEquals(t, i, r) {
    return this.getStorage(-1)?.cursorDiskKVReplaceIfEquals(t, i, r) ?? !1;
  }
  async cursorDiskKVSetBinary(t, i) {
    return this.getStorage(-1)?.cursorDiskKVSetBinary(t, i);
  }
  async cursorDiskKVSetBinaryBatch(t) {
    return this.getStorage(-1)?.cursorDiskKVSetBinaryBatch(t);
  }
  async cursorDiskKVSetBatch(t, i) {
    return (await this.getStorage(-1)?.cursorDiskKVSetBatch(t, i)) ?? !1;
  }
  async cursorDiskKVGetBinary(t) {
    return this.getStorage(-1)?.cursorDiskKVGetBinary(t);
  }
  async cursorDiskKVDelete(t, i) {
    return this.getStorage(-1)?.cursorDiskKVDelete(t, i);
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
        this.onDiskShouldSaveCallbacks = this.onDiskShouldSaveCallbacks.filter(i => i !== t);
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
    const i = this.getStorage(-1),
      r = this.getStorage(0),
      s = this.getStorage(1);
    switch (t) {
      case 0:
        for (const n of this.onDiskShouldSaveCallbacks) try {
          n(t).catch(console.error);
        } catch {}
        await ht.settled([i?.whenFlushed() ?? Promise.resolve(), r?.whenFlushed() ?? Promise.resolve(), s?.whenFlushed() ?? Promise.resolve()]);
        break;
      case 1:
        for (const n of this.onDiskShouldSaveCallbacks) try {
          await n(t);
        } catch (o) {
          console.error(o);
        }
        await ht.settled([i?.flush(0) ?? Promise.resolve(), r?.flush(0) ?? Promise.resolve(), s?.flush(0) ?? Promise.resolve()]);
        break;
    }
  }
  async log() {
    const t = this.getStorage(-1)?.items ?? new Map(),
      i = this.getStorage(0)?.items ?? new Map(),
      r = this.getStorage(1)?.items ?? new Map();
    return vv(t, i, r, this.getLogDetails(-1) ?? "", this.getLogDetails(0) ?? "", this.getLogDetails(1) ?? "");
  }
  async optimize(t, i) {
    return await this.flush(), this.getStorage(t)?.optimize(i);
  }
  async getStorageStats(t) {
    return this.getStorage(t)?.getStorageStats();
  }
  async getVacuumState(t) {
    return this.getStorage(t)?.getVacuumState();
  }
  async getStorageSizeBreakdown(t, i) {
    return this.getStorage(t)?.getStorageSizeBreakdown(i);
  }
  async cancelStorageSizeBreakdown(t) {
    await this.getStorage(t)?.cancelStorageSizeBreakdown();
  }
  async switch(t, i) {
    return this.emitWillSaveState(0), fv(t) ? this.switchToProfile(t, i) : this.switchToWorkspace(t, i);
  }
  canSwitchProfile(t, i) {
    return !(t.id === i.id || Dh(i) && Dh(t));
  }
  switchData(t, i, r) {
    this.withPausedEmitters(() => {
      const s = new Set();
      for (const [n, o] of t) s.add(n), i.get(n) !== o && this.emitDidChangeValue(r, {
        key: n,
        external: !0
      });
      for (const [n] of i.items) s.has(n) || this.emitDidChangeValue(r, {
        key: n,
        external: !0
      });
    });
  }
};
mv.DEFAULT_FLUSH_INTERVAL = 60 * 1e3;
function Dh(e) {
  return e.isDefault || !!e.useDefaultFlags?.globalState;
}
async function vv(e, t, i, r, s, n) {
  const o = y => {
      try {
        return JSON.parse(y);
      } catch {
        return y;
      }
    },
    a = new Map(),
    l = new Map();
  e.forEach((y, E) => {
    a.set(E, y), l.set(E, o(y));
  });
  const c = new Map(),
    h = new Map();
  t.forEach((y, E) => {
    c.set(E, y), h.set(E, o(y));
  });
  const f = new Map(),
    d = new Map();
  i.forEach((y, E) => {
    f.set(E, y), d.set(E, o(y));
  }), console.group(r !== s ? `Storage: Application (path: ${r})` : `Storage: Application & Profile (path: ${r}, default profile)`);
  const p = [];
  if (a.forEach((y, E) => {
    p.push({
      key: E,
      value: y
    });
  }), console.table(p), console.groupEnd(), console.log(l), r !== s) {
    console.group(`Storage: Profile (path: ${s}, profile specific)`);
    const y = [];
    c.forEach((E, w) => {
      y.push({
        key: w,
        value: E
      });
    }), console.table(y), console.groupEnd(), console.log(h);
  }
  console.group(`Storage: Workspace (path: ${n})`);
  const v = [];
  f.forEach((y, E) => {
    v.push({
      key: E,
      value: y
    });
  }), console.table(v), console.groupEnd(), console.log(d);
}
b();
var rs = ue("IExtensionGalleryManifestService");
function wi(e, t) {
  const [i, r] = t.split("/");
  for (const s of e.resources) {
    const [n, o] = s.type.split("/");
    if (n === i) {
      if (!r || o === r) return s.id;
      break;
    }
  }
}
var Ea = zt ? "web" : uh(Us, xc),
  yv = "https://marketplace.cursorapi.com/",
  wv = "https://localhost:8000/",
  Lh = "2025.6.1",
  Sa = "ms-python.python",
  _v = ["https://open-vsx.org", "https://marketplace.cursorapi.com"];
function Ev(e) {
  return _v.some(t => e.startsWith(t));
}
var Sv = ["39a52826-2472-403d-8410-37905302f26a", "94d8b289-9db0-4c3c-b4f3-a3294c789678", "d7f9f831-2239-4783-9d06-18d27f285818", "033f8d91-0c9e-44cd-a3d2-b35fc4fd12da", "73a45d83-83c7-4b22-bebf-c9130b0ab3f3", "5dfd8b1d-4334-491c-87dc-399d73599a8a", "1b129845-b202-4b23-8fe1-724f80b0bdc6"],
  bv = "1b129845-b202-4b23-8fe1-724f80b0",
  ss = "X-Market-Search-Activity-Id",
  Je = {
    Icon: "Microsoft.VisualStudio.Services.Icons.Default",
    Details: "Microsoft.VisualStudio.Services.Content.Details",
    Changelog: "Microsoft.VisualStudio.Services.Content.Changelog",
    Manifest: "Microsoft.VisualStudio.Code.Manifest",
    VSIX: "Microsoft.VisualStudio.Services.VSIXPackage",
    License: "Microsoft.VisualStudio.Services.Content.License",
    Repository: "Microsoft.VisualStudio.Services.Links.Source",
    Signature: "Microsoft.VisualStudio.Services.VsixSignature"
  },
  Wt = {
    Dependency: "Microsoft.VisualStudio.Code.ExtensionDependencies",
    ExtensionPack: "Microsoft.VisualStudio.Code.ExtensionPack",
    Engine: "Microsoft.VisualStudio.Code.Engine",
    PreRelease: "Microsoft.VisualStudio.Code.PreRelease",
    EnabledApiProposals: "Microsoft.VisualStudio.Code.EnabledApiProposals",
    LocalizedLanguages: "Microsoft.VisualStudio.Code.LocalizedLanguages",
    WebExtension: "Microsoft.VisualStudio.Code.WebExtension",
    SponsorLink: "Microsoft.VisualStudio.Code.SponsorLink",
    SupportLink: "Microsoft.VisualStudio.Services.Links.Support",
    ExecutesCode: "Microsoft.VisualStudio.Code.ExecutesCode",
    Private: "PrivateMarketplace"
  },
  xv = 10,
  Iv = 50,
  Th = 5,
  Pv = {
    pageNumber: 1,
    pageSize: xv,
    sortBy: "NoneOrRelevance",
    sortOrder: 0,
    flags: [],
    criteria: [],
    assetTypes: []
  };
function Rv(e, t, i = Date.now()) {
  if (!isFinite(t) || t <= 0 || e === void 0 || !isFinite(e) || isNaN(e)) return !0;
  const r = i - e;
  if (r < 0) return !0;
  const s = Math.floor(t) * 60 * 60 * 1e3;
  return r >= s;
}
var ns = class bi {
  constructor(t = Pv) {
    this.state = t;
  }
  get pageNumber() {
    return this.state.pageNumber;
  }
  get pageSize() {
    return this.state.pageSize;
  }
  get sortBy() {
    return this.state.sortBy;
  }
  get sortOrder() {
    return this.state.sortOrder;
  }
  get flags() {
    return this.state.flags;
  }
  get criteria() {
    return this.state.criteria;
  }
  get assetTypes() {
    return this.state.assetTypes;
  }
  get source() {
    return this.state.source;
  }
  get searchText() {
    const t = this.state.criteria.filter(i => i.filterType === "SearchText")[0];
    return t && t.value ? t.value : "";
  }
  withPage(t, i = this.state.pageSize) {
    return new bi({
      ...this.state,
      pageNumber: t,
      pageSize: i
    });
  }
  withFilter(t, ...i) {
    const r = [...this.state.criteria, ...(i.length ? i.map(s => ({
      filterType: t,
      value: s
    })) : [{
      filterType: t
    }])];
    return new bi({
      ...this.state,
      criteria: r
    });
  }
  withSortBy(t) {
    return new bi({
      ...this.state,
      sortBy: t
    });
  }
  withSortOrder(t) {
    return new bi({
      ...this.state,
      sortOrder: t
    });
  }
  withFlags(...t) {
    return new bi({
      ...this.state,
      flags: $t(t)
    });
  }
  withAssetTypes(...t) {
    return new bi({
      ...this.state,
      assetTypes: t
    });
  }
  withSource(t) {
    return new bi({
      ...this.state,
      source: t
    });
  }
};
function ba(e, t) {
  const i = (e || []).filter(r => r.statisticName === t)[0];
  return i ? i.value : 0;
}
function Av(e) {
  const t = "Microsoft.VisualStudio.Code.Translation.";
  return e.files.filter(r => r.assetType.indexOf(t) === 0).reduce((r, s) => {
    const n = ri(e, s.assetType);
    return n && r.push([s.assetType.substring(t.length), n]), r;
  }, []);
}
function kv(e) {
  if (e.properties) {
    const t = e.properties.filter(s => s.key === Je.Repository),
      i = new RegExp("((git|ssh|http(s)?)|(git@[\\w.]+))(:(//)?)([\\w.@:/\\-~]+)(.git)(/)?"),
      r = t.filter(s => i.test(s.value))[0];
    return r ? {
      uri: r.value,
      fallbackUri: r.value
    } : null;
  }
  return ri(e, Je.Repository);
}
function Dv(e) {
  return {
    uri: `${e.fallbackAssetUri}/${Je.VSIX}?redirect=true${e.targetPlatform ? `&targetPlatform=${e.targetPlatform}` : ""}`,
    fallbackUri: `${e.fallbackAssetUri}/${Je.VSIX}${e.targetPlatform ? `?targetPlatform=${e.targetPlatform}` : ""}`
  };
}
function ri(e, t) {
  return e.files.filter(r => r.assetType === t)[0] ? {
    uri: `${e.assetUri}/${t}${e.targetPlatform ? `?targetPlatform=${e.targetPlatform}` : ""}`,
    fallbackUri: `${e.fallbackAssetUri}/${t}${e.targetPlatform ? `?targetPlatform=${e.targetPlatform}` : ""}`
  } : null;
}
function Ch(e, t) {
  const i = e.properties ? e.properties.filter(s => s.key === t) : [],
    r = i.length > 0 && i[0].value;
  return r ? r.split(",").map(s => vn(s)) : [];
}
function Lv(e) {
  return Ch(e, Wt.Dependency);
}
function xa(e) {
  const t = e.properties ? e.properties.filter(i => i.key === Wt.Engine) : [];
  return t.length > 0 && t[0].value || "";
}
function os(e) {
  const t = e.properties ? e.properties.filter(i => i.key === Wt.PreRelease) : [];
  return t.length > 0 && t[0].value === "true";
}