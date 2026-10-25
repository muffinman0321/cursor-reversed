var rA,
  cS,
  sA,
  iA,
  SG,
  yG,
  lS,
  wG,
  aA,
  jVe = g({
    "storageMain.js"() {
      "use strict";

      p(), $n(), le(), re(), j(), be(), tc(), Se(), fn(), uW(), DWe(), te(), ya(), wk(), rs(), Cn(), $e(), rA = class q5e extends Y {
        constructor(t, n) {
          super(), this.logService = t, this.fileService = n, this._onDidChangeStorage = this._register(new N()), this.onDidChangeStorage = this._onDidChangeStorage.event, this._onDidCloseStorage = this._register(new N()), this.onDidCloseStorage = this._onDidCloseStorage.event, this._storage = this._register(new Lp(new VC(), {
            hint: bc.STORAGE_IN_MEMORY
          })), this.initializePromise = void 0, this.whenInitPromise = new br(), this.whenInit = this.whenInitPromise.p, this.state = Rc.None, this.initFailed = !1;
        }
        get storage() {
          return this._storage;
        }
        collectionBulkInsert(t, n) {
          return this._storage.collectionBulkInsert(t, n);
        }
        collectionUpsertIfPreferred(t, n) {
          return this._storage.collectionUpsertIfPreferred(t, n);
        }
        collectionDeleteMany(t, n) {
          return this._storage.collectionDeleteMany(t, n);
        }
        collectionQuery(t, n) {
          return this._storage.collectionQuery(t, n);
        }
        cursorDiskKVGet(t) {
          return this._storage.cursorDiskKVGet(t);
        }
        cursorDiskKVGetWithLogs(t) {
          return this._storage.cursorDiskKVGetWithLogs(t);
        }
        cursorDiskKVGetBatch(t) {
          return this._storage.cursorDiskKVGetBatch(t);
        }
        cursorDiskKVSet(t, n) {
          return this._storage.cursorDiskKVSet(t, n);
        }
        cursorDiskKVSetIfAbsent(t, n) {
          return this._storage.cursorDiskKVSetIfAbsent(t, n);
        }
        cursorDiskKVReplaceIfEquals(t, n, r) {
          return this._storage.cursorDiskKVReplaceIfEquals(t, n, r);
        }
        cursorDiskKVSetBinary(t, n) {
          return this._storage.cursorDiskKVSetBinary(t, n);
        }
        cursorDiskKVSetBinaryBatch(t) {
          return this._storage.cursorDiskKVSetBinaryBatch(t);
        }
        cursorDiskKVSetBatch(t, n) {
          return this._storage.cursorDiskKVSetBatch(t, n);
        }
        cursorDiskKVGetBinary(t) {
          return this._storage.cursorDiskKVGetBinary(t);
        }
        cursorDiskKVDelete(t, n) {
          return this._storage.cursorDiskKVDelete(t, n);
        }
        cursorDiskKVClearPrefix(t) {
          return this._storage.cursorDiskKVClearPrefix(t);
        }
        cursorDiskKVGetPrefix(t) {
          return this._storage.cursorDiskKVGetPrefix(t);
        }
        cursorDiskKVGetPrefixKeys(t) {
          return this._storage.cursorDiskKVGetPrefixKeys(t);
        }
        cursorDiskKVGetPrefixBinary(t) {
          return this._storage.cursorDiskKVGetPrefixBinary(t);
        }
        isInMemory() {
          return this._storage.isInMemory();
        }
        init() {
          return this.initializePromise || (this.initializePromise = (async () => {
            if (this.state === Rc.None) {
              try {
                const t = this._register(await this.doCreate());
                this._storage.dispose(), this._storage = t, this._register(t.onDidChangeStorage(r => this._onDidChangeStorage.fire(r))), await this.doInit(t);
                const n = t.getBoolean(Fp);
                n === void 0 ? t.set(Fp, !0) : n && t.set(Fp, !1);
              } catch (t) {
                throw this.logService.error(`[storage main] initialize(): Unable to init storage due to ${t}`), this.state = Rc.Initialized, this.initFailed = !0, this.whenInitPromise.error(t instanceof Error ? t : new Error(String(t))), t;
              }
              this.state = Rc.Initialized, this.whenInitPromise.complete();
            }
          })()), this.initializePromise;
        }
        createLoggingOptions() {
          return {
            logTrace: this.logService.getLevel() === an.Trace ? t => this.logService.trace(t) : void 0,
            logError: t => this.logService.error(t),
            logSentryException: (t, n) => {
              try {
                Ts(t, {
                  captureContext: {
                    tags: n.tags,
                    extra: n.extra,
                    fingerprint: n.fingerprint,
                    level: n.level
                  }
                });
              } catch {}
            }
          };
        }
        doInit(t) {
          return t.init();
        }
        get items() {
          return this._storage.items;
        }
        get(t, n) {
          return this._storage.get(t, n);
        }
        set(t, n) {
          return this._storage.set(t, n);
        }
        delete(t) {
          return this._storage.delete(t);
        }
        optimize(t) {
          return this._storage.optimize(t);
        }
        async getStorageStats() {
          return this._storage.getStorageStats();
        }
        async getVacuumState() {
          return this._storage.getVacuumState();
        }
        async getStorageSizeBreakdown(t) {
          return this._storage.getStorageSizeBreakdown(t);
        }
        async cancelStorageSizeBreakdown() {
          await this._storage.cancelStorageSizeBreakdown();
        }
        async close() {
          const t = new Ri(!1);
          await this.doClose(), t.stop(), t.elapsed() > q5e.LOG_SLOW_CLOSE_THRESHOLD && (await this.logSlowClose(t)), this._onDidCloseStorage.fire();
        }
        async logSlowClose(t) {
          if (this.path) try {
            const n = t.elapsed(),
              r = WFe(Array.from(this._storage.items.entries()).map(([d, u]) => ({
                key: d,
                length: u.length
              })), (d, u) => u.length - d.length, 5),
              s = r.map(d => `${d.key}:${d.length}`).join(", "),
              i = (await this.fileService.stat(F.file(this.path))).size;
            this.logService.warn(`[storage main] detected slow close() operation: Time: ${n}ms, DB size: ${i}b, Large Keys: ${s}`);
            const a = this.storageKind,
              o = kt(this.path),
              l = r[0]?.key ?? "unknown";
            try {
              Ts(new Error("[storage main] detected slow close() operation"), {
                captureContext: {
                  level: "warning",
                  tags: {
                    cursor_storage_event: "slow_close",
                    storage_kind: a,
                    storage_name: o,
                    dominant_key: l,
                    slow_close_bucket: VVe(n),
                    db_size_bucket: $Ve(i)
                  },
                  extra: {
                    elapsed_ms: n,
                    db_size_bytes: i,
                    largest_entries: r
                  },
                  fingerprint: ["slow_close", a, l]
                }
              });
            } catch {}
          } catch (n) {
            this.logService.error("[storage main] figuring out stats for slow DB on close() resulted in an error", n);
          }
        }
        async doClose() {
          this.initializePromise && (await this.initializePromise.catch(() => {})), this.state = Rc.Closed, !this.initFailed && (await this._storage.close());
        }
      }, rA.LOG_SLOW_CLOSE_THRESHOLD = 2e3, cS = rA, sA = class K5e extends cS {
        constructor(t, n, r, s) {
          super(r, s), this.profile = t, this.options = n;
        }
        get path() {
          if (!this.options.useInMemoryStorage) return L(this.profile.globalStorageHome.with({
            scheme: $.file
          }).fsPath, K5e.STORAGE_NAME);
        }
        async doCreate() {
          const t = this.path ?? Wp.IN_MEMORY_PATH;
          return new Lp(new Wp(t, {
            logging: this.createLoggingOptions(),
            disableBackup: this.options.disableBackup,
            incrementalAutoVacuumOnClose: this.options.incrementalAutoVacuumOnClose,
            storageKind: this.storageKind,
            itemValueCodec: this.options.itemValueCodec
          }), this.path ? void 0 : {
            hint: bc.STORAGE_IN_MEMORY
          });
        }
      }, sA.STORAGE_NAME = "state.vscdb", iA = sA, SG = class extends iA {
        get storageKind() {
          return "profile";
        }
        constructor(e, t, n, r) {
          super(e, t, n, r);
        }
      }, yG = class extends iA {
        get storageKind() {
          return "application";
        }
        constructor(e, t, n, r) {
          super(t.defaultProfile, e, n, r);
        }
        async doInit(e) {
          await super.doInit(e), this.updateTelemetryState(e);
        }
        updateTelemetryState(e) {
          e.get(eA, void 0) === void 0 && e.set(eA, new Date().toUTCString());
          const n = e.get(ZI, void 0),
            r = new Date().toUTCString();
          e.set(TG, typeof n > "u" ? null : n), e.set(ZI, r);
        }
      }, lS = class tR extends cS {
        constructor(t, n, r, s, i) {
          super(r, i), this.workspace = t, this.options = n, this.environmentService = s;
        }
        get storageKind() {
          return "workspace";
        }
        get path() {
          if (!this.options.useInMemoryStorage) return L(this.environmentService.workspaceStorageHome.with({
            scheme: $.file
          }).fsPath, this.workspace.id, tR.WORKSPACE_STORAGE_NAME);
        }
        async doCreate() {
          const {
            storageFilePath: t,
            wasCreated: n
          } = await this.prepareWorkspaceStorageFolder();
          return new Lp(new Wp(t, {
            logging: this.createLoggingOptions(),
            disableBackup: this.options.disableBackup,
            incrementalAutoVacuumOnClose: this.options.incrementalAutoVacuumOnClose,
            storageKind: this.storageKind
          }), {
            hint: this.options.useInMemoryStorage ? bc.STORAGE_IN_MEMORY : n ? bc.STORAGE_DOES_NOT_EXIST : void 0
          });
        }
        async prepareWorkspaceStorageFolder() {
          if (this.options.useInMemoryStorage) return {
            storageFilePath: Wp.IN_MEMORY_PATH,
            wasCreated: !0
          };
          const t = L(this.environmentService.workspaceStorageHome.with({
              scheme: $.file
            }).fsPath, this.workspace.id),
            n = L(t, tR.WORKSPACE_STORAGE_NAME);
          return (await ae.exists(t)) ? {
            storageFilePath: n,
            wasCreated: !1
          } : (await GVe.promises.mkdir(t, {
            recursive: !0
          }), this.ensureWorkspaceStorageFolderMeta(t), {
            storageFilePath: n,
            wasCreated: !0
          });
        }
        async ensureWorkspaceStorageFolderMeta(t) {
          let n;
          if (ts(this.workspace) ? n = {
            folder: this.workspace.uri.toString()
          } : sr(this.workspace) && (n = {
            workspace: this.workspace.configPath.toString()
          }), n) try {
            const r = L(t, tR.WORKSPACE_META_NAME);
            (await ae.exists(r)) || (await ae.writeFile(r, JSON.stringify(n, void 0, 2)));
          } catch (r) {
            this.logService.error(`[storage main] ensureWorkspaceStorageFolderMeta(): Unable to create workspace storage metadata due to ${r}`);
          }
        }
      }, lS.WORKSPACE_STORAGE_NAME = "state.vscdb", lS.WORKSPACE_META_NAME = "workspace.json", wG = lS, aA = class extends cS {
        get storageKind() {
          return "in-memory";
        }
        get path() {}
        async doCreate() {
          return new Lp(new VC(), {
            hint: bc.STORAGE_IN_MEMORY
          });
        }
      };
    }
  });
