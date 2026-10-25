class pTe {
      constructor(e, a, n, t, s, o, r, i, m, d, l, p, c) {
        this.repoInfo = e, this.merkleClient = a, this.initialSync = n, this.clientRepositoryInfo = t, this.repoClient = s, this.context = o, this.currentIndexingJobs = r, this.statusMap = i, this.globalStatus = m, this.indexingConfig = d, this.indexingIntent = l, this.indexingStatusStateTracker = p, this.indexingStatusNotifier = c, this.handshakeStartTime = null, this.syncMerkleStartTimes = new Map(), this.syncDeletesStartTimes = new Map(), this.stickySynced = !1, this.abortController = new AbortController(), this.abortController.signal.addEventListener("abort", () => {
          Ln.info("Aborting indexing job.");
        });
        const u = this.indexingStatusStateTracker.get(this.repoInfo);
        u && (Ln.info("Setting global status from status tracker:", u.globalStatus.case), this.globalStatus.set(u.globalStatus), "synced" === u.globalStatus.case && (this.stickySynced = !0)), this.result = this.startIndexingRepository(), this.highLevelDescriptionJob = new Oue(this.merkleClient, this.context, this.repoInfo);
      }
      async setGlobalStatus(e) {
        que(e, this.globalStatus, this.indexingStatusStateTracker, this.repoInfo);
      }
      dispose() {
        Ln.info("multiCodebaseIndexingJob dispose"), this.abortController.abort();
      }
      getQueryOnlyRepoInfo() {
        return this.queryOnlyRepoInfo;
      }
      async startFastRemoteSync({
        codebases: e,
        status: a
      }, n) {
        if (Ln.info("Starting fast remote sync."), this.abortController.signal.aborted) return Nue(!1);
        for (const e of this.currentIndexingJobs.values()) e.reset();
        const t = await this.merkleClient.getNumEmbeddableFiles(),
          s = this.globalStatus.get();
        if ("synced" === s.case ? this.setGlobalStatus({
          case: "synced",
          numFiles: t
        }) : "indexing-setup" === s.case && this.setGlobalStatus({
          case: "indexing-setup",
          numFiles: t
        }), this.abortController.signal.aborted) return Nue(!1);
        for (const e of this.currentIndexingJobs.values()) e.setTotalNumEmbeddableFiles(t);
        if (Ln.info("Total num embeddable files: " + t), t > this.indexingConfig.absoluteMaxNumberFiles) return Ln.error("Too many files to upload."), this.setGlobalStatus({
          case: "error",
          error: "Too many files to upload."
        }), Cue("Too many files to upload.");
        const o = await this.merkleClient.getSubtreeHash(".");
        if (this.abortController.signal.aborted) return Nue(!1);
        Ln.info("Root hash: " + o);
        switch (a) {
          case hp.FAILURE:
            return Cue("Handshake failed.");
          case hp.UNSPECIFIED:
            return Cue("Handshake failed. REPORT THIS TO DATADOG PLEASE!");
        }
        const r = [];
        for (const a of e) {
          let e = tTe(this.currentIndexingJobs, a.codebaseId, () => new Fue(a.codebaseId, this.indexingStatusNotifier));
          const s = tTe(this.statusMap, a.codebaseId, () => new Gue(this.indexingStatusNotifier));
          r.push(this.startCodebaseFastRemoteSync(a, e, s, "onlyCallThisFromStartFastRemoteSync", n, t));
        }
        for (const a of this.currentIndexingJobs.keys()) void 0 === e.find(e => e.codebaseId === a) && this.currentIndexingJobs.delete(a);
        for (const a of this.statusMap.keys()) void 0 === e.find(e => e.codebaseId === a) && this.statusMap.delete(a);
        try {
          const a = await Promise.all(r);
          if (this.abortController.signal.aborted) return Nue(!1);
          let s = a.reduce((e, a) => a.isErr() ? a : e, a[0]);
          s.isErr() ? this.setGlobalStatus({
            case: "error",
            error: s.err
          }) : this.setGlobalStatus({
            case: "synced",
            numFiles: t
          });
          const o = this.repoInfo.pathEncryptionKeySHA256Hash;
          await this.repoClient.fastRepoSyncComplete({
            codebases: e.map((e, t) => {
              const s = a[t],
                r = e.status !== gp.UP_TO_DATE,
                i = s.ok() ? s.v : {
                  failedUploadCount: 0,
                  failedDeleteCount: 0,
                  totalUploadCount: 0,
                  totalDeleteCount: 0,
                  failedSubtreeCount: 0,
                  totalSubtreeCount: 0,
                  hitIterationLimit: !1
                },
                m = i.failedUploadCount > 0 || i.failedDeleteCount > 0 || i.failedSubtreeCount > 0 || i.hitIterationLimit;
              return Ln.info("Finishing sync (hasUpdates: " + r + ", isErr: " + s.isErr() + (m ? ", failedUploads: " + i.failedUploadCount + "/" + i.totalUploadCount + ", failedDeletes: " + i.failedDeleteCount + "/" + i.totalDeleteCount + ", failedSubtrees: " + i.failedSubtreeCount + "/" + i.totalSubtreeCount + ", hitIterationLimit: " + i.hitIterationLimit : "") + ")"), {
                codebaseId: e.codebaseId,
                status: s.isErr() ? vp.FAILURE : vp.SUCCESS,
                similarityMetricType: r ? Ql.SIMHASH : Ql.UNSPECIFIED,
                similarityMetric: r ? Array.from(n) : [],
                pathKeyHash: o,
                pathKeyHashType: Zl.SHA256,
                failedUploadCount: i.failedUploadCount,
                failedDeleteCount: i.failedDeleteCount,
                totalUploadCount: i.totalUploadCount,
                totalDeleteCount: i.totalDeleteCount,
                failedSubtreeCount: i.failedSubtreeCount,
                totalSubtreeCount: i.totalSubtreeCount,
                hitIterationLimit: i.hitIterationLimit
              };
            })
          }, this.abortController.signal);
        } catch (e) {
          throw Ln.error("Error in startFastRemoteSync", e), this.setGlobalStatus({
            case: "error",
            error: e.toString()
          }), e;
        }
        return Nue(!0);
      }
      async startCodebaseFastRemoteSync(e, a, n, t, s, o) {
        const r = {
            failedUploadCount: 0,
            failedDeleteCount: 0,
            totalUploadCount: 0,
            totalDeleteCount: 0,
            failedSubtreeCount: 0,
            totalSubtreeCount: 0,
            hitIterationLimit: !1
          },
          i = new TTe(this.abortController, e.codebaseId, this.repoInfo, this.clientRepositoryInfo, this.repoClient, a, n, this.indexingConfig, this.merkleClient, this.globalStatus, a => {
            null !== a ? this.syncMerkleStartTimes.set(e.codebaseId, a) : this.syncMerkleStartTimes.delete(e.codebaseId);
          }, a => {
            null !== a ? this.syncDeletesStartTimes.set(e.codebaseId, a) : this.syncDeletesStartTimes.delete(e.codebaseId);
          });
        switch (e.status) {
          case gp.EMPTY:
            {
              this.setGlobalStatus({
                case: "indexing-setup",
                numFiles: o
              });
              let e = await i.startRepoUpload(t);
              return this.abortController.signal.aborted ? Nue(r) : e.isErr() ? Cue(e.error()) : Nue(e.v);
            }
          case gp.OUT_OF_SYNC:
            {
              Ln.info("In the out of sync case."), this.stickySynced || this.setGlobalStatus({
                case: "indexing-setup",
                numFiles: o
              });
              let e = await i.startSync(t);
              return this.abortController.signal.aborted ? Nue(r) : e.isErr() ? Cue(e.error()) : Nue(e.v);
            }
          case gp.UP_TO_DATE:
            return Nue(r);
          case gp.UNSPECIFIED:
            return Cue("Handshake failed. REPORT THIS TO DATADOG PLEASE!");
          default:
            return Cue("Unhandled case: " + e.status + " asd " + gp.OUT_OF_SYNC);
        }
      }
      async getServerStatus() {
        this.handshakeStartTime = Date.now();
        try {
          Ln.info("Doing a startup handshake."), Ln.debug("Repository info: " + JSON.stringify(this.repoInfo));
          const e = await (async () => {
              try {
                if (!this.context.storageUri) return;
                await aa.workspace.fs.createDirectory(this.context.storageUri);
                const e = aa.Uri.joinPath(this.context.storageUri, "embeddable_files.txt");
                let a = !0;
                try {
                  await aa.workspace.fs.stat(e);
                } catch {
                  a = !1;
                }
                return (!a || !this.indexingConfig.incremental || this.initialSync) && (await aa.workspace.fs.writeFile(e, new Uint8Array())), e.fsPath;
              } catch (e) {
                return void Ln.error("Failed to prepare embeddable_files.txt: " + (e instanceof Error ? e.message : "unknown error"));
              }
            })(),
            a = await this.constructMerkleTree(e);
          if (!a.ok()) return Cue(a.error());
          this.highLevelDescriptionJob.compute();
          const n = await this.merkleClient.getSubtreeHash(".");
          Ln.info("Doing the initial handshake with hash: " + n);
          const t = await this.merkleClient.getNumEmbeddableFiles(),
            s = this.globalStatus.get();
          "synced" === s.case ? this.setGlobalStatus({
            case: "synced",
            numFiles: t
          }) : "indexing-setup" === s.case && this.setGlobalStatus({
            case: "indexing-setup",
            numFiles: t
          });
          const o = await this.merkleClient.getSimhash();
          Ln.info("Computed simhash vector of length: " + o.length);
          const r = this.repoInfo.pathEncryptionKeySHA256Hash;
          Ln.info("Path key hash: " + r);
          const i = await lTe(this.repoInfo.workspaceUris);
          let m, d;
          try {
            m = await this.repoClient.handshakeWithRetry({
              repository: {
                ...this.repoInfo.export(),
                isLocal: !0,
                numFiles: t,
                isTracked: !1,
                remoteNames: i.remoteNames,
                remoteUrls: i.remoteUrls,
                workspaceUri: rTe(this.repoInfo.workspaceUris, this.repoInfo.pathEncryptionScheme)
              },
              rootHash: n,
              similarityMetricType: Ql.SIMHASH,
              similarityMetric: Array.from(o),
              pathKeyHash: r,
              pathKeyHashType: Zl.SHA256,
              doCopy: !0,
              returnAfterBackgroundCopyStarted: !1,
              pathKey: !1 === aa.cursor.getPrivacyMode() ? this.repoInfo.pathEncryptionKey : "",
              localCodebaseRootInfo: void 0
            }, this.abortController.signal, async () => {
              const e = await this.merkleClient.getTreeStructure();
              if (e) {
                const a = await async function (e, a) {
                  const n = [{
                      node: e,
                      visited: !1
                    }],
                    t = new Map();
                  let s = 0,
                    o = performance.now();
                  for (; n.length > 0;) {
                    const e = n.pop();
                    if (void 0 === e) break;
                    if (!e.visited) {
                      n.push({
                        node: e.node,
                        visited: !0
                      });
                      const a = e.node.children ?? [];
                      for (const e of a) n.push({
                        node: e,
                        visited: !1
                      }), s++, (s >= 400 || performance.now() - o >= 10) && (await oTe(), s = 0, o = performance.now());
                      continue;
                    }
                    const r = e.node.children ?? [],
                      i = [];
                    for (const e of r) {
                      const a = t.get(e);
                      if (void 0 === a) throw new Error("Missing converted child while constructing local codebase root info");
                      i.push(a);
                    }
                    t.set(e.node, {
                      encryptedRelativePath: Yue(e.node.unencryptedRelativePath, a),
                      hash: e.node.hash,
                      children: i
                    }), s++, (s >= 400 || performance.now() - o >= 10) && (await oTe(), s = 0, o = performance.now());
                  }
                  const r = t.get(e);
                  if (void 0 === r) throw new Error("Failed to convert local codebase root info");
                  return r;
                }(e, this.repoInfo.pathEncryptionScheme);
                return a.separator = Ile.sep, a;
              }
            }, e => {
              e && (this.queryOnlyRepoInfo = e);
            }, this.indexingConfig);
          } catch (e) {
            d = e;
          }
          if (this.abortController.signal.aborted) return Cue("Aborted");
          if (void 0 === m) return Ln.error("Handshake failed:"), Ln.error(d), Cue("Handshake failed.");
          const l = new kp({
            ...m,
            codebases: m.codebases?.map(e => ({
              codebaseId: e.codebaseId,
              status: e.status
            }))
          });
          return Ln.info("Handshake result:", JSON.stringify(l)), Nue({
            response: m,
            simhash: o
          });
        } finally {
          this.handshakeStartTime = null;
        }
      }
      async startIndexingRepository() {
        if (Object.values(this.repoInfo.workspaceUris).some(e => e.fsPath === Cle.homedir())) return Ln.error("We currently do not allow indexing the home directory."), void this.setGlobalStatus({
          case: "error",
          error: "We currently do not allow indexing the home directory. Please open a specific workspace in the home directory."
        });
        this.stickySynced || this.setGlobalStatus({
          case: "indexing-setup"
        });
        const e = await this.getServerStatus();
        if (this.stickySynced = !1, e.ok()) {
          if (!this.abortController.signal.aborted) {
            Ln.debug("Starting to send up the repository.");
            try {
              const a = await this.startFastRemoteSync(e.v.response, e.v.simhash);
              if (this.abortController.signal.aborted) return;
              if (a.isErr()) return void (!1 === this.abortController.signal.aborted ? (this.setGlobalStatus({
                case: "error",
                error: a.error().toString()
              }), Ln.error(a.error())) : Ln.debug("Aborted", a.error()));
            } catch (e) {
              return void (!1 === this.abortController.signal.aborted ? Ln.error(e) : Ln.debug("Aborted", e));
            }
            if (!this.abortController.signal.aborted) {
              for (const e of this.currentIndexingJobs.values()) e.reset();
              Ln.info("Finished indexing repository.");
            }
          }
        } else !1 === this.abortController.signal.aborted ? (this.setGlobalStatus({
          case: "error",
          error: e.error().toString()
        }), Ln.error(e.error())) : Ln.debug("Aborted", e.error());
      }
      async constructMerkleTree(e) {
        try {
          Ln.debug("Computing merkle tree.");
          let a = performance.now();
          if (this.abortController.signal.aborted) return Cue("Aborted");
          const n = aa.workspace.getConfiguration().get("cursor.general.globalCursorIgnoreList", []),
            t = n.length > 0 ? n.join("\n") : void 0,
            s = await aa.cursor.adminBlocklistPath(),
            o = await aa.cursor.adminUnifiedJsonBlocklistPath(),
            r = (0, jce.existsSync)(s),
            i = (0, jce.existsSync)(o);
          let m = 0,
            d = 0;
          try {
            if (i) {
              const e = JSON.parse(await (0, Nle.readFile)(o, "utf8"));
              if (Array.isArray(e)) {
                const a = e;
                m = a.filter(e => "ALLOW" !== e.type).length, d = a.filter(e => "ALLOW" === e.type).length;
              }
            }
          } catch {
            m = 0, d = 0;
          }
          const l = {
            legacy_blocklist_present: String(r),
            unified_repo_list_present: String(i),
            global_ignore_present: String(void 0 !== t),
            incremental: String(!0 === this.indexingConfig.incremental),
            is_multi_root: String(this.repoInfo.isMultiRoot)
          };
          aa.cursor.metricsIncrement({
            stat: "cursor_admin_repo_list.indexing_merkle_build",
            value: 1,
            tags: l
          }), aa.cursor.metricsDistribution({
            stat: "cursor_admin_repo_list.indexing_unified_block_repo_count",
            value: m,
            tags: l
          }), aa.cursor.metricsDistribution({
            stat: "cursor_admin_repo_list.indexing_unified_allow_repo_count",
            value: d,
            tags: l
          }), await this.merkleClient.build(this.indexingConfig.incremental, {
            maxNumFiles: this.indexingConfig.absoluteMaxNumberFiles,
            blocklistPath: r ? s : void 0,
            unifiedJsonBlocklistPath: i ? o : void 0,
            globalCursorIgnorePatterns: t,
            logFilePath: e
          }), Ln.info(`Finished computing merkle tree in ${performance.now() - a} ms.`);
          const p = await this.merkleClient.getNumEmbeddableFiles();
          if (aa.cursor.metricsDistribution({
            stat: "cursor_admin_repo_list.indexing_embeddable_file_count",
            value: p,
            tags: l
          }), this.indexingIntent === bue.FallBackToDefault && p > this.indexingConfig.autoIndexingMaxNumFiles) return this.abortController.abort(), this.setGlobalStatus({
            case: "not-auto-indexing",
            numFiles: p
          }), Cue(`Not automatically indexing because folder has ${p} files.`);
        } catch (e) {
          return Cue(e);
        }
        return Nue(!0);
      }
    }
    pTe.HANDSHAKE_TIMEOUT_MS = 18e5, pTe.SYNC_MERKLE_TIMEOUT_MS = 18e5, pTe.SYNC_DELETES_TIMEOUT_MS = 18e4;
    class cTe {
      constructor(e, a, n, t, s, r, i, m, d, l) {
        if (this.repoInfo = e, this.repoClient = a, this.indexingConfig = n, this.indexingIntent = t, this.context = s, this.currentIndexingJobsMap = r, this.statusMap = i, this.globalStatus = m, this.indexingStatusStateTracker = d, this.indexingStatusNotifier = l, this._disposables = [], this.initialSync = !0, this.isDisposed = !1, Ln.info(`Starting RepoIndexWatcher for repo: ${this.repoInfo.repoName}, owner: ${this.repoInfo.repoOwner}`), this.clientRepositoryInfo = {
          orthogonalTransformSeed: this.repoInfo.orthogonalTransformSeed
        }, this.repoInfo.isMultiRoot) {
          const e = {};
          for (const [a, n] of Object.entries(this.repoInfo.workspaceUris)) e[a] = n.fsPath;
          this.merkleClient = new o.MerkleClient(e);
        } else this.merkleClient = new o.MerkleClient({
          "": Object.values(this.repoInfo.workspaceUris)[0].fsPath
        });
        if (this._disposables.push(this.merkleClient), Ln.debug("Constructing repo index watch."), void 0 === n.incremental) {
          const e = aa.workspace.getConfiguration();
          n.incremental = e.get("cursor.indexer.incremental", s.isDevelopment);
        }
        if (n.incremental) {
          const e = aa.workspace.createFileSystemWatcher("**");
          this._disposables.push(e.onDidChange(e => {
            Ln.debug("File changed: " + e.fsPath), this.merkleClient.onDidChange(e.fsPath);
          })), this._disposables.push(e.onDidCreate(e => {
            Ln.debug("File created: " + e.fsPath), this.merkleClient.onDidCreate(e.fsPath);
          })), this._disposables.push(e.onDidDelete(e => {
            Ln.debug("File deleted: " + e.fsPath), this.merkleClient.onDidDelete(e.fsPath);
          })), this._disposables.push(e);
        }
        const p = 1e3 * Math.max(this.indexingConfig.indexingPeriodSeconds, 60),
          c = setInterval(() => {
            this.doUpdate();
          }, p);
        this._disposables.push(new aa.Disposable(() => {
          clearInterval(c);
        })), this.doUpdate(), this.initialSync = !1;
      }
      getQueryOnlyRepoInfo() {
        return this.currentIndexingJob?.getQueryOnlyRepoInfo();
      }
      async setGlobalStatus(e) {
        que(e, this.globalStatus, this.indexingStatusStateTracker, this.repoInfo);
      }
      async doUpdate() {
        try {
          if (this.isDisposed) return;
          if (void 0 !== this.currentIndexingJob) {
            const e = 6e4,
              a = Array.from(this.currentIndexingJobsMap.values()).some(a => a.getJobs().some(a => Date.now() - a.startTime < e)),
              n = this.currentIndexingJob.handshakeStartTime,
              t = null !== n && Date.now() - n < pTe.HANDSHAKE_TIMEOUT_MS,
              s = this.currentIndexingJob.syncMerkleStartTimes,
              o = Date.now(),
              r = Array.from(s.values()).some(e => o - e < pTe.SYNC_MERKLE_TIMEOUT_MS),
              i = this.currentIndexingJob.syncDeletesStartTimes,
              m = Array.from(i.values()).some(e => o - e < pTe.SYNC_DELETES_TIMEOUT_MS);
            if (a || t || r || m) {
              const e = t ? "handshake in progress" : r ? "sync merkle subtree in progress" : m ? "sync deletes in progress" : "recent jobs still running";
              return void Ln.info(`Skipping new indexing job: ${e}`);
            }
            this.currentIndexingJob.dispose();
          }
          this.currentIndexingJob = new pTe(this.repoInfo, this.merkleClient, this.initialSync, this.clientRepositoryInfo, this.repoClient, this.context, this.currentIndexingJobsMap, this.statusMap, this.globalStatus, this.indexingConfig, this.indexingIntent, this.indexingStatusStateTracker, this.indexingStatusNotifier), this.currentIndexingJob.result.then(() => {
            Ln.info("Indexing job successfully done or aborted.");
          }).catch(e => {
            let a = e ? e.toString() : "Unknown error";
            Ln.error("Indexing job failed.", e), this.setGlobalStatus({
              case: "error",
              error: `Unknown error: ${a}`
            });
          });
        } catch (e) {
          let a = e ? e.toString() : "Unknown error";
          Ln.error("Unhandled error in doUpdate", e), this.setGlobalStatus({
            case: "error",
            error: `Unknown error: ${a}`
          });
        }
      }
      dispose() {
        Ln.debug("Disposing repo index watch."), this.currentIndexingJob?.dispose(), this.isDisposed = !0;
        for (const e of this._disposables) e.dispose();
        this._disposables = [];
      }
    }