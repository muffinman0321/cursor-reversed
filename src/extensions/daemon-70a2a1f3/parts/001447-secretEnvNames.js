function secretEnvNames(content) {
  const names3 = new Set(PRIVATE_INFERENCE_CREDENTIAL_ENV_NAMES);
  for (const name17 of collectPrivateInferenceEnvKeyNames(content)) {
    names3.add(name17);
  }
  return names3;
}
function addSecret(secrets, value) {
  if (value !== void 0 && value.length > 0) {
    secrets.add(value);
  }
}
function tryParseCatalog(env, configFile, content) {
  try {
    return parsePrivateInferenceCatalog({
      configFileContent: content,
      configFilePath: configFile.path,
      env
    });
  } catch (error3) {
    if (error3 instanceof Error) {
      return void 0;
    }
    throw error3;
  }
}
function readTomlOrUndefined(path57) {
  try {
    return (0, import_node_fs10.readFileSync)(path57, "utf8");
  } catch (error3) {
    if (error3 instanceof Error && "code" in error3 && typeof error3.code === "string") {
      return void 0;
    }
    throw error3;
  }
}
function writeStderr(message) {
  process.stderr.write(`${message}
`);
}
var import_node_path98 = require("node:path");
init_listen();
init_session_storage();
var AGENT_HOST_DAEMON_HOSTED_MCP_ROUTING_ENV = "AGENT_HOST_DAEMON_HOSTED_MCP_ROUTING";
function parseDaemonProcessArgs(argv, env = process.env) {
  const flags = collectFlags(argv);
  if (flags.has("help") || flags.has("h")) {
    return placeholderHelpArgs();
  }
  const dev = flags.has("dev");
  const localLoop = flags.has("local-loop");
  const updaterEnabled = flags.has("updater");
  const enableSurfaceTestHooks = flags.has("surface-test-hooks");
  const homeDir = homeDirFromEnv(env);
  const listen = parseListenFromFlags(flags, env, dev, homeDir);
  const agentsDir = parseAgentsDirFromFlags(flags, dev, homeDir);
  const projectDirFlag = firstFlag(flags, "project-dir");
  const projectDirOverride = projectDirFlag === void 0 ? void 0 : (0, import_node_path98.resolve)(projectDirFlag);
  const blobsDir = resolveDaemonStorageDir({
    storageDir: firstFlag(flags, "blobs-dir"),
    env,
    agentsDir
  });
  const surfaceOwnsBackgroundWakeups = resolveSurfaceOwnsBackgroundWakeups(flags, localLoop);
  const bindSpawnDemoShell = flags.has("bind-spawn-demo-shell");
  const nativeCloudSubagents = flags.has("native-cloud-subagents");
  const allowAncestorSubagentFollowups = flags.has("allow-ancestor-subagent-followups");
  const hostedMcpRouting = flags.has("hosted-mcp-routing") || env[AGENT_HOST_DAEMON_HOSTED_MCP_ROUTING_ENV] === "1";
  return {
    listen,
    help: false,
    enableSurfaceTestHooks: enableSurfaceTestHooks ? true : void 0,
    bindSpawnDemoShell,
    metrics: flags.has("metrics"),
    stitch: {
      agentsDir,
      dev,
      localLoop: localLoop ? true : void 0,
      updaterEnabled: updaterEnabled ? true : void 0,
      projectDirOverride,
      modelId: firstFlag(flags, "model-id"),
      blobsDir,
      ...(surfaceOwnsBackgroundWakeups === true ? {
        surfaceOwnsBackgroundWakeups: true
      } : {}),
      ...(nativeCloudSubagents ? {
        nativeCloudSubagents: true
      } : {}),
      ...(allowAncestorSubagentFollowups ? {
        allowAncestorSubagentFollowups: true
      } : {}),
      ...(hostedMcpRouting ? {
        hostedMcpRouting: true
      } : {})
    }
  };
}
function daemonUsage() {
  return ["Usage: agent-host-daemon [options]", "", "Options:", "  --listen <unix:///path>                   Listen address (default ~/.cursor-agents/daemon.sock)", "  --socket <path>                           Unix socket path shorthand", "  --dev                                     Use ~/.cursor-agents-dev for the socket, storage, and project scratch", "  --local-loop                              Route agent turns through @anysphere/agent-host/local-loop", "  --updater                                 Enable Agent Host updater apply (client gate agent_host_updater)", "  --project-dir <abs-path>                  Scratch dir override for every session (default per session under ~/.cursor-agents/projects/<slug>)", "  --blobs-dir <abs-path>                    Storage dir for data.sqlite and sessions/ (default ~/.cursor-agents)", "  --agents-dir <abs-path>                   Daemon home for the MCP grant store and per-session scratch (default ~/.cursor-agents, or ~/.cursor-agents-dev with --dev)", "  --model-id <id>                           Optional default model id", "  --surface-owns-background-wakeups         Packaged listen default: host does not own background wakeups", "  --no-surface-owns-background-wakeups      Leave surfaceOwnsBackgroundWakeups unset (local-loop / scripted)", "  --bind-spawn-demo-shell                   Debug-only: bind SpawnDemoShell on the unix socket", "  --native-cloud-subagents                   Use the host native cloud engine instead of hopping cloud_subagent", "  --allow-ancestor-subagent-followups       Let a Task follow-up name any descendant subagent, not only a direct child (CLI/TUI launchers)", "  --hosted-mcp-routing                      Dogfood: route server-placed MCP through McpToolService for every session (or AGENT_HOST_DAEMON_HOSTED_MCP_ROUTING=1)", "  --metrics                                 Send Agent Host client metrics to Cursor's MetricsService (off by default)", "  --help                                    Show this help"].join("\n");
}
function resolveSurfaceOwnsBackgroundWakeups(flags, localLoop) {
  if (flags.has("surface-owns-background-wakeups")) {
    return true;
  }
  if (localLoop || flags.has("no-surface-owns-background-wakeups")) {
    return void 0;
  }
  return true;
}
function parseAgentsDirFromFlags(flags, dev, homeDir) {
  const flag = firstFlag(flags, "agents-dir");
  if (flag === void 0) {
    return cursorAgentsDir({
      dev,
      homeDir
    });
  }
  if (!(0, import_node_path98.isAbsolute)(flag)) {
    throw new Error(`--agents-dir must be absolute: ${flag}`);
  }
  return (0, import_node_path98.resolve)(flag);
}
function parseListenFromFlags(flags, env, dev, homeDir) {
  const listen = firstFlag(flags, "listen") ?? env.AGENT_HOST_DAEMON_LISTEN;
  if (listen !== void 0) {
    return parseListenAddress(listen);
  }
  const socket = firstFlag(flags, "socket");
  if (socket !== void 0) {
    return parseListenAddress((0, import_node_path98.isAbsolute)(socket) ? socket : `unix://${socket}`);
  }
  return defaultUnixListenAddress({
    dev,
    homeDir
  });
}
function collectFlags(argv) {
  const flags = new Map();
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? "";
    if (arg === "--") {
      continue;
    }
    if (arg === "--help" || arg === "-h") {
      flags.set("help", [""]);
      continue;
    }
    if (arg === "--dev") {
      flags.set("dev", [""]);
      continue;
    }
    if (arg === "--local-loop") {
      flags.set("local-loop", [""]);
      continue;
    }
    if (arg === "--updater") {
      flags.set("updater", [""]);
      continue;
    }
    if (arg === "--surface-test-hooks") {
      flags.set("surface-test-hooks", [""]);
      continue;
    }
    if (arg === "--surface-owns-background-wakeups") {
      flags.set("surface-owns-background-wakeups", [""]);
      continue;
    }
    if (arg === "--no-surface-owns-background-wakeups") {
      flags.set("no-surface-owns-background-wakeups", [""]);
      continue;
    }
    if (arg === "--bind-spawn-demo-shell") {
      flags.set("bind-spawn-demo-shell", [""]);
      continue;
    }
    if (arg === "--native-cloud-subagents") {
      flags.set("native-cloud-subagents", [""]);
      continue;
    }
    if (arg === "--allow-ancestor-subagent-followups") {
      flags.set("allow-ancestor-subagent-followups", [""]);
      continue;
    }
    if (arg === "--hosted-mcp-routing") {
      flags.set("hosted-mcp-routing", [""]);
      continue;
    }
    if (arg === "--metrics") {
      flags.set("metrics", [""]);
      continue;
    }
    if (!arg.startsWith("--")) {
      throw new Error(`unexpected argument: ${arg}`);
    }
    const key = arg.slice(2);
    rejectRemovedDaemonFlag(key);
    const value = argv[i + 1];
    if (value === void 0 || value.startsWith("--")) {
      throw new Error(`missing value for --${key}`);
    }
    i += 1;
    const existing = flags.get(key) ?? [];
    existing.push(value);
    flags.set(key, existing);
  }
  return flags;
}
function rejectRemovedDaemonFlag(key) {
  if (key === "test-named-policy") {
    throw new Error('daemon no longer accepts --test-named-policy; integration tests use startStitchedHost({ permissions: "interactive" })');
  }
  if (key === "workspace") {
    throw new Error("daemon no longer accepts --workspace; pass session_options.workspace_paths on CreateSession");
  }
  if (key === "tcp" || key === "insecure-bind") {
    throw new Error("tcp listen is not supported; use a unix socket so only this user can connect");
  }
  if (key === "token" || key === "token-file") {
    throw new Error("daemon RPC no longer uses a bearer token; the unix socket is restricted to this user");
  }
}
function firstFlag(flags, key) {
  return flags.get(key)?.[0];
}
function placeholderHelpArgs() {
  return {
    listen: {
      kind: "unix",
      path: "/tmp/agent-host-daemon-help.sock"
    },
    help: true,
    bindSpawnDemoShell: false,
    metrics: false,
    stitch: {
      agentsDir: cursorAgentsDir(),
      blobsDir: cursorAgentsDir(),
      dev: false
    }
  };
}
init_unix_socket();
var STORAGE_ROOT_LOCK_FILENAME = ".agent-host-daemon-lock.sqlite";
var SQLITE_BUSY2 = 5;
var SQLITE_LOCKED2 = 6;
async function runDaemonProcess(argv, env = process.env, io2 = process, deps = {}) {
  let args;
  try {
    args = parseDaemonProcessArgs(argv, env);
  } catch (error3) {
    io2.stderr.write(`${error3 instanceof Error ? error3.message : String(error3)}
`);
    io2.stderr.write(`${daemonUsage()}
`);
    return 2;
  }
  if (args.help) {
    io2.stdout.write(`${daemonUsage()}
`);
    return 0;
  }
  let storageRootLock;
  let metrics;
  try {
    const rootLock = await acquireStorageRootLock(args.stitch.blobsDir);
    storageRootLock = rootLock;
    metrics = new (await Promise.resolve().then(() => (init_daemon_metrics(), daemon_metrics_exports))).DaemonMetrics(args.metrics);
    const releaseStorageRootAndExit = () => {
      void rootLock.release().finally(() => metrics?.dispose()).finally(() => {
        process.exit(0);
      });
    };
    const startAgentHostDaemon2 = deps.startAgentHostDaemon ?? (await Promise.resolve().then(() => (init_daemon(), daemon_exports))).startAgentHostDaemon;
    const resolvePrivateInference = deps.resolvePrivateInference ?? resolveDaemonPrivateInferenceActivation;
    const stitch = await stitchWithPrivateInference({
      ...args.stitch,
      metrics
    }, env, resolvePrivateInference);
    const daemon = await startAgentHostDaemon2({
      listen: args.listen,
      stitch,
      enableSurfaceTestHooks: args.enableSurfaceTestHooks === true,
      ...(args.bindSpawnDemoShell === true ? {
        bindSpawnDemoShell: args.bindSpawnDemoShell
      } : {}),
      onRpcShutdownComplete: releaseStorageRootAndExit
    });
    io2.stdout.write(`listening ${formatListenAddress(daemon.listen)}
`);
    io2.stderr.write(`agent-host-daemon ready at ${performance.now().toFixed(1)}ms
`);
    process.on("unhandledRejection", reason => {
      reportUnhandledRejection(reason, io2.stderr, metrics);
    });
    const stop = () => {
      void daemon.stop().finally(releaseStorageRootAndExit);
    };
    process.once("SIGINT", stop);
    process.once("SIGTERM", stop);
    await new Promise(() => {});
    return 0;
  } catch (error3) {
    await storageRootLock?.release();
    io2.stderr.write(`${error3 instanceof Error ? error3.message : String(error3)}
`);
    void metrics?.dispose();
    return 1;
  }
}
function reportUnhandledRejection(reason, stderr, metrics) {
  const detail = reason instanceof Error ? reason.stack ?? `${reason.name}: ${reason.message}` : String(reason);
  stderr.write(`agent-host-daemon: unhandled rejection: ${detail}
`);
  metrics?.increment({
    stat: "agent_host.daemon.unhandled_rejection",
    tags: {
      error: reason instanceof Error ? reason.name : typeof reason
    }
  });
}
async function stitchWithPrivateInference(stitch, env, resolvePrivateInference) {
  const usingDefaultResolver = resolvePrivateInference === resolveDaemonPrivateInferenceActivation;
  const credentialManager = usingDefaultResolver ? credentialManagerForEnablement(stitch) : void 0;
  const privateInference = credentialManager !== void 0 ? await resolveDaemonPrivateInferenceActivation(env, {
    getAccessToken: () => credentialManager.getAccessToken(),
    dashboardEndpoint: stitch.network?.kind === "builtin" ? stitch.network.backendUrl : void 0
  }) : await resolvePrivateInference(env);
  if (privateInference === void 0) {
    return stitch;
  }
  if (stitch.localLoop !== true) {
    throw new Error("private inference requires --local-loop (or stitch.localLoop: true); refusing to start without it");
  }
  return {
    ...stitch,
    ...(credentialManager !== void 0 && stitch.network === void 0 ? {
      network: {
        kind: "builtin",
        credentialManager
      }
    } : {}),
    piOptions: privateInference
  };
}
function credentialManagerForEnablement(stitch) {
  if (stitch.network?.kind === "builtin") {
    return stitch.network.credentialManager;
  }
  return createMemoryCredentialManager();
}
async function acquireStorageRootLock(storageDir) {
  const storageRoot = (0, import_node_path109.resolve)(storageDir);
  (0, import_node_fs48.mkdirSync)(storageRoot, {
    recursive: true,
    mode: UNIX_SOCKET_PARENT_MODE
  });
  const path57 = (0, import_node_path109.join)(storageRoot, STORAGE_ROOT_LOCK_FILENAME);
  const fd = (0, import_node_fs48.openSync)(path57, import_node_fs48.constants.O_CREAT | import_node_fs48.constants.O_RDWR | import_node_fs48.constants.O_NOFOLLOW, 384);
  (0, import_node_fs48.closeSync)(fd);
  const database = new import_node_sqlite.DatabaseSync(path57);
  try {
    database.exec("PRAGMA busy_timeout=0; BEGIN EXCLUSIVE");
  } catch (error3) {
    database.close();
    const {
      sqliteErrcode
    } = errorCode(error3);
    if (sqliteErrcode === SQLITE_BUSY2 || sqliteErrcode === SQLITE_LOCKED2) {
      throw new Error(`agent-host-daemon storage root is already owned by another daemon: ${storageRoot}`, {
        cause: error3
      });
    }
    throw error3;
  }
  let released = false;
  return {
    release: async () => {
      if (released) {
        return;
      }
      released = true;
      try {
        database.exec("ROLLBACK");
      } finally {
        database.close();
      }
    }
  };
}
var enteredAtMs = performance.now();
process.stderr.write(`agent-host-daemon entered at ${enteredAtMs.toFixed(1)}ms
`);
void runDaemonProcess(process.argv.slice(2)).then(exitCode => {
  if (exitCode !== 0) {
    process.exit(exitCode);
  }
});