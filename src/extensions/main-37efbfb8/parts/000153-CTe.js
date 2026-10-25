class CTe {
      constructor(e, a) {
        if (this.context = e, this.codebaseTelemetryV2State = a, this.disposables = [], this.indexingStatusNotifier = new Uue(), this.globalStatus = new xue(this.indexingStatusNotifier), this.localStatus = new Map(), this.currentIndexingJobs = new Map(), aa.cursor.isLocalMode) return Ln.info("[FastIndexer] Local mode enabled — codebase indexing disabled"), this.highLevelDescriptionGetter = new Mue(e), this.indexingStatusStateTracker = new Bue(e), void (this.getInitialValues = Promise.resolve());
        this.highLevelDescriptionGetter = new Mue(e), this.indexingStatusStateTracker = new Bue(e), this.getInitialValues = (async () => {
          try {
            if (NTe()) return void Ln.info("[FastIndexer] Off under private inference — codebase indexing disabled");
            const {
              creds: e,
              token: a
            } = await cie({
              getCreds: () => aa.cursor.getCursorCreds(),
              getToken: () => aa.cursor.getCursorAuthToken()
            }, {
              onTimeout: e => {
                Ln.warn("[FastIndexer] getInitialValues: timeout waiting for auth", e);
              },
              onRaceConditionPrevented: e => {
                Ln.warn("[FastIndexer] getInitialValues: race condition prevented", {
                  source: "fast-indexer",
                  ...e
                });
              }
            });
            if (e) {
              this.backendUrl = e.repoBackendUrl, await this.setAccessToken(a, e);
              const n = await aa.commands.executeCommand($e.GetCachedServerConfig);
              this.multiRootIndexingEnabled = n?.indexingConfig?.multiRootIndexingEnabled, await this.createRemoteClients();
            }
          } catch (e) {
            Ln.error("failed to create the client", e);
          }
        })();
        const n = async ({
            overridePathEncryptionKey: e
          }) => {
            if (void 0 !== e) {
              return Que("" === e ? "plaintext" : "aes-256-ctr", e);
            }
            const a = await t();
            return a?.pathEncryptionScheme;
          },
          t = async () => {
            if (void 0 !== this.repoIndexWatcher) return this.repoIndexWatcher.repoInfo;
            const e = await this.getWorkspaceRootInfoWithProperError();
            if (void 0 === e.error && void 0 !== e.info) return e.info;
            e.error && console.log("repoResult.error", e.error);
          },
          s = async () => {
            if (void 0 !== this.repoIndexWatcher) return this.repoIndexWatcher.getQueryOnlyRepoInfo();
          },
          o = {
            getCodebases: async () => Array.from(this.currentIndexingJobs.keys()),
            getGlobalStatus: async () => this.globalStatus.get(),
            getCurrentJobs: async e => {
              const a = this.currentIndexingJobs.get(e);
              if (void 0 !== a) return a.getJobs().slice(-15).map(e => ({
                fileName: e.relativePath
              }));
            },
            getStatus: async e => {
              const a = this.localStatus.get(e);
              if (void 0 !== a) return a.get();
            },
            getIndexingProgress: async e => {
              const a = this.currentIndexingJobs.get(e);
              if (void 0 !== a) return await a.getCurrentProgress();
            },
            encryptPaths: async e => {
              const a = await n({
                overridePathEncryptionKey: e.overridePathEncryptionKey
              });
              return void 0 === a ? e.paths : e.paths.map(e => Yue(e, a));
            },
            decryptPaths: async e => {
              const a = await n({
                overridePathEncryptionKey: e.overridePathEncryptionKey
              });
              return void 0 === a ? e.paths : e.paths.map(e => Jue(e, a));
            },
            compileGlobFilter: async e => {
              const a = await n({
                overridePathEncryptionKey: e.overridePathEncryptionKey
              });
              return void 0 === a ? e : {
                globFilter: e.globFilter ? zue(e.globFilter, a) : void 0,
                notGlobFilter: e.notGlobFilter ? zue(e.notGlobFilter, a) : void 0
              };
            },
            getRepoInfo: async () => (await t())?.export(),
            getQueryOnlyRepoInfo: async () => await s(),
            getPathEncryptionKey: async () => {
              const e = await t();
              return e?.pathEncryptionScheme?.exportKey();
            },
            getHighLevelFolderDescription: async () => {
              const e = await t();
              if (void 0 !== e) return this.highLevelDescriptionGetter.getHighLevelFolderDescription(e);
            },
            getEmbeddableFilesPath: async () => {
              const e = this.context.storageUri;
              if (void 0 !== e) return aa.Uri.joinPath(e, "embeddable_files.txt");
            }
          };
        let r = aa.cursor.registerIndexProvider(o);
        this.disposables.push(r), this.globalStatus.init(), this.disposables.push(aa.cursor.onDidChangeCursorAuthToken(e => {
          this.setAccessToken(e, aa.cursor.getCursorCreds()).then(e => {
            e && this.createRemoteClients().catch(Ln.error).then(() => {
              this.createWatchersIfShouldIndex({
                shouldRecreateIfExists: !0
              });
            });
          });
        })), this.disposables.push(aa.cursor.onDidChangeCursorCreds(e => {
          this.backendUrl !== e.repoBackendUrl && (this.backendUrl = e.repoBackendUrl, this.createRemoteClients().catch(Ln.error).then(() => {
            this.createWatchersIfShouldIndex({
              shouldRecreateIfExists: !0
            });
          }));
        })), this.disposables.push(aa.cursor.onDidChangePrivacyModeEnum(e => {
          Ln.info(`Privacy mode changed to ${e}; re-evaluating indexing watcher.`), this.createWatchersIfShouldIndex({
            shouldRecreateIfExists: !0
          }).catch(e => {
            Ln.error("Failed to re-evaluate indexing watcher after privacy-mode change", e);
          });
        })), this.disposables.push(this.codebaseTelemetryV2State.subscribe(() => {
          this.createWatchersIfShouldIndex({
            shouldRecreateIfExists: !1
          }).catch(e => {
            Ln.error("Failed to re-evaluate indexing watcher from V2 state", e);
          });
        })), this.disposables.push(aa.workspace.onDidChangeWorkspaceFolders(() => {
          this.createWatchersIfShouldIndex({
            shouldRecreateIfExists: !0
          }).catch(e => {
            Ln.error("Failed to re-evaluate indexing watcher after workspace folders changed", e);
          });
        })), this.disposables.push(aa.cursor.onDidChangeGates(e => {
          const a = e.changedGates;
          (void 0 === a || a.includes(RTe)) && (Ln.info("Relevant feature gate changed; re-evaluating indexing watcher."), this.createWatchersIfShouldIndex({
            shouldRecreateIfExists: !1
          }).catch(e => {
            Ln.error("Failed to re-evaluate indexing watcher after feature gate change", e);
          }));
        })), this.disposables.push(aa.cursor.onDidRequestRepoIndex(async e => {
          await this.getInitialValues, void 0 !== e?.forceOverrideRepoInfo && (this.forceOverrideRepoInfo = e.forceOverrideRepoInfo);
          const a = await this.getWorkspaceRootInfoWithProperError();
          if (void 0 !== a.error || void 0 === a.info) return "UserNotLoggedInError" === a.error ? this.setGlobalStatus({
            case: "error",
            error: "You aren't logged in. We only support indexing for registered users."
          }, a.info) : "NoWorkspaceUriError" === a.error ? this.setGlobalStatus({
            case: "error",
            error: "We do not support single files yet."
          }, a.info) : "WorkspaceUriUndefinedError" === a.error ? this.setGlobalStatus({
            case: "error",
            error: "You don't have a proper workspace open. We only support indexing for vscode workspaces."
          }, a.info) : this.setGlobalStatus({
            case: "error",
            error: "We had a trouble setting up the indexing. Please report this to hi@cursor.so"
          }, a.info), void Ln.error(a.error ?? "Unknown error");
          const n = a.info;
          Ln.info("Setting indexing intent to should-index"), this.setIndexingIntent(n, bue.ShouldIndex);
          const t = void 0 !== e?.forceOverrideRepoInfo;
          await this.createWatchersIfShouldIndex({
            shouldRecreateIfExists: t
          });
        })), this.disposables.push(aa.cursor.onDidRequestRepoInterrupt(async e => {
          if (this.repoIndexWatcher?.dispose(), this.repoIndexWatcher = void 0, e) {
            this.setGlobalStatus({
              case: "paused"
            }, void 0);
            for (const e of this.localStatus.values()) e.set({
              case: "paused"
            });
          } else {
            const e = await this.getWorkspaceRootInfo();
            if (e.ok()) {
              this.setIndexingIntent(e.v, bue.ShouldNotIndex);
              const a = this.getLegacyRepoName(Object.values(e.v.workspaceUris)),
                n = this.getRepoKeysKey(a),
                t = this.context.workspaceState.get(n, void 0);
              void 0 !== t && (t.canUpdateKey = !0, this.context.workspaceState.update(n, t));
            }
            for (const e of this.currentIndexingJobs.values()) e.setJobs([]);
            this.currentIndexingJobs = new Map(), aa.cursor.updateUploadProgress(0, aa.UploadType.Syncing, !1), this.setGlobalStatus({
              case: "not-indexed"
            }, e.v);
          }
        })), this.createWatchersIfShouldIndex({
          shouldRecreateIfExists: !1
        });
      }
      async setAccessToken(e, a) {
        let n = !1;
        this.accessToken !== e && (this.accessToken = e, n = !0);
        try {
          if (a?.backendUrl.includes("localhost") && a?.repoBackendUrl?.includes("repo42.cursor.sh")) {
            const e = await aa.commands.executeCommand($e.GetCachedServerConfig),
              a = e?.indexingConfig?.repo42AuthToken;
            void 0 !== a && a !== this.accessToken && (this.accessToken = a, n = !0);
          }
        } catch (e) {
          Ln.error("failed to get indexing config", e);
        }
        return n;
      }
      async setGlobalStatus(e, a) {
        que(e, this.globalStatus, this.indexingStatusStateTracker, a);
      }
      async createWatchersIfShouldIndex(e) {
        for (; this.watcherCreationPromise;) try {
          await this.watcherCreationPromise;
        } catch (e) {
          Ln.error("Error waiting for watcherCreationPromise", e);
        }
        const a = (async () => {
          try {
            let n = e.createRepoIndex ?? !0,
              t = e.createGitIndex ?? !0;
            if (n && void 0 !== this.repoIndexWatcher && (e.shouldRecreateIfExists ? (this.repoIndexWatcher?.dispose(), this.repoIndexWatcher = void 0) : n = !1), !n && !t) return;
            if (await this.getInitialValues, NTe()) return void Ln.info("[FastIndexer] Off under private inference — not creating index watchers");
            if (void 0 === this.accessToken) return void Ln.error("accessToken is undefined. User is not logged in. We shouldn't do any indexing.");
            const s = await this.getWorkspaceRootInfo();
            if (!s.ok()) return void Ln.error(s.error());
            const o = s.v,
              r = this.getIndexingIntent(o);
            let i = !1;
            try {
              await aa.cursor.waitForTeamPrivacyModeFetched(), i = vue(fue(aa.cursor.getPrivacyModeEnum()));
            } catch (e) {
              Ln.error("Failed to fetch team privacy mode; treating training opt-in as false.", e), i = !1;
            }
            const m = await async function () {
                try {
                  return await aa.cursor.checkFeatureGate(RTe);
                } catch (e) {
                  return Ln.warn(`Failed to evaluate ${RTe}; defaulting to not deprecated`, e), !1;
                }
              }(),
              d = function (e) {
                const {
                  authId: a,
                  workspacePaths: n,
                  v2State: t
                } = e;
                if (void 0 === a || void 0 === t || t.authId !== a) return !1;
                const s = new Set(t.trackedCodebases.filter(({
                  kind: e
                }) => e === kTe.WORKSPACE_ROOT || e === kTe.GIT_MAIN_WORKTREE_ROOT || e === kTe.GIT_LINKED_WORKTREE_ROOT || e === kTe.PLAIN_DIRECTORY).map(({
                  path: e
                }) => gTe(e)));
                return n.every(e => s.has(gTe(e)));
              }({
                authId: this.getAuthId(),
                workspacePaths: (aa.workspace.workspaceFolders ?? []).map(e => e.uri.fsPath),
                v2State: this.codebaseTelemetryV2State.get()
              });
            if (!{
              createWatcher: (a = {
                trainingOptIn: i,
                supersededByV2: m && d
              }).trainingOptIn && !a.supersededByV2
            }.createWatcher) return this.repoIndexWatcher?.dispose(), this.repoIndexWatcher = void 0, Ln.info("Not creating an indexing watcher: this workspace does not require one."), this.globalStatus.setSuppressIndexedStatus(!1), void this.setGlobalStatus({
              case: "not-indexed"
            }, o);
            this.globalStatus.setSuppressIndexedStatus(!0);
            const l = await aa.commands.executeCommand($e.GetCachedServerConfig);
            if (n) {
              if (void 0 === this.repoClient) return void Ln.error("Repo client is undefined. We shouldn't be indexing! This is a serious bug.");
              if (void 0 === this.repoIndexWatcher) {
                let e;
                e = void 0 === l || null == l || void 0 === l.indexingConfig ? STe : l.indexingConfig, this.repoIndexWatcher = new cTe(o, this.repoClient, e, r, this.context, this.currentIndexingJobs, this.localStatus, this.globalStatus, this.indexingStatusStateTracker, this.indexingStatusNotifier);
              }
            }
          } finally {
            this.indexingStatusNotifier.notify();
          }
          var a;
        })();
        this.watcherCreationPromise = a;
        try {
          await a;
        } finally {
          this.watcherCreationPromise === a && (this.watcherCreationPromise = void 0);
        }
      }
      getAuthId() {
        const e = this.accessToken;
        if (void 0 === e) return;
        return xle(e).sub;
      }
      dispose() {
        this.indexingStatusNotifier.dispose();
        for (const e of this.disposables) e.dispose();
        this.repoIndexWatcher?.dispose(), this.highLevelDescriptionGetter.dispose(), this.repoClient?.dispose();
      }
      async createRemoteClients() {
        void 0 !== this.repoClient && this.repoClient.dispose(), NTe() ? this.repoClient = void 0 : void 0 !== this.accessToken && void 0 !== this.backendUrl ? this.repoClient = new aTe(this.accessToken, this.backendUrl, this.globalStatus) : this.repoClient = void 0;
      }
      getLegacyRepoNameAndOwner(e = {}) {
        const a = e.overrideRepoInfo ?? this.forceOverrideRepoInfo,
          n = aa.workspace.workspaceFolders;
        if (void 0 === n || 0 === n.length) return {
          legacyRepoName: "",
          repoOwner: "",
          workspaceUris: void 0,
          error: "NoWorkspaceUriError"
        };
        const t = n.slice(0, this.context.isDevelopment || (this.multiRootIndexingEnabled ?? 1) ? n.length : 1).reduce((e, a) => {
          if (void 0 === a.uri) return Ln.error(`Workspace folder ${a.name} has no uri. We don't support workspace folders with no uri.`), e;
          const n = (e => e.replace(/[\\/]+/g, ""))(a.name);
          if (void 0 !== e[n]) return Ln.error(`Workspace folder ${n} already exists. We don't support multiple workspace folders with the same name.`), e;
          for (const t of Object.values(e)) {
            let s = Ile.relative(a.uri.fsPath, t.fsPath),
              o = Ile.relative(t.fsPath, a.uri.fsPath);
            if ("" === s || "" === o || !s.startsWith("..") || !o.startsWith("..")) return Ln.error(`Workspace folder ${n} is the prefix of ${t.fsPath}. We don't support multiple workspace folders that are subfolders of each other.`), e;
          }
          return e[n] = a.uri, e;
        }, {});
        if (void 0 === t || 0 === Object.keys(t).length) return {
          legacyRepoName: "",
          repoOwner: "",
          workspaceUris: void 0,
          error: "WorkspaceUriUndefinedError"
        };
        const s = a?.repositoryInfo?.repoOwner ?? this.getAuthId();
        if (void 0 === s || void 0 === this.accessToken || void 0 === this.backendUrl) return {
          legacyRepoName: "",
          repoOwner: "",
          workspaceUris: void 0,
          error: "UserNotLoggedInError"
        };
        return {
          legacyRepoName: this.getLegacyRepoName(Object.values(t)),
          repoOwner: s,
          workspaceUris: t,
          error: void 0
        };
      }
      async getWorkspaceRootInfoWithProperError() {
        const e = this.forceOverrideRepoInfo,
          {
            legacyRepoName: a,
            repoOwner: n,
            workspaceUris: t,
            error: s
          } = this.getLegacyRepoNameAndOwner({
            overrideRepoInfo: e
          });
        if (void 0 !== s) return {
          info: void 0,
          error: s
        };
        if (void 0 === t) return {
          info: void 0,
          error: "WorkspaceUriUndefinedError"
        };
        let o, r;
        if (void 0 !== e) r = {
          orthogonalTransformationSeed: e.repositoryInfo.orthogonalTransformSeed ?? Math.floor(Math.random() * Number.MAX_SAFE_INTEGER),
          pathEncryptionKey: e.pathEncryptionKey,
          repoName: e.repositoryInfo.repoName,
          pathEncryptionScheme: "" === e.pathEncryptionKey ? "plaintext" : "aes-256-ctr",
          canUpdateKey: !1
        }, o = Que(r.pathEncryptionScheme ?? "aes-256-ctr", r.pathEncryptionKey);else {
          const e = this.getRepoKeysKey(a);
          let n = this.context.workspaceState.get(e, void 0);
          const s = n?.canUpdateKey ?? !1;
          if (void 0 === n || s) {
            Ln.info("Making keys for a new index");
            const {
              repoKeys: a,
              scheme: t
            } = await this.getRepoKeysWithScheme();
            void 0 === n ? n = a : (n.pathEncryptionKey = a.pathEncryptionKey, n.pathEncryptionScheme = a.pathEncryptionScheme, n.canUpdateKey = !1), o = t, this.context.workspaceState.update(e, n);
          } else Ln.info("Using existing keys for an index"), o = Que(n.pathEncryptionScheme ?? "aes-256-ctr", n.pathEncryptionKey);
          if (s && "aes-256-ctr" === n.pathEncryptionScheme) {
            const a = await async function (e) {
              const a = Object.values(e).sort((e, a) => e.fsPath.localeCompare(a.fsPath));
              let n = "";
              for (const e of a) try {
                const a = Ile.join(e.fsPath, ".cursor", "keys"),
                  t = jce.readFileSync(a, "utf8"),
                  s = JSON.parse(t);
                "string" == typeof s.path_encryption_key && (n += s.path_encryption_key);
              } catch (e) {}
              if ("" !== n) return n;
            }(t);
            a && (Ln.info("Using the key in .cursor/keys for a new index"), n.pathEncryptionKey = a, o = Que(n.pathEncryptionScheme, a), this.context.workspaceState.update(e, n));
          }
          r = n;
        }
        const i = new yTe({
          repoName: r.repoName,
          legacyRepoName: a,
          repoOwner: n,
          relativeWorkspacePath: ".",
          workspaceUris: t,
          orthogonalTransformSeed: r.orthogonalTransformationSeed,
          pathEncryptionKey: r.pathEncryptionKey,
          pathEncryptionScheme: o,
          preferredEmbeddingModel: e?.repositoryInfo?.preferredEmbeddingModel
        });
        return Ln.setUser(n), Ln.setRepo(r.repoName), {
          info: i,
          error: void 0
        };
      }
      async getWorkspaceRootInfo() {
        const {
          info: e,
          error: a
        } = await this.getWorkspaceRootInfoWithProperError();
        return void 0 !== a || void 0 === e ? Cue(a ?? "Unknown error") : Nue(e);
      }
      async getServerConfigKeyOnce() {
        const e = await aa.commands.executeCommand($e.GetCachedServerConfig);
        if (e) {
          const a = e.indexingConfig?.defaultTeamPathEncryptionKey,
            n = e.indexingConfig?.defaultUserPathEncryptionKey;
          if (void 0 !== a) return a;
          if (void 0 !== n) return n;
        }
      }
      async getServerConfigKey() {
        const e = Date.now();
        for (; Date.now() - e < 6e4;) {
          const e = await this.getServerConfigKeyOnce();
          if (void 0 !== e) {
            if (0 == e.length) return;
            if ("not a real key" !== e) return e;
          }
          Ln.info("Got placeholder key indicating no server response yet, retrying..."), await new Promise(e => setTimeout(e, 5e3));
        }
        Ln.info("Giving up after 1 minute waiting for server config key");
      }
      async getRepoKeysWithScheme() {
        const {
          key: e,
          schemeIdentifier: a
        } = Xue();
        let n = e;
        const t = a;
        if ("aes-256-ctr" === t) {
          const e = await this.getServerConfigKey();
          e && e.length > 0 && (Ln.info("Using the default key from the server for a new index"), n = e);
        }
        const s = Que(t, n);
        return {
          repoKeys: {
            repoName: Ble(),
            orthogonalTransformationSeed: Math.floor(Math.random() * Number.MAX_SAFE_INTEGER),
            pathEncryptionKey: n,
            pathEncryptionScheme: t,
            canUpdateKey: !1
          },
          scheme: s
        };
      }
      getLegacyRepoName(e) {
        const a = e.sort((e, a) => e.fsPath.localeCompare(a.fsPath)),
          n = a.map(e => Ile.basename(e.fsPath)).join("-");
        return Eue(a.map(e => e.fsPath).join("-")) + "-" + n;
      }
      setIndexingIntent(e, a) {
        const n = this.getIndexingIntentKey(e);
        this.context.workspaceState.update(n, a);
      }
      getIndexingIntentWithKey(e) {
        const a = this.context.workspaceState.get(e, bue.FallBackToDefault);
        try {
          return void 0 !== bue[a] ? bue.FallBackToDefault : a;
        } catch (e) {
          return bue.FallBackToDefault;
        }
      }
      getIndexingIntent(e) {
        const a = this.getIndexingIntentKey(e);
        return this.getIndexingIntentWithKey(a);
      }
      getRepoIndexingIntent() {
        const {
          legacyRepoName: e,
          repoOwner: a,
          error: n
        } = this.getLegacyRepoNameAndOwner();
        return void 0 !== n ? Cue(n) : Nue(this.getIndexingIntentWithKey(this.getIndexingIntentKey({
          legacyRepoName: e,
          repoOwner: a
        })));
      }
      getIndexingIntentKey(e) {
        return `${`map/${e.legacyRepoName}/${e.repoOwner}`}/indexingIntent`;
      }
      getRepoKeysKey(e) {
        return `${`map/${e}`}/repoKeys`;
      }
    }
    const ITe = 250,
      bTe = 12e4,
      wTe = 3e4,
      ATe = "local_commit_reflog_signal_killswitch";
    async function OTe() {
      try {
        return !0 === (await aa.cursor.checkFeatureGate(ATe));
      } catch {
        return !1;
      }
    }
    async function MTe(e, a) {
      try {
        const {
          stdout: n
        } = await async function (e, a, n) {
          const {
              env: t,
              encoding: s = "utf8",
              ...o
            } = n ?? {},
            r = $pe(a),
            i = await Bpe(e, r, {
              ...o,
              encoding: s,
              env: Kpe(r, t)
            });
          return {
            stdout: String(i.stdout),
            stderr: String(i.stderr)
          };
        }("git", a, {
          cwd: e
        });
        return {
          stdout: String(n),
          exitCode: 0
        };
      } catch (e) {
        const a = e;
        return {
          stdout: "string" == typeof a.stdout ? a.stdout : "",
          exitCode: "number" == typeof a.code ? a.code : 1
        };
      }
    }
    const PTe = "anysphere.cursor-commits";
    function DTe(e) {
      return "file" === e.uri.scheme || "vscode-remote" === e.uri.scheme && e.uri.fsPath.length > 0 ? e.uri.fsPath : void 0;
    }
    function UTe(e) {
      (async function () {
        if (void 0 === aa.extensions.getExtension(PTe)) return !1;
        try {
          if (!(await aa.cursor.getCursorExtensionsIsolationEnabled())) return !1;
        } catch {
          return !1;
        }
        return Wn.debug("[localCommitSignal] standing down: cursor-commits is the producer in this host"), !0;
      })().then(a => {
        a || FTe(e);
      }).catch(() => {
        FTe(e);
      });
    }
    function FTe(e) {
      const a = new Map(),
        n = new Map(),
        t = new Map(),
        s = new Map(),
        o = new Set(),
        r = new Map(),
        i = (e, a, n) => {
          const t = (r.get(e) ?? Promise.resolve()).then(() => l(e, a, n).catch(e => {
            Wn.debug("Reflog commit scan failed", e);
          }));
          return r.set(e, t), t;
        },
        l = async (e, n, t) => {
          let s;
          try {
            s = await d.promises.readFile(m.join(n, "logs", "HEAD"), "utf8");
          } catch {
            return void (t.emit || a.set(e, 0));
          }
          const o = s.split(/\r?\n/).filter(Boolean),
            r = a.get(e);
          if (a.set(e, o.length), !t.emit || void 0 === r || o.length < r) return;
          const i = function (e) {
            const a = [];
            for (const n of e) {
              const e = n.indexOf("\t");
              if (-1 === e) continue;
              const t = n.slice(e + 1);
              if (!t.startsWith("commit:") && !t.startsWith("commit (initial):") && !t.startsWith("commit (amend):")) continue;
              const s = n.slice(0, e).split(" ").filter(Boolean);
              if (s.length < 4) continue;
              const o = s[1] ?? "",
                r = Number.parseInt(s[s.length - 2] ?? "", 10);
              o && Number.isFinite(r) && a.push({
                sha: o,
                entryTimeMs: 1e3 * r,
                subject: t
              });
            }
            return a;
          }(o.slice(r));
          i.length > 0 && Wn.debug(`[localCommitSignal] scan found ${i.length} new commit entr${1 === i.length ? "y" : "ies"} (root=${e})`);
          const l = Date.now();
          for (const a of i) {
            if (Math.abs(l - a.entryTimeMs) >= bTe) {
              Wn.debug(`[localCommitSignal] skipping stale entry (ageMs=${Math.abs(l - a.entryTimeMs)}, root=${e})`);
              continue;
            }
            if (0 !== (await MTe(e, ["merge-base", "--is-ancestor", a.sha, "@{u}"])).exitCode) {
              if (!p(e)) return void Wn.debug(`[localCommitSignal] suppressing signal: root no longer a workspace folder (root=${e})`);
              if (await OTe()) return void Wn.debug("[localCommitSignal] suppressing signal: killswitch enabled");
              try {
                Wn.debug(`[localCommitSignal] firing gitCommitWasRun (root=${e})`), aa.scm.gitCommitWasRun(e);
              } catch (e) {
                Wn.error("Failed to notify git commit from reflog watcher", e);
              }
              break;
            }
            Wn.debug(`[localCommitSignal] skipping already-pushed entry (root=${e})`);
          }
        },
        p = e => (aa.workspace.workspaceFolders ?? []).some(a => {
          const n = DTe(a);
          return void 0 !== n && n === e;
        }),
        c = async a => {
          if (!n.has(a) && !o.has(a)) {
            o.add(a);
            try {
              const s = await async function (e) {
                const a = m.join(e, ".git");
                try {
                  const n = await d.promises.stat(a);
                  if (n.isDirectory()) return a;
                  if (n.isFile()) {
                    const n = (await d.promises.readFile(a, "utf8")).split(/\r?\n/, 1)[0] ?? "",
                      t = "gitdir:";
                    if (!n.startsWith(t)) return null;
                    const s = n.slice(t.length).trim();
                    return 0 === s.length ? null : m.isAbsolute(s) ? s : m.resolve(e, s);
                  }
                } catch {}
                return null;
              }(a);
              if (null === s) return void u(a);
              if (await i(a, s, {
                emit: !1
              }), !p(a)) return;
              let o;
              try {
                o = d.watch(m.join(s, "logs"));
              } catch {
                return Wn.debug(`[localCommitSignal] gitdir logs missing; scheduling retry (root=${a})`), void u(a);
              }
              Wn.debug(`[localCommitSignal] reflog watcher armed (root=${a}, gitDir=${s})`);
              const r = (e, n) => {
                if (null !== n && "HEAD" !== n.toString()) return;
                const o = t.get(a);
                void 0 !== o && clearTimeout(o), t.set(a, setTimeout(() => {
                  t.delete(a), i(a, s, {
                    emit: !0
                  });
                }, ITe));
              };
              o.on("change", r), o.on("error", e => {
                Wn.debug(`[localCommitSignal] watcher error; re-arming (root=${a})`, e), o.close(), n.delete(a), u(a);
              }), e.subscriptions.push({
                dispose: () => o.close()
              }), n.set(a, o), i(a, s, {
                emit: !0
              });
            } finally {
              o.delete(a);
            }
          }
        },
        u = e => {
          s.has(e) || s.set(e, setTimeout(() => {
            s.delete(e), p(e) && c(e).catch(e => {
              Wn.debug("Failed to re-arm reflog commit watcher", e);
            });
          }, wTe));
        },
        T = e => {
          n.get(e)?.close(), n.delete(e);
          const o = t.get(e);
          void 0 !== o && (clearTimeout(o), t.delete(e));
          const i = s.get(e);
          void 0 !== i && (clearTimeout(i), s.delete(e)), a.delete(e), r.delete(e);
        },
        _ = () => {
          for (const e of aa.workspace.workspaceFolders ?? []) {
            const a = DTe(e);
            void 0 !== a && c(a).catch(e => {
              Wn.debug("Failed to set up reflog commit watcher", e);
            });
          }
        };
      _(), e.subscriptions.push(aa.workspace.onDidChangeWorkspaceFolders(e => {
        for (const a of e.removed) {
          const e = DTe(a);
          void 0 !== e && T(e);
        }
        _();
      })), e.subscriptions.push({
        dispose: () => {
          for (const e of t.values()) clearTimeout(e);
          for (const e of s.values()) clearTimeout(e);
        }
      });
    }
    function LTe({
      gitRoot: e,
      gitRootToHead: a
    }) {
      return null === e ? {
        info: {
          case: "noRepoFound",
          value: !0
        }
      } : {
        info: {
          case: "gitInfo",
          value: {
            gitRoot: e,
            branch: a.get(e)?.branch ?? "",
            commitHash: a.get(e)?.commitHash ?? ""
          }
        }
      };
    }
    const xTe = "object" == typeof performance && performance && "function" == typeof performance.now ? performance : Date,
      GTe = new Set(),
      BTe = "object" == typeof process && process ? process : {},
      qTe = (e, a, n, t) => {
        "function" == typeof BTe.emitWarning ? BTe.emitWarning(e, a, n, t) : console.error(`[${n}] ${a}: ${e}`);
      };
    let VTe = globalThis.AbortController,
      WTe = globalThis.AbortSignal;
    if (void 0 === VTe) {
      WTe = class {
        onabort;
        _onabort = [];
        reason;
        aborted = !1;
        addEventListener(e, a) {
          this._onabort.push(a);
        }
      }, VTe = class {
        constructor() {
          a();
        }
        signal = new WTe();
        abort(e) {
          if (!this.signal.aborted) {
            this.signal.reason = e, this.signal.aborted = !0;
            for (const a of this.signal._onabort) a(e);
            this.signal.onabort?.(e);
          }
        }
      };
      let e = "1" !== BTe.env?.LRU_CACHE_IGNORE_AC_WARNING;
      const a = () => {
        e && (e = !1, qTe("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", a));
      };
    }
    Symbol("type");
    const HTe = e => e && e === Math.floor(e) && e > 0 && isFinite(e),
      $Te = e => HTe(e) ? e <= Math.pow(2, 8) ? Uint8Array : e <= Math.pow(2, 16) ? Uint16Array : e <= Math.pow(2, 32) ? Uint32Array : e <= Number.MAX_SAFE_INTEGER ? KTe : null : null;
    class KTe extends Array {
      constructor(e) {
        super(e), this.fill(0);
      }
    }
    class jTe {
      heap;
      length;
      static #e = !1;
      static create(e) {
        const a = $Te(e);
        if (!a) return [];
        jTe.#e = !0;
        const n = new jTe(e, a);
        return jTe.#e = !1, n;
      }
      constructor(e, a) {
        if (!jTe.#e) throw new TypeError("instantiate Stack using Stack.create(n)");
        this.heap = new a(e), this.length = 0;
      }
      push(e) {
        this.heap[this.length++] = e;
      }
      pop() {
        return this.heap[--this.length];
      }
    }