function EG(e) {
  for (let t = 1;; t++) try {
    return e();
  } catch (n) {
    if (t >= uS) throw n;
  }
}
function HVe(e, t, n) {
  const r = s => {
    if (!s.isEncryptionAvailable()) return !1;
    const i = s.getSelectedStorageBackend?.();
    return i === void 0 || E8e(i) || w8e(i);
  };
  return t && !e ? n.info("[cursorAuthTokenStorage] encryption is on, but --use-inmemory-secretstorage disables the OS keychain; keeping auth tokens as plaintext") : t && e && !r(e) && n.info(`[cursorAuthTokenStorage] encryption is on, but no trustworthy OS secrets manager is available (isEncryptionAvailable=${e.isEncryptionAvailable()}, backend=${e.getSelectedStorageBackend?.() ?? "n/a"}); keeping auth tokens as plaintext`), {
    encode(s, i) {
      if (!t || !oA.has(s) || !e || !r(e)) return i;
      try {
        return dS + EG(() => e.encryptString(i)).toString("base64");
      } catch (a) {
        throw n.error(`[cursorAuthTokenStorage] encrypting ${s} failed after ${uS} attempts`, a), a;
      }
    },
    decode(s, i) {
      if (!oA.has(s) || !i.startsWith(dS)) return i;
      if (e) try {
        const a = Buffer.from(i.slice(dS.length), "base64");
        return EG(() => e.decryptString(a));
      } catch (a) {
        n.error(`[cursorAuthTokenStorage] decrypting ${s} failed after ${uS} attempts, loading it as signed out`, a);
        return;
      }
    }
  };
}
var oA,
  dS,
  uS,
  qVe = g({
    "cursorAuthTokenStorageCodec.js"() {
      "use strict";

      p(), dd(), oA = new Set(["cursorAuth/accessToken", "cursorAuth/refreshToken"]), dS = "cursor-safe-storage:v1:", uS = 3;
    }
  }),
  bG,
  mS,
  cA,
  RG = g({
    "stateService.js"() {
      "use strict";

      p(), le(), at(), j(), tt(), Gr(), Wt(), te(), bG = class extends Y {
        constructor(e, t, n, r) {
          super(), this.storagePath = e, this.logService = n, this.fileService = r, this.storage = Object.create(null), this.lastSavedStorageContents = "", this.initializing = void 0, this.closing = void 0, this.flushDelayer = this._register(new va(t === 0 ? 0 : 100));
        }
        init() {
          return this.initializing || (this.initializing = this.doInit()), this.initializing;
        }
        async doInit() {
          try {
            this.lastSavedStorageContents = (await this.fileService.readFile(this.storagePath)).value.toString(), this.storage = JSON.parse(this.lastSavedStorageContents);
          } catch (e) {
            e.fileOperationResult !== 1 && this.logService.error(e);
          }
        }
        getItem(e, t) {
          const n = this.storage[e];
          return yr(n) ? t : n;
        }
        setItem(e, t) {
          this.setItems([{
            key: e,
            data: t
          }]);
        }
        setItems(e) {
          let t = !1;
          for (const {
            key: n,
            data: r
          } of e) this.storage[n] !== r && (yr(r) ? pa(this.storage[n]) || (this.storage[n] = void 0, t = !0) : (this.storage[n] = r, t = !0));
          t && this.save();
        }
        removeItem(e) {
          pa(this.storage[e]) || (this.storage[e] = void 0, this.save());
        }
        async save() {
          if (!this.closing) return this.flushDelayer.trigger(() => this.doSave());
        }
        async doSave() {
          if (!this.initializing) return;
          await this.initializing;
          const e = JSON.stringify(this.storage, null, 4);
          if (e !== this.lastSavedStorageContents) try {
            await this.fileService.writeFile(this.storagePath, ie.fromString(e), {
              atomic: {
                postfix: ".vsctmp"
              }
            }), this.lastSavedStorageContents = e;
          } catch (t) {
            this.logService.error(t);
          }
        }
        async close() {
          return this.closing || (this.closing = this.flushDelayer.trigger(() => this.doSave(), 0)), this.closing;
        }
      }, mS = class extends Y {
        constructor(e, t, n, r) {
          super(), this.fileStorage = this._register(new bG(t.stateResource, e, n, r));
        }
        async init() {
          await this.fileStorage.init();
        }
        getItem(e, t) {
          return this.fileStorage.getItem(e, t);
        }
      }, mS = W([w(1, Li), w(2, Z), w(3, dn)], mS), cA = class extends mS {
        setItem(e, t) {
          this.fileStorage.setItem(e, t);
        }
        setItems(e) {
          this.fileStorage.setItems(e);
        }
        removeItem(e) {
          this.fileStorage.removeItem(e);
        }
        close() {
          return this.fileStorage.close();
        }
      };
    }
  }),
  Fd,
  wa,
  lA,
  KVe = g({
    "userDataProfile.js"() {
      "use strict";

      p(), Se(), Gr(), Wt(), te(), Cr(), Wi(), Ws(), tt(), RG(), Fd = class extends Sd {
        constructor(e, t, n, r, s) {
          super(n, r, t, s), this.stateReadonlyService = e, this.nativeEnvironmentService = n;
        }
        getStoredProfiles() {
          return this.stateReadonlyService.getItem(Fd.PROFILES_KEY, []).map(t => ({
            ...t,
            location: Ln(t.location) ? this.uriIdentityService.extUri.joinPath(this.profilesHome, t.location) : F.revive(t.location)
          }));
        }
        getStoredProfileAssociations() {
          return this.stateReadonlyService.getItem(Fd.PROFILE_ASSOCIATIONS_KEY, {});
        }
        getDefaultProfileExtensionsLocation() {
          return this.uriIdentityService.extUri.joinPath(F.file(this.nativeEnvironmentService.extensionsPath).with({
            scheme: this.profilesHome.scheme
          }), "extensions.json");
        }
      }, Fd = W([w(0, kC), w(1, $r), w(2, Ds), w(3, dn), w(4, Z)], Fd), wa = class extends Fd {
        constructor(e, t, n, r, s) {
          super(e, t, n, r, s), this.stateService = e;
        }
        saveStoredProfiles(e) {
          e.length ? this.stateService.setItem(wa.PROFILES_KEY, e.map(t => ({
            ...t,
            location: this.uriIdentityService.extUri.basename(t.location)
          }))) : this.stateService.removeItem(wa.PROFILES_KEY);
        }
        saveStoredProfileAssociations(e) {
          e.emptyWindows || e.workspaces ? this.stateService.setItem(wa.PROFILE_ASSOCIATIONS_KEY, e) : this.stateService.removeItem(wa.PROFILE_ASSOCIATIONS_KEY);
        }
      }, wa = W([w(0, _r), w(1, $r), w(2, Ds), w(3, dn), w(4, Z)], wa), lA = class extends wa {
        constructor(e, t, n, r) {
          super(new cA(0, t, r, n), e, t, n, r);
        }
        async init() {
          return await this.stateService.init(), super.init();
        }
      }, lA = W([w(0, $r), w(1, Ds), w(2, dn), w(3, Z)], lA);
    }
  }),
  ji,
  pS,
  Oc = g({
    "userDataProfile.js"() {
      "use strict";

      p(), Gr(), Wt(), ne(), te(), Wi(), Ws(), KVe(), Cr(), ji = Fs, pS = class extends wa {
        constructor(e, t, n, r, s) {
          super(e, t, n, r, s);
        }
        getAssociatedEmptyWindows() {
          const e = [];
          for (const t of this.profilesObject.emptyWindows.keys()) e.push({
            id: t
          });
          return e;
        }
      }, pS = W([w(0, _r), w(1, $r), w(2, Ds), w(3, dn), w(4, Z)], pS);
    }
  }),
  oh,
  st,
  hS = g({
    "severity.js"() {
      "use strict";

      p(), Hn(), oh = (e => (e[e.Ignore = 0] = "Ignore", e[e.Info = 1] = "Info", e[e.Warning = 2] = "Warning", e[e.Error = 3] = "Error", e[e.AI = 4] = "AI", e[e.Success = 5] = "Success", e))(oh || {}), (e => {
        const t = "error",
          n = "warning",
          r = "warn",
          s = "info",
          i = "ignore",
          a = "success";
        function o(d) {
          return d ? Pi(t, d) ? 3 : Pi(n, d) || Pi(r, d) ? 2 : Pi(s, d) ? 1 : Pi(a, d) ? 5 : 0 : 0;
        }
        e.fromValue = o;
        function l(d) {
          switch (d) {
            case 3:
              return t;
            case 2:
              return n;
            case 1:
              return s;
            case 5:
              return a;
            default:
              return i;
          }
        }
        e.toString = l;
      })(oh || (oh = {})), st = oh;
    }
  });
