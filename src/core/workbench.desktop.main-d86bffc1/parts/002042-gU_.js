function gU_() {
  return [_H(bB, 0), _H("createCloudWorkspace", 0, bB), tI("createCloudWorkspace", 200, "$ python3 -u scripts/setup/cloud_mini_init.py --allocate-workspace"), tI("createCloudWorkspace", 400, "Requesting cloud workspace capacity"), tI("createCloudWorkspace", 650, "Starting Docker service..."), tI("createCloudWorkspace", 850, "Waiting for Docker to be accessible..."), tI("createCloudWorkspace", 950, "Docker start command completed for cloud environment (ready=true)"), bH("createCloudWorkspace", 1e3), _H("provisionSandbox", 1e3, bB), tI("provisionSandbox", 1300, "Provisioning sandbox"), hzh("provisionSandbox", 2e3, Ttt.WARN, "Cursor could not use the preferred workspace snapshot, so setup continued from the default workspace image. Network egress is restricted; some hosts may be unreachable."), bH("provisionSandbox", 2e3), _H("setUpRepository", 2e3, bB), tI("setUpRepository", 2300, "$ git fetch --depth=1 origin"), tI("setUpRepository", 2600, "$ git checkout HEAD"), tI("setUpRepository", 2850, "HEAD is now at 9f2c1ab Update README"), bH("setUpRepository", 3e3), _H("installDependencies", 3e3, bB), tI("installDependencies", 3300, "$ pnpm install --frozen-lockfile"), tI("installDependencies", 3600, "Packages: +1423"), tI("installDependencies", 3850, "Done in 11.2s"), bH("installDependencies", 4e3), _H("completeSetup", 4e3, bB), bH("completeSetup", 4500), bH(bB, 5500)];
}
function fU_() {
  return [_H(bB, 0), _H("createCloudWorkspace", 0, bB), bH("createCloudWorkspace", 1e3), _H("restoreWorkspaceFiles", 1e3, bB), bH("restoreWorkspaceFiles", 2e3), _H("setUpRepository", 2e3, bB), tI("setUpRepository", 2300, "$ git fetch --depth=1 origin"), tI("setUpRepository", 2700, "fatal: unable to access GitHub: Could not resolve host", dTe.ERROR), hzh("setUpRepository", 2900, Ttt.ERROR, "Unable to reach GitHub during checkout. Cursor could not finish environment setup. Please review network access, credentials, and environment setup and retry."), bH("setUpRepository", 3e3, zwt.FAILURE), bH(bB, 3e3, zwt.FAILURE)];
}
function vU_(e) {
  return gzh[e]();
}
var pzh,
  mzh,
  bB,
  gzh,
  _U_ = W({
    "waterfallFixtures.js"() {
      "use strict";

      I(), yi(), j2n(), pzh = {
        prepareEnvironment: OM.ENVIRONMENT,
        createCloudWorkspace: OM.CREATE_CLOUD_WORKSPACE,
        provisionSandbox: OM.PROVISION_SANDBOX,
        restoreWorkspaceFiles: OM.RESTORE_WORKSPACE_FILES,
        setUpRepository: OM.SETUP_REPOSITORY,
        installDependencies: OM.INSTALL_DEPENDENCIES,
        runWorkspaceSetup: OM.RUN_WORKSPACE_SETUP,
        startAgentServices: OM.START_AGENT_SERVICES,
        installExtensions: OM.INSTALL_EXTENSIONS,
        completeSetup: OM.COMPLETE
      }, mzh = Date.UTC(2026, 5, 2, 5, 0, 0), bB = "prepareEnvironment", gzh = {
        happyPath: mU_,
        warning: gU_,
        error: fU_
      };
    }
  });
