var init_writethrough_middleware = __esm({
  "../agent-kv/dist/writethrough-middleware.js"() {
    "use strict";

    init_dist();
    init_dist4();
    __addDisposableResource2 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources2 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    logger4 = createLogger("@anysphere/agent-kv");
    writethroughGetBlobLatency = createHistogram("agent_kv.writethrough.get_blob.duration_ms", {
      description: "Duration of WritethroughBlobStore getBlob operations in milliseconds"
    });
    writethroughSetBlobLatency = createHistogram("agent_kv.writethrough.set_blob.duration_ms", {
      description: "Duration of WritethroughBlobStore setBlob operations in milliseconds"
    });
    writethroughFlushLatency = createHistogram("agent_kv.writethrough.flush.duration_ms", {
      description: "Duration of WritethroughBlobStore flush operations in milliseconds"
    });
    WritethroughBlobStore = class {
      constructor(primaryStore, secondaryStore) {
        this.primaryStore = primaryStore;
        this.secondaryStore = secondaryStore;
      }
      async getBlob(ctx, blobId) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource2(env_1, createSpan(ctx.withName("WritethroughBlobStore.getBlob")), false);
          const startTime = performance.now();
          try {
            return await this.primaryStore.getBlob(span.ctx, blobId);
          } finally {
            const duration3 = performance.now() - startTime;
            writethroughGetBlobLatency.histogram(ctx, duration3);
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources2(env_1);
        }
      }
      async setBlob(ctx, blobId, blobData) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource2(env_2, createSpan(ctx.withName("WritethroughBlobStore.setBlob")), false);
          const startTime = performance.now();
          try {
            await this.writeBothStores(span.ctx, blobId, blobData, {
              awaitSecondary: false
            });
          } finally {
            const duration3 = performance.now() - startTime;
            writethroughSetBlobLatency.histogram(ctx, duration3);
          }
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources2(env_2);
        }
      }
      async setBlobAwaitingSecondary(ctx, blobId, blobData) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource2(env_3, createSpan(ctx.withName("WritethroughBlobStore.setBlobAwaitingSecondary")), false);
          const startTime = performance.now();
          try {
            await this.writeBothStores(span.ctx, blobId, blobData, {
              awaitSecondary: true
            });
          } finally {
            const duration3 = performance.now() - startTime;
            writethroughSetBlobLatency.histogram(ctx, duration3);
          }
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources2(env_3);
        }
      }
      async writeBothStores(ctx, blobId, blobData, options2) {
        const primaryWritePromise = this.primaryStore.setBlob(ctx, blobId, blobData);
        const secondaryWritePromise = this.secondaryStore.setBlob(ctx, blobId, blobData).catch(error3 => {
          logger4.error(ctx, "Secondary store write failed in WritethroughBlobStore", error3);
        });
        await primaryWritePromise;
        if (options2.awaitSecondary) {
          await secondaryWritePromise;
          await this.secondaryStore.flush(ctx).catch(error3 => {
            logger4.error(ctx, "Secondary store flush failed in WritethroughBlobStore.setBlobAwaitingSecondary", error3);
          });
        } else {
          void secondaryWritePromise;
        }
      }
      async setBlobLocallyOnly(ctx, blobId, blobData) {
        const env_4 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource2(env_4, createSpan(ctx.withName("WritethroughBlobStore.setBlobLocallyOnly")), false);
          return this.setBlob(span.ctx, blobId, blobData);
        } catch (e_4) {
          env_4.error = e_4;
          env_4.hasError = true;
        } finally {
          __disposeResources2(env_4);
        }
      }
      async flush(ctx) {
        const env_5 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource2(env_5, createSpan(ctx.withName("WritethroughBlobStore.flush")), false);
          const startTime = performance.now();
          try {
            const primaryFlushPromise = this.primaryStore.flush(span.ctx);
            const secondaryFlushPromise = this.secondaryStore.flush(span.ctx).catch(error3 => {
              logger4.error(span.ctx, "Secondary store flush failed in WritethroughBlobStore", error3);
            });
            await primaryFlushPromise;
            void secondaryFlushPromise;
          } finally {
            const duration3 = performance.now() - startTime;
            writethroughFlushLatency.histogram(ctx, duration3);
          }
        } catch (e_5) {
          env_5.error = e_5;
          env_5.hasError = true;
        } finally {
          __disposeResources2(env_5);
        }
      }
      isBlobDurable(blobId) {
        return this.primaryStore.isBlobDurable?.(blobId) ?? true;
      }
    };
  }
});
function getBlobMetadataCallback(blobStore) {
  if (BLOB_METADATA_CALLBACK_SYMBOL in blobStore) {
    return blobStore[BLOB_METADATA_CALLBACK_SYMBOL];
  }
  return void 0;
}
var BLOB_METADATA_CALLBACK_SYMBOL;
var init_typed_blob_store = __esm({
  "../agent-kv/dist/typed-blob-store.js"() {
    "use strict";

    init_writethrough_middleware();
    BLOB_METADATA_CALLBACK_SYMBOL = Symbol.for("anysphere.blobMetadataCallback");
  }
});
function getBlobTypeLabel(serde) {
  const blobType = serde.getBlobType?.();
  if (blobType === void 0) {
    return "unknown";
  }
  switch (blobType.kind) {
    case "proto":
      return blobType.typeName;
    case "json":
      return "json";
    case "string":
      return "string";
    case "image":
      return `image:${blobType.mimeType}`;
    case "file":
      return blobType.mimeType ? `file:${blobType.mimeType}` : "file";
    default:
      {
        const _exhaustiveCheck = blobType;
        return _exhaustiveCheck;
      }
  }
}
var logger5, LARGE_LAZY_REFERENCE_BLOB_BYTES, SLOW_LAZY_REFERENCE_DESERIALIZE_MS, lazyReferenceCacheMiss, lazyReferenceDeserializeBytes, lazyReferenceDeserializeDuration, Writeable, EagerReference, LazyReference;
var init_reference = __esm({
  "../agent-kv/dist/reference.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_blob_not_found_error();
    init_blob_read_kind();
    init_blob_store();
    init_serde();
    init_typed_blob_store();
    logger5 = createLogger("@anysphere/agent-kv:reference");
    LARGE_LAZY_REFERENCE_BLOB_BYTES = 512 * 1024;
    SLOW_LAZY_REFERENCE_DESERIALIZE_MS = 100;
    lazyReferenceCacheMiss = createCounter("agent_kv.lazy_reference.cache_miss", {
      description: "Number of large or slow LazyReference cache misses that require loading and deserializing a blob",
      labelNames: ["blob_type"]
    });
    lazyReferenceDeserializeBytes = createHistogram("agent_kv.lazy_reference.deserialize_bytes", {
      description: "Blob byte size loaded on a large or slow LazyReference deserialize cache miss",
      labelNames: ["blob_type"]
    });
    lazyReferenceDeserializeDuration = createHistogram("agent_kv.lazy_reference.deserialize_ms", {
      description: "Time spent deserializing a blob on a large or slow LazyReference cache miss",
      labelNames: ["blob_type"]
    });
    Writeable = class {};
    EagerReference = class {
      constructor(serde, blobStore, value) {
        this.serde = serde;
        this.blobStore = blobStore;
        this.lastWrittenValue = void 0;
        this.value = value;
      }
      get(_ctx) {
        return Promise.resolve(this.value);
      }
      set(value) {
        this.value = value;
      }
      async writeToBlobStore(ctx) {
        const value = this.value;
        if (value instanceof Writeable) {
          return value.writeToBlobStore(ctx);
        }
        if (value === this.lastWrittenValue?.value) {
          if (!isBlobDurable(this.blobStore, this.lastWrittenValue.blobId)) {
            await this.blobStore.setBlob(ctx, this.lastWrittenValue.blobId, this.lastWrittenValue.blobData);
          }
          return this.lastWrittenValue.blobId;
        }
        const serialized = this.serde.serializeAsync !== void 0 ? await this.serde.serializeAsync(value) : this.serde.serialize(value);
        const blobId = await getBlobId(serialized);
        const onBlobMetadata = getBlobMetadataCallback(this.blobStore);
        const blobType = this.serde.getBlobType?.();
        if (onBlobMetadata && blobType) {
          onBlobMetadata({
            blobId,
            blobType
          });
        }
        await this.blobStore.setBlob(ctx, blobId, serialized);
        this.lastWrittenValue = {
          value,
          blobId,
          blobData: serialized
        };
        return blobId;
      }
    };
    LazyReference = class {
      constructor(serde, blobStore, blobId) {
        this.serde = serde;
        this.blobStore = blobStore;
        this.blobId = blobId;
        this.valuePromise = void 0;
        this.lastWrittenValue = void 0;
        this.lastWrittenBlobData = void 0;
      }
      async get(ctx) {
        if (this.valuePromise === void 0) {
          const blobType = getBlobTypeLabel(this.serde);
          const readCtx = withDefaultBlobReadKind(ctx, "lazy_reference");
          this.valuePromise = this.blobStore.getBlob(readCtx, this.blobId).then(blob => {
            if (blob === void 0) {
              throw new BlobNotFoundError([toHex(this.blobId)]);
            }
            const deserializeStart = performance.now();
            const value = this.serde.deserialize(blob);
            this.lastWrittenBlobData = blob;
            const deserializeDurationMs = performance.now() - deserializeStart;
            if (blob.byteLength >= LARGE_LAZY_REFERENCE_BLOB_BYTES || deserializeDurationMs >= SLOW_LAZY_REFERENCE_DESERIALIZE_MS) {
              lazyReferenceCacheMiss.increment(ctx, 1, {
                blob_type: blobType
              });
              lazyReferenceDeserializeBytes.histogram(ctx, blob.byteLength, {
                blob_type: blobType
              });
              lazyReferenceDeserializeDuration.histogram(ctx, deserializeDurationMs, {
                blob_type: blobType
              });
              logger5.warn(ctx, "Large lazy reference deserialize", {
                blobType,
                blobBytes: blob.byteLength,
                deserializeDurationMs
              });
            }
            return value;
          });
          this.valuePromise.then(value => {
            this.lastWrittenValue = value;
          }, () => {});
        }
        return this.valuePromise;
      }
      set(value) {
        this.valuePromise = Promise.resolve(value);
      }
      async writeToBlobStore(ctx) {
        if (this.valuePromise === void 0) {
          return this.blobId;
        }
        const value = await this.get(ctx);
        if (value instanceof Writeable) {
          return value.writeToBlobStore(ctx);
        }
        if (value === this.lastWrittenValue) {
          if (this.lastWrittenBlobData !== void 0 && !isBlobDurable(this.blobStore, this.blobId)) {
            await this.blobStore.setBlob(ctx, this.blobId, this.lastWrittenBlobData);
          }
          return this.blobId;
        }
        const serialized = this.serde.serializeAsync !== void 0 ? await this.serde.serializeAsync(value) : this.serde.serialize(value);
        const blobId = await getBlobId(serialized);
        const onBlobMetadata = getBlobMetadataCallback(this.blobStore);
        const blobType = this.serde.getBlobType?.();
        if (onBlobMetadata && blobType) {
          onBlobMetadata({
            blobId,
            blobType
          });
        }
        await this.blobStore.setBlob(ctx, blobId, serialized);
        this.lastWrittenValue = value;
        this.lastWrittenBlobData = serialized;
        this.blobId = blobId;
        return blobId;
      }
    };
  }
});
var logger6, retryAttempts, retryGetBlobLatency, retrySetBlobLatency, retrySetBlobLocallyOnlyLatency, retryFlushLatency;
var init_retry_blob_store = __esm({
  "../agent-kv/dist/retry-blob-store.js"() {
    "use strict";

    init_dist();
    init_dist4();
    logger6 = createLogger("RetryBlobStore");
    retryAttempts = createCounter("agent_kv.retry.retries", {
      description: "Number of RetryBlobStore retry attempts (one per re-issued operation, not counting the first try)",
      labelNames: ["operation", "outcome"]
    });
    retryGetBlobLatency = createHistogram("agent_kv.retry.get_blob.duration_ms", {
      description: "Duration of RetryBlobStore getBlob operations in milliseconds"
    });
    retrySetBlobLatency = createHistogram("agent_kv.retry.set_blob.duration_ms", {
      description: "Duration of RetryBlobStore setBlob operations in milliseconds"
    });
    retrySetBlobLocallyOnlyLatency = createHistogram("agent_kv.retry.set_blob_locally_only.duration_ms", {
      description: "Duration of RetryBlobStore setBlobLocallyOnly operations in milliseconds"
    });
    retryFlushLatency = createHistogram("agent_kv.retry.flush.duration_ms", {
      description: "Duration of RetryBlobStore flush operations in milliseconds"
    });
  }
});
var init_dist5 = __esm({
  "../agent-kv/dist/index.js"() {
    "use strict";

    init_agent_store();
    init_blob_read_kind();
    init_blob_not_found_error();
    init_blob_store();
    init_cached_blob_store();
    init_controlled();
    init_reference();
    init_retry_blob_store();
    init_serde();
    init_subagent_states();
    init_typed_blob_store();
    init_writethrough_middleware();
  }
});
function errorMessage(error3) {
  return error3 instanceof Error ? error3.message : String(error3);
}
var init_error_message = __esm({
  "../agent-host/dist/harness/error-message.js"() {
    "use strict";
  }
});
function sessionBlobKey(blobIdHex) {
  return `${AGENT_KV_PREFIX}${blobIdHex}`;
}
var AGENT_KV_PREFIX, LocalHostBlobStore, MirroredHostBlobStore;
var init_session_blob_store = __esm({
  "../agent-host/dist/storage/session-blob-store.js"() {
    "use strict";

    init_dist5();
    init_error_message();
    init_blob_read_source();
    init_blob_read_summary();
    AGENT_KV_PREFIX = "agentKv:blob:";
    LocalHostBlobStore = class {
      constructor(db) {
        this.db = db;
        markAgentHostBlobReadSource(this, "host_sqlite");
      }
      async getBlob(ctx, blobId) {
        try {
          const bytes = this.db.blobs.get(sessionBlobKey(toHex(blobId)));
          recordAgentHostBlobRead(ctx, "host_sqlite", bytes === void 0 ? "miss" : "hit");
          return bytes;
        } catch (error3) {
          recordAgentHostBlobRead(ctx, "host_sqlite", "error");
          throw error3;
        }
      }
      async setBlob(_ctx, blobId, blobData) {
        this.db.blobs.set(sessionBlobKey(toHex(blobId)), blobData);
      }
      async setBlobLocallyOnly(ctx, blobId, blobData) {
        await this.setBlob(ctx, blobId, blobData);
      }
      async flush(_ctx) {}
    };
    MirroredHostBlobStore = class {
      constructor(db, mirror, reportMirrorWriteFailure = () => {}) {
        this.mirror = mirror;
        this.reportMirrorWriteFailure = reportMirrorWriteFailure;
        this.pendingMirrorWrites = new Set();
        this.local = new LocalHostBlobStore(db);
        markAgentHostBlobReadSource(this, "host_sqlite");
      }
      async getBlob(ctx, blobId) {
        return this.local.getBlob(ctx, blobId);
      }
      async setBlob(ctx, blobId, blobData) {
        await this.writeLocallyThenMirror(ctx, blobId, blobData, false);
      }
      async setBlobLocallyOnly(ctx, blobId, blobData) {
        await this.writeLocallyThenMirror(ctx, blobId, blobData, true);
      }
      async flush(ctx) {
        await this.local.flush(ctx);
        while (this.pendingMirrorWrites.size > 0) {
          await Promise.all([...this.pendingMirrorWrites]);
        }
        this.throwIfMirrorFailed();
      }
      async writeLocallyThenMirror(ctx, blobId, blobData, locallyOnly) {
        this.throwIfMirrorFailed();
        if (locallyOnly) {
          await this.local.setBlobLocallyOnly(ctx, blobId, blobData);
        } else {
          await this.local.setBlob(ctx, blobId, blobData);
        }
        await this.trackMirrorWrite({
          blobId,
          blobData,
          locallyOnly
        });
        this.throwIfMirrorFailed();
      }
      trackMirrorWrite(params) {
        const tracked = (async () => this.mirror(params))().then(() => void 0, error3 => {
          if (this.latchedMirrorFailure === void 0) {
            this.latchedMirrorFailure = new Error(`Mirror write failed; the host-owned session store is now failed: ${errorMessage(error3)}`, {
              cause: error3
            });
            this.reportMirrorWriteFailure();
          }
        });
        this.pendingMirrorWrites.add(tracked);
        void tracked.then(() => this.pendingMirrorWrites.delete(tracked));
        return tracked;
      }
      throwIfMirrorFailed() {
        if (this.latchedMirrorFailure !== void 0) {
          throw this.latchedMirrorFailure;
        }
      }
    };
  }
});
function formatZodIssues(error3) {
  return error3.issues.map(issue2 => `${issue2.path.join(".") || "<root>"}: ${issue2.message}`).join("; ");
}
function parseManifestValue(parsed) {
  const result = hostSessionManifestSchema.safeParse(parsed);
  if (!result.success) {
    throw new Error(`Host session manifest is invalid: ${formatZodIssues(result.error)}`);
  }
  return result.data;
}
function writeManifest(store, manifest) {
  store.items.set(HOST_SESSION_MANIFEST_KEY, manifest);
}
function readManifest(store) {
  const value = store.items.get(HOST_SESSION_MANIFEST_KEY);
  if (value === void 0) {
    return void 0;
  }
  return parseManifestValue(value);
}
function commitRoot(store, args) {
  return store.transaction(() => {
    const onDisk = readManifest(store);
    if (onDisk?.latestRootBlobIdHex !== args.expectRoot) {
      return {
        committed: false,
        onDisk
      };
    }
    for (const [blobIdHex, bytes] of args.pieces) {
      store.blobs.set(sessionBlobKey(blobIdHex), bytes);
    }
    writeManifest(store, args.manifest);
    if (args.listingUpdatedAtMs !== void 0) {
      mergeListingProjection(store, {
        updatedAtMs: args.listingUpdatedAtMs
      });
    }
    return {
      committed: true
    };
  });
}
var HOST_SESSION_MANIFEST_KEY, HOST_SESSION_MANIFEST_VERSION, HOST_SESSION_ORIGINS, BLOB_ID_HEX_PATTERN, hostSessionManifestSchema;
var init_session_manifest = __esm({
  "../agent-host/dist/storage/session-manifest.js"() {
    "use strict";

    init_zod();
    init_session_blob_store();
    init_session_listing_projection();
    HOST_SESSION_MANIFEST_KEY = "agentHost:sessionManifest";
    HOST_SESSION_MANIFEST_VERSION = 1;
    HOST_SESSION_ORIGINS = ["migrated-from-renderer-cas", "host-native"];
    BLOB_ID_HEX_PATTERN = /^[0-9a-f]{64}$/;
    hostSessionManifestSchema = external_exports.object({
      manifestVersion: external_exports.literal(HOST_SESSION_MANIFEST_VERSION),
      sessionId: external_exports.string().min(1),
      latestRootBlobIdHex: external_exports.string().regex(BLOB_ID_HEX_PATTERN),
      origin: external_exports.enum(HOST_SESSION_ORIGINS),
      createdAtMs: external_exports.number().int().nonnegative(),
      migratedBlobCount: external_exports.number().int().nonnegative()
    }).strict();
  }
});
function birthRecency(origin, createdAtMs) {
  return origin === "host-native" ? createdAtMs : void 0;
}
function sessionMeta(fields) {
  const {
    sessionId,
    origin,
    createdAtMs,
    updatedAtMs,
    title,
    isArchived,
    workspacePaths,
    latestRootBlobIdHex
  } = fields;
  return {
    schemaVersion: SESSION_META_SCHEMA_VERSION,
    sessionId,
    origin,
    createdAtMs,
    ...(updatedAtMs === void 0 ? {} : {
      updatedAtMs
    }),
    ...(title === void 0 ? {} : {
      title
    }),
    isArchived,
    ...(workspacePaths === void 0 || workspacePaths.length === 0 ? {} : {
      workspacePaths
    }),
    latestRootBlobIdHex
  };
}
function sessionMetaFromManifestAndProjection(manifest, projection, workspacePaths) {
  return sessionMeta({
    sessionId: manifest.sessionId,
    origin: manifest.origin,
    createdAtMs: manifest.createdAtMs,
    updatedAtMs: projection?.updatedAtMs,
    title: projection?.title,
    isArchived: projection?.isArchived ?? false,
    workspacePaths,
    latestRootBlobIdHex: manifest.latestRootBlobIdHex
  });
}
function sessionMetaPath(sessionDir) {
  return import_node_path6.default.join(sessionDir, SESSION_META_FILE_NAME);
}
function serializeSessionMeta(meta) {
  return JSON.stringify(sessionMeta(meta));
}
function parseSessionMetaText(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (error3) {
    return {
      kind: "invalid",
      reason: `not valid JSON: ${String(error3)}`
    };
  }
  const result = hostSessionMetaSchema.safeParse(parsed);
  if (result.success) {
    return {
      kind: "ok",
      meta: result.data
    };
  }
  return {
    kind: "invalid",
    reason: formatZodIssues(result.error)
  };
}
function sidecarFingerprintOf(stat25) {
  return {
    ino: stat25.ino,
    mtimeMs: stat25.mtimeMs,
    size: stat25.size
  };
}
function sameSidecarFingerprint(a, b2) {
  return a.ino === b2.ino && a.mtimeMs === b2.mtimeMs && a.size === b2.size;
}
function readSessionMetaFile(sessionDir, io2 = import_node_fs7.default) {
  let fd;
  try {
    fd = io2.openSync(sessionMetaPath(sessionDir), "r");
  } catch (error3) {
    const {
      code
    } = errorCode(error3);
    if (code === "ENOENT") {
      return {
        kind: "absent"
      };
    }
    return {
      kind: "unusable",
      reason: code ?? String(error3),
      fingerprint: void 0
    };
  }
  let raw;
  let fingerprint;
  try {
    const stat25 = io2.fstatSync(fd);
    fingerprint = sidecarFingerprintOf(stat25);
    if (stat25.size > MAX_SESSION_META_BYTES) {
      return {
        kind: "unusable",
        reason: `too-large (${stat25.size} bytes)`,
        fingerprint
      };
    }
    raw = io2.readFileSync(fd, "utf8");
  } catch (error3) {
    return {
      kind: "unusable",
      reason: errorCode(error3).code ?? String(error3),
      fingerprint: void 0
    };
  } finally {
    io2.closeSync(fd);
  }
  const parsed = parseSessionMetaText(raw);
  return parsed.kind === "ok" ? {
    kind: "ok",
    meta: parsed.meta,
    fingerprint
  } : {
    kind: "unusable",
    reason: parsed.reason,
    fingerprint
  };
}
function writeSessionMeta(sessionDir, meta) {
  const target = sessionMetaPath(sessionDir);
  const temp = `${target}.${process.pid}.${(0, import_node_crypto3.randomUUID)()}.tmp`;
  try {
    import_node_fs7.default.writeFileSync(temp, serializeSessionMeta(meta), {
      encoding: "utf8",
      mode: 384
    });
    const fingerprint = sidecarFingerprintOf(import_node_fs7.default.statSync(temp));
    import_node_fs7.default.renameSync(temp, target);
    return fingerprint;
  } catch (error3) {
    import_node_fs7.default.rmSync(temp, {
      force: true
    });
    throw error3;
  }
}
function takeSessionMetaIfUnchanged(sessionDir, expected) {
  const target = sessionMetaPath(sessionDir);
  const heldPath = `${target}.${process.pid}.${(0, import_node_crypto3.randomUUID)()}${HELD_SESSION_META_SUFFIX}`;
  try {
    import_node_fs7.default.renameSync(target, heldPath);
  } catch (error3) {
    const {
      code
    } = errorCode(error3);
    if (code === "ENOENT" || code === "ENOTDIR") {
      return {
        kind: "absent"
      };
    }
    if (code === "EPERM" || code === "EBUSY") {
      return {
        kind: "changed"
      };
    }
    throw error3;
  }
  const held = {
    sessionDir,
    heldPath
  };
  let stat25;
  try {
    stat25 = import_node_fs7.default.statSync(heldPath);
  } catch (error3) {
    restoreHeldSessionMeta(held);
    throw error3;
  }
  if (!sameSidecarFingerprint(sidecarFingerprintOf(stat25), expected)) {
    restoreHeldSessionMeta(held);
    return {
      kind: "changed"
    };
  }
  return {
    kind: "held",
    held
  };
}
function restoreHeldSessionMeta(held, io2 = import_node_fs7.default) {
  const claimed = claimPathExclusively({
    source: held.heldPath,
    target: sessionMetaPath(held.sessionDir)
  }, io2);
  if (!claimed) {
    retireHeldSessionMeta(held, io2);
    return "superseded";
  }
  io2.rmSync(held.heldPath, {
    force: true
  });
  return "restored";
}
function claimPathExclusively({
  source,
  target
}, io2) {
  try {
    io2.linkSync(source, target);
    return true;
  } catch (error3) {
    if (errorCode(error3).code === "EEXIST") {
      return false;
    }
  }
  try {
    io2.copyFileSync(source, target, import_node_fs7.default.constants.COPYFILE_EXCL);
    return true;
  } catch (error3) {
    if (errorCode(error3).code === "EEXIST") {
      return false;
    }
    throw error3;
  }
}
function retireHeldSessionMeta(held, io2 = import_node_fs7.default) {
  const retiredPath = `${held.heldPath.slice(0, -HELD_SESSION_META_SUFFIX.length)}${RETIRED_SESSION_META_SUFFIX}`;
  try {
    io2.renameSync(held.heldPath, retiredPath);
  } catch (error3) {
    const {
      code
    } = errorCode(error3);
    if (code !== "ENOENT" && code !== "ENOTDIR") {
      throw error3;
    }
  }
}
function isRetiredSessionMetaName(name17) {
  return name17.startsWith(`${SESSION_META_FILE_NAME}.`) && name17.endsWith(RETIRED_SESSION_META_SUFFIX);
}
function readRetiredSessionMeta(sessionDir) {
  let names3;
  try {
    names3 = import_node_fs7.default.readdirSync(sessionDir);
  } catch (error3) {
    const {
      code
    } = errorCode(error3);
    if (code === "ENOENT" || code === "ENOTDIR") {
      return {
        meta: void 0,
        usablePaths: [],
        unusableReasons: []
      };
    }
    throw error3;
  }
  const candidates = [];
  for (const name17 of names3) {
    if (!isRetiredSessionMetaName(name17)) {
      continue;
    }
    const candidatePath = import_node_path6.default.join(sessionDir, name17);
    const stat25 = import_node_fs7.default.statSync(candidatePath, {
      throwIfNoEntry: false
    });
    if (stat25?.isFile()) {
      candidates.push({
        path: candidatePath,
        stat: stat25
      });
    }
  }
  candidates.sort((a, b2) => b2.stat.mtimeMs - a.stat.mtimeMs || (a.path < b2.path ? 1 : -1));
  let meta;
  const usablePaths = [];
  const unusableReasons = [];
  for (const candidate of candidates) {
    if (candidate.stat.size > MAX_SESSION_META_BYTES) {
      unusableReasons.push(`too-large (${candidate.stat.size} bytes)`);
      continue;
    }
    let raw;
    try {
      raw = import_node_fs7.default.readFileSync(candidate.path, "utf8");
    } catch (error3) {
      const {
        code
      } = errorCode(error3);
      if (code !== "ENOENT") {
        unusableReasons.push(code ?? String(error3));
      }
      continue;
    }
    const parsed = parseSessionMetaText(raw);
    if (parsed.kind === "ok") {
      meta ??= parsed.meta;
      usablePaths.push(candidate.path);
    } else {
      unusableReasons.push(parsed.reason);
    }
  }
  return {
    meta,
    usablePaths,
    unusableReasons
  };
}
function mergeRetiredSessionMeta(args) {
  const {
    onDisk,
    retired
  } = args;
  if (onDisk === void 0 || retired === void 0) {
    return onDisk ?? retired;
  }
  const title = onDisk.title ?? retired.title;
  const workspacePaths = onDisk.workspacePaths ?? retired.workspacePaths;
  const updatedAtMs = Math.max(onDisk.updatedAtMs ?? 0, retired.updatedAtMs ?? 0);
  const {
    title: _title,
    workspacePaths: _workspacePaths,
    updatedAtMs: _updatedAtMs,
    ...rest
  } = onDisk;
  return {
    ...rest,
    ...(updatedAtMs === 0 ? {} : {
      updatedAtMs
    }),
    ...(title === void 0 ? {} : {
      title
    }),
    ...(workspacePaths === void 0 ? {} : {
      workspacePaths
    })
  };
}
function removeRetiredSessionMeta(retired) {
  for (const retiredPath of retired.usablePaths) {
    import_node_fs7.default.rmSync(retiredPath, {
      force: true
    });
  }
}
var import_node_crypto3, import_node_fs7, import_node_path6, SESSION_META_FILE_NAME, SESSION_META_SCHEMA_VERSION, MAX_SESSION_META_BYTES, optionalWorkspacePaths, hostSessionMetaSchema, HELD_SESSION_META_SUFFIX, RETIRED_SESSION_META_SUFFIX;
var init_session_meta = __esm({
  "../agent-host/dist/storage/session-meta.js"() {
    "use strict";

    import_node_crypto3 = require("node:crypto");
    import_node_fs7 = __toESM(require("node:fs"), 1);
    import_node_path6 = __toESM(require("node:path"), 1);
    init_zod();
    init_session_listing_projection();
    init_session_manifest();
    init_sqlite_store();
    SESSION_META_FILE_NAME = "meta.json";
    SESSION_META_SCHEMA_VERSION = 1;
    MAX_SESSION_META_BYTES = 256 * 1024;
    optionalWorkspacePaths = external_exports.array(external_exports.unknown()).transform(entries => {
      const paths = entries.flatMap(entry => typeof entry === "string" ? [entry] : []);
      return paths.length === 0 ? void 0 : paths;
    }).optional().catch(void 0);
    hostSessionMetaSchema = external_exports.object({
      schemaVersion: external_exports.literal(SESSION_META_SCHEMA_VERSION),
      sessionId: external_exports.string().min(1),
      origin: external_exports.enum(HOST_SESSION_ORIGINS),
      createdAtMs: external_exports.number().finite(),
      updatedAtMs: optionalPositiveMs,
      title: optionalTitle,
      isArchived: external_exports.boolean(),
      workspacePaths: optionalWorkspacePaths,
      latestRootBlobIdHex: external_exports.string().regex(BLOB_ID_HEX_PATTERN)
    }).transform(parsed => sessionMeta(parsed));
    HELD_SESSION_META_SUFFIX = ".retire";
    RETIRED_SESSION_META_SUFFIX = ".retired";
  }
});
function sessionMetaToCatalogEntry(meta) {
  return {
    sessionId: meta.sessionId,
    createdAt: meta.createdAtMs,
    origin: meta.origin,
    hostOwnedStorage: true,
    ...(meta.title === void 0 ? {} : {
      title: meta.title
    }),
    ...(meta.updatedAtMs === void 0 ? {} : {
      updatedAt: meta.updatedAtMs
    }),
    ...(meta.workspacePaths === void 0 ? {} : {
      workspace: {
        workspacePaths: meta.workspacePaths
      }
    })
  };
}
var init_catalog_merge = __esm({
  "../agent-host/dist/storage/catalog-merge.js"() {
    "use strict";

    init_session_meta();
  }
});
var init_agent_host_interaction_projection = __esm({
  "../agent-client/dist/agent-host-interaction-projection.js"() {
    "use strict";
  }
});
var __addDisposableResource3, __disposeResources3, CheckpointController;