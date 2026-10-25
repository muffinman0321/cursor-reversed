function cg0() {
  return [EX(pU, 0), EX("createCloudWorkspace", 0, pU), M2("createCloudWorkspace", 200, "$ python3 -u scripts/setup/cloud_mini_init.py --allocate-workspace"), M2("createCloudWorkspace", 400, "Requesting cloud workspace capacity"), M2("createCloudWorkspace", 650, "Starting Docker service..."), M2("createCloudWorkspace", 850, "Waiting for Docker to be accessible..."), M2("createCloudWorkspace", 950, "Docker start command completed for cloud environment (ready=true)"), IX("createCloudWorkspace", 1e3), EX("provisionSandbox", 1e3, pU), M2("provisionSandbox", 1300, "Provisioning sandbox"), c$f("provisionSandbox", 2e3, UCt.WARN, "Cursor could not use the preferred workspace snapshot, so setup continued from the default workspace image. Network egress is restricted; some hosts may be unreachable."), IX("provisionSandbox", 2e3), EX("setUpRepository", 2e3, pU), M2("setUpRepository", 2300, "$ git fetch --depth=1 origin"), M2("setUpRepository", 2600, "$ git checkout HEAD"), M2("setUpRepository", 2850, "HEAD is now at 9f2c1ab Update README"), IX("setUpRepository", 3e3), EX("installDependencies", 3e3, pU), M2("installDependencies", 3300, "$ pnpm install --frozen-lockfile"), M2("installDependencies", 3600, "Packages: +1423"), M2("installDependencies", 3850, "Done in 11.2s"), IX("installDependencies", 4e3), EX("completeSetup", 4e3, pU), IX("completeSetup", 4500), IX(pU, 5500)];
}
function ug0() {
  return [EX(pU, 0), EX("createCloudWorkspace", 0, pU), IX("createCloudWorkspace", 1e3), EX("restoreWorkspaceFiles", 1e3, pU), IX("restoreWorkspaceFiles", 2e3), EX("setUpRepository", 2e3, pU), M2("setUpRepository", 2300, "$ git fetch --depth=1 origin"), M2("setUpRepository", 2700, "fatal: unable to access GitHub: Could not resolve host", MFe.ERROR), c$f("setUpRepository", 2900, UCt.ERROR, "Unable to reach GitHub during checkout. Cursor could not finish environment setup. Please review network access, credentials, and environment setup and retry."), IX("setUpRepository", 3e3, xqt.FAILURE), IX(pU, 3e3, xqt.FAILURE)];
}
function dg0(t) {
  return h$f[t]();
}
var u$f,
  d$f,
  pU,
  h$f,
  hg0 = L({
    "waterfallFixtures.js"() {
      "use strict";

      E(), hr(), lwi(), u$f = {
        prepareEnvironment: oL.ENVIRONMENT,
        createCloudWorkspace: oL.CREATE_CLOUD_WORKSPACE,
        provisionSandbox: oL.PROVISION_SANDBOX,
        restoreWorkspaceFiles: oL.RESTORE_WORKSPACE_FILES,
        setUpRepository: oL.SETUP_REPOSITORY,
        installDependencies: oL.INSTALL_DEPENDENCIES,
        runWorkspaceSetup: oL.RUN_WORKSPACE_SETUP,
        startAgentServices: oL.START_AGENT_SERVICES,
        installExtensions: oL.INSTALL_EXTENSIONS,
        completeSetup: oL.COMPLETE
      }, d$f = Date.UTC(2026, 5, 2, 5, 0, 0), pU = "prepareEnvironment", h$f = {
        happyPath: lg0,
        warning: cg0,
        error: ug0
      };
    }
  });