function bU_(e) {
  return fzh[e];
}
function yU_(e) {
  if (e === void 0 || e === "") return;
  const t = e.indexOf(":"),
    n = t === -1 ? e : e.slice(0, t);
  return vzh[n];
}
function SU_(e) {
  return e?.startsWith("checkpointPod") === !0;
}
function WFo(e, t) {
  if (e in GFo) return GFo[e];
  const n = kU_(e, t);
  return {
    runningLabel: n,
    doneLabel: n
  };
}
function kU_(e, t) {
  if (t !== void 0 && t !== "") return t;
  const n = e.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim();
  return n === "" ? "Working" : n.charAt(0).toUpperCase() + n.slice(1);
}
var GFo,
  A$e,
  fzh,
  vzh,
  _zh = W({
    "waterfallTaxonomy.js"() {
      "use strict";

      I(), Sc(), j2n(), GFo = pll, A$e = mll, fzh = {
        [OM.ENVIRONMENT]: "prepareEnvironment",
        [OM.CREATE_CLOUD_WORKSPACE]: "createCloudWorkspace",
        [OM.PROVISION_SANDBOX]: "provisionSandbox",
        [OM.RESTORE_WORKSPACE_FILES]: "restoreWorkspaceFiles",
        [OM.DOCKER_BUILD]: "dockerBuild",
        [OM.SETUP_REPOSITORY]: "setUpRepository",
        [OM.INSTALL_DEPENDENCIES]: "installDependencies",
        [OM.RUN_WORKSPACE_SETUP]: "runWorkspaceSetup",
        [OM.START_AGENT_SERVICES]: "startAgentServices",
        [OM.INSTALL_EXTENSIONS]: "installExtensions",
        [OM.COMPLETE]: "completeSetup"
      }, vzh = {
        gitCheckout: "setUpRepository",
        install: "installDependencies",
        prepare: "runWorkspaceSetup",
        verify: "runWorkspaceSetup",
        start: "startAgentServices",
        checkpointPod: "saveSnapshot"
      };
    }
  });
