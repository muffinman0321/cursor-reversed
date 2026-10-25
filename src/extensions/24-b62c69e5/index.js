"use strict";

exports.id = 24, exports.ids = [24], exports.modules = {
  14024(e, n, t) {
    t.d(n, {
      connectProductDaemon: () => F
    });
    var o = t(77598),
      a = t(91398);
    async function i(e, n) {
      const t = function (e) {
          const n = void 0 === e.nativeWindowId ? "unknown" : String(e.nativeWindowId),
            t = e.windowWorkspaceId?.trim() || "none";
          return `agentHost.clientInstanceId.w${n}.${e.role}.${t}`;
        }(n ?? {
          nativeWindowId: a.cursor.nativeWindowId,
          role: a.cursor.glassWorkspaceRole ?? "ide",
          windowWorkspaceId: a.cursor.windowWorkspaceId
        }),
        i = e.get(t);
      if ("string" == typeof i && i.trim().length > 0) return i.trim();
      const s = (0, o.randomUUID)();
      return await e.update(t, s), s;
    }
    var s = t(51455),
      r = t(76760),
      d = t(77030),
      c = t(60525),
      l = t(13342),
      u = t(85113);
    const h = {
      typeName: "agent.v1.AgentHostService",
      methods: {
        createSession: {
          name: "CreateSession",
          I: c.Hz,
          O: c.R1,
          kind: l.MethodKind.Unary
        },
        forkSession: {
          name: "ForkSession",
          I: c.zF,
          O: c.BZ,
          kind: l.MethodKind.Unary
        },
        listSessions: {
          name: "ListSessions",
          I: c.cK,
          O: c.Qk,
          kind: l.MethodKind.Unary
        },
        hasSession: {
          name: "HasSession",
          I: c.bq,
          O: c.pI,
          kind: l.MethodKind.Unary
        },
        watchSessions: {
          name: "WatchSessions",
          I: c.N9,
          O: c.cy,
          kind: l.MethodKind.ServerStreaming
        },
        listWorkspaces: {
          name: "ListWorkspaces",
          I: c.XO,
          O: c.LX,
          kind: l.MethodKind.Unary
        },
        listSkills: {
          name: "ListSkills",
          I: c.re,
          O: c.nP,
          kind: l.MethodKind.Unary
        },
        listModels: {
          name: "ListModels",
          I: c.d9,
          O: c.BW,
          kind: l.MethodKind.Unary
        },
        resolveModel: {
          name: "ResolveModel",
          I: c.OC,
          O: c.gv,
          kind: l.MethodKind.Unary
        },
        sendMessage: {
          name: "SendMessage",
          I: c.AY,
          O: c.Ot,
          kind: l.MethodKind.Unary
        },
        sendAction: {
          name: "SendAction",
          I: c.J6,
          O: c.Jn,
          kind: l.MethodKind.Unary
        },
        deleteSession: {
          name: "DeleteSession",
          I: c.mq,
          O: c.mY,
          kind: l.MethodKind.Unary
        },
        interruptTurn: {
          name: "InterruptTurn",
          I: c.ty,
          O: c.n4,
          kind: l.MethodKind.Unary
        },
        cancelQueuedTurn: {
          name: "CancelQueuedTurn",
          I: c.To,
          O: c.ZS,
          kind: l.MethodKind.Unary
        },
        reorderQueuedTurns: {
          name: "ReorderQueuedTurns",
          I: c.J4,
          O: c.j2,
          kind: l.MethodKind.Unary
        },
        editQueuedTurn: {
          name: "EditQueuedTurn",
          I: c.dC,
          O: c.vq,
          kind: l.MethodKind.Unary
        },
        respondToInteraction: {
          name: "RespondToInteraction",
          I: c.nK,
          O: c.Th,
          kind: l.MethodKind.Unary
        },
        watchSessionInteractions: {
          name: "WatchSessionInteractions",
          I: c.X7,
          O: c.Mt,
          kind: l.MethodKind.ServerStreaming
        },
        watchSessionBackgroundWork: {
          name: "WatchSessionBackgroundWork",
          I: c.j$,
          O: c.Ml,
          kind: l.MethodKind.ServerStreaming
        },
        watchSessionTurnLifecycle: {
          name: "WatchSessionTurnLifecycle",
          I: c.X,
          O: c.m$,
          kind: l.MethodKind.ServerStreaming
        },
        watchTurns: {
          name: "WatchTurns",
          I: c.uT,
          O: c.pZ,
          kind: l.MethodKind.ServerStreaming
        },
        abortBackgroundWork: {
          name: "AbortBackgroundWork",
          I: c.c_,
          O: c.k4,
          kind: l.MethodKind.Unary
        },
        abortAllBackgroundWork: {
          name: "AbortAllBackgroundWork",
          I: c.vC,
          O: c.fF,
          kind: l.MethodKind.Unary
        },
        watchAgentHostSessionShellOutput: {
          name: "WatchAgentHostSessionShellOutput",
          I: c.Fg,
          O: c.k9,
          kind: l.MethodKind.ServerStreaming
        },
        writeAgentHostSessionShellInput: {
          name: "WriteAgentHostSessionShellInput",
          I: c.Ev,
          O: c.Qf,
          kind: l.MethodKind.Unary
        },
        attachSession: {
          name: "AttachSession",
          I: c.EM,
          O: c.cp,
          kind: l.MethodKind.ServerStreaming
        },
        getSessionBlobs: {
          name: "GetSessionBlobs",
          I: c.z4,
          O: c.NY,
          kind: l.MethodKind.Unary
        },
        readFile: {
          name: "ReadFile",
          I: c.Xi,
          O: c.JK,
          kind: l.MethodKind.ServerStreaming
        },
        getDaemonInfo: {
          name: "GetDaemonInfo",
          I: c.OZ,
          O: c.D7,
          kind: l.MethodKind.Unary
        },
        shutdownDaemon: {
          name: "ShutdownDaemon",
          I: c.H0,
          O: c.Zi,
          kind: l.MethodKind.Unary
        },
        updateDaemonAuth: {
          name: "UpdateDaemonAuth",
          I: c.IO,
          O: c.Wn,
          kind: l.MethodKind.Unary
        },
        setSessionTitle: {
          name: "SetSessionTitle",
          I: c.aq,
          O: c.Pg,
          kind: l.MethodKind.Unary
        },
        pauseGoal: {
          name: "PauseGoal",
          I: c.yE,
          O: c.VA,
          kind: l.MethodKind.Unary
        },
        resumeGoal: {
          name: "ResumeGoal",
          I: c.Tq,
          O: c.Nu,
          kind: l.MethodKind.Unary
        },
        openAgentHostSurfaceChannel: {
          name: "OpenAgentHostSurfaceChannel",
          I: u.HG,
          O: u.ww,
          kind: l.MethodKind.ServerStreaming
        },
        respondAgentHostSurfaceCallback: {
          name: "RespondAgentHostSurfaceCallback",
          I: u.a,
          O: u.q_,
          kind: l.MethodKind.Unary
        },
        pushAgentHostSessionPermissions: {
          name: "PushAgentHostSessionPermissions",
          I: u.DL,
          O: u.pj,
          kind: l.MethodKind.Unary
        }
      }
    };
    var p = t(59844),
      m = t(97418);
    const g = "http://127.0.0.1";
    function w(e) {
      const n = {
          socketPath: e.socketPath,
          maxSessionMemory: 128,
          createConnection: () => d.connect(e.socketPath)
        },
        t = new m.gE(g, void 0, n),
        o = (0, m.Aw)({
          baseUrl: g,
          httpVersion: "2",
          sessionManager: t
        });
      return {
        client: (0, p.UU)(h, o),
        close: () => {
          t.abort();
        }
      };
    }
    var f = t(48161);
    function k(e) {
      return (0, r.join)(e, ".cursor-agents");
    }
    function S(e) {
      return `unix://${e.path}`;
    }
    var b = t(16090),
      I = t(98106);
    async function v(e, n = {}) {
      return e.getDaemonInfo(new c.OZ({
        expectedApiSchemaRevision: n.expectedApiSchemaRevision ?? "1",
        desiredLocalLoopEnabled: !0 === n.desiredLocalLoopEnabled,
        allowNewerSchema: n.allowNewerSchema
      }));
    }
    var y = t(31421),
      E = t(73024);
    const O = ["dist", "agent-host-daemon"],
      M = ["dist", "bin", "daemon.cjs"],
      P = ["dist/node_modules/tree-sitter/build/Release/tree_sitter_runtime_binding.node", "dist/node_modules/tree-sitter-bash/build/Release/tree_sitter_bash_binding.node"],
      C = ["dist/node_modules/tree-sitter/package.json", "dist/node_modules/tree-sitter/index.js", "dist/node_modules/tree-sitter-bash/package.json", "dist/node_modules/tree-sitter-bash/bindings/node/index.js", "dist/node_modules/node-gyp-build/package.json"];
    function U(e, n) {
      return (0, r.join)(e, n);
    }
    function D(e) {
      const n = function (e) {
          return (0, r.join)(e, ...O);
        }(e),
        t = U(n, M.join("/")),
        o = P.map(e => U(n, e));
      return {
        extensionPath: e,
        packagedDaemonRoot: n,
        daemonCjsPath: t,
        nativeBindingPaths: o
      };
    }
    const _ = ["CURSOR_API_KEY", "CURSOR_SERVICE_ACCOUNT_KEY"];
    function R(e) {
      const n = D(e.extensionPath);
      !function (e) {
        if (!(0, E.existsSync)(e.daemonCjsPath)) throw new Error(`packaged agent-host-daemon entry missing: ${e.daemonCjsPath}. Run the cursor-agent-host compile-dist pipeline so dist/agent-host-daemon is copied.`);
        const n = [...e.nativeBindingPaths, ...C.map(n => U(e.packagedDaemonRoot, n))].filter(e => !(0, E.existsSync)(e));
        if (n.length > 0) throw new Error(`packaged agent-host-daemon native tree is incomplete (missing ${n.join(", ")}). The host bundler must copy dist/node_modules from @anysphere/agent-host-daemon, not skip natives.`);
      }(n);
      const t = function () {
        const e = a.env.bundledNodePath?.();
        if (void 0 !== e && e.length > 0) return e;
        if (process.versions.electron) throw new Error("vscode.env.bundledNodePath() is required to spawn the packaged agent-host-daemon in Electron; refusing process.execPath because that would start a second Cursor instance");
        return process.execPath;
      }();
      !function (e) {
        const n = (0, r.basename)(e);
        if ("node" !== n && "node.exe" !== n) throw new Error(`packaged daemon must be launched with bundled Node (basename node/node.exe), got ${e}`);
        if (process.versions.electron && e === process.execPath) throw new Error("packaged daemon must not spawn process.execPath inside Electron (that is a second Cursor)");
      }(t);
      const o = function (e) {
        const n = [e.daemonCjsPath, "--listen", (t = e.listen, `unix://${t.path}`)];
        var t;
        return !0 === e.localLoop && n.push("--local-loop"), !0 === e.updaterEnabled && n.push("--updater"), !0 === e.nativeCloudSubagents && n.push("--native-cloud-subagents"), !0 === e.surfaceOwnsBackgroundWakeups && n.push("--surface-owns-background-wakeups"), void 0 !== e.projectDir && n.push("--project-dir", e.projectDir), void 0 !== e.blobsDir && n.push("--blobs-dir", e.blobsDir), n;
      }({
        daemonCjsPath: n.daemonCjsPath,
        listen: e.listen,
        localLoop: e.localLoop,
        updaterEnabled: e.updaterEnabled,
        nativeCloudSubagents: e.nativeCloudSubagents,
        surfaceOwnsBackgroundWakeups: e.surfaceOwnsBackgroundWakeups,
        projectDir: e.projectDir,
        blobsDir: e.blobsDir
      });
      !function (e) {
        const n = e[0];
        if (void 0 === n || !n.endsWith("daemon.cjs")) throw new Error(`packaged daemon argv must start with dist/bin/daemon.cjs, got ${JSON.stringify(e)}`);
        if (e.some(e => e.endsWith(".mjs") || e.includes("tsx") || e.endsWith("agent-host-daemon.mjs"))) throw new Error(`packaged daemon argv must not use the .mjs wrapper or tsx: ${JSON.stringify(e)}`);
      }(o);
      return {
        command: t,
        argv: o,
        env: function (e, n) {
          let t = function (e, n) {
            return void 0 === n || 0 === n.trim().length ? e : {
              ...e,
              CURSOR_API_ENDPOINT: n.trim()
            };
          }(e, n.apiEndpoint);
          const o = n.ripgrepPath?.trim();
          void 0 !== o && o.length > 0 && (t = {
            ...t,
            CURSOR_AGENT_HOST_RIPGREP_PATH: o
          });
          const a = n.sandboxHelperPath?.trim();
          return void 0 !== a && a.length > 0 && (t = {
            ...t,
            CURSOR_AGENT_HOST_SANDBOX_HELPER_PATH: a
          }), t;
        }(function (e, n) {
          const t = {
            ...e,
            ELECTRON_RUN_AS_NODE: "1",
            HOME: n,
            USERPROFILE: n
          };
          for (const e of _) delete t[e];
          return t;
        }(e.env ?? process.env, e.homeDir), e.networkEnv ?? {}),
        cwd: e.cwd ?? n.packagedDaemonRoot,
        layout: n,
        listen: e.listen,
        homeDir: e.homeDir
      };
    }
    function K(e) {
      const n = R(e);
      return {
        child: (0, y.spawn)(n.command, [...n.argv], {
          cwd: n.cwd,
          env: n.env,
          detached: e.detached ?? !0,
          stdio: e.stdio ?? ["ignore", "ignore", "pipe"]
        }),
        plan: n
      };
    }
    async function L(e) {
      const n = !0 === e.localLoopEnabled,
        t = e.env ?? process.env,
        a = e.homeDir ?? function (e = process.env) {
          const n = e.HOME ?? e.USERPROFILE;
          return void 0 !== n && n.length > 0 ? n : (0, f.homedir)();
        }(t),
        i = e.listen ?? function (e) {
          return {
            kind: "unix",
            path: (0, r.join)(k(e), "daemon.sock")
          };
        }(a),
        d = e.clientInstanceId ?? (0, o.randomUUID)(),
        c = e.waitForReadyMs ?? 6e4,
        l = await x(i.path, n);
      if ("ready" === l.kind) return H({
        clientInstanceId: d,
        clientHandle: l.clientHandle,
        info: l.info,
        listen: i,
        localLoopEnabled: n,
        didSpawn: !1
      });
      "mismatch" === l.kind && (await T(i.path, n)), await (0, s.mkdir)(a, {
        recursive: !0
      }), await (0, s.mkdir)((0, r.dirname)(i.path), {
        recursive: !0
      });
      const u = (e.spawnDaemon ?? K)({
        extensionPath: e.extensionPath,
        listen: i,
        homeDir: a,
        env: t,
        localLoop: n,
        updaterEnabled: !0 === e.updaterEnabled,
        nativeCloudSubagents: !0 === e.nativeCloudSubagents,
        surfaceOwnsBackgroundWakeups: !0 === e.surfaceOwnsBackgroundWakeups,
        networkEnv: {
          apiEndpoint: e.apiEndpoint,
          ripgrepPath: e.ripgrepPath,
          sandboxHelperPath: e.sandboxHelperPath
        },
        detached: !0,
        stdio: ["ignore", "ignore", "ignore"]
      });
      u.child.unref();
      try {
        return await async function (e) {
          const n = Date.now() + e.waitForReadyMs;
          let t;
          for (; Date.now() < n;) {
            if (null !== e.child.exitCode || null !== e.child.signalCode) {
              t ??= Date.now();
              const n = await x(e.listen.path, e.localLoopEnabled);
              if ("ready" === n.kind) return H({
                clientInstanceId: e.clientInstanceId,
                clientHandle: n.clientHandle,
                info: n.info,
                listen: e.listen,
                localLoopEnabled: e.localLoopEnabled,
                didSpawn: !1
              });
              if ("mismatch" === n.kind && (await T(e.listen.path, e.localLoopEnabled)), Date.now() - t >= 5e3) throw new Error(`packaged agent-host-daemon exited before handshake at ${S(e.listen)}`);
              await A(50);
              continue;
            }
            const n = await x(e.listen.path, e.localLoopEnabled);
            if ("ready" === n.kind) {
              const t = void 0 !== e.child.pid && n.info.processPid === e.child.pid;
              return H({
                clientInstanceId: e.clientInstanceId,
                clientHandle: n.clientHandle,
                info: n.info,
                listen: e.listen,
                localLoopEnabled: e.localLoopEnabled,
                didSpawn: t
              });
            }
            "mismatch" === n.kind && (await T(e.listen.path, e.localLoopEnabled)), await A(50);
          }
          throw new Error(`timed out after ${String(e.waitForReadyMs)}ms waiting for packaged agent-host-daemon at ${S(e.listen)}`);
        }({
          child: u.child,
          listen: i,
          localLoopEnabled: n,
          clientInstanceId: d,
          waitForReadyMs: c
        });
      } catch (e) {
        const t = await x(i.path, n);
        if ("ready" === t.kind) return H({
          clientInstanceId: d,
          clientHandle: t.clientHandle,
          info: t.info,
          listen: i,
          localLoopEnabled: n,
          didSpawn: !1
        });
        throw function (e) {
          if (null !== e.exitCode || null !== e.signalCode) return;
          e.kill("SIGTERM");
        }(u.child), "mismatch" === t.kind && (await T(i.path, n)), e;
      }
    }
    function H(e) {
      let n = !1;
      return {
        clientInstanceId: e.clientInstanceId,
        client: e.clientHandle.client,
        info: e.info,
        listen: e.listen,
        localLoopEnabled: e.localLoopEnabled,
        didSpawn: e.didSpawn,
        close: () => {
          n || (n = !0, e.clientHandle.close());
        }
      };
    }
    async function x(e, n) {
      const t = w({
        socketPath: e
      });
      try {
        return {
          kind: "ready",
          clientHandle: t,
          info: await v(t.client, {
            desiredLocalLoopEnabled: n
          })
        };
      } catch (e) {
        return t.close(), function (e) {
          return e instanceof b.T && (e.code === I.C.FailedPrecondition || e.code === I.C.Unimplemented);
        }(e) ? {
          kind: "mismatch",
          error: e
        } : {
          kind: "unreachable"
        };
      }
    }
    async function T(e, n) {
      const t = w({
        socketPath: e
      });
      try {
        throw await async function (e, n = {}, t) {
          try {
            return await v(e, n);
          } catch (e) {
            throw (o = {
              didSpawnThisDaemon: !1,
              runningSessionCount: 0,
              terminate: t
            }).didSpawnThisDaemon && (o.runningSessionCount > 0 || o.terminate), e;
          }
          var o;
        }(t.client, {
          desiredLocalLoopEnabled: n
        }), new Error("agent-host-daemon handshake mismatch did not fail loud");
      } finally {
        t.close();
      }
    }
    function A(e) {
      return new Promise(n => {
        setTimeout(n, e);
      });
    }
    const W = ["agent_host_plugins.v1", "agent_host_agent_store.v1", "auth_refresh.v1"];
    function j(e, n = W) {
      const t = new Set(e.map(e => e.trim()).filter(e => e.length > 0));
      return n.filter(e => !t.has(e));
    }
    class N extends Error {
      constructor(e) {
        super(`agent-host-daemon is busy and missing required capabilities: ${e.join(", ")}`), this.name = "BusyIncompatibleDaemonError";
      }
    }
    async function B(e) {
      try {
        await e.shutdownDaemon(new c.H0({
          onlyIfIdle: !0,
          reason: "cursor-agent-host: replace idle daemon missing capabilities"
        }));
      } catch (e) {
        if (!function (e) {
          if (!(e instanceof b.T)) return !1;
          if (e.code === I.C.Unavailable || e.code === I.C.Aborted || e.code === I.C.Canceled) return !0;
          if (e.code === I.C.Internal) {
            const n = e.message.toLowerCase();
            return n.includes("missing status") || n.includes("protocol error") || n.includes("stream closed");
          }
          return !1;
        }(e)) throw e;
      }
    }
    async function $(e) {
      const n = j(e.info.capabilities ?? []);
      if (0 === n.length) return "compatible";
      if (e.info.runningSessionCount > 0) throw new N(n);
      return await B(e.client), "idle-replaced";
    }
    async function F(e) {
      if ("win32" === (e.platform ?? process.platform)) throw new Error("cursor_agent_host_move_exec ON is not supported on Windows in this cut (no named pipes)");
      const n = e.clientInstanceId ?? (await i(e.globalState)),
        t = e.connect ?? L,
        o = () => t({
          extensionPath: e.extensionPath,
          localLoopEnabled: e.localLoopEnabled,
          updaterEnabled: e.updaterEnabled,
          nativeCloudSubagents: e.nativeCloudSubagentsEnabled,
          surfaceOwnsBackgroundWakeups: !0,
          clientInstanceId: n,
          apiEndpoint: e.apiEndpoint,
          ripgrepPath: e.ripgrepPath,
          sandboxHelperPath: e.sandboxHelperPath,
          homeDir: e.homeDir,
          listen: e.listen,
          env: e.env,
          waitForReadyMs: e.waitForReadyMs,
          spawnDaemon: e.spawnDaemon
        });
      let a = await o();
      try {
        if ("idle-replaced" === (await $({
          client: a.client,
          info: a.info
        }))) {
          a.close(), a = await o();
          if ("compatible" !== (await $({
            client: a.client,
            info: a.info
          }))) throw new Error(`respawned agent-host-daemon is still missing required capabilities: ${j(a.info.capabilities ?? []).join(", ")}`);
        }
      } catch (e) {
        throw a.close(), e;
      }
      return a;
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-agent-host/dist/24.js.map