function Vs(e) {
  if (!e || typeof e != "object" || e instanceof RegExp) return e;
  const t = Array.isArray(e) ? [] : {};
  return Object.entries(e).forEach(([n, r]) => {
    t[n] = r && typeof r == "object" ? Vs(r) : r;
  }), t;
}
function zVe(e) {
  if (!e || typeof e != "object") return e;
  const t = [e];
  for (; t.length > 0;) {
    const n = t.shift();
    Object.freeze(n);
    for (const r in n) if (uA.call(n, r)) {
      const s = n[r];
      typeof s == "object" && !Object.isFrozen(s) && !YFe(s) && t.push(s);
    }
  }
  return e;
}
function YVe(e, t) {
  return dA(e, t, new Set());
}
function dA(e, t, n) {
  if (yr(e)) return e;
  const r = t(e);
  if (typeof r < "u") return r;
  if (Array.isArray(e)) {
    const s = [];
    for (const i of e) s.push(dA(i, t, n));
    return s;
  }
  if (Un(e)) {
    if (n.has(e)) throw new Error("Cannot clone recursive data-structure");
    n.add(e);
    const s = {};
    for (const i in e) uA.call(e, i) && (s[i] = dA(e[i], t, n));
    return n.delete(e), s;
  }
  return e;
}
function ch(e, t, n = !0) {
  return Un(e) ? (Un(t) && Object.keys(t).forEach(r => {
    r in e ? n && (Un(e[r]) && Un(t[r]) ? ch(e[r], t[r], n) : e[r] = t[r]) : e[r] = t[r];
  }), e) : t;
}
function $s(e, t) {
  if (e === t) return !0;
  if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
  let n, r;
  if (Array.isArray(e)) {
    if (e.length !== t.length) return !1;
    for (n = 0; n < e.length; n++) if (!$s(e[n], t[n])) return !1;
  } else {
    const s = [];
    for (r in e) s.push(r);
    s.sort();
    const i = [];
    for (r in t) i.push(r);
    if (i.sort(), !$s(s, i)) return !1;
    for (n = 0; n < s.length; n++) if (!$s(e[s[n]], t[s[n]])) return !1;
  }
  return !0;
}
function JVe(e) {
  const t = new Set();
  return JSON.stringify(e, (n, r) => {
    if (Un(r) || Array.isArray(r)) {
      if (t.has(r)) return "[Circular]";
      t.add(r);
    }
    return typeof r == "bigint" ? `[BigInt ${r.toString()}]` : r;
  });
}
function CG(e, t) {
  const n = t.toLowerCase(),
    r = Object.keys(e).find(s => s.toLowerCase() === n);
  return r ? e[r] : e[t];
}
var uA,
  ss = g({
    "objects.js"() {
      "use strict";

      p(), tt(), uA = Object.prototype.hasOwnProperty;
    }
  });
