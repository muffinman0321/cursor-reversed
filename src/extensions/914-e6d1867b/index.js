"use strict";

exports.id = 914, exports.ids = [914], exports.modules = {
  41914(e, t, n) {
    n.d(t, {
      createDaemonAgentHostProvider: () => f
    });
    var s = n(16090),
      a = n(98106),
      o = n(91398),
      i = n(60525),
      r = n(85113);
    function c(e) {
      return void 0 === (t = e.request.workspacePathsFilter) || 0 === t.length || t.every(e => 0 === e.trim().length) ? function (e) {
        const t = (n = e.workspacePaths, [...n].filter(e => e.trim().length > 0));
        var n;
        if (!0 === e.isGlassRoot && 0 === t.length && t.push(e.clientInstanceId), 0 === t.length) throw new Error("agent-host: workspace_paths_filter must be non-empty (daemon fail-closed)");
        return new i.cK({
          workspacePathsFilter: t,
          includeChildren: e.includeChildren,
          parentSessionId: e.parentSessionId,
          limit: e.limit,
          ownerClientInstanceId: !0 === e.isGlassRoot ? e.clientInstanceId : void 0,
          includeOwnerUnrootedSessions: !0 === e.isGlassRoot || void 0
        });
      }({
        workspacePaths: e.windowWorkspacePaths,
        clientInstanceId: e.clientInstanceId,
        isGlassRoot: e.isGlassRoot,
        includeChildren: e.request.includeChildren,
        parentSessionId: (e.request.parentSessionId ?? "").length > 0 ? e.request.parentSessionId : void 0,
        limit: e.request.limit
      }) : !0 === e.isGlassRoot && 0 === (e.request.ownerClientInstanceId ?? "").length ? new i.cK({
        includeChildren: e.request.includeChildren,
        parentSessionId: e.request.parentSessionId,
        limit: e.request.limit,
        workspacePathsFilter: e.request.workspacePathsFilter,
        matchAnyWorkspaceRoot: e.request.matchAnyWorkspaceRoot,
        ownerClientInstanceId: e.clientInstanceId,
        includeOwnerUnrootedSessions: !0
      }) : e.request;
      var t;
    }
    var d = n(13574);
    function l(e) {
      switch (e) {
        case "unrestricted":
          return r.pB.UNRESTRICTED;
        case "allowlist":
          return r.pB.ALLOWLIST;
        case "ask-every-time":
          return r.pB.ASK_EVERY_TIME;
        default:
          return r.pB.UNSPECIFIED;
      }
    }
    function u(e) {
      switch (e) {
        case "system":
          return r.wb.SYSTEM;
        case "workspace":
          return r.wb.WORKSPACE;
        default:
          return;
      }
    }
    function w(e) {
      if (void 0 === e) return;
      if ("insecure_none" === e.type) return new d.Mw({
        type: d.vc.INSECURE_NONE,
        ...(void 0 === e.captureDenies ? {} : {
          captureDenies: e.captureDenies
        }),
        ...(void 0 === e.debugOutputDir ? {} : {
          debugOutputDir: e.debugOutputDir
        })
      });
      const t = function (e) {
          switch (e) {
            case "workspace":
              return d.Sz.WORKSPACE;
            case "system":
              return d.Sz.SYSTEM;
            default:
              return d.Sz.UNSPECIFIED;
          }
        }(e.readBoundary),
        n = {
          networkAccess: e.networkAccess,
          readBoundary: t,
          ...(void 0 === e.captureDenies ? {} : {
            captureDenies: e.captureDenies
          }),
          ...(void 0 === e.debugOutputDir ? {} : {
            debugOutputDir: e.debugOutputDir
          }),
          ...(void 0 === e.skipStatsigDefaults ? {} : {
            skipStatsigDefaults: e.skipStatsigDefaults
          })
        };
      return "workspace_readonly" === e.type ? new d.Mw({
        type: d.vc.WORKSPACE_READONLY,
        additionalReadonlyPaths: [...(e.additionalReadonlyPaths ?? [])],
        additionalReadPaths: [...(e.additionalReadPaths ?? [])],
        ...n
      }) : new d.Mw({
        type: d.vc.WORKSPACE_READWRITE,
        additionalReadwritePaths: [...(e.additionalReadwritePaths ?? [])],
        additionalReadonlyPaths: [...(e.additionalReadonlyPaths ?? [])],
        additionalReadPaths: [...(e.additionalReadPaths ?? [])],
        ...(void 0 === e.disableTmpWrite ? {} : {
          disableTmpWrite: e.disableTmpWrite
        }),
        ...n
      });
    }
    function p(e) {
      return new r.Xn({
        allow: [...e.allow],
        deny: [...e.deny],
        approvalMode: l(e.approvalMode),
        readBoundary: u(e.readBoundary),
        userSandboxDataFolderName: e.userSandboxDataFolderName,
        userConfiguredPolicy: w(e.userConfiguredPolicy),
        dashboardTerminalAllowlistOverriddenByPermissionsFile: e.dashboardTerminalAllowlistOverriddenByPermissionsFile,
        ...(void 0 === e.smartAllowlistEnabled ? {} : {
          smartAllowlistEnabled: e.smartAllowlistEnabled
        }),
        ...(void 0 === e.promptWorkspaceWrites ? {} : {
          promptWorkspaceWrites: e.promptWorkspaceWrites
        }),
        smartAllowlistDenylist: [...(e.smartAllowlistDenylist ?? [])]
      });
    }
    var h = n(69584);
    class y extends Error {
      constructor(e) {
        super(`agent-host: catalogHydrate but HasSession is false for ${e}; do not proto-Create`), this.name = "HydrateMissError";
      }
    }
    async function I(e) {
      const t = function (e) {
        return e.exists ? {
          action: "rebind"
        } : e.catalogHydrate ? {
          action: "hydrate-miss"
        } : {
          action: "create"
        };
      }({
        exists: (await e.client.hasSession(new i.bq({
          sessionId: e.input.sessionId
        }))).exists,
        catalogHydrate: !0 === e.input.catalogHydrate
      });
      if ("rebind" === t.action) return {
        action: "rebind"
      };
      if ("hydrate-miss" === t.action) throw new y(e.input.sessionId);
      return await e.client.createSession(function (e) {
        return new i.Hz({
          sessionId: e.input.sessionId,
          clientInstanceId: e.clientInstanceId,
          sessionOptions: {
            workspacePaths: [...e.input.workspacePaths],
            ...(void 0 === e.input.isGlassRoot ? {} : {
              isGlassRoot: e.input.isGlassRoot
            }),
            ...(void 0 === e.input.worktreeMainPath ? {} : {
              worktreeMainPath: e.input.worktreeMainPath
            }),
            ...(void 0 === e.input.owningProject ? {} : {
              owningProject: {
                projectAgentId: e.input.owningProject.projectAgentId,
                ...(void 0 === e.input.owningProject.projectName ? {} : {
                  projectName: e.input.owningProject.projectName
                })
              }
            }),
            ...(!0 === e.input.hostedMcpRoutingEnabled ? {
              hostedMcpRoutingEnabled: !0
            } : {})
          },
          ...(void 0 === e.input.initialHistory ? {} : {
            initialHistory: h.Y9z.fromBinary(e.input.initialHistory)
          })
        });
      }({
        clientInstanceId: e.clientInstanceId,
        input: e.input
      })), {
        action: "create"
      };
    }
    const g = new Set(["watchSessions", "watchSessionInteractions", "watchSessionBackgroundWork", "watchSessionTurnLifecycle", "watchTurns", "watchAgentHostSessionShellOutput", "attachSession", "readFile", "openAgentHostSurfaceChannel"]);
    function m(e) {
      let t = 0;
      const n = [],
        s = () => {
          const e = n.splice(0);
          for (const t of e) t();
        },
        a = () => {
          t--;
        },
        o = e => {
          let a;
          const o = (t > 0 ? Promise.resolve() : new Promise(e => {
            n.push(e), queueMicrotask(s);
          })).then(() => {
            a = e();
          });
          return {
            [Symbol.asyncIterator]() {
              let e;
              return {
                next: async () => (await o, e ??= a[Symbol.asyncIterator](), e.next()),
                return: async t => (await o, void 0 === e?.return ? {
                  done: !0,
                  value: void 0
                } : e.return(t)),
                async throw(t) {
                  if (await o, void 0 === e?.throw) throw t;
                  return e.throw(t);
                }
              };
            }
          };
        };
      return new Proxy(e, {
        get(e, n, i) {
          const r = Reflect.get(e, n, i);
          if ("function" != typeof r) return r;
          const c = r.bind(e);
          return g.has(String(n)) ? (d = c, (...e) => o(() => d(...e))) : (e => (...n) => {
            t++;
            try {
              const t = e(...n);
              return s(), Promise.resolve(t).finally(() => a());
            } catch (e) {
              throw a(), e;
            }
          })(c);
          var d;
        }
      });
    }
    function f(e) {
      const t = m(e.client),
        n = new Map(),
        d = new Map(),
        l = new Map(),
        u = "rootWorkspace" === o.cursor.glassWorkspaceRole,
        w = new Set(),
        h = o.cursor.onDidChangeAgentHostSessionCatalogArchived(({
          sessionId: e,
          isArchived: t
        }) => {
          t ? w.add(e) : w.delete(e);
        }),
        y = () => {
          const t = e.workspacePaths?.();
          return void 0 !== t && t.length > 0 ? [...t] : (o.workspace.workspaceFolders ?? []).map(e => e.uri.fsPath);
        },
        g = t => function (e) {
          const t = c({
            request: new i.cK({
              workspacePathsFilter: e.request.workspacePathsFilter,
              matchAnyWorkspaceRoot: e.request.matchAnyWorkspaceRoot,
              ownerClientInstanceId: e.request.ownerClientInstanceId,
              includeOwnerUnrootedSessions: e.request.includeOwnerUnrootedSessions
            }),
            windowWorkspacePaths: e.windowWorkspacePaths,
            clientInstanceId: e.clientInstanceId,
            isGlassRoot: e.isGlassRoot
          });
          return new i.N9({
            workspacePathsFilter: t.workspacePathsFilter,
            matchAnyWorkspaceRoot: t.matchAnyWorkspaceRoot,
            ownerClientInstanceId: t.ownerClientInstanceId,
            includeOwnerUnrootedSessions: t.includeOwnerUnrootedSessions
          });
        }({
          request: t,
          windowWorkspacePaths: y(),
          clientInstanceId: e.clientInstanceId,
          isGlassRoot: u
        }),
        f = n => {
          d.get(n.sessionId)?.dispose();
          const s = n.onDidChangePermissions(s => {
            const a = (async (n, s) => {
              await t.pushAgentHostSessionPermissions(new r.DL({
                sessionId: n,
                clientInstanceId: e.clientInstanceId,
                permissions: p(s)
              }));
            })(n.sessionId, s);
            l.set(n.sessionId, a), a.catch(() => {});
          });
          d.set(n.sessionId, s);
        },
        P = e => {
          d.get(e)?.dispose(), d.delete(e), l.delete(e), n.delete(e);
        },
        v = t => ({
          sessionId: t.sessionId,
          workspacePaths: t.workspacePaths,
          catalogHydrate: t.catalogHydrate,
          isGlassRoot: t.isGlassRoot,
          worktreeMainPath: t.worktreeMainPath,
          owningProject: t.owningProject,
          initialHistory: t.initialHistory,
          hostedMcpRoutingEnabled: !0 === e.hostedMcpRoutingEnabled?.()
        });
      return {
        sessionHandlers: n,
        ...(void 0 === e.loop ? {} : {
          loop: e.loop
        }),
        async createSession(s) {
          n.set(s.sessionId, s);
          try {
            await I({
              client: t,
              clientInstanceId: e.clientInstanceId,
              input: v(s)
            });
          } catch (e) {
            throw P(s.sessionId), e;
          }
          return f(s), new i.R1().toBinary();
        },
        async deleteSession(e) {
          const n = i.mq.fromBinary(e);
          return P(n.sessionId), async function (e) {
            const t = i.mq.fromBinary(e.request);
            return (await e.client.deleteSession(t)).toBinary();
          }({
            client: t,
            request: e
          });
        },
        async flushPermissionPush(e) {
          await l.get(e);
        },
        async listSessions(n) {
          const s = await t.listSessions((t => c({
            request: t,
            windowWorkspacePaths: y(),
            clientInstanceId: e.clientInstanceId,
            isGlassRoot: u
          }))(i.cK.fromBinary(n)));
          return s.sessions = s.sessions.filter(e => !w.has(e.sessionId)), s.toBinary();
        },
        watchSessions: (e, n) => k(t.watchSessions(g(i.N9.fromBinary(e)), {
          signal: S(n)
        }), n),
        async sendMessage(n) {
          const s = i.AY.fromBinary(n);
          return s.clientInstanceId = e.clientInstanceId, (await t.sendMessage(s)).toBinary();
        },
        async sendAction(n) {
          const s = i.J6.fromBinary(n);
          return s.clientInstanceId = e.clientInstanceId, (await t.sendAction(s)).toBinary();
        },
        interruptTurn: async e => (await t.interruptTurn(i.ty.fromBinary(e))).toBinary(),
        cancelQueuedTurn: async e => (await t.cancelQueuedTurn(i.To.fromBinary(e))).toBinary(),
        async respondToInteraction(e) {
          const n = i.nK.fromBinary(e);
          try {
            return (await t.respondToInteraction(n)).toBinary();
          } catch (e) {
            if (e instanceof s.T && e.code === a.C.InvalidArgument) {
              const t = new Error(e.rawMessage);
              throw t.name = "AgentHostInvalidInteractionResponseError", t;
            }
            throw e;
          }
        },
        watchSessionInteractions: (e, n) => k(t.watchSessionInteractions(i.X7.fromBinary(e), {
          signal: S(n)
        }), n),
        watchSessionBackgroundWork: (e, n) => k(t.watchSessionBackgroundWork(i.j$.fromBinary(e), {
          signal: S(n)
        }), n),
        watchSessionTurnLifecycle: (e, n) => k(t.watchSessionTurnLifecycle(i.X.fromBinary(e), {
          signal: S(n)
        }), n),
        watchTurns: n => k(t.watchTurns(new i.uT({
          clientInstanceId: e.clientInstanceId
        }), {
          signal: S(n)
        }), n),
        abortBackgroundWork: async e => (await t.abortBackgroundWork(i.c_.fromBinary(e))).toBinary(),
        abortAllBackgroundWork: async e => (await t.abortAllBackgroundWork(i.vC.fromBinary(e))).toBinary(),
        attachSession(n, s) {
          const a = i.EM.fromBinary(n);
          return k(t.attachSession(new i.EM({
            sessionId: a.sessionId,
            clientInstanceId: e.clientInstanceId,
            lastEventId: a.lastEventId,
            backgroundTaskCompletionsOnly: a.backgroundTaskCompletionsOnly,
            turnId: a.turnId
          }), {
            signal: S(s)
          }), s);
        },
        async setSessionTitle(e) {
          await t.setSessionTitle(new i.aq({
            sessionId: e.sessionId,
            title: e.title
          }));
        },
        getSessionBlobs: async e => (await t.getSessionBlobs(i.z4.fromBinary(e))).toBinary(),
        async *readFile(e, n) {
          yield* k(t.readFile(i.Xi.fromBinary(e), {
            signal: S(n)
          }), n);
        },
        async listWorkspaces(e) {
          i.XO.fromBinary(e);
          const t = await o.cursor.listAgentHostWorkspaceCatalog();
          return void 0 === t ? new i.LX().toBinary() : new i.LX({
            workspaces: t.map(e => new i.hq({
              workspacePaths: [...e.workspacePaths],
              ...(void 0 === e.worktreeMainPath ? {} : {
                worktreeMainPath: e.worktreeMainPath
              }),
              ...(void 0 === e.displayPath ? {} : {
                displayPath: e.displayPath
              })
            }))
          }).toBinary();
        },
        async fetchPrivateInferenceCatalog() {},
        dispose() {
          h.dispose();
        }
      };
    }
    async function* k(e, t) {
      for await (const n of e) {
        if (!0 === t?.isCancellationRequested) return;
        yield n.toBinary();
      }
    }
    function S(e) {
      const t = new AbortController();
      return !0 === e?.isCancellationRequested ? (t.abort(), t.signal) : (e?.onCancellationRequested?.(() => t.abort()), t.signal);
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-agent-host/dist/914.js.map
