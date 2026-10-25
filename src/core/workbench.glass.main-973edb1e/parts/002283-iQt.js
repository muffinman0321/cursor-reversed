iQt,
  L2l,
  Qag,
  Zag,
  Yxt,
  _L = L({
    "unificationGate.js"() {
      "use strict";

      E(), _i(), ba(), Ns(), qt(), Ve(), wu(), uye(), wR(), iQt = "cursor/migrateEditorMode.forceUnified", L2l = new WeakMap(), Qag = !1, Zag = new Ze(), Yxt = Zag.event;
    }
  }),
  D3i,
  Y1s = L({
    "traceSpanService.js"() {
      "use strict";

      E(), kt(), D3i = Qn("traceSpanService");
    }
  }),
  $Dn,
  Jag,
  N3i,
  X1s,
  Q1s = L({
    "privateWorkerRestartService.js"() {
      "use strict";

      E(), qt(), Ve(), kCe(), Sn(), Un(), kt(), Xi(), jm(), _J(), $Dn = "private_worker.start.outcome", Jag = "private_worker.restart.provider_error", N3i = gl("privateWorkerRestartService"), X1s = class extends at {
        constructor(t, e, n) {
          super(), this._logService = t, this._structuredLogService = n, this._provider = new lV(), this._onDidRegisterProvider = this._register(new Ze()), this.onDidRegisterProvider = this._onDidRegisterProvider.event, this._register(e.register("restartOfflineWorkers", i => this.restartOfflineWorkers(i))), this._register(e.register("startWorkerForFolder", i => this.startWorkerForFolder(st.file(i)))), this._register(e.register("listRecordedWorkers", () => this.listRecordedWorkers()));
        }
        registerProvider(t) {
          const e = this._provider.set(t);
          return this._onDidRegisterProvider.fire(), e;
        }
        hasProvider() {
          return this._provider.getState().state === "fulfilled";
        }
        restartOfflineWorkers(t) {
          return this._callProvider("restartOfflineWorkers", async e => {
            const n = Date.now();
            try {
              return await e.restartOfflineWorkers(t);
            } catch (i) {
              throw this._structuredLogService.error("cloud_agents", Jag, void 0, {
                errorName: i instanceof Error ? i.name : typeof i,
                workerCount: t.length,
                durationMs: Date.now() - n
              }), i;
            }
          });
        }
        async startWorkerForFolder(t) {
          const e = Date.now();
          if (!this.hasProvider()) {
            this._structuredLogService.warn("cloud_agents", $Dn, {
              outcome: "blocked",
              reason: "no_provider",
              durationMs: Date.now() - e
            });
            return;
          }
          return this._callProvider("startWorkerForFolder", async n => {
            let i;
            try {
              i = await n.startWorkerForFolder(t);
            } catch (r) {
              throw this._structuredLogService.error("cloud_agents", $Dn, void 0, {
                outcome: "rpc_error",
                errorName: r instanceof Error ? r.name : typeof r,
                durationMs: Date.now() - e
              }), r;
            }
            return this._logStartOutcome(i, Date.now() - e), i;
          });
        }
        _logStartOutcome(t, e) {
          switch (t.kind) {
            case "started":
            case "already_running":
              this._structuredLogService.info("cloud_agents", $Dn, {
                outcome: t.kind,
                workerId: t.workerId,
                durationMs: e
              });
              return;
            case "blocked":
              this._structuredLogService.warn("cloud_agents", $Dn, {
                outcome: t.kind,
                reason: t.reason,
                durationMs: e
              });
              return;
            case "failed":
              this._structuredLogService.error("cloud_agents", $Dn, void 0, {
                outcome: t.kind,
                reason: t.reason,
                durationMs: e
              });
              return;
          }
        }
        listRecordedWorkers() {
          return this._callProvider("listRecordedWorkers", t => t.listRecordedWorkers());
        }
        async _callProvider(t, e) {
          const n = this._provider.getState();
          if (n.state === "fulfilled") try {
            return await e(n.value);
          } catch (i) {
            this._logService.warn(`[PrivateWorkerRestartService] ${t} failed`, i);
            return;
          }
        }
      }, X1s = Ae([F(0, Ni), F(1, KB), F(2, qh)], X1s), Cn(N3i, X1s, 1, 1);
    }
  }),
  elg,
  tlg,
  nlg,
  ilg,
  rlg,
  slg,
  olg,
  alg,
  llg,
  clg,
  HDn,
  O2l,
  ulg,
  dlg,
  hlg,
  plg,
  mlg,
  flg,
  glg,
  vlg,
  _lg,
  blg,
  ylg,
  Slg,
  klg,
  wlg,
  Clg,
  Tlg,
  Elg,
  Ilg,
  xlg,
  Alg,
  Rlg,
  Plg,
  Mlg,
  Dlg,
  Nlg,
  Llg,
  Olg,
  Flg,
  Blg,
  Ulg,
  jlg,
  $lg,
  Hlg,
  Wlg,
  Glg,
  F2l,
  B2l,
  qlg,
  zlg,
  Vlg,
  Klg,
  Ylg,
  Xlg,
  Qlg,
  Zlg,
  Jlg,
  ecg,
  tcg,
  ncg,
  icg,
  rcg,
  U2l,
  scg,
  j2l,
  ocg,
  acg,
  lcg,
  ccg,
  ucg,
  dcg,
  hcg,
  pcg,
  mcg,
  fcg,
  gcg,
  vcg,
  _cg,
  bcg,
  ycg,
  Scg,
  kcg,
  wcg,
  Ccg,
  Tcg,
  Ecg,
  Icg,
  xcg,
  Acg,
  Rcg,
  Pcg,
  Mcg,
  Dcg,
  $2l,
  Ncg,
  H2l,
  W2l = L({
    "control_service_pb.js"() {
      "use strict";

      E(), hr(), qu(), elg = x.makeEnum("agent.v1.EntryType", [{
        no: 0,
        name: "ENTRY_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "ENTRY_TYPE_FILE",
        localName: "FILE"
      }, {
        no: 2,
        name: "ENTRY_TYPE_DIRECTORY",
        localName: "DIRECTORY"
      }, {
        no: 3,
        name: "ENTRY_TYPE_SYMLINK",
        localName: "SYMLINK"
      }]), tlg = x.makeEnum("agent.v1.BatchGetDiffErrorKind", [{
        no: 0,
        name: "BATCH_GET_DIFF_ERROR_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BATCH_GET_DIFF_ERROR_KIND_FETCH_FAILED",
        localName: "FETCH_FAILED"
      }, {
        no: 2,
        name: "BATCH_GET_DIFF_ERROR_KIND_DIFF_FAILED",
        localName: "DIFF_FAILED"
      }, {
        no: 3,
        name: "BATCH_GET_DIFF_ERROR_KIND_UNAUTHENTICATED",
        localName: "UNAUTHENTICATED"
      }, {
        no: 4,
        name: "BATCH_GET_DIFF_ERROR_KIND_NOT_FOUND",
        localName: "NOT_FOUND"
      }, {
        no: 5,
        name: "BATCH_GET_DIFF_ERROR_KIND_INTERNAL",
        localName: "INTERNAL"
      }]), nlg = x.makeEnum("agent.v1.ArtifactUploadStatus", [{
        no: 0,
        name: "ARTIFACT_UPLOAD_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "ARTIFACT_UPLOAD_STATUS_NOT_STARTED",
        localName: "NOT_STARTED"
      }, {
        no: 2,
        name: "ARTIFACT_UPLOAD_STATUS_IN_PROGRESS",
        localName: "IN_PROGRESS"
      }, {
        no: 3,
        name: "ARTIFACT_UPLOAD_STATUS_COMPLETED",
        localName: "COMPLETED"
      }, {
        no: 4,
        name: "ARTIFACT_UPLOAD_STATUS_FAILED",
        localName: "FAILED"
      }]), ilg = x.makeEnum("agent.v1.ArtifactPathErrorKind", [{
        no: 0,
        name: "ARTIFACT_PATH_ERROR_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "ARTIFACT_PATH_ERROR_KIND_MISSING",
        localName: "MISSING"
      }, {
        no: 2,
        name: "ARTIFACT_PATH_ERROR_KIND_PERMISSION",
        localName: "PERMISSION"
      }, {
        no: 3,
        name: "ARTIFACT_PATH_ERROR_KIND_NOT_A_FILE",
        localName: "NOT_A_FILE"
      }, {
        no: 4,
        name: "ARTIFACT_PATH_ERROR_KIND_INVALID_PATH",
        localName: "INVALID_PATH"
      }, {
        no: 5,
        name: "ARTIFACT_PATH_ERROR_KIND_UNKNOWN",
        localName: "UNKNOWN"
      }]), rlg = x.makeEnum("agent.v1.ArtifactRootKind", [{
        no: 0,
        name: "ARTIFACT_ROOT_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "ARTIFACT_ROOT_KIND_LOCAL",
        localName: "LOCAL"
      }, {
        no: 2,
        name: "ARTIFACT_ROOT_KIND_AGENT_STORE_BACKED",
        localName: "AGENT_STORE_BACKED"
      }]), slg = x.makeEnum("agent.v1.ArtifactUploadDispatchStatus", [{
        no: 0,
        name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_ACCEPTED",
        localName: "ACCEPTED"
      }, {
        no: 2,
        name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_REJECTED",
        localName: "REJECTED"
      }, {
        no: 3,
        name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_SKIPPED_ALREADY_IN_PROGRESS",
        localName: "SKIPPED_ALREADY_IN_PROGRESS"
      }]), olg = x.makeEnum("agent.v1.PersistArtifactToAgentStoreStatus", [{
        no: 0,
        name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_PERSISTED",
        localName: "PERSISTED"
      }, {
        no: 2,
        name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_REJECTED",
        localName: "REJECTED"
      }]), alg = x.makeEnum("agent.v1.ArtifactRestoreStatus", [{
        no: 0,
        name: "ARTIFACT_RESTORE_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "ARTIFACT_RESTORE_STATUS_RESTORED",
        localName: "RESTORED"
      }, {
        no: 2,
        name: "ARTIFACT_RESTORE_STATUS_SKIPPED_ALREADY_EXISTS",
        localName: "SKIPPED_ALREADY_EXISTS"
      }, {
        no: 3,
        name: "ARTIFACT_RESTORE_STATUS_REJECTED",
        localName: "REJECTED"
      }]), llg = x.makeEnum("agent.v1.DesktopLeaseActorKind", [{
        no: 0,
        name: "DESKTOP_LEASE_ACTOR_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DESKTOP_LEASE_ACTOR_KIND_HUMAN",
        localName: "HUMAN"
      }, {
        no: 2,
        name: "DESKTOP_LEASE_ACTOR_KIND_AGENT",
        localName: "AGENT"
      }]), clg = x.makeEnum("agent.v1.DesktopLeaseStatus", [{
        no: 0,
        name: "DESKTOP_LEASE_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DESKTOP_LEASE_STATUS_OK",
        localName: "OK"
      }, {
        no: 2,
        name: "DESKTOP_LEASE_STATUS_BUSY",
        localName: "BUSY"
      }, {
        no: 3,
        name: "DESKTOP_LEASE_STATUS_INVALID_REQUEST",
        localName: "INVALID_REQUEST"
      }]), HDn = x.makeEnum("agent.v1.ResourceScope", [{
        no: 0,
        name: "RESOURCE_SCOPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "RESOURCE_SCOPE_POD_VM",
        localName: "POD_VM"
      }, {
        no: 2,
        name: "RESOURCE_SCOPE_CONTAINER",
        localName: "CONTAINER"
      }, {
        no: 3,
        name: "RESOURCE_SCOPE_HOST",
        localName: "HOST"
      }]), O2l = x.makeEnum("agent.v1.ResourcePressure", [{
        no: 0,
        name: "RESOURCE_PRESSURE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "RESOURCE_PRESSURE_NONE",
        localName: "NONE"
      }, {
        no: 2,
        name: "RESOURCE_PRESSURE_HIGH",
        localName: "HIGH"
      }]), ulg = x.makeMessageType("agent.v1.PingRequest", []), dlg = x.makeMessageType("agent.v1.PingResponse", []), hlg = x.makeMessageType("agent.v1.GetCapabilitiesRequest", []), plg = x.makeMessageType("agent.v1.GetCapabilitiesResponse", () => [{
        no: 1,
        name: "computer_use_supported",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 2,
        name: "install_plugin_artifact_supported",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "computer_use_key_stroke_supported",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 4,
        name: "computer_use_native_x11_driver_supported",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "batch_refresh_github_access_tokens_supported",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), mlg = x.makeMessageType("agent.v1.ReloadAgentSkillsRequest", []), flg = x.makeMessageType("agent.v1.ReloadAgentSkillsResponse", []), glg = x.makeMessageType("agent.v1.ReloadPluginsRequest", () => [{
        no: 1,
        name: "reload_targets",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), vlg = x.makeMessageType("agent.v1.ReloadPluginsResponse", []), _lg = x.makeMessageType("agent.v1.ExecRequest", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "args",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "environment",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }]), blg = x.makeMessageType("agent.v1.ExecResponse", () => [{
        no: 1,
        name: "stdout_event",
        kind: "message",
        T: ylg,
        oneof: "event"
      }, {
        no: 2,
        name: "stderr_event",
        kind: "message",
        T: Slg,
        oneof: "event"
      }, {
        no: 3,
        name: "exit_event",
        kind: "message",
        T: klg,
        oneof: "event"
      }]), ylg = x.makeMessageType("agent.v1.StdoutEvent", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
      }]), Slg = x.makeMessageType("agent.v1.StderrEvent", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
      }]), klg = x.makeMessageType("agent.v1.ExitEvent", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5
      }]), wlg = x.makeMessageType("agent.v1.ListDirectoryRequest", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "include_hidden",
        kind: "scalar",
        T: 8
      }]), Clg = x.makeMessageType("agent.v1.ListDirectoryResponse", () => [{
        no: 1,
        name: "entries",
        kind: "message",
        T: Tlg,
        repeated: !0
      }]), Tlg = x.makeMessageType("agent.v1.DirectoryEntry", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "type",
        kind: "enum",
        T: x.getEnumType(elg)
      }, {
        no: 4,
        name: "size_bytes",
        kind: "scalar",
        T: 4
      }, {
        no: 5,
        name: "modified_at_unix_ms",
        kind: "scalar",
        T: 3
      }]), Elg = x.makeMessageType("agent.v1.ReadTextFileRequest", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), Ilg = x.makeMessageType("agent.v1.ReadTextFileResponse", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), xlg = x.makeMessageType("agent.v1.WriteTextFileRequest", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]), Alg = x.makeMessageType("agent.v1.WriteTextFileResponse", []), Rlg = x.makeMessageType("agent.v1.ReadBinaryFileRequest", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), Plg = x.makeMessageType("agent.v1.ReadBinaryFileResponse", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 12
      }]), Mlg = x.makeMessageType("agent.v1.ExportFileRequest", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
      }]), Dlg = x.makeMessageType("agent.v1.ExportFileMetadata", () => [{
        no: 1,
        name: "total_bytes",
        kind: "scalar",
        T: 4
      }]), Nlg = x.makeMessageType("agent.v1.ExportFileResponse", () => [{
        no: 1,
        name: "content_chunk",
        kind: "scalar",
        T: 12,
        oneof: "payload"
      }, {
        no: 2,
        name: "metadata",
        kind: "message",
        T: Dlg,
        oneof: "payload"
      }]), Llg = x.makeMessageType("agent.v1.WriteBinaryFileRequest", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 12
      }]), Olg = x.makeMessageType("agent.v1.WriteBinaryFileResponse", []), Flg = x.makeMessageType("agent.v1.GetWorkspaceChangesHashRequest", () => [{
        no: 1,
        name: "root_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "base_ref",
        kind: "scalar",
        T: 9
      }]), Blg = x.makeMessageType("agent.v1.GetWorkspaceChangesHashResponse", () => [{
        no: 1,
        name: "hash",
        kind: "scalar",
        T: 9
      }]), Ulg = x.makeMessageType("agent.v1.BatchGetDiffRequest", () => [{
        no: 1,
        name: "items",
        kind: "message",
        T: jlg,
        repeated: !0
      }]), jlg = x.makeMessageType("agent.v1.BatchGetDiffItem", () => [{
        no: 1,
        name: "diff_request",
        kind: "message",
        T: N$e
      }, {
        no: 2,
        name: "fetch_branches",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "known_base_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "known_head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "known_workspace_hash",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "use_cat_file_batch",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), $lg = x.makeMessageType("agent.v1.BatchGetDiffResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: Hlg,
        repeated: !0
      }]), Hlg = x.makeMessageType("agent.v1.BatchGetDiffResult", () => [{
        no: 1,
        name: "item_index",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "fetched_branches",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "failed_branches",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "diff",
        kind: "message",
        T: jke,
        oneof: "result"
      }, {
        no: 3,
        name: "error",
        kind: "message",
        T: Glg,
        oneof: "result"
      }, {
        no: 6,
        name: "unchanged",
        kind: "message",
        T: Wlg,
        oneof: "result"
      }, {
        no: 7,
        name: "resolved_base_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "resolved_head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "resolved_workspace_hash",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Wlg = x.makeMessageType("agent.v1.BatchGetDiffUnchanged", []), Glg = x.makeMessageType("agent.v1.BatchGetDiffError", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(tlg)
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]), F2l = x.makeMessageType("agent.v1.RefreshGithubAccessTokenRequest", () => [{
        no: 1,
        name: "github_access_token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "hostname",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "clone_username",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "exact_repo_path",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "rewrite_from_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), B2l = x.makeMessageType("agent.v1.RefreshGithubAccessTokenResponse", () => [{
        no: 1,
        name: "exact_repo_path_applied",
        kind: "scalar",
        T: 8
      }]), qlg = x.makeMessageType("agent.v1.BatchRefreshGithubAccessTokensRequest", () => [{
        no: 1,
        name: "requests",
        kind: "message",
        T: F2l,
        repeated: !0
      }]), zlg = x.makeMessageType("agent.v1.BatchRefreshGithubAccessTokensResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: Vlg,
        repeated: !0
      }]), Vlg = x.makeMessageType("agent.v1.BatchRefreshGithubAccessTokenResult", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: B2l,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Klg,
        oneof: "result"
      }]), Klg = x.makeMessageType("agent.v1.BatchRefreshGithubAccessTokenError", []), Ylg = x.makeMessageType("agent.v1.WarmRemoteAccessServerRequest", () => [{
        no: 1,
        name: "commit",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "port",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "connection_token",
        kind: "scalar",
        T: 9
      }]), Xlg = x.makeMessageType("agent.v1.WarmRemoteAccessServerResponse", []), Qlg = x.makeMessageType("agent.v1.ListArtifactsRequest", () => [{
        no: 1,
        name: "extra_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "skip_root_walk_when_store_backed",
        kind: "scalar",
        T: 8
      }]), Zlg = x.makeMessageType("agent.v1.ArtifactUploadMetadata", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 4
      }, {
        no: 3,
        name: "updated_at_unix_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "status",
        kind: "enum",
        T: x.getEnumType(nlg)
      }, {
        no: 5,
        name: "bytes_uploaded",
        kind: "scalar",
        T: 4
      }, {
        no: 6,
        name: "last_error",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "upload_attempts",
        kind: "scalar",
        T: 13
      }, {
        no: 8,
        name: "last_started_at_unix_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 9,
        name: "last_finished_at_unix_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 10,
        name: "upload_id",
        kind: "scalar",
        T: 9
      }, {
        no: 11,
        name: "artifact_relative_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Jlg = x.makeMessageType("agent.v1.ArtifactPathError", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(ilg)
      }, {
        no: 2,
        name: "code",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }]), ecg = x.makeMessageType("agent.v1.ListArtifactsResponse", () => [{
        no: 1,
        name: "artifacts",
        kind: "message",
        T: Zlg,
        repeated: !0
      }, {
        no: 2,
        name: "path_errors",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: Jlg
        }
      }, {
        no: 3,
        name: "root_kind",
        kind: "enum",
        T: x.getEnumType(rlg)
      }, {
        no: 4,
        name: "root_walk_skipped",
        kind: "scalar",
        T: 8
      }]), tcg = x.makeMessageType("agent.v1.UploadArtifactsRequest", () => [{
        no: 1,
        name: "uploads",
        kind: "message",
        T: ncg,
        repeated: !0
      }, {
        no: 2,
        name: "wait_for_completion",
        kind: "scalar",
        T: 8
      }]), ncg = x.makeMessageType("agent.v1.ArtifactUploadInstruction", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "upload_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "method",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "headers",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }, {
        no: 5,
        name: "content_type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "slack_upload_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "slack_file_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "artifact_relative_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), icg = x.makeMessageType("agent.v1.ArtifactUploadDispatchResult", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "enum",
        T: x.getEnumType(slg)
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "slack_file_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), rcg = x.makeMessageType("agent.v1.UploadArtifactsResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: icg,
        repeated: !0
      }]), U2l = x.makeMessageType("agent.v1.PersistArtifactToAgentStoreInstruction", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "artifact_relative_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), scg = x.makeMessageType("agent.v1.PersistArtifactsToAgentStoreRequest", () => [{
        no: 1,
        name: "artifacts",
        kind: "message",
        T: U2l,
        repeated: !0
      }]), j2l = x.makeMessageType("agent.v1.PersistArtifactToAgentStoreResult", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "enum",
        T: x.getEnumType(olg)
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }]), ocg = x.makeMessageType("agent.v1.PersistArtifactsToAgentStoreResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: j2l,
        repeated: !0
      }]), acg = x.makeMessageType("agent.v1.PersistArtifactsToParentStoreRequest", () => [{
        no: 1,
        name: "artifacts",
        kind: "message",
        T: U2l,
        repeated: !0
      }]), lcg = x.makeMessageType("agent.v1.PersistArtifactsToParentStoreResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: j2l,
        repeated: !0
      }]), ccg = x.makeMessageType("agent.v1.RestoreArtifactInstruction", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "download_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "updated_at_unix_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "artifact_relative_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), ucg = x.makeMessageType("agent.v1.RestoreArtifactResult", () => [{
        no: 2,
        name: "status",
        kind: "enum",
        T: x.getEnumType(alg)
      }, {
        no: 3,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), dcg = x.makeMessageType("agent.v1.RestoreArtifactsRequest", () => [{
        no: 1,
        name: "artifacts",
        kind: "message",
        T: ccg,
        repeated: !0
      }]), hcg = x.makeMessageType("agent.v1.RestoreArtifactsResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: ucg,
        repeated: !0
      }]), pcg = x.makeMessageType("agent.v1.GetMcpRefreshTokensRequest", []), mcg = x.makeMessageType("agent.v1.GetMcpRefreshTokensResponse", () => [{
        no: 1,
        name: "refresh_tokens",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }]), fcg = x.makeMessageType("agent.v1.UpdateEnvironmentVariablesRequest", () => [{
        no: 1,
        name: "env",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }, {
        no: 2,
        name: "replace",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "restore_previous_values",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "run_scoped_overlay",
        kind: "message",
        T: gcg
      }]), gcg = x.makeMessageType("agent.v1.RunScopedOverlay", () => [{
        no: 1,
        name: "run_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "release",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "holder",
        kind: "scalar",
        T: 9
      }]), vcg = x.makeMessageType("agent.v1.UpdateEnvironmentVariablesResponse", () => [{
        no: 1,
        name: "applied",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "removed",
        kind: "scalar",
        T: 13
      }]), _cg = x.makeMessageType("agent.v1.ScopedSecretValues", () => [{
        no: 1,
        name: "values",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }]), bcg = x.makeMessageType("agent.v1.SyncScopedSecretsRequest", () => [{
        no: 1,
        name: "scope_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "revision",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "secrets",
        kind: "message",
        T: _cg,
        opt: !0
      }]), ycg = x.makeMessageType("agent.v1.SyncScopedSecretsResponse", () => [{
        no: 1,
        name: "revision",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Scg = x.makeMessageType("agent.v1.DownloadCursorServerRequest", () => [{
        no: 1,
        name: "commit",
        kind: "scalar",
        T: 9
      }]), kcg = x.makeMessageType("agent.v1.DownloadCursorServerResponse", () => [{
        no: 1,
        name: "already_downloaded",
        kind: "scalar",
        T: 8
      }]), wcg = x.makeMessageType("agent.v1.InstallPluginArtifactRequest", () => [{
        no: 1,
        name: "download_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "target_root",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "artifact_digest",
        kind: "scalar",
        T: 9
      }]), Ccg = x.makeMessageType("agent.v1.InstallPluginArtifactResponse", []), Tcg = x.makeMessageType("agent.v1.LoadMcpServersRequest", () => [{
        no: 1,
        name: "mcp_config_json",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "remove_missing",
        kind: "scalar",
        T: 8
      }]), Ecg = x.makeMessageType("agent.v1.LoadMcpServersResponse", () => [{
        no: 1,
        name: "loaded_server_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Icg = x.makeMessageType("agent.v1.DesktopLeaseAcquire", () => [{
        no: 1,
        name: "actor_id",
        kind: "scalar",
        T: 9
      }]), xcg = x.makeMessageType("agent.v1.DesktopLeaseRelease", () => [{
        no: 1,
        name: "actor_id",
        kind: "scalar",
        T: 9
      }]), Acg = x.makeMessageType("agent.v1.DesktopLeaseGetState", []), Rcg = x.makeMessageType("agent.v1.DesktopLeaseRequest", () => [{
        no: 1,
        name: "acquire",
        kind: "message",
        T: Icg,
        oneof: "action"
      }, {
        no: 2,
        name: "release",
        kind: "message",
        T: xcg,
        oneof: "action"
      }, {
        no: 3,
        name: "get_state",
        kind: "message",
        T: Acg,
        oneof: "action"
      }]), Pcg = x.makeMessageType("agent.v1.DesktopLeaseOwner", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(llg)
      }, {
        no: 2,
        name: "actor_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "expires_at_unix_ms",
        kind: "scalar",
        T: 3
      }]), Mcg = x.makeMessageType("agent.v1.DesktopLeaseResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(clg)
      }, {
        no: 2,
        name: "owner",
        kind: "message",
        T: Pcg,
        opt: !0
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }]), Dcg = x.makeMessageType("agent.v1.ResourceLimits", () => [{
        no: 1,
        name: "scope",
        kind: "enum",
        T: x.getEnumType(HDn)
      }, {
        no: 2,
        name: "memory_limit_bytes",
        kind: "scalar",
        T: 4
      }, {
        no: 3,
        name: "cpu_limit_mcores",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "disk_limit_bytes",
        kind: "scalar",
        T: 4
      }, {
        no: 5,
        name: "workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "display_label",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), $2l = x.makeMessageType("agent.v1.ResourceSample", () => [{
        no: 1,
        name: "sampled_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "memory_used_bytes",
        kind: "scalar",
        T: 4
      }, {
        no: 3,
        name: "memory_available_bytes",
        kind: "scalar",
        T: 4
      }, {
        no: 4,
        name: "cpu_used_mcores",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "disk_used_bytes",
        kind: "scalar",
        T: 4
      }, {
        no: 6,
        name: "pressure",
        kind: "enum",
        T: x.getEnumType(O2l)
      }]), Ncg = x.makeMessageType("agent.v1.GetResourceUsageRequest", () => [{
        no: 1,
        name: "cursor",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "omit_history",
        kind: "scalar",
        T: 8
      }]), H2l = x.makeMessageType("agent.v1.GetResourceUsageResponse", () => [{
        no: 1,
        name: "limits",
        kind: "message",
        T: Dcg
      }, {
        no: 2,
        name: "current",
        kind: "message",
        T: $2l
      }, {
        no: 3,
        name: "history",
        kind: "message",
        T: $2l,
        repeated: !0
      }, {
        no: 4,
        name: "next_cursor",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  G2l,
  Lcg,
  Ocg,
  Fcg,
  Bcg,
  Ucg,
  jcg,
  $cg,
  Hcg,
  Wcg,
  Gcg,
  qcg,
  zcg,
  Vcg,
  Kcg,
  Ycg