function IG(e, t) {
  const n = Vs(e);
  let r = (n.buttons ?? []).map(o => X3(o).withMnemonic),
    s = (e.buttons || []).map((o, l) => l),
    i = 0,
    a = n.cancelId ?? r.length - 1;
  if (r.length > 1) {
    const o = typeof a == "number" ? r[a] : void 0;
    if (Be || q) {
      if (typeof o == "string" && r.length > 1 && a !== 1) {
        r.splice(a, 1), r.splice(1, 0, o);
        const l = s[a];
        s.splice(a, 1), s.splice(1, 0, l), a = 1;
      }
      Be && r.length > 1 && (r = r.reverse(), s = s.reverse(), i = r.length - 1, typeof o == "string" && (a = i - 1));
    } else if (ee && typeof o == "string" && r.length > 1 && a !== r.length - 1) {
      r.splice(a, 1), r.push(o);
      const l = s[a];
      s.splice(a, 1), s.push(l), a = r.length - 1;
    }
  }
  return n.buttons = r, n.defaultId = i, n.cancelId = a, n.noLink = !0, n.title = n.title || t.nameLong, {
    options: n,
    buttonIndeces: s
  };
}
var XVe,
  QVe,
  AG = g({
    "dialogs.js"() {
      "use strict";

      p(), Ft(), hS(), Le(), ne(), Ta(), oe(), ss(), XVe = Q("dialogService"), QVe = Q("fileDialogService");
    }
  });