function pg0(t) {
  return p$f[t];
}
function mg0(t) {
  if (t === void 0 || t === "") return;
  const e = t.indexOf(":"),
    n = e === -1 ? t : t.slice(0, e);
  return m$f[n];
}
function fg0(t) {
  return t?.startsWith("checkpointPod") === !0;
}
function g0l(t, e) {
  if (t in v0l) return v0l[t];
  const n = gg0(t, e);
  return {
    runningLabel: n,
    doneLabel: n
  };
}
function gg0(t, e) {
  if (e !== void 0 && e !== "") return e;
  const n = t.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim();
  return n === "" ? "Working" : n.charAt(0).toUpperCase() + n.slice(1);
}
var v0l,
  Mlt,
  p$f,
  m$f,
  f$f = L({
    "waterfallTaxonomy.js"() {
      "use strict";

      E(), _a(), lwi(), v0l = Nyd, Mlt = Lyd, p$f = {
        [oL.ENVIRONMENT]: "prepareEnvironment",
        [oL.CREATE_CLOUD_WORKSPACE]: "createCloudWorkspace",
        [oL.PROVISION_SANDBOX]: "provisionSandbox",
        [oL.RESTORE_WORKSPACE_FILES]: "restoreWorkspaceFiles",
        [oL.DOCKER_BUILD]: "dockerBuild",
        [oL.SETUP_REPOSITORY]: "setUpRepository",
        [oL.INSTALL_DEPENDENCIES]: "installDependencies",
        [oL.RUN_WORKSPACE_SETUP]: "runWorkspaceSetup",
        [oL.START_AGENT_SERVICES]: "startAgentServices",
        [oL.INSTALL_EXTENSIONS]: "installExtensions",
        [oL.COMPLETE]: "completeSetup"
      }, m$f = {
        gitCheckout: "setUpRepository",
        install: "installDependencies",
        prepare: "runWorkspaceSetup",
        verify: "runWorkspaceSetup",
        start: "startAgentServices",
        checkpointPod: "saveSnapshot"
      };
    }
  });