function bzh(e) {
  const t = new Map();
  for (const F of e.spans) t.set(F.spanId, F);
  const n = new Map(),
    i = [];
  for (const F of e.spans) {
    const H = F.parentSpanId;
    if (H !== void 0 && H !== "" && t.has(H)) {
      const B = n.get(H) ?? [];
      B.push(F), n.set(H, B);
    } else i.push(F);
  }
  let r;
  for (const F of i) F.phaseType === OM.ENVIRONMENT && (r = F);
  const s = r ? R$e(r.end?.timestamp) : void 0,
    o = (F, H) => {
      H.push(F);
      for (const B of n.get(F.spanId) ?? []) o(B, H);
      return H;
    },
    a = F => {
      const H = o(F, []),
        B = yzh(H.map(Szh)),
        G = R$e(F.startTime),
        j = R$e(F.end?.timestamp),
        q = l(F),
        z = H.find(ne => Szh(ne) === "error"),
        Y = R$e(z?.status?.timestamp),
        Z = j ?? (B === "error" ? Y : void 0),
        X = G !== void 0 && Z !== void 0 ? Math.max(0, Z - G) : void 0,
        K = WFo(q ?? "", Czh(F)),
        Q = hll(K, B),
        te = z !== void 0 ? kzh(z) : void 0,
        ee = B === "warning" ? H.filter(ne => ne.status?.statusType === Ttt.WARN && ne.status.message !== "").map(kzh) : [];
      return {
        spanId: F.spanId,
        categoryKey: q ?? F.spanId,
        label: Q,
        status: B,
        startedAtMs: G,
        endedAtMs: Z,
        durationMs: X,
        durationLabel: X === void 0 ? void 0 : JOn(X),
        showDuration: B !== "running" && X !== void 0,
        logs: u(F),
        warnings: ee,
        warningCount: B === "warning" ? ee.length : 0,
        error: B === "error" ? te : void 0,
        children: []
      };
    },
    c = new Map(),
    l = F => {
      if (c.has(F.spanId)) return c.get(F.spanId);
      let H = wzh(F);
      if (H === void 0) {
        const B = new Set([F.spanId]);
        let G = F.parentSpanId;
        for (; G !== void 0 && G !== "" && !B.has(G);) {
          const j = t.get(G);
          if (j === void 0 || j.phaseType === OM.ENVIRONMENT || (B.add(G), H = wzh(j), H !== void 0)) break;
          G = j.parentSpanId;
        }
      }
      return c.set(F.spanId, H), H;
    },
    u = F => {
      const H = F.logs.map(TU_);
      for (const B of n.get(F.spanId) ?? []) H.push(...u(B));
      return H.sort((B, G) => (B.timestampMs ?? 0) - (G.timestampMs ?? 0)), H;
    },
    h = [];
  for (const F of i) F.phaseType === OM.ENVIRONMENT ? h.push(...(n.get(F.spanId) ?? [])) : h.push(F);
  const p = h.filter(F => l(F) !== void 0),
    g = F => {
      const H = F.map(a),
        B = H[0].categoryKey,
        G = yzh(H.map(ee => ee.status)),
        j = WFo(B, Czh(F[0])),
        q = H.map(ee => ee.startedAtMs).filter(ee => ee !== void 0),
        z = q.length > 0 ? Math.min(...q) : void 0,
        Y = H.map(ee => ee.endedAtMs).filter(ee => ee !== void 0),
        Z = G !== "running" && Y.length > 0 ? Math.max(...Y) : void 0,
        X = z !== void 0 && Z !== void 0 ? Math.max(0, Z - z) : void 0,
        K = H.flatMap(ee => ee.warnings),
        Q = H.find(ee => ee.status === "error"),
        te = H.flatMap(ee => ee.logs).sort((ee, ne) => (ee.timestampMs ?? 0) - (ne.timestampMs ?? 0));
      return {
        spanId: H[0].spanId,
        categoryKey: B,
        label: hll(j, G),
        status: G,
        startedAtMs: z,
        endedAtMs: Z,
        durationMs: X,
        durationLabel: X === void 0 ? void 0 : JOn(X),
        showDuration: G !== "running" && X !== void 0,
        logs: te,
        warnings: K,
        warningCount: G === "warning" ? K.length : 0,
        error: G === "error" ? Q?.error : void 0,
        children: []
      };
    },
    f = CU_(p, l).map(F => F.length === 1 ? a(F[0]) : g(F)),
    v = f.some(F => F.status === "running"),
    b = f.some(F => F.status === "error"),
    y = f.reduce((F, H) => F + H.warningCount, 0),
    w = y > 0,
    E = !v && (r !== void 0 ? s !== void 0 : f.length > 0),
    x = b ? "failed" : !E || f.length === 0 ? "setting-up" : w ? "ready-with-warnings" : "ready",
    M = f.find(F => F.status === "error")?.spanId,
    D = M === void 0 ? [] : [M],
    L = E || b ? CVv({
      phases: e.spans.map(F => ({
        startMs: R$e(F.startTime),
        endMs: R$e(F.end?.timestamp) ?? R$e(F.status?.timestamp)
      })),
      containerStartMs: r ? R$e(r.startTime) : void 0,
      containerEndMs: s
    }) : void 0,
    O = L === void 0 ? void 0 : Math.max(0, L.endMs - L.startMs);
  return {
    buckets: f,
    overallStatus: x,
    headerLabel: xU_(x),
    totalSpan: L,
    totalDurationMs: O,
    totalDurationLabel: O === void 0 ? void 0 : JOn(O),
    totalWarningCount: y,
    isComplete: E,
    firstErrorSpanId: M,
    expandedSpanIds: D
  };
}
function wU_(e) {
  return !e.hasContent || e.hasRunningBucket ? !1 : e.hasWaterfallSpans ? e.waterfallModelComplete : e.legacyStartupCompleted;
}
function yzh(e) {
  return e.includes("error") ? "error" : e.includes("running") ? "running" : e.includes("warning") ? "warning" : "done";
}
function CU_(e, t) {
  const n = [];
  for (const i of e) {
    const r = t(i),
      s = n[n.length - 1];
    s !== void 0 && t(s[0]) === r ? s.push(i) : n.push([i]);
  }
  return n;
}
function Szh(e) {
  return e.status?.statusType === Ttt.ERROR || e.end?.endStatus === zwt.FAILURE ? "error" : e.end !== void 0 ? e.status?.statusType === Ttt.WARN ? "warning" : "done" : "running";
}
function kzh(e) {
  const t = e.status?.message ?? "",
    n = e.callToAction,
    i = n !== void 0 && n.callToAction.case === "openUrl" ? {
      url: n.callToAction.value.url,
      buttonText: n.callToAction.value.buttonText
    } : void 0;
  return {
    message: t,
    callToAction: i
  };
}
function wzh(e) {
  if (SU_(e.fallbackPhaseLabel)) return "saveSnapshot";
  if (e.phaseType !== OM.UNSPECIFIED) {
    const n = bU_(e.phaseType);
    if (n !== void 0) return n;
  }
  const t = e.spanState?.spanState.case;
  return t !== void 0 ? t : yU_(e.fallbackPhaseLabel);
}
function Czh(e) {
  if (e.fallbackPhaseLabel !== void 0 && e.fallbackPhaseLabel !== "") return e.fallbackPhaseLabel;
  const t = e.spanState?.spanState;
  if (t?.case === "gitRepoSetup") return t.value.repoDisplayName;
}
function TU_(e) {
  return {
    timestampMs: R$e(e.timestamp),
    message: e.message,
    level: EU_(e.level)
  };
}
function EU_(e) {
  switch (e) {
    case dTe.ERROR:
      return "error";
    case dTe.WARN:
      return "warn";
    case dTe.DEBUG:
      return "debug";
    case dTe.INFO:
    case dTe.UNSPECIFIED:
      return "info";
    default:
      return "info";
  }
}
function IU_(e) {
  const t = [];
  let n = !0,
    i;
  for (const r of e) {
    const s = r.status !== "running";
    (n || r.status === "error") && (t.push(r), r.status === "running" && n && i === void 0 && (i = r.spanId)), n = n && s;
  }
  return {
    visibleBuckets: t,
    activeBucketSpanId: i
  };
}
function xU_(e) {
  switch (e) {
    case "failed":
      return A$e.failed;
    case "ready":
      return A$e.ready;
    case "ready-with-warnings":
      return A$e.readyWithWarnings;
    case "setting-up":
      return A$e.settingUp;
    default:
      return A$e.settingUp;
  }
}
function R$e(e) {
  if (e === void 0) return;
  const t = e.toDate().getTime();
  return Number.isFinite(t) ? t : void 0;
}
var Tzh = W({
  "waterfallViewModel.js"() {
    "use strict";

    I(), Sc(), Il(), j2n(), _zh();
  }
});
function jFo(e) {
  if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
  if (typeof e == "bigint") return e > BigInt(Number.MAX_SAFE_INTEGER) || e < BigInt(Number.MIN_SAFE_INTEGER) ? void 0 : Number(e);
  if (typeof e == "string") {
    const t = Number(e);
    return Number.isFinite(t) ? t : void 0;
  }
}
function far(e) {
  if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
  if (typeof e == "bigint") return Number(e);
  if (typeof e == "string") {
    const t = Number(e);
    return Number.isFinite(t) ? t : void 0;
  }
}
function AU_(e) {
  return e === N8e.UNSPECIFIED ? void 0 : e;
}
function AEe() {
  return {
    show: !1,
    startedAtMs: void 0,
    completedAtMs: void 0,
    status: "not_started"
  };
}
function SYt() {
  return {
    ...AEe(),
    currentLogIndex: 0,
    commands: [],
    installOutputRouting: "unknown"
  };
}
function RU_() {
  return Ezh({
    show: !1,
    phaseOrder: [],
    substates: {
      hydration: AEe(),
      repoStateLock: AEe(),
      repositorySetup: {
        ...AEe(),
        cloneStartedAtMs: void 0,
        cloneCompletedAtMs: void 0,
        checkoutStartedAtMs: void 0,
        checkoutCompletedAtMs: void 0
      },
      imagePull: AEe(),
      build: AEe(),
      prepare: SYt(),
      installDependencies: SYt(),
      install: SYt(),
      verify: SYt(),
      start: SYt(),
      extensionInstall: AEe(),
      snapshot: AEe(),
      postStart: SYt(),
      extensionStart: AEe(),
      waitingForWorker: {
        ...AEe(),
        retryCount: void 0,
        maxRetries: void 0,
        waitReason: void 0
      },
      completion: {
        ...AEe(),
        creationCompleted: !1,
        startupCompleted: !1
      }
    },
    eventIds: new Set()
  });
}
function hrt(e) {
  const t = e.show || e.startedAtMs !== void 0,
    n = t ? e.completedAtMs !== void 0 ? "completed" : "in_progress" : "not_started";
  return {
    ...e,
    show: t,
    status: n
  };
}
function MU_(e) {
  const t = [e.startedAtMs, e.cloneStartedAtMs, e.checkoutStartedAtMs].find(a => a !== void 0),
    n = e.cloneStartedAtMs !== void 0 && e.cloneCompletedAtMs === void 0,
    i = e.checkoutStartedAtMs !== void 0 && e.checkoutCompletedAtMs === void 0,
    r = e.show || t !== void 0,
    s = !n && !i ? LU_(e.cloneCompletedAtMs, e.checkoutCompletedAtMs) : void 0;
  return {
    ...e,
    show: r,
    startedAtMs: t,
    completedAtMs: s,
    status: r ? s !== void 0 ? "completed" : "in_progress" : "not_started"
  };
}
function kYt(e) {
  const t = e.commands.at(-1),
    n = e.startedAtMs ?? e.commands.find(o => o.startedAtMs !== void 0)?.startedAtMs,
    i = t?.exitCode !== null && t?.completedAtMs !== void 0 ? t.completedAtMs : void 0,
    r = e.show || n !== void 0 || e.commands.length > 0,
    s = r ? e.commands.length === 0 || t?.exitCode === null ? "in_progress" : "completed" : "not_started";
  return {
    ...e,
    show: r,
    startedAtMs: n,
    completedAtMs: i,
    status: s
  };
}
function DU_(e, t) {
  const n = e.show || e.startedAtMs !== void 0 || e.creationCompleted || e.startupCompleted,
    i = e.startupCompleted || t ? e.completedAtMs ?? e.startedAtMs : void 0;
  return {
    ...e,
    show: n,
    completedAtMs: i,
    status: n ? i !== void 0 ? "completed" : "in_progress" : "not_started"
  };
}
function Ezh(e) {
  const t = {
      hydration: hrt(e.substates.hydration),
      repoStateLock: hrt(e.substates.repoStateLock),
      repositorySetup: MU_(e.substates.repositorySetup),
      imagePull: hrt(e.substates.imagePull),
      build: hrt(e.substates.build),
      prepare: kYt(e.substates.prepare),
      installDependencies: kYt(e.substates.installDependencies),
      install: kYt(e.substates.install),
      verify: kYt(e.substates.verify),
      start: kYt(e.substates.start),
      extensionInstall: hrt(e.substates.extensionInstall),
      snapshot: hrt(e.substates.snapshot),
      postStart: kYt(e.substates.postStart),
      extensionStart: hrt(e.substates.extensionStart),
      waitingForWorker: hrt(e.substates.waitingForWorker)
    },
    n = e.phaseOrder.filter(c => c !== "completion"),
    i = n.length > 0 && n.every(c => t[c].status === "completed"),
    r = DU_(e.substates.completion, i),
    s = {
      ...t,
      completion: r
    },
    o = e.show || e.phaseOrder.length > 0 || Object.values(s).some(c => c.show),
    a = o ? r.status === "completed" ? "completed" : "in_progress" : "not_started";
  return {
    ...e,
    show: o,
    substates: s,
    status: a
  };
}
function PU_(e, t) {
  return e.phaseOrder.includes(t) ? e.phaseOrder : [...e.phaseOrder, t];
}
function LU_(...e) {
  return e.reduce((t, n) => n === void 0 ? t : t === void 0 ? n : Math.max(t, n), void 0);
}
function ij(e, t, n) {
  return n === "start" ? {
    ...e,
    show: !0,
    startedAtMs: e.startedAtMs ?? t
  } : {
    ...e,
    show: !0,
    startedAtMs: e.startedAtMs ?? t,
    completedAtMs: e.completedAtMs ?? t
  };
}
function _ar(e, t, n, i) {
  if (t === void 0) return e;
  const r = {
      index: e.currentLogIndex,
      status: n,
      timestampMs: t,
      data: i
    },
    s = [...e.commands];
  let o = s.at(-1);
  (!o || o.exitCode !== null) && (o = {
    index: s.length,
    name: null,
    logs: [],
    exitCode: null,
    startedAtMs: t,
    completedAtMs: void 0
  }, s.push(o));
  const c = o.logs.length >= xzh ? [...o.logs.slice(1), r] : [...o.logs, r];
  return s[s.length - 1] = {
    ...o,
    logs: c
  }, {
    ...e,
    show: !0,
    currentLogIndex: e.currentLogIndex + 1,
    startedAtMs: e.startedAtMs ?? t,
    commands: s
  };
}
function NU_(e, t, n, i) {
  if (t === void 0) return e;
  const r = {
      index: e.currentLogIndex,
      status: "stdin",
      timestampMs: t,
      data: i
    },
    s = [...e.commands, {
      index: e.commands.length,
      name: n,
      logs: [r],
      exitCode: null,
      startedAtMs: t,
      completedAtMs: void 0
    }];
  return {
    ...e,
    show: !0,
    currentLogIndex: e.currentLogIndex + 1,
    startedAtMs: e.startedAtMs ?? t,
    commands: s
  };
}
function Izh(e, t, n) {
  if (t === void 0) return e;
  const i = [...e.commands],
    r = i.at(-1);
  return !r || r.exitCode !== null ? i.push({
    index: i.length,
    name: null,
    logs: [],
    exitCode: n,
    startedAtMs: t,
    completedAtMs: t
  }) : i[i.length - 1] = {
    ...r,
    exitCode: n,
    completedAtMs: r.completedAtMs ?? t
  }, {
    ...e,
    show: !0,
    startedAtMs: e.startedAtMs ?? t,
    commands: i,
    installOutputRouting: e.installOutputRouting === "inactive" ? "unknown" : e.installOutputRouting
  };
}
function OU_(e, t) {
  switch (e) {
    case "all":
      return !0;
    case "system":
      return t;
    case "user":
      return !t;
    default:
      return e;
  }
}
function VFo(e, t) {
  if (t === "all") return "accept";
  switch (e.installOutputRouting) {
    case "active":
      return "accept";
    case "inactive":
      return "ignore";
    case "unknown":
      return t === "user" ? "accept" : "ignore";
    default:
      return e.installOutputRouting;
  }
}
function FU_(e) {
  const t = e.commands.at(-1);
  return t !== void 0 && t.exitCode === null;
}
function bar(e, t, n) {
  const i = jFo(t.creationTimestamp);
  switch (t.payload.case) {
    case "installCommand":
      {
        const r = t.payload.value,
          s = OU_(n, r.isSystem);
        return {
          ...(s ? NU_(e, i, r.name || "update", r.command || "") : e),
          installOutputRouting: s ? "active" : "inactive"
        };
      }
    case "installStdout":
      return VFo(e, n) === "ignore" ? e : {
        ..._ar(e, i, "stdout", t.payload.value),
        installOutputRouting: "active"
      };
    case "installStderr":
      return VFo(e, n) === "ignore" ? e : {
        ..._ar(e, i, "stderr", t.payload.value),
        installOutputRouting: "active"
      };
    case "installExitCode":
      return VFo(e, n) === "ignore" || !FU_(e) ? e.installOutputRouting === "inactive" ? {
        ...e,
        installOutputRouting: "unknown"
      } : e : {
        ...Izh(e, i, far(t.payload.value) ?? 0),
        installOutputRouting: "unknown"
      };
    default:
      return e;
  }
}
function yar(e, t, n) {
  const i = jFo(t.creationTimestamp);
  switch (`${n}:${t.payload.case}`) {
    case "prepare:prepareStdout":
    case "verify:verifyStdout":
    case "start:startStdout":
    case "postStart:postStartStdout":
      return _ar(e, i, "stdout", String(t.payload.value ?? ""));
    case "prepare:prepareStderr":
    case "verify:verifyStderr":
    case "start:startStderr":
    case "postStart:postStartStderr":
      return _ar(e, i, "stderr", String(t.payload.value ?? ""));
    case "prepare:prepareExitCode":
    case "verify:verifyExitCode":
    case "start:startExitCode":
    case "postStart:postStartExitCode":
      return Izh(e, i, far(t.payload.value) ?? 0);
    default:
      return e;
  }
}
function BU_(e, t) {
  return e.substates[t].startedAtMs;
}
function UU_(e, t) {
  return e.substates[t].completedAtMs;
}
function $U_(e, t, n) {
  let i = e;
  for (const r of ["imagePull", "build"]) r === t || BU_(i, t) === void 0 || i.substates[r].status === "in_progress" && UU_(i, r) === void 0 && (i = {
    ...i,
    substates: {
      ...i.substates,
      [r]: ij(i.substates[r], n, "complete")
    }
  });
  return i;
}
function HU_(e, t, n) {
  if (n && e.eventIds.has(n)) return e;
  const i = jFo(t.creationTimestamp);
  let r = e,
    s;
  switch (t.payload.case) {
    case "hydrationStarted":
    case "hydrationProgress":
      s = "hydration", r = {
        ...r,
        substates: {
          ...r.substates,
          hydration: ij(r.substates.hydration, i, "start")
        }
      };
      break;
    case "hydrationCompleted":
      s = "hydration", r = {
        ...r,
        substates: {
          ...r.substates,
          hydration: ij(r.substates.hydration, i, "complete")
        }
      };
      break;
    case "blockedRepoState":
      s = "repoStateLock", r = {
        ...r,
        substates: {
          ...r.substates,
          repoStateLock: ij(r.substates.repoStateLock, i, "start")
        }
      };
      break;
    case "acquiredRepoState":
      s = "repoStateLock", r = {
        ...r,
        substates: {
          ...r.substates,
          repoStateLock: ij(r.substates.repoStateLock, i, "complete")
        }
      };
      break;
    case "checkoutStarted":
    case "checkoutCompleted":
    case "cloneStartedV2":
    case "cloneCompletedV2":
      {
        if ((t.payload.case === "cloneStartedV2" || t.payload.case === "cloneCompletedV2" ? t.payload.value?.purpose : _2n.WORKSPACE_SETUP) === _2n.DOCKER_BUILD) {
          s = "build", r = {
            ...r,
            substates: {
              ...r.substates,
              build: ij(r.substates.build, i, t.payload.case === "cloneCompletedV2" ? "complete" : "start")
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
              cloneStartedAtMs: t.payload.case === "cloneStartedV2" ? a.cloneStartedAtMs ?? i : a.cloneStartedAtMs,
              cloneCompletedAtMs: t.payload.case === "cloneCompletedV2" ? a.cloneCompletedAtMs ?? i : a.cloneCompletedAtMs,
              checkoutStartedAtMs: t.payload.case === "checkoutStarted" ? a.checkoutStartedAtMs ?? i : a.checkoutStartedAtMs,
              checkoutCompletedAtMs: t.payload.case === "checkoutCompleted" ? a.checkoutCompletedAtMs ?? i : a.checkoutCompletedAtMs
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
          imagePull: ij(r.substates.imagePull, i, "start")
        }
      };
      break;
    case "imagePullCompleted":
      s = "imagePull", r = {
        ...r,
        substates: {
          ...r.substates,
          imagePull: ij(r.substates.imagePull, i, "complete")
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
          build: ij(r.substates.build, i, "start")
        }
      };
      break;
    case "buildExitCode":
      s = "build", r = {
        ...r,
        substates: {
          ...r.substates,
          build: ij(r.substates.build, i, "complete")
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
          prepare: yar(r.substates.prepare, t, "prepare")
        }
      };
      break;
    case "installCommand":
      s = t.payload.value.isSystem ? "installDependencies" : "install", r = {
        ...r,
        substates: {
          ...r.substates,
          installDependencies: bar(r.substates.installDependencies, t, "system"),
          install: bar(r.substates.install, t, "user")
        }
      };
      break;
    case "installStdout":
    case "installStderr":
    case "installExitCode":
      {
        const o = bar(r.substates.install, t, "user"),
          a = bar(r.substates.installDependencies, t, "system");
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
          verify: yar(r.substates.verify, t, "verify")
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
          start: yar(r.substates.start, t, "start")
        }
      };
      break;
    case "extensionInstallStdout":
    case "extensionInstallStderr":
      s = "extensionInstall", r = {
        ...r,
        substates: {
          ...r.substates,
          extensionInstall: ij(r.substates.extensionInstall, i, "start")
        }
      };
      break;
    case "extensionInstallExitCode":
      s = "extensionInstall", r = {
        ...r,
        substates: {
          ...r.substates,
          extensionInstall: ij(r.substates.extensionInstall, i, "complete")
        }
      };
      break;
    case "snapshotStarted":
      s = "snapshot", r = {
        ...r,
        substates: {
          ...r.substates,
          snapshot: ij(r.substates.snapshot, i, "start")
        }
      };
      break;
    case "snapshotCompleted":
      s = "snapshot", r = {
        ...r,
        substates: {
          ...r.substates,
          snapshot: ij(r.substates.snapshot, i, "complete")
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
          postStart: yar(r.substates.postStart, t, "postStart")
        }
      };
      break;
    case "extensionStartStdout":
    case "extensionStartStderr":
      s = "extensionStart", r = {
        ...r,
        substates: {
          ...r.substates,
          extensionStart: ij(r.substates.extensionStart, i, "start")
        }
      };
      break;
    case "extensionStartExitCode":
      s = "extensionStart", r = {
        ...r,
        substates: {
          ...r.substates,
          extensionStart: ij(r.substates.extensionStart, i, "complete")
        }
      };
      break;
    case "waitingForWorker":
      s = "waitingForWorker", r = {
        ...r,
        substates: {
          ...r.substates,
          waitingForWorker: {
            ...ij(r.substates.waitingForWorker, i, "start"),
            retryCount: far(t.payload.value?.retryCount),
            maxRetries: far(t.payload.value?.maxRetries),
            waitReason: AU_(t.payload.value.waitReason)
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
            ...ij(r.substates.waitingForWorker, i, "complete")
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
            completedAtMs: t.payload.case === "startupCompleted" ? r.substates.completion.completedAtMs ?? i : r.substates.completion.completedAtMs,
            creationCompleted: t.payload.case === "creationCompleted" ? !0 : r.substates.completion.creationCompleted,
            startupCompleted: t.payload.case === "startupCompleted" ? !0 : r.substates.completion.startupCompleted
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
    phaseOrder: PU_(r, s)
  }, r = $U_(r, s, i)), n && r.eventIds.add(n), Ezh(r);
}
function WU_(e) {
  if (!e || e.phaseOrder.length === 0) return;
  let t;
  for (let n = e.phaseOrder.length - 1; n >= 0; n--) {
    const i = e.phaseOrder[n];
    if (e.substates[i].status === "in_progress") {
      if (i === "completion") {
        t = i;
        continue;
      }
      return i;
    }
  }
  return t;
}
var xzh,
  GU_ = W({
    "cloudEnvironmentStartupLoadingState.js"() {
      "use strict";

      I(), vji(), xzh = 500;
    }
  });
function jU_(e) {
  return !e.setupComplete && e.eventsReceived > 0;
}
function VU_(e) {
  return !e.receivedAnyResponse && e.recordAgeMs < Rzh;
}
function Azh(e) {
  return e.hasWaterfallSpans ? e.waterfallComplete || e.waterfallFailed : e.legacyStartupCompleted;
}
function qU_(e) {
  switch (e) {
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
      return e;
    case "installDependencies":
    case "install":
      return "install";
    default:
      return e;
  }
}