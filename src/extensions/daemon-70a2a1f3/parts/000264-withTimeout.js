function withTimeout(promise, timeoutMs, message) {
  return (0, import_rxjs.firstValueFrom)((0, import_rxjs.from)(promise).pipe((0, import_rxjs.timeout)({
    first: timeoutMs,
    with: () => (0, import_rxjs.throwError)(() => new TimeoutError(message ?? `Promise timed out after ${timeoutMs}ms`))
  })));
}
function retryPromise(func, retries = 3) {
  const ret = (0, import_rxjs.defer)(() => (0, import_rxjs.from)(func())).pipe((0, import_rxjs.retry)(retries));
  return (0, import_rxjs.firstValueFrom)(ret);
}
var import_rxjs, TimeoutError, PromiseQueue;
var init_promise_extras = __esm({
  "../utils/dist/promise-extras.js"() {
    "use strict";

    import_rxjs = __toESM(require_cjs(), 1);
    TimeoutError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "TimeoutError";
      }
    };
    PromiseQueue = class {
      constructor(options2) {
        this.opQueue = new import_rxjs.Subject();
        this.nextOperation = 1;
        const {
          max = 4
        } = options2 ?? {};
        this.opResultStream = this.opQueue.pipe((0, import_rxjs.mergeAll)(max), (0, import_rxjs.share)());
        this.dispose = this.opResultStream.subscribe();
      }
      enqueue(block) {
        const id = this.nextOperation++;
        const op = (0, import_rxjs.defer)(() => (0, import_rxjs.from)(block()).pipe((0, import_rxjs.map)(v2 => ({
          id,
          result: v2
        })), (0, import_rxjs.catchError)(e => (0, import_rxjs.of)({
          id,
          error: e
        }))));
        const ret = (0, import_rxjs.firstValueFrom)(this.opResultStream.pipe((0, import_rxjs.filter)(op2 => op2.id === id))).then(e => {
          if (e.error) {
            return Promise.reject(e.error);
          } else {
            return Promise.resolve(e.result);
          }
        });
        this.opQueue.next(op);
        return ret;
      }
      enqueueList(list2, block) {
        if (list2.length === 0) {
          return Promise.resolve(new Map());
        }
        return (0, import_rxjs.firstValueFrom)((0, import_rxjs.from)(list2).pipe((0, import_rxjs.mergeMap)(x => this.enqueue(() => block(x)).then(v2 => ({
          key: x,
          value: v2
        }))), (0, import_rxjs.reduce)((acc, kvp) => {
          acc.set(kvp.key, kvp.value);
          return acc;
        }, new Map())));
      }
      close() {
        this.opQueue.complete();
        const ret = (0, import_rxjs.lastValueFrom)(this.opResultStream.pipe((0, import_rxjs.materialize)(), (0, import_rxjs.map)(() => void 0)));
        this.dispose.unsubscribe();
        return ret;
      }
    };
  }
});
var ReplayableAsyncIterable;
var init_replayable_async_iterable = __esm({
  "../utils/dist/replayable-async-iterable.js"() {
    "use strict";

    ReplayableAsyncIterable = class {
      constructor(source) {
        this.buffer = [];
        this.closed = false;
        this.waiters = [];
        void this.consume(source);
      }
      async consume(source) {
        try {
          for await (const value of source) {
            this.buffer.push(value);
            const toNotify = this.waiters;
            this.waiters = [];
            for (const waiter of toNotify) {
              waiter();
            }
          }
        } catch (e) {
          this.error = e instanceof Error ? e : new Error(String(e));
        } finally {
          this.closed = true;
          const toNotify = this.waiters;
          this.waiters = [];
          for (const waiter of toNotify) {
            waiter();
          }
        }
      }
      async *[Symbol.asyncIterator]() {
        let index = 0;
        while (true) {
          while (index < this.buffer.length) {
            yield this.buffer[index];
            index++;
          }
          if (this.closed) {
            if (this.error !== void 0) {
              throw this.error;
            }
            return;
          }
          await new Promise(resolve31 => {
            this.waiters.push(resolve31);
          });
        }
      }
    };
  }
});
function truncateLinesToCharBudget(lines2, charBudget) {
  const joined = lines2.join("\n");
  const content = joined.trim();
  if (charBudget === void 0 || content.length <= charBudget) {
    return {
      content,
      truncated: false,
      keptLines: lines2.length
    };
  }
  const truncated = content.substring(0, charBudget);
  const lastNewlineIndex = truncated.lastIndexOf("\n");
  if (lastNewlineIndex === -1) {
    return {
      content: "... [First line would be too large to fit within character budget] ...",
      truncated: true,
      keptLines: 0
    };
  }
  const cutIndex = joined.length - joined.trimStart().length + lastNewlineIndex;
  return {
    content: truncated.substring(0, lastNewlineIndex).trim(),
    truncated: true,
    keptLines: joined.slice(0, cutIndex).split("\n").length
  };
}
var init_result_formatting = __esm({
  "../utils/dist/result-formatting.js"() {
    "use strict";
  }
});
function ownedConcat(parts) {
  return Buffer.from(Buffer.concat(parts));
}
function readProcSelfMountinfo() {
  try {
    return (0, import_node_fs4.readFileSync)(PROC_SELF_MOUNTINFO, "utf8");
  } catch {
    return void 0;
  }
}
function resolveReadMountinfo(deps) {
  return deps?.readMountinfo ?? defaultReadMountinfo;
}
function unescapeMountinfoField(field2) {
  return field2.replace(/\\([0-7]{3})/g, (_match, oct) => String.fromCharCode(Number.parseInt(oct, 8)));
}
function normalizeMountPoint(mountPoint) {
  if (mountPoint === "/") {
    return "/";
  }
  return mountPoint.replace(/\/+$/, "");
}
function pathIsOnMount(resolved, mountPoint) {
  return mountPoint === "/" || resolved === mountPoint || resolved.startsWith(`${mountPoint}/`);
}
function isFuseFilesystemType(fstype) {
  return fstype === "fuse" || fstype === "fuseblk" || fstype.startsWith("fuse.");
}
function parseMountinfoMounts(text4) {
  const mounts = [];
  for (const line of text4.split("\n")) {
    if (line.length === 0) {
      continue;
    }
    const fields = line.split(" ");
    if (fields.length < 10) {
      continue;
    }
    let separator = -1;
    for (let i = 6; i < fields.length; i++) {
      if (fields[i] === "-") {
        separator = i;
        break;
      }
    }
    const mountPointField = fields[4];
    const fstype = separator === -1 ? void 0 : fields[separator + 1];
    if (mountPointField === void 0 || fstype === void 0 || fstype.length === 0) {
      continue;
    }
    mounts.push({
      mountPoint: normalizeMountPoint(unescapeMountinfoField(mountPointField)),
      fstype
    });
  }
  return mounts;
}
function mountsFromMountinfoText(text4) {
  if (cachedMountinfoText === text4 && cachedMountinfoMounts !== void 0) {
    return cachedMountinfoMounts;
  }
  cachedMountinfoText = text4;
  cachedMountinfoMounts = parseMountinfoMounts(text4);
  return cachedMountinfoMounts;
}
function coveringMount(resolved, mounts) {
  let best;
  for (const mount of mounts) {
    if (!pathIsOnMount(resolved, mount.mountPoint)) {
      continue;
    }
    if (best === void 0 || mount.mountPoint.length >= best.mountPoint.length) {
      best = mount;
    }
  }
  return best;
}
function isFuseMountPath(cwd, deps) {
  const text4 = resolveReadMountinfo(deps)();
  if (text4 === void 0) {
    return false;
  }
  const covering = coveringMount(import_node_path5.default.resolve(cwd), mountsFromMountinfoText(text4));
  return covering !== void 0 && isFuseFilesystemType(covering.fstype);
}
function isAgentStoreFusePath(cwd) {
  const resolved = import_node_path5.default.resolve(cwd);
  return resolved === AGENT_STORE_FUSE_MOUNT_ROOT || resolved.startsWith(`${AGENT_STORE_FUSE_MOUNT_ROOT}/`);
}
function safeFallbackSpawnCwd(deps) {
  const processCwd = deps?.processCwd ?? process.cwd();
  const platform = deps?.platform ?? process.platform;
  if (platform === "linux" && isFuseMountPath(processCwd, deps)) {
    return deps?.tmpdir ?? (0, import_node_os2.tmpdir)();
  }
  return processCwd;
}
function planSpawnCwdHop(command, args, options2, deps) {
  const platform = deps?.platform ?? process.platform;
  const cwd = options2?.cwd;
  if (platform !== "linux" || cwd === void 0 || options2?.shell || !isFuseMountPath(cwd, deps)) {
    return {
      command,
      args: [...args],
      options: options2,
      hopped: false
    };
  }
  const hopCwd = import_node_path5.default.resolve(cwd);
  const fallbackCwd = safeFallbackSpawnCwd({
    processCwd: deps?.processCwd,
    tmpdir: deps?.tmpdir,
    platform,
    readMountinfo: deps?.readMountinfo
  });
  return {
    command: "/bin/sh",
    args: ["-c", SPAWN_CWD_HOP_SCRIPT, SPAWN_CWD_HOP_ARGV0, hopCwd, command, ...args],
    options: {
      ...options2,
      cwd: fallbackCwd
    },
    hopped: true,
    hopCwd
  };
}
function spawnCwdHopEnabled(env = process.env) {
  return env[SPAWN_CWD_HOP_ENV_VAR] === "1";
}
function spawnCwdHopLogFields(cwd) {
  return {
    cwdKind: isAgentStoreFusePath(cwd) ? "agent_store_fuse" : "fuse",
    cwdHash: (0, import_node_crypto.createHash)("sha256").update(cwd, "utf8").digest("hex").slice(0, 12)
  };
}
function isSpawnCwdHopActive(cwd, env = process.env) {
  return spawnCwdHopEnabled(env) && cwd !== void 0 && isFuseMountPath(cwd);
}
function workingDirectoryNotAccessibleMessage(cwd) {
  return `working directory is not accessible: ${import_node_path5.default.resolve(cwd)}`;
}
function stdoutPrefixIsHopCdMarker(prefix) {
  if (typeof prefix === "string") {
    return prefix === SPAWN_CWD_HOP_CD_FAILED_MARKER;
  }
  return Buffer.from(prefix).equals(Buffer.from(SPAWN_CWD_HOP_CD_FAILED_MARKER));
}
function isSpawnCwdHopCdFailure(args) {
  return isSpawnCwdHopActive(args.cwd, args.env) && args.exitCode === SPAWN_CWD_HOP_CD_FAILED_EXIT && args.stdoutBytes === SPAWN_CWD_HOP_CD_FAILED_MARKER.length && stdoutPrefixIsHopCdMarker(args.stdoutPrefix);
}
function spawnCwdHopCdFailedError(cwd) {
  const error3 = new Error(workingDirectoryNotAccessibleMessage(cwd));
  error3.code = "ENOENT";
  return error3;
}
function isSpawnCwdHopCdFailedError(error3, cwd) {
  return error3 instanceof Error && error3.code === "ENOENT" && error3.message === workingDirectoryNotAccessibleMessage(cwd);
}
function execFailureStdout(error3) {
  if (error3.stdout == null) {
    return {
      bytes: 0,
      prefix: Buffer.alloc(0)
    };
  }
  const buf = typeof error3.stdout === "string" ? Buffer.from(error3.stdout) : ownedConcat([error3.stdout]);
  return {
    bytes: buf.length,
    prefix: buf.subarray(0, STDOUT_PREFIX_LIMIT)
  };
}
function isHoppedExecFailure(error3, hopCwd) {
  if (typeof error3 !== "object" || error3 === null || !("status" in error3)) {
    return false;
  }
  const execError = error3;
  const stdout = execFailureStdout(execError);
  return isSpawnCwdHopCdFailure({
    exitCode: typeof execError.status === "number" ? execError.status : null,
    stdoutBytes: stdout.bytes,
    stdoutPrefix: stdout.prefix,
    cwd: hopCwd
  });
}
function isNodeChildProcess(value) {
  return typeof value === "object" && value !== null && "emit" in value && typeof value.emit === "function" && "on" in value && typeof value.on === "function" && "stdout" in value && "stdin" in value;
}
function isThenable2(value) {
  return typeof value === "object" && value !== null && "then" in value && typeof value.then === "function";
}
function isPtyLike(value) {
  return typeof value === "object" && value !== null && !isNodeChildProcess(value) && "onData" in value && typeof value.onData === "function" && "onExit" in value && typeof value.onExit === "function";
}
function remapHoppedChildProcess(child, hopCwd) {
  const hold = new SpawnCwdHopStdoutHold();
  const filtered = new import_node_stream.PassThrough();
  let remapped = false;
  let deferredExitArgs;
  const rawStdout = child.stdout;
  const emit2 = child.emit.bind(child);
  const finishFiltered = dropHeld => {
    if (dropHeld) {
      hold.takeHeld();
    } else {
      const leftover = hold.takeHeld();
      if (leftover !== void 0 && !filtered.writableEnded) {
        filtered.write(leftover);
      }
    }
    if (!filtered.writableEnded) {
      filtered.end();
    }
  };
  const exitCodeFrom = args => {
    const code = args?.[0];
    return code === null || typeof code === "number" ? code : null;
  };
  const hopCdFrom = args => isSpawnCwdHopCdFailure({
    exitCode: exitCodeFrom(args),
    stdoutBytes: hold.bytes,
    stdoutPrefix: hold.stdoutPrefix,
    cwd: hopCwd
  });
  const remapToError = () => {
    remapped = true;
    finishFiltered(true);
    return emit2("error", spawnCwdHopCdFailedError(hopCwd));
  };
  const emitDeferredExit = () => {
    if (deferredExitArgs !== void 0 && exitCodeFrom(deferredExitArgs) === SPAWN_CWD_HOP_CD_FAILED_EXIT) {
      emit2("exit", ...deferredExitArgs);
      deferredExitArgs = void 0;
    }
  };
  if (rawStdout) {
    rawStdout.on("data", chunk => {
      if (remapped) {
        return;
      }
      const released = hold.note(chunk);
      if (released !== void 0) {
        filtered.write(released);
        emitDeferredExit();
        return;
      }
      if (hopCdFrom(deferredExitArgs)) {
        remapToError();
      }
    });
    rawStdout.on("error", error3 => {
      filtered.destroy(error3);
    });
    Object.defineProperty(child, "stdout", {
      configurable: true,
      enumerable: true,
      get() {
        return filtered;
      }
    });
  }
  child.emit = (event, ...args) => {
    if (remapped) {
      return event === "exit" || event === "close" ? false : emit2(event, ...args);
    }
    if (event === "exit") {
      deferredExitArgs = args;
      if (exitCodeFrom(args) !== SPAWN_CWD_HOP_CD_FAILED_EXIT) {
        return emit2(event, ...args);
      }
      if (hopCdFrom(args)) {
        return remapToError();
      }
      if (hold.diverged || rawStdout == null) {
        deferredExitArgs = void 0;
        return emit2(event, ...args);
      }
      return false;
    }
    if (event === "close") {
      if (hopCdFrom(args) || hopCdFrom(deferredExitArgs)) {
        return remapToError();
      }
      finishFiltered(false);
      emitDeferredExit();
      return emit2(event, ...args);
    }
    return emit2(event, ...args);
  };
}
function remapHoppedPty(pty, hopCwd) {
  const hold = new SpawnCwdHopStdoutHold();
  const dataListeners = [];
  const originalOnData = pty.onData.bind(pty);
  const originalOnExit = pty.onExit.bind(pty);
  pty.onData = listener => {
    dataListeners.push(listener);
    return originalOnData(data => {
      const chunk = typeof data === "string" ? Buffer.from(data) : data;
      const released = hold.note(chunk);
      if (released !== void 0) {
        listener(typeof data === "string" ? released.toString("utf8") : released);
      }
    });
  };
  pty.onExit = listener => originalOnExit(event => {
    const leftover = hold.takeHeld();
    if (isSpawnCwdHopCdFailure({
      exitCode: event.exitCode,
      stdoutBytes: hold.bytes,
      stdoutPrefix: hold.stdoutPrefix,
      cwd: hopCwd
    })) {
      listener(event);
      return;
    }
    if (leftover !== void 0) {
      for (const dataListener of dataListeners) {
        dataListener(leftover);
      }
    }
    listener(event);
  });
}
function remapHoppedThrownError(error3, hopCwd) {
  if (isHoppedExecFailure(error3, hopCwd)) {
    throw spawnCwdHopCdFailedError(hopCwd);
  }
  throw error3;
}
function remapHoppedSpawnResult(result, hopCwd) {
  if (isNodeChildProcess(result)) {
    remapHoppedChildProcess(result, hopCwd);
    return result;
  }
  if (isPtyLike(result)) {
    remapHoppedPty(result, hopCwd);
    return result;
  }
  if (isThenable2(result)) {
    return result.then(value => value, error3 => remapHoppedThrownError(error3, hopCwd));
  }
  return result;
}
var import_node_crypto, import_node_fs4, import_node_os2, import_node_path5, import_node_stream, AGENT_STORE_FUSE_MOUNT_ROOT, PROC_SELF_MOUNTINFO, SPAWN_CWD_HOP_ENV_VAR, SPAWN_CWD_HOP_ARGV0, SPAWN_CWD_HOP_CD_FAILED_EXIT, SPAWN_CWD_HOP_CD_FAILED_MARKER, HOP_CD_MARKER_BUF, STDOUT_PREFIX_LIMIT, SpawnCwdHopStdoutHold, SPAWN_CWD_HOP_SCRIPT, defaultReadMountinfo, cachedMountinfoText, cachedMountinfoMounts, SPAWN_CWD_HOP_USED_EVENT, SPAWN_CWD_HOP_CD_FAILED_EVENT;
var init_safe_spawn_cwd = __esm({
  "../utils/dist/safe-spawn-cwd.js"() {
    "use strict";

    import_node_crypto = require("node:crypto");
    import_node_fs4 = require("node:fs");
    import_node_os2 = require("node:os");
    import_node_path5 = __toESM(require("node:path"), 1);
    import_node_stream = require("node:stream");
    AGENT_STORE_FUSE_MOUNT_ROOT = "/cursor/stores";
    PROC_SELF_MOUNTINFO = "/proc/self/mountinfo";
    SPAWN_CWD_HOP_ENV_VAR = "CURSOR_SPAWN_CWD_HOP";
    SPAWN_CWD_HOP_ARGV0 = "cursor-fuse-cwd";
    SPAWN_CWD_HOP_CD_FAILED_EXIT = 79;
    SPAWN_CWD_HOP_CD_FAILED_MARKER = "cursor-fuse-cwd:cd";
    HOP_CD_MARKER_BUF = Buffer.from(SPAWN_CWD_HOP_CD_FAILED_MARKER);
    STDOUT_PREFIX_LIMIT = 32;
    SpawnCwdHopStdoutHold = class {
      constructor() {
        this.held = Buffer.alloc(0);
        this.released = false;
        this.seen = 0;
        this.prefix = Buffer.alloc(0);
      }
      get bytes() {
        return this.seen;
      }
      get stdoutPrefix() {
        return this.prefix;
      }
      get diverged() {
        return this.released;
      }
      note(chunk) {
        const data = Buffer.from(chunk);
        this.seen += data.length;
        if (this.prefix.length < STDOUT_PREFIX_LIMIT) {
          const take = Math.min(data.length, STDOUT_PREFIX_LIMIT - this.prefix.length);
          this.prefix = ownedConcat([this.prefix, data.subarray(0, take)]);
        }
        if (this.released) {
          return data;
        }
        const combined = ownedConcat([this.held, data]);
        if (combined.length <= HOP_CD_MARKER_BUF.length && HOP_CD_MARKER_BUF.subarray(0, combined.length).equals(combined)) {
          this.held = combined;
          return void 0;
        }
        this.released = true;
        this.held = Buffer.alloc(0);
        return combined;
      }
      takeHeld() {
        if (this.held.length === 0) {
          this.released = true;
          return void 0;
        }
        const out = this.held;
        this.held = Buffer.alloc(0);
        this.released = true;
        return out;
      }
    };
    SPAWN_CWD_HOP_SCRIPT = `cd "$1" || { printf %s '${SPAWN_CWD_HOP_CD_FAILED_MARKER}'; exit ${SPAWN_CWD_HOP_CD_FAILED_EXIT}; }; shift; exec "$@"`;
    defaultReadMountinfo = readProcSelfMountinfo;
    SPAWN_CWD_HOP_USED_EVENT = "exec_daemon.spawn.cwd_hop";
    SPAWN_CWD_HOP_CD_FAILED_EVENT = "exec_daemon.spawn.cwd_hop_cd_failed";
  }
});
var require_partition2 = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/partition.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.partition = void 0;
    var not_js_1 = require_not();
    var filter_js_1 = require_filter();
    function partition2(predicate, thisArg) {
      return source => [(0, filter_js_1.filter)(predicate, thisArg)(source), (0, filter_js_1.filter)((0, not_js_1.not)(predicate, thisArg))(source)];
    }
    exports2.partition = partition2;
  }
});