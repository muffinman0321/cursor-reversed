var init_loader4 = __esm({
  "../agent-host/dist/harness-host/loader.js"() {
    "use strict";

    fs29 = __toESM(require("node:fs"), 1);
    os15 = __toESM(require("node:os"), 1);
    path56 = __toESM(require("node:path"), 1);
    import_node_worker_threads = require("node:worker_threads");
    init_errno();
    init_api_constants();
    init_error_message();
    init_last_served();
    init_host_descriptor();
    init_host_natives2();
    init_attempts();
    init_serving();
    init_manifest();
    init_module_selection();
    init_signature();
    init_crash_guard();
    init_harness_module();
    init_host_native_paths();
    init_load_packed_entry();
    init_loader_reports();
    init_rejections();
    AGENT_HARNESS_VERSIONS_DIR = "versions";
    AGENT_HARNESS_CURRENT_POINTER = "current";
    AGENT_HARNESS_FLOOR_POINTER = "floor";
    AGENT_HARNESS_EAGER_LOAD_OFF_FILE = "eager-load.off";
    AGENT_HARNESS_CHANNEL_FILE = "channel";
    AGENT_HARNESS_SEQUENCE_FILE = "sequence";
    sharedLoaders = new Map();
    loadersWithServingMarker = new Set();
    servingExitHookInstalled = false;
    HarnessLoadInFlightError = class extends Error {
      constructor(generation) {
        super(`generation ${generation} is already loading on this host`);
        this.generation = generation;
        this.name = "HarnessLoadInFlightError";
      }
    };
    HarnessLoader = class _HarnessLoader {
      constructor(options2) {
        this.rejectedInstalls = new Map();
        this.claimed = new Set();
        this.reportedWriteFailures = new Map();
        this.serveListeners = new Set();
        this.writeFailureListeners = new Set();
        this.saidClientUnordered = false;
        this.live = new Map();
        this.composed = new Set();
        this.loadListeners = new Set();
        this.revertListeners = new Set();
        this.lostHostListeners = new Set();
        this.pendingReverts = [];
        this.loadingGenerations = new Set();
        this.completedHere = new Set();
        this.options = {
          ...options2,
          log: withoutLocalPaths(options2)
        };
        this.guard = new HarnessCrashGuard({
          rootDir: options2.rootDir,
          clientVersion: options2.clientVersion,
          log: this.options.log,
          now: options2.now ?? Date.now,
          isProcessAlive: options2.isProcessAlive ?? isProcessAlive,
          onWriteFailed: (file, error3) => this.reportWriteFailure(file, error3)
        });
      }
      onDidRevert(listener) {
        this.revertListeners.add(listener);
        return () => this.revertListeners.delete(listener);
      }
      onDidLoseHost(listener) {
        this.lostHostListeners.add(listener);
        return () => this.lostHostListeners.delete(listener);
      }
      tell(listeners, event, what) {
        for (const listener of listeners) {
          try {
            listener(event);
          } catch (error3) {
            this.options.log(`${what} not reported: ${errorMessage(error3)}`);
          }
        }
      }
      reportLostHosts() {
        const lostHosts = this.guard.lostHosts();
        const channel = lostHosts.length === 0 ? void 0 : this.readChannel();
        for (const lost of lostHosts) {
          this.options.log(`extension host pid ${lost.pid} died while ${lost.phase === "evaluate" ? "evaluating" : "running a first turn on"} ${shortGeneration(lost.generation)}`);
          const sequence = this.installedSequence(path56.join(this.versionsDir, lost.generation));
          this.tell(this.lostHostListeners, {
            ...lost,
            channel,
            sequence
          }, `lost host ${lost.pid}`);
        }
      }
      static shared(options2) {
        const key = path56.resolve(options2.rootDir);
        let loader2 = sharedLoaders.get(key);
        if (loader2 === void 0) {
          loader2 = new _HarnessLoader(options2);
          sharedLoaders.set(key, loader2);
        }
        return loader2;
      }
      get rootDir() {
        return this.options.rootDir;
      }
      get versionsDir() {
        return path56.join(this.options.rootDir, AGENT_HARNESS_VERSIONS_DIR);
      }
      get currentPointerPath() {
        return path56.join(this.options.rootDir, AGENT_HARNESS_CURRENT_POINTER);
      }
      onDidLoad(listener) {
        this.loadListeners.add(listener);
        return () => this.loadListeners.delete(listener);
      }
      reportLoad(load2) {
        this.tell(this.loadListeners, load2, `load of ${shortGeneration(load2.module.generation)}`);
      }
      onDidServe(listener) {
        this.serveListeners.add(listener);
        return () => this.serveListeners.delete(listener);
      }
      servedNow() {
        return this.lastServe;
      }
      onDidFailToWrite(listener) {
        this.writeFailureListeners.add(listener);
        return () => this.writeFailureListeners.delete(listener);
      }
      reportServe(active, cause, when, refused) {
        this.servedFor = cause;
        if (cause !== "not_installed" && cause !== "not_claimed") {
          this.reportedNotInstalled = void 0;
        }
        const currentChangedAt = cause === "current" || cause === "kill_switch" ? this.pointerChangedAt : void 0;
        const serve = {
          module: active.info,
          channel: active.channel,
          sequence: active.sequence,
          cause,
          when,
          ...(cause === "rejected" && refused !== void 0 ? {
            refused
          } : {}),
          ...(currentChangedAt === void 0 ? {} : {
            currentChangedAt
          })
        };
        const {
          when: _when,
          currentChangedAt: _changedAt,
          ...served
        } = serve;
        this.lastServe = served;
        this.tell(this.serveListeners, serve, `serving ${shortGeneration(active.info.generation)} (${cause})`);
        const pending = this.pendingReverts;
        this.pendingReverts = [];
        for (const revert of pending) {
          this.tell(this.revertListeners, {
            ...revert,
            fallback: active.info
          }, `revert of ${shortGeneration(revert.module.generation)}`);
        }
      }
      reportWriteFailure(file, error3) {
        const code = errorCodeTag(error3);
        const reported = this.reportedWriteFailures.get(file) ?? new Set();
        if (reported.has(code)) {
          return;
        }
        reported.add(code);
        this.reportedWriteFailures.set(file, reported);
        const failure2 = {
          file,
          code,
          channel: this.readChannel()
        };
        this.tell(this.writeFailureListeners, failure2, `failed write of ${file}`);
      }
      installedSequence(dir) {
        try {
          const text4 = fs29.readFileSync(path56.join(dir, AGENT_HARNESS_SEQUENCE_FILE), "utf8").trim();
          return /^\d{1,16}$/.test(text4) && Number.isSafeInteger(Number(text4)) ? Number(text4) : void 0;
        } catch (error3) {
          if (errnoCode(error3) !== "ENOENT") {
            this.options.log(`unreadable ${AGENT_HARNESS_SEQUENCE_FILE} file in ${dir}: ${errorMessage(error3)}`);
          }
          return void 0;
        }
      }
      readChannel() {
        try {
          const value = fs29.readFileSync(path56.join(this.options.rootDir, AGENT_HARNESS_CHANNEL_FILE), "utf8").trim();
          return /^[A-Za-z0-9._-]{1,64}$/.test(value) ? value : void 0;
        } catch (error3) {
          if (errnoCode(error3) !== "ENOENT") {
            this.options.log(`unreadable ${AGENT_HARNESS_CHANNEL_FILE} file: ${errorMessage(error3)}`);
          }
          return void 0;
        }
      }
      current() {
        return this.active ?? this.start(this.readPointer()).active;
      }
      start(wanted) {
        this.reportLostHosts();
        if (this.off) {
          const active2 = this.serveFloor("start");
          this.reportServe(active2, "disabled", "start");
          return {
            active: active2,
            swapped: false
          };
        }
        if (wanted === void 0 || wanted === AGENT_HARNESS_FLOOR_POINTER) {
          const active2 = this.serveFloor("start");
          this.reportServe(active2, wanted === void 0 ? "no_current" : "kill_switch", "start");
          return {
            active: active2,
            swapped: false
          };
        }
        const floor2 = this.floorIdentity();
        const installKey = this.installKey(wanted);
        let failure2;
        try {
          const next = this.loadGeneration(wanted, "start");
          this.activate(next, floor2);
          this.options.log(`serving ${describeHarness(next.info)} named by current; ${describeHarness(floor2)} stays unloaded`);
          this.reportServe(next, "current", "start");
          return {
            active: next,
            swapped: false
          };
        } catch (error3) {
          if (error3 instanceof HarnessLoadInFlightError) {
            throw error3;
          }
          failure2 = error3;
        }
        const reason = errorMessage(failure2);
        const transient = failure2 instanceof HarnessNotInstalledError;
        const cause = fallbackCause(failure2);
        const refused = loadFailureOf(failure2);
        if (transient) {
          this.reportedNotInstalled = wanted;
        } else {
          this.rememberRejection(installKey, refused);
        }
        if (cause === "revert") {
          this.revertedFrom = wanted;
        }
        const rejected = transient ? {
          generation: wanted,
          reason,
          transient: true
        } : {
          generation: wanted,
          reason
        };
        const said = failure2 instanceof HarnessNotInstalledError ? `generation ${shortGeneration(wanted)} named by current ${failure2.state}: ${reason}` : `REJECTED generation ${shortGeneration(wanted)}: ${reason}`;
        const lastServed = this.lastServed();
        if (lastServed !== void 0 && lastServed.generation !== wanted) {
          try {
            const next = this.loadGeneration(lastServed.generation, "fallback");
            this.activate(next, floor2);
            this.options.log(`${said} \u2014 serving last served generation ${describeHarness(next.info)} (served ${lastServed.servedAt}) instead of ${describeHarness(floor2)}; current still names ${shortGeneration(wanted)}`);
            this.reportServe(next, cause, "start", refused);
            return {
              active: next,
              swapped: false,
              rejected
            };
          } catch (error3) {
            this.options.log(`last served generation ${shortGeneration(lastServed.generation)} cannot serve either: ${errorMessage(error3)}`);
          }
        }
        const active = this.serveFloor("fallback");
        this.options.log(`${said} \u2014 staying on ${describeHarness(active.info)}${transient ? " until it is" : ""}`);
        this.reportServe(active, cause, "start", refused);
        return {
          active,
          swapped: false,
          rejected
        };
      }
      serveFloor(when) {
        const floor2 = this.loadFloor({
          when
        });
        this.active = floor2;
        return floor2;
      }
      get off() {
        return this.options.enabled?.() === false;
      }
      announce(floor2 = this.floorIdentity()) {
        if (this.off) {
          this.announcedFloor = floor2;
          this.retire("installed generations are off in this host");
          return;
        }
        const announced = this.announcedFloor;
        if (announced?.source === floor2.source && announced.generation === floor2.generation && fs29.existsSync(hostDescriptorPath(this.options.rootDir))) {
          return;
        }
        const descriptor = {
          schema: HOST_DESCRIPTOR_SCHEMA,
          pid: process.pid,
          writtenAt: new Date().toISOString(),
          enabledBy: this.options.enabledBy ?? "env",
          interfaceRevision: HARNESS_INTERFACE_REVISION,
          requiredCapabilities: [...HARNESS_REQUIRED_CAPABILITIES],
          natives: [...HOST_PROVIDED_NATIVES],
          ...(this.options.clientVersion === void 0 ? {} : {
            clientVersion: this.options.clientVersion
          }),
          floor: {
            generation: floor2.generation,
            label: floor2.label,
            ...(floor2.builtAt === void 0 ? {} : {
              builtAt: floor2.builtAt
            }),
            ...(floor2.commit === void 0 ? {} : {
              commit: floor2.commit
            }),
            source: floor2.source === "static" ? "static" : "floor"
          },
          ...(this.options.timing === void 0 ? {} : {
            timing: this.options.timing
          })
        };
        try {
          writeHostDescriptor(this.options.rootDir, descriptor);
          this.announcedFloor = floor2;
          this.announceProblem = void 0;
          this.reportedWriteFailures.delete("host_descriptor");
          this.options.log(`host descriptor written (${hostDescriptorPath(this.options.rootDir)}): revision ${descriptor.interfaceRevision}, floor gen ${shortGeneration(floor2.generation)}${floor2.builtAt === void 0 ? "" : ` built ${floor2.builtAt}`}, enabled by ${descriptor.enabledBy}`);
        } catch (error3) {
          const problem = errorMessage(error3);
          if (this.announceProblem !== problem) {
            this.announceProblem = problem;
            this.options.log(`host descriptor not written: ${problem}`);
          }
          this.reportWriteFailure("host_descriptor", error3);
        }
      }
      retire(why) {
        try {
          if (removeHostDescriptor(this.options.rootDir)) {
            this.options.log(`host descriptor removed: ${why}`);
          }
        } catch (error3) {
          this.options.log(`host descriptor not removed: ${errorMessage(error3)}`);
        }
      }
      floorIdentity() {
        const {
          floorDir
        } = this.options;
        if (floorDir !== void 0 && fs29.existsSync(floorDir)) {
          try {
            const manifest = readManifest3(floorDir);
            return {
              generation: manifest.generation,
              label: manifest.label,
              builtAt: manifest.builtAt,
              commit: manifest.commit,
              source: "floor"
            };
          } catch (error3) {
            this.options.log(`packed floor manifest at ${floorDir} unreadable: ${errorMessage(error3)}`);
          }
        }
        return this.staticFloorBuild();
      }
      staticFloorBuild() {
        return {
          generation: "static",
          label: "static floor (host dist)",
          builtAt: this.options.staticFloorBuiltAt,
          commit: void 0,
          source: "static"
        };
      }
      floorBuiltAt() {
        if (this.floorBuiltAtCache === void 0) {
          const builtAt = this.floorIdentity().builtAt;
          this.floorBuiltAtCache = builtAt ?? null;
          if (builtAt === void 0 || Number.isNaN(Date.parse(builtAt))) {
            this.options.log(`floor has no build date${builtAt === void 0 ? "" : ` (${JSON.stringify(builtAt)})`}; the never-below-the-floor rule cannot run on this host`);
          }
        }
        return this.floorBuiltAtCache ?? void 0;
      }
      clientVersionFor(manifest) {
        const {
          clientVersion
        } = this.options;
        if (manifest.engines !== void 0 && !this.saidClientUnordered && (clientVersion === void 0 || parseClientVersion(clientVersion) === void 0)) {
          this.saidClientUnordered = true;
          this.options.log(`client version ${clientVersion === void 0 ? "unknown" : JSON.stringify(clientVersion)}; no generation's engines.cursor can be judged on this host`);
        }
        return clientVersion;
      }
      readPointer() {
        let fd;
        try {
          fd = fs29.openSync(this.currentPointerPath, "r");
          const changedAt = fs29.fstatSync(fd).mtimeMs;
          const value = fs29.readFileSync(fd, "utf8").trim();
          this.pointerChangedAt = changedAt;
          return value === "" ? void 0 : value;
        } catch (error3) {
          if (errnoCode(error3) !== "ENOENT") {
            this.options.log(`unreadable pointer ${this.currentPointerPath}: ${errorMessage(error3)}`);
          }
          return void 0;
        } finally {
          if (fd !== void 0) {
            fs29.closeSync(fd);
          }
        }
      }
      preload() {
        if (this.eagerLoadDisabled()) {
          return;
        }
        this.poll();
      }
      eagerLoadDisabled() {
        if (process.env.CURSOR_AGENT_HARNESS_EAGER_LOAD === "0") {
          return true;
        }
        try {
          return fs29.existsSync(path56.join(this.options.rootDir, AGENT_HARNESS_EAGER_LOAD_OFF_FILE));
        } catch (error3) {
          this.options.log(`eager-load switch unreadable: ${errorMessage(error3)}`);
          return false;
        }
      }
      poll() {
        if (this.servingProblem !== void 0) {
          this.writeServingMarker();
        }
        if (this.announcedFloor !== void 0) {
          this.announce(this.announcedFloor);
        }
        const active = this.active;
        if (this.off) {
          return active === void 0 ? this.start(void 0) : this.returnToFloor(active, "disabled");
        }
        const wanted = this.readPointer();
        if (active === void 0) {
          return this.start(wanted);
        }
        if (wanted === void 0) {
          const moved = this.moveOffHeld(active);
          if (moved !== void 0) {
            return moved;
          }
          if (active.info.source !== "installed" && this.servedFor !== "no_current") {
            this.reportServe(active, "no_current", "turn");
          }
          return {
            active,
            swapped: false
          };
        }
        if (wanted === active.info.generation) {
          const moved = this.moveOffHeld(active);
          if (moved !== void 0) {
            return moved;
          }
          this.caughtUp(active);
          return {
            active,
            swapped: false
          };
        }
        if (wanted === AGENT_HARNESS_FLOOR_POINTER) {
          return this.returnToFloor(active, "kill_switch");
        }
        const installKey = this.installKey(wanted);
        if (this.isRejectedInstall(installKey)) {
          const moved = this.moveOffHeld(active);
          if (moved !== void 0) {
            return moved;
          }
          const heldByRevert = this.servedFor === "revert" && this.revertedFrom === wanted;
          if (this.servedFor !== "rejected" && !heldByRevert) {
            this.reportServe(active, "rejected", "turn", this.rememberedRefusal(installKey));
          }
          return {
            active,
            swapped: false
          };
        }
        try {
          const next = this.loadGeneration(wanted, "turn");
          this.activate(next, active.info);
          this.options.log(`swapped ${describeHarness(active.info)} -> ${describeHarness(next.info)}`);
          this.reportServe(next, "current", "turn");
          return {
            active: next,
            swapped: true,
            previous: active.info
          };
        } catch (error3) {
          if (error3 instanceof HarnessLoadInFlightError) {
            throw error3;
          }
          const reason = errorMessage(error3);
          if (error3 instanceof HarnessNotInstalledError) {
            if (this.reportedNotInstalled === wanted) {
              return this.moveOffHeld(active) ?? {
                active,
                swapped: false
              };
            }
            this.reportedNotInstalled = wanted;
            const moved2 = this.moveOffHeld(active);
            const served2 = moved2 ?? this.serveLastServedInsteadOfFloor(active, wanted);
            this.options.log(`generation ${shortGeneration(wanted)} named by current ${error3.state}: ${reason} \u2014 staying on ${describeHarness(served2.active.info)} until it is`);
            if (moved2 === void 0) {
              this.reportServe(served2.active, fallbackCause(error3), "turn");
            }
            return {
              ...served2,
              rejected: {
                generation: wanted,
                reason,
                transient: true
              }
            };
          }
          const refused = loadFailureOf(error3);
          this.rememberRejection(installKey, refused);
          const moved = this.moveOffHeld(active);
          const served = moved ?? this.serveLastServedInsteadOfFloor(active, wanted);
          this.options.log(`REJECTED generation ${shortGeneration(wanted)}: ${reason} \u2014 staying on ${describeHarness(served.active.info)}`);
          const cause = fallbackCause(error3);
          if (cause === "revert") {
            this.revertedFrom = wanted;
          }
          if (moved === void 0) {
            this.reportServe(served.active, cause, "turn", refused);
          }
          return {
            ...served,
            rejected: {
              generation: wanted,
              reason
            }
          };
        }
      }
      moveOffHeld(active) {
        if (active.info.source !== "installed") {
          return void 0;
        }
        const installKey = this.installKey(active.info.generation);
        const held = installKey === void 0 ? void 0 : this.guard.held(installKey);
        if (held === void 0) {
          return void 0;
        }
        this.rememberRejection(installKey);
        this.options.log(`REJECTED generation ${shortGeneration(active.info.generation)}: ${new HarnessRevertHeldError(held).message}`);
        const fallback3 = this.loadFallback(active.info);
        this.active = fallback3;
        this.previousServed = void 0;
        this.writeServingMarker();
        this.options.log(`falling back ${describeHarness(active.info)} -> ${describeHarness(fallback3.info)}`);
        this.revertedFrom = active.info.generation;
        this.pendingReverts.push({
          module: active.info,
          channel: active.channel,
          sequence: active.sequence,
          trigger: "persisted"
        });
        this.reportServe(fallback3, "revert", "turn");
        return {
          active: fallback3,
          swapped: true,
          previous: active.info
        };
      }
      caughtUp(active) {
        if (this.servedFor !== void 0 && this.servedFor !== "current") {
          this.reportServe(active, "current", "turn");
        }
      }
      returnToFloor(active, cause) {
        if (active.info.source !== "installed") {
          if (this.servedFor !== cause) {
            this.reportServe(active, cause, "turn");
          }
          return {
            active,
            swapped: false
          };
        }
        const floor2 = this.loadFloor({
          when: "turn"
        });
        this.activate(floor2, active.info);
        this.options.log(`${cause === "kill_switch" ? "kill switch: current names the floor" : "installed generations are off in this host"}; swapped ${describeHarness(active.info)} -> ${describeHarness(floor2.info)}`);
        this.reportServe(floor2, cause, "turn");
        return {
          active: floor2,
          swapped: true,
          previous: active.info
        };
      }
      activate(next, from2) {
        this.active = next;
        this.previousServed = from2;
        this.writeServingMarker();
      }
      markServed(served) {
        if (served.source === "installed" && !this.completedHere.has(served.generation)) {
          this.completedHere.add(served.generation);
          const installKey = this.installKey(served.generation);
          if (installKey !== void 0) {
            this.guard.turnCompleted(installKey);
          }
        }
        if (served.source !== "installed" || this.lastServed()?.generation === served.generation || this.isRejectedInstall(this.installKey(served.generation))) {
          return;
        }
        try {
          writeLastServed(this.options.rootDir, {
            schema: LAST_SERVED_SCHEMA,
            generation: served.generation,
            label: served.label,
            ...(served.builtAt === void 0 ? {} : {
              builtAt: served.builtAt
            }),
            servedAt: new Date().toISOString(),
            pid: process.pid
          });
          this.reportedWriteFailures.delete("last_served");
        } catch (error3) {
          this.options.log(`last-served record not written: ${errorMessage(error3)}`);
          this.reportWriteFailure("last_served", error3);
        }
      }
      serveLastServedInsteadOfFloor(active, rejected) {
        if (active.info.source === "installed") {
          return {
            active,
            swapped: false
          };
        }
        const lastServed = this.lastServed();
        if (lastServed === void 0 || lastServed.generation === rejected) {
          return {
            active,
            swapped: false
          };
        }
        try {
          const next = this.loadGeneration(lastServed.generation, "fallback");
          this.activate(next, active.info);
          this.options.log(`falling back to last served generation ${describeHarness(next.info)} (served ${lastServed.servedAt}) instead of ${describeHarness(active.info)}; current still names ${shortGeneration(rejected)}`);
          return {
            active: next,
            swapped: true,
            previous: active.info
          };
        } catch (error3) {
          this.options.log(`last served generation ${shortGeneration(lastServed.generation)} cannot serve either: ${errorMessage(error3)} \u2014 staying on ${describeHarness(active.info)}`);
          return {
            active,
            swapped: false
          };
        }
      }
      lastServed() {
        try {
          const record3 = readLastServed(this.options.rootDir);
          this.lastServedProblem = void 0;
          return record3;
        } catch (error3) {
          const problem = errorMessage(error3);
          if (this.lastServedProblem !== problem) {
            this.lastServedProblem = problem;
            this.options.log(`ignoring ${lastServedPath(this.options.rootDir)}: ${problem}`);
          }
          return void 0;
        }
      }
      floor() {
        return this.loadFloor({
          counted: false,
          when: "fallback"
        });
      }
      markIncompatible({
        generation,
        reason,
        revert
      }) {
        const installKey = this.installKey(generation);
        if (installKey !== void 0 && revert !== void 0) {
          this.guard.hold({
            generation,
            label: revert.label,
            install: installKey,
            trigger: revert.trigger
          });
        }
        if (installKey !== void 0 && !this.isRejectedInstall(installKey)) {
          this.rememberRejection(installKey);
          this.options.log(`REJECTED generation ${shortGeneration(generation)} at run time: ${reason}`);
          if (this.lastServed()?.generation === generation) {
            try {
              clearLastServed(this.options.rootDir);
            } catch (error3) {
              this.options.log(`last-served record naming ${shortGeneration(generation)} not removed: ${errorMessage(error3)}`);
            }
          }
        }
        const active = this.current();
        if (active.info.generation !== generation) {
          return void 0;
        }
        if (active.info.source !== "installed") {
          this.options.log(`${describeHarness(active.info)} cannot serve this host (${reason}) and nothing lies below the floor to fall back to`);
          return void 0;
        }
        const fallback3 = this.loadFallback(active.info);
        this.active = fallback3;
        this.previousServed = void 0;
        this.options.log(`falling back ${describeHarness(active.info)} -> ${describeHarness(fallback3.info)}`);
        this.revertedFrom = generation;
        this.reportServe(fallback3, "revert", "turn");
        return fallback3;
      }
      loadFallback(from2) {
        const previous = this.previousServed;
        const candidates = [];
        if (previous !== void 0 && previous.source === "installed") {
          candidates.push({
            generation: previous.generation,
            what: "previous generation"
          });
        }
        const lastServed = this.lastServed();
        if (lastServed !== void 0) {
          candidates.push({
            generation: lastServed.generation,
            what: "last served generation"
          });
        }
        const seen = new Set([from2.generation]);
        for (const {
          generation,
          what
        } of candidates) {
          if (seen.has(generation)) {
            continue;
          }
          seen.add(generation);
          try {
            return this.loadGeneration(generation, "fallback");
          } catch (error3) {
            this.options.log(`${what} ${shortGeneration(generation)} cannot serve as the fallback: ${errorMessage(error3)}`);
          }
        }
        return this.loadFloor({
          when: "fallback"
        });
      }
      installKey(generation) {
        if (!isPlainDirectoryName(generation)) {
          return `pointer:${generation}`;
        }
        let stat25;
        try {
          stat25 = fs29.statSync(path56.join(this.versionsDir, generation, MANIFEST_FILE));
        } catch (error3) {
          if (errnoCode(error3) !== "ENOENT" && errnoCode(error3) !== "ENOTDIR") {
            this.options.log(`manifest of ${shortGeneration(generation)} unreadable: ${errorMessage(error3)}`);
          }
          return void 0;
        }
        return `${generation}@${stat25.ino}:${stat25.mtimeMs}`;
      }
      isRejectedInstall(installKey) {
        return installKey !== void 0 && this.rejectedInstalls.has(installKey);
      }
      rememberRejection(installKey, refused) {
        if (installKey !== void 0) {
          this.rejectedInstalls.set(installKey, refused);
        }
      }
      rememberedRefusal(installKey) {
        return installKey === void 0 ? void 0 : this.rejectedInstalls.get(installKey);
      }
      loadGeneration(generation, when) {
        if (this.loadingGenerations.has(generation)) {
          throw new HarnessLoadInFlightError(generation);
        }
        this.loadingGenerations.add(generation);
        try {
          return this.loadStagedGeneration(generation, when);
        } finally {
          this.loadingGenerations.delete(generation);
        }
      }
      loadStagedGeneration(generation, when) {
        if (!isPlainDirectoryName(generation)) {
          const refused = {
            verdict: "refused",
            reason: "pointer"
          };
          this.reportLoad({
            module: {
              generation,
              source: "installed"
            },
            channel: this.readChannel(),
            sequence: void 0,
            when,
            ...refused
          });
          throw failedWith(new HarnessRejectedError("pointer is not a plain directory name"), refused);
        }
        const dir = path56.join(this.versionsDir, generation);
        if (!fs29.existsSync(path56.join(dir, MANIFEST_FILE))) {
          throw new HarnessNotInstalledError(dir);
        }
        const installKey = this.installKey(generation);
        if (this.isRejectedInstall(installKey)) {
          this.reportLoad({
            module: {
              generation,
              source: "installed"
            },
            channel: this.readChannel(),
            sequence: this.installedSequence(dir),
            when,
            verdict: "refused",
            reason: "rejected_earlier"
          });
          throw failedWith(new HarnessRejectedError("rejected earlier by this host and not re-staged since"), this.rememberedRefusal(installKey) ?? {
            verdict: "refused",
            reason: "rejected_earlier"
          });
        }
        this.reportLostHosts();
        if (installKey !== void 0) {
          this.refuseIfHeld({
            generation,
            install: installKey
          }, dir, when);
        }
        this.claimed.add(generation);
        this.writeServingMarker();
        if (this.servingProblem !== void 0) {
          this.claimed.delete(generation);
          throw new HarnessNotClaimedError({
            dir,
            marker: servingPath(this.options.rootDir, process.pid),
            problem: this.servingProblem
          });
        }
        let loaded;
        const attempt = installKey ?? `${generation}@unknown`;
        this.guard.begin({
          generation,
          install: attempt
        }, "evaluate");
        try {
          loaded = this.loadFrom({
            dir,
            source: "installed",
            expectedGeneration: generation,
            when
          });
        } catch (error3) {
          this.claimed.delete(generation);
          this.writeServingMarker();
          throw error3;
        } finally {
          this.guard.end(attempt, "evaluate");
        }
        this.claimed.delete(generation);
        this.live.set(loaded.harness, loaded.info.generation);
        this.writeServingMarker();
        return loaded;
      }
      refuseIfHeld({
        generation,
        install
      }, dir, when) {
        let held = this.guard.held(install);
        if (held === void 0) {
          held = this.guard.crashLoop({
            generation,
            install,
            label: () => this.labelOf(dir)
          });
          if (held !== void 0) {
            this.pendingReverts.push({
              module: {
                generation,
                label: held.label,
                source: "installed"
              },
              channel: this.readChannel(),
              sequence: this.installedSequence(dir),
              trigger: "crash_loop"
            });
          }
        }
        if (held === void 0) {
          return;
        }
        this.rememberRejection(install);
        this.reportLoad({
          module: {
            generation,
            source: "installed"
          },
          channel: this.readChannel(),
          sequence: this.installedSequence(dir),
          when,
          verdict: "refused",
          reason: "rejected_earlier"
        });
        throw new HarnessRevertHeldError(held);
      }
      labelOf(dir) {
        try {
          return readManifest3(dir).label;
        } catch (error3) {
          this.options.log(`manifest in ${dir} unreadable for its label: ${errorMessage(error3)}`);
          return "unknown";
        }
      }
      turnStarted(module2) {
        const installKey = this.unfinishedInstall(module2);
        if (installKey !== void 0) {
          this.guard.turnStarted({
            generation: module2.generation,
            install: installKey
          });
        }
      }
      turnSettled(module2) {
        const installKey = this.unfinishedInstall(module2);
        if (installKey !== void 0) {
          this.guard.turnSettled(installKey);
        }
      }
      unfinishedInstall(module2) {
        return module2.source === "installed" && !this.completedHere.has(module2.generation) ? this.installKey(module2.generation) : void 0;
      }
      removeAttemptMarks() {
        this.guard.removeMine();
      }
      release(active) {
        this.composed.delete(active.harness);
        active.harness.dispose();
        if (this.live.delete(active.harness)) {
          this.writeServingMarker();
        }
      }
      markComposed(harness) {
        this.composed.add(harness);
      }
      releaseExcept(keep) {
        const released = [];
        for (const [harness, generation] of [...this.live.entries()]) {
          if (harness === keep || this.composed.has(harness)) {
            continue;
          }
          harness.dispose();
          this.live.delete(harness);
          released.push(generation);
        }
        if (released.length > 0) {
          this.writeServingMarker();
        }
        return released;
      }
      serving() {
        return [...new Set(this.live.values())].sort();
      }
      writeServingMarker() {
        const generations = new Set([...this.serving(), ...this.claimed]);
        if (generations.size > 0 && this.previousServed?.source === "installed") {
          generations.add(this.previousServed.generation);
        }
        try {
          if (generations.size === 0) {
            removeServing(this.options.rootDir);
            loadersWithServingMarker.delete(this);
          } else {
            writeServing(this.options.rootDir, [...generations].sort());
            removeServingMarkersAtExit(this);
            this.reportedWriteFailures.delete("serving_marker");
          }
          this.servingProblem = void 0;
        } catch (error3) {
          const problem = errorMessage(error3);
          if (this.servingProblem !== problem) {
            this.servingProblem = problem;
            this.options.log(`serving marker ${servingPath(this.options.rootDir, process.pid)} not written: ${problem}; no other installed generation is loaded until it is`);
          }
          this.reportWriteFailure("serving_marker", error3);
        }
      }
      removeServingMarker() {
        try {
          removeServing(this.options.rootDir);
        } catch (error3) {
          this.servingProblem = errorMessage(error3);
        }
      }
      servedNatives(declared) {
        const host = this.hostNatives();
        const served = {};
        const unserved = [];
        for (const name17 of declared) {
          const file = host[name17];
          if (file === void 0) {
            unserved.push(name17);
          } else {
            served[name17] = file;
          }
        }
        if (unserved.length > 0) {
          this.options.log(`natives ${unserved.join(", ")} are declared but not shipped by this host; requiring them fails`);
        }
        return served;
      }
      hostNatives() {
        if (this.resolvedHostNatives === void 0) {
          const resolved = this.options.hostNatives ?? resolveHostNatives();
          this.resolvedHostNatives = resolved;
          const missing = HOST_PROVIDED_NATIVES.filter(name17 => resolved[name17] === void 0);
          this.options.log(`host natives, by path from the loader: ${describeHostNatives(resolved)}${missing.length === 0 ? "" : `; not found in this host: ${missing.join(", ")}`}`);
        }
        return this.resolvedHostNatives;
      }
      loadFrom({
        dir,
        source,
        expectedGeneration,
        counted = true,
        when
      }) {
        const started = performance.now();
        const channel = this.readChannel();
        const sequence = source === "installed" ? this.installedSequence(dir) : void 0;
        let generation = expectedGeneration ?? "unknown";
        let reason = "manifest";
        try {
          let manifest = readManifest3(dir);
          generation = expectedGeneration ?? manifest.generation;
          reason = "generation";
          if (expectedGeneration !== void 0 && manifest.generation !== expectedGeneration) {
            throw new HarnessRejectedError(`manifest names generation ${shortGeneration(manifest.generation)}`);
          }
          const {
            signatures
          } = this.options;
          if (source === "installed" && signatures !== void 0) {
            reason = "signature";
            manifest = this.signedManifest(dir, manifest, signatures);
          }
          reason = "revision";
          try {
            checkCompatibility(manifest);
          } catch (error3) {
            if (error3 instanceof ManifestError && (error3.check === "revision" || error3.check === "capabilities" || error3.check === "natives")) {
              reason = error3.check;
            }
            throw error3;
          }
          if (source === "installed") {
            reason = "client";
            checkClient(manifest, this.clientVersionFor(manifest));
            reason = "floor";
            const refusal = selectionRefusal({
              version: this.options.clientVersion,
              builtAt: this.floorBuiltAt()
            }, selectionModuleOf(manifest), {
              lastServed: lastServedModule({
                versionsDir: this.versionsDir,
                generation: this.lastServed()?.generation
              })
            });
            if (refusal !== void 0) {
              reason = refusal.check;
              throw new ManifestError(refusal.message, refusal.check);
            }
          }
          reason = "payload";
          checkPayload(dir, manifest);
          const natives = this.servedNatives(manifest.natives);
          (0, import_node_worker_threads.setEnvironmentData)(workerNativesKey(dir), natives);
          reason = "evaluate";
          const entry = loadPackedEntry({
            dir,
            entryFile: manifest.entry,
            sha256: manifest.files[manifest.entry].sha256,
            natives,
            declaredNatives: manifest.natives
          });
          const build2 = {
            generation: manifest.generation,
            label: manifest.label,
            commit: manifest.commit,
            builtAt: manifest.builtAt,
            source
          };
          const harness = moduleHarness(entry, build2, channel, manifest.capabilities, this.options.log);
          reason = "describe";
          const capabilities = checked(harness, () => {
            const described = checkRevision(entry, harness);
            const undeclared = described.capabilities.filter(capability => !manifest.capabilities.includes(capability));
            const missing = manifest.capabilities.filter(capability => !described.capabilities.includes(capability));
            if (undeclared.length > 0 || missing.length > 0) {
              throw new HarnessRejectedError(`describe() capabilities [${described.capabilities.join(", ")}] differ from the manifest's [${manifest.capabilities.join(", ")}]`);
            }
            return new Set(described.capabilities);
          });
          this.options.log(`loaded ${describeHarness(build2)} from ${dir} in ${Math.round(performance.now() - started)} ms; ${Object.keys(manifest.files).length} files verified by hash`);
          if (counted) {
            this.reportLoad({
              module: build2,
              channel,
              sequence,
              when,
              verdict: "loaded",
              reason: "none"
            });
          }
          return {
            info: build2,
            harness,
            capabilities,
            channel,
            sequence
          };
        } catch (error3) {
          if (source === "installed" && installVanished(dir)) {
            throw new HarnessNotInstalledError(dir, {
              why: "was removed while it loaded"
            });
          }
          const failure2 = failedLoad(reason, error3);
          if (counted) {
            this.reportLoad({
              module: {
                generation,
                source
              },
              channel,
              sequence,
              when,
              ...failure2
            });
          }
          throw failedWith(error3, failure2);
        }
      }
      loadFloor({
        counted = true,
        when
      }) {
        const floor2 = this.loadPackedOrStaticFloor(counted, when);
        this.announce(floor2.info);
        return floor2;
      }
      loadPackedOrStaticFloor(counted, when) {
        const {
          floorDir,
          staticFloor
        } = this.options;
        if (floorDir !== void 0 && fs29.existsSync(floorDir)) {
          try {
            return this.loadFrom({
              dir: floorDir,
              source: "floor",
              counted,
              when
            });
          } catch (error3) {
            this.options.log(`packed floor at ${floorDir} rejected: ${errorMessage(error3)} \u2014 falling back to the statically linked floor`);
          }
        }
        const build2 = this.staticFloorBuild();
        const channel = this.readChannel();
        let reason = "evaluate";
        try {
          const harness = moduleHarness(staticFloor, build2, channel, Object.values(HARNESS_CAPABILITIES), this.options.log);
          reason = "describe";
          const described = checked(harness, () => checkRevision(staticFloor, harness));
          const info2 = described.harness;
          this.options.log(`floor: ${describeHarness(info2)}`);
          if (counted) {
            this.reportLoad({
              module: info2,
              channel,
              sequence: void 0,
              when,
              verdict: "loaded",
              reason: "none"
            });
          }
          return {
            info: info2,
            harness,
            capabilities: new Set(described.capabilities),
            channel,
            sequence: void 0
          };
        } catch (error3) {
          if (counted) {
            this.reportLoad({
              module: build2,
              channel,
              sequence: void 0,
              when,
              ...failedLoad(reason, error3)
            });
          }
          throw error3;
        }
      }
      signedManifest(dir, read, policy) {
        const manifestPath = path56.join(dir, MANIFEST_FILE);
        const bytes = readBoundedFile(manifestPath, MANIFEST_LIMITS.manifestBytes);
        if (bytes === void 0) {
          throw new HarnessRejectedError(`${MANIFEST_FILE} is gone`);
        }
        const verdict = verifyManifestSignature({
          manifest: bytes,
          signature: readManifestSignature(dir),
          keys: policy.keys
        });
        const said = `generation ${shortGeneration(read.generation)} ${describeSignatureVerdict(verdict)}`;
        if (verdict.status === "valid") {
          const signed = parseManifestText(bytes, manifestPath);
          if (signed.generation !== read.generation) {
            throw new HarnessRejectedError(`${MANIFEST_FILE} changed while it was read`);
          }
          this.options.log(`signature: ${said}`);
          return signed;
        }
        if (policy.enforce) {
          throw new HarnessRejectedError(`signature: ${said}`);
        }
        const key = `${read.generation} ${verdict.status}`;
        if (this.reportedSignature !== key) {
          this.reportedSignature = key;
          this.options.log(`signature not enforced in this build: ${said}; loading it anyway`);
        }
        return read;
      }
    };
  }
});