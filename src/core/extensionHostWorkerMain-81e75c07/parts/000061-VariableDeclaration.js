var UserDataProfilesService = class extends Disposable {
  constructor(e, a, n, t) {
    super(), this.environmentService = e, this.fileService = a, this.uriIdentityService = n, this.logService = t, this._onDidChangeProfiles = this._register(new Emitter()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._onWillCreateProfile = this._register(new Emitter()), this.onWillCreateProfile = this._onWillCreateProfile.event, this._onWillRemoveProfile = this._register(new Emitter()), this.onWillRemoveProfile = this._onWillRemoveProfile.event, this._onDidResetWorkspaces = this._register(new Emitter()), this.onDidResetWorkspaces = this._onDidResetWorkspaces.event, this.profileCreationPromises = new Map(), this.transientProfilesObject = {
      profiles: [],
      emptyWindows: new Map()
    }, this.profilesHome = joinPath(this.environmentService.userRoamingDataHome, "profiles"), this.profilesCacheHome = joinPath(this.environmentService.cacheHome, "CachedProfilesData");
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
        a = [e];
      try {
        for (const t of this.getStoredProfiles()) {
          if (!t.name || !isString(t.name) || !t.location) {
            this.logService.warn("Skipping the invalid stored profile", t.location || t.name);
            continue;
          }
          a.push(toUserDataProfile(basename2(t.location), t.name, t.location, this.profilesCacheHome, {
            icon: t.icon,
            useDefaultFlags: t.useDefaultFlags
          }, e));
        }
      } catch (t) {
        this.logService.error(t);
      }
      const n = new Map();
      if (a.length) try {
        const t = this.getStoredProfileAssociations();
        if (t.workspaces) for (const [s, r] of Object.entries(t.workspaces)) {
          const o = URI.parse(s),
            i = a.find(l => l.id === r);
          if (i) {
            const l = i.workspaces ? i.workspaces.slice(0) : [];
            l.push(o), i.workspaces = l;
          }
        }
        if (t.emptyWindows) for (const [s, r] of Object.entries(t.emptyWindows)) {
          const o = a.find(i => i.id === r);
          o && n.set(s, o);
        }
      } catch (t) {
        this.logService.error(t);
      }
      this._profilesObject = {
        profiles: a,
        emptyWindows: n
      };
    }
    return this._profilesObject;
  }
  createDefaultProfile() {
    const e = toUserDataProfile("__default__profile__", localize(2635, null), this.environmentService.userRoamingDataHome, this.profilesCacheHome);
    return {
      ...e,
      extensionsResource: this.getDefaultProfileExtensionsLocation() ?? e.extensionsResource,
      isDefault: !0
    };
  }
  async createTransientProfile(e) {
    const a = "Temp",
      n = new RegExp(`${escapeRegExpCharacters(a)}\\s(\\d+)`);
    let t = 0;
    for (const r of this.profiles) {
      const o = n.exec(r.name),
        i = o ? parseInt(o[1]) : 0;
      t = i > t ? i : t;
    }
    const s = `${a} ${t + 1}`;
    return this.createProfile(hash(generateUuid()).toString(16), s, {
      transient: !0
    }, e);
  }
  async createNamedProfile(e, a, n) {
    return this.createProfile(hash(generateUuid()).toString(16), e, a, n);
  }
  async createProfile(e, a, n, t) {
    return await this.doCreateProfile(e, a, n, t);
  }
  async doCreateProfile(e, a, n, t) {
    if (!isString(a) || !a) throw new Error("Name of the profile is mandatory and must be of type `string`");
    let s = this.profileCreationPromises.get(a);
    return s || (s = (async () => {
      try {
        if (this.profiles.find(m => m.id === e || !m.isTransient && !n?.transient && m.name === a)) throw new Error(`Profile with ${a} name already exists`);
        const o = t ? this.getWorkspace(t) : void 0;
        URI.isUri(o) && (n = {
          ...n,
          workspaces: [o]
        });
        const i = toUserDataProfile(e, a, joinPath(this.profilesHome, e), this.profilesCacheHome, n, this.defaultProfile);
        await this.fileService.createFolder(i.location);
        const l = [];
        return this._onWillCreateProfile.fire({
          profile: i,
          join(m) {
            l.push(m);
          }
        }), await Promises.settled(l), o && !URI.isUri(o) && this.updateEmptyWindowAssociation(o, i, !!i.isTransient), this.updateProfiles([i], [], []), i;
      } finally {
        this.profileCreationPromises.delete(a);
      }
    })(), this.profileCreationPromises.set(a, s)), s;
  }
  async updateProfile(e, a) {
    const n = [];
    for (const s of this.profiles) {
      let r;
      if (e.id === s.id) s.isDefault ? a.workspaces && (r = s, r.workspaces = a.workspaces) : r = toUserDataProfile(s.id, a.name ?? s.name, s.location, this.profilesCacheHome, {
        icon: a.icon === null ? void 0 : a.icon ?? s.icon,
        transient: a.transient ?? s.isTransient,
        useDefaultFlags: a.useDefaultFlags ?? s.useDefaultFlags,
        workspaces: a.workspaces ?? s.workspaces
      }, this.defaultProfile);else if (a.workspaces) {
        const o = s.workspaces?.filter(i => !a.workspaces?.some(l => this.uriIdentityService.extUri.isEqual(i, l)));
        s.workspaces?.length !== o?.length && (r = s, r.workspaces = o);
      }
      r && n.push(r);
    }
    if (!n.length) throw e.isDefault ? new Error("Cannot update default profile") : new Error(`Profile '${e.name}' does not exist`);
    this.updateProfiles([], [], n);
    const t = this.profiles.find(s => s.id === e.id);
    if (!t) throw new Error(`Profile '${e.name}' was not updated`);
    return t;
  }
  async removeProfile(e) {
    if (e.isDefault) throw new Error("Cannot remove default profile");
    const a = this.profiles.find(t => t.id === e.id);
    if (!a) throw new Error(`Profile '${e.name}' does not exist`);
    const n = [];
    this._onWillRemoveProfile.fire({
      profile: a,
      join(t) {
        n.push(t);
      }
    });
    try {
      await Promise.allSettled(n);
    } catch (t) {
      this.logService.error(t);
    }
    this.updateProfiles([], [a], []);
    try {
      await this.fileService.del(a.cacheHome, {
        recursive: !0
      });
    } catch (t) {
      toFileOperationResult(t) !== 1 && this.logService.error(t);
    }
  }
  async setProfileForWorkspace(e, a) {
    const n = this.profiles.find(s => s.id === a.id);
    if (!n) throw new Error(`Profile '${a.name}' does not exist`);
    const t = this.getWorkspace(e);
    if (URI.isUri(t)) {
      const s = n.workspaces ? [...n.workspaces] : [];
      s.some(r => this.uriIdentityService.extUri.isEqual(r, t)) || (s.push(t), await this.updateProfile(n, {
        workspaces: s
      }));
    } else this.updateEmptyWindowAssociation(t, n, !1), this.updateStoredProfiles(this.profiles);
  }
  unsetWorkspace(e, a = !1) {
    const n = this.getWorkspace(e);
    if (URI.isUri(n)) {
      const t = this.getProfileForWorkspace(e);
      t && this.updateProfile(t, {
        workspaces: t.workspaces?.filter(s => !this.uriIdentityService.extUri.isEqual(s, n))
      });
    } else this.updateEmptyWindowAssociation(n, void 0, a), this.updateStoredProfiles(this.profiles);
  }
  async resetWorkspaces() {
    this.transientProfilesObject.emptyWindows.clear(), this.profilesObject.emptyWindows.clear();
    for (const e of this.profiles) e.workspaces = void 0;
    this.updateProfiles([], [], this.profiles), this._onDidResetWorkspaces.fire();
  }
  async cleanUp() {
    if (await this.fileService.exists(this.profilesHome)) {
      const e = await this.fileService.resolve(this.profilesHome);
      await Promise.all((e.children || []).filter(a => a.isDirectory && this.profiles.every(n => !this.uriIdentityService.extUri.isEqual(n.location, a.resource))).map(a => this.fileService.del(a.resource, {
        recursive: !0
      })));
    }
  }
  async cleanUpTransientProfiles() {
    const e = this.transientProfilesObject.profiles.filter(a => !this.isProfileAssociatedToWorkspace(a));
    await Promise.allSettled(e.map(a => this.removeProfile(a)));
  }
  getProfileForWorkspace(e) {
    const a = this.getWorkspace(e);
    return URI.isUri(a) ? this.profiles.find(n => n.workspaces?.some(t => this.uriIdentityService.extUri.isEqual(t, a))) : this.profilesObject.emptyWindows.get(a) ?? this.transientProfilesObject.emptyWindows.get(a);
  }
  getWorkspace(e) {
    return isSingleFolderWorkspaceIdentifier(e) ? e.uri : isWorkspaceIdentifier(e) ? e.configPath : e.id;
  }
  isProfileAssociatedToWorkspace(e) {
    return !!(e.workspaces?.length || [...this.profilesObject.emptyWindows.values()].some(a => this.uriIdentityService.extUri.isEqual(a.location, e.location)) || [...this.transientProfilesObject.emptyWindows.values()].some(a => this.uriIdentityService.extUri.isEqual(a.location, e.location)));
  }
  updateProfiles(e, a, n) {
    const t = [...this.profiles, ...e],
      s = this.transientProfilesObject.profiles;
    this.transientProfilesObject.profiles = [];
    const r = [];
    for (let o of t) {
      if (a.some(i => o.id === i.id)) {
        for (const i of [...this.profilesObject.emptyWindows.keys()]) o.id === this.profilesObject.emptyWindows.get(i)?.id && this.profilesObject.emptyWindows.delete(i);
        continue;
      }
      if (!o.isDefault) {
        o = n.find(l => o.id === l.id) ?? o;
        const i = s.find(l => o.id === l.id);
        if (o.isTransient) this.transientProfilesObject.profiles.push(o);else if (i) {
          for (const [l, m] of this.transientProfilesObject.emptyWindows.entries()) if (o.id === m.id) {
            this.transientProfilesObject.emptyWindows.delete(l), this.profilesObject.emptyWindows.set(l, o);
            break;
          }
        }
      }
      o.workspaces?.length === 0 && (o.workspaces = void 0), r.push(o);
    }
    this.updateStoredProfiles(r), this.triggerProfilesChanges(e, a, n);
  }
  triggerProfilesChanges(e, a, n) {
    this._onDidChangeProfiles.fire({
      added: e,
      removed: a,
      updated: n,
      all: this.profiles
    });
  }
  updateEmptyWindowAssociation(e, a, n) {
    n = a?.isTransient ? !0 : n, n ? a ? this.transientProfilesObject.emptyWindows.set(e, a) : this.transientProfilesObject.emptyWindows.delete(e) : (this.transientProfilesObject.emptyWindows.delete(e), a ? this.profilesObject.emptyWindows.set(e, a) : this.profilesObject.emptyWindows.delete(e));
  }
  updateStoredProfiles(e) {
    const a = [],
      n = {},
      t = {};
    for (const s of e) if (!s.isTransient && (s.isDefault || a.push({
      location: s.location,
      name: s.name,
      icon: s.icon,
      useDefaultFlags: s.useDefaultFlags
    }), s.workspaces)) for (const r of s.workspaces) n[r.toString()] = s.id;
    for (const [s, r] of this.profilesObject.emptyWindows.entries()) t[s.toString()] = r.id;
    this.saveStoredProfileAssociations({
      workspaces: n,
      emptyWindows: t
    }), this.saveStoredProfiles(a), this._profilesObject = void 0;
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
UserDataProfilesService.PROFILES_KEY = "userDataProfiles", UserDataProfilesService.PROFILE_ASSOCIATIONS_KEY = "profileAssociations", UserDataProfilesService = __decorate([__param(0, IEnvironmentService), __param(1, IFileService), __param(2, IUriIdentityService), __param(3, ILogService)], UserDataProfilesService);
var IS_NEW_KEY = "__$__isNewStorageMarker",
  TARGET_KEY = "__$__targetStorageMarker",
  IStorageService = createDecorator("storageService");
function loadKeyTargets(e) {
  const a = e.get(TARGET_KEY);
  if (a) try {
    return JSON.parse(a);
  } catch {}
  return Object.create(null);
}
var _AbstractStorageService = class gs extends Disposable {
  constructor(a = {
    flushInterval: gs.DEFAULT_FLUSH_INTERVAL
  }) {
    super(), this._onDidChangeValue = this._register(new PauseableEmitter()), this._onDidChangeTarget = this._register(new PauseableEmitter()), this.onDidChangeTarget = this._onDidChangeTarget.event, this._onWillSaveState = this._register(new Emitter()), this.onWillSaveState = this._onWillSaveState.event, this.runFlushWhenIdle = this._register(new MutableDisposable()), this._workspaceKeyTargets = void 0, this._profileKeyTargets = void 0, this._applicationKeyTargets = void 0, this.onDiskShouldSaveCallbacks = [], this.flushWhenIdleScheduler = this._register(new RunOnceScheduler(() => this.doFlushWhenIdle(), a.flushInterval));
  }
  get vscodeService() {
    return this;
  }
  onDidChangeValue(a, n, t) {
    return Event2.filter(this._onDidChangeValue.event, s => s.scope === a && (n === void 0 || s.key === n), t);
  }
  doFlushWhenIdle() {
    this.runFlushWhenIdle.value = runWhenGlobalIdle(() => {
      this.shouldFlushWhenIdle() && this.flush(), this.flushWhenIdleScheduler.schedule();
    });
  }
  shouldFlushWhenIdle() {
    return !0;
  }
  stopFlushWhenIdle() {
    dispose([this.runFlushWhenIdle, this.flushWhenIdleScheduler]);
  }
  initialize() {
    return this.initializationPromise || (this.initializationPromise = (async () => {
      mark("code/willInitStorage");
      try {
        await this.doInitialize();
      } finally {
        mark("code/didInitStorage");
      }
      this.flushWhenIdleScheduler.schedule();
    })()), this.initializationPromise;
  }
  emitDidChangeValue(a, n) {
    const {
      key: t,
      external: s
    } = n;
    if (t === TARGET_KEY) {
      switch (a) {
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
        scope: a
      });
    } else this._onDidChangeValue.fire({
      scope: a,
      key: t,
      target: this.getKeyTargets(a)[t],
      external: s
    });
  }
  emitWillSaveState(a) {
    this._onWillSaveState.fire({
      reason: a
    });
  }
  get(a, n, t) {
    return this.getStorage(n)?.get(a, t) ?? t;
  }
  getBoolean(a, n, t) {
    return this.getStorage(n)?.getBoolean(a, t) ?? t;
  }
  getNumber(a, n, t) {
    return this.getStorage(n)?.getNumber(a, t) ?? t;
  }
  getObject(a, n, t) {
    return this.getStorage(n)?.getObject(a, t) ?? t;
  }
  storeAll(a, n) {
    this.withPausedEmitters(() => {
      for (const t of a) this.store(t.key, t.value, t.scope, t.target, n);
    });
  }
  store(a, n, t, s, r = !1) {
    if (isUndefinedOrNull(n)) {
      this.remove(a, t, r);
      return;
    }
    this.withPausedEmitters(() => {
      this.updateKeyTarget(a, t, s), this.getStorage(t)?.set(a, n, r);
    });
  }
  remove(a, n, t = !1) {
    this.withPausedEmitters(() => {
      this.updateKeyTarget(a, n, void 0), this.getStorage(n)?.delete(a, t);
    });
  }
  withPausedEmitters(a) {
    this._onDidChangeValue.pause(), this._onDidChangeTarget.pause();
    try {
      a();
    } finally {
      this._onDidChangeValue.resume(), this._onDidChangeTarget.resume();
    }
  }
  keys(a, n) {
    const t = [],
      s = this.getKeyTargets(a);
    for (const r of Object.keys(s)) s[r] === n && t.push(r);
    return t;
  }
  updateKeyTarget(a, n, t, s = !1) {
    const r = this.getKeyTargets(n);
    typeof t == "number" ? r[a] !== t && (r[a] = t, this.getStorage(n)?.set(TARGET_KEY, JSON.stringify(r), s)) : typeof r[a] == "number" && (delete r[a], this.getStorage(n)?.set(TARGET_KEY, JSON.stringify(r), s));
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
  getKeyTargets(a) {
    switch (a) {
      case -1:
        return this.applicationKeyTargets;
      case 0:
        return this.profileKeyTargets;
      default:
        return this.workspaceKeyTargets;
    }
  }
  loadKeyTargets(a) {
    const n = this.getStorage(a);
    return n ? loadKeyTargets(n) : Object.create(null);
  }
  isNew(a) {
    return this.getBoolean(IS_NEW_KEY, a) === !0;
  }
  async collectionBulkInsert(a, n) {
    return this.getStorage(-1)?.collectionBulkInsert(a, n);
  }
  async collectionUpsertIfPreferred(a, n) {
    return this.getStorage(-1)?.collectionUpsertIfPreferred(a, n) ?? {
      applied: 0,
      rejected: n.map(t => t.pk)
    };
  }
  async collectionDeleteMany(a, n) {
    return this.getStorage(-1)?.collectionDeleteMany(a, n);
  }
  async collectionQuery(a, n) {
    return this.getStorage(-1)?.collectionQuery(a, n) ?? [];
  }
  async cursorDiskKVGet(a, n) {
    return this.getStorage(-1)?.cursorDiskKVGet(a, n);
  }
  async cursorDiskKVGetWithLogs(a) {
    return (await this.getStorage(-1)?.cursorDiskKVGetWithLogs(a)) ?? {
      result: void 0,
      logs: [`[storage] StorageService.cursorDiskKVGetWithLogs: ${a} undefined storage`]
    };
  }
  async cursorDiskKVGetBatch(a) {
    return (await this.getStorage(-1)?.cursorDiskKVGetBatch(a)) ?? [];
  }
  async cursorDiskKVSet(a, n) {
    return this.getStorage(-1)?.cursorDiskKVSet(a, n);
  }
  async cursorDiskKVSetIfAbsent(a, n) {
    return this.getStorage(-1)?.cursorDiskKVSetIfAbsent(a, n) ?? !1;
  }
  async cursorDiskKVReplaceIfEquals(a, n, t) {
    return this.getStorage(-1)?.cursorDiskKVReplaceIfEquals(a, n, t) ?? !1;
  }
  async cursorDiskKVSetBinary(a, n) {
    return this.getStorage(-1)?.cursorDiskKVSetBinary(a, n);
  }
  async cursorDiskKVSetBinaryBatch(a) {
    return this.getStorage(-1)?.cursorDiskKVSetBinaryBatch(a);
  }
  async cursorDiskKVSetBatch(a, n) {
    return (await this.getStorage(-1)?.cursorDiskKVSetBatch(a, n)) ?? !1;
  }
  async cursorDiskKVGetBinary(a) {
    return this.getStorage(-1)?.cursorDiskKVGetBinary(a);
  }
  async cursorDiskKVDelete(a, n) {
    return this.getStorage(-1)?.cursorDiskKVDelete(a, n);
  }
  async cursorDiskKVClearPrefix(a) {
    return this.getStorage(-1)?.cursorDiskKVClearPrefix(a);
  }
  async cursorDiskKVGetPrefix(a) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefix(a) ?? [];
  }
  async cursorDiskKVGetPrefixKeys(a) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefixKeys(a) ?? [];
  }
  async cursorDiskKVGetPrefixBinary(a) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefixBinary(a) ?? [];
  }
  cursorDiskKVOnShouldSave(a) {
    return this.onDiskShouldSaveCallbacks.push(a), {
      dispose: () => {
        this.onDiskShouldSaveCallbacks = this.onDiskShouldSaveCallbacks.filter(n => n !== a);
      }
    };
  }
  async flushStorage(a) {
    await this.getStorage(a)?.flush(0);
  }
  async flush(a = 0) {
    this._onWillSaveState.fire({
      reason: a
    });
    const n = this.getStorage(-1),
      t = this.getStorage(0),
      s = this.getStorage(1);
    switch (a) {
      case 0:
        for (const r of this.onDiskShouldSaveCallbacks) try {
          r(a).catch(console.error);
        } catch {}
        await Promises.settled([n?.whenFlushed() ?? Promise.resolve(), t?.whenFlushed() ?? Promise.resolve(), s?.whenFlushed() ?? Promise.resolve()]);
        break;
      case 1:
        for (const r of this.onDiskShouldSaveCallbacks) try {
          await r(a);
        } catch (o) {
          console.error(o);
        }
        await Promises.settled([n?.flush(0) ?? Promise.resolve(), t?.flush(0) ?? Promise.resolve(), s?.flush(0) ?? Promise.resolve()]);
        break;
    }
  }
  async log() {
    const a = this.getStorage(-1)?.items ?? new Map(),
      n = this.getStorage(0)?.items ?? new Map(),
      t = this.getStorage(1)?.items ?? new Map();
    return logStorage(a, n, t, this.getLogDetails(-1) ?? "", this.getLogDetails(0) ?? "", this.getLogDetails(1) ?? "");
  }
  async optimize(a, n) {
    return await this.flush(), this.getStorage(a)?.optimize(n);
  }
  async getStorageStats(a) {
    return this.getStorage(a)?.getStorageStats();
  }
  async getVacuumState(a) {
    return this.getStorage(a)?.getVacuumState();
  }
  async getStorageSizeBreakdown(a, n) {
    return this.getStorage(a)?.getStorageSizeBreakdown(n);
  }
  async cancelStorageSizeBreakdown(a) {
    await this.getStorage(a)?.cancelStorageSizeBreakdown();
  }
  async switch(a, n) {
    return this.emitWillSaveState(0), isUserDataProfile(a) ? this.switchToProfile(a, n) : this.switchToWorkspace(a, n);
  }
  canSwitchProfile(a, n) {
    return !(a.id === n.id || isProfileUsingDefaultStorage(n) && isProfileUsingDefaultStorage(a));
  }
  switchData(a, n, t) {
    this.withPausedEmitters(() => {
      const s = new Set();
      for (const [r, o] of a) s.add(r), n.get(r) !== o && this.emitDidChangeValue(t, {
        key: r,
        external: !0
      });
      for (const [r] of n.items) s.has(r) || this.emitDidChangeValue(t, {
        key: r,
        external: !0
      });
    });
  }
};
_AbstractStorageService.DEFAULT_FLUSH_INTERVAL = 60 * 1e3;
function isProfileUsingDefaultStorage(e) {
  return e.isDefault || !!e.useDefaultFlags?.globalState;
}
async function logStorage(e, a, n, t, s, r) {
  const o = v => {
      try {
        return JSON.parse(v);
      } catch {
        return v;
      }
    },
    i = new Map(),
    l = new Map();
  e.forEach((v, g) => {
    i.set(g, v), l.set(g, o(v));
  });
  const m = new Map(),
    d = new Map();
  a.forEach((v, g) => {
    m.set(g, v), d.set(g, o(v));
  });
  const c = new Map(),
    u = new Map();
  n.forEach((v, g) => {
    c.set(g, v), u.set(g, o(v));
  }), console.group(t !== s ? `Storage: Application (path: ${t})` : `Storage: Application & Profile (path: ${t}, default profile)`);
  const _ = [];
  if (i.forEach((v, g) => {
    _.push({
      key: g,
      value: v
    });
  }), console.table(_), console.groupEnd(), console.log(l), t !== s) {
    console.group(`Storage: Profile (path: ${s}, profile specific)`);
    const v = [];
    m.forEach((g, h) => {
      v.push({
        key: h,
        value: g
      });
    }), console.table(v), console.groupEnd(), console.log(d);
  }
  console.group(`Storage: Workspace (path: ${r})`);
  const T = [];
  c.forEach((v, g) => {
    T.push({
      key: g,
      value: v
    });
  }), console.table(T), console.groupEnd(), console.log(u);
}
var MISMATCH_LOCAL_PORT_COOLDOWN = 10 * 1e3,
  TUNNELS_TO_RESTORE = "remote.tunnels.toRestore",
  TUNNELS_TO_RESTORE_EXPIRATION = "remote.tunnels.toRestoreExpiration",
  RESTORE_EXPIRATION_TIME = 1e3 * 60 * 60 * 24 * 14,
  ACTIVATION_EVENT = "onTunnel",
  forwardedPortsFeaturesEnabled = new RawContextKey("forwardedPortsViewEnabled", !1, localize(12993, null)),
  forwardedPortsViewEnabled = new RawContextKey("forwardedPortsViewOnlyEnabled", !1, localize(12994, null));
