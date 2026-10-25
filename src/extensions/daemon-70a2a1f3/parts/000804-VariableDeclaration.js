var require_picomatch = __commonJS({
  "../../node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/picomatch.js"(exports2, module2) {
    "use strict";

    var scan2 = require_scan2();
    var parse10 = require_parse2();
    var utils2 = require_utils2();
    var constants13 = require_constants4();
    var isObject5 = val => val && typeof val === "object" && !Array.isArray(val);
    var picomatch2 = (glob, options2, returnState = false) => {
      if (Array.isArray(glob)) {
        const fns = glob.map(input => picomatch2(input, options2, returnState));
        const arrayMatcher = str3 => {
          for (const isMatch of fns) {
            const state2 = isMatch(str3);
            if (state2) return state2;
          }
          return false;
        };
        return arrayMatcher;
      }
      const isState = isObject5(glob) && glob.tokens && glob.input;
      if (glob === "" || typeof glob !== "string" && !isState) {
        throw new TypeError("Expected pattern to be a non-empty string");
      }
      const opts = options2 || {};
      const posix4 = opts.windows;
      const regex = isState ? picomatch2.compileRe(glob, options2) : picomatch2.makeRe(glob, options2, false, true);
      const state = regex.state;
      delete regex.state;
      let isIgnored = () => false;
      if (opts.ignore) {
        const ignoreOpts = {
          ...options2,
          ignore: null,
          onMatch: null,
          onResult: null
        };
        isIgnored = picomatch2(opts.ignore, ignoreOpts, returnState);
      }
      const matcher = (input, returnObject = false) => {
        const {
          isMatch,
          match: match2,
          output
        } = picomatch2.test(input, regex, options2, {
          glob,
          posix: posix4
        });
        const result = {
          glob,
          state,
          regex,
          posix: posix4,
          input,
          output,
          match: match2,
          isMatch
        };
        if (typeof opts.onResult === "function") {
          opts.onResult(result);
        }
        if (isMatch === false) {
          result.isMatch = false;
          return returnObject ? result : false;
        }
        if (isIgnored(input)) {
          if (typeof opts.onIgnore === "function") {
            opts.onIgnore(result);
          }
          result.isMatch = false;
          return returnObject ? result : false;
        }
        if (typeof opts.onMatch === "function") {
          opts.onMatch(result);
        }
        return returnObject ? result : true;
      };
      if (returnState) {
        matcher.state = state;
      }
      return matcher;
    };
    picomatch2.test = (input, regex, options2, {
      glob,
      posix: posix4
    } = {}) => {
      if (typeof input !== "string") {
        throw new TypeError("Expected input to be a string");
      }
      if (input === "") {
        return {
          isMatch: false,
          output: ""
        };
      }
      const opts = options2 || {};
      const format2 = opts.format || (posix4 ? utils2.toPosixSlashes : null);
      let match2 = input === glob;
      let output = match2 && format2 ? format2(input) : input;
      if (match2 === false) {
        output = format2 ? format2(input) : input;
        match2 = output === glob;
      }
      if (match2 === false || opts.capture === true) {
        if (opts.matchBase === true || opts.basename === true) {
          match2 = picomatch2.matchBase(input, regex, options2, posix4);
        } else {
          match2 = regex.exec(output);
        }
      }
      return {
        isMatch: Boolean(match2),
        match: match2,
        output
      };
    };
    picomatch2.matchBase = (input, glob, options2, posix4 = options2 && options2.windows) => {
      const regex = glob instanceof RegExp ? glob : picomatch2.makeRe(glob, options2);
      return regex.test(utils2.basename(input, {
        windows: posix4
      }));
    };
    picomatch2.isMatch = (str3, patterns, options2) => picomatch2(patterns, options2)(str3);
    picomatch2.parse = (pattern, options2) => {
      if (Array.isArray(pattern)) return pattern.map(p2 => picomatch2.parse(p2, options2));
      return parse10(pattern, {
        ...options2,
        fastpaths: false
      });
    };
    picomatch2.scan = (input, options2) => scan2(input, options2);
    picomatch2.compileRe = (state, options2, returnOutput = false, returnState = false) => {
      if (returnOutput === true) {
        return state.output;
      }
      const opts = options2 || {};
      const prepend = opts.contains ? "" : "^";
      const append = opts.contains ? "" : "$";
      let source = `${prepend}(?:${state.output})${append}`;
      if (state && state.negated === true) {
        source = `^(?!${source}).*$`;
      }
      const regex = picomatch2.toRegex(source, options2);
      if (returnState === true) {
        regex.state = state;
      }
      return regex;
    };
    picomatch2.makeRe = (input, options2 = {}, returnOutput = false, returnState = false) => {
      if (!input || typeof input !== "string") {
        throw new TypeError("Expected a non-empty string");
      }
      let parsed = {
        negated: false,
        fastpaths: true
      };
      if (options2.fastpaths !== false && (input[0] === "." || input[0] === "*")) {
        parsed.output = parse10.fastpaths(input, options2);
      }
      if (!parsed.output) {
        parsed = parse10(input, options2);
      }
      return picomatch2.compileRe(parsed, options2, returnOutput, returnState);
    };
    picomatch2.toRegex = (source, options2) => {
      try {
        const opts = options2 || {};
        return new RegExp(source, opts.flags || (opts.nocase ? "i" : ""));
      } catch (err) {
        if (options2 && options2.debug === true) throw err;
        return /$^/;
      }
    };
    picomatch2.constants = constants13;
    module2.exports = picomatch2;
  }
});
var require_picomatch2 = __commonJS({
  "../../node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/index.js"(exports2, module2) {
    "use strict";

    var pico = require_picomatch();
    var utils2 = require_utils2();
    function picomatch2(glob, options2, returnState = false) {
      if (options2 && (options2.windows === null || options2.windows === void 0)) {
        options2 = {
          ...options2,
          windows: utils2.isWindows()
        };
      }
      return pico(glob, options2, returnState);
    }
    Object.assign(picomatch2, pico);
    module2.exports = picomatch2;
  }
});
function isRipgrepInvocationRecordingEnabled() {
  return _handler !== void 0;
}
function recordRipgrepInvocation(record3) {
  if (_handler === void 0) {
    return;
  }
  try {
    _handler(record3);
  } catch {}
}
var _handler;
var init_ripgrep_invocation_recorder = __esm({
  "../local-exec/dist/ripgrep-invocation-recorder.js"() {
    "use strict";
  }
});
function getRipwalkThreadCount(env = process.env) {
  const raw = env[RIPWALK_THREADS_ENV_VAR]?.trim();
  if (raw !== void 0 && raw !== "") {
    const override = Number(raw);
    if (Number.isInteger(override) && override >= 0) {
      return override === 0 ? void 0 : override;
    }
  }
  return Math.min(DEFAULT_MAX_RIPWALK_THREADS, (0, import_node_os11.availableParallelism)());
}
function spawnRipgrep(ctx, args, cwd, sandboxPolicy) {
  const proc = spawnInSandbox(getRipgrepBinaryPath(), args, {
    cwd
  }, sandboxPolicy);
  const stderrChunks = [];
  proc.stderr?.on("data", chunk => {
    stderrChunks.push(chunk);
  });
  const processExit = new Promise((resolve31, reject2) => {
    proc.on("error", reject2);
    proc.on("close", code => resolve31(code ?? 0));
  });
  processExit.catch(() => void 0);
  if (!proc.stdout) {
    throw new Error("No stdout from ripgrep process");
  }
  const abortListener = listenForAbort(ctx.signal);
  return {
    stdout: proc.stdout,
    processExit,
    stderr: () => Buffer.concat(stderrChunks).toString(),
    aborted: abortListener.aborted,
    [Symbol.dispose]() {
      abortListener[Symbol.dispose]();
      proc.kill();
    }
  };
}
function listenForAbort(signal) {
  if (signal.aborted) {
    return {
      aborted: Promise.resolve("aborted"),
      [Symbol.dispose]() {}
    };
  }
  let onAbort = () => {};
  const aborted2 = new Promise(resolve31 => {
    onAbort = () => resolve31("aborted");
  });
  signal.addEventListener("abort", onAbort, {
    once: true
  });
  return {
    aborted: aborted2,
    [Symbol.dispose]() {
      signal.removeEventListener("abort", onAbort);
    }
  };
}
function ripwalk(ctx, {
  root,
  searchPaths = [],
  includeGlobs = [],
  excludeGlobs = [],
  caseSensitive = false,
  cursorIgnoreFiles = [],
  sandboxPolicy = {
    type: "insecure_none"
  },
  noIgnoreVcs = false,
  followSymlinks = false,
  source = "ripwalk"
}) {
  const args = ["--files", "--hidden", "--no-require-git", "--no-config", "--color=never"];
  const threads = getRipwalkThreadCount();
  if (threads !== void 0) {
    args.push("--threads", String(threads));
  }
  if (followSymlinks) {
    args.push("--follow");
  }
  if (noIgnoreVcs) {
    args.push("--no-ignore-vcs");
  }
  if (caseSensitive) {
    args.push("--case-sensitive");
  }
  for (const ignoreFile of cursorIgnoreFiles) {
    args.push("--cursor-ignore", ignoreFile);
  }
  for (const glob of includeGlobs) {
    args.push("--iglob", glob);
  }
  for (const glob of excludeGlobs) {
    args.push("--iglob", `!${glob}`);
  }
  if (searchPaths.length > 0) {
    args.push("--", ...searchPaths);
  }
  let abortResolved = false;
  let resolveDidTimeout;
  const didTimeout = new Promise(resolve31 => {
    resolveDidTimeout = resolve31;
  });
  async function* streamLines() {
    const env_1 = {
      stack: [],
      error: void 0,
      hasError: false
    };
    try {
      const ripgrep = __addDisposableResource24(env_1, spawnRipgrep(ctx, args, root, sandboxPolicy), false);
      if (isRipgrepInvocationRecordingEnabled()) {
        recordRipgrepInvocation({
          timestamp: Date.now(),
          source,
          mode: "files",
          patternLength: 0,
          hasPath: true,
          includeGlobCount: includeGlobs.length,
          excludeGlobCount: excludeGlobs.length,
          sandboxPolicyType: sandboxPolicy.type
        });
      }
      let filesYielded = 0;
      const fileIterator = lines(ripgrep.stdout)[Symbol.asyncIterator]();
      while (true) {
        const result = await Promise.race([fileIterator.next(), ripgrep.aborted]);
        if (result === "aborted") {
          abortResolved = true;
          resolveDidTimeout(true);
          break;
        }
        if (result.done) break;
        filesYielded++;
        yield result.value;
      }
      if (filesYielded > 0) {} else if (!abortResolved) {
        const exitCode = await ripgrep.processExit;
        if (exitCode !== 0 && exitCode !== 1) {
          const stderr = ripgrep.stderr();
          throw new Error(`Ripgrep failed (exit ${exitCode}) with no results${stderr ? `: ${stderr}` : ""}`);
        }
      }
      if (!abortResolved) {
        resolveDidTimeout(false);
      }
    } catch (e_1) {
      env_1.error = e_1;
      env_1.hasError = true;
    } finally {
      __disposeResources24(env_1);
    }
  }
  return {
    lines: streamLines(),
    didTimeout
  };
}
async function* lines(stream3) {
  let buffer = "";
  for await (const chunk of stream3) {
    buffer += chunk.toString();
    const parts = buffer.split("\n");
    buffer = parts.pop() ?? "";
    yield* parts;
  }
  if (buffer) yield buffer;
}
var import_node_os11, __addDisposableResource24, __disposeResources24, DEFAULT_MAX_RIPWALK_THREADS, RIPWALK_THREADS_ENV_VAR;
var init_ripgrep_stream = __esm({
  "../local-exec/dist/ripgrep-stream.js"() {
    "use strict";

    import_node_os11 = require("node:os");
    init_api();
    init_ripgrep_invocation_recorder();
    __addDisposableResource24 = function (env, value, async) {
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
    __disposeResources24 = (function (SuppressedError2) {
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
    DEFAULT_MAX_RIPWALK_THREADS = 2;
    RIPWALK_THREADS_ENV_VAR = "CURSOR_RIPWALK_THREADS";
  }
});
function getRipwalkCacheTtlMs(env = process.env) {
  if (ripwalkCacheTtlOverrideMs !== void 0) {
    return ripwalkCacheTtlOverrideMs;
  }
  const raw = env[RIPWALK_CACHE_TTL_ENV_VAR]?.trim();
  if (raw !== void 0 && raw !== "") {
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return DEFAULT_RIPWALK_CACHE_TTL_MS;
}
function getRipwalkCacheKey({
  root,
  searchPaths = [],
  includeGlobs = [],
  excludeGlobs = [],
  caseSensitive = false,
  cursorIgnoreFiles = [],
  sandboxPolicy = {
    type: "insecure_none"
  },
  noIgnoreVcs = false,
  followSymlinks = false
}) {
  return JSON.stringify({
    root,
    searchPaths,
    includeGlobs,
    excludeGlobs,
    caseSensitive,
    cursorIgnoreFiles,
    sandboxPolicy,
    noIgnoreVcs,
    followSymlinks
  });
}
var __addDisposableResource25, __disposeResources25, DEFAULT_RIPWALK_CACHE_TTL_MS, RIPWALK_CACHE_TTL_ENV_VAR, ripwalkCacheTtlOverrideMs, RipwalkTtlCache;
var init_ripwalk_cache = __esm({
  "../local-exec/dist/ripwalk-cache.js"() {
    "use strict";

    init_dist3();
    init_ripgrep_stream();
    __addDisposableResource25 = function (env, value, async) {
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
    __disposeResources25 = (function (SuppressedError2) {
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
    DEFAULT_RIPWALK_CACHE_TTL_MS = 2e4;
    RIPWALK_CACHE_TTL_ENV_VAR = "CURSOR_RIPWALK_CACHE_TTL_MS";
    RipwalkTtlCache = class {
      constructor(ttlMs = () => getRipwalkCacheTtlMs()) {
        this.cache = new TTLCache({
          ttlMs
        });
      }
      clear() {
        this.cache.clear();
      }
      delete(options2) {
        this.cache.delete(getRipwalkCacheKey(options2));
      }
      walk(ctx, options2) {
        const cacheKey2 = getRipwalkCacheKey(options2);
        let abortResolved = false;
        let didTimeoutResolved = false;
        let resolveDidTimeout;
        const didTimeout = new Promise(resolve31 => {
          resolveDidTimeout = resolve31;
        });
        const resolveDidTimeoutOnce = value => {
          if (didTimeoutResolved) {
            return;
          }
          didTimeoutResolved = true;
          resolveDidTimeout(value);
        };
        const streamLines = async function* () {
          const cachedEntry = this.cache.get(cacheKey2);
          if (cachedEntry !== void 0) {
            const env_1 = {
              stack: [],
              error: void 0,
              hasError: false
            };
            try {
              const abortListener = __addDisposableResource25(env_1, listenForAbort(ctx.signal), false);
              const cachedResult = await Promise.race([cachedEntry.linesPromise.then(lines2 => ({
                type: "lines",
                lines: lines2
              }), error3 => ({
                type: "error",
                error: error3
              })), abortListener.aborted.then(() => ({
                type: "aborted"
              }))]);
              if (cachedResult.type === "aborted") {
                abortResolved = true;
                resolveDidTimeoutOnce(true);
                return;
              }
              if (cachedResult.type === "lines") {
                resolveDidTimeoutOnce(false);
                yield* cachedResult.lines;
                return;
              }
              if (this.cache.get(cacheKey2) === cachedEntry) {
                this.cache.delete(cacheKey2);
              }
            } catch (e_1) {
              env_1.error = e_1;
              env_1.hasError = true;
            } finally {
              __disposeResources25(env_1);
            }
          }
          let resolveCachedLines;
          let rejectCachedLines;
          const newEntry = {
            linesPromise: new Promise((resolve31, reject2) => {
              resolveCachedLines = resolve31;
              rejectCachedLines = reject2;
            })
          };
          newEntry.linesPromise.catch(() => {});
          this.cache.set(cacheKey2, newEntry);
          const collectedLines = [];
          let shouldCacheCollectedLines = false;
          let cacheFailureReason;
          try {
            const innerWalk = ripwalk(ctx, options2);
            for await (const line of innerWalk.lines) {
              collectedLines.push(line);
              yield line;
            }
            if (await innerWalk.didTimeout) {
              abortResolved = true;
              cacheFailureReason = new Error("Ripwalk aborted before cacheable result was available");
              resolveDidTimeoutOnce(true);
              return;
            }
            shouldCacheCollectedLines = true;
          } catch (error3) {
            cacheFailureReason = error3;
            throw error3;
          } finally {
            if (shouldCacheCollectedLines) {
              resolveCachedLines?.(collectedLines);
            } else {
              if (this.cache.get(cacheKey2) === newEntry) {
                this.cache.delete(cacheKey2);
              }
              rejectCachedLines?.(cacheFailureReason ?? new Error("Ripwalk terminated before cacheable result was available"));
            }
            if (!abortResolved) {
              resolveDidTimeoutOnce(false);
            }
          }
        }.bind(this);
        return {
          lines: streamLines(),
          didTimeout
        };
      }
    };
  }
});
async function findGitRoot(ctx, gitExecutor, startPath) {
  try {
    const result = await gitExecutor.exec(ctx, startPath, ["rev-parse", "--show-toplevel"], {
      caller: "findGitRoot"
    });
    return result.stdout.trim();
  } catch {
    return null;
  }
}
async function getGitRemoteUrl(ctx, gitExecutor, gitRoot) {
  try {
    const result = await gitExecutor.exec(ctx, gitRoot, ["config", "--get", "remote.origin.url"], {
      caller: "getGitRemoteUrl"
    });
    return result.stdout.trim();
  } catch {
    return void 0;
  }
}
function sanitizeGitRemoteUrl(remoteUrl) {
  const trimmedRemoteUrl = remoteUrl.trim();
  if (trimmedRemoteUrl === "") {
    return trimmedRemoteUrl;
  }
  try {
    const parsedRemoteUrl = new URL(trimmedRemoteUrl);
    parsedRemoteUrl.username = "";
    parsedRemoteUrl.password = "";
    return parsedRemoteUrl.toString();
  } catch {
    return trimmedRemoteUrl;
  }
}
function toHostPath(rawUrl) {
  let url2 = rawUrl.trim();
  if (url2.startsWith("git@")) {
    url2 = `https://${url2.slice("git@".length).replace(":", "/")}`;
  }
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(url2) && !/^https?:\/\//i.test(url2)) {
    url2 = url2.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://");
  }
  if (!/^https?:\/\//i.test(url2)) {
    url2 = `https://${url2}`;
  }
  try {
    const parsed = new URL(url2);
    const pathname = parsed.pathname.replace(/\/+$/, "").replace(/\.git$/i, "").replace(/\/+$/, "");
    return parsed.hostname + pathname;
  } catch {
    url2 = url2.replace(/^https?:\/\//i, "");
    url2 = url2.replace(/[?#].*$/, "");
    url2 = url2.replace(/\/+$/, "");
    url2 = url2.replace(/\.git$/i, "");
    url2 = url2.replace(/\/+$/, "");
    return url2;
  }
}
function getProtectedFolderExcludeGlobs(root, environment) {
  return getProtectedFoldersUnder(root, environment).map(folder => `/${import_node_path24.posix.relative(root, folder)}`);
}
var import_node_path24, DEFAULT_GLOB_IGNORE_DIRS;
var init_common8 = __esm({
  "../local-exec/dist/services/common.js"() {
    "use strict";

    import_node_path24 = require("node:path");
    init_dist3();
    init_dist3();
    DEFAULT_GLOB_IGNORE_DIRS = ["**/node_modules/**", "**/.git/**", "**/.turbo/**", "**/.next/**", "**/.cache/**", "**/.pnpm/**", "**/.yarn/**", "**/dist/**", "**/build/**", "**/out/**", "**/target/**", "**/.vscode/**", "**/.idea/**", "**/venv/**", "**/__pycache__/**", "**/logs/**", "**/tmp/**", "**/temp/**"];
  }
});
function makeResolvedIgnorePath(path57) {
  return path57;
}
function unsafeMintResolvedIgnorePath(path57) {
  return path57;
}
async function resolvePathForIgnoreService(absolutePath) {
  if (!(0, import_node_path25.isAbsolute)(absolutePath)) {
    return null;
  }
  const resolved = await resolveRealPathStrict(absolutePath);
  if (resolved === null) return null;
  return makeResolvedIgnorePath(resolved);
}
async function resolveShellSandboxIgnoreMapping(ignoreService) {
  return ignoreService.getShellSandboxIgnoreMapping ? ignoreService.getShellSandboxIgnoreMapping() : ignoreService.getCursorIgnoreMapping();
}
var import_promises13, import_node_os12, import_node_path25, import_ignore2, import_picomatch, IGNORE_FILE_NAMES, LazyIgnoreService, maxConcurrentSearches, LocalIgnoreService;