var Mi,
  GP,
  B9e,
  Pjc,
  Ljc,
  xb,
  swi,
  U9e,
  owi,
  Ios,
  $9e,
  qT,
  cft,
  dBt,
  U3,
  h$,
  hBt,
  xos,
  Aos,
  Ros,
  Njc,
  Mg,
  rve,
  sve,
  zT,
  Wi = W({
    "files.js"() {
      "use strict";

      I(), ii(), gee(), ga(), Ls(), Ir(), Qt(), ut(), nt(), qn(), hi(), zC(), Mi = vn("fileService"), GP = (e => (e[e.Unknown = 0] = "Unknown", e[e.File = 1] = "File", e[e.Directory = 2] = "Directory", e[e.SymbolicLink = 64] = "SymbolicLink", e))(GP || {}), B9e = (e => (e[e.Readonly = 1] = "Readonly", e[e.Locked = 2] = "Locked", e))(B9e || {}), Pjc = 4, Ljc = 2 * Pjc, xb = (e => (e.FileExists = "EntryExists", e.FileNotFound = "EntryNotFound", e.FileNotADirectory = "EntryNotADirectory", e.FileIsADirectory = "EntryIsADirectory", e.FileExceedsStorageQuota = "EntryExceedsStorageQuota", e.FileTooLarge = "EntryTooLarge", e.FileWriteLocked = "EntryWriteLocked", e.NoPermissions = "NoPermissions", e.Unavailable = "Unavailable", e.Unknown = "Unknown", e))(xb || {}), swi = class PKm extends Error {
        constructor(t, n) {
          super(t), this.code = n;
        }
        static create(t, n) {
          const i = new PKm(t.toString(), n);
          return Ajc(i, n), i;
        }
      }, U9e = class {
        constructor(e, t, n) {
          this.resource = e, this.operation = t, this.target = n;
        }
        isOperation(e) {
          return this.operation === e;
        }
      }, owi = (e => (e[e.UPDATED = 0] = "UPDATED", e[e.ADDED = 1] = "ADDED", e[e.DELETED = 2] = "DELETED", e))(owi || {}), Ios = class ePr {
        constructor(t, n) {
          this.ignorePathCasing = n, this.correlationId = void 0, this.added = new zf(() => {
            const i = I6.forUris(() => this.ignorePathCasing);
            return i.fill(this.rawAdded.map(r => [r, !0])), i;
          }), this.updated = new zf(() => {
            const i = I6.forUris(() => this.ignorePathCasing);
            return i.fill(this.rawUpdated.map(r => [r, !0])), i;
          }), this.deleted = new zf(() => {
            const i = I6.forUris(() => this.ignorePathCasing);
            return i.fill(this.rawDeleted.map(r => [r, !0])), i;
          }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
          for (const i of t) {
            switch (i.type) {
              case 1:
                this.rawAdded.push(i.resource);
                break;
              case 0:
                this.rawUpdated.push(i.resource);
                break;
              case 2:
                this.rawDeleted.push(i.resource);
                break;
            }
            this.correlationId !== ePr.MIXED_CORRELATION && (typeof i.cId == "number" ? this.correlationId === void 0 ? this.correlationId = i.cId : this.correlationId !== i.cId && (this.correlationId = ePr.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = ePr.MIXED_CORRELATION));
          }
        }
        contains(t, ...n) {
          return this.doContains(t, {
            includeChildren: !1
          }, ...n);
        }
        affects(t, ...n) {
          return this.doContains(t, {
            includeChildren: !0
          }, ...n);
        }
        doContains(t, n, ...i) {
          if (!t) return !1;
          const r = i.length > 0;
          return !!((!r || i.includes(1)) && (this.added.value.get(t) || n.includeChildren && this.added.value.findSuperstr(t)) || (!r || i.includes(0)) && (this.updated.value.get(t) || n.includeChildren && this.updated.value.findSuperstr(t)) || (!r || i.includes(2)) && (this.deleted.value.findSubstr(t) || n.includeChildren && this.deleted.value.findSuperstr(t)));
        }
        gotAdded() {
          return this.rawAdded.length > 0;
        }
        gotDeleted() {
          return this.rawDeleted.length > 0;
        }
        gotUpdated() {
          return this.rawUpdated.length > 0;
        }
        correlates(t) {
          return this.correlationId === t;
        }
        hasCorrelation() {
          return typeof this.correlationId == "number";
        }
      }, Ios.MIXED_CORRELATION = null, $9e = Ios, qT = class extends Error {
        constructor(e, t, n) {
          super(e), this.fileOperationResult = t, this.options = n;
        }
      }, cft = class extends qT {
        constructor(e, t, n, i) {
          super(e, t, i), this.fileOperationResult = t, this.size = n;
        }
      }, dBt = class extends qT {
        constructor(e, t, n) {
          super(e, 2, n), this.stat = t;
        }
      }, U3 = {
        OFF: "off",
        AFTER_DELAY: "afterDelay",
        ON_FOCUS_CHANGE: "onFocusChange",
        ON_WINDOW_CHANGE: "onWindowChange"
      }, h$ = {
        OFF: "off",
        ON_EXIT: "onExit",
        ON_EXIT_AND_WINDOW_CLOSE: "onExitAndWindowClose"
      }, hBt = "files.associations", xos = "files.exclude", Aos = "files.readonlyInclude", Ros = "files.readonlyExclude", Njc = "files.readonlyFromPermissions", Mg = (e => (e[e.FILE = 0] = "FILE", e[e.FOLDER = 1] = "FOLDER", e[e.ROOT_FOLDER = 2] = "ROOT_FOLDER", e[e.PULL_REQUEST = 3] = "PULL_REQUEST", e))(Mg || {}), rve = "", sve = class rVe {
        static formatSize(t) {
          return R0(t) || (t = 0), t < rVe.KB ? k(2024, null, t.toFixed(0)) : t < rVe.MB ? k(2025, null, (t / rVe.KB).toFixed(2)) : t < rVe.GB ? k(2026, null, (t / rVe.MB).toFixed(2)) : t < rVe.TB ? k(2027, null, (t / rVe.GB).toFixed(2)) : k(2028, null, (t / rVe.TB).toFixed(2));
        }
      }, sve.KB = 1024, sve.MB = sve.KB * sve.KB, sve.GB = sve.MB * sve.KB, sve.TB = sve.GB * sve.KB, zT = sve;
    }
  });
function hp(e) {
  const t = e;
  return typeof t?.id == "string" && Ae.isUri(t.uri);
}
function fee(e) {
  return typeof e?.id == "string" && !hp(e) && !mk(e);
}
function fS(e, t) {
  if (typeof e == "string" || typeof e > "u") return typeof e == "string" ? {
    id: du(e)
  } : t ? Ojc : p$;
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
function mk(e) {
  const t = e;
  return typeof t?.id == "string" && Ae.isUri(t.configPath);
}
function GCe(e) {
  const t = e;
  if (t?.uri) return {
    id: t.id,
    uri: Ae.revive(t.uri)
  };
  const n = e;
  if (n?.configPath) return {
    id: n.id,
    configPath: Ae.revive(n.configPath)
  };
  if (e?.id) return {
    id: e.id
  };
}
function pBt(e) {
  const t = e;
  return !!(t && typeof t == "object" && typeof t.id == "string" && Array.isArray(t.folders));
}
function jCe(e) {
  const t = e;
  return !!(t && typeof t == "object" && Ae.isUri(t.uri) && typeof t.name == "string" && typeof t.toResource == "function");
}
function awi(e) {
  return new lwi({
    uri: e,
    index: 0,
    name: _D(e)
  }, {
    uri: e.toString()
  });
}
function VCe(e, t) {
  return eUc.isEqualOrParent(e, t.untitledWorkspacesHome);
}
function EMe(e) {
  let t;
  return Ae.isUri(e) ? t = e : t = e.configuration, t?.scheme === ft.tmp;
}
function HHg(e) {
  return e.id === $jc;
}
function cwi(e, t) {
  return !VCe(e, t) && !EMe(e);
}
function mBt(e) {
  return (typeof e == "string" ? fD(e) : o1(e)) === ove;
}
var ei,
  Ojc,
  p$,
  Fjc,
  lwi,
  vee,
  ove,
  Bjc,
  Ujc,
  $jc,
  di = W({
    "workspace.js"() {
      "use strict";

      I(), ut(), ga(), gee(), Ui(), Qt(), nt(), hi(), ei = vn("contextService"), Ojc = {
        id: "ext-dev"
      }, p$ = {
        id: "empty-window"
      }, Fjc = class {
        constructor(e, t, n, i, r) {
          this._id = e, this._transient = n, this._configuration = i, this.ignorePathCasing = r, this.foldersMap = I6.forUris(this.ignorePathCasing, () => !0), this.folders = t;
        }
        get folders() {
          return this._folders;
        }
        set folders(e) {
          this._folders = e, this.updateFoldersMap();
        }
        update(e) {
          this._id = e.id, this._configuration = e.configuration, this._transient = e.transient, this.ignorePathCasing = e.ignorePathCasing, this.folders = e.folders;
        }
        get id() {
          return this._id;
        }
        get transient() {
          return this._transient;
        }
        get configuration() {
          return this._configuration;
        }
        set configuration(e) {
          this._configuration = e;
        }
        getFolder(e) {
          return e && this.foldersMap.findSubstr(e) || null;
        }
        updateFoldersMap() {
          this.foldersMap = I6.forUris(this.ignorePathCasing, () => !0);
          for (const e of this.folders) this.foldersMap.set(e.uri, e);
        }
        toJSON() {
          return {
            id: this.id,
            folders: this.folders,
            transient: this.transient,
            configuration: this.configuration
          };
        }
      }, lwi = class {
        constructor(e, t) {
          this.raw = t, this.uri = e.uri, this.index = e.index, this.name = e.name;
        }
        toResource(e) {
          return Zr(this.uri, e);
        }
        toJSON() {
          return {
            uri: this.uri,
            name: this.name,
            index: this.index
          };
        }
      }, vee = "code-workspace", ove = `.${vee}`, Bjc = [{
        name: k(2692, null),
        extensions: [vee]
      }], Ujc = "workspace.json", $jc = "4064f6ec-cb38-4ad0-af64-ee6467e63c82";
    }
  }),
  xa,
  ul = W({
    "uriIdentity.js"() {
      "use strict";

      I(), nt(), xa = vn("IUriIdentityService");
    }
  });
function Kbn(e) {
  return Hjc.test(e);
}
function WHg(e) {
  const t = e.replace(/-/g, "").toLowerCase();
  if (t.length !== 32) throw new Error(`Invalid UUID: ${e}`);
  const n = new Uint8Array(16);
  for (let i = 0; i < 16; i++) n[i] = parseInt(t.slice(i * 2, i * 2 + 2), 16);
  return n;
}
function GHg(e) {
  if (e.length !== 16) throw new Error("Invalid UUID byte length");
  let t = "";
  for (let n = 0; n < 16; n++) (n === 4 || n === 6 || n === 8 || n === 10) && (t += "-"), t += m$[e[n]];
  return t;
}
async function uwi(e, t) {
  const n = WHg(t),
    i = new TextEncoder().encode(e),
    r = new Uint8Array(n.length + i.length);
  r.set(n, 0), r.set(i, n.length);
  const s = await crypto.subtle.digest("SHA-1", r),
    a = new Uint8Array(s).slice(0, 16);
  return a[6] = a[6] & 15 | 80, a[8] = a[8] & 63 | 128, GHg(a);
}
var Hjc,
  Wjc,
  m$,
  zn,
  eo = W({
    "uuid.js"() {
      "use strict";

      I(), Hjc = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Wjc = "00000000-0000-0000-0000-000000000000", m$ = [];
      for (let e = 0; e < 256; e++) m$.push(e.toString(16).padStart(2, "0"));
      zn = (function () {
        if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
        const e = new Uint8Array(16);
        return function () {
          crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
          let n = 0,
            i = "";
          return i += m$[e[n++]], i += m$[e[n++]], i += m$[e[n++]], i += m$[e[n++]], i += "-", i += m$[e[n++]], i += m$[e[n++]], i += "-", i += m$[e[n++]], i += m$[e[n++]], i += "-", i += m$[e[n++]], i += m$[e[n++]], i += "-", i += m$[e[n++]], i += m$[e[n++]], i += m$[e[n++]], i += m$[e[n++]], i += m$[e[n++]], i += m$[e[n++]], i;
        };
      })();
    }
  });
function AYe(e) {
  const t = e;
  return !!(t && typeof t == "object" && typeof t.id == "string" && typeof t.isDefault == "boolean" && typeof t.name == "string" && Ae.isUri(t.location) && Ae.isUri(t.globalStorageHome) && Ae.isUri(t.settingsResource) && Ae.isUri(t.keybindingsResource) && Ae.isUri(t.tasksResource) && Ae.isUri(t.snippetsHome) && Ae.isUri(t.promptsHome) && Ae.isUri(t.extensionsResource));
}
function ave(e, t) {
  return {
    id: e.id,
    isDefault: e.isDefault,
    name: e.name,
    icon: e.icon,
    location: Ae.revive(e.location).with({
      scheme: t
    }),
    globalStorageHome: Ae.revive(e.globalStorageHome).with({
      scheme: t
    }),
    settingsResource: Ae.revive(e.settingsResource).with({
      scheme: t
    }),
    keybindingsResource: Ae.revive(e.keybindingsResource).with({
      scheme: t
    }),
    tasksResource: Ae.revive(e.tasksResource).with({
      scheme: t
    }),
    snippetsHome: Ae.revive(e.snippetsHome).with({
      scheme: t
    }),
    promptsHome: Ae.revive(e.promptsHome).with({
      scheme: t
    }),
    extensionsResource: Ae.revive(e.extensionsResource).with({
      scheme: t
    }),
    cacheHome: Ae.revive(e.cacheHome).with({
      scheme: t
    }),
    useDefaultFlags: e.useDefaultFlags,
    isTransient: e.isTransient,
    workspaces: e.workspaces?.map(n => Ae.revive(n))
  };
}
function gBt(e, t, n, i, r, s) {
  return {
    id: e,
    name: t,
    location: n,
    isDefault: !1,
    icon: r?.icon,
    globalStorageHome: s && r?.useDefaultFlags?.globalState ? s.globalStorageHome : Zr(n, "globalStorage"),
    settingsResource: s && r?.useDefaultFlags?.settings ? s.settingsResource : Zr(n, "settings.json"),
    keybindingsResource: s && r?.useDefaultFlags?.keybindings ? s.keybindingsResource : Zr(n, "keybindings.json"),
    tasksResource: s && r?.useDefaultFlags?.tasks ? s.tasksResource : Zr(n, "tasks.json"),
    snippetsHome: s && r?.useDefaultFlags?.snippets ? s.snippetsHome : Zr(n, "snippets"),
    promptsHome: s && r?.useDefaultFlags?.prompts ? s.promptsHome : Zr(n, "prompts"),
    extensionsResource: s && r?.useDefaultFlags?.extensions ? s.extensionsResource : Zr(n, "extensions.json"),
    cacheHome: Zr(i, e),
    useDefaultFlags: r?.useDefaultFlags,
    isTransient: r?.transient,
    workspaces: r?.workspaces
  };
}
var zb,
  Ybn,
  SC = W({
    "userDataProfile.js"() {
      "use strict";

      I(), t_(), Ct(), we(), Ui(), Qt(), ut(), tf(), Wi(), nt(), Xn(), di(), ul(), gn(), eo(), Ls(), Ir(), zb = vn("IUserDataProfilesService"), Ybn = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.environmentService = e, this.fileService = t, this.uriIdentityService = n, this.logService = i, this._onDidChangeProfiles = this._register(new be()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._onWillCreateProfile = this._register(new be()), this.onWillCreateProfile = this._onWillCreateProfile.event, this._onWillRemoveProfile = this._register(new be()), this.onWillRemoveProfile = this._onWillRemoveProfile.event, this._onDidResetWorkspaces = this._register(new be()), this.onDidResetWorkspaces = this._onDidResetWorkspaces.event, this.profileCreationPromises = new Map(), this.transientProfilesObject = {
            profiles: [],
            emptyWindows: new Map()
          }, this.profilesHome = Zr(this.environmentService.userRoamingDataHome, "profiles"), this.profilesCacheHome = Zr(this.environmentService.cacheHome, "CachedProfilesData");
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
              for (const i of this.getStoredProfiles()) {
                if (!i.name || !ns(i.name) || !i.location) {
                  this.logService.warn("Skipping the invalid stored profile", i.location || i.name);
                  continue;
                }
                t.push(gBt(_o(i.location), i.name, i.location, this.profilesCacheHome, {
                  icon: i.icon,
                  useDefaultFlags: i.useDefaultFlags
                }, e));
              }
            } catch (i) {
              this.logService.error(i);
            }
            const n = new Map();
            if (t.length) try {
              const i = this.getStoredProfileAssociations();
              if (i.workspaces) for (const [r, s] of Object.entries(i.workspaces)) {
                const o = Ae.parse(r),
                  a = t.find(c => c.id === s);
                if (a) {
                  const c = a.workspaces ? a.workspaces.slice(0) : [];
                  c.push(o), a.workspaces = c;
                }
              }
              if (i.emptyWindows) for (const [r, s] of Object.entries(i.emptyWindows)) {
                const o = t.find(a => a.id === s);
                o && n.set(r, o);
              }
            } catch (i) {
              this.logService.error(i);
            }
            this._profilesObject = {
              profiles: t,
              emptyWindows: n
            };
          }
          return this._profilesObject;
        }
        createDefaultProfile() {
          const e = gBt("__default__profile__", k(2635, null), this.environmentService.userRoamingDataHome, this.profilesCacheHome);
          return {
            ...e,
            extensionsResource: this.getDefaultProfileExtensionsLocation() ?? e.extensionsResource,
            isDefault: !0
          };
        }
        async createTransientProfile(e) {
          const t = "Temp",
            n = new RegExp(`${KC(t)}\\s(\\d+)`);
          let i = 0;
          for (const s of this.profiles) {
            const o = n.exec(s.name),
              a = o ? parseInt(o[1]) : 0;
            i = a > i ? a : i;
          }
          const r = `${t} ${i + 1}`;
          return this.createProfile(vC(zn()).toString(16), r, {
            transient: !0
          }, e);
        }
        async createNamedProfile(e, t, n) {
          return this.createProfile(vC(zn()).toString(16), e, t, n);
        }
        async createProfile(e, t, n, i) {
          return await this.doCreateProfile(e, t, n, i);
        }
        async doCreateProfile(e, t, n, i) {
          if (!ns(t) || !t) throw new Error("Name of the profile is mandatory and must be of type `string`");
          let r = this.profileCreationPromises.get(t);
          return r || (r = (async () => {
            try {
              if (this.profiles.find(l => l.id === e || !l.isTransient && !n?.transient && l.name === t)) throw new Error(`Profile with ${t} name already exists`);
              const o = i ? this.getWorkspace(i) : void 0;
              Ae.isUri(o) && (n = {
                ...n,
                workspaces: [o]
              });
              const a = gBt(e, t, Zr(this.profilesHome, e), this.profilesCacheHome, n, this.defaultProfile);
              await this.fileService.createFolder(a.location);
              const c = [];
              return this._onWillCreateProfile.fire({
                profile: a,
                join(l) {
                  c.push(l);
                }
              }), await Lm.settled(c), o && !Ae.isUri(o) && this.updateEmptyWindowAssociation(o, a, !!a.isTransient), this.updateProfiles([a], [], []), a;
            } finally {
              this.profileCreationPromises.delete(t);
            }
          })(), this.profileCreationPromises.set(t, r)), r;
        }
        async updateProfile(e, t) {
          const n = [];
          for (const r of this.profiles) {
            let s;
            if (e.id === r.id) r.isDefault ? t.workspaces && (s = r, s.workspaces = t.workspaces) : s = gBt(r.id, t.name ?? r.name, r.location, this.profilesCacheHome, {
              icon: t.icon === null ? void 0 : t.icon ?? r.icon,
              transient: t.transient ?? r.isTransient,
              useDefaultFlags: t.useDefaultFlags ?? r.useDefaultFlags,
              workspaces: t.workspaces ?? r.workspaces
            }, this.defaultProfile);else if (t.workspaces) {
              const o = r.workspaces?.filter(a => !t.workspaces?.some(c => this.uriIdentityService.extUri.isEqual(a, c)));
              r.workspaces?.length !== o?.length && (s = r, s.workspaces = o);
            }
            s && n.push(s);
          }
          if (!n.length) throw e.isDefault ? new Error("Cannot update default profile") : new Error(`Profile '${e.name}' does not exist`);
          this.updateProfiles([], [], n);
          const i = this.profiles.find(r => r.id === e.id);
          if (!i) throw new Error(`Profile '${e.name}' was not updated`);
          return i;
        }
        async removeProfile(e) {
          if (e.isDefault) throw new Error("Cannot remove default profile");
          const t = this.profiles.find(i => i.id === e.id);
          if (!t) throw new Error(`Profile '${e.name}' does not exist`);
          const n = [];
          this._onWillRemoveProfile.fire({
            profile: t,
            join(i) {
              n.push(i);
            }
          });
          try {
            await Promise.allSettled(n);
          } catch (i) {
            this.logService.error(i);
          }
          this.updateProfiles([], [t], []);
          try {
            await this.fileService.del(t.cacheHome, {
              recursive: !0
            });
          } catch (i) {
            ZO(i) !== 1 && this.logService.error(i);
          }
        }
        async setProfileForWorkspace(e, t) {
          const n = this.profiles.find(r => r.id === t.id);
          if (!n) throw new Error(`Profile '${t.name}' does not exist`);
          const i = this.getWorkspace(e);
          if (Ae.isUri(i)) {
            const r = n.workspaces ? [...n.workspaces] : [];
            r.some(s => this.uriIdentityService.extUri.isEqual(s, i)) || (r.push(i), await this.updateProfile(n, {
              workspaces: r
            }));
          } else this.updateEmptyWindowAssociation(i, n, !1), this.updateStoredProfiles(this.profiles);
        }
        unsetWorkspace(e, t = !1) {
          const n = this.getWorkspace(e);
          if (Ae.isUri(n)) {
            const i = this.getProfileForWorkspace(e);
            i && this.updateProfile(i, {
              workspaces: i.workspaces?.filter(r => !this.uriIdentityService.extUri.isEqual(r, n))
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
          return Ae.isUri(t) ? this.profiles.find(n => n.workspaces?.some(i => this.uriIdentityService.extUri.isEqual(i, t))) : this.profilesObject.emptyWindows.get(t) ?? this.transientProfilesObject.emptyWindows.get(t);
        }
        getWorkspace(e) {
          return hp(e) ? e.uri : mk(e) ? e.configPath : e.id;
        }
        isProfileAssociatedToWorkspace(e) {
          return !!(e.workspaces?.length || [...this.profilesObject.emptyWindows.values()].some(t => this.uriIdentityService.extUri.isEqual(t.location, e.location)) || [...this.transientProfilesObject.emptyWindows.values()].some(t => this.uriIdentityService.extUri.isEqual(t.location, e.location)));
        }
        updateProfiles(e, t, n) {
          const i = [...this.profiles, ...e],
            r = this.transientProfilesObject.profiles;
          this.transientProfilesObject.profiles = [];
          const s = [];
          for (let o of i) {
            if (t.some(a => o.id === a.id)) {
              for (const a of [...this.profilesObject.emptyWindows.keys()]) o.id === this.profilesObject.emptyWindows.get(a)?.id && this.profilesObject.emptyWindows.delete(a);
              continue;
            }
            if (!o.isDefault) {
              o = n.find(c => o.id === c.id) ?? o;
              const a = r.find(c => o.id === c.id);
              if (o.isTransient) this.transientProfilesObject.profiles.push(o);else if (a) {
                for (const [c, l] of this.transientProfilesObject.emptyWindows.entries()) if (o.id === l.id) {
                  this.transientProfilesObject.emptyWindows.delete(c), this.profilesObject.emptyWindows.set(c, o);
                  break;
                }
              }
            }
            o.workspaces?.length === 0 && (o.workspaces = void 0), s.push(o);
          }
          this.updateStoredProfiles(s), this.triggerProfilesChanges(e, t, n);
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
            i = {};
          for (const r of e) if (!r.isTransient && (r.isDefault || t.push({
            location: r.location,
            name: r.name,
            icon: r.icon,
            useDefaultFlags: r.useDefaultFlags
          }), r.workspaces)) for (const s of r.workspaces) n[s.toString()] = r.id;
          for (const [r, s] of this.profilesObject.emptyWindows.entries()) i[r.toString()] = s.id;
          this.saveStoredProfileAssociations({
            workspaces: n,
            emptyWindows: i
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
      }, Ybn.PROFILES_KEY = "userDataProfiles", Ybn.PROFILE_ASSOCIATIONS_KEY = "profileAssociations", Ybn = re([C(0, rv), C(1, Mi), C(2, xa), C(3, Gn)], Ybn);
    }
  }),
  Gjc = {};
rc(Gjc, {
  AbstractStorageService: () => Zbn,
  IS_NEW_KEY: () => Mos,
  IStorageService: () => _n,
  InMemoryStorageService: () => Pos,
  StorageScope: () => vBt,
  StorageTarget: () => dwi,
  TARGET_KEY: () => fBt,
  WillSaveStateReason: () => TY,
  isProfileUsingDefaultStorage: () => Xbn,
  loadKeyTargets: () => jjc,
  logStorage: () => Vjc
});
function jjc(e) {
  const t = e.get(fBt);
  if (t) try {
    return JSON.parse(t);
  } catch {}
  return Object.create(null);
}
function Xbn(e) {
  return e.isDefault || !!e.useDefaultFlags?.globalState;
}
async function Vjc(e, t, n, i, r, s) {
  const o = v => {
      try {
        return JSON.parse(v);
      } catch {
        return v;
      }
    },
    a = new Map(),
    c = new Map();
  e.forEach((v, b) => {
    a.set(b, v), c.set(b, o(v));
  });
  const l = new Map(),
    u = new Map();
  t.forEach((v, b) => {
    l.set(b, v), u.set(b, o(v));
  });
  const h = new Map(),
    p = new Map();
  n.forEach((v, b) => {
    h.set(b, v), p.set(b, o(v));
  }), console.group(i !== r ? `Storage: Application (path: ${i})` : `Storage: Application & Profile (path: ${i}, default profile)`);
  const g = [];
  if (a.forEach((v, b) => {
    g.push({
      key: b,
      value: v
    });
  }), console.table(g), console.groupEnd(), console.log(c), i !== r) {
    console.group(`Storage: Profile (path: ${r}, profile specific)`);
    const v = [];
    l.forEach((b, y) => {
      v.push({
        key: y,
        value: b
      });
    }), console.table(v), console.groupEnd(), console.log(u);
  }
  console.group(`Storage: Workspace (path: ${s})`);
  const f = [];
  h.forEach((v, b) => {
    f.push({
      key: b,
      value: v
    });
  }), console.table(f), console.groupEnd(), console.log(p);
}