function parseAddress(e) {
  const a = e.match(/^([a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*:)?([0-9]+)$/);
  if (a) return {
    host: a[1]?.substring(0, a[1].length - 1) || "localhost",
    port: Number(a[2])
  };
}
var UserTunnelSource = {
    source: 0,
    description: localize(12995, null)
  },
  AutoTunnelSource = {
    source: 1,
    description: localize(12996, null)
  };
function mapHasAddress(e, a, n) {
  const t = e.get(makeAddress(a, n));
  if (t) return t;
  if (isLocalhost(a)) for (const s of LOCALHOST_ADDRESSES) {
    const r = makeAddress(s, n);
    if (e.has(r)) return e.get(r);
  } else if (isAllInterfaces(a)) for (const s of ALL_INTERFACES_ADDRESSES) {
    const r = makeAddress(s, n);
    if (e.has(r)) return e.get(r);
  }
}
function mapHasAddressLocalhostOrAllInterfaces(e, a, n) {
  const t = mapHasAddress(e, a, n);
  if (t) return t;
  const s = isAllInterfaces(a) ? "localhost" : isLocalhost(a) ? "0.0.0.0" : void 0;
  if (s) return mapHasAddress(e, s, n);
}
function makeAddress(e, a) {
  return e + ":" + a;
}
function isCandidatePort(e) {
  return e && "host" in e && typeof e.host == "string" && "port" in e && typeof e.port == "number" && (!("detail" in e) || typeof e.detail == "string") && (!("pid" in e) || typeof e.pid == "string");
}
var _PortsAttributes = class Ce extends Disposable {
  constructor(a) {
    super(), this.configurationService = a, this.portsAttributes = [], this._onDidChangeAttributes = this._register(new Emitter()), this.onDidChangeAttributes = this._onDidChangeAttributes.event, this._register(a.onDidChangeConfiguration(n => {
      (n.affectsConfiguration(Ce.SETTING) || n.affectsConfiguration(Ce.DEFAULTS)) && this.updateAttributes();
    })), this.updateAttributes();
  }
  updateAttributes() {
    this.portsAttributes = this.readSetting(), this._onDidChangeAttributes.fire();
  }
  getAttributes(a, n, t) {
    let s = this.findNextIndex(a, n, t, this.portsAttributes, 0);
    const r = {
      label: void 0,
      onAutoForward: void 0,
      elevateIfNeeded: void 0,
      requireLocalPort: void 0,
      protocol: void 0
    };
    for (; s >= 0;) {
      const o = this.portsAttributes[s];
      o.key === a ? (r.onAutoForward = o.onAutoForward ?? r.onAutoForward, r.elevateIfNeeded = o.elevateIfNeeded !== void 0 ? o.elevateIfNeeded : r.elevateIfNeeded, r.label = o.label ?? r.label, r.requireLocalPort = o.requireLocalPort, r.protocol = o.protocol) : (r.onAutoForward = r.onAutoForward ?? o.onAutoForward, r.elevateIfNeeded = r.elevateIfNeeded !== void 0 ? r.elevateIfNeeded : o.elevateIfNeeded, r.label = r.label ?? o.label, r.requireLocalPort = r.requireLocalPort !== void 0 ? r.requireLocalPort : void 0, r.protocol = r.protocol ?? o.protocol), s = this.findNextIndex(a, n, t, this.portsAttributes, s + 1);
    }
    return r.onAutoForward !== void 0 || r.elevateIfNeeded !== void 0 || r.label !== void 0 || r.requireLocalPort !== void 0 || r.protocol !== void 0 ? r : this.getOtherAttributes();
  }
  hasStartEnd(a) {
    return a.start !== void 0 && a.end !== void 0;
  }
  hasHostAndPort(a) {
    return a.host !== void 0 && a.port !== void 0 && isString(a.host) && isNumber(a.port);
  }
  findNextIndex(a, n, t, s, r) {
    if (r >= s.length) return -1;
    const o = !isLocalhost(n) && !isAllInterfaces(n),
      l = s.slice(r).findIndex(m => isNumber(m.key) ? o ? !1 : m.key === a : this.hasStartEnd(m.key) ? o ? !1 : a >= m.key.start && a <= m.key.end : this.hasHostAndPort(m.key) ? a === m.key.port && n === m.key.host : t ? m.key.test(t) : !1);
    return l >= 0 ? l + r : -1;
  }
  readSetting() {
    const a = this.configurationService.getValue(Ce.SETTING);
    if (!a || !isObject(a)) return [];
    const n = [];
    for (const s in a) {
      if (s === void 0) continue;
      const r = a[s];
      let o;
      if (Number(s)) o = Number(s);else if (isString(s)) if (Ce.RANGE.test(s)) {
        const i = s.match(Ce.RANGE);
        o = {
          start: Number(i[1]),
          end: Number(i[2])
        };
      } else if (Ce.HOST_AND_PORT.test(s)) {
        const i = s.match(Ce.HOST_AND_PORT);
        o = {
          host: i[1],
          port: Number(i[2])
        };
      } else {
        let i;
        try {
          i = RegExp(s);
        } catch {}
        i && (o = i);
      }
      o && n.push({
        key: o,
        elevateIfNeeded: r.elevateIfNeeded,
        onAutoForward: r.onAutoForward,
        label: r.label,
        requireLocalPort: r.requireLocalPort,
        protocol: r.protocol
      });
    }
    const t = this.configurationService.getValue(Ce.DEFAULTS);
    return t && (this.defaultPortAttributes = {
      elevateIfNeeded: t.elevateIfNeeded,
      label: t.label,
      onAutoForward: t.onAutoForward,
      requireLocalPort: t.requireLocalPort,
      protocol: t.protocol
    }), this.sortAttributes(n);
  }
  sortAttributes(a) {
    function n(t, s) {
      return isNumber(t.key) ? t.key : s.hasStartEnd(t.key) ? t.key.start : s.hasHostAndPort(t.key) ? t.key.port : Number.MAX_VALUE;
    }
    return a.sort((t, s) => n(t, this) - n(s, this));
  }
  getOtherAttributes() {
    return this.defaultPortAttributes;
  }
  static providedActionToAction(a) {
    switch (a) {
      case ProvidedOnAutoForward.Notify:
        return "notify";
      case ProvidedOnAutoForward.OpenBrowser:
        return "openBrowser";
      case ProvidedOnAutoForward.OpenBrowserOnce:
        return "openBrowserOnce";
      case ProvidedOnAutoForward.OpenPreview:
        return "openPreview";
      case ProvidedOnAutoForward.Silent:
        return "silent";
      case ProvidedOnAutoForward.Ignore:
        return "ignore";
      default:
        return;
    }
  }
  async addAttributes(a, n, t) {
    const r = this.configurationService.inspect(Ce.SETTING).userRemoteValue;
    let o;
    !r || !isObject(r) ? o = {} : o = deepClone(r), o[`${a}`] || (o[`${a}`] = {});
    for (const i in n) o[`${a}`][i] = n[i];
    return this.configurationService.updateValue(Ce.SETTING, o, t);
  }
};
_PortsAttributes.SETTING = "remote.portsAttributes", _PortsAttributes.DEFAULTS = "remote.otherPortsAttributes", _PortsAttributes.RANGE = /^(\d+)\-(\d+)$/, _PortsAttributes.HOST_AND_PORT = /^([a-z0-9\-]+):(\d{1,5})$/;