function g$f(t) {
  const e = new Map();
  for (const M of t.spans) e.set(M.spanId, M);
  const n = new Map(),
    i = [];
  for (const M of t.spans) {
    const N = M.parentSpanId;
    if (N !== void 0 && N !== "" && e.has(N)) {
      const O = n.get(N) ?? [];
      O.push(M), n.set(N, O);
    } else i.push(M);
  }
  let r;
  for (const M of i) M.phaseType === oL.ENVIRONMENT && (r = M);
  const s = r ? Dlt(r.end?.timestamp) : void 0,
    o = (M, N) => {
      N.push(M);
      for (const O of n.get(M.spanId) ?? []) o(O, N);
      return N;
    },
    a = M => {
      const N = o(M, []),
        O = v$f(N.map(_$f)),
        U = Dlt(M.startTime),
        j = Dlt(M.end?.timestamp),
        $ = c(M),
        H = N.find(ee => _$f(ee) === "error"),
        W = Dlt(H?.status?.timestamp),
        z = j ?? (O === "error" ? W : void 0),
        K = U !== void 0 && z !== void 0 ? Math.max(0, z - U) : void 0,
        G = g0l($ ?? "", S$f(M)),
        Y = Dyd(G, O),
        Q = H !== void 0 ? b$f(H) : void 0,
        X = O === "warning" ? N.filter(ee => ee.status?.statusType === UCt.WARN && ee.status.message !== "").map(b$f) : [];
      return {
        spanId: M.spanId,
        categoryKey: $ ?? M.spanId,
        label: Y,
        status: O,
        startedAtMs: U,
        endedAtMs: z,
        durationMs: K,
        durationLabel: K === void 0 ? void 0 : CCi(K),
        showDuration: O !== "running" && K !== void 0,
        logs: u(M),
        warnings: X,
        warningCount: O === "warning" ? X.length : 0,
        error: O === "error" ? Q : void 0,
        children: []
      };
    },
    l = new Map(),
    c = M => {
      if (l.has(M.spanId)) return l.get(M.spanId);
      let N = y$f(M);
      if (N === void 0) {
        const O = new Set([M.spanId]);
        let U = M.parentSpanId;
        for (; U !== void 0 && U !== "" && !O.has(U);) {
          const j = e.get(U);
          if (j === void 0 || j.phaseType === oL.ENVIRONMENT || (O.add(U), N = y$f(j), N !== void 0)) break;
          U = j.parentSpanId;
        }
      }
      return l.set(M.spanId, N), N;
    },
    u = M => {
      const N = M.logs.map(bg0);
      for (const O of n.get(M.spanId) ?? []) N.push(...u(O));
      return N.sort((O, U) => (O.timestampMs ?? 0) - (U.timestampMs ?? 0)), N;
    },
    d = [];
  for (const M of i) M.phaseType === oL.ENVIRONMENT ? d.push(...(n.get(M.spanId) ?? [])) : d.push(M);
  const h = d.filter(M => c(M) !== void 0),
    p = M => {
      const N = M.map(a),
        O = N[0].categoryKey,
        U = v$f(N.map(X => X.status)),
        j = g0l(O, S$f(M[0])),
        $ = N.map(X => X.startedAtMs).filter(X => X !== void 0),
        H = $.length > 0 ? Math.min(...$) : void 0,
        W = N.map(X => X.endedAtMs).filter(X => X !== void 0),
        z = U !== "running" && W.length > 0 ? Math.max(...W) : void 0,
        K = H !== void 0 && z !== void 0 ? Math.max(0, z - H) : void 0,
        G = N.flatMap(X => X.warnings),
        Y = N.find(X => X.status === "error"),
        Q = N.flatMap(X => X.logs).sort((X, ee) => (X.timestampMs ?? 0) - (ee.timestampMs ?? 0));
      return {
        spanId: N[0].spanId,
        categoryKey: O,
        label: Dyd(j, U),
        status: U,
        startedAtMs: H,
        endedAtMs: z,
        durationMs: K,
        durationLabel: K === void 0 ? void 0 : CCi(K),
        showDuration: U !== "running" && K !== void 0,
        logs: Q,
        warnings: G,
        warningCount: U === "warning" ? G.length : 0,
        error: U === "error" ? Y?.error : void 0,
        children: []
      };
    },
    f = _g0(h, c).map(M => M.length === 1 ? a(M[0]) : p(M)),
    g = f.some(M => M.status === "running"),
    _ = f.some(M => M.status === "error"),
    b = f.reduce((M, N) => M + N.warningCount, 0),
    y = b > 0,
    S = !g && (r !== void 0 ? s !== void 0 : f.length > 0),
    k = _ ? "failed" : !S || f.length === 0 ? "setting-up" : y ? "ready-with-warnings" : "ready",
    T = f.find(M => M.status === "error")?.spanId,
    I = T === void 0 ? [] : [T],
    A = S || _ ? A0k({
      phases: t.spans.map(M => ({
        startMs: Dlt(M.startTime),
        endMs: Dlt(M.end?.timestamp) ?? Dlt(M.status?.timestamp)
      })),
      containerStartMs: r ? Dlt(r.startTime) : void 0,
      containerEndMs: s
    }) : void 0,
    P = A === void 0 ? void 0 : Math.max(0, A.endMs - A.startMs);
  return {
    buckets: f,
    overallStatus: k,
    headerLabel: kg0(k),
    totalSpan: A,
    totalDurationMs: P,
    totalDurationLabel: P === void 0 ? void 0 : CCi(P),
    totalWarningCount: b,
    isComplete: S,
    firstErrorSpanId: T,
    expandedSpanIds: I
  };
}
function vg0(t) {
  return !t.hasContent || t.hasRunningBucket ? !1 : t.hasWaterfallSpans ? t.waterfallModelComplete : t.legacyStartupCompleted;
}
function v$f(t) {
  return t.includes("error") ? "error" : t.includes("running") ? "running" : t.includes("warning") ? "warning" : "done";
}
function _g0(t, e) {
  const n = [];
  for (const i of t) {
    const r = e(i),
      s = n[n.length - 1];
    s !== void 0 && e(s[0]) === r ? s.push(i) : n.push([i]);
  }
  return n;
}
function _$f(t) {
  return t.status?.statusType === UCt.ERROR || t.end?.endStatus === xqt.FAILURE ? "error" : t.end !== void 0 ? t.status?.statusType === UCt.WARN ? "warning" : "done" : "running";
}
function b$f(t) {
  const e = t.status?.message ?? "",
    n = t.callToAction,
    i = n !== void 0 && n.callToAction.case === "openUrl" ? {
      url: n.callToAction.value.url,
      buttonText: n.callToAction.value.buttonText
    } : void 0;
  return {
    message: e,
    callToAction: i
  };
}
function y$f(t) {
  if (fg0(t.fallbackPhaseLabel)) return "saveSnapshot";
  if (t.phaseType !== oL.UNSPECIFIED) {
    const n = pg0(t.phaseType);
    if (n !== void 0) return n;
  }
  const e = t.spanState?.spanState.case;
  return e !== void 0 ? e : mg0(t.fallbackPhaseLabel);
}
function S$f(t) {
  if (t.fallbackPhaseLabel !== void 0 && t.fallbackPhaseLabel !== "") return t.fallbackPhaseLabel;
  const e = t.spanState?.spanState;
  if (e?.case === "gitRepoSetup") return e.value.repoDisplayName;
}
function bg0(t) {
  return {
    timestampMs: Dlt(t.timestamp),
    message: t.message,
    level: yg0(t.level)
  };
}
function yg0(t) {
  switch (t) {
    case MFe.ERROR:
      return "error";
    case MFe.WARN:
      return "warn";
    case MFe.DEBUG:
      return "debug";
    case MFe.INFO:
    case MFe.UNSPECIFIED:
      return "info";
    default:
      return "info";
  }
}
function Sg0(t) {
  const e = [];
  let n = !0,
    i;
  for (const r of t) {
    const s = r.status !== "running";
    (n || r.status === "error") && (e.push(r), r.status === "running" && n && i === void 0 && (i = r.spanId)), n = n && s;
  }
  return {
    visibleBuckets: e,
    activeBucketSpanId: i
  };
}
function kg0(t) {
  switch (t) {
    case "failed":
      return Mlt.failed;
    case "ready":
      return Mlt.ready;
    case "ready-with-warnings":
      return Mlt.readyWithWarnings;
    case "setting-up":
      return Mlt.settingUp;
    default:
      return Mlt.settingUp;
  }
}
function Dlt(t) {
  if (t === void 0) return;
  const e = t.toDate().getTime();
  return Number.isFinite(e) ? e : void 0;
}
var k$f = L({
  "waterfallViewModel.js"() {
    "use strict";

    E(), _a(), zo(), lwi(), f$f();
  }
});
function _0l(t) {
  if (typeof t == "number") return Number.isFinite(t) ? t : void 0;
  if (typeof t == "bigint") return t > BigInt(Number.MAX_SAFE_INTEGER) || t < BigInt(Number.MIN_SAFE_INTEGER) ? void 0 : Number(t);
  if (typeof t == "string") {
    const e = Number(t);
    return Number.isFinite(e) ? e : void 0;
  }
}
function Afs(t) {
  if (typeof t == "number") return Number.isFinite(t) ? t : void 0;
  if (typeof t == "bigint") return Number(t);
  if (typeof t == "string") {
    const e = Number(t);
    return Number.isFinite(e) ? e : void 0;
  }
}
function wg0(t) {
  return t === Mot.UNSPECIFIED ? void 0 : t;
}
function Z4e() {
  return {
    show: !1,
    startedAtMs: void 0,
    completedAtMs: void 0,
    status: "not_started"
  };
}
function CPn() {
  return {
    ...Z4e(),
    currentLogIndex: 0,
    commands: [],
    installOutputRouting: "unknown"
  };
}
function Cg0() {
  return w$f({
    show: !1,
    phaseOrder: [],
    substates: {
      hydration: Z4e(),
      repoStateLock: Z4e(),
      repositorySetup: {
        ...Z4e(),
        cloneStartedAtMs: void 0,
        cloneCompletedAtMs: void 0,
        checkoutStartedAtMs: void 0,
        checkoutCompletedAtMs: void 0
      },
      imagePull: Z4e(),
      build: Z4e(),
      prepare: CPn(),
      installDependencies: CPn(),
      install: CPn(),
      verify: CPn(),
      start: CPn(),
      extensionInstall: Z4e(),
      snapshot: Z4e(),
      postStart: CPn(),
      extensionStart: Z4e(),
      waitingForWorker: {
        ...Z4e(),
        retryCount: void 0,
        maxRetries: void 0,
        waitReason: void 0
      },
      completion: {
        ...Z4e(),
        creationCompleted: !1,
        startupCompleted: !1
      }
    },
    eventIds: new Set()
  });
}
function wIt(t) {
  const e = t.show || t.startedAtMs !== void 0,
    n = e ? t.completedAtMs !== void 0 ? "completed" : "in_progress" : "not_started";
  return {
    ...t,
    show: e,
    status: n
  };
}
function Tg0(t) {
  const e = [t.startedAtMs, t.cloneStartedAtMs, t.checkoutStartedAtMs].find(a => a !== void 0),
    n = t.cloneStartedAtMs !== void 0 && t.cloneCompletedAtMs === void 0,
    i = t.checkoutStartedAtMs !== void 0 && t.checkoutCompletedAtMs === void 0,
    r = t.show || e !== void 0,
    s = !n && !i ? xg0(t.cloneCompletedAtMs, t.checkoutCompletedAtMs) : void 0;
  return {
    ...t,
    show: r,
    startedAtMs: e,
    completedAtMs: s,
    status: r ? s !== void 0 ? "completed" : "in_progress" : "not_started"
  };
}
function TPn(t) {
  const e = t.commands.at(-1),
    n = t.startedAtMs ?? t.commands.find(o => o.startedAtMs !== void 0)?.startedAtMs,
    i = e?.exitCode !== null && e?.completedAtMs !== void 0 ? e.completedAtMs : void 0,
    r = t.show || n !== void 0 || t.commands.length > 0,
    s = r ? t.commands.length === 0 || e?.exitCode === null ? "in_progress" : "completed" : "not_started";
  return {
    ...t,
    show: r,
    startedAtMs: n,
    completedAtMs: i,
    status: s
  };
}
function Eg0(t, e) {
  const n = t.show || t.startedAtMs !== void 0 || t.creationCompleted || t.startupCompleted,
    i = t.startupCompleted || e ? t.completedAtMs ?? t.startedAtMs : void 0;
  return {
    ...t,
    show: n,
    completedAtMs: i,
    status: n ? i !== void 0 ? "completed" : "in_progress" : "not_started"
  };
}
function w$f(t) {
  const e = {
      hydration: wIt(t.substates.hydration),
      repoStateLock: wIt(t.substates.repoStateLock),
      repositorySetup: Tg0(t.substates.repositorySetup),
      imagePull: wIt(t.substates.imagePull),
      build: wIt(t.substates.build),
      prepare: TPn(t.substates.prepare),
      installDependencies: TPn(t.substates.installDependencies),
      install: TPn(t.substates.install),
      verify: TPn(t.substates.verify),
      start: TPn(t.substates.start),
      extensionInstall: wIt(t.substates.extensionInstall),
      snapshot: wIt(t.substates.snapshot),
      postStart: TPn(t.substates.postStart),
      extensionStart: wIt(t.substates.extensionStart),
      waitingForWorker: wIt(t.substates.waitingForWorker)
    },
    n = t.phaseOrder.filter(l => l !== "completion"),
    i = n.length > 0 && n.every(l => e[l].status === "completed"),
    r = Eg0(t.substates.completion, i),
    s = {
      ...e,
      completion: r
    },
    o = t.show || t.phaseOrder.length > 0 || Object.values(s).some(l => l.show),
    a = o ? r.status === "completed" ? "completed" : "in_progress" : "not_started";
  return {
    ...t,
    show: o,
    substates: s,
    status: a
  };
}
function Ig0(t, e) {
  return t.phaseOrder.includes(e) ? t.phaseOrder : [...t.phaseOrder, e];
}
function xg0(...t) {
  return t.reduce((e, n) => n === void 0 ? e : e === void 0 ? n : Math.max(e, n), void 0);
}
function OJ(t, e, n) {
  return n === "start" ? {
    ...t,
    show: !0,
    startedAtMs: t.startedAtMs ?? e
  } : {
    ...t,
    show: !0,
    startedAtMs: t.startedAtMs ?? e,
    completedAtMs: t.completedAtMs ?? e
  };
}
function Rfs(t, e, n, i) {
  if (e === void 0) return t;
  const r = {
      index: t.currentLogIndex,
      status: n,
      timestampMs: e,
      data: i
    },
    s = [...t.commands];
  let o = s.at(-1);
  (!o || o.exitCode !== null) && (o = {
    index: s.length,
    name: null,
    logs: [],
    exitCode: null,
    startedAtMs: e,
    completedAtMs: void 0
  }, s.push(o));
  const l = o.logs.length >= T$f ? [...o.logs.slice(1), r] : [...o.logs, r];
  return s[s.length - 1] = {
    ...o,
    logs: l
  }, {
    ...t,
    show: !0,
    currentLogIndex: t.currentLogIndex + 1,
    startedAtMs: t.startedAtMs ?? e,
    commands: s
  };
}
function Ag0(t, e, n, i) {
  if (e === void 0) return t;
  const r = {
      index: t.currentLogIndex,
      status: "stdin",
      timestampMs: e,
      data: i
    },
    s = [...t.commands, {
      index: t.commands.length,
      name: n,
      logs: [r],
      exitCode: null,
      startedAtMs: e,
      completedAtMs: void 0
    }];
  return {
    ...t,
    show: !0,
    currentLogIndex: t.currentLogIndex + 1,
    startedAtMs: t.startedAtMs ?? e,
    commands: s
  };
}
function C$f(t, e, n) {
  if (e === void 0) return t;
  const i = [...t.commands],
    r = i.at(-1);
  return !r || r.exitCode !== null ? i.push({
    index: i.length,
    name: null,
    logs: [],
    exitCode: n,
    startedAtMs: e,
    completedAtMs: e
  }) : i[i.length - 1] = {
    ...r,
    exitCode: n,
    completedAtMs: r.completedAtMs ?? e
  }, {
    ...t,
    show: !0,
    startedAtMs: t.startedAtMs ?? e,
    commands: i,
    installOutputRouting: t.installOutputRouting === "inactive" ? "unknown" : t.installOutputRouting
  };
}
function Rg0(t, e) {
  switch (t) {
    case "all":
      return !0;
    case "system":
      return e;
    case "user":
      return !e;
    default:
      return t;
  }
}
function b0l(t, e) {
  if (e === "all") return "accept";
  switch (t.installOutputRouting) {
    case "active":
      return "accept";
    case "inactive":
      return "ignore";
    case "unknown":
      return e === "user" ? "accept" : "ignore";
    default:
      return t.installOutputRouting;
  }
}
function Pg0(t) {
  const e = t.commands.at(-1);
  return e !== void 0 && e.exitCode === null;
}
function Pfs(t, e, n) {
  const i = _0l(e.creationTimestamp);
  switch (e.payload.case) {
    case "installCommand":
      {
        const r = e.payload.value,
          s = Rg0(n, r.isSystem);
        return {
          ...(s ? Ag0(t, i, r.name || "update", r.command || "") : t),
          installOutputRouting: s ? "active" : "inactive"
        };
      }
    case "installStdout":
      return b0l(t, n) === "ignore" ? t : {
        ...Rfs(t, i, "stdout", e.payload.value),
        installOutputRouting: "active"
      };
    case "installStderr":
      return b0l(t, n) === "ignore" ? t : {
        ...Rfs(t, i, "stderr", e.payload.value),
        installOutputRouting: "active"
      };
    case "installExitCode":
      return b0l(t, n) === "ignore" || !Pg0(t) ? t.installOutputRouting === "inactive" ? {
        ...t,
        installOutputRouting: "unknown"
      } : t : {
        ...C$f(t, i, Afs(e.payload.value) ?? 0),
        installOutputRouting: "unknown"
      };
    default:
      return t;
  }
}
function Mfs(t, e, n) {
  const i = _0l(e.creationTimestamp);
  switch (`${n}:${e.payload.case}`) {
    case "prepare:prepareStdout":
    case "verify:verifyStdout":
    case "start:startStdout":
    case "postStart:postStartStdout":
      return Rfs(t, i, "stdout", String(e.payload.value ?? ""));
    case "prepare:prepareStderr":
    case "verify:verifyStderr":
    case "start:startStderr":
    case "postStart:postStartStderr":
      return Rfs(t, i, "stderr", String(e.payload.value ?? ""));
    case "prepare:prepareExitCode":
    case "verify:verifyExitCode":
    case "start:startExitCode":
    case "postStart:postStartExitCode":
      return C$f(t, i, Afs(e.payload.value) ?? 0);
    default:
      return t;
  }
}
function Mg0(t, e) {
  return t.substates[e].startedAtMs;
}
function Dg0(t, e) {
  return t.substates[e].completedAtMs;
}
function Ng0(t, e, n) {
  let i = t;
  for (const r of ["imagePull", "build"]) r === e || Mg0(i, e) === void 0 || i.substates[r].status === "in_progress" && Dg0(i, r) === void 0 && (i = {
    ...i,
    substates: {
      ...i.substates,
      [r]: OJ(i.substates[r], n, "complete")
    }
  });
  return i;
}
function Lg0(t, e, n) {
  if (n && t.eventIds.has(n)) return t;
  const i = _0l(e.creationTimestamp);
  let r = t,
    s;
  switch (e.payload.case) {
    case "hydrationStarted":
    case "hydrationProgress":
      s = "hydration", r = {
        ...r,
        substates: {
          ...r.substates,
          hydration: OJ(r.substates.hydration, i, "start")
        }
      };
      break;
    case "hydrationCompleted":
      s = "hydration", r = {
        ...r,
        substates: {
          ...r.substates,
          hydration: OJ(r.substates.hydration, i, "complete")
        }
      };
      break;
    case "blockedRepoState":
      s = "repoStateLock", r = {
        ...r,
        substates: {
          ...r.substates,
          repoStateLock: OJ(r.substates.repoStateLock, i, "start")
        }
      };
      break;
    case "acquiredRepoState":
      s = "repoStateLock", r = {
        ...r,
        substates: {
          ...r.substates,
          repoStateLock: OJ(r.substates.repoStateLock, i, "complete")
        }
      };
      break;
    case "checkoutStarted":
    case "checkoutCompleted":
    case "cloneStartedV2":
    case "cloneCompletedV2":
      {
        if ((e.payload.case === "cloneStartedV2" || e.payload.case === "cloneCompletedV2" ? e.payload.value?.purpose : swi.WORKSPACE_SETUP) === swi.DOCKER_BUILD) {
          s = "build", r = {
            ...r,
            substates: {
              ...r.substates,
              build: OJ(r.substates.build, i, e.payload.case === "cloneCompletedV2" ? "complete" : "start")
            }
          };
          break;
        }
        s = "repositorySetup";
        const a = r.substates.repositorySetup;
        r = {
          ...r,
          substates: {
            ...r.substates,
            repositorySetup: {
              ...a,
              show: !0,
              startedAtMs: a.startedAtMs ?? i,
              cloneStartedAtMs: e.payload.case === "cloneStartedV2" ? a.cloneStartedAtMs ?? i : a.cloneStartedAtMs,
              cloneCompletedAtMs: e.payload.case === "cloneCompletedV2" ? a.cloneCompletedAtMs ?? i : a.cloneCompletedAtMs,
              checkoutStartedAtMs: e.payload.case === "checkoutStarted" ? a.checkoutStartedAtMs ?? i : a.checkoutStartedAtMs,
              checkoutCompletedAtMs: e.payload.case === "checkoutCompleted" ? a.checkoutCompletedAtMs ?? i : a.checkoutCompletedAtMs
            }
          }
        };
        break;
      }
    case "imagePullStarted":
    case "imagePullLayerUpdate":
    case "imagePullStatusUpdate":
      s = "imagePull", r = {
        ...r,
        substates: {
          ...r.substates,
          imagePull: OJ(r.substates.imagePull, i, "start")
        }
      };
      break;
    case "imagePullCompleted":
      s = "imagePull", r = {
        ...r,
        substates: {
          ...r.substates,
          imagePull: OJ(r.substates.imagePull, i, "complete")
        }
      };
      break;
    case "buildStarted":
    case "buildStatusMessage":
    case "buildStepStarted":
    case "buildStatusLine":
    case "internalBuildMessage":
      s = "build", r = {
        ...r,
        substates: {
          ...r.substates,
          build: OJ(r.substates.build, i, "start")
        }
      };
      break;
    case "buildExitCode":
      s = "build", r = {
        ...r,
        substates: {
          ...r.substates,
          build: OJ(r.substates.build, i, "complete")
        }
      };
      break;
    case "prepareStdout":
    case "prepareStderr":
    case "prepareExitCode":
      s = "prepare", r = {
        ...r,
        substates: {
          ...r.substates,
          prepare: Mfs(r.substates.prepare, e, "prepare")
        }
      };
      break;
    case "installCommand":
      s = e.payload.value.isSystem ? "installDependencies" : "install", r = {
        ...r,
        substates: {
          ...r.substates,
          installDependencies: Pfs(r.substates.installDependencies, e, "system"),
          install: Pfs(r.substates.install, e, "user")
        }
      };
      break;
    case "installStdout":
    case "installStderr":
    case "installExitCode":
      {
        const o = Pfs(r.substates.install, e, "user"),
          a = Pfs(r.substates.installDependencies, e, "system");
        s = o !== r.substates.install ? "install" : a !== r.substates.installDependencies ? "installDependencies" : void 0, r = {
          ...r,
          substates: {
            ...r.substates,
            installDependencies: a,
            install: o
          }
        };
        break;
      }
    case "verifyStdout":
    case "verifyStderr":
    case "verifyExitCode":
      s = "verify", r = {
        ...r,
        substates: {
          ...r.substates,
          verify: Mfs(r.substates.verify, e, "verify")
        }
      };
      break;
    case "startStdout":
    case "startStderr":
    case "startExitCode":
      s = "start", r = {
        ...r,
        substates: {
          ...r.substates,
          start: Mfs(r.substates.start, e, "start")
        }
      };
      break;
    case "extensionInstallStdout":
    case "extensionInstallStderr":
      s = "extensionInstall", r = {
        ...r,
        substates: {
          ...r.substates,
          extensionInstall: OJ(r.substates.extensionInstall, i, "start")
        }
      };
      break;
    case "extensionInstallExitCode":
      s = "extensionInstall", r = {
        ...r,
        substates: {
          ...r.substates,
          extensionInstall: OJ(r.substates.extensionInstall, i, "complete")
        }
      };
      break;
    case "snapshotStarted":
      s = "snapshot", r = {
        ...r,
        substates: {
          ...r.substates,
          snapshot: OJ(r.substates.snapshot, i, "start")
        }
      };
      break;
    case "snapshotCompleted":
      s = "snapshot", r = {
        ...r,
        substates: {
          ...r.substates,
          snapshot: OJ(r.substates.snapshot, i, "complete")
        }
      };
      break;
    case "postStartStdout":
    case "postStartStderr":
    case "postStartExitCode":
      s = "postStart", r = {
        ...r,
        substates: {
          ...r.substates,
          postStart: Mfs(r.substates.postStart, e, "postStart")
        }
      };
      break;
    case "extensionStartStdout":
    case "extensionStartStderr":
      s = "extensionStart", r = {
        ...r,
        substates: {
          ...r.substates,
          extensionStart: OJ(r.substates.extensionStart, i, "start")
        }
      };
      break;
    case "extensionStartExitCode":
      s = "extensionStart", r = {
        ...r,
        substates: {
          ...r.substates,
          extensionStart: OJ(r.substates.extensionStart, i, "complete")
        }
      };
      break;
    case "waitingForWorker":
      s = "waitingForWorker", r = {
        ...r,
        substates: {
          ...r.substates,
          waitingForWorker: {
            ...OJ(r.substates.waitingForWorker, i, "start"),
            retryCount: Afs(e.payload.value?.retryCount),
            maxRetries: Afs(e.payload.value?.maxRetries),
            waitReason: wg0(e.payload.value.waitReason)
          }
        }
      };
      break;
    case "privateWorkerReady":
      s = "completion", r = {
        ...r,
        substates: {
          ...r.substates,
          waitingForWorker: {
            ...r.substates.waitingForWorker,
            ...OJ(r.substates.waitingForWorker, i, "complete")
          },
          completion: {
            ...r.substates.completion,
            show: !0,
            startedAtMs: r.substates.completion.startedAtMs ?? i,
            completedAtMs: r.substates.completion.completedAtMs ?? i,
            startupCompleted: !0
          }
        }
      };
      break;
    case "creationCompleted":
    case "startupCompleted":
      s = "completion", r = {
        ...r,
        substates: {
          ...r.substates,
          completion: {
            ...r.substates.completion,
            show: !0,
            startedAtMs: r.substates.completion.startedAtMs ?? i,
            completedAtMs: e.payload.case === "startupCompleted" ? r.substates.completion.completedAtMs ?? i : r.substates.completion.completedAtMs,
            creationCompleted: e.payload.case === "creationCompleted" ? !0 : r.substates.completion.creationCompleted,
            startupCompleted: e.payload.case === "startupCompleted" ? !0 : r.substates.completion.startupCompleted
          }
        }
      };
      break;
    default:
      break;
  }
  return s && (r = {
    ...r,
    show: !0,
    phaseOrder: Ig0(r, s)
  }, r = Ng0(r, s, i)), n && r.eventIds.add(n), w$f(r);
}
function Og0(t) {
  if (!t || t.phaseOrder.length === 0) return;
  let e;
  for (let n = t.phaseOrder.length - 1; n >= 0; n--) {
    const i = t.phaseOrder[n];
    if (t.substates[i].status === "in_progress") {
      if (i === "completion") {
        e = i;
        continue;
      }
      return i;
    }
  }
  return e;
}
var T$f,
  Fg0 = L({
    "cloudEnvironmentStartupLoadingState.js"() {
      "use strict";

      E(), tZr(), T$f = 500;
    }
  });
function Bg0(t) {
  return !t.setupComplete && t.eventsReceived > 0;
}
function Ug0(t) {
  return !t.receivedAnyResponse && t.recordAgeMs < I$f;
}
function E$f(t) {
  return t.hasWaterfallSpans ? t.waterfallComplete || t.waterfallFailed : t.legacyStartupCompleted;
}
function jg0(t) {
  switch (t) {
    case "hydration":
    case "repoStateLock":
    case "repositorySetup":
    case "imagePull":
    case "build":
    case "prepare":
    case "verify":
    case "start":
    case "extensionInstall":
    case "snapshot":
    case "postStart":
    case "extensionStart":
    case "waitingForWorker":
    case "completion":
      return t;
    case "installDependencies":
    case "install":
      return "install";
    default:
      return t;
  }
}