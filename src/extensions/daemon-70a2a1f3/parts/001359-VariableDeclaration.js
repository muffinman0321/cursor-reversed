var init_crash_guard = __esm({
  "../agent-host/dist/harness-host/crash-guard.js"() {
    "use strict";

    init_attempts();
    init_error_message();
    init_reverted();
    CRASH_LOOP_WINDOW_MS = 10 * 6e4;
    CRASH_LOOP_ATTEMPTS = 2;
    HarnessCrashGuard = class {
      constructor(options2) {
        this.options = options2;
        this.mine = new Map();
        this.finished = new Set();
        this.said = new Set();
      }
      held(install) {
        try {
          return heldBy(readReverted(this.options.rootDir), {
            install,
            clientVersion: this.options.clientVersion,
            now: this.options.now()
          });
        } catch (error3) {
          this.sayOnce(`ignoring ${revertedPath(this.options.rootDir)}: ${errorMessage(error3)}`);
          return void 0;
        }
      }
      hold(revert) {
        const now2 = this.options.now();
        const {
          clientVersion
        } = this.options;
        const record3 = {
          ...revert,
          ...(clientVersion === void 0 ? {} : {
            clientVersion
          }),
          revertedAt: new Date(now2).toISOString(),
          pid: process.pid
        };
        let earlier = [];
        try {
          earlier = readReverted(this.options.rootDir)?.reverts ?? [];
        } catch (error3) {
          this.sayOnce(`replacing ${revertedPath(this.options.rootDir)}: ${errorMessage(error3)}`);
        }
        try {
          recordRevert(this.options.rootDir, earlier, record3, now2);
        } catch (error3) {
          this.sayOnce(`revert of ${revert.generation.slice(0, 12)} not recorded: ${errorMessage(error3)}`);
          this.options.onWriteFailed?.("reverted", error3);
        }
        return record3;
      }
      crashLoop({
        generation,
        install,
        label
      }) {
        const now2 = this.options.now();
        const dead = this.deadRecords().filter(record3 => record3.attempts.some(attempt => attempt.install === install && now2 - Date.parse(attempt.since) < CRASH_LOOP_WINDOW_MS));
        if (dead.length < CRASH_LOOP_ATTEMPTS) {
          return void 0;
        }
        this.options.log(`${dead.length} extension hosts (pid ${dead.map(record3 => record3.pid).join(", ")}) died with ${generation.slice(0, 12)} unfinished within ${CRASH_LOOP_WINDOW_MS / 6e4} minutes`);
        return this.hold({
          generation,
          label: label(),
          install,
          trigger: "crash_loop"
        });
      }
      lostHosts() {
        const now2 = this.options.now();
        const lost = [];
        for (const record3 of this.deadRecords()) {
          if (record3.reportedBy !== void 0) {
            const allStale = record3.attempts.every(attempt => now2 - Date.parse(attempt.since) >= CRASH_LOOP_WINDOW_MS);
            if (allStale) {
              this.remove(record3.pid);
            }
            continue;
          }
          for (const attempt of record3.attempts) {
            lost.push({
              pid: record3.pid,
              generation: attempt.generation,
              phase: attempt.phase
            });
          }
          this.write({
            ...record3,
            reportedBy: process.pid
          });
        }
        return lost;
      }
      begin({
        generation,
        install
      }, phase) {
        const key = `${install}:${phase}`;
        const open8 = this.mine.get(key);
        if (open8 !== void 0) {
          open8.open += 1;
          return;
        }
        this.mine.set(key, {
          attempt: {
            generation,
            install,
            phase,
            since: new Date(this.options.now()).toISOString()
          },
          open: 1
        });
        this.writeMine();
      }
      end(install, phase) {
        const key = `${install}:${phase}`;
        const open8 = this.mine.get(key);
        if (open8 === void 0) {
          return;
        }
        open8.open -= 1;
        if (open8.open <= 0) {
          this.mine.delete(key);
          this.writeMine();
        }
      }
      turnStarted(module2) {
        if (!this.finished.has(module2.install)) {
          this.begin(module2, "turn");
        }
      }
      turnSettled(install) {
        this.end(install, "turn");
      }
      turnCompleted(install) {
        this.finished.add(install);
        if (this.mine.delete(`${install}:turn`)) {
          this.writeMine();
        }
      }
      removeMine() {
        this.remove(process.pid);
      }
      deadRecords() {
        let read;
        try {
          read = readAllAttempts(this.options.rootDir);
        } catch (error3) {
          this.sayOnce(`attempts not read: ${errorMessage(error3)}`);
          return [];
        }
        for (const problem of read.unreadable) {
          this.sayOnce(`ignoring ${problem}`);
        }
        return read.records.filter(record3 => record3.pid !== process.pid && !this.options.isProcessAlive(record3.pid));
      }
      writeMine() {
        this.write({
          schema: ATTEMPTS_SCHEMA,
          pid: process.pid,
          attempts: [...this.mine.values()].map(({
            attempt
          }) => attempt)
        });
      }
      write(record3) {
        try {
          writeAttempts(this.options.rootDir, record3);
        } catch (error3) {
          this.sayOnce(`attempts of pid ${record3.pid} not written: ${errorMessage(error3)}`);
          this.options.onWriteFailed?.("attempts", error3);
        }
      }
      remove(pid) {
        try {
          removeAttempts(this.options.rootDir, pid);
        } catch (error3) {
          this.sayOnce(`attempts of pid ${pid} not removed: ${errorMessage(error3)}`);
          this.options.onWriteFailed?.("attempts", error3);
        }
      }
      sayOnce(line) {
        if (!this.said.has(line)) {
          this.said.add(line);
          this.options.log(line);
        }
      }
    };
  }
});
function moduleHarness(entry, info2, channel, capabilities, log5) {
  const module2 = channel === void 0 ? info2 : {
    ...info2,
    channel
  };
  const description3 = {
    interfaceRevision: entry.HARNESS_INTERFACE_REVISION,
    capabilities,
    harness: info2
  };
  const activating = [];
  let disposed = false;
  return {
    describe: () => description3,
    createTransport(hostServices) {
      if (disposed) {
        throw new Error("agent harness: generation is disposed");
      }
      const activated = entry.activate(contextOf(module2, hostServices));
      if (!(activated instanceof Promise)) {
        return activated.transport;
      }
      const transport = activated.then(activation => activation.transport);
      activating.push(transport);
      void transport.catch(error3 => log5(`activate failed: ${errorMessage(error3)}`));
      return {
        call: request3 => transport.then(resolved => resolved.call(request3)),
        dispose() {
          void transport.then(resolved => resolved.dispose(), () => void 0).catch(error3 => log5(`transport dispose failed: ${errorMessage(error3)}`));
        }
      };
    },
    dispose() {
      if (disposed) {
        return;
      }
      disposed = true;
      if (info2.source !== "static") {
        void Promise.allSettled(activating).then(() => deactivate(entry, log5));
      }
    }
  };
}
function contextOf(module2, services) {
  const {
    metrics,
    holdTurnFailure
  } = services;
  return {
    module: module2,
    backendTransport: services.backendTransport,
    get privacyMode() {
      return services.getPrivacyModeEnum();
    },
    ...(services.checkFeatureGate === void 0 ? {} : {
      checkFeatureGate: services.checkFeatureGate
    }),
    telemetry: {
      tags: services.spanAttributes,
      log: services.log,
      increment: metric => metrics.increment(metric),
      distribution: metric => metrics.distribution(metric),
      gauge: metric => metrics.gauge(metric),
      ...(holdTurnFailure === void 0 ? {} : {
        holdTurnFailure
      })
    }
  };
}
function deactivate(entry, log5) {
  const failed = error3 => {
    log5(`deactivate failed: ${errorMessage(error3)}`);
  };
  let deactivated;
  try {
    deactivated = entry.deactivate();
  } catch (error3) {
    failed(error3);
    return;
  }
  void Promise.resolve(deactivated).catch(failed);
}
var init_harness_module = __esm({
  "../agent-host/dist/harness-host/harness-module.js"() {
    "use strict";

    init_error_message();
  }
});
function resolveHostNatives(bundleFile = BUNDLE_FILE) {
  const payload = path54.resolve(path54.dirname(bundleFile), SHARED_NATIVE_PAYLOAD);
  const fromBundle = (0, import_node_module2.createRequire)(bundleFile);
  const agentInstall = findAgentInstall(path54.dirname(bundleFile));
  const paths = {};
  for (const name17 of HOST_PROVIDED_NATIVES) {
    const resolved = resolveIfPresent(() => fromBundle.resolve(path54.join(payload, name17))) ?? (agentInstall === void 0 ? void 0 : resolveIfPresent(() => resolveFromAgentInstall(agentInstall, name17)));
    if (resolved !== void 0) {
      paths[name17] = resolved;
    }
  }
  return paths;
}
function describeHostNatives(paths) {
  const dir = path54.dirname(BUNDLE_FILE);
  return Object.entries(paths).flatMap(([name17, file]) => file === void 0 ? [] : [`${name17} (${path54.relative(dir, file)})`]).join(", ") || "none";
}
function findAgentInstall(dir) {
  for (;;) {
    const candidate = path54.join(dir, "node_modules", "@anysphere", "agent", "package.json");
    if (fs27.existsSync(candidate)) {
      return candidate;
    }
    const parent = path54.dirname(dir);
    if (parent === dir) {
      return void 0;
    }
    dir = parent;
  }
}
function resolveFromAgentInstall(agentPackageJson, name17) {
  const fromAgent = (0, import_node_module2.createRequire)(agentPackageJson);
  const through = REACHED_THROUGH.get(name17);
  return (through === void 0 ? fromAgent : (0, import_node_module2.createRequire)(fromAgent.resolve(through))).resolve(name17);
}
function resolveIfPresent(resolve31) {
  try {
    return resolve31();
  } catch (error3) {
    if (isErrnoCode(error3, "MODULE_NOT_FOUND")) {
      return void 0;
    }
    throw error3;
  }
}
var fs27, import_node_module2, path54, import_node_url9, SHARED_NATIVE_PAYLOAD, REACHED_THROUGH, BUNDLE_FILE;
var init_host_native_paths = __esm({
  "../agent-host/dist/harness-host/host-native-paths.js"() {
    "use strict";

    fs27 = __toESM(require("node:fs"), 1);
    import_node_module2 = require("node:module");
    path54 = __toESM(require("node:path"), 1);
    import_node_url9 = require("node:url");
    init_errno();
    init_host_natives2();
    SHARED_NATIVE_PAYLOAD = path54.join("..", "..", "cursor-agent-exec", "dist", "node_modules");
    REACHED_THROUGH = new Map([["@napi-rs/canvas", "pdf-parse"]]);
    BUNDLE_FILE = (0, import_node_url9.fileURLToPath)(import_meta_url);
  }
});
var HarnessRejectedError, HarnessNotInstalledError, HarnessNotClaimedError, HarnessRevertHeldError;
var init_rejections = __esm({
  "../agent-host/dist/harness-host/rejections.js"() {
    "use strict";

    init_manifest();
    init_reverted();
    HarnessRejectedError = class extends Error {
      constructor(reason) {
        super(reason);
        this.name = "HarnessRejectedError";
      }
    };
    HarnessNotInstalledError = class extends HarnessRejectedError {
      constructor(dir, options2 = {}) {
        super(`${dir} ${options2.why ?? `is not installed (no ${MANIFEST_FILE})`}`);
        this.state = "is not installed";
        this.name = "HarnessNotInstalledError";
      }
    };
    HarnessNotClaimedError = class extends HarnessNotInstalledError {
      constructor(args) {
        super(args.dir, {
          why: `is not loaded until this host can list it in ${args.marker} (${args.problem})`
        });
        this.state = "is not loaded yet";
        this.name = "HarnessNotClaimedError";
      }
    };
    HarnessRevertHeldError = class extends HarnessRejectedError {
      constructor(revert) {
        super(`reverted by extension host pid ${revert.pid} at ${revert.revertedAt} (${revert.trigger}); held back until it is re-staged, the client updates or ${REVERT_HOLD_MS / 36e5} hours pass`);
        this.name = "HarnessRevertHeldError";
      }
    };
  }
});
function isAgentHarnessEntryModule(exported) {
  return typeof exported === "object" && exported !== null && "activate" in exported && typeof exported.activate === "function" && "deactivate" in exported && typeof exported.deactivate === "function" && "HARNESS_INTERFACE_REVISION" in exported && typeof exported.HARNESS_INTERFACE_REVISION === "number";
}
function loadPackedEntry({
  dir,
  entryFile,
  sha256: sha2562,
  natives,
  declaredNatives
}) {
  const entryPath = path55.resolve(dir, entryFile);
  const bytes = fs28.readFileSync(entryPath);
  if (sha256Hex3(bytes) !== sha2562) {
    throw new HarnessRejectedError(`${entryFile}: sha256 differs from the manifest's`);
  }
  const source = bytes.toString("utf8");
  const compiled = withoutCompilationCache(() => vm.compileFunction(source, ["exports", "require", "module", "__filename", "__dirname"], {
    filename: entryPath
  }));
  const harnessRequire = specifier => {
    if ((0, import_node_module3.isBuiltin)(specifier)) {
      return (0, import_node_module3.createRequire)(entryPath)(specifier);
    }
    if (!isHostProvidedNative(specifier)) {
      throw moduleNotFound(`${entryFile} requires "${specifier}", which is neither a node builtin nor a host-provided native (${HOST_PROVIDED_NATIVES.join(", ")}); the generation was packed wrong`);
    }
    if (!isHostProvidedNative(specifier, declaredNatives)) {
      throw moduleNotFound(`${entryFile} requires "${specifier}", which its manifest does not declare (natives: ${declaredNatives.join(", ") || "none"})`);
    }
    return (0, import_node_module3.createRequire)(entryPath)(hostNativeFilename(natives, specifier));
  };
  const module2 = {
    exports: {}
  };
  compiled(module2.exports, harnessRequire, module2, entryPath, path55.dirname(entryPath));
  const exported = module2.exports;
  if (!isAgentHarnessEntryModule(exported)) {
    throw new Error(`${entryFile} does not export activate, deactivate and HARNESS_INTERFACE_REVISION`);
  }
  return exported;
}
function withoutCompilationCache(compile) {
  v8.setFlagsFromString("--no-compilation-cache");
  try {
    return compile();
  } finally {
    v8.setFlagsFromString("--compilation-cache");
  }
}
var fs28, import_node_module3, path55, v8, vm;
var init_load_packed_entry = __esm({
  "../agent-host/dist/harness-host/load-packed-entry.js"() {
    "use strict";

    fs28 = __toESM(require("node:fs"), 1);
    import_node_module3 = require("node:module");
    path55 = __toESM(require("node:path"), 1);
    v8 = __toESM(require("node:v8"), 1);
    vm = __toESM(require("node:vm"), 1);
    init_host_natives2();
    init_manifest();
    init_rejections();
  }
});
function failedLoad(reason, error3) {
  if (reason === "client" || reason === "floor" || reason === "before_cut" || reason === "older") {
    return {
      verdict: "not_applicable",
      reason
    };
  }
  if (reason === "revision" || reason === "capabilities" || reason === "natives" || reason === "describe" && error3 instanceof HarnessRejectedError) {
    return {
      verdict: "incompatible",
      reason
    };
  }
  if (reason === "evaluate" || reason === "describe") {
    return {
      verdict: "failed",
      reason
    };
  }
  return {
    verdict: "refused",
    reason
  };
}
function failedWith(error3, failure2) {
  if (typeof error3 === "object" && error3 !== null) {
    loadFailures.set(error3, failure2);
  }
  return error3;
}
function loadFailureOf(error3) {
  return typeof error3 === "object" && error3 !== null ? loadFailures.get(error3) : void 0;
}
function fallbackCause(error3) {
  if (error3 instanceof HarnessNotClaimedError) {
    return "not_claimed";
  }
  if (error3 instanceof HarnessRevertHeldError) {
    return "revert";
  }
  return error3 instanceof HarnessNotInstalledError ? "not_installed" : "rejected";
}
var loadFailures;
var init_loader_reports = __esm({
  "../agent-host/dist/harness-host/loader-reports.js"() {
    "use strict";

    init_rejections();
    loadFailures = new WeakMap();
  }
});
function isPlainDirectoryName(generation) {
  return /^[A-Za-z0-9._-]+$/.test(generation);
}
function installVanished(dir) {
  let manifest;
  try {
    manifest = readManifest3(dir);
  } catch {
    return !fs29.existsSync(path56.join(dir, MANIFEST_FILE));
  }
  return Object.keys(manifest.files).some(name17 => !fs29.existsSync(path56.join(dir, name17)));
}
function shortGeneration(generation) {
  return generation.length > 12 ? generation.slice(0, 12) : generation;
}
function describeHarness(info2) {
  return `${info2.label} (gen ${shortGeneration(info2.generation)}, commit ${info2.commit === void 0 ? "?" : info2.commit.slice(0, 12)}, ${info2.source})`;
}
function withoutLocalPaths({
  rootDir,
  floorDir,
  log: log5
}) {
  const home = os15.homedir();
  const labels = [[rootDir, "<root>"]];
  if (floorDir !== void 0) {
    labels.push([floorDir, "<floor>"]);
  }
  if (home.length > 1) {
    labels.push([home, "~"]);
  }
  return line => log5(labels.reduce((text4, [raw, label]) => text4.split(raw).join(label), line));
}
function errorCodeTag(error3) {
  const code = errnoCode(error3);
  return code !== void 0 && /^E[A-Z0-9_]{1,23}$/.test(code) ? code.toLowerCase() : "other";
}
function checkRevision(entry, harness) {
  const described = harness.describe();
  if (entry.HARNESS_INTERFACE_REVISION !== HARNESS_INTERFACE_REVISION || described.interfaceRevision !== HARNESS_INTERFACE_REVISION) {
    throw new HarnessRejectedError(`interface revision ${described.interfaceRevision} (entry ${entry.HARNESS_INTERFACE_REVISION}); host requires ${HARNESS_INTERFACE_REVISION}`);
  }
  return described;
}
function checked(harness, check2) {
  try {
    return check2();
  } catch (error3) {
    harness.dispose();
    throw error3;
  }
}
function removeServingMarkersAtExit(loader2) {
  loadersWithServingMarker.add(loader2);
  if (!servingExitHookInstalled) {
    servingExitHookInstalled = true;
    process.once("exit", () => {
      for (const each of loadersWithServingMarker) {
        each.removeServingMarker();
        each.removeAttemptMarks();
      }
    });
  }
}
var fs29, os15, path56, import_node_worker_threads, AGENT_HARNESS_VERSIONS_DIR, AGENT_HARNESS_CURRENT_POINTER, AGENT_HARNESS_FLOOR_POINTER, AGENT_HARNESS_EAGER_LOAD_OFF_FILE, AGENT_HARNESS_CHANNEL_FILE, AGENT_HARNESS_SEQUENCE_FILE, sharedLoaders, loadersWithServingMarker, servingExitHookInstalled, HarnessLoadInFlightError, HarnessLoader;