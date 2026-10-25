async function Ku(t, r = {}) {
      var n = [];
      try {
        const d = Date.now(),
          p = r.runtimeExtensionPath ?? t.extensionPath,
          m = H.window.createOutputChannel("Cursor Agent Exec", {
            log: !0
          });
        let w;
        t.subscriptions.push(m);
        const _ = new Promise(e => {
          w = e;
        });
        let b = !1;
        _.then(() => {
          b = !0;
        });
        const S = es(t, m, Gu, {
            whenProviderRegistered: _
          }).catch(e => {
            m.appendLine(`[cursor-agent-exec] Agent store harness activation failed: ${String(e)}`);
          }),
          k = new Co([new xo(), new To(m)]),
          x = new Po(),
          E = (0, f.q6)().with(g._O, k).with($.Fm, x);
        Uu.increment(E);
        const I = Eu(n, (0, h.VI)(E.withName("CursorAgentExec.activate"))).ctx,
          {
            initialBuiltinSkillsSyncPromise: T
          } = pe(E, Gu);
        let C;
        const P = new Promise(e => {
          C = e;
        });
        let A;
        Re(t, P);
        const R = new Promise(e => {
          A = e;
        });
        let M;
        Fe(t, R);
        const J = new Promise(e => {
          M = e;
        });
        je(t, J), function (e) {
          e.subscriptions.push(H.commands.registerCommand(no, async e => (lo("moveSkillToStore", e), await co("moveToStore", e))), H.commands.registerCommand(so, async e => (lo("moveSkillOutOfStore", e), await co("moveOutOfStore", e))));
        }(t), ro(t), ct(t);
        const B = new Zo(() => (0, f.q6)().with(g._O, k).with($.Fm, x));
        B.start(), Gu.push(() => B.stop());
        const D = new Xo(),
          q = H.commands.registerCommand("cursorAgentExec.startEventLoopDelayMeasurementForTesting", () => D.start()),
          N = H.commands.registerCommand("cursorAgentExec.finishEventLoopDelayMeasurementForTesting", () => D.finish());
        Gu.push(() => q.dispose(), () => N.dispose(), () => D.dispose()), function (e, t) {
          const r = H.cursor.rgPath;
          if (r) {
            const n = (0, ei.existsSync)(r),
              s = (0, fo.dirname)(r),
              o = (0, ei.existsSync)(s);
            (0, G.J)(r);
            const i = {
              rgPath: r,
              rgPathExists: n,
              rgParentDirExists: o,
              platform: process.platform,
              arch: process.arch,
              nodeVersion: process.version,
              extensionPath: t.extensionPath,
              execPath: process.execPath,
              remoteName: H.env.remoteName,
              uiKind: H.env.uiKind === H.UIKind.Desktop ? "desktop" : "web"
            };
            if (n) try {
              const e = (0, ei.statSync)(r);
              i.rgFileSize = e.size, i.rgFileMode = e.mode.toString(8), i.rgIsFile = e.isFile();
            } catch (e) {
              i.rgStatError = e instanceof Error ? e.message : String(e);
            }
            const a = 50;
            if (o) try {
              i.parentDirContents = (0, ei.readdirSync)(s).slice(0, a);
            } catch (e) {
              i.parentDirListError = e instanceof Error ? e.message : String(e);
            }
            const c = (0, fo.dirname)(s);
            try {
              i.grandparentDirExists = (0, ei.existsSync)(c), i.grandparentDirExists && (i.grandparentDirContents = (0, ei.readdirSync)(c).slice(0, a));
            } catch (e) {
              i.grandparentDirError = e instanceof Error ? e.message : String(e);
            }
            const l = "node_modules.asar.unpacked";
            if (r.includes(l)) {
              const e = r.split(l)[0];
              if (e) {
                try {
                  i.asarExists = (0, ei.existsSync)(e.concat("node_modules.asar"));
                } catch {
                  i.asarExists = "check_failed";
                }
                const t = e.concat(l);
                try {
                  if (i.asarUnpackedDirExists = (0, ei.existsSync)(t), i.asarUnpackedDirExists) {
                    const e = (0, fo.join)(t, "@vscode", "ripgrep");
                    i.ripgrepPkgDirExists = (0, ei.existsSync)(e);
                  }
                } catch {
                  i.asarUnpackedDirExists = "check_failed";
                }
              }
            }
            ee.info(e, "rg_diagnostics.startup", i), n || ee.warn(e, "rg_diagnostics.startup.missing_binary", i);
          } else ee.error(e, "rg_diagnostics.startup.no_path", {
            platform: process.platform,
            arch: process.arch,
            nodeVersion: process.version,
            extensionPath: t.extensionPath,
            execPath: process.execPath,
            remoteName: H.env.remoteName,
            uiKind: H.env.uiKind === H.UIKind.Desktop ? "desktop" : "web"
          });
        }(E, t), si(Gu, e => m.appendLine(e)).catch(e => m.appendLine(`[cursor-agent-exec] ripgrep invocation monitor failed: ${String(e)}`));
        const F = function (e) {
          if ("linux" !== process.platform && "win32" !== process.platform && "darwin" !== process.platform) return void console.log(`[cursor-agent-exec] Sandbox helper: unsupported platform ${process.platform}`);
          const t = "win32" === process.platform ? "cursorsandbox.exe" : "cursorsandbox",
            r = process.resourcesPath,
            n = fo.dirname(process.execPath);
          console.log("[cursor-agent-exec] Sandbox helper resolution:"), console.log(`[cursor-agent-exec]   platform=${process.platform}`), console.log(`[cursor-agent-exec]   resourcesPath=${r}`), console.log(`[cursor-agent-exec]   execPath=${process.execPath}`), console.log(`[cursor-agent-exec]   execDir=${n}`), console.log(`[cursor-agent-exec]   extensionRoot=${e}`), console.log(`[cursor-agent-exec]   VSCODE_DEV=${process.env.VSCODE_DEV}`);
          const s = [];
          s.push({
            name: "extensionRoot relative (../../resources/helpers)",
            path: fo.join(e, "../../resources/helpers", t)
          }), r && (s.push({
            name: "resourcesPath/app/resources/helpers",
            path: fo.join(r, "app", "resources", "helpers", t)
          }), s.push({
            name: "resourcesPath/resources/helpers",
            path: fo.join(r, "resources", "helpers", t)
          })), s.push({
            name: "execDir/resources/helpers",
            path: fo.join(n, "resources", "helpers", t)
          }), s.push({
            name: "execDir/resources/app/resources/helpers",
            path: fo.join(n, "resources", "app", "resources", "helpers", t)
          }), "1" === process.env.VSCODE_DEV && s.push({
            name: "dev node_modules",
            path: fo.join(e, "../../node_modules/@anysphere/sandbox-helper/bin", t)
          });
          for (const e of s) try {
            const t = ei.existsSync(e.path);
            if (console.log(`[cursor-agent-exec]   candidate (${e.name}): ${e.path}, exists=${t}`), !t) {
              const t = fo.dirname(e.path);
              try {
                if (ei.existsSync(t)) {
                  const e = ei.readdirSync(t);
                  console.log(`[cursor-agent-exec]     parent dir ${t} contents: ${JSON.stringify(e)}`);
                } else console.log(`[cursor-agent-exec]     parent dir ${t} does not exist`);
              } catch (e) {
                console.log(`[cursor-agent-exec]     failed to list parent dir: ${e}`);
              }
            }
            if (t) return console.log(`[cursor-agent-exec]   FOUND sandbox helper at: ${e.path}`), e.path;
          } catch (t) {
            console.log(`[cursor-agent-exec]   candidate (${e.name}): error checking ${e.path}: ${t}`);
          }
          console.log(`[cursor-agent-exec] Sandbox helper: no candidate found after checking ${s.length} paths`);
        }(p);
        if (F) try {
          const e = yo({
            checkFeatureGate: () => H.cursor.checkFeatureGate("sandbox_read_control_portal"),
            onDidChangeGates: e => H.cursor.onDidChangeGates(e)
          });
          Gu.push(() => e.dispose()), (0, G.St)({
            sandboxBinaryPath: F,
            workspaceReadEnabled: () => e.getEnabled()
          }), console.log(`[cursor-agent-exec] Sandbox configured: binary=${F}`);
        } catch (e) {
          console.error("[cursor-agent-exec] Failed to configure sandbox:", e);
        } else console.warn("[cursor-agent-exec] Sandbox helper path not found, sandboxing will be unavailable");
        const K = (H.workspace.workspaceFolders ?? []).map(e => e.uri.fsPath);
        ee.info(E, "cursor_agent_exec.startup.workspace_paths", {
          workspacePathCount: K.length,
          workspacePaths: K
        });
        const V = K.at(0),
          Y = (0, z.yn)(V, ho.homedir()),
          Q = function () {
            let e = H.env.shell ?? "";
            try {
              const t = H.workspace.getConfiguration("terminal.integrated"),
                r = "win32" === process.platform ? "windows" : "darwin" === process.platform ? "osx" : "linux",
                n = t.get(`defaultProfile.${r}`);
              if (n) {
                const s = t.get(`profiles.${r}`),
                  o = s?.[n]?.path;
                o && (e = o);
              }
            } catch (e) {
              console.warn("[cursor-agent-exec] Failed to read terminal config", e);
            }
            return e;
          }();
        let X = !1;
        H.cursor.getUseLegacyTerminalTool().then(e => {
          X = e;
        });
        const Z = H.cursor.onDidChangeUseLegacyTerminalTool(e => {
          X = e;
        });
        Gu.push(() => Z.dispose());
        const te = {
            env: {
              CURSOR_AGENT: "1"
            }
          },
          re = (0, G.Fn)({
            ...te,
            userTerminalHint: Q
          }),
          ne = (0, G.fi)({
            ...te,
            shell: (0, G.WE)((0, G.G6)(Q))
          }),
          se = () => X ? ne : re,
          oe = (0, y.m4)(),
          ie = async () => {
            try {
              const e = Date.now(),
                t = await async function (e) {
                  await (0, W.mkdir)(e.projectsDir, {
                    recursive: !0
                  });
                  const t = await (0, W.realpath)(e.projectsDir),
                    r = Date.now(),
                    n = new Date(r).toISOString().slice(0, 10),
                    s = (0, v.join)(t, `.agent-data-cleanup-${n}`);
                  try {
                    const e = await (0, W.open)(s, "wx", 384);
                    await e.close();
                  } catch (e) {
                    if (e instanceof Error && "code" in e && "EEXIST" === e.code) return;
                    throw e;
                  }
                  return await (0, L.r5P)({
                    projectsDir: t,
                    nowMs: r
                  });
                }({
                  projectsDir: oe
                });
              if (void 0 === t) return;
              ee.debug(E, "Agent data cleanup completed", {
                ...t,
                projectsDir: oe,
                durationMs: Date.now() - e
              });
            } catch (e) {
              ee.warn(E, "Agent data cleanup failed", {
                projectsDir: oe,
                error: String(e)
              });
            }
          },
          ae = setTimeout(() => {
            ie();
          }, 3e4),
          ce = setInterval(() => {
            ie();
          }, L.BNF);
        Gu.push(() => {
          clearTimeout(ae), clearInterval(ce);
        });
        const le = {
            getTeamAdminSettings: async () => {
              const e = await H.cursor.getTeamAdminSettings();
              return e ? j.V5U.fromJson(e, {
                ignoreUnknownFields: !0
              }) : void 0;
            },
            getTeamRepos: async () => {
              try {
                const e = await H.cursor.getTeamRepos();
                return e ? new j.k1F(e) : void 0;
              } catch {
                return;
              }
            }
          },
          ue = {
            getDefaultNetworkAllowlist: async () => {
              try {
                const e = await H.cursor.getDynamicConfigValue("sandbox_default_network_allowlist");
                return e?.allowlist ?? [];
              } catch {
                return [];
              }
            }
          },
          de = new L.waD(le, ue, {
            isMcpAccessNetworkAllowlistEnabled: () => H.cursor.checkFeatureGate(Au),
            isMcpSettingsOverhaulEnabled: e => H.cursor.checkFeatureGate(Ru, e),
            isWin32UserExtensionStdioUnsandboxEnabled: e => H.cursor.checkFeatureGate(Mu, e),
            isAdminCommandDenylistEnforcementKilled: () => H.cursor.checkFeatureGate(Ju),
            isReadControlEnabled: () => H.cursor.checkFeatureGate(go)
          });
        let he, ye;
        const we = new Promise(e => {
            ye = e;
          }),
          ve = () => H.cursor.getThirdPartyExtensibilityEnabled(),
          _e = () => H.cursor.getAllowUserLocalPluginImports(),
          be = {
            subscribe: (e, t, r) => {
              const n = [],
                s = e => {
                  "git" !== e.scheme && r(e.fsPath);
                };
              for (const r of t) {
                const t = new H.RelativePattern(e, r),
                  o = H.workspace.createFileSystemWatcher(t);
                o.onDidCreate(s), o.onDidChange(s), o.onDidDelete(s), n.push(o);
              }
              return () => {
                for (const e of n) e.dispose();
              };
            }
          },
          Se = "rootWorkspace" === H.cursor.glassWorkspaceRole ? H.cursor.workspaceId() : (0, fo.join)(ho.tmpdir(), crypto.randomUUID()),
          ke = (0, y.Xq)(V ?? Se),
          xe = (void 0 === Pu && (Pu = Promise.resolve(H.cursor.getPushRequestContextEnabled()).catch(() => !1)), Pu);
        H.cursor.pushMcpWorkspaceProjectDir(ke), H.cursor.pushEnvStaticData({
          osVersion: `${ho.platform()} ${ho.release()}`,
          shell: (0, G.G6)(Q),
          projectDir: ke,
          isWorkingDirHomeDir: Y
        });
        const Ee = new qo(I);
        Gu.push(() => {
          Ee.dispose();
        });
        const Ie = Ci({
          workspacePaths: K,
          getThirdPartyExtensibilityEnabled: ve,
          getAllowUserLocalPluginImports: _e,
          deactivateTasks: Gu,
          context: t,
          gitExecutorPromise: we
        });
        if (void 0 !== r.mcpProvider && !function (t) {
          if (!(0, e.anv)(t)) return !1;
          const r = t;
          return "function" == typeof r.dispose && (void 0 === r.snapshotProvider || (0, e.Yg2)(r.snapshotProvider));
        }(r.mcpProvider)) throw new Error("cursor-agent-host injected an MCP provider that does not satisfy the DisposableMcpLease contract");
        const [Te, Ce, Pe, Me, Je, Oe, Be, De, qe, Ne, Ue, Le] = await Promise.all([(void 0 === Cu && (Cu = Promise.resolve(H.cursor.getCursorExtensionsIsolationEnabled()).catch(() => !1)), Cu), r.mcpProvider ?? ql(I), Ie, H.cursor.checkFeatureGate("meta_mcp_tool"), H.cursor.checkFeatureGate("mcp_meta_tool_slim_descriptors"), H.cursor.checkFeatureGate(Tu), Promise.resolve(H.cursor.getDynamicConfigValue("mcp_auth_status_copy_config")).catch(() => {}), Ee.initialize(I), xe, Promise.resolve(H.cursor.checkFeatureGate("rules_discovery_respect_cursorignore")).catch(() => !1), Promise.resolve(H.cursor.checkFeatureGate("subagents_discovery_allow_external_symlinks")).catch(() => !1), Promise.resolve(H.cursor.checkFeatureGate(qu)).catch(() => !1), S]);
        Lu.activeMcpProvider = Ce, (0, L.ba_)(Ne), void 0 === r.mcpProvider && Gu.push(() => {
          Ce.dispose();
        });
        const {
          pluginsService: $e,
          refreshPluginHooks: Ge
        } = Pe;
        if (C?.({
          pluginsService: $e,
          deleteDirectoryToTrash: Ae,
          userHomeDirectory: ho.homedir()
        }), A?.({
          pluginsService: $e,
          cacheManager: new fe.WCg(ho.homedir()),
          userHomeDirectory: ho.homedir()
        }), M?.({
          pluginsService: $e,
          saveDirtyDocumentsUnder: ge
        }), void 0 !== r.gitExecutor) he = r.gitExecutor;else if (Te) {
          var s = [];
          try {
            Eu(s, (0, h.VI)(I.withName("fetch git (isolation)")));
            const e = (async () => {
              try {
                const e = await O(m);
                return new U({
                  gitPath: e.path,
                  onLog: e => m.debug(`[git] ${e.trimEnd()}`)
                });
              } catch (e) {
                return void m.error(e);
              }
            })();
            he = new ju(e);
          } catch (e) {
            var o = e,
              i = !0;
          } finally {
            Iu(s, o, i);
          }
        } else {
          var a = [];
          try {
            Eu(a, (0, h.VI)(I.withName("fetch git (no isolation)")));
            const e = await async function () {
              const e = H.extensions.getExtension("vscode.git");
              if (!e) return;
              const t = e.isActive ? e.exports : await e.activate();
              return t && t.enabled ? t.getAPI(1) : void 0;
            }();
            void 0 === e && m.error("Failed to find a Git API."), he = new $u(e);
          } catch (e) {
            var c = e,
              l = !0;
          } finally {
            Iu(a, c, l);
          }
        }
        ye(he), Lu.activeGitExecutor = he;
        const ze = new L.E1e(he, de, K);
        !function (e, t) {
          const r = H.workspace.createFileSystemWatcher("**/.cursorignore");
          r.onDidCreate(async t => {
            const r = await (0, L.yeE)(t.fsPath);
            null !== r && e.handleCursorIgnoreCreated(r).catch(() => {});
          }), r.onDidChange(async t => {
            const r = await (0, L.yeE)(t.fsPath);
            null !== r && e.handleCursorIgnoreChanged(r).catch(() => {});
          }), r.onDidDelete(async t => {
            const r = (await (0, L.yeE)(t.fsPath)) ?? (0, L.gMI)(t.fsPath);
            e.handleCursorIgnoreDeleted(r).catch(() => {});
          }), t.push(() => {
            r.dispose();
          });
        }(ze, Gu);
        const We = new zu(),
          He = new Hu(),
          Ke = K.map(e => new L.KOV(E, he, e, !0, ve, be, ze)),
          Ve = () => ({
            agentStoreSkillsDirs: ln.get(),
            userHomeDirectory: ho.homedir()
          }),
          Ye = () => ({
            ...Ve(),
            workspacePaths: K
          }),
          Qe = await Promise.resolve(H.cursor.checkFeatureGate(Nu)).catch(() => !1),
          Xe = new L.EVC(E, K, ho.homedir(), he, !0, be, ve, T, "ide", void 0, () => ln.get(), Qe ? (0, L.V2h)(t.globalStorageUri.fsPath) : void 0),
          Ze = new L.Rxj(E, () => ({
            importThirdPartyPlugins: ve()
          }), be, $e),
          et = new L.Px0([...Ke, Xe, Ze], Ve),
          tt = new L.NB([Xe, Ze], () => [], Ye);
        Gu.push(ln.onDidChange(() => {
          b ? Xe.reloadSkillRoots() : _.then(() => {
            Xe.reloadSkillRoots();
          });
        })), Gu.push(ln.onDidChangeTargetDirs(() => {
          H.commands.executeCommand(u).then(void 0, () => {});
        }));
        const rt = K.map(e => new L.VzO(e, ve, "workspace", Ue)),
          nt = new L.VzO(ho.homedir(), ve, "user", Ue),
          st = new L._Ji(() => ({
            importThirdPartyPlugins: ve()
          }), $e),
          ot = new L.o_K([...rt, nt, st]);
        Gu.push(() => {
          et.dispose();
        });
        const it = qe && "rootWorkspace" === H.cursor.glassWorkspaceRole && 0 === K.length,
          at = e => {
            if (!it) return e;
            const t = mo();
            return e.some(e => e.fullPath === t.fullPath) ? e : [t, ...e];
          };
        let lt,
          ut = Promise.resolve();
        const dt = (e, t = !1) => {
            const r = ut.then(async () => {
              const r = al(at(e));
              if (!t && void 0 !== lt && (s = r, (n = lt).length === s.length && n.every((e, t) => e.equals(s[t])))) return;
              var n, s;
              lt = void 0;
              (await Promise.resolve(H.cursor.checkFeatureGate(Ou)).catch(() => !1)) ? await H.cursor.updateCursorRulesInBatches(r) : await H.cursor.updateCursorRules(r), lt = r;
            });
            return ut = r.catch(() => {}), r;
          },
          pt = et.getAllCursorRules(E).then(async e => {
            m.appendLine("cursorRulesService.getAllCursorRules"), await dt(e);
          });
        pt.catch(e => {
          m.appendLine(`Failed to load or push initial cursor rules: ${String(e)}`);
        });
        const mt = H.commands.registerCommand("cursorAgentExec.waitForInitialRulesReadyForTesting", async () => {
          await pt;
        });
        Gu.push(() => mt.dispose()), me({
          mergedAgentSkillsService: tt,
          serviceCtx: E,
          deactivateTasks: Gu,
          pushRequestContextEnabled: qe
        }), Ge();
        const ht = 4e3;
        let ft;
        const gt = et.onDidChangeRules(() => {
          void 0 !== ft && clearTimeout(ft), ft = setTimeout(() => {
            ft = void 0, (async () => {
              const e = await et.getAllCursorRules(E);
              await dt(e);
            })().catch(e => {
              m.appendLine(`cursorRulesService.onDidChangeRules failed: ${String(e)}`);
            });
          }, ht);
        });
        Gu.push(gt), Gu.push(() => {
          void 0 !== ft && clearTimeout(ft);
        });
        const yt = H.cursor.registerCursorRulesProvider({
          reloadRules: async () => {
            var e = [];
            try {
              const t = (0, f.q6)().with(g._O, k).with($.Fm, x),
                r = Eu(e, (0, h.VI)(t.withName("cursorRulesProvider.reloadRules")));
              et.reload(r.ctx);
              const n = await et.getAllCursorRules(r.ctx);
              void 0 !== ft && (clearTimeout(ft), ft = void 0), await dt(n, !0);
            } catch (e) {
              var t = e,
                r = !0;
            } finally {
              Iu(e, t, r);
            }
          }
        });
        Gu.push(() => yt.dispose());
        const wt = H.cursor.registerSubagentsProvider({
          getAllSubagents: async () => ot.getAllSubagents(),
          reload: async () => {
            await ot.reload();
          },
          reloadAndGetAllSubagents: async () => await ot.reload()
        });
        Gu.push(() => wt.dispose());
        const vt = "snapshots",
          _t = H.window.createOutputChannel("Mcp FileSystem Writer", {
            log: !0
          });
        Gu.push(() => {
          _t.dispose();
        });
        const bt = new To(_t),
          St = new Io(new Eo({
            subkey: "agent_exec_mcp_file_writer",
            mcpVersion: vt
          })),
          kt = new Co([bt, St]);
        let xt;
        try {
          xt = function (e) {
            if (null === e || "object" != typeof e || Array.isArray(e)) return;
            const t = e,
              r = {
                authToolDescription: Fu(t.authToolDescription),
                errorStatusMessage: Fu(t.errorStatusMessage),
                needsAuthStatusMessageWithAuthTool: Fu(t.needsAuthStatusMessageWithAuthTool)
              };
            return Object.values(r).every(e => void 0 === e) ? void 0 : r;
          }(Be);
        } catch {
          xt = void 0;
        }
        const Et = new L.x7h(Ce, ke, {
          loggerBackend: kt,
          mcpAuthCopyOverrides: xt,
          alwaysExposeVirtualMcpAuthTool: Oe,
          snapshotProvider: Ce.snapshotProvider,
          mcpVersion: vt,
          onDidWrite: qe ? e => {
            H.cursor.pushMcpFileSystemDescriptors(e);
          } : void 0
        });
        Gu.push(() => {
          Et.dispose();
        });
        const It = new pl(ke);
        Gu.push(() => {
          It.dispose();
        });
        const Tt = H.cursor.registerBackgroundShellProvider({
          listBackgroundShellWork: async e => It.listBackgroundShellWork(e),
          killBackgroundShell: async e => It.killBackgroundShell(e),
          showBackgroundShell: async e => It.showBackgroundShell(e)
        });
        Gu.push(() => Tt.dispose());
        const Ct = new hl(ze, () => H.cursor.getGrepProvider());
        let Pt, At, Rt;
        const Mt = () => Rt || (Rt = new L.aZ7(Ce), Rt),
          Jt = (e, t) => {
            const r = new L.d2r(et, void 0, ot, He, Ct, Mt(), he, e, {
                projectDir: ke,
                isWorkingDirHomeDir: (0, z.yn)(e.at(0), ho.homedir()),
                createFileWatcher: qe ? void 0 : e => new Wu(e),
                getSandboxEnabled: void 0,
                getNetworkAllowlistInfo: () => (0, L.mAh)(de, ho.homedir(), e[0]),
                userTerminalHint: Q,
                getMcpFileSystemOptions: (e, t) => Et.getMcpFileSystemOptions(e, t),
                mcpMetaToolEnabled: Me,
                mcpMetaToolSlimDescriptors: Je,
                alwaysExposeVirtualMcpAuthTool: Oe,
                getAgentSkills: e => tt.getAllAgentSkills(e),
                additionalRules: t,
                reduceContextHotPath: Le
              }),
              n = et.onDidChangeRules(() => {
                r.rebuildAllCaches();
              });
            return Gu.push(n), r;
          },
          Ot = e => e ? (At ??= Jt([ho.homedir()], [mo()]), At) : (Pt ??= Jt(K, void 0), Pt);
        if (Gu.push(() => {
          Pt?.dispose(), At?.dispose(), Rt?.dispose();
        }), qe) {
          const e = (0, f.q6)().with(g._O, k);
          Promise.all(K.map(async t => {
            let r;
            try {
              r = (await he.exec(e, t, ["rev-parse", "--show-toplevel"], {
                caller: "pushGitWorkspaceCaches"
              })).stdout.trim();
            } catch {
              r = void 0;
            }
            const n = r ? await (0, L.gTO)(e, he, r) : void 0;
            return {
              workspacePath: t,
              repoPath: r,
              remoteUrl: n,
              isOriginBacked: (0, L.a82)(n)
            };
          })).then(e => H.cursor.pushGitWorkspaceCaches(e)).catch(e => {
            console.warn("[cursor-agent-exec] Failed to push git workspace caches", e);
          });
        }
        const Bt = H.cursor.onDidChangeThirdPartyExtensibilityEnabled(() => {
          var e = [];
          try {
            const t = (0, f.q6)().with(g._O, k).with($.Fm, x),
              r = Eu(e, (0, h.VI)(t.withName("thirdPartyExtensibilityEnabledChanged")));
            et.reload(r.ctx), ot.reload();
          } catch (e) {
            var t = e,
              r = !0;
          } finally {
            Iu(e, t, r);
          }
        });
        Gu.push(() => Bt.dispose());
        const Dt = function (e, t) {
          const r = [];
          let n;
          const s = async () => {
              try {
                const r = await (0, L.myO)(e, t);
                H.cursor.pushSandboxNetworkFileEntries(r);
              } catch (e) {
                console.warn("[cursor-agent-exec] Failed to read sandbox network file entries", e);
              }
            },
            o = () => {
              void 0 !== n && clearTimeout(n), n = setTimeout(() => {
                n = void 0, s();
              }, 500);
            },
            i = e => {
              const t = H.workspace.createFileSystemWatcher(new H.RelativePattern(H.Uri.file((0, fo.join)(e, ".cursor")), "sandbox.json"));
              t.onDidChange(o), t.onDidCreate(o), t.onDidDelete(o), r.push(t);
            };
          return i(e), t && i(t), s(), {
            dispose() {
              void 0 !== n && clearTimeout(n);
              for (const e of r) e.dispose();
            }
          };
        }(ho.homedir(), K[0]);
        let qt, Nt;
        Gu.push(() => Dt.dispose());
        try {
          if (await H.cursor.checkFeatureGate("shell_exec_output_backpressure")) {
            const e = await H.cursor.getDynamicConfigValue("shell_exec_output_backpressure_config");
            e && (qt = {
              bufferOutputEvents: !0,
              outputLimiterOptions: {
                flushIntervalMs: e.outputLimiterFlushIntervalMs,
                maxBufferedBytes: e.outputLimiterMaxBufferedBytes
              }
            }, Nt = {
              windowMs: e.outputSuppressionWindowMs,
              minimumThresholdCharsPerSecond: e.outputSuppressionThresholdCharsPerSecond,
              minChars: e.outputSuppressionMinChars
            });
          }
        } catch {
          qt = void 0, Nt = void 0;
        }
        let Ft = !1;
        try {
          Ft = await H.cursor.checkFeatureGate("shell_exec_powershell_utf8_console");
        } catch {}
        const Ut = (0, fo.join)(ke, "canvases"),
          Lt = (0, fo.join)(p, "dist", "agent-sdk"),
          $t = new oa({
            canvasesDir: Ut,
            sdkSourceDir: Lt,
            tsResolveAnchor: p
          });
        $t.bootstrapReady.then(e => {
          void 0 === e && ee.error(E, "Canvas SDK source missing from extension bundle");
        }, e => {
          const t = function (e, t) {
            return {
              errorName: e instanceof Error && e.name.length > 0 ? e.name : "UnknownError",
              errorMessage: cl(e instanceof Error ? e.message : String(e), t)
            };
          }(e, {
            canvasesDir: Ut,
            sdkSourceDir: Lt
          });
          ee.warn(E, "Canvas dir bootstrap failed", {
            errorName: t.errorName,
            errorMessage: t.errorMessage
          });
        });
        const jt = new Gi({
          ignoreService: ze,
          teamSettingsService: de,
          terminalProvider: It,
          createTerminalExecutor: se,
          projectDir: ke,
          workspacePaths: K,
          gitExecutor: he,
          grepProvider: Ct,
          diagnosticsProvider: We,
          getCanvasDiagnostics: e => $t.getDiagnostics(e),
          mcpLease: Ce,
          getOrCreateMcpStateAccessor: Mt,
          cursorRulesService: et,
          subagentsService: ot,
          codebaseReferenceProvider: He,
          getOrCreateSharedRequestContextExecutor: Ot,
          terminalPathHint: Q,
          hooksConfigTracker: Ee,
          adminNetworkControlsEnabled: !0,
          mcpMetaToolEnabled: Me,
          mcpMetaToolSlimDescriptors: Je,
          alwaysExposeVirtualMcpAuthTool: Oe,
          mcpAllowlistLog: e => H.cursor.logMcpAllowlist(e),
          getMcpFileSystemOptions: (e, t) => Et.getMcpFileSystemOptions(e, t),
          shellOutputBackpressureOptions: qt,
          shellExecOutputSuppressionOptions: Nt,
          powershellUtf8Console: Ft
        });
        !function (e) {
          Lu.sessionExecManagerFactory = e;
        }(jt), Su(t, r, {
          factory: jt,
          teamSettingsService: de,
          createTerminalExecutor: se,
          workspacePaths: K,
          loggerBackend: k,
          metricsBackend: x
        }), w();
        const {
          disposeProvider: Gt
        } = Ql({
          context: t,
          runtimeExtensionPath: p,
          serviceCtx: E
        });
        Gu.push(Gt), ee.info(E, "cursor_agent_exec.startup.activation_latency", {
          durationMs: Date.now() - d
        });
      } catch (e) {
        var d = e,
          p = !0;
      } finally {
        Iu(n, d, p);
      }
    }
    async function Vu() {
      const e = Gu.splice(0);
      for (const t of e) {
        const e = t();
        if (e instanceof Promise) try {
          await e;
        } catch {}
      }
      var t;
      (t = Lu).sessionExecManagerFactory = void 0, t.activeGitExecutor = void 0, t.activeMcpProvider = void 0;
    }
    const Yu = {
      activate: (Qu = {
        state: Lu,
        activate: Ku,
        deactivate: Vu
      }).activate,
      deactivate: Qu.deactivate,
      getGitExecutor: () => Qu.state.activeGitExecutor,
      getMcpProvider: () => Qu.state.activeMcpProvider,
      createAgentHostResourceProvider: t => function (t, r) {
        if (void 0 === t) throw new Error("Cursor agent runtime is not active");
        if (void 0 !== r.mcpLease && !(0, e.boZ)(r.mcpLease)) throw new Error("createAgentHostResourceProvider received an mcpLease that does not satisfy the McpLease contract");
        const n = t;
        n.stampConflictNoticeFloor(r.sessionId);
        const s = n.createSessionExecManager(r.sessionId, r.approvalHandler, r.elicitationHandler, r.notifyFileChange, r.sessionWorkspacePaths, r.worktreeMainPath, r.getPermissions, r.onDidChangePermissions, r.isGlassRoot, {
          acquireResolvedConflictNoticeKeys: !0,
          backgroundWorkRegistry: r.backgroundWorkRegistry,
          ...(void 0 === r.gitExecutor ? {} : {
            gitExecutor: r.gitExecutor
          }),
          ...(void 0 === r.mcpLease ? {} : {
            mcpLease: r.mcpLease
          })
        });
        return s.baseResources.register(e.ryB, {
          execute: async (e, t) => _u.pT.fromBinary(await r.conversationSearchHandler(t.toBinary()))
        }), {
          register: (e, t) => s.baseResources.register(e, t),
          get: e => s.resources.get(e),
          entries: () => s.resources.entries(),
          dispose: async () => {
            try {
              s.unsubscribe(), s.baseResources.dispose(), s.terminalExecutor.dispose();
            } finally {
              n.clearConflictDrain(r.sessionId);
              for (const e of s.acquiredConflictNoticeKeys) n.releaseConflictNoticeKey(e);
            }
          }
        };
      }(Qu.state.sessionExecManagerFactory, t)
    };
    var Qu;
    let Xu = !1;
    async function Zu(e) {
      if (H.cursor.cursorAgentHostEnabled) {
        const t = function (e, t) {
          return {
            ...e,
            extensionPath: t
          };
        }(Yu, e.extensionPath);
        e.subscriptions.push(H.cursor.registerAgentHostRuntime(t));
        if (function (e) {
          return e.localLoopEnabled && !e.moveExecEnabled;
        }({
          moveExecEnabled: await Promise.resolve(H.cursor.checkFeatureGate(Bu)).catch(() => !1),
          localLoopEnabled: await Promise.resolve(H.cursor.checkFeatureGate(Du)).catch(() => !1)
        })) {
          const {
            disposeProvider: t
          } = Ql({
            context: e,
            runtimeExtensionPath: e.extensionPath,
            serviceCtx: (0, f.q6)()
          });
          e.subscriptions.push({
            dispose: t
          });
        }
      } else {
        H.cursor.cursorAgentHostEnabled || (await Ku(e), Xu = !0);
      }
    }
    async function ed() {
      Xu && (Xu = !1, await Vu());
    }