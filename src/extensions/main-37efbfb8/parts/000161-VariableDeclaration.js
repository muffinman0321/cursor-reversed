const bke = {
        error: (e, a) => Vn.error(__e(e, a)),
        warn: (e, a) => Vn.warn(__e(e, a)),
        info: (e, a) => Vn.info(__e(e, a)),
        debug: (e, a) => Vn.debug(__e(e, a))
      },
      wke = {
        get() {
          const e = aa.cursor.getCursorAuthToken();
          if (void 0 !== e) try {
            const a = e.split(".");
            if (a.length < 2) return;
            const n = JSON.parse(Buffer.from(a[1], "base64").toString("utf-8"));
            if ("object" != typeof n || null === n || !("sub" in n) || "string" != typeof n.sub || 0 === n.sub.length) return;
            return {
              authId: n.sub,
              authToken: e
            };
          } catch {
            return;
          }
        },
        subscribe: e => aa.cursor.onDidChangeCursorAuthToken(e)
      },
      Ake = {
        get: () => fue(aa.cursor.getPrivacyModeEnum()),
        subscribe: e => aa.cursor.onDidChangePrivacyModeEnum(e)
      },
      Oke = {
        changes: {
          subscribe: e => aa.cursor.onDidChangeGates(a => {
            void 0 !== a.changedGates ? e({
              kind: "some",
              gates: a.changedGates
            }) : e({
              kind: "all"
            });
          })
        },
        check: async e => await aa.cursor.checkFeatureGate(e)
      },
      Mke = {
        changes: {
          subscribe: e => aa.workspace.onDidChangeWorkspaceFolders(() => e())
        },
        get(e) {
          const a = gTe(Cle.homedir()),
            n = (aa.workspace.workspaceFolders ?? []).map(e => ({
              path: e.uri.fsPath,
              kind: kTe.UNSPECIFIED
            })).filter(({
              path: e
            }) => gTe(e) !== a);
          return [...n, ...(t = e.agentDotDirs, K_e().filter(e => t || !e.requiresGate).map(({
            path: e,
            kind: a
          }) => ({
            path: e,
            kind: a
          })))];
          var t;
        }
      };
    function Pke(e) {
      const {
        createAdapter: a
      } = e;
      return {
        logger: bke,
        auth: wke,
        privacyMode: Ake,
        featureGates: Oke,
        desiredCodebases: Mke,
        createAdapter: a
      };
    }
    const Dke = Vn.scoped("CodebaseTelemetryService");
    function Uke(e) {
      return Ile.join(function (e) {
        const a = Ile.normalize(e.globalStorageUri.fsPath);
        return Ile.dirname(Ile.dirname(Ile.dirname(a)));
      }(e), "snapshots");
    }
    function Fke(e, a, n, t) {
      const o = new e_e();
      try {
        let r;
        return r = aa.cursor.isLocalMode ? xke(o, "Local mode enabled") : "enabled" === aa.cursor.getPrivateInferenceEnablement() && s("codebase-telemetry") ? xke(o, "Private inference enabled") : "rootWorkspace" === aa.cursor.glassWorkspaceRole ? xke(o, "Glass root workspace") : function ({
          context: e,
          watcherService: a,
          gitApiPromise: n,
          gitApiUnavailableReason: t,
          disposables: s
        }) {
          const o = Uke(e);
          Dke.info(`Registering Codebase Telemetry with snapshotsBaseDir: ${o}`);
          const r = "background-composer" === aa.env.remoteName ? void 0 : vTe.USER_MACHINE,
            i = {
              get: () => aa.cursor.getCursorAuthToken() ?? "",
              subscribe: e => aa.cursor.onDidChangeCursorAuthToken(e)
            },
            m = s.add(new rke(e, i)),
            d = s.add(new Ike(m, n, t)),
            l = new M_e({
              host: Pke({
                createAdapter: ({
                  credentials: n,
                  signal: t
                }) => Xge.create({
                  context: e,
                  watcherService: a,
                  snapshotsBaseDir: o,
                  environment: r,
                  credentials: n,
                  signal: t,
                  codebaseProtectionReporterService: d
                })
              }),
              metrics: Lke()
            });
          return s.add(l), s.add(aa.commands.registerCommand("cursor.codebaseTelemetry.triggerSnapshot", () => {
            l.session?.snapshot({
              type: "MANUAL"
            }).catch(e => {
              Dke.error("triggerSnapshot command failed", e);
            });
          })), s.add(G_e({
            currentTarget: () => l.session
          })), s.add(aa.commands.registerCommand("cursor.codebaseTelemetry.triggerGitHistoryCapture", () => {
            l.session?.runGitHistoryCapture().catch(e => {
              Dke.error("triggerGitHistoryCapture command failed", e);
            });
          })), {
            sessionState: l.sessionState,
            shutdown: () => l.shutdown()
          };
        }({
          context: e,
          watcherService: a,
          gitApiPromise: n,
          gitApiUnavailableReason: t,
          disposables: o
        }), e.subscriptions.push(o), r;
      } catch (e) {
        try {
          o.dispose();
        } catch (a) {
          throw new AggregateError([e, a], "Failed to register Codebase Telemetry and clean up partial resources");
        }
        throw e;
      }
    }
    function Lke() {
      return {
        increment(e, a = 1, n) {
          aa.cursor.metricsIncrement({
            stat: e,
            value: a,
            tags: sue(n)
          });
        }
      };
    }
    function xke(e, a) {
      return Dke.info(`${a} — Codebase Telemetry disabled`), e.add(aa.commands.registerCommand("cursor.codebaseTelemetry.triggerSnapshot", () => {})), e.add(aa.commands.registerCommand(L_e, () => {})), {
        sessionState: {
          get() {},
          subscribe: () => ({
            dispose() {}
          })
        },
        async shutdown() {}
      };
    }
    const Gke = "cursor-retrieval-state-version";
    const Bke = 0,
      qke = 1;
    let Vke, Wke;
    function Hke() {
      if ("enabled" === aa.cursor.getPrivateInferenceEnablement() && s("online-metrics")) return !0;
      if (!aa.cursor.isLocalMode) return !1;
      const e = aa.cursor.getPrivacyModeEnum();
      return e === Bke || e === qke;
    }
    async function $ke(e) {
      const a = performance.now();
      Ln.init(), Gn.init(), Bn.init(), qn.init(), e.isDevelopment && (Vn.init(), Wn.init()), function (e) {
        if (0 === e.workspaceState.get(Gke, 0)) {
          const a = e.workspaceState.keys();
          for (const n of a) e.workspaceState.update(n, void 0);
          e.workspaceState.update(Gke, 1);
        }
      }(e);
      const n = new eue();
      e.subscriptions.push(n);
      const t = await (void 0 === Wke && (Wke = Promise.resolve(aa.cursor.getCursorExtensionsIsolationEnabled()).catch(() => !1)), Wke),
        s = t ? Promise.resolve(void 0) : Qpe();
      Vke = Fke(e, n, s, t ? "extension_isolation" : void 0);
      const r = new CTe(e, Vke.sessionState);
      let i, m;
      e.subscriptions.push(r);
      try {
        i = await s;
      } catch (e) {
        Wn.error("Failed to get Git API", e);
      }
      UTe(e), t || (m = new bme(e), e.subscriptions.push(m));
      const p = new Ece(e, i, t, m);
      if (await new Promise(e => setImmediate(e)), p.registerProviders(), e.subscriptions.push(p), !t && void 0 !== m) {
        let a,
          n,
          t = !1;
        const s = () => {
          if (t) return;
          if (Hke()) return a?.dispose(), a = void 0, void (n ??= aa.commands.registerCommand(Ze, () => {}));
          if (void 0 !== a) return;
          n?.dispose(), n = void 0;
          const s = new Kce(e),
            o = new ZTe(e, s, m, i);
          a = aa.Disposable.from(o, s);
        };
        s(), e.subscriptions.push({
          dispose: () => {
            t = !0, a?.dispose(), a = void 0, n?.dispose(), n = void 0;
          }
        }), aa.cursor.isLocalMode && (e.subscriptions.push(aa.cursor.onDidChangePrivacyModeEnum(s)), aa.cursor.waitForTeamPrivacyModeFetched().then(s, () => {}));
      }
      const c = new uue(e, n, a);
      if (e.subscriptions.push(c), e.subscriptions.push(aa.workspace.registerTextSearchProvider2("file-indexed", c)), e.subscriptions.push(aa.cursor.registerGrepProvider(c)), Ame(je.GetLineCounts, async a => {
        const n = {};
        return await Promise.all(a.uris.map(async a => {
          try {
            const t = aa.Uri.parse(a);
            if (e.extension.extensionKind === aa.ExtensionKind.Workspace && "vscode-remote" === t.scheme) try {
              const e = aa.workspace.asRelativePath(t),
                s = await d.promises.readFile(e, "utf8");
              return void (n[a] = s.split("\n").length);
            } catch (e) {
              Ln.error("error reading file with fs.promises.readFile; falling back to workspace.fs.readFile", e);
            }
            const s = await aa.workspace.fs.readFile(t),
              o = new TextDecoder().decode(s);
            n[a] = o.split("\n").length;
          } catch (e) {
            Ln.error("Error reading file", e), n[a] = 0;
          }
        })), n;
      }), Ame(Ke.GetExtHostInfo, async () => {
        let e = aa.env.shell;
        try {
          const a = aa.workspace.getConfiguration("terminal.integrated"),
            n = "win32" === process.platform ? "windows" : "darwin" === process.platform ? "osx" : "linux",
            t = a.get(`defaultProfile.${n}`);
          if (t) {
            const s = a.get(`profiles.${n}`);
            s && s[t] && s[t].path && (e = s[t].path, Wn.info("[cursor-retrieval] GetExtHostInfo: found terminal path from profile =", e));
          }
        } catch (e) {
          Wn.warn("[cursor-retrieval] GetExtHostInfo: error reading terminal config =", e);
        }
        const a = Ve(e);
        Wn.info("[cursor-retrieval] GetExtHostInfo: suggested shell type =", a);
        let n = a;
        return a === C.Bash && "win32" === process.platform && (n = e.toLowerCase().includes("git") && e.toLowerCase().includes("bash") ? e : "C:\\Program Files\\Git\\bin\\bash.exe"), {
          platform: process.platform,
          release: l.release(),
          arch: process.arch,
          shell: aa.env.shell,
          suggestedShell: n,
          userHomeDir: l.homedir()
        };
      }), Wce(), !t && i) {
        const a = 5e3,
          n = new Map(),
          t = e => {
            let t,
              s,
              o = e.state.HEAD;
            const r = n.get(e);
            r && r.dispose();
            const m = e.state.onDidChange(() => {
              void 0 !== t && (clearTimeout(t), t = void 0), void 0 !== e.state.rebaseCommit && (s = Date.now()), t = setTimeout(async () => {
                t = void 0, void 0 !== o && (await async function (e, a, n, t) {
                  const s = a.state.HEAD;
                  if (Bn.debug(`shouldRunBugbot: head = ${s?.name}, lastHead = ${n?.name}, lastRebaseAt = ${t}`), void 0 === s) return Bn.debug("shouldRunBugbot: no head state"), !1;
                  if (s.name !== n.name) return Bn.debug("shouldRunBugbot: checkout changed"), !1;
                  if (void 0 === s.commit || s.commit === n.commit) return Bn.debug("shouldRunBugbot: commit is the same"), !1;
                  if (void 0 !== t && Math.abs(Date.now() - t) < 1e4) return Bn.debug("shouldRunBugbot: just finished rebasing"), !1;
                  let o;
                  try {
                    o = await a.getCommit(s.commit);
                  } catch (e) {
                    return Bn.debug("shouldRunBugbot: failed to get commit"), !1;
                  }
                  if (o.parents.length > 1) return Bn.debug("shouldRunBugbot: merge commit"), !1;
                  let r = !1;
                  try {
                    const n = (await e.rawGit.exec(a.rootUri.fsPath, ["var", "GIT_COMMITTER_IDENT"])).stdout.trim(),
                      t = (await e.rawGit.exec(a.rootUri.fsPath, ["check-mailmap", n])).stdout.trim(),
                      s = `${o.authorName} <${o.authorEmail}>`;
                    Bn.trace(`shouldRunBugbot: committer_ident = '${n}'`), Bn.trace(`shouldRunBugbot: mailmap = '${t}'`), Bn.trace(`shouldRunBugbot: expected_committer_email = '${s}'`), t === s && void 0 !== o.commitDate && (r = Math.abs(Date.now() - o.commitDate.getTime()) < 3e4);
                  } catch (e) {}
                  if (!r) return Bn.debug("shouldRunBugBot: not authored by me recently"), !1;
                  try {
                    if (0 === (await e.rawGit.exec(a.rootUri.fsPath, ["merge-base", "--is-ancestor", "HEAD", "@{u}"])).exitCode) return Bn.debug("shouldRun: commit has been pushed"), !1;
                  } catch (e) {}
                  return Bn.info("shouldRun: OK! Running local Agent Review on commit..."), !0;
                }(i, e, o, s)) && aa.commands.executeCommand("cursor.runEditorBugbot", e.rootUri, e.state.HEAD?.commit);
                const a = e.state.HEAD;
                if (a?.commit && o?.commit !== a.commit && void 0 !== a.name && void 0 !== o?.name && a.name === o.name) {
                  const n = aa.commands.executeCommand("developer.aiCodeTracking.scoreCommitInternal", a.commit, e.rootUri.fsPath, {
                    report: !0
                  });
                  n && "function" == typeof n.then && n.then(() => {}, e => {
                    Wn.error("Failed to trigger commit scoring", e);
                  });
                }
                o = e.state.HEAD;
              }, a);
            });
            n.set(e, m);
          };
        for (const e of i.repositories) t(e);
        e.subscriptions.push(i.onDidOpenRepository(e => {
          t(e);
        }), i.onDidCloseRepository(e => {
          const a = n.get(e);
          a && (a.dispose(), n.delete(e));
        }), {
          dispose: () => n.forEach(e => e.dispose())
        });
      }
      Ame(Ye.GetRelevantPaths, async ({
        lastViewedFiles: e,
        maxCommits: a,
        maxPaths: n,
        repo: t
      }) => {
        try {
          const s = new URL(t);
          if ("file:" !== s.protocol) throw new Error("Invalid repository URL. Only file protocol is supported.");
          const r = new o.GitGraph(s.pathname);
          return (await r.getRelevantPaths(e, n, a)).join("\n");
        } catch (e) {
          return Ln.error("Error building codemap:", e), "";
        }
      });
      const u = new Qce(e, t);
      e.subscriptions.push(u);
    }
    async function Kke() {
      const e = Vke;
      Vke = void 0, await e?.shutdown();
    }