import Lc from "electron";
async function MG(e, t) {
  let n = e;
  for (; !(await t(n));) {
    const r = it(n);
    if (r === n) return;
    n = r;
  }
  return n;
}
var ui,
  gS,
  Ea = g({
    "dialogMainService.js"() {
      "use strict";

      p(), le(), re(), so(), Ta(), j(), NT(), be(), oe(), fn(), Le(), AG(), ne(), te(), ht(), Cn(), ui = Q("dialogMainService"), gS = class {
        constructor(e, t) {
          this.logService = e, this.productService = t, this.windowFileDialogLocks = new Map(), this.windowDialogQueues = new Map(), this.noWindowDialogueQueue = new td();
        }
        pickFileFolder(e, t) {
          return this.doPick({
            ...e,
            pickFolders: !0,
            pickFiles: !0,
            title: E(1855, null)
          }, t);
        }
        pickFolder(e, t) {
          return this.doPick({
            ...e,
            pickFolders: !0,
            title: E(1856, null)
          }, t);
        }
        pickFile(e, t) {
          return this.doPick({
            ...e,
            pickFiles: !0,
            title: E(1857, null)
          }, t);
        }
        pickWorkspace(e, t) {
          const n = E(1858, null),
            r = X3(E(1859, null)).withMnemonic,
            s = fW;
          return this.doPick({
            ...e,
            pickFiles: !0,
            title: n,
            filters: s,
            buttonLabel: r
          }, t);
        }
        async doPick(e, t) {
          const n = {
            title: e.title,
            buttonLabel: e.buttonLabel,
            filters: e.filters,
            defaultPath: e.defaultPath
          };
          (typeof e.pickFiles == "boolean" || typeof e.pickFolders == "boolean") && (n.properties = void 0, e.pickFiles && e.pickFolders && (n.properties = ["multiSelections", "openDirectory", "openFile", "createDirectory"])), n.properties || (n.properties = ["multiSelections", e.pickFolders ? "openDirectory" : "openFile", "createDirectory"]), q && n.properties.push("treatPackageAsDirectory");
          const r = await this.showOpenDialog(n, (t || Lc.BrowserWindow.getFocusedWindow()) ?? void 0);
          if (r && r.filePaths && r.filePaths.length > 0) return r.filePaths;
        }
        getWindowDialogQueue(e) {
          if (e) {
            const t = e.id;
            let n = this.windowDialogQueues.get(t);
            return n || (n = new td(), this.windowDialogQueues.set(t, n), O.once(n.onDrained)(() => this.windowDialogQueues.delete(t))), n;
          } else return this.noWindowDialogueQueue;
        }
        showMessageBox(e, t) {
          return this.getWindowDialogQueue(t).queue(async () => {
            const {
              options: n,
              buttonIndeces: r
            } = IG(e, this.productService);
            let s;
            return t ? s = await Lc.dialog.showMessageBox(t, n) : s = await Lc.dialog.showMessageBox(n), {
              response: r[s.response],
              checkboxChecked: s.checkboxChecked
            };
          });
        }
        async showSaveDialog(e, t) {
          if (e.defaultPath) {
            const r = await MG(it(e.defaultPath), s => ae.exists(s));
            e.defaultPath = r ? L(r, kt(e.defaultPath)) : void 0;
          }
          const n = this.acquireFileDialogLock(e, t);
          if (!n) return this.logService.error("[DialogMainService]: file save dialog is already or will be showing for the window with the same configuration"), {
            canceled: !0,
            filePath: ""
          };
          try {
            return await this.getWindowDialogQueue(t).queue(async () => {
              let r;
              return t ? r = await Lc.dialog.showSaveDialog(t, e) : r = await Lc.dialog.showSaveDialog(e), r.filePath = this.normalizePath(r.filePath), r;
            });
          } finally {
            wr(n);
          }
        }
        normalizePath(e) {
          return e && q && (e = rd(e)), e;
        }
        normalizePaths(e) {
          return e.map(t => this.normalizePath(t));
        }
        async showOpenDialog(e, t) {
          e.defaultPath && (e.defaultPath = await MG(e.defaultPath, r => ae.exists(r)));
          const n = this.acquireFileDialogLock(e, t);
          if (!n) return this.logService.error("[DialogMainService]: file open dialog is already or will be showing for the window with the same configuration"), {
            canceled: !0,
            filePaths: []
          };
          try {
            return await this.getWindowDialogQueue(t).queue(async () => {
              let r;
              return t ? r = await Lc.dialog.showOpenDialog(t, e) : r = await Lc.dialog.showOpenDialog(e), r.filePaths = this.normalizePaths(r.filePaths), r;
            });
          } finally {
            wr(n);
          }
        }
        acquireFileDialogLock(e, t) {
          if (!t) return Y.None;
          this.logService.trace("[DialogMainService]: request to acquire file dialog lock", e);
          let n = this.windowFileDialogLocks.get(t.id);
          n || (n = new Set(), this.windowFileDialogLocks.set(t.id, n));
          const r = ro(e);
          if (!n.has(r)) return this.logService.trace("[DialogMainService]: new file dialog lock created", e), n.add(r), ge(() => {
            this.logService.trace("[DialogMainService]: file dialog lock disposed", e), n?.delete(r), n?.size === 0 && this.windowFileDialogLocks.delete(t.id);
          });
        }
      }, gS = W([w(0, Z), w(1, Qe)], gS);
    }
  }),
  mA,
  ZVe = g({
    "storageBackup.js"() {
      "use strict";

      p(), mA = "cursor.storage.disableSqliteStorageBackup";
    }
  }),
  PG,
  e$e = g({
    "storageAutoVacuum.js"() {
      "use strict";

      p(), PG = "cursor.storage.sqliteIncrementalAutoVacuumOnClose";
    }
  }),
  NG,
  t$e = g({
    "storageAuthTokenEncryption.js"() {
      "use strict";

      p(), NG = "cursor.storage.authTokenEncryptionAtRest";
    }
  });
import n$e from "electron";