function parseManifestText(text4, where) {
  const byteLength2 = typeof text4 === "string" ? Buffer.byteLength(text4, "utf8") : text4.byteLength;
  if (byteLength2 > MANIFEST_LIMITS.manifestBytes) {
    throw new ManifestError(`${where}: ${byteLength2} bytes, more than the ${MANIFEST_LIMITS.manifestBytes} a manifest may have`, "schema");
  }
  let parsed;
  try {
    parsed = JSON.parse(typeof text4 === "string" ? text4 : Buffer.from(text4).toString("utf8"));
  } catch (error3) {
    throw new ManifestError(`${where}: not JSON: ${errorMessage(error3)}`, "schema");
  }
  return parseManifest2(parsed, where);
}
function readManifest3(dir) {
  const manifestPath = path45.join(dir, MANIFEST_FILE);
  let text4;
  try {
    text4 = readRegularFile(manifestPath, MANIFEST_LIMITS.manifestBytes);
  } catch (error3) {
    throw new ManifestError(`unreadable ${manifestPath}: ${errorMessage(error3)}`, "schema");
  }
  return parseManifestText(text4, manifestPath);
}
function readRegularFile(file, maxBytes) {
  const name17 = path45.basename(file);
  if (!fs20.lstatSync(file).isFile()) {
    throw new ManifestError(`${name17}: is not a regular file`, "files");
  }
  const fd = fs20.openSync(file, "r");
  try {
    const stat25 = fs20.fstatSync(fd);
    if (!stat25.isFile()) {
      throw new ManifestError(`${name17}: is not a regular file`, "files");
    }
    if (stat25.size > maxBytes) {
      throw new ManifestError(`${name17}: ${stat25.size} bytes on disk, more than the ${maxBytes} allowed`, "files");
    }
    return fs20.readFileSync(fd);
  } finally {
    fs20.closeSync(fd);
  }
}
function checkCompatibility(manifest) {
  if (manifest.requiredRevision !== HARNESS_INTERFACE_REVISION) {
    throw new ManifestError(`built against interface revision ${manifest.requiredRevision}; this host requires ${HARNESS_INTERFACE_REVISION}`, "revision");
  }
  const missing = HARNESS_REQUIRED_CAPABILITIES.filter(capability => !manifest.capabilities.includes(capability));
  if (missing.length > 0) {
    throw new ManifestError(`lacks required capabilities: ${missing.join(", ")}`, "capabilities");
  }
  const unsupported = unsupportedNatives(manifest.natives);
  if (unsupported.length > 0) {
    throw new ManifestError(`requires natives this host does not provide: ${unsupported.join(", ")}`, "natives");
  }
}
function floorOrderProblem({
  candidateBuiltAt,
  floorBuiltAt
}) {
  const floorAt = floorBuiltAt === void 0 ? Number.NaN : Date.parse(floorBuiltAt);
  if (Number.isNaN(floorAt)) {
    return void 0;
  }
  const candidateAt = Date.parse(candidateBuiltAt);
  if (Number.isNaN(candidateAt)) {
    return `builtAt ${JSON.stringify(candidateBuiltAt)} is not a date, so it cannot be ordered against the floor built ${floorBuiltAt}`;
  }
  if (candidateAt < floorAt) {
    return `built ${candidateBuiltAt}, before the floor built ${floorBuiltAt}; never below the floor`;
  }
  return void 0;
}
function clientVersionProblem({
  range: range2,
  clientVersion
}) {
  const minimum = range2 === void 0 ? void 0 : parseClientRange(range2);
  const client = clientVersion === void 0 ? void 0 : parseClientVersion(clientVersion);
  if (minimum === void 0 || client === void 0 || compareClientVersions(client, minimum) >= 0) {
    return void 0;
  }
  return `engines.cursor is ${range2}; this client is ${clientVersion}`;
}
function checkClient(manifest, clientVersion) {
  const problem = clientVersionProblem({
    range: manifest.engines?.cursor,
    clientVersion
  });
  if (problem !== void 0) {
    throw new ManifestError(problem, "client");
  }
}
function checkPayload(dir, manifest) {
  const expected = generationHashOf(manifest.files);
  if (manifest.generation !== expected) {
    throw new ManifestError(`generation ${manifest.generation.slice(0, 12)} does not match its files (${expected.slice(0, 12)})`, "hash");
  }
  for (const [name17, entry] of Object.entries(manifest.files)) {
    let bytes;
    try {
      bytes = readRegularFile(path45.join(dir, name17), entry.bytes);
    } catch (error3) {
      if (error3 instanceof ManifestError) {
        throw error3;
      }
      throw new ManifestError(`${name17}: ${errorMessage(error3)}`, "files");
    }
    if (bytes.length !== entry.bytes) {
      throw new ManifestError(`${name17}: ${bytes.length} bytes on disk, manifest says ${entry.bytes}`, "files");
    }
    const digest = sha256Hex3(bytes);
    if (digest !== entry.sha256) {
      throw new ManifestError(`${name17}: sha256 ${digest.slice(0, 12)} on disk, manifest says ${entry.sha256.slice(0, 12)}`, "files");
    }
  }
}
var crypto6, fs20, path45, MANIFEST_FILE, MANIFEST_SCHEMA, MANIFEST_LIMITS, CONTROL_CHAR, NPM_PACKAGE_NAME, CAPABILITY_NAME, WINDOWS_RESERVED_DEVICE, WINDOWS_FORBIDDEN_CHARS, NATIVE_BINARY_NAME, ManifestError, CLIENT_VERSION, sha256HexSchema, nonEmptyString, text3, plainFileName, payloadFileName, packageName, capabilityName, list, bounded, packSchema, signatureSchema, manifestSchema;
var init_manifest = __esm({
  "../agent-host/dist/harness/manifest.js"() {
    "use strict";

    crypto6 = __toESM(require("node:crypto"), 1);
    fs20 = __toESM(require("node:fs"), 1);
    path45 = __toESM(require("node:path"), 1);
    init_zod();
    init_api_constants();
    init_error_message();
    init_host_natives2();
    MANIFEST_FILE = "manifest.json";
    MANIFEST_SCHEMA = 1;
    MANIFEST_LIMITS = {
      manifestBytes: 1048576,
      files: 1024,
      fileBytes: 536870912,
      name: 255,
      label: 200,
      commit: 128,
      builtAt: 64,
      mainVersion: 64,
      kind: 32,
      list: 256,
      capability: 64,
      packDepth: 8,
      packBytes: 65536,
      requiredRevision: 1e6
    };
    CONTROL_CHAR = /[\u0000-\u001f\u007f]/;
    NPM_PACKAGE_NAME = /^(@[a-z0-9~-][a-z0-9._~-]*\/)?[a-z0-9~-][a-z0-9._~-]*$/;
    CAPABILITY_NAME = /^[a-z0-9][a-z0-9-]*$/;
    WINDOWS_RESERVED_DEVICE = /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i;
    WINDOWS_FORBIDDEN_CHARS = /[<>:"|?*]/;
    NATIVE_BINARY_NAME = /\.(?:node|dylib|dll)$|\.so(?:\.\d+)*$/i;
    ManifestError = class extends Error {
      constructor(message, check2) {
        super(message);
        this.check = check2;
        this.name = "ManifestError";
      }
    };
    CLIENT_VERSION = /^(\d{1,9})\.(\d{1,9})\.(\d{1,9})(?:-pre\.(\d{1,9})(?:\.patch\.(\d{1,9}))?)?$/;
    sha256HexSchema = external_exports.string().regex(/^[0-9a-f]{64}$/, "expected a sha256 hex digest");
    nonEmptyString = external_exports.string().min(1);
    text3 = max => nonEmptyString.max(max).refine(value => !CONTROL_CHAR.test(value), {
      message: "contains a control character"
    });
    plainFileName = external_exports.string().refine(isPlainFileName, {
      message: "is not a plain name"
    });
    payloadFileName = plainFileName.refine(name17 => !isNativeBinaryName(name17), {
      message: "is a native binary; a generation carries code only"
    });
    packageName = external_exports.string().max(MANIFEST_LIMITS.name).regex(NPM_PACKAGE_NAME, "is not a package name");
    capabilityName = external_exports.string().max(MANIFEST_LIMITS.capability).regex(CAPABILITY_NAME, "is not a capability name");
    list = item => external_exports.array(item).max(MANIFEST_LIMITS.list);
    bounded = (value, ctx) => {
      if (value === void 0) {
        return;
      }
      if (jsonDepth(value, MANIFEST_LIMITS.packDepth) > MANIFEST_LIMITS.packDepth) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: `nests deeper than ${MANIFEST_LIMITS.packDepth} levels`
        });
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized === void 0 || serialized.length > MANIFEST_LIMITS.packBytes) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: `serializes to more than ${MANIFEST_LIMITS.packBytes} bytes`
        });
      }
    };
    packSchema = external_exports.unknown().superRefine(bounded);
    signatureSchema = external_exports.object({
      algorithm: external_exports.string()
    }).passthrough().superRefine(bounded);
    manifestSchema = external_exports.object({
      schema: external_exports.literal(MANIFEST_SCHEMA),
      generation: sha256HexSchema,
      label: text3(MANIFEST_LIMITS.label),
      commit: text3(MANIFEST_LIMITS.commit),
      builtAt: text3(MANIFEST_LIMITS.builtAt),
      entry: plainFileName,
      workers: list(payloadFileName),
      natives: list(packageName),
      requiredRevision: external_exports.number().int().min(0).max(MANIFEST_LIMITS.requiredRevision),
      capabilities: list(capabilityName),
      engines: external_exports.object({
        cursor: external_exports.string().refine(range2 => parseClientRange(range2) !== void 0, {
          message: "is not >=X.Y.Z, >=X.Y.Z-pre.N or >=X.Y.Z-pre.N.patch.M"
        })
      }).optional(),
      files: external_exports.record(payloadFileName, external_exports.object({
        bytes: external_exports.number().int().min(0).max(MANIFEST_LIMITS.fileBytes),
        sha256: sha256HexSchema
      })).refine(files => Object.keys(files).length <= MANIFEST_LIMITS.files, {
        message: `lists more than ${MANIFEST_LIMITS.files} files`
      }),
      mainVersion: external_exports.string().max(MANIFEST_LIMITS.mainVersion).refine(version4 => parseClientVersion(version4) !== void 0, {
        message: "is not X.Y.Z, X.Y.Z-pre.N or X.Y.Z-pre.N.patch.M"
      }).optional(),
      kind: text3(MANIFEST_LIMITS.kind).optional(),
      pack: packSchema.optional(),
      signature: signatureSchema.optional()
    }).superRefine((manifest, ctx) => {
      if (!Object.hasOwn(manifest.files, manifest.entry)) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["entry"],
          message: `entry ${manifest.entry} is not in files`
        });
      }
      manifest.workers.forEach((worker, index) => {
        if (!Object.hasOwn(manifest.files, worker)) {
          ctx.addIssue({
            code: external_exports.ZodIssueCode.custom,
            path: ["workers", index],
            message: `worker ${worker} is not in files`
          });
        }
      });
    });
  }
});
function preAuthEncoding(payloadType, body) {
  const type2 = Buffer.from(payloadType, "utf8");
  return Buffer.concat([Buffer.from(`DSSEv1 ${type2.length} `, "utf8"), type2, Buffer.from(` ${body.byteLength} `, "utf8"), body]);
}
function parseEnvelope(bytes) {
  if (bytes.byteLength > SIGNATURE_LIMITS.bytes) {
    return `${MANIFEST_SIGNATURE_FILE} is more than ${SIGNATURE_LIMITS.bytes} bytes`;
  }
  let parsed;
  try {
    parsed = JSON.parse(Buffer.from(bytes).toString("utf8"));
  } catch {
    return `${MANIFEST_SIGNATURE_FILE} is not JSON`;
  }
  const result = envelopeSchema.safeParse(parsed);
  if (!result.success) {
    return `${MANIFEST_SIGNATURE_FILE} is not a manifest signature: ${describeIssues(result.error.issues)}`;
  }
  return result.data.signatures;
}
function verifiesUnder(key, message, signature) {
  try {
    const publicKey = crypto7.createPublicKey({
      key: Buffer.from(key.spki, "base64"),
      format: "der",
      type: "spki"
    });
    return crypto7.verify("sha256", message, {
      key: publicKey,
      dsaEncoding: "der"
    }, Buffer.from(signature, "base64"));
  } catch {
    return false;
  }
}
function verifyManifestSignature({
  manifest,
  signature,
  keys
}) {
  if (signature === void 0) {
    return {
      status: "unsigned"
    };
  }
  const entries = parseEnvelope(signature);
  if (typeof entries === "string") {
    return {
      status: "malformed",
      problem: entries
    };
  }
  const message = preAuthEncoding(MANIFEST_PAYLOAD_TYPE, manifest);
  const failed = [];
  const untrusted = [];
  for (const entry of entries) {
    const key = keys.find(candidate => candidate.keyId === entry.keyId);
    if (key === void 0 || entry.algorithm !== SIGNATURE_ALGORITHM) {
      untrusted.push(entry.keyId);
      continue;
    }
    if (verifiesUnder(key, message, entry.signature)) {
      return {
        status: "valid",
        keyId: key.keyId
      };
    }
    failed.push(entry.keyId);
  }
  return failed.length > 0 ? {
    status: "invalid",
    keyIds: failed
  } : {
    status: "untrusted",
    keyIds: untrusted
  };
}
function describeSignatureVerdict(verdict) {
  switch (verdict.status) {
    case "valid":
      return `is signed by ${verdict.keyId}`;
    case "unsigned":
      return `has no ${MANIFEST_SIGNATURE_FILE}`;
    case "untrusted":
      return `is signed only by keys this build does not trust (${verdict.keyIds.join(", ")})`;
    case "invalid":
      return `has a signature from ${verdict.keyIds.join(", ")} that does not verify over its manifest`;
    case "malformed":
      return `has an unreadable signature: ${verdict.problem}`;
  }
}
function readBoundedFile(file, maxBytes) {
  let stat25;
  try {
    stat25 = fs21.lstatSync(file);
  } catch (error3) {
    if (isErrnoCode(error3, "ENOENT")) {
      return void 0;
    }
    throw error3;
  }
  if (!stat25.isFile()) {
    throw new Error(`${path46.basename(file)} is not a regular file`);
  }
  const fd = fs21.openSync(file, "r");
  try {
    const length = Math.min(fs21.fstatSync(fd).size, maxBytes + 1);
    const bytes = Buffer.alloc(length);
    let read = 0;
    while (read < length) {
      const n = fs21.readSync(fd, bytes, read, length - read, read);
      if (n === 0) {
        break;
      }
      read += n;
    }
    return bytes.subarray(0, read);
  } finally {
    fs21.closeSync(fd);
  }
}
function readManifestSignature(dir) {
  return readBoundedFile(path46.join(dir, MANIFEST_SIGNATURE_FILE), SIGNATURE_LIMITS.bytes);
}
var crypto7, fs21, path46, MANIFEST_SIGNATURE_FILE, MANIFEST_PAYLOAD_TYPE, SIGNATURE_SCHEMA, SIGNATURE_ALGORITHM, SIGNATURE_LIMITS, KEY_ID, BASE64, boundedText, envelopeSchema;
var init_signature = __esm({
  "../agent-host/dist/harness/signature.js"() {
    "use strict";

    crypto7 = __toESM(require("node:crypto"), 1);
    fs21 = __toESM(require("node:fs"), 1);
    path46 = __toESM(require("node:path"), 1);
    init_zod();
    init_errno();
    init_manifest();
    MANIFEST_SIGNATURE_FILE = "manifest.sig";
    MANIFEST_PAYLOAD_TYPE = "application/vnd.cursor.agent-harness.manifest+json";
    SIGNATURE_SCHEMA = 1;
    SIGNATURE_ALGORITHM = "ecdsa-p256-sha256";
    SIGNATURE_LIMITS = {
      bytes: 16384,
      signatures: 8,
      keyId: 64,
      algorithm: 64,
      signature: 256
    };
    KEY_ID = /^[A-Za-z0-9._-]+$/;
    BASE64 = /^[A-Za-z0-9+/]+={0,2}$/;
    boundedText = (max, shape) => external_exports.string().min(1).max(max).regex(shape);
    envelopeSchema = external_exports.object({
      schema: external_exports.literal(SIGNATURE_SCHEMA),
      payloadType: external_exports.literal(MANIFEST_PAYLOAD_TYPE),
      signatures: external_exports.array(external_exports.object({
        keyId: boundedText(SIGNATURE_LIMITS.keyId, KEY_ID),
        algorithm: boundedText(SIGNATURE_LIMITS.algorithm, KEY_ID),
        signature: boundedText(SIGNATURE_LIMITS.signature, BASE64)
      })).min(1).max(SIGNATURE_LIMITS.signatures)
    });
  }
});
function hasListableHistory(session) {
  if (session.parent !== void 0) {
    return true;
  }
  if (session.pendingTurns > 0) {
    return true;
  }
  if (session.events.getLastEventId() > BigInt(1)) {
    return true;
  }
  return session.store.getConversationState().turns.length > 0;
}
function restoreCatalogModelsAdoptedDuringList(args) {
  const sessionIds = new Set([...args.beforeList.keys(), ...args.afterList.keys()]);
  for (const sessionId of sessionIds) {
    const before = args.beforeList.get(sessionId);
    const after = args.afterList.get(sessionId);
    if (before === after) {
      continue;
    }
    if (after === void 0) {
      args.catalogModelIds.delete(sessionId);
    } else {
      args.catalogModelIds.set(sessionId, after);
    }
  }
}
function resolveSessionListLimit(requested) {
  if (requested === void 0 || requested <= 0) {
    return AGENT_HOST_SESSION_LIST_DEFAULT_LIMIT;
  }
  return Math.min(requested, AGENT_HOST_SESSION_LIST_MAX_LIMIT);
}
function compareSessionRecency(left, right) {
  const leftAt = left.updatedAt?.toDate().getTime();
  const rightAt = right.updatedAt?.toDate().getTime();
  if (leftAt === void 0) {
    return rightAt === void 0 ? 0 : 1;
  }
  if (rightAt === void 0) {
    return -1;
  }
  return rightAt - leftAt;
}
var AGENT_HOST_SESSION_LIST_DEFAULT_LIMIT, AGENT_HOST_SESSION_LIST_MAX_LIMIT;
var init_catalog_session_view = __esm({
  "../agent-host/dist/kernel/catalog-session-view.js"() {
    "use strict";

    AGENT_HOST_SESSION_LIST_DEFAULT_LIMIT = 50;
    AGENT_HOST_SESSION_LIST_MAX_LIMIT = 200;
  }
});
function resolveFileReadPath(requestPath) {
  if (requestPath.length === 0 || requestPath.includes("\0")) {
    throw new Error("Agent host file path must be a non-empty path");
  }
  if (!(0, import_node_path92.isAbsolute)(requestPath)) {
    throw new Error("Agent host file path must be absolute");
  }
  return (0, import_node_path92.resolve)(requestPath);
}
async function* readFileInternal(ctx, request3) {
  const filePath = resolveFileReadPath(request3.path);
  yield* readFileChunks(ctx, filePath, {
    readOffset: request3.readOffset ?? BigInt(0),
    readLimit: request3.readLimit ?? BigInt(0),
    cachedMtimeMs: request3.cachedMtimeMs
  });
}
async function* readFileChunks(ctx, filePath, range2, openFile = openReadOnly2) {
  throwIfCanceled(ctx);
  if (range2.readOffset < ZERO || range2.readLimit < ZERO) {
    throw new Error("Agent host file read_offset and read_limit must be non-negative");
  }
  let file;
  try {
    file = await openFile(filePath);
  } catch (error3) {
    throwIfCanceled(ctx);
    throw toOpenError(error3);
  }
  let closePromise;
  const close = () => closePromise ??= file.close();
  const onAbort = () => {
    void close().catch(error3 => {
      logger117.debug(ctx, "File close after cancel failed", {
        error: error3
      });
    });
  };
  ctx.signal.addEventListener("abort", onAbort, {
    once: true
  });
  try {
    yield* readOpenFile(ctx, file, range2);
  } catch (error3) {
    throwIfCanceled(ctx);
    if (isFileReadError(error3)) {
      throw error3;
    }
    throw new Error("Agent host file read failed", {
      cause: error3
    });
  } finally {
    ctx.signal.removeEventListener("abort", onAbort);
    await close();
  }
}
async function* readOpenFile(ctx, file, range2) {
  const initial = await file.stat({
    bigint: true
  });
  throwIfCanceled(ctx);
  if (!initial.isFile()) {
    throw new AgentHostFileNotFoundError("not_a_regular_file");
  }
  const totalBytes = initial.size;
  const mtimeMs = initial.mtimeMs;
  if (range2.cachedMtimeMs !== void 0 && range2.cachedMtimeMs === mtimeMs) {
    yield {
      totalBytes,
      mtimeMs,
      result: {
        case: "notModified",
        value: {}
      }
    };
    return;
  }
  if (range2.readOffset > totalBytes) {
    throw new AgentHostFileOutOfRangeError({
      readOffset: range2.readOffset,
      totalBytes
    });
  }
  const maxUnboundedBytes = BigInt(MAX_UNBOUNDED_FILE_READ_BYTES);
  if (range2.readLimit === ZERO && totalBytes > maxUnboundedBytes) {
    yield {
      totalBytes,
      mtimeMs,
      result: {
        case: "tooLarge",
        value: {
          maxBytes: maxUnboundedBytes
        }
      }
    };
    return;
  }
  const requestedEnd = range2.readOffset + range2.readLimit;
  const end = range2.readLimit === ZERO || requestedEnd > totalBytes ? totalBytes : requestedEnd;
  let position = range2.readOffset;
  do {
    throwIfCanceled(ctx);
    const remaining = end - position;
    const length = Number(remaining < BigInt(FILE_READ_CHUNK_BYTES) ? remaining : BigInt(FILE_READ_CHUNK_BYTES));
    const data = await readChunk(file, position, length);
    throwIfCanceled(ctx);
    const next = position + BigInt(data.byteLength);
    if (next === totalBytes) {
      await assertNothingPastEnd(file, totalBytes);
    }
    await assertUnchanged(file, initial);
    throwIfCanceled(ctx);
    yield {
      totalBytes,
      mtimeMs,
      result: {
        case: "chunk",
        value: {
          offset: position,
          data
        }
      }
    };
    position = next;
  } while (position < end);
}
async function readChunk(file, position, length) {
  if (length === 0) {
    return new Uint8Array(0);
  }
  const buffer = new Uint8Array(length);
  const {
    bytesRead
  } = await file.read(buffer, 0, length, Number(position));
  if (bytesRead === 0) {
    throw new AgentHostFileChangedError("ended before its reported size");
  }
  return buffer.subarray(0, bytesRead);
}
async function assertNothingPastEnd(file, totalBytes) {
  const {
    bytesRead
  } = await file.read(new Uint8Array(1), 0, 1, Number(totalBytes));
  if (bytesRead !== 0) {
    throw new AgentHostFileChangedError("bytes past its reported size");
  }
}
async function assertUnchanged(file, initial) {
  const current = await file.stat({
    bigint: true
  });
  if (current.size !== initial.size || current.mtimeNs !== initial.mtimeNs || current.ctimeNs !== initial.ctimeNs) {
    throw new AgentHostFileChangedError("size, mtime, or ctime moved");
  }
}
function openReadOnly2(filePath) {
  return (0, import_promises51.open)(filePath, import_node_fs38.constants.O_RDONLY | (import_node_fs38.constants.O_NONBLOCK ?? 0));
}
function toOpenError(error3) {
  const code = error3 instanceof Error && "code" in error3 ? String(error3.code) : void 0;
  switch (code) {
    case "ENOENT":
    case "ENOTDIR":
    case "ELOOP":
      return new AgentHostFileNotFoundError("missing");
    case "EISDIR":
    case "ENXIO":
      return new AgentHostFileNotFoundError("not_a_regular_file");
    case "EACCES":
    case "EPERM":
      return new AgentHostFileNotFoundError("unreadable");
    default:
      return new Error("Agent host file open failed", {
        cause: error3
      });
  }
}
function isFileReadError(error3) {
  return error3 instanceof AgentHostFileNotFoundError || error3 instanceof AgentHostFileChangedError || error3 instanceof AgentHostFileOutOfRangeError;
}
function throwIfCanceled(ctx) {
  if (!ctx.signal.aborted) {
    return;
  }
  const error3 = new Error("Agent host file read canceled");
  error3.name = "AbortError";
  throw error3;
}
var import_node_fs38, import_promises51, import_node_path92, logger117, FILE_READ_CHUNK_BYTES, MAX_UNBOUNDED_FILE_READ_BYTES, ZERO, AgentHostFileNotFoundError, AgentHostFileChangedError, AgentHostFileOutOfRangeError;
var init_file_read = __esm({
  "../agent-host/dist/kernel/file-read.js"() {
    "use strict";

    import_node_fs38 = require("node:fs");
    import_promises51 = require("node:fs/promises");
    import_node_path92 = require("node:path");
    init_dist();
    logger117 = createLogger("agent-host");
    FILE_READ_CHUNK_BYTES = 256 * 1024;
    MAX_UNBOUNDED_FILE_READ_BYTES = 50 * 1024 * 1024;
    ZERO = BigInt(0);
    AgentHostFileNotFoundError = class extends Error {
      constructor(reason) {
        super(`Agent host file not found (${reason})`);
        this.code = "FILE_NOT_FOUND";
        this.name = "AgentHostFileNotFoundError";
        this.reason = reason;
      }
    };
    AgentHostFileChangedError = class extends Error {
      constructor(detail) {
        super(`Agent host file changed during read: ${detail}`);
        this.code = "FILE_CHANGED";
        this.name = "AgentHostFileChangedError";
      }
    };
    AgentHostFileOutOfRangeError = class extends Error {
      constructor(args) {
        super(`Agent host file read_offset ${args.readOffset} is past the end of the file (${args.totalBytes} bytes)`);
        this.code = "FILE_OUT_OF_RANGE";
        this.name = "AgentHostFileOutOfRangeError";
        this.readOffset = args.readOffset;
        this.totalBytes = args.totalBytes;
      }
    };
  }
});
var init_client4 = __esm({
  "../agent-host/dist/contracts/client.js"() {
    "use strict";

    init_agent_host_pb();
  }
});
function toWorkspaceListRows(entries) {
  const rows = [];
  for (const entry of entries) {
    const row = toWorkspaceRow(entry);
    if (row === void 0) {
      continue;
    }
    rows.push(row);
    if (rows.length >= MAX_WORKSPACE_LIST_ROWS) {
      break;
    }
  }
  return rows;
}
function toWorkspaceRow(entry) {
  const roots = entry.workspacePaths.filter(path57 => path57.length > 0);
  if (roots.length === 0) {
    return void 0;
  }
  const mainPath = nonEmpty2(entry.worktreeMainPath);
  const display = nonEmpty2(entry.displayPath);
  return {
    workspacePaths: roots,
    ...(mainPath === void 0 ? {} : {
      worktreeMainPath: mainPath
    }),
    ...(display === void 0 ? {} : {
      displayPath: display
    })
  };
}
function toWorkspaceRowFields(entry) {
  const workspace = entry === void 0 ? void 0 : toWorkspaceRow(entry);
  return workspace === void 0 ? {} : {
    workspace
  };
}
function toWorkspaceDisplayPath(workspacePaths, userHomeDirectory) {
  const root = workspacePaths.length === 1 ? workspacePaths[0] : void 0;
  const home = nonEmpty2(userHomeDirectory)?.replace(/\/+$/, "");
  if (root === void 0 || home === void 0) {
    return void 0;
  }
  if (home.length > 0 && root.startsWith(`${home}/`)) {
    return `~${root.slice(home.length)}`;
  }
  return root;
}
function nonEmpty2(value) {
  return value !== void 0 && value.length > 0 ? value : void 0;
}
var MAX_WORKSPACE_LIST_ROWS, AgentHostWorkspaceListUnsupportedError;
var init_workspace_list = __esm({
  "../agent-host/dist/session-core/workspace-list.js"() {
    "use strict";

    MAX_WORKSPACE_LIST_ROWS = 200;
    AgentHostWorkspaceListUnsupportedError = class extends Error {
      constructor() {
        super("This computer cannot list workspaces yet");
        this.code = "WORKSPACE_LIST_UNSUPPORTED";
        this.name = "AgentHostWorkspaceListUnsupportedError";
      }
    };
  }
});
function buildUserMessageAction(text4, messageId) {
  return new ConversationAction({
    action: {
      case: "userMessageAction",
      value: new UserMessageAction({
        userMessage: new UserMessage({
          text: text4,
          messageId
        })
      })
    }
  });
}
function buildSteerAction({
  text: text4,
  messageId,
  expectedRunId
}) {
  const injectionId = messageId === void 0 || messageId === "" ? crypto.randomUUID() : messageId;
  return new ConversationAction({
    action: {
      case: "injectContextAction",
      value: new InjectContextAction({
        injectionId,
        expectedRunId,
        payload: {
          case: "userContext",
          value: new UserContextInjection({
            userMessage: new UserMessage({
              text: text4,
              messageId: injectionId
            })
          })
        }
      })
    }
  });
}
function toRunOptions(options2) {
  if (options2 === void 0) {
    return void 0;
  }
  return {
    agentSessionId: options2.agentSessionId,
    ...systemPromptRunOptions(options2.customSystemPrompt, options2.systemPromptSpec),
    excludeWorkspaceContext: options2.excludeWorkspaceContext,
    enableAgentRetries: options2.enableAgentRetries,
    fixedRetryDelayMs: options2.fixedRetryDelayMs,
    endlessRetries: options2.endlessRetries === true ? () => true : void 0,
    isRunningInTest: options2.isRunningInTest,
    stallDetectorConfig: toStallDetectorConfig(options2),
    selectedSubagentModels: options2.selectedSubagentModels,
    subagentModelOverrides: options2.subagentModelOverrides,
    privateInferenceTurnedOffModelIds: options2.privateInferenceTurnedOffModelIds,
    requestContextBlobTransportMode: requestContextBlobTransportModeFromTurnOptions(options2.requestContextBlobTransportMode),
    requestContextBlobMaxBytes: options2.requestContextBlobMaxBytes,
    requestContextDynamicInlineMaxBytes: options2.requestContextDynamicInlineMaxBytes,
    headers: mergeRunRequestHeaders(requestHeadersFromTurnOptions(options2.requestHeaders), toBlobEncryptionKeyHeaders(options2.blobEncryptionKey)),
    clientSupportsInlineImages: options2.clientSupportsInlineImages,
    clientSupportsPreviewCard: options2.clientSupportsPreviewCard,
    clientSupportsSendToUser: options2.clientSupportsSendToUser,
    clientSupportsRoutedModelUpdate: options2.clientSupportsRoutedModelUpdate,
    canCreateCloudSubagents: options2.canCreateCloudSubagents,
    localLoopGateEnabled: options2.localLoopGateEnabled,
    maxSteps: options2.maxSteps === 0 ? void 0 : options2.maxSteps,
    toolRestriction: turnToolRestriction(options2),
    startedAsNewProject: options2.startedAsNewProject,
    firstProjectOnboarding: options2.firstProjectOnboarding,
    harness: nonEmpty2(options2.harness)
  };
}
function systemPromptRunOptions(customSystemPrompt, systemPromptSpec) {
  const spec = systemPromptSpec?.spec;
  if (spec === void 0 || spec.case === void 0 || spec.value === "") {
    return {
      customSystemPrompt: nonEmpty2(customSystemPrompt)
    };
  }
  switch (spec.case) {
    case "replace":
      return {
        customSystemPrompt: spec.value
      };
    case "append":
      return {
        systemPromptSpec
      };
    default:
      {
        const _exhaustive = spec;
        return _exhaustive;
      }
  }
}
function turnToolRestriction(options2) {
  const allowed = toolNames("allowedTools", options2?.allowedTools ?? []);
  const excluded = toolNames("excludedTools", options2?.excludedTools ?? []);
  if (allowed.length === 0 && excluded.length === 0) {
    return void 0;
  }
  return allowed.length === 0 ? {
    excluded
  } : {
    allowed,
    excluded
  };
}
function toolNames(option, names3) {
  const parsed = [];
  const unknownNames = [];
  for (const name17 of names3) {
    const toolName = parseAgentProtoToolName(name17);
    if (toolName === void 0) {
      unknownNames.push(name17);
    } else {
      parsed.push(toolName);
    }
  }
  if (unknownNames.length > 0) {
    throw new AgentHostUnknownToolError(option, unknownNames);
  }
  return parsed;
}
function toBlobEncryptionKeyHeaders(blobEncryptionKey) {
  if (!isValidBlobEncryptionKeyHex(blobEncryptionKey)) {
    return void 0;
  }
  return {
    [BLOB_ENCRYPTION_KEY_HEADER_NAME]: blobEncryptionKey
  };
}
function requestHeadersFromTurnOptions(requestHeaders) {
  if (requestHeaders === void 0) {
    return void 0;
  }
  const entries = Object.entries(requestHeaders).map(([name17, value]) => [name17.toLowerCase(), value]).filter(([name17]) => name17 !== BLOB_ENCRYPTION_KEY_HEADER_NAME);
  if (entries.length === 0) {
    return void 0;
  }
  return Object.fromEntries(entries);
}
function mergeRunRequestHeaders(requestHeaders, blobEncryptionKeyHeaders) {
  if (requestHeaders === void 0) {
    return blobEncryptionKeyHeaders;
  }
  if (blobEncryptionKeyHeaders === void 0) {
    return requestHeaders;
  }
  return {
    ...requestHeaders,
    ...blobEncryptionKeyHeaders
  };
}
function requestContextBlobTransportModeFromTurnOptions(mode) {
  switch (mode) {
    case "legacy":
    case "dual":
    case "ref_only":
      return mode;
    default:
      return void 0;
  }
}
function toStallDetectorConfig(options2) {
  const {
    stallAdvisoryTimeoutMs,
    stallFailTimeoutMs
  } = options2;
  if (stallAdvisoryTimeoutMs === void 0 && stallFailTimeoutMs === void 0) {
    return void 0;
  }
  return {
    advisoryTimeoutMs: stallAdvisoryTimeoutMs,
    failTimeoutMs: stallFailTimeoutMs
  };
}
var AgentHostUnknownToolError, BLOB_ENCRYPTION_KEY_HEADER_NAME;
var init_action_adapters = __esm({
  "../agent-host/dist/session-core/action-adapters.js"() {
    "use strict";

    init_dist33();
    init_dist5();
    init_agent_pb();
    init_workspace_list();
    AgentHostUnknownToolError = class extends Error {
      constructor(option, unknownNames) {
        super(`${option} must be ToolCall field names such as read_tool_call; no tool is named ${unknownNames.join(", ")}`);
        this.name = "AgentHostUnknownToolError";
      }
    };
    BLOB_ENCRYPTION_KEY_HEADER_NAME = "x-blob-encryption-key";
  }
});
var SOFT_ABORT_HARD_CANCEL_GRACE_MS, HostedSubagentTurnControl;
var init_subagent_hosted_turn_control = __esm({
  "../agent-host/dist/engine/subagent-hosted-turn-control.js"() {
    "use strict";

    init_dist7();
    SOFT_ABORT_HARD_CANCEL_GRACE_MS = 8e3;
    HostedSubagentTurnControl = class {
      constructor(options2) {
        this.conversationActionManager = new ControlledConversationActionManager();
        this.abortRequested = false;
        this.settled = false;
        this.disposed = false;
        this.dispatchCtx = options2.ctx;
        const [turnCtx, cancelTurnCtx] = options2.ctx.withDetached().withCancel();
        this.turnCtx = turnCtx;
        this.cancelTurnCtx = cancelTurnCtx;
        this.forwardDispatchAbort = () => {
          cancelTurnCtx(options2.ctx.signal.reason);
        };
        options2.ctx.signal.addEventListener("abort", this.forwardDispatchAbort, {
          once: true
        });
        if (options2.ctx.signal.aborted) {
          this.forwardDispatchAbort();
        }
        this.abortTurn = (reason, abortOptions) => {
          if (this.abortRequested || this.turnCtx.signal.aborted || this.disposed) {
            return;
          }
          this.abortRequested = true;
          this.abortReasonValue = reason?.trim() || "Subagent was aborted";
          this.abortInitiatedByValue = abortOptions?.initiatedBy;
          options2.onAbortRequested?.();
          if (abortOptions?.immediate === true) {
            this.cancelTurnCtx(this.abortReasonValue);
            return;
          }
          this.conversationActionManager.abort(this.abortReasonValue);
          this.armHardCancelBackstop();
        };
      }
      isAborted() {
        return this.abortRequested || this.turnCtx.signal.aborted;
      }
      get abortReason() {
        return this.abortReasonValue;
      }
      get abortInitiatedBy() {
        return this.abortInitiatedByValue;
      }
      claimSettle() {
        if (this.settled) {
          return false;
        }
        this.settled = true;
        return true;
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        this.dispatchCtx.signal.removeEventListener("abort", this.forwardDispatchAbort);
        this.releaseHardCancelBackstop?.();
        this.releaseHardCancelBackstop = void 0;
        this.conversationActionManager.dispose();
      }
      armHardCancelBackstop() {
        const [graceCtx, cancelGrace] = this.dispatchCtx.withDetached().withTimeoutAndCancel(SOFT_ABORT_HARD_CANCEL_GRACE_MS);
        let released = false;
        this.releaseHardCancelBackstop = () => {
          released = true;
          cancelGrace();
        };
        graceCtx.signal.addEventListener("abort", () => {
          if (!released) {
            this.cancelTurnCtx(this.abortReasonValue);
          }
        }, {
          once: true
        });
      }
    };
  }
});
function isInjectContextAction(action) {
  return action.action.case === "injectContextAction";
}
function attachTurnSteering(entry, sendInteractionUpdate) {
  steeringByTurn.set(entry, {
    injectionLedger: new ContextInjectionLedger(entry.turnId),
    actionManagerAcceptedIds: new Set(),
    hostOwnedSteers: new Map(),
    hostDeliveredIds: new Set(),
    sendInteractionUpdate,
    inFlightHandoff: Promise.resolve()
  });
  wrapRunWithSteerWriteReceipt(entry);
}
function getTurnSteering(entry) {
  return steeringByTurn.get(entry);
}
function endTurnSteering(entry) {
  const steering = getTurnSteering(entry);
  if (steering === void 0) {
    return [];
  }
  const missedSendNow = [];
  for (const injectionId of steering.injectionLedger.retagQueuedUserInjectionsToNextTurn()) {
    const hostOwned = steering.hostOwnedSteers.get(injectionId);
    if (hostOwned !== void 0) {
      if (!steering.hostDeliveredIds.has(injectionId)) {
        missedSendNow.push(hostOwned);
      }
      continue;
    }
    if (steering.actionManagerAcceptedIds.has(injectionId)) {
      continue;
    }
    steering.sendInteractionUpdate(new InteractionUpdate({
      message: {
        case: "contextInjectionState",
        value: {
          injectionId,
          state: {
            state: {
              case: "queuedForNextTurn",
              value: {}
            }
          }
        }
      }
    }));
  }
  steering.hostOwnedSteers.clear();
  steering.injectionLedger.endRun();
  return missedSendNow;
}