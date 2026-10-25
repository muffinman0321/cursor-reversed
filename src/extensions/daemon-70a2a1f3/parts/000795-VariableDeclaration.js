var init_agent_store_conflict_drain_accessor = __esm({
  "../local-exec/dist/agent-store-conflict-drain-accessor.js"() {
    "use strict";

    init_dist8();
    init_esm17();
  }
});
var init_agent_store_conflict_journal = __esm({
  "../local-exec/dist/agent-store-conflict-journal.js"() {
    "use strict";

    init_dist8();
    init_dist8();
  }
});
function filterElectronEnv(env) {
  const sourceEnv = env || process.env;
  const {
    ELECTRON_RUN_AS_NODE,
    ...filteredEnv
  } = sourceEnv;
  return filteredEnv;
}
function scrubSocketEnvVars(env) {
  const result = {
    ...env
  };
  for (const key of SOCKET_ENV_VARS_TO_SCRUB) {
    delete result[key];
  }
  return result;
}
var SOCKET_ENV_VARS_TO_SCRUB;
var init_env_filter = __esm({
  "../shell-exec/dist/runtime-env/env-filter.js"() {
    "use strict";

    SOCKET_ENV_VARS_TO_SCRUB = ["SSH_AUTH_SOCK", "DBUS_SESSION_BUS_ADDRESS", "XDG_RUNTIME_DIR", "WAYLAND_DISPLAY"];
  }
});
function createIgnoreMapping(patterns, baseDir) {
  if (!patterns || patterns.length === 0) {
    return {};
  }
  const validPatterns = patterns.map(pattern => pattern.trim()).filter(pattern => pattern !== "" && !pattern.startsWith("#"));
  if (validPatterns.length === 0) {
    return {};
  }
  return {
    [baseDir]: validPatterns
  };
}
var init_ignore_mapping = __esm({
  "../shell-exec/dist/runtime-env/ignore-mapping.js"() {
    "use strict";
  }
});
function acquireEventLoopPressureTracker() {
  acquireCount++;
  if (sharedEventLoopPressureTracker === void 0) {
    sharedEventLoopPressureTracker = new EventLoopPressureTracker();
  }
  const tracker = sharedEventLoopPressureTracker;
  let disposed = false;
  return {
    isUnderPressure: () => tracker.isUnderPressure(),
    formatSuppressionSection: () => tracker.formatSuppressionSection(),
    dispose: () => {
      if (disposed) {
        return;
      }
      disposed = true;
      acquireCount--;
      if (acquireCount === 0 && sharedEventLoopPressureTracker !== void 0) {
        sharedEventLoopPressureTracker.dispose();
        sharedEventLoopPressureTracker = void 0;
      }
    }
  };
}
var import_node_perf_hooks3, EventLoopPressureThresholdDefault, EventLoopPressureTrackerDefault, EMPTY_SNAPSHOT, defaultEventLoopPressureTrackerDeps, sharedEventLoopPressureTracker, acquireCount, EventLoopPressureTracker;
var init_event_loop_pressure = __esm({
  "../shell-exec/dist/runtime-env/event-loop-pressure.js"() {
    "use strict";

    import_node_perf_hooks3 = require("node:perf_hooks");
    (function (EventLoopPressureThresholdDefault2) {
      EventLoopPressureThresholdDefault2[EventLoopPressureThresholdDefault2["EventLoopDelayP95Ms"] = 50] = "EventLoopDelayP95Ms";
      EventLoopPressureThresholdDefault2[EventLoopPressureThresholdDefault2["EventLoopUtilization"] = .7] = "EventLoopUtilization";
    })(EventLoopPressureThresholdDefault || (EventLoopPressureThresholdDefault = {}));
    (function (EventLoopPressureTrackerDefault2) {
      EventLoopPressureTrackerDefault2[EventLoopPressureTrackerDefault2["SampleIntervalMs"] = 250] = "SampleIntervalMs";
      EventLoopPressureTrackerDefault2[EventLoopPressureTrackerDefault2["EventLoopResolutionMs"] = 20] = "EventLoopResolutionMs";
    })(EventLoopPressureTrackerDefault || (EventLoopPressureTrackerDefault = {}));
    EMPTY_SNAPSHOT = {
      eventLoopDelayP95Ms: 0,
      eventLoopUtilization: 0
    };
    defaultEventLoopPressureTrackerDeps = {
      monitorEventLoopDelay: import_node_perf_hooks3.monitorEventLoopDelay,
      eventLoopUtilization: () => import_node_perf_hooks3.performance.eventLoopUtilization(),
      now: () => Date.now()
    };
    acquireCount = 0;
    EventLoopPressureTracker = class {
      deps;
      eventLoopMonitor;
      sampleTimer;
      lastEventLoopUtilization;
      latestSnapshot = EMPTY_SNAPSHOT;
      constructor(deps = defaultEventLoopPressureTrackerDeps) {
        this.deps = deps;
        this.lastEventLoopUtilization = this.deps.eventLoopUtilization();
        this.eventLoopMonitor = this.deps.monitorEventLoopDelay({
          resolution: EventLoopPressureTrackerDefault.EventLoopResolutionMs
        });
        this.lastEventLoopUtilization = this.deps.eventLoopUtilization();
        this.eventLoopMonitor.enable();
        this.sample();
        this.sampleTimer = setInterval(() => {
          this.sample();
        }, EventLoopPressureTrackerDefault.SampleIntervalMs);
        this.sampleTimer.unref?.();
      }
      dispose() {
        if (this.sampleTimer === void 0) {
          return;
        }
        clearInterval(this.sampleTimer);
        this.sampleTimer = void 0;
        this.eventLoopMonitor.disable();
        this.latestSnapshot = EMPTY_SNAPSHOT;
        this.lastEventLoopUtilization = this.deps.eventLoopUtilization();
      }
      isUnderPressure() {
        return this.latestSnapshot.eventLoopDelayP95Ms >= EventLoopPressureThresholdDefault.EventLoopDelayP95Ms || this.latestSnapshot.eventLoopUtilization >= EventLoopPressureThresholdDefault.EventLoopUtilization;
      }
      formatSuppressionSection() {
        const snapshot = this.latestSnapshot;
        const metrics = [`event loop delay p95 ${snapshot.eventLoopDelayP95Ms.toFixed(1)}ms (threshold ${EventLoopPressureThresholdDefault.EventLoopDelayP95Ms}ms)`, `event loop utilization ${(snapshot.eventLoopUtilization * 100).toFixed(1)}% (threshold ${(EventLoopPressureThresholdDefault.EventLoopUtilization * 100).toFixed(1)}%)`].join(", ");
        const pressureReasons = this.getPressureTriggerReasons(snapshot);
        const pressureState = pressureReasons.length > 0 ? `event loop under pressure (${pressureReasons.join(", ")})` : "event loop not under pressure";
        return `event loop pressure gate enabled; ${pressureState}; event loop metrics: ${metrics}`;
      }
      getPressureTriggerReasons(snapshot) {
        const reasons = [];
        if (snapshot.eventLoopDelayP95Ms >= EventLoopPressureThresholdDefault.EventLoopDelayP95Ms) {
          reasons.push(`event loop delay p95 ${snapshot.eventLoopDelayP95Ms.toFixed(1)}ms >= ${EventLoopPressureThresholdDefault.EventLoopDelayP95Ms}ms`);
        }
        if (snapshot.eventLoopUtilization >= EventLoopPressureThresholdDefault.EventLoopUtilization) {
          reasons.push(`event loop utilization ${(snapshot.eventLoopUtilization * 100).toFixed(1)}% >= ${(EventLoopPressureThresholdDefault.EventLoopUtilization * 100).toFixed(1)}%`);
        }
        return reasons;
      }
      sample() {
        const sampledAtMs = this.deps.now();
        if (!Number.isFinite(sampledAtMs)) {
          this.latestSnapshot = EMPTY_SNAPSHOT;
          return;
        }
        this.latestSnapshot = {
          eventLoopDelayP95Ms: this.computeEventLoopDelayP95Ms(),
          eventLoopUtilization: this.computeEventLoopUtilization()
        };
      }
      computeEventLoopDelayP95Ms() {
        const rawP95Ns = this.eventLoopMonitor.percentile(95);
        this.eventLoopMonitor.reset();
        if (!Number.isFinite(rawP95Ns)) {
          return 0;
        }
        const p95Ms = rawP95Ns / 1e6;
        return Math.max(0, p95Ms - EventLoopPressureTrackerDefault.EventLoopResolutionMs);
      }
      computeEventLoopUtilization() {
        const currentEventLoopUtilization = this.deps.eventLoopUtilization();
        const active = currentEventLoopUtilization.active - this.lastEventLoopUtilization.active;
        const idle = currentEventLoopUtilization.idle - this.lastEventLoopUtilization.idle;
        const total = active + idle;
        this.lastEventLoopUtilization = currentEventLoopUtilization;
        if (total <= 0 || !Number.isFinite(total)) {
          return 0;
        }
        return active / total;
      }
    };
  }
});
function formatSuppressionReason(args) {
  const volumeReasons = [`output volume ${args.charsInWindow} chars in window >= min ${args.minChars}`, `output rate ${Math.round(args.charsPerSecond)} chars/s >= threshold ${args.triggeredThresholdCharsPerSecond} chars/s`];
  const volumeSection = `volume thresholds met (${volumeReasons.join("; ")})`;
  const eventLoopSection = args.suppressWithoutPressure ? "event loop pressure gate bypassed due to extreme output rate" : args.eventLoopPressureTracker.formatSuppressionSection();
  return `${volumeSection}; ${eventLoopSection}`;
}
var SHELL_OUTPUT_SUPPRESSION_DEFAULTS, BUCKET_MS, SHELL_OUTPUT_SUPPRESSED_NOTICE, OutputSuppressionController;
var init_output_suppression = __esm({
  "../shell-exec/dist/runtime-env/output-suppression.js"() {
    "use strict";

    init_event_loop_pressure();
    SHELL_OUTPUT_SUPPRESSION_DEFAULTS = {
      windowMs: 6e4,
      minimumThresholdCharsPerSecond: 64 * 1024,
      thresholdCharsPerSecondWithoutPressure: 2 * 1024 * 1024,
      minChars: 256 * 1024
    };
    BUCKET_MS = 1e3;
    SHELL_OUTPUT_SUPPRESSED_NOTICE = "\n[This shell is producing too much output to stream. The command will still run.]\n";
    OutputSuppressionController = class {
      bucketChars;
      bucketStarts;
      totalChars = 0;
      outputSuppressed = false;
      noticeSent = false;
      windowMs;
      minimumThresholdCharsPerSecond;
      thresholdCharsPerSecondWithoutPressure;
      minChars;
      eventLoopPressureTracker;
      disposed = false;
      constructor(options2) {
        this.windowMs = options2?.windowMs ?? SHELL_OUTPUT_SUPPRESSION_DEFAULTS.windowMs;
        this.minimumThresholdCharsPerSecond = options2?.minimumThresholdCharsPerSecond ?? SHELL_OUTPUT_SUPPRESSION_DEFAULTS.minimumThresholdCharsPerSecond;
        this.thresholdCharsPerSecondWithoutPressure = options2?.thresholdCharsPerSecondWithoutPressure ?? SHELL_OUTPUT_SUPPRESSION_DEFAULTS.thresholdCharsPerSecondWithoutPressure;
        this.minChars = options2?.minChars ?? SHELL_OUTPUT_SUPPRESSION_DEFAULTS.minChars;
        this.eventLoopPressureTracker = options2?.eventLoopPressureTracker;
        const bucketCount = Math.ceil(this.windowMs / BUCKET_MS) + 1;
        this.bucketChars = new Uint32Array(bucketCount);
        this.bucketStarts = new Float64Array(bucketCount);
      }
      record(byteLength2, now2 = Date.now()) {
        if (this.disposed) {
          return {
            shouldForward: !this.outputSuppressed,
            noticeJustTriggered: false,
            charsPerSecond: 0,
            thresholdCharsPerSecond: this.minimumThresholdCharsPerSecond
          };
        }
        this.recordChars(byteLength2, now2);
        const eventLoopUnderPressure = this.getEventLoopPressureTracker().isUnderPressure();
        const charsInWindow = this.getCharsInWindow(now2);
        const charsPerSecond = this.getAverageCharsPerSecond(now2);
        const peakBucketCharsPerSecond = this.getPeakBucketCharsPerSecond(now2);
        const withoutPressureRate = Math.max(charsPerSecond, peakBucketCharsPerSecond);
        const meetsMinVolume = charsInWindow >= this.minChars;
        const suppressWithoutPressure = meetsMinVolume && withoutPressureRate >= this.thresholdCharsPerSecondWithoutPressure;
        const suppressWithPressure = meetsMinVolume && eventLoopUnderPressure && charsPerSecond >= this.minimumThresholdCharsPerSecond;
        const triggeredThresholdCharsPerSecond = suppressWithoutPressure ? this.thresholdCharsPerSecondWithoutPressure : eventLoopUnderPressure ? this.minimumThresholdCharsPerSecond : this.thresholdCharsPerSecondWithoutPressure;
        const reportedCharsPerSecond = suppressWithoutPressure ? withoutPressureRate : charsPerSecond;
        if (!this.outputSuppressed && (suppressWithoutPressure || suppressWithPressure)) {
          this.outputSuppressed = true;
        }
        const noticeJustTriggered = this.outputSuppressed && !this.noticeSent;
        if (noticeJustTriggered) {
          this.noticeSent = true;
          console.warn("[OutputSuppressionController] Suppressing shell output:", formatSuppressionReason({
            charsInWindow,
            charsPerSecond: reportedCharsPerSecond,
            minChars: this.minChars,
            triggeredThresholdCharsPerSecond,
            suppressWithoutPressure,
            eventLoopPressureTracker: this.getEventLoopPressureTracker()
          }));
        }
        return {
          shouldForward: !this.outputSuppressed,
          noticeJustTriggered,
          charsPerSecond: reportedCharsPerSecond,
          thresholdCharsPerSecond: triggeredThresholdCharsPerSecond
        };
      }
      reset() {
        if (this.disposed) {
          return;
        }
        this.bucketChars.fill(0);
        this.bucketStarts.fill(0);
        this.totalChars = 0;
        this.outputSuppressed = false;
        this.noticeSent = false;
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        this.eventLoopPressureTracker?.dispose();
        this.eventLoopPressureTracker = void 0;
      }
      getEventLoopPressureTracker() {
        if (this.eventLoopPressureTracker === void 0) {
          this.eventLoopPressureTracker = acquireEventLoopPressureTracker();
        }
        return this.eventLoopPressureTracker;
      }
      recordChars(chars, now2) {
        this.prune(now2);
        if (chars <= 0) return;
        const bucketStart = Math.floor(now2 / BUCKET_MS) * BUCKET_MS;
        const bucketIndex = Math.floor(bucketStart / BUCKET_MS) % this.bucketChars.length;
        if (this.bucketStarts[bucketIndex] !== bucketStart) {
          this.totalChars -= this.bucketChars[bucketIndex];
          this.bucketStarts[bucketIndex] = bucketStart;
          this.bucketChars[bucketIndex] = 0;
        }
        this.bucketChars[bucketIndex] += chars;
        this.totalChars += chars;
      }
      getAverageCharsPerSecond(now2) {
        this.prune(now2);
        if (this.totalChars === 0) return 0;
        const cutoff = now2 - this.windowMs;
        let oldestBucketStart = now2;
        for (let i = 0; i < this.bucketStarts.length; i++) {
          if (this.bucketChars[i] > 0 && this.bucketStarts[i] >= cutoff) {
            oldestBucketStart = Math.min(oldestBucketStart, this.bucketStarts[i]);
          }
        }
        const elapsedMs2 = Math.max(BUCKET_MS, Math.min(this.windowMs, now2 - oldestBucketStart + BUCKET_MS));
        return this.totalChars / (elapsedMs2 / 1e3);
      }
      getPeakBucketCharsPerSecond(now2) {
        this.prune(now2);
        const cutoff = now2 - this.windowMs;
        let peak = 0;
        for (let i = 0; i < this.bucketChars.length; i++) {
          if (this.bucketStarts[i] >= cutoff) {
            peak = Math.max(peak, this.bucketChars[i]);
          }
        }
        return peak / (BUCKET_MS / 1e3);
      }
      getCharsInWindow(now2) {
        this.prune(now2);
        return this.totalChars;
      }
      prune(now2) {
        const cutoff = now2 - this.windowMs;
        for (let i = 0; i < this.bucketStarts.length; i++) {
          if (this.bucketStarts[i] !== 0 && this.bucketStarts[i] < cutoff) {
            this.totalChars -= this.bucketChars[i];
            this.bucketStarts[i] = 0;
            this.bucketChars[i] = 0;
          }
        }
      }
    };
  }
});
function resolveRipgrepFromPath() {
  const resolved = findActualExecutable("rg", []).cmd;
  return resolved !== "rg" ? resolved : void 0;
}
function configureRipgrepPath(path57) {
  if (!path57) {
    throw new Error("configureRipgrepPath: path must not be empty");
  }
  configuredPath = path57;
}
function findPathEnvKey(env) {
  const pathKeys = Object.keys(env).filter(key => key.toLowerCase() === "path");
  if (pathKeys.length === 0) {
    return void 0;
  }
  if (process.platform === "win32") {
    return pathKeys.find(key => key === "Path") ?? pathKeys[0];
  }
  return pathKeys.find(key => key === "PATH") ?? pathKeys[0];
}
function getPathEnvValue(env) {
  const pathKey = findPathEnvKey(env);
  return pathKey !== void 0 ? env[pathKey] ?? "" : "";
}
function setPathEnvValue(env, pathValue) {
  const pathKey = findPathEnvKey(env) ?? (process.platform === "win32" ? "Path" : "PATH");
  const result = {
    ...env
  };
  for (const key of Object.keys(result)) {
    if (key !== pathKey && key.toLowerCase() === "path") {
      delete result[key];
    }
  }
  result[pathKey] = pathValue;
  return result;
}
function prependExecutableDirToPath(env, executablePath) {
  const executableDir = (0, import_node_path18.dirname)(executablePath);
  if (!executableDir || executableDir === ".") {
    return env;
  }
  const currentPathEntries = getPathEnvValue(env).split(import_node_path18.delimiter).filter(Boolean);
  const newPathValue = [executableDir, ...currentPathEntries.filter(entry => entry !== executableDir)].join(import_node_path18.delimiter);
  return setPathEnvValue(env, newPathValue);
}
function withConfiguredRipgrepEnv(env) {
  if (!configuredPath || !(0, import_node_path18.isAbsolute)(configuredPath)) {
    return env;
  }
  return {
    ...prependExecutableDirToPath(env, configuredPath),
    CURSOR_RIPGREP_PATH: configuredPath
  };
}
function getRipgrepBinaryPath() {
  if (!configuredPath) {
    throw new Error("Ripgrep path not configured. Call configureRipgrepPath() at startup.");
  }
  return configuredPath;
}
function isRipgrepConfigured() {
  return configuredPath !== void 0;
}
var import_node_path18, configuredPath;
var init_ripgrep = __esm({
  "../shell-exec/dist/runtime-env/ripgrep.js"() {
    "use strict";

    import_node_path18 = require("node:path");
    init_dist3();
  }
});
function shouldEnableSudoAskpass(env) {
  if (isWindows3) {
    return false;
  }
  return !!env?.SUDO_ASKPASS;
}
function getSudoAliasInjection(env) {
  return shouldEnableSudoAskpass(env) ? `${SUDO_ALIAS}; ` : "";
}
function transformSudoCommand(command) {
  const result = [];
  let i = 0;
  while (i < command.length) {
    const isCommandStart = i === 0 || command.slice(Math.max(0, i - 2), i) === "&&" || command.slice(Math.max(0, i - 2), i) === "||" || command[i - 1] === "|" || command[i - 1] === ";";
    const lookbackStart = Math.max(0, i - 10);
    const lookback = command.slice(lookbackStart, i);
    const isAfterOperator = /(?:&&|\|\||[|;])\s*$/.test(lookback) || i === 0 && /^\s*$/.test(lookback);
    if ((isCommandStart || isAfterOperator) && command.slice(i, i + 4) === "sudo") {
      const afterSudo = i + 4;
      if (afterSudo >= command.length || /\s/.test(command[afterSudo])) {
        let j2 = afterSudo;
        while (j2 < command.length && /\s/.test(command[j2])) {
          j2++;
        }
        let hasAFlag = false;
        if (j2 < command.length && command[j2] === "-") {
          let flagEnd = j2 + 1;
          while (flagEnd < command.length && /[^\s]/.test(command[flagEnd])) {
            flagEnd++;
          }
          const flag = command.slice(j2, flagEnd);
          hasAFlag = /^-[a-zA-Z]*A[a-zA-Z]*$/.test(flag);
        }
        if (hasAFlag) {
          result.push("sudo");
          i = afterSudo;
        } else {
          result.push("sudo -A");
          i = afterSudo;
        }
        continue;
      }
    }
    result.push(command[i]);
    i++;
  }
  return result.join("");
}
var isWindows3, SUDO_ALIAS;
var init_sudo = __esm({
  "../shell-exec/dist/runtime-env/sudo.js"() {
    "use strict";

    isWindows3 = process.platform === "win32";
    SUDO_ALIAS = "alias sudo='sudo -A'";
  }
});
var init_runtime_env = __esm({
  "../shell-exec/dist/runtime-env/index.js"() {
    "use strict";

    init_env_filter();
    init_ignore_mapping();
    init_output_suppression();
    init_ripgrep();
    init_sudo();
  }
});
function generateSessionId() {
  return (0, import_node_crypto10.randomBytes)(16).toString("hex");
}
function getSessionId() {
  if (!cachedSessionId) {
    cachedSessionId = generateSessionId();
  }
  return cachedSessionId;
}
function isPrivateOwnedDirectory(path57, uid) {
  const stat25 = (0, import_node_fs14.lstatSync)(path57);
  return stat25.isDirectory() && stat25.uid === uid && (stat25.mode & 18) === 0;
}
function mkdirIfMissing(path57) {
  try {
    (0, import_node_fs14.mkdirSync)(path57, {
      mode: 448
    });
  } catch (error3) {
    if (error3.code !== "EEXIST") {
      throw error3;
    }
  }
}
function ensureSandboxProjectDir(workspaceRoot) {
  return resolveSandboxProjectDir(workspaceRoot, {
    create: true
  });
}
function getSandboxProjectDir(workspaceRoot) {
  return resolveSandboxProjectDir(workspaceRoot, {
    create: false
  });
}
function resolveSandboxProjectDir(workspaceRoot, {
  create
}) {
  const uid = process.getuid?.();
  if (uid === void 0) {
    return void 0;
  }
  const dir = (0, import_node_path19.join)((0, import_node_os8.tmpdir)(), `cursor-sandbox-${slugifyPath((0, import_node_path19.resolve)(workspaceRoot))}`);
  try {
    for (const level of [dir, (0, import_node_path19.join)(dir, "tmp")]) {
      if (create) {
        mkdirIfMissing(level);
      }
      if (!isPrivateOwnedDirectory(level, uid)) {
        return void 0;
      }
    }
    return dir;
  } catch {
    return void 0;
  }
}
function getSandboxProjectTempEnv(projectDir) {
  const dir = (0, import_node_path19.join)(projectDir, "tmp");
  return {
    TMPDIR: dir,
    TMP: dir,
    TEMP: dir,
    TMPPREFIX: (0, import_node_path19.join)(dir, "sh-")
  };
}
function getSandboxCacheEnv(cacheRoot = (0, import_node_path19.join)((0, import_node_os8.tmpdir)(), SANDBOX_CACHE_DIR, getSessionId())) {
  return {
    NPM_CONFIG_CACHE: (0, import_node_path19.join)(cacheRoot, "npm"),
    PNPM_STORE_PATH: (0, import_node_path19.join)(cacheRoot, "pnpm-store"),
    GOCACHE: (0, import_node_path19.join)(cacheRoot, "go-build"),
    GOMODCACHE: (0, import_node_path19.join)(cacheRoot, "go-mod"),
    CARGO_TARGET_DIR: (0, import_node_path19.join)(cacheRoot, "cargo-target"),
    PIP_CACHE_DIR: (0, import_node_path19.join)(cacheRoot, "pip"),
    UV_CACHE_DIR: (0, import_node_path19.join)(cacheRoot, "uv"),
    BUN_INSTALL_CACHE_DIR: (0, import_node_path19.join)(cacheRoot, "bun"),
    YARN_CACHE_FOLDER: (0, import_node_path19.join)(cacheRoot, "yarn"),
    npm_config_devdir: (0, import_node_path19.join)(cacheRoot, "node-gyp"),
    PLAYWRIGHT_BROWSERS_PATH: (0, import_node_path19.join)(cacheRoot, "playwright"),
    PUPPETEER_CACHE_DIR: (0, import_node_path19.join)(cacheRoot, "puppeteer"),
    TURBO_CACHE_DIR: (0, import_node_path19.join)(cacheRoot, "turbo"),
    GRADLE_USER_HOME: (0, import_node_path19.join)(cacheRoot, "gradle"),
    CONDA_PKGS_DIRS: (0, import_node_path19.join)(cacheRoot, "conda"),
    POETRY_CACHE_DIR: (0, import_node_path19.join)(cacheRoot, "poetry"),
    GEM_SPEC_CACHE: (0, import_node_path19.join)(cacheRoot, "gem-specs"),
    BUNDLE_PATH: (0, import_node_path19.join)(cacheRoot, "bundle"),
    COMPOSER_HOME: (0, import_node_path19.join)(cacheRoot, "composer"),
    HOMEBREW_CACHE: (0, import_node_path19.join)(cacheRoot, "homebrew"),
    CYPRESS_CACHE_FOLDER: (0, import_node_path19.join)(cacheRoot, "cypress"),
    NX_CACHE_DIRECTORY: (0, import_node_path19.join)(cacheRoot, "nx"),
    NUGET_PACKAGES: (0, import_node_path19.join)(cacheRoot, "nuget"),
    CCACHE_DIR: (0, import_node_path19.join)(cacheRoot, "ccache"),
    CP_HOME_DIR: (0, import_node_path19.join)(cacheRoot, "cocoapods")
  };
}
var import_node_crypto10, import_node_fs14, import_node_os8, import_node_path19, SANDBOX_CACHE_DIR, cachedSessionId, SANDBOX_TEMP_RESTORE_EVAL;
var init_cache_env = __esm({
  "../shell-exec/dist/sandbox/cache-env.js"() {
    "use strict";

    import_node_crypto10 = require("node:crypto");
    import_node_fs14 = require("node:fs");
    import_node_os8 = require("node:os");
    import_node_path19 = require("node:path");
    init_dist3();
    SANDBOX_CACHE_DIR = "cursor-sandbox-cache";
    SANDBOX_TEMP_RESTORE_EVAL = `builtin eval "\${__CURSOR_SANDBOX_TEMP_RESTORE:-}" 2>/dev/null; `;
  }
});
var require_ignore = __commonJS({
  "../../node_modules/.pnpm/ignore@7.0.5/node_modules/ignore/index.js"(exports2, module2) {
    function makeArray(subject) {
      return Array.isArray(subject) ? subject : [subject];
    }
    var UNDEFINED = void 0;
    var EMPTY = "";
    var SPACE2 = " ";
    var ESCAPE = "\\";
    var REGEX_TEST_BLANK_LINE = /^\s+$/;
    var REGEX_INVALID_TRAILING_BACKSLASH = /(?:[^\\]|^)\\$/;
    var REGEX_REPLACE_LEADING_EXCAPED_EXCLAMATION = /^\\!/;
    var REGEX_REPLACE_LEADING_EXCAPED_HASH = /^\\#/;
    var REGEX_SPLITALL_CRLF = /\r?\n/g;
    var REGEX_TEST_INVALID_PATH = /^\.{0,2}\/|^\.{1,2}$/;
    var REGEX_TEST_TRAILING_SLASH = /\/$/;
    var SLASH = "/";
    var TMP_KEY_IGNORE = "node-ignore";
    if (typeof Symbol !== "undefined") {
      TMP_KEY_IGNORE = Symbol.for("node-ignore");
    }
    var KEY_IGNORE = TMP_KEY_IGNORE;
    var define2 = (object4, key, value) => {
      Object.defineProperty(object4, key, {
        value
      });
      return value;
    };
    var REGEX_REGEXP_RANGE = /([0-z])-([0-z])/g;
    var RETURN_FALSE = () => false;
    var sanitizeRange = range2 => range2.replace(REGEX_REGEXP_RANGE, (match2, from2, to3) => from2.charCodeAt(0) <= to3.charCodeAt(0) ? match2 : EMPTY);
    var cleanRangeBackSlash = slashes => {
      const {
        length
      } = slashes;
      return slashes.slice(0, length - length % 2);
    };
    var REPLACERS = [[/^\uFEFF/, () => EMPTY], [/((?:\\\\)*?)(\\?\s+)$/, (_2, m1, m2) => m1 + (m2.indexOf("\\") === 0 ? SPACE2 : EMPTY)], [/(\\+?)\s/g, (_2, m1) => {
      const {
        length
      } = m1;
      return m1.slice(0, length - length % 2) + SPACE2;
    }], [/[\\$.|*+(){^]/g, match2 => `\\${match2}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function startingReplacer() {
      return !/\/(?!$)/.test(this) ? "(?:^|\\/)" : "^";
    }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (_2, index, str3) => index + 6 < str3.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (_2, p1, p2) => {
      const unescaped = p2.replace(/\\\*/g, "[^\\/]*");
      return p1 + unescaped;
    }], [/\\\\\\(?=[$.|*+(){^])/g, () => ESCAPE], [/\\\\/g, () => ESCAPE], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (match2, leadEscape, range2, endEscape, close) => leadEscape === ESCAPE ? `\\[${range2}${cleanRangeBackSlash(endEscape)}${close}` : close === "]" ? endEscape.length % 2 === 0 ? `[${sanitizeRange(range2)}${endEscape}]` : "[]" : "[]"], [/(?:[^*])$/, match2 => /\/$/.test(match2) ? `${match2}$` : `${match2}(?=$|\\/$)`]];
    var REGEX_REPLACE_TRAILING_WILDCARD = /(^|\\\/)?\\\*$/;
    var MODE_IGNORE = "regex";
    var MODE_CHECK_IGNORE = "checkRegex";
    var UNDERSCORE = "_";
    var TRAILING_WILD_CARD_REPLACERS = {
      [MODE_IGNORE](_2, p1) {
        const prefix = p1 ? `${p1}[^/]+` : "[^/]*";
        return `${prefix}(?=$|\\/$)`;
      },
      [MODE_CHECK_IGNORE](_2, p1) {
        const prefix = p1 ? `${p1}[^/]*` : "[^/]*";
        return `${prefix}(?=$|\\/$)`;
      }
    };
    var makeRegexPrefix = pattern => REPLACERS.reduce((prev, [matcher, replacer]) => prev.replace(matcher, replacer.bind(pattern)), pattern);
    var isString3 = subject => typeof subject === "string";
    var checkPattern = pattern => pattern && isString3(pattern) && !REGEX_TEST_BLANK_LINE.test(pattern) && !REGEX_INVALID_TRAILING_BACKSLASH.test(pattern) && pattern.indexOf("#") !== 0;
    var splitPattern = pattern => pattern.split(REGEX_SPLITALL_CRLF).filter(Boolean);
    var IgnoreRule = class {
      constructor(pattern, mark, body, ignoreCase, negative, prefix) {
        this.pattern = pattern;
        this.mark = mark;
        this.negative = negative;
        define2(this, "body", body);
        define2(this, "ignoreCase", ignoreCase);
        define2(this, "regexPrefix", prefix);
      }
      get regex() {
        const key = UNDERSCORE + MODE_IGNORE;
        if (this[key]) {
          return this[key];
        }
        return this._make(MODE_IGNORE, key);
      }
      get checkRegex() {
        const key = UNDERSCORE + MODE_CHECK_IGNORE;
        if (this[key]) {
          return this[key];
        }
        return this._make(MODE_CHECK_IGNORE, key);
      }
      _make(mode, key) {
        const str3 = this.regexPrefix.replace(REGEX_REPLACE_TRAILING_WILDCARD, TRAILING_WILD_CARD_REPLACERS[mode]);
        const regex = this.ignoreCase ? new RegExp(str3, "i") : new RegExp(str3);
        return define2(this, key, regex);
      }
    };
    var createRule = ({
      pattern,
      mark
    }, ignoreCase) => {
      let negative = false;
      let body = pattern;
      if (body.indexOf("!") === 0) {
        negative = true;
        body = body.substr(1);
      }
      body = body.replace(REGEX_REPLACE_LEADING_EXCAPED_EXCLAMATION, "!").replace(REGEX_REPLACE_LEADING_EXCAPED_HASH, "#");
      const regexPrefix = makeRegexPrefix(body);
      return new IgnoreRule(pattern, mark, body, ignoreCase, negative, regexPrefix);
    };
    var RuleManager = class {
      constructor(ignoreCase) {
        this._ignoreCase = ignoreCase;
        this._rules = [];
      }
      _add(pattern) {
        if (pattern && pattern[KEY_IGNORE]) {
          this._rules = this._rules.concat(pattern._rules._rules);
          this._added = true;
          return;
        }
        if (isString3(pattern)) {
          pattern = {
            pattern
          };
        }
        if (checkPattern(pattern.pattern)) {
          const rule = createRule(pattern, this._ignoreCase);
          this._added = true;
          this._rules.push(rule);
        }
      }
      add(pattern) {
        this._added = false;
        makeArray(isString3(pattern) ? splitPattern(pattern) : pattern).forEach(this._add, this);
        return this._added;
      }
      test(path57, checkUnignored, mode) {
        let ignored = false;
        let unignored = false;
        let matchedRule;
        this._rules.forEach(rule => {
          const {
            negative
          } = rule;
          if (unignored === negative && ignored !== unignored || negative && !ignored && !unignored && !checkUnignored) {
            return;
          }
          const matched = rule[mode].test(path57);
          if (!matched) {
            return;
          }
          ignored = !negative;
          unignored = negative;
          matchedRule = negative ? UNDEFINED : rule;
        });
        const ret = {
          ignored,
          unignored
        };
        if (matchedRule) {
          ret.rule = matchedRule;
        }
        return ret;
      }
    };
    var throwError2 = (message, Ctor) => {
      throw new Ctor(message);
    };
    var checkPath = (path57, originalPath, doThrow) => {
      if (!isString3(path57)) {
        return doThrow(`path must be a string, but got \`${originalPath}\``, TypeError);
      }
      if (!path57) {
        return doThrow(`path must not be empty`, TypeError);
      }
      if (checkPath.isNotRelative(path57)) {
        const r = "`path.relative()`d";
        return doThrow(`path should be a ${r} string, but got "${originalPath}"`, RangeError);
      }
      return true;
    };
    var isNotRelative = path57 => REGEX_TEST_INVALID_PATH.test(path57);
    checkPath.isNotRelative = isNotRelative;
    checkPath.convert = p2 => p2;
    var Ignore = class {
      constructor({
        ignorecase = true,
        ignoreCase = ignorecase,
        allowRelativePaths = false
      } = {}) {
        define2(this, KEY_IGNORE, true);
        this._rules = new RuleManager(ignoreCase);
        this._strictPathCheck = !allowRelativePaths;
        this._initCache();
      }
      _initCache() {
        this._ignoreCache = Object.create(null);
        this._testCache = Object.create(null);
      }
      add(pattern) {
        if (this._rules.add(pattern)) {
          this._initCache();
        }
        return this;
      }
      addPattern(pattern) {
        return this.add(pattern);
      }
      _test(originalPath, cache2, checkUnignored, slices) {
        const path57 = originalPath && checkPath.convert(originalPath);
        checkPath(path57, originalPath, this._strictPathCheck ? throwError2 : RETURN_FALSE);
        return this._t(path57, cache2, checkUnignored, slices);
      }
      checkIgnore(path57) {
        if (!REGEX_TEST_TRAILING_SLASH.test(path57)) {
          return this.test(path57);
        }
        const slices = path57.split(SLASH).filter(Boolean);
        slices.pop();
        if (slices.length) {
          const parent = this._t(slices.join(SLASH) + SLASH, this._testCache, true, slices);
          if (parent.ignored) {
            return parent;
          }
        }
        return this._rules.test(path57, false, MODE_CHECK_IGNORE);
      }
      _t(path57, cache2, checkUnignored, slices) {
        if (path57 in cache2) {
          return cache2[path57];
        }
        if (!slices) {
          slices = path57.split(SLASH).filter(Boolean);
        }
        slices.pop();
        if (!slices.length) {
          return cache2[path57] = this._rules.test(path57, checkUnignored, MODE_IGNORE);
        }
        const parent = this._t(slices.join(SLASH) + SLASH, cache2, checkUnignored, slices);
        return cache2[path57] = parent.ignored ? parent : this._rules.test(path57, checkUnignored, MODE_IGNORE);
      }
      ignores(path57) {
        return this._test(path57, this._ignoreCache, false).ignored;
      }
      createFilter() {
        return path57 => !this.ignores(path57);
      }
      filter(paths) {
        return makeArray(paths).filter(this.createFilter());
      }
      test(path57) {
        return this._test(path57, this._testCache, true);
      }
    };
    var factory = options2 => new Ignore(options2);
    var isPathValid = path57 => checkPath(path57 && checkPath.convert(path57), path57, RETURN_FALSE);
    var setupWindows = () => {
      const makePosix = str3 => /^\\\\\?\\/.test(str3) || /["<>|\u0000-\u001F]+/u.test(str3) ? str3 : str3.replace(/\\/g, "/");
      checkPath.convert = makePosix;
      const REGEX_TEST_WINDOWS_PATH_ABSOLUTE = /^[a-z]:\//i;
      checkPath.isNotRelative = path57 => REGEX_TEST_WINDOWS_PATH_ABSOLUTE.test(path57) || isNotRelative(path57);
    };
    if (typeof process !== "undefined" && process.platform === "win32") {
      setupWindows();
    }
    module2.exports = factory;
    factory.default = factory;
    module2.exports.isPathValid = isPathValid;
    define2(module2.exports, Symbol.for("setupWindows"), setupWindows);
  }
});
function getHardcodedAllowedReadPaths(platform = process.platform, homeDir = import_node_os9.default.homedir(), bundledPaths = {}) {
  const paths = [];
  for (const entry of HARDCODED_ALLOWED_READ_PATHS) {
    if (entry.platform !== platform) {
      continue;
    }
    if (entry.scope === "global") {
      paths.push(entry.path);
      continue;
    }
    const candidate = entry.scope === "bundled" ? bundledPaths[entry.path] : (0, import_node_path20.join)(homeDir, entry.path);
    if (!candidate) {
      continue;
    }
    try {
      let isAllowed;
      switch (entry.scope) {
        case "home":
          isAllowed = (0, import_node_fs15.lstatSync)(candidate).isFile();
          break;
        case "home-dir":
          isAllowed = (0, import_node_fs15.lstatSync)(candidate).isDirectory();
          break;
        case "bundled":
          isAllowed = (0, import_node_fs15.statSync)(candidate).isFile();
          break;
      }
      if (isAllowed) {
        paths.push(candidate);
      }
    } catch {}
  }
  return paths;
}
function convertPathsToIgnoreMapping(...paths) {
  const mapping = {};
  for (const p2 of paths) {
    let isDir = false;
    try {
      isDir = (0, import_node_fs15.existsSync)(p2) && (0, import_node_fs15.statSync)(p2).isDirectory();
    } catch {}
    if (isDir) {
      if (!mapping[p2]) mapping[p2] = [];
      mapping[p2].push("**");
    } else {
      const lastSlash = p2.lastIndexOf("/");
      const dir = lastSlash > 0 ? p2.slice(0, lastSlash) : "/";
      const file = lastSlash >= 0 ? p2.slice(lastSlash + 1) : p2;
      if (!mapping[dir]) mapping[dir] = [];
      if (file) {
        mapping[dir].push(file, `${file}/**`);
      } else {
        mapping[dir].push("**");
      }
    }
  }
  return mapping;
}
function getWorkspaceWriteProtectionMapping(workspaceDir) {
  const patterns = HARDCODED_WRITE_PROTECTION_PATTERNS.filter(e => e.type === "workspace").map(e => e.pattern);
  return {
    [workspaceDir]: patterns
  };
}
function getGitWriteProtectionMapping(gitDirParent) {
  const patterns = HARDCODED_WRITE_PROTECTION_PATTERNS.filter(e => e.type === "git").map(e => e.pattern);
  return {
    [gitDirParent]: patterns
  };
}
function getWorktreeWriteProtectionMapping(workspaceDir) {
  const patterns = HARDCODED_WRITE_PROTECTION_PATTERNS.filter(e => e.type === "worktree").map(e => e.pattern);
  return {
    [workspaceDir]: patterns
  };
}