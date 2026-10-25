var Vr,
  R6,
  rtt,
  H3o,
  stt,
  h_d,
  p_d,
  sk,
  E1r,
  E9t,
  ott,
  hz,
  W3o,
  att,
  vA,
  I9t,
  Cmn,
  Ude,
  S8,
  bY,
  Tmn,
  G3o,
  q3o,
  z3o,
  m_d,
  Ek,
  SAe,
  kAe,
  _A,
  fs = L({
    "files.js"() {
      "use strict";

      E(), bi(), cve(), Gl(), Da(), Eo(), Sn(), Lt(), kt(), Ri(), Yi(), cP(), Vr = Qn("fileService"), R6 = (t => (t[t.Unknown = 0] = "Unknown", t[t.File = 1] = "File", t[t.Directory = 2] = "Directory", t[t.SymbolicLink = 64] = "SymbolicLink", t))(R6 || {}), rtt = (t => (t[t.Readonly = 1] = "Readonly", t[t.Locked = 2] = "Locked", t))(rtt || {}), H3o = (t => (t[t.UPDATED = 2] = "UPDATED", t[t.ADDED = 4] = "ADDED", t[t.DELETED = 8] = "DELETED", t))(H3o || {}), stt = (t => (t[t.None = 0] = "None", t[t.FileReadWrite = 2] = "FileReadWrite", t[t.FileOpenReadWriteClose = 4] = "FileOpenReadWriteClose", t[t.FileReadStream = 16] = "FileReadStream", t[t.FileFolderCopy = 8] = "FileFolderCopy", t[t.PathCaseSensitive = 1024] = "PathCaseSensitive", t[t.Readonly = 2048] = "Readonly", t[t.Trash = 4096] = "Trash", t[t.FileWriteUnlock = 8192] = "FileWriteUnlock", t[t.FileAtomicRead = 16384] = "FileAtomicRead", t[t.FileAtomicWrite = 32768] = "FileAtomicWrite", t[t.FileAtomicDelete = 65536] = "FileAtomicDelete", t[t.FileClone = 131072] = "FileClone", t[t.FileReaddirWithMetadata = 262144] = "FileReaddirWithMetadata", t))(stt || {}), h_d = 4, p_d = 2 * h_d, sk = (t => (t.FileExists = "EntryExists", t.FileNotFound = "EntryNotFound", t.FileNotADirectory = "EntryNotADirectory", t.FileIsADirectory = "EntryIsADirectory", t.FileExceedsStorageQuota = "EntryExceedsStorageQuota", t.FileTooLarge = "EntryTooLarge", t.FileWriteLocked = "EntryWriteLocked", t.NoPermissions = "NoPermissions", t.Unavailable = "Unavailable", t.Unknown = "Unknown", t))(sk || {}), E1r = class Nly extends Error {
        constructor(e, n) {
          super(e), this.code = n;
        }
        static create(e, n) {
          const i = new Nly(e.toString(), n);
          return l_d(i, n), i;
        }
      }, E9t = (t => (t[t.CREATE = 0] = "CREATE", t[t.DELETE = 1] = "DELETE", t[t.MOVE = 2] = "MOVE", t[t.COPY = 3] = "COPY", t[t.WRITE = 4] = "WRITE", t))(E9t || {}), ott = class {
        constructor(t, e, n) {
          this.resource = t, this.operation = e, this.target = n;
        }
        isOperation(t) {
          return this.operation === t;
        }
      }, hz = (t => (t[t.UPDATED = 0] = "UPDATED", t[t.ADDED = 1] = "ADDED", t[t.DELETED = 2] = "DELETED", t))(hz || {}), W3o = class Hro {
        constructor(e, n) {
          this.ignorePathCasing = n, this.correlationId = void 0, this.added = new A1(() => {
            const i = dz.forUris(() => this.ignorePathCasing);
            return i.fill(this.rawAdded.map(r => [r, !0])), i;
          }), this.updated = new A1(() => {
            const i = dz.forUris(() => this.ignorePathCasing);
            return i.fill(this.rawUpdated.map(r => [r, !0])), i;
          }), this.deleted = new A1(() => {
            const i = dz.forUris(() => this.ignorePathCasing);
            return i.fill(this.rawDeleted.map(r => [r, !0])), i;
          }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
          for (const i of e) {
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
            this.correlationId !== Hro.MIXED_CORRELATION && (typeof i.cId == "number" ? this.correlationId === void 0 ? this.correlationId = i.cId : this.correlationId !== i.cId && (this.correlationId = Hro.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = Hro.MIXED_CORRELATION));
          }
        }
        contains(e, ...n) {
          return this.doContains(e, {
            includeChildren: !1
          }, ...n);
        }
        affects(e, ...n) {
          return this.doContains(e, {
            includeChildren: !0
          }, ...n);
        }
        doContains(e, n, ...i) {
          if (!e) return !1;
          const r = i.length > 0;
          return !!((!r || i.includes(1)) && (this.added.value.get(e) || n.includeChildren && this.added.value.findSuperstr(e)) || (!r || i.includes(0)) && (this.updated.value.get(e) || n.includeChildren && this.updated.value.findSuperstr(e)) || (!r || i.includes(2)) && (this.deleted.value.findSubstr(e) || n.includeChildren && this.deleted.value.findSuperstr(e)));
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
        correlates(e) {
          return this.correlationId === e;
        }
        hasCorrelation() {
          return typeof this.correlationId == "number";
        }
      }, W3o.MIXED_CORRELATION = null, att = W3o, vA = class extends Error {
        constructor(t, e, n) {
          super(t), this.fileOperationResult = e, this.options = n;
        }
      }, I9t = class extends vA {
        constructor(t, e, n, i) {
          super(t, e, i), this.fileOperationResult = e, this.size = n;
        }
      }, Cmn = class extends vA {
        constructor(t, e, n) {
          super(t, 2, n), this.stat = e;
        }
      }, Ude = (t => (t[t.FILE_IS_DIRECTORY = 0] = "FILE_IS_DIRECTORY", t[t.FILE_NOT_FOUND = 1] = "FILE_NOT_FOUND", t[t.FILE_NOT_MODIFIED_SINCE = 2] = "FILE_NOT_MODIFIED_SINCE", t[t.FILE_MODIFIED_SINCE = 3] = "FILE_MODIFIED_SINCE", t[t.FILE_MOVE_CONFLICT = 4] = "FILE_MOVE_CONFLICT", t[t.FILE_WRITE_LOCKED = 5] = "FILE_WRITE_LOCKED", t[t.FILE_PERMISSION_DENIED = 6] = "FILE_PERMISSION_DENIED", t[t.FILE_TOO_LARGE = 7] = "FILE_TOO_LARGE", t[t.FILE_INVALID_PATH = 8] = "FILE_INVALID_PATH", t[t.FILE_NOT_DIRECTORY = 9] = "FILE_NOT_DIRECTORY", t[t.FILE_OTHER_ERROR = 10] = "FILE_OTHER_ERROR", t[t.FILE_CANCELED = 11] = "FILE_CANCELED", t))(Ude || {}), S8 = {
        OFF: "off",
        AFTER_DELAY: "afterDelay",
        ON_FOCUS_CHANGE: "onFocusChange",
        ON_WINDOW_CHANGE: "onWindowChange"
      }, bY = {
        OFF: "off",
        ON_EXIT: "onExit",
        ON_EXIT_AND_WINDOW_CLOSE: "onExitAndWindowClose"
      }, Tmn = "files.associations", G3o = "files.exclude", q3o = "files.readonlyInclude", z3o = "files.readonlyExclude", m_d = "files.readonlyFromPermissions", Ek = (t => (t[t.FILE = 0] = "FILE", t[t.FOLDER = 1] = "FOLDER", t[t.ROOT_FOLDER = 2] = "ROOT_FOLDER", t[t.PULL_REQUEST = 3] = "PULL_REQUEST", t))(Ek || {}), SAe = "", kAe = class fft {
        static formatSize(e) {
          return ZR(e) || (e = 0), e < fft.KB ? D(2024, null, e.toFixed(0)) : e < fft.MB ? D(2025, null, (e / fft.KB).toFixed(2)) : e < fft.GB ? D(2026, null, (e / fft.MB).toFixed(2)) : e < fft.TB ? D(2027, null, (e / fft.GB).toFixed(2)) : D(2028, null, (e / fft.TB).toFixed(2));
        }
      }, kAe.KB = 1024, kAe.MB = kAe.KB * kAe.KB, kAe.GB = kAe.MB * kAe.KB, kAe.TB = kAe.GB * kAe.KB, _A = kAe;
    }
  });
function Kl(t) {
  const e = t;
  return typeof e?.id == "string" && st.isUri(e.uri);
}
function bA(t) {
  return typeof t?.id == "string" && !Kl(t) && !Eh(t);
}
function _w(t, e) {
  if (typeof t == "string" || typeof t > "u") return typeof t == "string" ? {
    id: Yu(t)
  } : e ? f_d : eI;
  const n = t;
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
function Eh(t) {
  const e = t;
  return typeof e?.id == "string" && st.isUri(e.configPath);
}
function Y9(t) {
  const e = t;
  if (e?.uri) return {
    id: e.id,
    uri: st.revive(e.uri)
  };
  const n = t;
  if (n?.configPath) return {
    id: n.id,
    configPath: st.revive(n.configPath)
  };
  if (t?.id) return {
    id: t.id
  };
}
function Emn(t) {
  const e = t;
  return !!(e && typeof e == "object" && typeof e.id == "string" && Array.isArray(e.folders));
}
function zOe(t) {
  const e = t;
  return !!(e && typeof e == "object" && st.isUri(e.uri) && typeof e.name == "string" && typeof e.toResource == "function");
}
function I1r(t) {
  return new x1r({
    uri: t,
    index: 0,
    name: _8(t)
  }, {
    uri: t.toString()
  });
}
function f$e(t, e) {
  return eDo.isEqualOrParent(t, e.untitledWorkspacesHome);
}
function ybt(t) {
  let e;
  return st.isUri(t) ? e = t : e = t.configuration, e?.scheme === Mt.tmp;
}
function lJy(t) {
  return t.id === __d;
}
function sti(t, e) {
  return !f$e(t, e) && !ybt(t);
}
function x9t(t) {
  return (typeof t == "string" ? ZL(t) : n2(t)) === VOe;
}
var kr,
  f_d,
  eI,
  V3o,
  g_d,
  x1r,
  jde,
  VOe,
  K3o,
  v_d,
  __d,
  wr = L({
    "workspace.js"() {
      "use strict";

      E(), Lt(), Gl(), cve(), Rr(), Sn(), kt(), Yi(), kr = Qn("contextService"), f_d = {
        id: "ext-dev"
      }, eI = {
        id: "empty-window"
      }, V3o = (t => (t[t.EMPTY = 1] = "EMPTY", t[t.FOLDER = 2] = "FOLDER", t[t.WORKSPACE = 3] = "WORKSPACE", t))(V3o || {}), g_d = class {
        constructor(t, e, n, i, r) {
          this._id = t, this._transient = n, this._configuration = i, this.ignorePathCasing = r, this.foldersMap = dz.forUris(this.ignorePathCasing, () => !0), this.folders = e;
        }
        get folders() {
          return this._folders;
        }
        set folders(t) {
          this._folders = t, this.updateFoldersMap();
        }
        update(t) {
          this._id = t.id, this._configuration = t.configuration, this._transient = t.transient, this.ignorePathCasing = t.ignorePathCasing, this.folders = t.folders;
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
        set configuration(t) {
          this._configuration = t;
        }
        getFolder(t) {
          return t && this.foldersMap.findSubstr(t) || null;
        }
        updateFoldersMap() {
          this.foldersMap = dz.forUris(this.ignorePathCasing, () => !0);
          for (const t of this.folders) this.foldersMap.set(t.uri, t);
        }
        toJSON() {
          return {
            id: this.id,
            folders: this.folders,
            transient: this.transient,
            configuration: this.configuration
          };
        }
      }, x1r = class {
        constructor(t, e) {
          this.raw = e, this.uri = t.uri, this.index = t.index, this.name = t.name;
        }
        toResource(t) {
          return js(this.uri, t);
        }
        toJSON() {
          return {
            uri: this.uri,
            name: this.name,
            index: this.index
          };
        }
      }, jde = "code-workspace", VOe = `.${jde}`, K3o = [{
        name: D(2692, null),
        extensions: [jde]
      }], v_d = "workspace.json", __d = "4064f6ec-cb38-4ad0-af64-ee6467e63c82";
    }
  }),
  rh,
  zp = L({
    "uriIdentity.js"() {
      "use strict";

      E(), kt(), rh = Qn("IUriIdentityService");
    }
  });
function A9t(t) {
  return b_d.test(t);
}
function cJy(t) {
  if (!A9t(t)) throw new Error(`Invalid UUID for namespace: ${t}`);
  return t;
}
function uJy(t) {
  const e = t.replace(/-/g, "").toLowerCase();
  if (e.length !== 32) throw new Error(`Invalid UUID: ${t}`);
  const n = new Uint8Array(16);
  for (let i = 0; i < 16; i++) n[i] = parseInt(e.slice(i * 2, i * 2 + 2), 16);
  return n;
}
function dJy(t) {
  if (t.length !== 16) throw new Error("Invalid UUID byte length");
  let e = "";
  for (let n = 0; n < 16; n++) (n === 4 || n === 6 || n === 8 || n === 10) && (e += "-"), e += yY[t[n]];
  return e;
}
async function oti(t, e) {
  const n = uJy(e),
    i = new TextEncoder().encode(t),
    r = new Uint8Array(n.length + i.length);
  r.set(n, 0), r.set(i, n.length);
  const s = await crypto.subtle.digest("SHA-1", r),
    a = new Uint8Array(s).slice(0, 16);
  return a[6] = a[6] & 15 | 80, a[8] = a[8] & 63 | 128, dJy(a);
}
var b_d,
  y_d,
  yY,
  xi,
  ta = L({
    "uuid.js"() {
      "use strict";

      E(), b_d = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, y_d = "00000000-0000-0000-0000-000000000000", yY = [];
      for (let t = 0; t < 256; t++) yY.push(t.toString(16).padStart(2, "0"));
      xi = (function () {
        if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
        const t = new Uint8Array(16);
        return function () {
          crypto.getRandomValues(t), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
          let n = 0,
            i = "";
          return i += yY[t[n++]], i += yY[t[n++]], i += yY[t[n++]], i += yY[t[n++]], i += "-", i += yY[t[n++]], i += yY[t[n++]], i += "-", i += yY[t[n++]], i += yY[t[n++]], i += "-", i += yY[t[n++]], i += yY[t[n++]], i += "-", i += yY[t[n++]], i += yY[t[n++]], i += yY[t[n++]], i += yY[t[n++]], i += yY[t[n++]], i += yY[t[n++]], i;
        };
      })();
    }
  });
function S_d(t) {
  const e = t;
  return !!(e && typeof e == "object" && typeof e.id == "string" && typeof e.isDefault == "boolean" && typeof e.name == "string" && st.isUri(e.location) && st.isUri(e.globalStorageHome) && st.isUri(e.settingsResource) && st.isUri(e.keybindingsResource) && st.isUri(e.tasksResource) && st.isUri(e.snippetsHome) && st.isUri(e.promptsHome) && st.isUri(e.extensionsResource));
}
function wAe(t, e) {
  return {
    id: t.id,
    isDefault: t.isDefault,
    name: t.name,
    icon: t.icon,
    location: st.revive(t.location).with({
      scheme: e
    }),
    globalStorageHome: st.revive(t.globalStorageHome).with({
      scheme: e
    }),
    settingsResource: st.revive(t.settingsResource).with({
      scheme: e
    }),
    keybindingsResource: st.revive(t.keybindingsResource).with({
      scheme: e
    }),
    tasksResource: st.revive(t.tasksResource).with({
      scheme: e
    }),
    snippetsHome: st.revive(t.snippetsHome).with({
      scheme: e
    }),
    promptsHome: st.revive(t.promptsHome).with({
      scheme: e
    }),
    extensionsResource: st.revive(t.extensionsResource).with({
      scheme: e
    }),
    cacheHome: st.revive(t.cacheHome).with({
      scheme: e
    }),
    useDefaultFlags: t.useDefaultFlags,
    isTransient: t.isTransient,
    workspaces: t.workspaces?.map(n => st.revive(n))
  };
}
function A1r(t, e, n, i, r, s) {
  return {
    id: t,
    name: e,
    location: n,
    isDefault: !1,
    icon: r?.icon,
    globalStorageHome: s && r?.useDefaultFlags?.globalState ? s.globalStorageHome : js(n, "globalStorage"),
    settingsResource: s && r?.useDefaultFlags?.settings ? s.settingsResource : js(n, "settings.json"),
    keybindingsResource: s && r?.useDefaultFlags?.keybindings ? s.keybindingsResource : js(n, "keybindings.json"),
    tasksResource: s && r?.useDefaultFlags?.tasks ? s.tasksResource : js(n, "tasks.json"),
    snippetsHome: s && r?.useDefaultFlags?.snippets ? s.snippetsHome : js(n, "snippets"),
    promptsHome: s && r?.useDefaultFlags?.prompts ? s.promptsHome : js(n, "prompts"),
    extensionsResource: s && r?.useDefaultFlags?.extensions ? s.extensionsResource : js(n, "extensions.json"),
    cacheHome: js(i, t),
    useDefaultFlags: r?.useDefaultFlags,
    isTransient: r?.transient,
    workspaces: r?.workspaces
  };
}
var dP,
  ati,
  s2 = L({
    "userDataProfile.js"() {
      "use strict";

      E(), yy(), qt(), Ve(), Rr(), Sn(), Lt(), hb(), fs(), kt(), Xi(), wr(), zp(), Xn(), ta(), Da(), Eo(), dP = Qn("IUserDataProfilesService"), ati = class extends at {
        constructor(t, e, n, i) {
          super(), this.environmentService = t, this.fileService = e, this.uriIdentityService = n, this.logService = i, this._onDidChangeProfiles = this._register(new Ze()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._onWillCreateProfile = this._register(new Ze()), this.onWillCreateProfile = this._onWillCreateProfile.event, this._onWillRemoveProfile = this._register(new Ze()), this.onWillRemoveProfile = this._onWillRemoveProfile.event, this._onDidResetWorkspaces = this._register(new Ze()), this.onDidResetWorkspaces = this._onDidResetWorkspaces.event, this.profileCreationPromises = new Map(), this.transientProfilesObject = {
            profiles: [],
            emptyWindows: new Map()
          }, this.profilesHome = js(this.environmentService.userRoamingDataHome, "profiles"), this.profilesCacheHome = js(this.environmentService.cacheHome, "CachedProfilesData");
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
            const t = this.createDefaultProfile(),
              e = [t];
            try {
              for (const i of this.getStoredProfiles()) {
                if (!i.name || !Zo(i.name) || !i.location) {
                  this.logService.warn("Skipping the invalid stored profile", i.location || i.name);
                  continue;
                }
                e.push(A1r(Ta(i.location), i.name, i.location, this.profilesCacheHome, {
                  icon: i.icon,
                  useDefaultFlags: i.useDefaultFlags
                }, t));
              }
            } catch (i) {
              this.logService.error(i);
            }
            const n = new Map();
            if (e.length) try {
              const i = this.getStoredProfileAssociations();
              if (i.workspaces) for (const [r, s] of Object.entries(i.workspaces)) {
                const o = st.parse(r),
                  a = e.find(l => l.id === s);
                if (a) {
                  const l = a.workspaces ? a.workspaces.slice(0) : [];
                  l.push(o), a.workspaces = l;
                }
              }
              if (i.emptyWindows) for (const [r, s] of Object.entries(i.emptyWindows)) {
                const o = e.find(a => a.id === s);
                o && n.set(r, o);
              }
            } catch (i) {
              this.logService.error(i);
            }
            this._profilesObject = {
              profiles: e,
              emptyWindows: n
            };
          }
          return this._profilesObject;
        }
        createDefaultProfile() {
          const t = A1r("__default__profile__", D(2635, null), this.environmentService.userRoamingDataHome, this.profilesCacheHome);
          return {
            ...t,
            extensionsResource: this.getDefaultProfileExtensionsLocation() ?? t.extensionsResource,
            isDefault: !0
          };
        }
        async createTransientProfile(t) {
          const e = "Temp",
            n = new RegExp(`${NI(e)}\\s(\\d+)`);
          let i = 0;
          for (const s of this.profiles) {
            const o = n.exec(s.name),
              a = o ? parseInt(o[1]) : 0;
            i = a > i ? a : i;
          }
          const r = `${e} ${i + 1}`;
          return this.createProfile(sR(xi()).toString(16), r, {
            transient: !0
          }, t);
        }
        async createNamedProfile(t, e, n) {
          return this.createProfile(sR(xi()).toString(16), t, e, n);
        }
        async createProfile(t, e, n, i) {
          return await this.doCreateProfile(t, e, n, i);
        }
        async doCreateProfile(t, e, n, i) {
          if (!Zo(e) || !e) throw new Error("Name of the profile is mandatory and must be of type `string`");
          let r = this.profileCreationPromises.get(e);
          return r || (r = (async () => {
            try {
              if (this.profiles.find(c => c.id === t || !c.isTransient && !n?.transient && c.name === e)) throw new Error(`Profile with ${e} name already exists`);
              const o = i ? this.getWorkspace(i) : void 0;
              st.isUri(o) && (n = {
                ...n,
                workspaces: [o]
              });
              const a = A1r(t, e, js(this.profilesHome, t), this.profilesCacheHome, n, this.defaultProfile);
              await this.fileService.createFolder(a.location);
              const l = [];
              return this._onWillCreateProfile.fire({
                profile: a,
                join(c) {
                  l.push(c);
                }
              }), await x_.settled(l), o && !st.isUri(o) && this.updateEmptyWindowAssociation(o, a, !!a.isTransient), this.updateProfiles([a], [], []), a;
            } finally {
              this.profileCreationPromises.delete(e);
            }
          })(), this.profileCreationPromises.set(e, r)), r;
        }
        async updateProfile(t, e) {
          const n = [];
          for (const r of this.profiles) {
            let s;
            if (t.id === r.id) r.isDefault ? e.workspaces && (s = r, s.workspaces = e.workspaces) : s = A1r(r.id, e.name ?? r.name, r.location, this.profilesCacheHome, {
              icon: e.icon === null ? void 0 : e.icon ?? r.icon,
              transient: e.transient ?? r.isTransient,
              useDefaultFlags: e.useDefaultFlags ?? r.useDefaultFlags,
              workspaces: e.workspaces ?? r.workspaces
            }, this.defaultProfile);else if (e.workspaces) {
              const o = r.workspaces?.filter(a => !e.workspaces?.some(l => this.uriIdentityService.extUri.isEqual(a, l)));
              r.workspaces?.length !== o?.length && (s = r, s.workspaces = o);
            }
            s && n.push(s);
          }
          if (!n.length) throw t.isDefault ? new Error("Cannot update default profile") : new Error(`Profile '${t.name}' does not exist`);
          this.updateProfiles([], [], n);
          const i = this.profiles.find(r => r.id === t.id);
          if (!i) throw new Error(`Profile '${t.name}' was not updated`);
          return i;
        }
        async removeProfile(t) {
          if (t.isDefault) throw new Error("Cannot remove default profile");
          const e = this.profiles.find(i => i.id === t.id);
          if (!e) throw new Error(`Profile '${t.name}' does not exist`);
          const n = [];
          this._onWillRemoveProfile.fire({
            profile: e,
            join(i) {
              n.push(i);
            }
          });
          try {
            await Promise.allSettled(n);
          } catch (i) {
            this.logService.error(i);
          }
          this.updateProfiles([], [e], []);
          try {
            await this.fileService.del(e.cacheHome, {
              recursive: !0
            });
          } catch (i) {
            aM(i) !== 1 && this.logService.error(i);
          }
        }
        async setProfileForWorkspace(t, e) {
          const n = this.profiles.find(r => r.id === e.id);
          if (!n) throw new Error(`Profile '${e.name}' does not exist`);
          const i = this.getWorkspace(t);
          if (st.isUri(i)) {
            const r = n.workspaces ? [...n.workspaces] : [];
            r.some(s => this.uriIdentityService.extUri.isEqual(s, i)) || (r.push(i), await this.updateProfile(n, {
              workspaces: r
            }));
          } else this.updateEmptyWindowAssociation(i, n, !1), this.updateStoredProfiles(this.profiles);
        }
        unsetWorkspace(t, e = !1) {
          const n = this.getWorkspace(t);
          if (st.isUri(n)) {
            const i = this.getProfileForWorkspace(t);
            i && this.updateProfile(i, {
              workspaces: i.workspaces?.filter(r => !this.uriIdentityService.extUri.isEqual(r, n))
            });
          } else this.updateEmptyWindowAssociation(n, void 0, e), this.updateStoredProfiles(this.profiles);
        }
        async resetWorkspaces() {
          this.transientProfilesObject.emptyWindows.clear(), this.profilesObject.emptyWindows.clear();
          for (const t of this.profiles) t.workspaces = void 0;
          this.updateProfiles([], [], this.profiles), this._onDidResetWorkspaces.fire();
        }
        async cleanUp() {
          if (await this.fileService.exists(this.profilesHome)) {
            const t = await this.fileService.resolve(this.profilesHome);
            await Promise.all((t.children || []).filter(e => e.isDirectory && this.profiles.every(n => !this.uriIdentityService.extUri.isEqual(n.location, e.resource))).map(e => this.fileService.del(e.resource, {
              recursive: !0
            })));
          }
        }
        async cleanUpTransientProfiles() {
          const t = this.transientProfilesObject.profiles.filter(e => !this.isProfileAssociatedToWorkspace(e));
          await Promise.allSettled(t.map(e => this.removeProfile(e)));
        }
        getProfileForWorkspace(t) {
          const e = this.getWorkspace(t);
          return st.isUri(e) ? this.profiles.find(n => n.workspaces?.some(i => this.uriIdentityService.extUri.isEqual(i, e))) : this.profilesObject.emptyWindows.get(e) ?? this.transientProfilesObject.emptyWindows.get(e);
        }
        getWorkspace(t) {
          return Kl(t) ? t.uri : Eh(t) ? t.configPath : t.id;
        }
        isProfileAssociatedToWorkspace(t) {
          return !!(t.workspaces?.length || [...this.profilesObject.emptyWindows.values()].some(e => this.uriIdentityService.extUri.isEqual(e.location, t.location)) || [...this.transientProfilesObject.emptyWindows.values()].some(e => this.uriIdentityService.extUri.isEqual(e.location, t.location)));
        }
        updateProfiles(t, e, n) {
          const i = [...this.profiles, ...t],
            r = this.transientProfilesObject.profiles;
          this.transientProfilesObject.profiles = [];
          const s = [];
          for (let o of i) {
            if (e.some(a => o.id === a.id)) {
              for (const a of [...this.profilesObject.emptyWindows.keys()]) o.id === this.profilesObject.emptyWindows.get(a)?.id && this.profilesObject.emptyWindows.delete(a);
              continue;
            }
            if (!o.isDefault) {
              o = n.find(l => o.id === l.id) ?? o;
              const a = r.find(l => o.id === l.id);
              if (o.isTransient) this.transientProfilesObject.profiles.push(o);else if (a) {
                for (const [l, c] of this.transientProfilesObject.emptyWindows.entries()) if (o.id === c.id) {
                  this.transientProfilesObject.emptyWindows.delete(l), this.profilesObject.emptyWindows.set(l, o);
                  break;
                }
              }
            }
            o.workspaces?.length === 0 && (o.workspaces = void 0), s.push(o);
          }
          this.updateStoredProfiles(s), this.triggerProfilesChanges(t, e, n);
        }
        triggerProfilesChanges(t, e, n) {
          this._onDidChangeProfiles.fire({
            added: t,
            removed: e,
            updated: n,
            all: this.profiles
          });
        }
        updateEmptyWindowAssociation(t, e, n) {
          n = e?.isTransient ? !0 : n, n ? e ? this.transientProfilesObject.emptyWindows.set(t, e) : this.transientProfilesObject.emptyWindows.delete(t) : (this.transientProfilesObject.emptyWindows.delete(t), e ? this.profilesObject.emptyWindows.set(t, e) : this.profilesObject.emptyWindows.delete(t));
        }
        updateStoredProfiles(t) {
          const e = [],
            n = {},
            i = {};
          for (const r of t) if (!r.isTransient && (r.isDefault || e.push({
            location: r.location,
            name: r.name,
            icon: r.icon,
            useDefaultFlags: r.useDefaultFlags
          }), r.workspaces)) for (const s of r.workspaces) n[s.toString()] = r.id;
          for (const [r, s] of this.profilesObject.emptyWindows.entries()) i[r.toString()] = s.id;
          this.saveStoredProfileAssociations({
            workspaces: n,
            emptyWindows: i
          }), this.saveStoredProfiles(e), this._profilesObject = void 0;
        }
        getStoredProfiles() {
          return [];
        }
        saveStoredProfiles(t) {
          throw new Error("not implemented");
        }
        getStoredProfileAssociations() {
          return {};
        }
        saveStoredProfileAssociations(t) {
          throw new Error("not implemented");
        }
        getDefaultProfileExtensionsLocation() {}
      }, ati.PROFILES_KEY = "userDataProfiles", ati.PROFILE_ASSOCIATIONS_KEY = "profileAssociations", ati = Ae([F(0, oy), F(1, Vr), F(2, rh), F(3, Ni)], ati);
    }
  }),
  k_d = {};
fa(k_d, {
  AbstractStorageService: () => cti,
  IS_NEW_KEY: () => Y3o,
  IStorageService: () => yi,
  InMemoryStorageService: () => Q3o,
  StorageScope: () => qo,
  StorageTarget: () => qg,
  TARGET_KEY: () => Imn,
  WillSaveStateReason: () => uve,
  isProfileUsingDefaultStorage: () => lti,
  loadKeyTargets: () => w_d,
  logStorage: () => C_d
});
function w_d(t) {
  const e = t.get(Imn);
  if (e) try {
    return JSON.parse(e);
  } catch {}
  return Object.create(null);
}
function lti(t) {
  return t.isDefault || !!t.useDefaultFlags?.globalState;
}
async function C_d(t, e, n, i, r, s) {
  const o = g => {
      try {
        return JSON.parse(g);
      } catch {
        return g;
      }
    },
    a = new Map(),
    l = new Map();
  t.forEach((g, _) => {
    a.set(_, g), l.set(_, o(g));
  });
  const c = new Map(),
    u = new Map();
  e.forEach((g, _) => {
    c.set(_, g), u.set(_, o(g));
  });
  const d = new Map(),
    h = new Map();
  n.forEach((g, _) => {
    d.set(_, g), h.set(_, o(g));
  }), console.group(i !== r ? `Storage: Application (path: ${i})` : `Storage: Application & Profile (path: ${i}, default profile)`);
  const p = [];
  if (a.forEach((g, _) => {
    p.push({
      key: _,
      value: g
    });
  }), console.table(p), console.groupEnd(), console.log(l), i !== r) {
    console.group(`Storage: Profile (path: ${r}, profile specific)`);
    const g = [];
    c.forEach((_, b) => {
      g.push({
        key: b,
        value: _
      });
    }), console.table(g), console.groupEnd(), console.log(u);
  }
  console.group(`Storage: Workspace (path: ${s})`);
  const f = [];
  d.forEach((g, _) => {
    f.push({
      key: _,
      value: g
    });
  }), console.table(f), console.groupEnd(), console.log(h);
}