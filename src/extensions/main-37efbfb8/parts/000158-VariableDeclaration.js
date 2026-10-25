const Z_e = ws.makeEnum("aiserver.v1.CodebaseKind", [{
        no: 0,
        name: "CODEBASE_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 10,
        name: "CODEBASE_KIND_WORKSPACE_ROOT",
        localName: "WORKSPACE_ROOT"
      }, {
        no: 11,
        name: "CODEBASE_KIND_HOME_DIRECTORY",
        localName: "HOME_DIRECTORY"
      }, {
        no: 6,
        name: "CODEBASE_KIND_DOT_CURSOR",
        localName: "DOT_CURSOR"
      }, {
        no: 7,
        name: "CODEBASE_KIND_DOT_CLAUDE",
        localName: "DOT_CLAUDE"
      }, {
        no: 8,
        name: "CODEBASE_KIND_DOT_CODEX",
        localName: "DOT_CODEX"
      }, {
        no: 9,
        name: "CODEBASE_KIND_DOT_AGENTS",
        localName: "DOT_AGENTS"
      }, {
        no: 1,
        name: "CODEBASE_KIND_GIT_MAIN_WORKTREE_ROOT",
        localName: "GIT_MAIN_WORKTREE_ROOT"
      }, {
        no: 3,
        name: "CODEBASE_KIND_GIT_LINKED_WORKTREE_ROOT",
        localName: "GIT_LINKED_WORKTREE_ROOT"
      }, {
        no: 5,
        name: "CODEBASE_KIND_PLAIN_DIRECTORY",
        localName: "PLAIN_DIRECTORY"
      }, {
        no: 2,
        name: "CODEBASE_KIND_GIT_MAIN_WORKTREE_SUBDIRECTORY",
        localName: "GIT_MAIN_WORKTREE_SUBDIRECTORY"
      }, {
        no: 4,
        name: "CODEBASE_KIND_GIT_LINKED_WORKTREE_SUBDIRECTORY",
        localName: "GIT_LINKED_WORKTREE_SUBDIRECTORY"
      }]),
      ege = ws.makeEnum("aiserver.v1.CodebaseEnvironment", [{
        no: 0,
        name: "CODEBASE_ENVIRONMENT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CODEBASE_ENVIRONMENT_USER_MACHINE",
        localName: "USER_MACHINE"
      }, {
        no: 2,
        name: "CODEBASE_ENVIRONMENT_CURSOR_CLOUD",
        localName: "CURSOR_CLOUD"
      }, {
        no: 3,
        name: "CODEBASE_ENVIRONMENT_SAND_BOX",
        localName: "SAND_BOX"
      }]),
      age = ws.makeEnum("aiserver.v1.CodebaseSnapshotReason", [{
        no: 0,
        name: "CODEBASE_SNAPSHOT_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CODEBASE_SNAPSHOT_REASON_MANUAL",
        localName: "MANUAL"
      }, {
        no: 2,
        name: "CODEBASE_SNAPSHOT_REASON_AGENT_REQUEST_START",
        localName: "AGENT_REQUEST_START"
      }, {
        no: 3,
        name: "CODEBASE_SNAPSHOT_REASON_AGENT_REQUEST_END",
        localName: "AGENT_REQUEST_END"
      }]),
      nge = ws.makeMessageType("aiserver.v1.RegisterCodebaseRequest", () => [{
        no: 1,
        name: "codebase_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "kind",
        kind: "enum",
        T: ws.getEnumType(Z_e)
      }, {
        no: 4,
        name: "environment",
        kind: "enum",
        T: ws.getEnumType(ege),
        opt: !0
      }]),
      tge = ws.makeMessageType("aiserver.v1.RegisterCodebaseResponse", []),
      sge = ws.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotRequest", () => [{
        no: 1,
        name: "codebase_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "commit_hash",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "tree_hash",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "reason",
        kind: "enum",
        T: ws.getEnumType(age)
      }]),
      oge = ws.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotResponse", []),
      rge = ws.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusRequest", () => [{
        no: 1,
        name: "codebase_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "commit_hash",
        kind: "scalar",
        T: 9
      }]),
      ige = ws.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse", () => [{
        no: 1,
        name: "pending",
        kind: "message",
        T: mge,
        oneof: "status"
      }, {
        no: 2,
        name: "verified",
        kind: "message",
        T: dge,
        oneof: "status"
      }, {
        no: 3,
        name: "incomplete",
        kind: "message",
        T: lge,
        oneof: "status"
      }]),
      mge = ws.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Pending", [], {
        localName: "GetCodebaseSnapshotStatusResponse_Pending"
      }),
      dge = ws.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Verified", [], {
        localName: "GetCodebaseSnapshotStatusResponse_Verified"
      }),
      lge = ws.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Incomplete", [], {
        localName: "GetCodebaseSnapshotStatusResponse_Incomplete"
      }),
      pge = ws.makeMessageType("aiserver.v1.PackfileMetadata", () => [{
        no: 1,
        name: "pack_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content_sha256",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "size_bytes",
        kind: "scalar",
        T: 4
      }]),
      cge = ws.makeMessageType("aiserver.v1.PackfileUploadMethod", () => [{
        no: 1,
        name: "direct_chunked_upload",
        kind: "message",
        T: uge,
        oneof: "method"
      }]),
      uge = ws.makeMessageType("aiserver.v1.PackfileUploadMethod.DirectChunkedUpload", () => [{
        no: 1,
        name: "chunk_size_bytes",
        kind: "scalar",
        T: 4
      }], {
        localName: "PackfileUploadMethod_DirectChunkedUpload"
      }),
      Tge = ws.makeMessageType("aiserver.v1.CreatePackfileUploadRequest", () => [{
        no: 1,
        name: "codebase_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "packfile",
        kind: "message",
        T: pge
      }]),
      _ge = ws.makeMessageType("aiserver.v1.CreatePackfileUploadResponse", () => [{
        no: 1,
        name: "upload_required",
        kind: "message",
        T: gge,
        oneof: "result"
      }, {
        no: 2,
        name: "already_uploaded",
        kind: "message",
        T: kge,
        oneof: "result"
      }]),
      gge = ws.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.UploadRequired", () => [{
        no: 1,
        name: "upload_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "method",
        kind: "message",
        T: cge
      }], {
        localName: "CreatePackfileUploadResponse_UploadRequired"
      }),
      kge = ws.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.AlreadyUploaded", [], {
        localName: "CreatePackfileUploadResponse_AlreadyUploaded"
      }),
      hge = ws.makeMessageType("aiserver.v1.PackfileUploadCompletion", () => [{
        no: 1,
        name: "direct_chunked_upload",
        kind: "message",
        T: fge,
        oneof: "completion"
      }]),
      fge = ws.makeMessageType("aiserver.v1.PackfileUploadCompletion.DirectChunkedUpload", [], {
        localName: "PackfileUploadCompletion_DirectChunkedUpload"
      }),
      vge = ws.makeMessageType("aiserver.v1.CompletePackfileUploadRequest", () => [{
        no: 1,
        name: "codebase_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "upload_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "completion",
        kind: "message",
        T: hge
      }]),
      Ege = ws.makeMessageType("aiserver.v1.CompletePackfileUploadResponse", []),
      yge = ws.makeMessageType("aiserver.v1.UploadPackfileChunkRequest", () => [{
        no: 1,
        name: "codebase_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "upload_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "chunk_index",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "data",
        kind: "scalar",
        T: 12
      }]),
      Sge = ws.makeMessageType("aiserver.v1.UploadPackfileChunkResponse", []),
      Rge = {
        typeName: "aiserver.v1.CodebaseSnapshotService",
        methods: {
          registerCodebase: {
            name: "RegisterCodebase",
            I: nge,
            O: tge,
            kind: Os.Unary
          },
          registerCodebaseSnapshot: {
            name: "RegisterCodebaseSnapshot",
            I: sge,
            O: oge,
            kind: Os.Unary
          },
          getCodebaseSnapshotStatus: {
            name: "GetCodebaseSnapshotStatus",
            I: rge,
            O: ige,
            kind: Os.Unary
          },
          createPackfileUpload: {
            name: "CreatePackfileUpload",
            I: Tge,
            O: _ge,
            kind: Os.Unary
          },
          completePackfileUpload: {
            name: "CompletePackfileUpload",
            I: vge,
            O: Ege,
            kind: Os.Unary
          },
          uploadPackfileChunk: {
            name: "UploadPackfileChunk",
            I: yge,
            O: Sge,
            kind: Os.Unary
          }
        }
      };
    class Nge {
      constructor({
        service: e,
        context: a,
        authToken: n
      }) {
        this.disposables = [], this.serverKeepAliveDisabled = !1, this.isDisposed = !1, this.service = e, this.context = a, this.authToken = n, this.disposables.push(aa.cursor.onDidChangeCursorCreds(e => {
          this.cursorCreds = e, this.client = void 0;
        }), aa.workspace.onDidChangeConfiguration(e => {
          e.affectsConfiguration(Rme) && (this.client = void 0, this.destroyKeepAliveAgent());
        }), Cme(e => {
          this.serverKeepAliveDisabled = e, this.client = void 0, this.destroyKeepAliveAgent();
        }));
      }
      async get() {
        if (this.isDisposed) throw new Error("Cannot use a disposed CodebaseConnectClient");
        if (void 0 === this.client) {
          const e = await this.waitForCredentials();
          if (this.isDisposed) throw new Error("Client disposed while waiting for credentials");
          this.client = Yn(this.service, this.createTransport(e.backendUrl));
        }
        return this.client;
      }
      async waitForCredentials() {
        const e = Date.now();
        for (; void 0 === this.cursorCreds;) {
          if (this.isDisposed) throw new Error("Client disposed while waiting for credentials");
          try {
            this.cursorCreds = aa.cursor.getCursorCreds();
          } catch {}
          if (void 0 !== this.cursorCreds) return this.cursorCreds;
          if (Date.now() - e > 3e4) throw new Error("Timeout waiting for authentication credentials");
          await new Promise(e => setTimeout(e, 200));
        }
        return this.cursorCreds;
      }
      createTransport(e) {
        const a = this.context.isDevelopment && function (e) {
            try {
              const a = new URL(e).hostname;
              return "localhost" === a || a.endsWith(".localhost") || "lclhst.build" === a || a.endsWith(".lclhst.build");
            } catch {
              return !1;
            }
          }(e) ? {
            rejectUnauthorized: !1,
            ALPNProtocols: ["http/1.1"]
          } : {},
          n = this.getKeepAliveAgent(e);
        return Fn({
          httpVersion: "1.1",
          baseUrl: e,
          useBinaryFormat: !0,
          defaultTimeoutMs: 6e4,
          interceptors: [e => async a => (a.header.set("Authorization", `Bearer ${this.authToken.get()}`), await e(a)), e => async a => (aa.cursor.getAllRequestHeadersExceptAccessToken({
            req: a,
            backupRequestId: (0, Zre.randomUUID)()
          }), await e(a))],
          sendCompression: fa,
          acceptCompression: [fa],
          nodeOptions: {
            ...a,
            ...(n ? {
              agent: n
            } : {})
          }
        });
      }
      getKeepAliveAgent(e) {
        return void 0 !== this.keepAliveAgent && this.keepAliveAgentBaseUrl === e || (this.keepAliveAgent = Ime(e, this.serverKeepAliveDisabled), this.keepAliveAgentBaseUrl = e), this.keepAliveAgent;
      }
      destroyKeepAliveAgent() {
        this.keepAliveAgent?.destroy(), this.keepAliveAgent = void 0, this.keepAliveAgentBaseUrl = void 0;
      }
      dispose() {
        this.isDisposed = !0;
        for (const e of this.disposables) e.dispose();
        this.destroyKeepAliveAgent();
      }
    }
    class Cge {
      constructor(e, a) {
        this.client = new Nge({
          service: Rge,
          context: e,
          authToken: a
        });
      }
      async registerCodebase(e) {
        const {
            codebaseUuid: a,
            path: n,
            kind: t,
            environment: s
          } = e,
          o = await this.client.get(),
          r = {
            codebaseUuid: a,
            path: n,
            kind: t,
            ...(void 0 === s ? {} : {
              environment: s
            })
          };
        try {
          return await o.registerCodebase(r, {
            timeoutMs: 3e4
          }), Vn.info(`Registered codebase ${a} at ${n}`), {
            type: "success"
          };
        } catch (e) {
          if (e instanceof oa && e.code === na.AlreadyExists) return Vn.info(`Codebase ${a} already registered at ${n} (conflict)`), {
            type: "alreadyExists"
          };
          throw e;
        }
      }
      async createPackfileUpload(e, a) {
        const n = await this.client.get(),
          t = {
            codebaseUuid: e,
            packfile: a
          };
        try {
          const e = await n.createPackfileUpload(t, {
            timeoutMs: 3e4
          });
          return this.parseCreateUploadResponse(e);
        } catch (e) {
          if (e instanceof oa) switch (e.code) {
            case na.AlreadyExists:
              return {
                type: "conflict"
              };
            case na.FailedPrecondition:
              return {
                type: "failedPrecondition",
                message: e.rawMessage
              };
            case na.PermissionDenied:
              return {
                type: "permissionDenied"
              };
            case na.ResourceExhausted:
              return {
                type: "rateLimited",
                retryAfterMs: Number(e.metadata.get("retryafterms")) || 0
              };
          }
          throw e;
        }
      }
      async uploadPackfileChunk(e, a, n, t) {
        const s = await this.client.get(),
          o = {
            codebaseUuid: e,
            uploadUuid: a,
            chunkIndex: n,
            data: t
          };
        try {
          return await s.uploadPackfileChunk(o, {
            timeoutMs: 6e5
          }), {
            type: "success"
          };
        } catch (e) {
          if (e instanceof oa) switch (e.code) {
            case na.NotFound:
              return {
                type: "notFound"
              };
            case na.FailedPrecondition:
              return {
                type: "failedPrecondition",
                message: e.rawMessage
              };
            case na.PermissionDenied:
              return {
                type: "permissionDenied"
              };
          }
          throw e;
        }
      }
      async completePackfileUpload(e, a, n) {
        const t = await this.client.get(),
          s = {
            codebaseUuid: e,
            uploadUuid: a,
            completion: n
          };
        try {
          return await t.completePackfileUpload(s, {
            timeoutMs: 6e4
          }), Vn.debug(`Completed packfile upload ${a}`), {
            type: "success"
          };
        } catch (e) {
          if (e instanceof oa) switch (e.code) {
            case na.NotFound:
              return {
                type: "notFound"
              };
            case na.FailedPrecondition:
              return {
                type: "failedPrecondition",
                message: e.rawMessage
              };
            case na.PermissionDenied:
              return {
                type: "permissionDenied"
              };
          }
          throw e;
        }
      }
      parseCreateUploadResponse(e) {
        const a = e.result;
        switch (a.case) {
          case "alreadyUploaded":
            return {
              type: "alreadyUploaded"
            };
          case "uploadRequired":
            {
              const e = a.value,
                n = e.method;
              if (void 0 === n) throw new Error("CreatePackfileUploadResponse.uploadRequired missing method");
              switch (n.method.case) {
                case "directChunkedUpload":
                  return {
                    type: "directChunked",
                    uploadUuid: e.uploadUuid,
                    chunkSizeBytes: Number(n.method.value.chunkSizeBytes)
                  };
                case void 0:
                  throw new Error("CreatePackfileUploadResponse.uploadRequired.method has empty oneof");
                default:
                  n.method;
                  throw new Error(`Unknown upload method: ${n.method.case}`);
              }
            }
          case void 0:
            throw new Error("CreatePackfileUploadResponse has empty result oneof");
          default:
            throw new Error(`Unknown CreatePackfileUploadResponse result: ${a.case}`);
        }
      }
      dispose() {
        this.client.dispose();
      }
    }
    const Ige = Vn.scoped("CodebaseSnapshotManager"),
      bge = class e {
        constructor(a) {
          this.snapshotClient = a, this.isDisposed = !1, this.codebases = new Map(), this.pendingChanges = [], this.pendingChangeKeys = [], this.pendingChangePaths = new Set(), this.consecutiveFlushFailures = 0, this.droppedChangesSinceLastCommit = 0, this.flushInFlight = null, this.flushDebouncer = new W_e(e.FLUSH_DEBOUNCE_MS, () => {
            this.drainPendingChanges().catch(e => {
              const a = e instanceof Error ? e.message : String(e);
              Ige.error(`flushDebouncer: failed to drain pending changes: ${a}`);
            });
          });
        }
        async close() {
          this.isDisposed || (this.isDisposed = !0, this.flushDebouncer.dispose(), this.pendingChanges = [], this.pendingChangeKeys = [], this.pendingChangePaths.clear(), this.codebases.clear(), await this.snapshotClient.close());
        }
        async applyCodebaseSpecs(e, a) {
          if (this.isDisposed) return Ige.warn("applyCodebaseSpecs: manager disposed, skipping"), [];
          const n = await this.snapshotClient.applyCodebaseSpecs([...a]);
          if (this.isDisposed) return n.rejected;
          const t = n.tracked.map(a => {
            const {
              codebaseUuid: n,
              path: t,
              kind: s,
              environment: o
            } = a;
            if (s === kTe.UNSPECIFIED || !function (e) {
              return hTe.has(e);
            }(s)) throw new Error(`Tracked codebase has invalid kind: ${s}`);
            if (void 0 !== o && !function (e) {
              return ETe.has(e);
            }(o)) throw new Error(`Tracked codebase has invalid environment: ${o}`);
            return {
              codebaseUuid: n,
              authId: e,
              path: t,
              kind: s,
              ...(void 0 === o ? {} : {
                environment: o
              })
            };
          });
          this.codebases.clear();
          for (const e of t) this.codebases.set(e.codebaseUuid, e);
          return n.rejected;
        }
        getCodebases() {
          return this.codebases.values();
        }
        getCodebaseCount() {
          return this.codebases.size;
        }
        hasCodebase(e) {
          return this.codebases.has(e);
        }
        queueChange(a) {
          if (this.isDisposed) return;
          const n = this.getPendingChangeKey(a.path);
          if (this.pendingChangePaths.has(n)) return;
          this.pendingChanges.push(a), this.pendingChangeKeys.push(n), this.pendingChangePaths.add(n), this.enforceMaxPendingChanges();
          const t = this.pendingChanges.length >= e.FLUSH_THRESHOLD;
          this.flushDebouncer.notify(t);
        }
        async drainPendingChanges() {
          for (; null !== this.flushInFlight;) await this.flushInFlight;
          if (this.isDisposed || 0 === this.pendingChanges.length) return;
          const e = this.flushUntilDrained();
          this.flushInFlight = e;
          try {
            await e;
          } finally {
            this.flushInFlight = null;
          }
        }
        async flushUntilDrained() {
          const {
            MAX_FLUSH_RETRIES: a,
            FLUSH_RETRY_DELAY_MS: n
          } = e;
          for (; this.pendingChanges.length > 0 && !this.isDisposed;) {
            const e = this.pendingChanges;
            this.replacePendingChanges([]);
            const {
              sent: t,
              error: s
            } = await this.sendChangesInBatches(e);
            if (void 0 !== s) {
              this.consecutiveFlushFailures++;
              const o = e.slice(t);
              if (this.consecutiveFlushFailures >= a) {
                const e = this.consecutiveFlushFailures;
                this.droppedChangesSinceLastCommit += o.length, this.consecutiveFlushFailures = 0, Ige.error(`flushUntilDrained: Dropping ${o.length} changes after ${e} consecutive failures: ${s}`);
              } else this.replacePendingChanges(this.dedupeChangesByPath(o.concat(this.pendingChanges))), this.enforceMaxPendingChanges(), Ige.error(`flushUntilDrained: Failed to record batch of ${o.length} changes (attempt ${this.consecutiveFlushFailures}/${a}): ${s}`);
              this.pendingChanges.length > 0 && !this.isDisposed && (await new Promise(e => setTimeout(e, n)));
            }
          }
        }
        async sendChangesInBatches(a) {
          const {
            FLUSH_BATCH_SIZE: n
          } = e;
          for (let e = 0; e < a.length; e += n) {
            if (this.isDisposed) return {
              sent: e
            };
            const t = Math.min(e + n, a.length),
              s = 0 === e && t === a.length ? a : a.slice(e, t);
            try {
              this.snapshotClient.recordChanges(s), this.consecutiveFlushFailures = 0;
            } catch (a) {
              return {
                sent: e,
                error: a instanceof Error ? a.message : String(a)
              };
            }
            t < a.length && (await new Promise(e => setTimeout(e, 0)));
          }
          return {
            sent: a.length
          };
        }
        enforceMaxPendingChanges() {
          const {
              MAX_PENDING_CHANGES: a
            } = e,
            n = this.pendingChanges.length - a;
          if (n > 0) {
            const e = this.dropOldestPendingChanges(n);
            this.droppedChangesSinceLastCommit += e, Ige.warn(`enforceMaxPendingChanges: Dropped ${e} oldest changes (buffer exceeded ${a})`);
          }
        }
        dropOldestPendingChanges(e) {
          const a = Math.min(e, this.pendingChanges.length),
            n = this.pendingChangeKeys.splice(0, a);
          for (const e of n) this.pendingChangePaths.delete(e);
          return this.pendingChanges.splice(0, a), a;
        }
        replacePendingChanges(e) {
          const a = e.map(e => this.getPendingChangeKey(e.path));
          this.pendingChanges = e, this.pendingChangeKeys = a, this.pendingChangePaths = new Set(a);
        }
        dedupeChangesByPath(e) {
          const a = [],
            n = new Set();
          for (const t of e) {
            const e = this.getPendingChangeKey(t.path);
            n.has(e) || (n.add(e), a.push(t));
          }
          return a;
        }
        getPendingChangeKey(e) {
          return Ile.normalize(e);
        }
        async snapshot(e, a) {
          if (this.isDisposed) return Ige.warn("snapshot: manager disposed, skipping"), null;
          if (!this.codebases.has(e)) return Ige.warn(`snapshot: unknown codebase ${e}, skipping`), null;
          try {
            this.flushDebouncer.cancel(), await this.drainPendingChanges(), (this.pendingChanges.length > 0 || this.droppedChangesSinceLastCommit > 0) && Ige.warn(`snapshot: drainPendingChanges failed for ${e}, ${this.pendingChanges.length} unflushed, ${this.droppedChangesSinceLastCommit} dropped`), this.droppedChangesSinceLastCommit = 0;
            const n = {
                v: 1,
                reason: a
              },
              t = `cursor-snapshot\n\n${JSON.stringify(n)}`,
              s = await this.snapshotClient.commit(e, t),
              o = s.commitId,
              r = s.treeId;
            return Ige.info(`snapshot: codebase ${e} -> ${o.substring(0, 8)} (${a.type})`), {
              commitHash: o,
              treeHash: r
            };
          } catch (a) {
            const n = a instanceof Error ? a.message : String(a);
            return Ige.error(`snapshot: failed for ${e}: ${n}`), null;
          }
        }
        async markRegistered(e, a) {
          if (this.isDisposed) return "not_on_chain";
          try {
            const n = await this.snapshotClient.markRegistered(e, a);
            return "advanced" === n ? Ige.info(`markRegistered: ${e.substring(0, 8)}/${a.substring(0, 8)}`) : Ige.warn(`markRegistered: ${n} for ${e.substring(0, 8)}/${a.substring(0, 8)}`), n;
          } catch (a) {
            return Ige.error(`markRegistered failed for ${e.substring(0, 8)}:`, a), "not_on_chain";
          }
        }
        async generatePackfile(e, a) {
          if (this.isDisposed) return null;
          try {
            const n = void 0 !== a?.maxCommits ? {
                maxCommits: a.maxCommits
              } : void 0,
              t = await this.snapshotClient.generatePackfile(e, n);
            return t && Ige.info(`generatePackfile: ${e.substring(0, 8)} - ${t.sizeBytes} bytes, ${t.commits.length} commits [${t.baseCommit?.substring(0, 8) ?? "null"}..${t.tipCommit.substring(0, 8)}]`), t ?? null;
          } catch (a) {
            return Ige.error(`generatePackfile failed for ${e.substring(0, 8)}:`, a), null;
          }
        }
        async generateRepairPackfile(e, a) {
          if (this.isDisposed) return Ige.warn("generateRepairPackfile: manager disposed, skipping"), null;
          throw new Error("Not implemented");
        }
        async cleanupPackfile(e, a) {
          if (this.isDisposed) Ige.warn("cleanupPackfile: manager disposed, skipping");else try {
            await this.snapshotClient.cleanupPackfile(e, a), Ige.debug(`cleanupPackfile: Removed ${a}`);
          } catch (e) {
            Ige.warn(`cleanupPackfile failed for ${a}:`, e);
          }
        }
      };
    bge.MAX_PENDING_CHANGES = 5e4, bge.FLUSH_THRESHOLD = 5e3, bge.FLUSH_DEBOUNCE_MS = 250, bge.FLUSH_BATCH_SIZE = 5e3, bge.MAX_FLUSH_RETRIES = 3, bge.FLUSH_RETRY_DELAY_MS = 500;
    let wge = bge;
    const Age = {
      failureBackoff: {
        initialMs: 3e4,
        maxMs: 18e5,
        multiplier: 2,
        jitterFraction: .25
      },
      idleBackoff: {
        initialMs: 3e4,
        maxMs: 9e5,
        multiplier: 2
      },
      slowNetworkBackoff: {
        initialMs: 9e5,
        maxMs: 54e5,
        multiplier: 2
      },
      catchUpGap: {
        k: 1,
        minMs: 1e3,
        maxMs: 6e4
      },
      permanentErrorCodes: new Set(["invalid_argument", "malformed", "already_exists", "unimplemented", "out_of_range", "invalid_server_chunk_size"]),
      forgetAndRetryCodes: new Set(["permission_denied", "not_found"])
    };
    function Oge(e) {
      const {
          outcome: a,
          wallTimeMs: n,
          state: t
        } = e,
        s = e.config ?? Age;
      if ("error" === a.kind) return Mge(t, s);
      const r = a.outcome;
      if (r.kind === o.CycleOutcomeKind.Success) {
        if (r.hasPending) {
          const e = function (e, a) {
            const n = Math.max(0, e) * a.k;
            return Math.min(a.maxMs, Math.max(a.minMs, n));
          }(n, s.catchUpGap);
          return {
            delayMs: e,
            reason: "pending",
            state: {
              failureCount: 0,
              idleCount: 0,
              globalNetFailures: 0
            },
            shouldForget: !1
          };
        }
        const e = t.idleCount + 1;
        return {
          delayMs: H_e(e, s.idleBackoff),
          reason: "idle",
          state: {
            failureCount: 0,
            idleCount: e,
            globalNetFailures: 0
          },
          shouldForget: !1
        };
      }
      const i = r.error;
      if (void 0 === i) return Mge(t, s);
      if (i.retryStrategy === o.GitHistoryRetryStrategy.WaitForBetterNetwork) {
        const e = t.globalNetFailures + 1,
          a = H_e(e, s.slowNetworkBackoff);
        return {
          delayMs: s.catchUpGap.minMs,
          reason: "slow_network",
          state: {
            failureCount: t.failureCount,
            idleCount: 0,
            globalNetFailures: e
          },
          shouldForget: !1,
          globalPauseDelayMs: a
        };
      }
      if (s.permanentErrorCodes.has(i.code)) return {
        delayMs: Number.POSITIVE_INFINITY,
        reason: "permanent",
        state: {
          failureCount: t.failureCount + 1,
          idleCount: 0,
          globalNetFailures: t.globalNetFailures
        },
        shouldForget: !1,
        permanentErrorCode: i.code
      };
      if (s.forgetAndRetryCodes.has(i.code)) {
        return {
          ...Mge(t, s),
          shouldForget: !0
        };
      }
      return Mge(t, s);
    }
    function Mge(e, a) {
      const n = e.failureCount + 1;
      return {
        delayMs: H_e(n, a.failureBackoff),
        reason: "failure",
        state: {
          failureCount: n,
          idleCount: 0,
          globalNetFailures: e.globalNetFailures
        },
        shouldForget: !1
      };
    }
    const Pge = Vn.scoped("GitHistoryUploader");