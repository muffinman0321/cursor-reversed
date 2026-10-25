class od {
        constructor(e, t, r, {
          workspacePaths: n,
          workspacePath: s,
          worktreeMainPath: o,
          onWriteForAiTracking: i,
          writeFileMutationGuard: a,
          toolCallReads: c
        }) {
          this.fileChangeTracker = e, this.permissionsService = t, this.pendingDecisionProvider = r, this.workspacePaths = n, this.workspacePath = s, this.worktreeMainPath = o, this.onWriteForAiTracking = i, this.writeFileMutationGuard = a, this.toolCallReads = c;
        }
        async execute(e, t) {
          if (function (e) {
            if (!e.startsWith("file://")) return !1;
            try {
              return (0, ms.fileURLToPath)(e), !1;
            } catch {
              return !0;
            }
          }(t.path)) return new ji.v3({
            result: {
              case: "error",
              value: new ji.QM({
                path: t.path,
                error: `${t.path} is not a valid file URL. Use an absolute path instead.`
              })
            }
          });
          const r = (0, M.o1)(t.path, this.workspacePath),
            n = this.toolCallReads,
            s = void 0 !== n && "" !== t.toolCallId ? n.take({
              toolCallId: t.toolCallId,
              resolvedPath: r
            }) : void 0,
            o = {
              writeStarted: !1
            },
            i = () => {
              void 0 === s || o.writeStarted || n?.restore(s);
            };
          try {
            const n = await this.executeWithRecord(e, t, r, s?.recorded, o);
            return cd(n) && i(), n;
          } catch (e) {
            throw i(), e;
          }
        }
        async executeWithRecord(e, t, r, o, i) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = td(a, (0, I.VI)(e.withName("LocalWriteExecutor.execute")), !1).ctx,
              l = (t.path, t.fileText),
              u = t.fileBytes.length > 0 ? t.fileBytes : void 0,
              d = Gc(r, ["assets", "agent-tools", "swarm-agents"]);
            if ((0, M.fl)({
              targetPath: r,
              workspacePaths: this.workspacePaths,
              mainWorktreePath: this.worktreeMainPath
            })) return new ji.v3({
              result: {
                case: "error",
                value: new ji.QM({
                  path: r,
                  error: M.PS
                })
              }
            });
            let p,
              m = !1;
            try {
              (await (0, n.stat)(r)).size <= it ? p = await sd(c, "readText before write", 3e3, () => (0, ke.yR)(r, t.encodingHint)) : m = !0;
            } catch {}
            const h = (await Hc(r)).resolvedPath,
              f = r.split(s.sep).pop()?.toLowerCase() ?? "",
              g = (".cursorignore" === f ? {
                type: "permissionsConfig"
              } : void 0) ?? (await sd(c, "permissionsService.shouldBlockWrite", 3e3, () => this.permissionsService.shouldBlockWrite(c, h, l)));
            if (g) {
              const e = await sd(c, "handleBlockReason", 3e3, () => Et(g, {
                onNeedsApproval: async (e, n) => {
                  const s = "fileEdit" !== n?.type || n.isNewFile,
                    i = "fileEdit" === n?.type ? n.diffString : l,
                    a = "fileEdit" === n?.type ? n.blockReason : void 0;
                  if (await $u(o, h)) return id(r);
                  const c = await this.pendingDecisionProvider.requestApproval({
                    type: Ps.Write,
                    details: {
                      path: r,
                      reason: e,
                      isNewFile: s,
                      diffString: i,
                      before: p,
                      after: l,
                      blockReason: a
                    },
                    toolCallId: t.toolCallId
                  });
                  return c.approved ? null : new ji.v3({
                    result: {
                      case: "rejected",
                      value: new ji.en({
                        path: r,
                        reason: c.reason || ""
                      })
                    }
                  });
                },
                onUserRejected: e => new ji.v3({
                  result: {
                    case: "rejected",
                    value: new ji.en({
                      path: r,
                      reason: e || ""
                    })
                  }
                }),
                onPermissionDenied: (e, t) => new ji.v3({
                  result: {
                    case: "permissionDenied",
                    value: new ji.U7({
                      path: r,
                      error: e,
                      isReadonly: t?.isReadonly ?? !1
                    })
                  }
                })
              }));
              if (null !== e) return e;
            }
            const y = (0, s.dirname)(h);
            if (await async function (e, t) {
              if ("fingerprint" !== e?.kind) return !1;
              try {
                return !(await Wu(t));
              } catch {
                return !1;
              }
            }(o, y)) return id(r);
            try {
              await sd(c, "mkdir", 3e3, () => (0, n.mkdir)(y, {
                recursive: !0
              }));
            } catch (e) {
              const t = e.code;
              return "EACCES" === t || "EPERM" === t ? new ji.v3({
                result: {
                  case: "permissionDenied",
                  value: new ji.U7({
                    path: r,
                    directory: y,
                    operation: "create_directory",
                    error: "Permission denied"
                  })
                }
              }) : new ji.v3({
                result: {
                  case: "error",
                  value: new ji.QM({
                    path: r,
                    error: e.message
                  })
                }
              });
            }
            let w, v;
            if (void 0 !== u) w = u, v = 0;else {
              const e = await sd(c, "getBufferForWrite", 3e3, () => (0, ke.Bh)(r, l, this.workspacePath, t.encodingHint));
              w = e.buffer, v = e.lines;
            }
            const _ = () => sd(c, "writeFile", 3e3, async () => {
              if (await $u(o, h)) throw new Error(zu(r));
              let e;
              i.writeStarted = !0, await ed(h, w, {
                flush: !0
              });
              try {
                e = await (0, n.open)((0, s.dirname)(h), Xu.O_RDONLY), await e.sync();
              } catch {} finally {
                await e?.close();
              }
            });
            let b,
              S = !1;
            const k = async () => {
              try {
                await _();
              } catch (e) {
                throw b = e, S = !0, e;
              }
            };
            try {
              void 0 === this.writeFileMutationGuard ? await _() : await this.writeFileMutationGuard.runExclusive(h, k);
            } catch (e) {
              if (void 0 !== this.writeFileMutationGuard && (!S || e !== b)) return new ji.v3({
                result: {
                  case: "error",
                  value: new ji.QM({
                    path: r,
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              });
              if (e instanceof Zu) return new ji.v3({
                result: {
                  case: "permissionDenied",
                  value: new ji.U7({
                    path: r,
                    directory: "",
                    operation: "create_file",
                    error: e.message
                  })
                }
              });
              const t = e.code;
              return "EACCES" === t || "EPERM" === t ? new ji.v3({
                result: {
                  case: "permissionDenied",
                  value: new ji.U7({
                    path: r,
                    directory: "",
                    operation: "create_file",
                    error: "Permission denied"
                  })
                }
              }) : "ENOSPC" === e.code ? new ji.v3({
                result: {
                  case: "noSpace",
                  value: new ji.bM({
                    path: r
                  })
                }
              }) : "EDQUOT" === t ? new ji.v3({
                result: {
                  case: "error",
                  value: new ji.QM({
                    path: r,
                    error: "Agent-store quota exceeded: this write was rejected because the storage quota is full. Nothing was written; your local copy is intact. Delete or truncate files to free space (including resolved *.conflict* files), then retry. Do not retry the same write without freeing space first."
                  })
                }
              }) : new ji.v3({
                result: {
                  case: "error",
                  value: new ji.QM({
                    path: r,
                    error: e.message
                  })
                }
              });
            }
            if (this.fileChangeTracker && void 0 === u && !d && !m) {
              const e = t.toolCallId ? {
                toolCallId: t.toolCallId
              } : void 0;
              await this.fileChangeTracker.trackChange(r, p, l, e);
            }
            if (this.onWriteForAiTracking && void 0 === u && !d) {
              const e = t.toolCallId ? {
                toolCallId: t.toolCallId
              } : {};
              try {
                await this.onWriteForAiTracking({
                  path: r,
                  beforeContent: p,
                  afterContent: l,
                  metadata: e
                });
              } catch (e) {
                nd.warn(c, "onWriteForAiTracking failed (write succeeded)", {
                  path: r,
                  error: e instanceof Error ? e.message : String(e)
                });
              }
            }
            const x = w.byteLength;
            let E;
            if (t.returnFileContentAfterWrite) try {
              E = await sd(c, "readText after write", 3e3, () => (0, ke.yR)(r, t.encodingHint));
            } catch {}
            return new ji.v3({
              result: {
                case: "success",
                value: new ji.j6({
                  path: r,
                  linesCreated: v,
                  fileSize: x,
                  ...(void 0 !== E && {
                    fileContentAfterWrite: E
                  })
                })
              }
            });
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            rd(a);
          }
        }
      }
      function id(e) {
        return new ji.v3({
          result: {
            case: "error",
            value: new ji.QM({
              path: e,
              error: zu(e)
            })
          }
        });
      }
      class ad extends Error {
        constructor(e) {
          super("stale write refusal"), this.result = e, this.name = "StaleWriteRefusal";
        }
      }
      function cd(e) {
        return "error" === e.result.case && e.result.value.error === zu(e.result.value.path);
      }
      const ld = (0, E.h)("local-exec:provider");
      class ud extends d.ha6 {
        getMcpExecutionPolicyDeps() {
          return {
            permissionsService: this.permissionsService,
            pendingDecisionProvider: this.pendingDecisionStore
          };
        }
        constructor(e) {
          super(), this.pendingDecisionStore = e.pendingDecisionStore, this.fileChangeTracker = e.fileChangeTracker, this.gitExecutor = e.gitExecutor, this.ignoreService = e.ignoreService, this.grepProvider = e.grepProvider, this.permissionsService = e.permissionsService, this.workspacePaths = e.workspacePaths, this.worktreeMainPath = e.worktreeMainPath, this.diagnosticsProvider = e.diagnosticsProvider, this.mcpLease = e.mcpLease, this.mcpStateAccessor = e.mcpStateAccessor, this.cursorRulesService = e.cursorRulesService, this.cloudRulesService = e.cloudRulesService, this.subagentsService = e.subagentsService, this.repositoryProvider = e.repositoryProvider, this.projectDir = e.projectDir, this.shellManager = e.shellManager, this._sandboxPolicyResolver = e._sandboxPolicyResolver, this._defaultSandboxPolicy = e._defaultSandboxPolicy ?? {
            type: "insecure_none"
          };
          const t = e.workspacePaths[0],
            r = t ? function (e) {
              const t = (0, s.join)(e, ".cursor/sandbox.json");
              try {
                const r = (0, x.readFileSync)(t, "utf-8"),
                  n = JSON.parse(r),
                  s = (0, P.$6)(n);
                return (0, P.l7)(s, e);
              } catch {
                return;
              }
            }(t) : void 0,
            n = e._defaultSandboxPolicySources;
          this._defaultSandboxPolicySources = r || n ? {
            perUser: n?.perUser,
            perRepo: r ?? n?.perRepo,
            teamAdmin: n?.teamAdmin
          } : void 0, this.mcpFileOutputThresholdBytes = e.mcpFileOutputThresholdBytes, this.backgroundShellFactory = e.backgroundShellFactory, this.backgroundWorkRegistry = e.backgroundWorkRegistry, this.wakeupOwnerConversationId = e.wakeupOwnerConversationId, this.mcpElicitationFactory = e.mcpElicitationFactory, this.createFileWatcher = e.createFileWatcher, this.sharedRequestContextExecutor = e.sharedRequestContextExecutor, this.terminalExecutor = e.terminalExecutor, this.mcpMetaToolEnabled = e.mcpMetaToolEnabled ?? !1, this.mcpMetaToolSlimDescriptors = e.mcpMetaToolSlimDescriptors ?? !1, this.mcpInputSchemaJson = e.mcpInputSchemaJson ?? !1, this.alwaysExposeVirtualMcpAuthTool = e.alwaysExposeVirtualMcpAuthTool ?? !1, this.enableRecordScreen = e.enableRecordScreen ?? !1, this.recordScreenArtifactsDir = e.recordScreenArtifactsDir, this.recordScreenDisplay = e.recordScreenDisplay, this.disableRecordScreenRendering = e.disableRecordScreenRendering ?? !1, this.userTerminalHint = e.userTerminalHint, this.attributionConfigProvider = e.attributionConfigProvider, this.isAttributionDisabledByAdmin = e.isAttributionDisabledByAdmin, this.getAgentSkills = e.getAgentSkills, this.getSmartModeClassifierAutoModeEnabled = e.getSmartModeClassifierAutoModeEnabled, this.getAdminCommandDenylist = e.getAdminCommandDenylist, this.devForceNextSmartModeClassifierBlockToken = e.devForceNextSmartModeClassifierBlockToken, this.getMockPromptTime = e.getMockPromptTime, this.additionalRules = e.additionalRules ?? [], this.askpassConfig = e.askpassConfig, this.rebuildRequestContextOnRulesChange = !0 === e.rebuildRequestContextOnRulesChange;
          const o = this.terminalExecutor ?? (0, P.Fn)({
            env: {
              CURSOR_AGENT: "1"
            },
            userTerminalHint: this.userTerminalHint
          });
          let i;
          if (this.workspacePaths.length > 1) {
            const e = this.workspacePaths.map(e => (0, s.dirname)(e));
            i = e.every(t => t === e[0]) ? e[0] : void 0;
          } else i = t;
          let a = new St(o, t ?? (0, fe.homedir)(), this.projectDir, e.shellOutputBackpressureOptions, e.shellExtraEnvProvider, e.powershellUtf8Console, e.keepShellBackgroundJobs);
          e.shellCoreWrapper && (a = e.shellCoreWrapper(a)), this.askpassConfig && (a = new xt(a, this.askpassConfig)), this.shellManager && (a = new kt(a, this.shellManager));
          const c = e.overrideShellExecutor ?? (!0 === e.suppressDefaultShellExecutor ? void 0 : new Ru(this.permissionsService, a, this.ignoreService, this.pendingDecisionStore));
          void 0 !== c && this.register(d.qkk, Ja(c)), this.register(d.JP, Ja(new Ai(this.permissionsService, this.ignoreService, i ?? t ?? this.projectDir)));
          const l = new Lu(),
            u = e.overrideWriteExecutor ?? new od(this.fileChangeTracker, this.permissionsService, this.pendingDecisionStore, {
              workspacePaths: this.workspacePaths,
              workspacePath: i,
              worktreeMainPath: this.worktreeMainPath,
              onWriteForAiTracking: e.onWriteForAiTracking,
              writeFileMutationGuard: e.writeFileMutationGuard,
              toolCallReads: l
            });
          this.register(d.Lnu, function (e, t) {
            const r = t({
              execute: (t, r, n) => e.execute(t, r, n).then(e => {
                if (cd(e)) throw new ad(e);
                return e;
              })
            });
            return {
              async execute(e, t, n) {
                try {
                  return await r.execute(e, t, n);
                } catch (e) {
                  if (e instanceof ad) return e.result;
                  throw e;
                }
              }
            };
          }(u, e => Ja(e))), this.register(d.RpG, Ja(new Js(this.pendingDecisionStore, this.fileChangeTracker, this.permissionsService, i, e.onDeleteForAiTracking))), this.register(d.IGA, Ja(new Ns())), this.register(d.jH1, new mc());
          const p = this.mcpStateAccessor ?? new ku(this.mcpLease),
            m = e.overrideGrepExecutor ?? new hi(this.ignoreService, this.grepProvider, this.workspacePaths, {
              mcpStateAccessor: p,
              permissionsService: this.permissionsService
            });
          this.register(d.u8v, Ja(m));
          const h = e.overrideReadExecutor ?? new ju(new Wl(this.permissionsService, i, {
              mcpStateAccessor: p,
              useStreamingRead: e.useStreamingRead,
              pendingDecisionProvider: this.pendingDecisionStore
            }), l, this.permissionsService, i),
            f = new d.yJV(h);
          this.register(d._As, f), e.registerRedactedReadExecutor && this.register(d.Mfc, f);
          const g = e.overrideLsExecutor ?? new bi(this.permissionsService, this.ignoreService, i);
          this.register(d.bL4, Ja(g)), this.register(d.T0F, Ja(new ba(this.permissionsService, i))), void 0 !== c && this.register(d.TZ, Ja(new Li(c))), this.register(d.PiX, Ja(new na(this.permissionsService, u, i))), this.register(d.ohZ, Ja(new Ea(u, i))), this.register(d.Rdb, Ja(new ma(this.permissionsService, i))), this.register(d.ghi, Ja(new ca(this.permissionsService, i))), this.register(d.qNu, Ja(new ya(this.permissionsService, i))), this.register(d.w4j, Ja(new Ga(i, this.diagnosticsProvider))), e.getCanvasDiagnostics && this.register(d.sOX, Ja(new Da(e.getCanvasDiagnostics, e.beginCanvasSave))), this.register(d.Yib, Ja(new d.HwP(new Uo(this.mcpLease, this.permissionsService, this.pendingDecisionStore, this.projectDir, this.mcpFileOutputThresholdBytes, this.mcpElicitationFactory, e.ensureMcpServersLoaded), () => this.get(d._As)))), this.register(d.rn8, Ja(new Lo(this.mcpLease, e.ensureMcpServersLoaded))), this.register(d.mlu, Ja(new $o(this.mcpLease, i || this.projectDir, this.permissionsService, this.workspacePaths, this.pendingDecisionStore, e.ensureMcpServersLoaded))), this.register(d.pY2, Ja(new Iu(p, e.ensureMcpServersLoaded, {
            filterToRequestedServers: this.mcpMetaToolEnabled && this.mcpMetaToolSlimDescriptors
          })));
          const y = Ja(this.sharedRequestContextExecutor ?? this.createOwnedRequestContextExecutor(p, t, e));
          this.register(d.MZM, {
            execute: async (t, r, n) => {
              const s = await y.execute(t, r, n);
              if ("success" !== s.result.case || void 0 === s.result.value.requestContext) return s;
              const o = s.clone();
              if ("success" !== o.result.case) return s;
              const i = o.result.value.requestContext;
              if (void 0 === i) return o;
              const a = await p.getState(t),
                c = yu(a, {
                  internalBrowserProvidersOnly: this.mcpMetaToolEnabled && this.mcpMetaToolSlimDescriptors,
                  inputSchemaJson: this.mcpInputSchemaJson
                });
              if (i.tools = c.tools, i.mcpInstructions = c.mcpInstructions, i.mcpMetaToolOptions = this.mcpMetaToolEnabled ? wu(a, {
                alwaysExposeVirtualMcpAuthTool: this.alwaysExposeVirtualMcpAuthTool,
                slimDescriptors: this.mcpMetaToolSlimDescriptors,
                inputSchemaJson: this.mcpInputSchemaJson
              }) : void 0, i.mcpFileSystemOptions = await e.getMcpFileSystemOptions?.(t), void 0 !== i.env && (i.env.artifactsFolder = e.getArtifactsFolder?.(t), void 0 !== e.getSandboxEnabled && (i.env.sandboxEnabled = e.getSandboxEnabled())), void 0 !== e.getMountedAgentStores && void 0 !== i.env) try {
                const r = await e.getMountedAgentStores(t);
                i.env.mountedAgentStores = r.map(e => e.clone());
              } catch {
                i.env.mountedAgentStores = [], ld.warn(t, "Failed to get mounted agent stores; continuing without prompt inventory");
              }
              return o;
            }
          }), this.backgroundShellExecutor = new Qt(this.permissionsService, a, this.ignoreService, this.projectDir, this.backgroundShellFactory, this.backgroundWorkRegistry, this.wakeupOwnerConversationId), this.register(d.OkD, Ja(this.backgroundShellExecutor));
          const w = new Fu(this.permissionsService, a, this.ignoreService, this.backgroundShellExecutor.getManager());
          this.register(d.wve, function (e, t) {
            const r = new S({
              max: t?.max ?? 10,
              ttl: t?.ttl
            });
            return {
              async *execute(t, n, s) {
                if (!s?.execId) return void (yield* e.execute(t, n, s));
                const o = Ma(s.execId, n),
                  i = r.get(o);
                if (i) return void (yield* i.fork());
                const a = e.execute(t, n, s),
                  c = new Ra(a);
                r.set(o, c), yield* c.fork();
              }
            };
          }(w)), void 0 !== e.agentStoreConflictDrainer && this.register(d.iul, new Ca(e.agentStoreConflictDrainer)), this.register(d.GuN, new Ju(this.permissionsService)), this.register(d.ODj, new fc(this.permissionsService)), this.register(d.sC3, new Qu(this.permissionsService));
          const v = new Ou(w);
          this.register(d.PEk, Ja(v));
          const _ = !1 === e.enableWriteBackgroundShellStdin ? new Pa(async () => {
            throw new Error(e.writeBackgroundShellStdinDisabledReason ?? "write_shell_stdin is disabled for this session");
          }) : new Pa((e, t) => this.backgroundShellExecutor.writeStdin(e, t));
          if (this.register(d.TQC, Ja(_)), e.computerUseExecutor && (this.computerUseExecutor = e.computerUseExecutor, this.register(d.iZk, Ja(this.computerUseExecutor))), this.enableRecordScreen) {
            if (!this.recordScreenArtifactsDir || !this.recordScreenDisplay) throw new Error("recordScreenArtifactsDir and recordScreenDisplay are required when enableRecordScreen is true");
            this.recordScreenExecutor = new tu({
              artifactsDir: this.recordScreenArtifactsDir,
              display: this.recordScreenDisplay,
              disablePolishedRendering: this.disableRecordScreenRendering,
              polishedRenderer: e.polishedRecordingRenderer
            }), this.register(d.pq5, Ja(this.recordScreenExecutor));
          }
        }
        createOwnedRequestContextExecutor(e, t, r) {
          const n = new Tu(this.cursorRulesService, this.cloudRulesService, this.subagentsService, this.repositoryProvider, this.grepProvider, e, this.gitExecutor, this.workspacePaths, {
            projectDir: this.projectDir,
            isWorkingDirHomeDir: (0, M.yn)(t, (0, fe.homedir)()),
            createFileWatcher: this.createFileWatcher,
            getSandboxEnabled: r.getSandboxEnabled,
            getSandboxSupported: r.getSandboxSupported,
            getNetworkAllowlistInfo: r.getNetworkAllowlistInfo,
            getSmartModeClassifierAutoModeEnabled: this.getSmartModeClassifierAutoModeEnabled,
            getAdminCommandDenylist: this.getAdminCommandDenylist,
            devForceNextSmartModeClassifierBlockToken: this.devForceNextSmartModeClassifierBlockToken,
            getMockPromptTime: this.getMockPromptTime,
            userTerminalHint: this.userTerminalHint,
            getMcpFileSystemOptions: r.getMcpFileSystemOptions,
            mcpMetaToolEnabled: this.mcpMetaToolEnabled,
            mcpMetaToolSlimDescriptors: this.mcpMetaToolSlimDescriptors,
            mcpInputSchemaJson: this.mcpInputSchemaJson,
            alwaysExposeVirtualMcpAuthTool: this.alwaysExposeVirtualMcpAuthTool,
            getArtifactsFolder: r.getArtifactsFolder,
            secretRedactionEnabled: r.secretRedactionEnabled,
            attributionConfigProvider: this.attributionConfigProvider,
            isAttributionDisabledByAdmin: this.isAttributionDisabledByAdmin,
            getAgentSkills: this.getAgentSkills,
            additionalRules: this.additionalRules,
            getComputerUseSupported: () => void 0 !== this.computerUseExecutor
          });
          return this.rebuildRequestContextOnRulesChange && (this.ownedRequestContextExecutor = n, this.disposeRulesChangeListener = this.cursorRulesService.onDidChangeRules?.(() => {
            n.rebuildAllCaches();
          })), n;
        }
        getRecordScreenExecutor() {
          return this.recordScreenExecutor;
        }
        async dispose() {
          this.rebuildRequestContextOnRulesChange && (this.disposeRulesChangeListener?.(), this.disposeRulesChangeListener = void 0, this.ownedRequestContextExecutor?.dispose(), this.ownedRequestContextExecutor = void 0), this.backgroundShellExecutor.dispose(), this.recordScreenExecutor && (await this.recordScreenExecutor.dispose());
        }
      }
      "function" == typeof SuppressedError && SuppressedError;
      function dd(e) {
        return e.replace(/\\/g, "/");
      }
      function pd(e, t) {
        for (const r of t) {
          const t = dd(r);
          if (e === t || e.startsWith(`${t}/`)) return !0;
        }
        return !1;
      }
      var md;
      function hd(e, t, r) {
        if (function (e) {
          return Boolean(e.plugin?.trim() || e.pluginId?.trim() || e.marketplaceId?.trim());
        }(e)) return md.Plugin;
        const n = dd(e.fullPath);
        return pd(n, r.builtinDirs) ? md.Builtin : Dr(e.fullPath, t).inAgentStore ? md.UserStore : pd(n, r.userDirs) ? md.UserHome : (pd(n, r.workspaceDirs), md.Workspace);
      }
      function fd(e, t) {
        if (e.length <= 1) return e;
        const r = function (e) {
            const t = [vr(e.userHomeDirectory).dirPath],
              r = Sr(e.userHomeDirectory, !0).map(e => e.dirPath),
              n = [];
            for (const t of e.workspacePaths) {
              n.push((0, s.join)(t, ".cursor", "rules"));
              for (const e of br(t, !0)) n.push(e.dirPath);
            }
            return {
              builtinDirs: t,
              userDirs: r,
              workspaceDirs: n
            };
          }(t),
          n = e.map((e, n) => ({
            skill: e,
            index: n,
            tier: hd(e, t, r)
          }));
        return n.sort((e, t) => e.tier - t.tier || e.index - t.index), n.map(e => e.skill);
      }
      !function (e) {
        e[e.Builtin = 0] = "Builtin", e[e.UserStore = 1] = "UserStore", e[e.UserHome = 2] = "UserHome", e[e.Workspace = 3] = "Workspace", e[e.Plugin = 4] = "Plugin";
      }(md || (md = {}));
      var gd = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        yd = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const wd = (0, sr.debuglog)("merged-agent-skills"),
        vd = (0, E.h)("merged-agent-skills");
      class _d {
        constructor(e, t = () => [], r) {
          this.services = e, this.getDisabledManagedSkillPaths = t, this.getPromptSortContext = r, this.onChangeCallbacks = new Set();
        }
        async getAllAgentSkills(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = gd(t, (0, I.VI)(e.withName("MergedAgentSkillsService.getAllAgentSkills")), !1),
              n = this.services.map(e => e.getAllAgentSkills(r.ctx).catch(e => (wd("Failed to load agent skills from service: %s", e instanceof Error ? e.message : String(e)), []))),
              s = async () => {
                try {
                  return {
                    ok: !0,
                    paths: await this.getDisabledManagedSkillPaths()
                  };
                } catch (e) {
                  return vd.warn(r.ctx, "getDisabledManagedSkillPaths failed; failing closed by dropping all managed skills for this call", {
                    error: e instanceof Error ? e.message : String(e)
                  }), {
                    ok: !1
                  };
                }
              },
              [o, i] = await Promise.all([Promise.all(n), s()]),
              a = o.flat(),
              c = this.getPromptSortContext?.(),
              l = Nr(a, c ?? Or);
            let u = l;
            return i.ok ? i.paths.length > 0 && (u = l.filter(e => !function (e, t) {
              if (!e) return !1;
              const r = e.replace(/\\/g, "/");
              return t.some(e => r.endsWith(e));
            }(e.fullPath, i.paths))) : u = l.filter(e => !function (e) {
              if (!e) return !1;
              return e.replace(/\\/g, "/").includes(bd);
            }(e.fullPath)), void 0 !== c ? fd(u, c) : u;
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            yd(t);
          }
        }
        reload(e) {
          for (const t of this.services) t.reload(e);
        }
        scheduleDidChangeSkills() {
          void 0 === this.changeTimer && (this.changeTimer = setTimeout(() => {
            this.changeTimer = void 0;
            for (const e of Array.from(this.onChangeCallbacks)) e();
          }, _d.CHANGE_COALESCE_MS));
        }
        ensureChangeListenersRegistered() {
          void 0 === this.disposeChangeListeners && (this.disposeChangeListeners = this.services.map(e => e.onDidChangeSkills(() => this.scheduleDidChangeSkills())));
        }
        disposeChangeListenersIfUnused() {
          if (!(this.onChangeCallbacks.size > 0 || void 0 === this.disposeChangeListeners)) {
            for (const e of this.disposeChangeListeners) e();
            this.disposeChangeListeners = void 0, void 0 !== this.changeTimer && (clearTimeout(this.changeTimer), this.changeTimer = void 0);
          }
        }
        onDidChangeSkills(e) {
          return this.onChangeCallbacks.add(e), this.ensureChangeListenersRegistered(), () => {
            this.onChangeCallbacks.delete(e), this.disposeChangeListenersIfUnused();
          };
        }
        dispose() {
          if (void 0 !== this.changeTimer && (clearTimeout(this.changeTimer), this.changeTimer = void 0), this.onChangeCallbacks.clear(), void 0 !== this.disposeChangeListeners) {
            for (const e of this.disposeChangeListeners) e();
            this.disposeChangeListeners = void 0;
          }
          for (const e of this.services) e.dispose();
        }
      }
      _d.CHANGE_COALESCE_MS = 1500;
      const bd = `/${hr.configDir}/${hr.subdir}/`;
      const Sd = (0, E.h)("skill-sync-manifest"),
        kd = ".sync-manifest.json";
      async function xd(e, t) {
        try {
          const r = await (0, n.readFile)((0, s.join)(e, kd), "utf-8"),
            o = JSON.parse(r);
          return function (e) {
            if ("object" != typeof e || null === e || Array.isArray(e)) return !1;
            const t = e;
            return "number" == typeof t.version && "object" == typeof t.skills && null !== t.skills && !Array.isArray(t.skills) && (void 0 === t.lastInventoryAt || "number" == typeof t.lastInventoryAt);
          }(o) ? o : (Sd.warn(t, "Manifest failed schema validation, resetting", {
            skillDir: e
          }), {
            version: 1,
            skills: {}
          });
        } catch (r) {
          return r instanceof Error && "ENOENT" === r.code || Sd.debug(t, "Failed to read sync manifest, resetting", {
            skillDir: e,
            error: String(r)
          }), {
            version: 1,
            skills: {}
          };
        }
      }
      function Ed(e, t, r) {
        e.skills[t] = {
          lastSyncedAt: r
        };
      }
      function Id(e, t) {
        delete e.skills[t];
      }