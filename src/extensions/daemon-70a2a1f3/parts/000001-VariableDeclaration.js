const import_meta_url = require("node:url").pathToFileURL(__filename).href;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod2) => function __require() {
  return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = {
    exports: {}
  }).exports, mod2), mod2.exports;
};
var __export = (target, all) => {
  for (var name17 in all) __defProp(target, name17, {
    get: all[name17],
    enumerable: true
  });
};
var __copyProps = (to3, from2, except, desc) => {
  if (from2 && typeof from2 === "object" || typeof from2 === "function") {
    for (let key of __getOwnPropNames(from2)) if (!__hasOwnProp.call(to3, key) && key !== except) __defProp(to3, key, {
      get: () => from2[key],
      enumerable: !(desc = __getOwnPropDesc(from2, key)) || desc.enumerable
    });
  }
  return to3;
};
var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", {
  value: mod2,
  enumerable: true
}) : target, mod2));
function isPathSafeSessionId(sessionId) {
  return SAFE_SESSION_ID.test(sessionId) && !sessionId.includes("..");
}
function assertPathSafeSessionId(sessionId) {
  if (!isPathSafeSessionId(sessionId)) {
    throw new Error(`Invalid sessionId ${JSON.stringify(sessionId)}: must be one path segment, start with a letter or digit, use only [A-Za-z0-9._-], and be at most 128 chars`);
  }
}
var SAFE_SESSION_ID;
var init_session_id = __esm({
  "../agent-host/dist/storage/session-id.js"() {
    "use strict";

    SAFE_SESSION_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
  }
});
function stateVscdbUpsert(table) {
  return `INSERT INTO ${table} (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value WHERE value IS NOT excluded.value`;
}
var STATE_VSCDB_PRAGMAS, STATE_VSCDB_TABLES;
var init_state_vscdb = __esm({
  "../agent-host/dist/storage/state-vscdb.js"() {
    "use strict";

    STATE_VSCDB_PRAGMAS = {
      autoVacuum: "PRAGMA auto_vacuum = INCREMENTAL;",
      userVersion: "PRAGMA user_version = 1;",
      journalMode: "PRAGMA journal_mode = WAL;",
      synchronous: "PRAGMA synchronous = NORMAL;",
      walAutocheckpoint: "PRAGMA wal_autocheckpoint = 1000;"
    };
    STATE_VSCDB_TABLES = ["CREATE TABLE IF NOT EXISTS ItemTable (key TEXT UNIQUE ON CONFLICT REPLACE, value BLOB);", "CREATE TABLE IF NOT EXISTS cursorDiskKV (key TEXT UNIQUE ON CONFLICT REPLACE, value BLOB);"];
  }
});
function loadNodeSqlite() {
  return process.getBuiltinModule("node:sqlite");
}
function errorCode(error3) {
  if (!(error3 instanceof Error)) {
    return {};
  }
  const code = "code" in error3 ? error3.code : void 0;
  const errcode = "errcode" in error3 ? error3.errcode : void 0;
  return {
    code: typeof code === "string" ? code : void 0,
    sqliteErrcode: typeof errcode === "number" ? errcode : void 0
  };
}
function isThenable(value) {
  return (typeof value === "object" || typeof value === "function") && value !== null && "then" in value && typeof value.then === "function";
}
function withoutAbsolutePath(error3, relPath) {
  const {
    code
  } = errorCode(error3);
  return code === void 0 ? error3 : Object.assign(new Error(`${code} on ${relPath}`), {
    code
  });
}
function readPragma(db, name17) {
  return db.prepare(`PRAGMA ${name17}`).get()?.[name17];
}
function openWithEnvelope(filePath) {
  const db = new (loadNodeSqlite().DatabaseSync)(filePath, {
    enableForeignKeyConstraints: false
  });
  try {
    db.exec(`PRAGMA busy_timeout = ${BUSY_TIMEOUT_MS};`);
    if (readPragma(db, "auto_vacuum") !== 2) {
      db.exec(STATE_VSCDB_PRAGMAS.autoVacuum);
    }
    if (readPragma(db, "user_version") !== 1) {
      db.exec(STATE_VSCDB_PRAGMAS.userVersion);
    }
    setJournalMode(db);
    db.exec(STATE_VSCDB_PRAGMAS.synchronous + STATE_VSCDB_PRAGMAS.walAutocheckpoint + STATE_VSCDB_TABLES.join(""));
    return db;
  } catch (error3) {
    db.close();
    throw error3;
  }
}
function setJournalMode(db) {
  const deadline = performance.now() + BUSY_TIMEOUT_MS;
  const sleeper = new Int32Array(new SharedArrayBuffer(4));
  for (;;) {
    try {
      db.exec(STATE_VSCDB_PRAGMAS.journalMode);
      return;
    } catch (error3) {
      if (errorCode(error3).sqliteErrcode !== 5 || performance.now() >= deadline) {
        throw error3;
      }
      Atomics.wait(sleeper, 0, 0, 10);
    }
  }
}
function openReadOnly(filePath, relPath) {
  if (pathIsOccupied(filePath) && !isRegularFile(filePath)) {
    throw new AgentHostStoreNotAFileError(relPath);
  }
  const db = new (loadNodeSqlite().DatabaseSync)(filePath, {
    readOnly: true,
    enableForeignKeyConstraints: false
  });
  try {
    db.exec(`PRAGMA busy_timeout = ${BUSY_TIMEOUT_MS};`);
    const envelope = db.prepare("SELECT count(*) AS n FROM sqlite_master WHERE name = 'ItemTable'").get();
    if (readCount(envelope) === 0) {
      throw new AgentHostStoreEmptyError(relPath);
    }
    return db;
  } catch (error3) {
    db.close();
    throw error3;
  }
}
function readCount(row) {
  return typeof row === "object" && row !== null && "n" in row && typeof row.n === "number" ? row.n : 0;
}
function isRegularFile(filePath) {
  try {
    return import_node_fs.default.lstatSync(filePath).isFile();
  } catch {
    return false;
  }
}
function pathIsOccupied(filePath) {
  try {
    import_node_fs.default.lstatSync(filePath);
    return true;
  } catch (error3) {
    const {
      code
    } = errorCode(error3);
    return code !== "ENOENT" && code !== "ENOTDIR";
  }
}
function ensurePrivateFile(filePath, relPath) {
  try {
    import_node_fs.default.mkdirSync(import_node_path.default.dirname(filePath), {
      recursive: true,
      mode: 448
    });
    let created = true;
    try {
      import_node_fs.default.writeFileSync(filePath, new Uint8Array(), {
        mode: 384,
        flag: "wx"
      });
    } catch (error3) {
      if (errorCode(error3).code !== "EEXIST") {
        throw error3;
      }
      created = false;
    }
    if (!isRegularFile(filePath)) {
      throw new AgentHostStoreNotAFileError(relPath);
    }
    return created;
  } catch (error3) {
    throw withoutAbsolutePath(error3, relPath);
  }
}
function prefixUpperBound(prefix) {
  const codePoints = Array.from(prefix, c => c.codePointAt(0) ?? 0);
  while (codePoints.length > 0) {
    const last = codePoints[codePoints.length - 1];
    if (last < 1114111) {
      const next = last + 1;
      codePoints[codePoints.length - 1] = next >= 55296 && next <= 57343 ? 57344 : next;
      return String.fromCodePoint(...codePoints);
    }
    codePoints.pop();
  }
  return new Uint8Array(0);
}
function assertKey(key) {
  if (key.includes("\0") || !key.isWellFormed()) {
    throw new TypeError(`Key must be well-formed text without NUL: ${JSON.stringify(key)}`);
  }
}
function upsertBindingNullAsEmpty(table) {
  return stateVscdbUpsert(table).replace("VALUES (?, ?)", "VALUES (?, COALESCE(?, X''))");
}
var import_node_fs, import_node_path, BUSY_TIMEOUT_MS, AgentHostStoreEmptyError, AgentHostStoreNotAFileError, RawTable, AgentHostItemTable, AgentHostBlobTable, AgentHostSqliteStore;
var init_sqlite_store = __esm({
  "../agent-host/dist/storage/sqlite-store.js"() {
    "use strict";

    import_node_fs = __toESM(require("node:fs"), 1);
    import_node_path = __toESM(require("node:path"), 1);
    init_state_vscdb();
    BUSY_TIMEOUT_MS = 5e3;
    AgentHostStoreEmptyError = class extends Error {
      constructor(relPath) {
        super(`${relPath} exists but holds no store yet`);
        this.name = "AgentHostStoreEmptyError";
      }
    };
    AgentHostStoreNotAFileError = class extends Error {
      constructor(relPath) {
        super(`${relPath} exists and is not a regular file`);
        this.name = "AgentHostStoreNotAFileError";
      }
    };
    RawTable = class {
      constructor(db, table, guard) {
        this.guard = guard;
        this.getStmt = db.prepare(`SELECT value FROM ${table} WHERE key = ?`);
        this.setStmt = db.prepare(upsertBindingNullAsEmpty(table));
        this.deleteStmt = db.prepare(`DELETE FROM ${table} WHERE key = ?`);
        const range2 = `WHERE key >= ? AND key < ? AND value IS NOT NULL ORDER BY key`;
        this.keysStmt = db.prepare(`SELECT key FROM ${table} ${range2}`);
        this.entriesStmt = db.prepare(`SELECT key, value FROM ${table} ${range2}`);
      }
      get(key) {
        assertKey(key);
        return this.guard(() => this.getStmt.get(key)?.value ?? void 0);
      }
      set(key, value) {
        assertKey(key);
        this.guard(() => this.setStmt.run(key, value));
      }
      delete(key) {
        assertKey(key);
        this.guard(() => this.deleteStmt.run(key));
      }
      keys(prefix) {
        assertKey(prefix);
        return this.guard(() => this.keysStmt.all(prefix, prefixUpperBound(prefix)).map(row => String(row.key)));
      }
      entries(prefix) {
        assertKey(prefix);
        return this.guard(() => this.entriesStmt.all(prefix, prefixUpperBound(prefix)).map(row => ({
          key: String(row.key),
          value: row.value
        })));
      }
    };
    AgentHostItemTable = class {
      constructor(raw) {
        this.raw = raw;
      }
      get(key) {
        const column = this.raw.get(key);
        return column === void 0 ? void 0 : this.parse(column, key);
      }
      set(key, value) {
        if (value === void 0 || value === null) {
          this.raw.delete(key);
        } else {
          this.raw.set(key, JSON.stringify(value));
        }
      }
      delete(key) {
        this.raw.delete(key);
      }
      keys(prefix = "") {
        return this.raw.keys(prefix);
      }
      entries(prefix = "") {
        return this.raw.entries(prefix).map(({
          key,
          value
        }) => ({
          key,
          value: this.parse(value, key)
        }));
      }
      parse(column, key) {
        const text4 = column instanceof Uint8Array ? new TextDecoder().decode(column) : column;
        if (typeof text4 !== "string") {
          throw new Error(`Unexpected column type for key ${key}`);
        }
        try {
          const value = JSON.parse(text4);
          return value;
        } catch (error3) {
          throw new Error(`Value at key ${key} is not valid JSON`, {
            cause: error3
          });
        }
      }
    };
    AgentHostBlobTable = class {
      constructor(raw) {
        this.raw = raw;
      }
      get(key) {
        const column = this.raw.get(key);
        return column === void 0 ? void 0 : this.bytes(column, key);
      }
      set(key, value) {
        if (!(value instanceof Uint8Array)) {
          throw new TypeError(`Blob for key ${key} must be a Uint8Array`);
        }
        this.raw.set(key, value);
      }
      delete(key) {
        this.raw.delete(key);
      }
      keys(prefix = "") {
        return this.raw.keys(prefix);
      }
      entries(prefix = "") {
        return this.raw.entries(prefix).map(({
          key,
          value
        }) => ({
          key,
          value: this.bytes(value, key)
        }));
      }
      bytes(column, key) {
        if (column instanceof Uint8Array) {
          return column;
        }
        if (typeof column === "string") {
          return new TextEncoder().encode(column);
        }
        throw new Error(`Unexpected column type for key ${key}`);
      }
    };
    AgentHostSqliteStore = class _AgentHostSqliteStore {
      constructor(db, path57, relPath, created, emit2) {
        this.db = db;
        this.path = path57;
        this.relPath = relPath;
        this.created = created;
        this.emit = emit2;
        this.closed = false;
        const guard = fn => this.guard(fn);
        this.items = new AgentHostItemTable(new RawTable(db, "ItemTable", guard));
        this.blobs = new AgentHostBlobTable(new RawTable(db, "cursorDiskKV", guard));
      }
      static open(filePath, options2) {
        return _AgentHostSqliteStore.openWith(filePath, options2, false);
      }
      static openReadOnly(filePath, options2) {
        return _AgentHostSqliteStore.openWith(filePath, options2, true);
      }
      static openWith(filePath, options2, readOnly) {
        const relPath = options2?.relPath ?? import_node_path.default.basename(filePath);
        const {
          store,
          observer
        } = options2 ?? {};
        const emit2 = store !== void 0 && observer !== void 0 ? event => observer({
          ...event,
          store,
          relPath
        }) : () => {};
        const startedAt = performance.now();
        let created = false;
        let opened;
        try {
          if (!readOnly) {
            created = ensurePrivateFile(filePath, relPath);
          }
          const db = readOnly ? openReadOnly(filePath, relPath) : openWithEnvelope(filePath);
          try {
            opened = new _AgentHostSqliteStore(db, filePath, relPath, created, emit2);
          } catch (error3) {
            db.close();
            throw error3;
          }
        } catch (error3) {
          emit2({
            kind: "open_failed",
            durationMs: performance.now() - startedAt,
            error: error3,
            ...errorCode(error3)
          });
          throw error3;
        }
        try {
          emit2({
            kind: "opened",
            created,
            durationMs: performance.now() - startedAt
          });
        } catch (error3) {
          opened.close();
          throw error3;
        }
        return opened;
      }
      transaction(fn) {
        return this.guard(() => this.runTransaction(fn));
      }
      dataVersion() {
        const value = this.guard(() => readPragma(this.db, "data_version"));
        if (typeof value === "number") {
          return value;
        }
        if (typeof value === "bigint") {
          return Number(value);
        }
        throw new Error(`Unexpected data_version for ${this.relPath}`);
      }
      runTransaction(fn) {
        const startedAt = performance.now();
        let failure2;
        try {
          this.db.exec("BEGIN IMMEDIATE");
          const result = fn();
          if (isThenable(result)) {
            throw new TypeError(`Transaction on ${this.relPath} needs a synchronous callback; it returned a promise`);
          }
          this.guard(() => this.db.exec("COMMIT"));
          return result;
        } catch (error3) {
          failure2 = {
            outcome: "rolled_back",
            error: error3
          };
          if (!this.closed) {
            try {
              this.db.exec("ROLLBACK");
            } catch (rollbackError) {
              if (!(rollbackError instanceof Error) || !rollbackError.message.includes("no transaction is active")) {
                failure2 = {
                  outcome: "rollback_failed",
                  error: rollbackError
                };
                throw new AggregateError([error3, rollbackError], `Transaction on ${this.relPath} failed and could not roll back`);
              }
            }
          }
          throw error3;
        } finally {
          this.emit({
            kind: "transaction",
            durationMs: performance.now() - startedAt,
            outcome: failure2?.outcome ?? "committed",
            ...errorCode(failure2?.error)
          });
        }
      }
      get isClosed() {
        return this.closed;
      }
      close() {
        if (this.closed) {
          return;
        }
        this.closed = true;
        this.db.close();
      }
      guard(fn) {
        if (this.closed) {
          this.emit({
            kind: "closed_store_use"
          });
          throw new Error(`Agent host store ${this.relPath} is closed`);
        }
        return fn();
      }
    };
  }
});
var import_node_fs2, import_node_path2, AGENT_HOST_SESSIONS_DIR_NAME, AGENT_HOST_GLOBAL_DB_FILE_NAME, AGENT_HOST_SESSION_DB_FILE_NAME, AgentHostStorage;
var init_agent_host_storage = __esm({
  "../agent-host/dist/storage/agent-host-storage.js"() {
    "use strict";

    import_node_fs2 = __toESM(require("node:fs"), 1);
    import_node_path2 = __toESM(require("node:path"), 1);
    init_session_id();
    init_sqlite_store();
    AGENT_HOST_SESSIONS_DIR_NAME = "sessions";
    AGENT_HOST_GLOBAL_DB_FILE_NAME = "data.sqlite";
    AGENT_HOST_SESSION_DB_FILE_NAME = "session.sqlite";
    AgentHostStorage = class {
      constructor(storageDir, observer) {
        this.storageDir = storageDir;
        this.observer = observer;
        if (storageDir.length === 0) {
          throw new Error("Agent host storage needs a non-empty storageDir");
        }
        this.sessionsDir = import_node_path2.default.join(storageDir, AGENT_HOST_SESSIONS_DIR_NAME);
        this.globalDbPath = import_node_path2.default.join(storageDir, AGENT_HOST_GLOBAL_DB_FILE_NAME);
      }
      openGlobalStore() {
        return this.open("global", this.globalDbPath);
      }
      sessionDir(sessionId) {
        assertPathSafeSessionId(sessionId);
        return import_node_path2.default.join(this.sessionsDir, sessionId);
      }
      sessionDbPath(sessionId) {
        return import_node_path2.default.join(this.sessionDir(sessionId), AGENT_HOST_SESSION_DB_FILE_NAME);
      }
      sessionDbRelPath(sessionId) {
        return this.relPath(this.sessionDbPath(sessionId));
      }
      hasSessionStore(sessionId) {
        return pathIsOccupied(this.sessionDbPath(sessionId));
      }
      openSessionStore(sessionId) {
        return this.open("session", this.sessionDbPath(sessionId));
      }
      readSessionStore(sessionId) {
        const filePath = this.sessionDbPath(sessionId);
        return AgentHostSqliteStore.openReadOnly(filePath, {
          store: "session",
          relPath: this.relPath(filePath),
          observer: this.observer
        });
      }
      open(store, filePath) {
        return AgentHostSqliteStore.open(filePath, {
          store,
          relPath: this.relPath(filePath),
          observer: this.observer
        });
      }
      deleteSessionDir(sessionId) {
        const dir = this.sessionDir(sessionId);
        try {
          import_node_fs2.default.rmSync(dir, {
            recursive: true,
            force: true
          });
        } catch (error3) {
          throw withoutAbsolutePath(error3, this.relPath(dir));
        }
      }
      relPath(filePath) {
        return import_node_path2.default.relative(this.storageDir, filePath).split(import_node_path2.default.sep).join("/");
      }
      listSessionIds() {
        let entries;
        try {
          entries = import_node_fs2.default.readdirSync(this.sessionsDir, {
            withFileTypes: true
          });
        } catch (error3) {
          if (errorCode(error3).code === "ENOENT") {
            return [];
          }
          throw withoutAbsolutePath(error3, this.relPath(this.sessionsDir));
        }
        return entries.filter(entry => entry.isDirectory() && isPathSafeSessionId(entry.name) && isRegularFile(import_node_path2.default.join(this.sessionsDir, entry.name, AGENT_HOST_SESSION_DB_FILE_NAME))).map(entry => entry.name).sort();
      }
    };
  }
});
function markAgentHostBlobReadSource(store, source) {
  sourceByStore.set(store, source);
  return store;
}
function getAgentHostBlobReadSource(store) {
  return sourceByStore.get(store);
}
var sourceByStore;
var init_blob_read_source = __esm({
  "../agent-host/dist/storage/blob-read-source.js"() {
    "use strict";

    sourceByStore = new WeakMap();
  }
});
function getAbortReasonInfo(reason) {
  if (reason instanceof Error) {
    return {
      abortReasonType: "error",
      abortReasonName: reason.name,
      abortReasonMessage: reason.message
    };
  }
  if (typeof reason === "string") {
    return {
      abortReasonType: "string",
      abortReasonMessage: reason
    };
  }
  if (reason === void 0) {
    return {
      abortReasonType: "undefined"
    };
  }
  return {
    abortReasonType: typeof reason
  };
}
var init_abort_reason = __esm({
  "../context/dist/abort-reason.js"() {
    "use strict";
  }
});
var _globalThis;
var init_globalThis = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/platform/node/globalThis.js"() {
    _globalThis = typeof globalThis === "object" ? globalThis : global;
  }
});
var init_node = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/platform/node/index.js"() {
    init_globalThis();
  }
});
var init_platform = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/platform/index.js"() {
    init_node();
  }
});
var VERSION;
var init_version = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/version.js"() {
    VERSION = "1.9.0";
  }
});
function _makeCompatibilityCheck(ownVersion) {
  var acceptedVersions = new Set([ownVersion]);
  var rejectedVersions = new Set();
  var myVersionMatch = ownVersion.match(re);
  if (!myVersionMatch) {
    return function () {
      return false;
    };
  }
  var ownVersionParsed = {
    major: +myVersionMatch[1],
    minor: +myVersionMatch[2],
    patch: +myVersionMatch[3],
    prerelease: myVersionMatch[4]
  };
  if (ownVersionParsed.prerelease != null) {
    return function isExactmatch(globalVersion) {
      return globalVersion === ownVersion;
    };
  }
  function _reject(v2) {
    rejectedVersions.add(v2);
    return false;
  }
  function _accept(v2) {
    acceptedVersions.add(v2);
    return true;
  }
  return function isCompatible2(globalVersion) {
    if (acceptedVersions.has(globalVersion)) {
      return true;
    }
    if (rejectedVersions.has(globalVersion)) {
      return false;
    }
    var globalVersionMatch = globalVersion.match(re);
    if (!globalVersionMatch) {
      return _reject(globalVersion);
    }
    var globalVersionParsed = {
      major: +globalVersionMatch[1],
      minor: +globalVersionMatch[2],
      patch: +globalVersionMatch[3],
      prerelease: globalVersionMatch[4]
    };
    if (globalVersionParsed.prerelease != null) {
      return _reject(globalVersion);
    }
    if (ownVersionParsed.major !== globalVersionParsed.major) {
      return _reject(globalVersion);
    }
    if (ownVersionParsed.major === 0) {
      if (ownVersionParsed.minor === globalVersionParsed.minor && ownVersionParsed.patch <= globalVersionParsed.patch) {
        return _accept(globalVersion);
      }
      return _reject(globalVersion);
    }
    if (ownVersionParsed.minor <= globalVersionParsed.minor) {
      return _accept(globalVersion);
    }
    return _reject(globalVersion);
  };
}
var re, isCompatible;
var init_semver = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/internal/semver.js"() {
    init_version();
    re = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
    isCompatible = _makeCompatibilityCheck(VERSION);
  }
});
function registerGlobal(type2, instance, diag, allowOverride) {
  var _a18;
  if (allowOverride === void 0) {
    allowOverride = false;
  }
  var api = _global[GLOBAL_OPENTELEMETRY_API_KEY] = (_a18 = _global[GLOBAL_OPENTELEMETRY_API_KEY]) !== null && _a18 !== void 0 ? _a18 : {
    version: VERSION
  };
  if (!allowOverride && api[type2]) {
    var err = new Error("@opentelemetry/api: Attempted duplicate registration of API: " + type2);
    diag.error(err.stack || err.message);
    return false;
  }
  if (api.version !== VERSION) {
    var err = new Error("@opentelemetry/api: Registration of version v" + api.version + " for " + type2 + " does not match previously registered API v" + VERSION);
    diag.error(err.stack || err.message);
    return false;
  }
  api[type2] = instance;
  diag.debug("@opentelemetry/api: Registered a global for " + type2 + " v" + VERSION + ".");
  return true;
}
function getGlobal(type2) {
  var _a18, _b2;
  var globalVersion = (_a18 = _global[GLOBAL_OPENTELEMETRY_API_KEY]) === null || _a18 === void 0 ? void 0 : _a18.version;
  if (!globalVersion || !isCompatible(globalVersion)) {
    return;
  }
  return (_b2 = _global[GLOBAL_OPENTELEMETRY_API_KEY]) === null || _b2 === void 0 ? void 0 : _b2[type2];
}
function unregisterGlobal(type2, diag) {
  diag.debug("@opentelemetry/api: Unregistering a global for " + type2 + " v" + VERSION + ".");
  var api = _global[GLOBAL_OPENTELEMETRY_API_KEY];
  if (api) {
    delete api[type2];
  }
}
var major, GLOBAL_OPENTELEMETRY_API_KEY, _global;
var init_global_utils = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/internal/global-utils.js"() {
    init_platform();
    init_version();
    init_semver();
    major = VERSION.split(".")[0];
    GLOBAL_OPENTELEMETRY_API_KEY = Symbol.for("opentelemetry.js.api." + major);
    _global = _globalThis;
  }
});
function logProxy(funcName, namespace, args) {
  var logger157 = getGlobal("diag");
  if (!logger157) {
    return;
  }
  args.unshift(namespace);
  return logger157[funcName].apply(logger157, __spreadArray([], __read(args), false));
}
var __read, __spreadArray, DiagComponentLogger;
var init_ComponentLogger = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/diag/ComponentLogger.js"() {
    init_global_utils();
    __read = function (o, n) {
      var m2 = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m2) return o;
      var i = m2.call(o),
        r,
        ar2 = [],
        e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar2.push(r.value);
      } catch (error3) {
        e = {
          error: error3
        };
      } finally {
        try {
          if (r && !r.done && (m2 = i["return"])) m2.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar2;
    };
    __spreadArray = function (to3, from2, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from2.length, ar2; i < l; i++) {
        if (ar2 || !(i in from2)) {
          if (!ar2) ar2 = Array.prototype.slice.call(from2, 0, i);
          ar2[i] = from2[i];
        }
      }
      return to3.concat(ar2 || Array.prototype.slice.call(from2));
    };
    DiagComponentLogger = (function () {
      function DiagComponentLogger2(props) {
        this._namespace = props.namespace || "DiagComponentLogger";
      }
      DiagComponentLogger2.prototype.debug = function () {
        var args = [];
        for (var _i2 = 0; _i2 < arguments.length; _i2++) {
          args[_i2] = arguments[_i2];
        }
        return logProxy("debug", this._namespace, args);
      };
      DiagComponentLogger2.prototype.error = function () {
        var args = [];
        for (var _i2 = 0; _i2 < arguments.length; _i2++) {
          args[_i2] = arguments[_i2];
        }
        return logProxy("error", this._namespace, args);
      };
      DiagComponentLogger2.prototype.info = function () {
        var args = [];
        for (var _i2 = 0; _i2 < arguments.length; _i2++) {
          args[_i2] = arguments[_i2];
        }
        return logProxy("info", this._namespace, args);
      };
      DiagComponentLogger2.prototype.warn = function () {
        var args = [];
        for (var _i2 = 0; _i2 < arguments.length; _i2++) {
          args[_i2] = arguments[_i2];
        }
        return logProxy("warn", this._namespace, args);
      };
      DiagComponentLogger2.prototype.verbose = function () {
        var args = [];
        for (var _i2 = 0; _i2 < arguments.length; _i2++) {
          args[_i2] = arguments[_i2];
        }
        return logProxy("verbose", this._namespace, args);
      };
      return DiagComponentLogger2;
    })();
  }
});
var DiagLogLevel;
var init_types = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/diag/types.js"() {
    (function (DiagLogLevel2) {
      DiagLogLevel2[DiagLogLevel2["NONE"] = 0] = "NONE";
      DiagLogLevel2[DiagLogLevel2["ERROR"] = 30] = "ERROR";
      DiagLogLevel2[DiagLogLevel2["WARN"] = 50] = "WARN";
      DiagLogLevel2[DiagLogLevel2["INFO"] = 60] = "INFO";
      DiagLogLevel2[DiagLogLevel2["DEBUG"] = 70] = "DEBUG";
      DiagLogLevel2[DiagLogLevel2["VERBOSE"] = 80] = "VERBOSE";
      DiagLogLevel2[DiagLogLevel2["ALL"] = 9999] = "ALL";
    })(DiagLogLevel || (DiagLogLevel = {}));
  }
});
function createLogLevelDiagLogger(maxLevel, logger157) {
  if (maxLevel < DiagLogLevel.NONE) {
    maxLevel = DiagLogLevel.NONE;
  } else if (maxLevel > DiagLogLevel.ALL) {
    maxLevel = DiagLogLevel.ALL;
  }
  logger157 = logger157 || {};
  function _filterFunc(funcName, theLevel) {
    var theFunc = logger157[funcName];
    if (typeof theFunc === "function" && maxLevel >= theLevel) {
      return theFunc.bind(logger157);
    }
    return function () {};
  }
  return {
    error: _filterFunc("error", DiagLogLevel.ERROR),
    warn: _filterFunc("warn", DiagLogLevel.WARN),
    info: _filterFunc("info", DiagLogLevel.INFO),
    debug: _filterFunc("debug", DiagLogLevel.DEBUG),
    verbose: _filterFunc("verbose", DiagLogLevel.VERBOSE)
  };
}
var init_logLevelLogger = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/diag/internal/logLevelLogger.js"() {
    init_types();
  }
});
var __read2, __spreadArray2, API_NAME, DiagAPI;
var init_diag = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/api/diag.js"() {
    init_ComponentLogger();
    init_logLevelLogger();
    init_types();
    init_global_utils();
    __read2 = function (o, n) {
      var m2 = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m2) return o;
      var i = m2.call(o),
        r,
        ar2 = [],
        e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar2.push(r.value);
      } catch (error3) {
        e = {
          error: error3
        };
      } finally {
        try {
          if (r && !r.done && (m2 = i["return"])) m2.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar2;
    };
    __spreadArray2 = function (to3, from2, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from2.length, ar2; i < l; i++) {
        if (ar2 || !(i in from2)) {
          if (!ar2) ar2 = Array.prototype.slice.call(from2, 0, i);
          ar2[i] = from2[i];
        }
      }
      return to3.concat(ar2 || Array.prototype.slice.call(from2));
    };
    API_NAME = "diag";
    DiagAPI = (function () {
      function DiagAPI2() {
        function _logProxy(funcName) {
          return function () {
            var args = [];
            for (var _i2 = 0; _i2 < arguments.length; _i2++) {
              args[_i2] = arguments[_i2];
            }
            var logger157 = getGlobal("diag");
            if (!logger157) return;
            return logger157[funcName].apply(logger157, __spreadArray2([], __read2(args), false));
          };
        }
        var self2 = this;
        var setLogger = function (logger157, optionsOrLogLevel) {
          var _a18, _b2, _c;
          if (optionsOrLogLevel === void 0) {
            optionsOrLogLevel = {
              logLevel: DiagLogLevel.INFO
            };
          }
          if (logger157 === self2) {
            var err = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
            self2.error((_a18 = err.stack) !== null && _a18 !== void 0 ? _a18 : err.message);
            return false;
          }
          if (typeof optionsOrLogLevel === "number") {
            optionsOrLogLevel = {
              logLevel: optionsOrLogLevel
            };
          }
          var oldLogger = getGlobal("diag");
          var newLogger = createLogLevelDiagLogger((_b2 = optionsOrLogLevel.logLevel) !== null && _b2 !== void 0 ? _b2 : DiagLogLevel.INFO, logger157);
          if (oldLogger && !optionsOrLogLevel.suppressOverrideMessage) {
            var stack = (_c = new Error().stack) !== null && _c !== void 0 ? _c : "<failed to generate stacktrace>";
            oldLogger.warn("Current logger will be overwritten from " + stack);
            newLogger.warn("Current logger will overwrite one already registered from " + stack);
          }
          return registerGlobal("diag", newLogger, self2, true);
        };
        self2.setLogger = setLogger;
        self2.disable = function () {
          unregisterGlobal(API_NAME, self2);
        };
        self2.createComponentLogger = function (options2) {
          return new DiagComponentLogger(options2);
        };
        self2.verbose = _logProxy("verbose");
        self2.debug = _logProxy("debug");
        self2.info = _logProxy("info");
        self2.warn = _logProxy("warn");
        self2.error = _logProxy("error");
      }
      DiagAPI2.instance = function () {
        if (!this._instance) {
          this._instance = new DiagAPI2();
        }
        return this._instance;
      };
      return DiagAPI2;
    })();
  }
});
function createContextKey(description3) {
  return Symbol.for(description3);
}
var BaseContext, ROOT_CONTEXT;
var init_context = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/context/context.js"() {
    BaseContext = (function () {
      function BaseContext2(parentContext) {
        var self2 = this;
        self2._currentContext = parentContext ? new Map(parentContext) : new Map();
        self2.getValue = function (key) {
          return self2._currentContext.get(key);
        };
        self2.setValue = function (key, value) {
          var context2 = new BaseContext2(self2._currentContext);
          context2._currentContext.set(key, value);
          return context2;
        };
        self2.deleteValue = function (key) {
          var context2 = new BaseContext2(self2._currentContext);
          context2._currentContext.delete(key);
          return context2;
        };
      }
      return BaseContext2;
    })();
    ROOT_CONTEXT = new BaseContext();
  }
});
var __read3, __spreadArray3, NoopContextManager;
var init_NoopContextManager = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/context/NoopContextManager.js"() {
    init_context();
    __read3 = function (o, n) {
      var m2 = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m2) return o;
      var i = m2.call(o),
        r,
        ar2 = [],
        e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar2.push(r.value);
      } catch (error3) {
        e = {
          error: error3
        };
      } finally {
        try {
          if (r && !r.done && (m2 = i["return"])) m2.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar2;
    };
    __spreadArray3 = function (to3, from2, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from2.length, ar2; i < l; i++) {
        if (ar2 || !(i in from2)) {
          if (!ar2) ar2 = Array.prototype.slice.call(from2, 0, i);
          ar2[i] = from2[i];
        }
      }
      return to3.concat(ar2 || Array.prototype.slice.call(from2));
    };
    NoopContextManager = (function () {
      function NoopContextManager2() {}
      NoopContextManager2.prototype.active = function () {
        return ROOT_CONTEXT;
      };
      NoopContextManager2.prototype.with = function (_context, fn, thisArg) {
        var args = [];
        for (var _i2 = 3; _i2 < arguments.length; _i2++) {
          args[_i2 - 3] = arguments[_i2];
        }
        return fn.call.apply(fn, __spreadArray3([thisArg], __read3(args), false));
      };
      NoopContextManager2.prototype.bind = function (_context, target) {
        return target;
      };
      NoopContextManager2.prototype.enable = function () {
        return this;
      };
      NoopContextManager2.prototype.disable = function () {
        return this;
      };
      return NoopContextManager2;
    })();
  }
});
var __read4, __spreadArray4, API_NAME2, NOOP_CONTEXT_MANAGER, ContextAPI;