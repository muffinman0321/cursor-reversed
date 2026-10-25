var F9p = "cursor.browserAutomation.requestSnapshotBackfill",
  B9p = vn("browserSnapshotWatchdogService"),
  yJo = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._mcpService = e, this._commandService = n, this._workbenchCommandRegistry = i, this._metricsService = r, this._logService = s, this._lastRunMs = 0, this._register(en(() => this._clearTimers())), this._register(t.onDidChangeProviders(() => {
        this._schedule("provider_change");
      })), this._schedule("startup");
    }
    ensureWatchdog() {}
    _clearTimers() {
      this._watchdogTimer && (clearTimeout(this._watchdogTimer), this._watchdogTimer = void 0), this._recoveryTimer && (clearTimeout(this._recoveryTimer), this._recoveryTimer = void 0);
    }
    _schedule(e) {
      const t = Date.now();
      G4b({
        snapshotPushEnabled: !0,
        hasPendingTimer: this._watchdogTimer !== void 0,
        nowMs: t,
        lastRunMs: this._lastRunMs
      }) && (this._startedAtMs = t, this._watchdogTimer = setTimeout(() => {
        this._run(e);
      }, $4b));
    }
    _hasEnabledBrowserSnapshotServer() {
      const e = this._mcpService.allServers().find(t => t.identifier === tGn);
      return e ? this._mcpService.isServerEnabled(e) : !1;
    }
    _emitMetric(e, t, n) {
      try {
        this._metricsService.increment({
          stat: e,
          value: t,
          tags: {
            mcp_version: "snapshots",
            server_identifier: tGn,
            ...(n ?? {})
          }
        });
      } catch (i) {
        this._logService.debug(`[BrowserSnapshotWatchdog] Failed to emit browser watchdog metric ${e}: ${i instanceof Error ? i.message : String(i)}`);
      }
    }
    _emitDistribution(e, t, n) {
      try {
        this._metricsService.distribution({
          stat: e,
          value: t,
          tags: {
            mcp_version: "snapshots",
            server_identifier: tGn,
            ...(n ?? {})
          }
        });
      } catch (i) {
        this._logService.debug(`[BrowserSnapshotWatchdog] Failed to emit browser watchdog distribution ${e}: ${i instanceof Error ? i.message : String(i)}`);
      }
    }
    _scheduleRecoveryCheck(e) {
      this._recoveryTimer && clearTimeout(this._recoveryTimer), this._recoveryTimer = setTimeout(() => {
        this._recoveryTimer = void 0, this._mcpService.getResolvedMcpSnapshot(tGn) && this._emitMetric("mcp.snapshot.watchdog_recovered_count", 1, {
          trigger: e
        });
      }, H4b);
    }
    async _run(e) {
      if (this._watchdogTimer = void 0, !this._hasEnabledBrowserSnapshotServer()) return;
      if (this._lastRunMs = Date.now(), this._mcpService.getResolvedMcpSnapshot(tGn)) {
        this._startedAtMs !== void 0 && this._emitDistribution("mcp.snapshot.time_to_first_snapshot_ms", Date.now() - this._startedAtMs, {
          trigger: e
        });
        return;
      }
      if (!this._workbenchCommandRegistry.getCommand(F9p)) {
        this._logService.debug("[BrowserSnapshotWatchdog] Browser snapshot backfill command is unavailable; skipping watchdog recovery trigger");
        return;
      }
      this._emitMetric("mcp.snapshot.watchdog_triggered_count", 1, {
        trigger: e
      });
      try {
        if (await this._commandService.executeCommand(F9p), this._store.isDisposed) return;
        this._scheduleRecoveryCheck(e);
      } catch (n) {
        this._logService.warn(`[BrowserSnapshotWatchdog] Failed to trigger browser snapshot backfill command: ${n instanceof Error ? n.message : String(n)}`);
      }
    }
  };
yJo = re([C(0, $0), C(1, KNe), C(2, Wn), C(3, f4), C(4, yp), C(5, Gn)], yJo), un(B9p, yJo, 1), k8(), I(), nt();
var p_C = vn("extHostEventLoopMonitor"),
  j4b = 20 * 6e4;
Tu(), pT(), rae(), I(), nt();
var U9p = vn("IShadowWorkspaceServerService");
I(), we(), qn(), Qt(), Mn(), nt(), jr();
var $9p = vn("IShadowWorkspaceService"),
  SJo = class extends Ee {
    constructor(e) {
      super(), this.workbenchEnvironmentService = e;
    }
    getSocketPathForWorkspaceId(e) {
      if (Ho) return `\\\\.\\pipe\\ipc-cursor-sw-${e}-sock`;
      let t = Ae.joinPath(this.workbenchEnvironmentService.cacheHome, `sw${e}.sock`);
      if (t.fsPath.length > 103) {
        const n = t.fsPath.length - 103;
        if (e.length - n < 7) throw new Error("Failed to create socket path! Cache home directory is too long.");
        const i = e.substring(n);
        t = Ae.joinPath(this.workbenchEnvironmentService.cacheHome, `sw${i}.sock`);
      }
      return t.fsPath;
    }
    getServerSocketPath() {
      if (this.workbenchEnvironmentService.shadowWindowForWorkspaceId) return this.getSocketPathForWorkspaceId(this.workbenchEnvironmentService.shadowWindowForWorkspaceId);
    }
  };
SJo = re([C(0, nr)], SJo), un($9p, SJo, 1), I(), bu();
function H9p(e) {
  let t;
  if (e !== null && typeof e == "object") {
    const n = e,
      i = typeof n.message == "string" ? n.message : void 0,
      r = typeof n.rawMessage == "string" ? n.rawMessage : i;
    t = {
      name: typeof n.name == "string" ? n.name : void 0,
      message: i,
      rawMessage: r,
      code: n.code,
      metadata: n.metadata,
      details: n.details,
      cause: n.cause,
      stack: typeof n.stack == "string" ? n.stack : void 0
    };
  } else {
    const n = String(e);
    t = {
      message: n,
      rawMessage: n
    };
  }
  return eyn(t);
}
I(), I(), I(), ej(), yi(), I(), yi(), VUe(), VNn(), uZ(), Su(), Uqu(), I(), yi();
var V4b = S.makeEnum("agent.v1.AgentHostPluginSource", [{
    no: 0,
    name: "AGENT_HOST_PLUGIN_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_HOST_PLUGIN_SOURCE_CLAUDE_PLUGIN",
    localName: "CLAUDE_PLUGIN"
  }, {
    no: 2,
    name: "AGENT_HOST_PLUGIN_SOURCE_CURSOR_FIRST_PARTY",
    localName: "CURSOR_FIRST_PARTY"
  }, {
    no: 3,
    name: "AGENT_HOST_PLUGIN_SOURCE_CURSOR_THIRD_PARTY",
    localName: "CURSOR_THIRD_PARTY"
  }, {
    no: 4,
    name: "AGENT_HOST_PLUGIN_SOURCE_USER_LOCAL",
    localName: "USER_LOCAL"
  }, {
    no: 5,
    name: "AGENT_HOST_PLUGIN_SOURCE_EXTENSION",
    localName: "EXTENSION"
  }]),
  q4b = S.makeEnum("agent.v1.AgentHostCCPluginSourceType", [{
    no: 0,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_MARKETPLACE"
  }, {
    no: 2,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_GITHUB"
  }, {
    no: 3,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_URL"
  }, {
    no: 4,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_LOCAL"
  }]),
  z4b = S.makeEnum("agent.v1.AgentHostPluginLoadFailureErrorType", [{
    no: 0,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_CLONE",
    localName: "CLONE"
  }, {
    no: 2,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_INSTALL",
    localName: "INSTALL"
  }, {
    no: 3,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_PARSE",
    localName: "PARSE"
  }, {
    no: 4,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_MANIFEST",
    localName: "MANIFEST"
  }, {
    no: 5,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 6,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  K4b = S.makeMessageType("agent.v1.AgentHostCCPluginSourceInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_type",
    kind: "enum",
    T: S.getEnumType(q4b)
  }, {
    no: 3,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "github_repo",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "git_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "local_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "raw",
    kind: "scalar",
    T: 9
  }]),
  Y4b = S.makeMessageType("agent.v1.AgentHostCursorPluginSourceInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "version",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "plugin_db_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "configured_variables",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 5,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "marketplace_db_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "is_team_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  X4b = S.makeMessageType("agent.v1.AgentHostUserLocalPluginSourceInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "local_path",
    kind: "scalar",
    T: 9
  }]),
  Z4b = S.makeMessageType("agent.v1.AgentHostExtensionPluginSourceInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "local_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "extension_id",
    kind: "scalar",
    T: 9
  }]),
  Q4b = S.makeMessageType("agent.v1.AgentHostPluginIdentifier", () => [{
    no: 1,
    name: "source",
    kind: "enum",
    T: S.getEnumType(V4b)
  }, {
    no: 2,
    name: "claude_plugin",
    kind: "message",
    T: K4b,
    oneof: "source_info"
  }, {
    no: 3,
    name: "cursor_marketplace",
    kind: "message",
    T: Y4b,
    oneof: "source_info"
  }, {
    no: 4,
    name: "user_local",
    kind: "message",
    T: X4b,
    oneof: "source_info"
  }, {
    no: 5,
    name: "extension",
    kind: "message",
    T: Z4b,
    oneof: "source_info"
  }]),
  J4b = S.makeMessageType("agent.v1.AgentHostPluginDescriptor", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Q4b
  }, {
    no: 2,
    name: "install_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "load_error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "author_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "configured_variables",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  eUb = S.makeMessageType("agent.v1.AgentHostPluginLoadFailure", () => [{
    no: 1,
    name: "plugin_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugin_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "plugin_db_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "marketplace_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "error_message",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "error_type",
    kind: "enum",
    T: S.getEnumType(z4b)
  }]),
  tUb = S.makeMessageType("agent.v1.AgentHostPluginsSnapshotArgs", []),
  W9p = S.makeMessageType("agent.v1.AgentHostPluginsSnapshotResult", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: J4b,
    repeated: !0
  }, {
    no: 2,
    name: "incomplete",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "failures",
    kind: "message",
    T: eUb,
    repeated: !0
  }]),
  nUb = S.makeMessageType("agent.v1.AgentHostPluginsReloadArgs", []),
  iUb = S.makeMessageType("agent.v1.AgentHostPluginsReloadResult", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: W9p
  }]);
I(), yi();
var rUb = S.makeMessageType("agent.v1.AgentHostAgentStoreExtraEnvArgs", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  sUb = S.makeMessageType("agent.v1.AgentHostAgentStoreExtraEnvResult", () => [{
    no: 1,
    name: "env",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  oUb = S.makeMessageType("agent.v1.AgentHostAgentStoreSkillRootsArgs", []),
  aUb = S.makeMessageType("agent.v1.AgentHostAgentStoreSkillRootsResult", () => [{
    no: 1,
    name: "skill_dirs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "user_home_directory",
    kind: "scalar",
    T: 9
  }]),
  cUb = S.makeMessageType("agent.v1.AgentHostAgentStoreApplySubagentMountsArgs", () => [{
    no: 1,
    name: "parent_conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "child_conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "register_local_shell_mounts",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  lUb = S.makeMessageType("agent.v1.AgentHostAgentStoreApplySubagentMountsResult", () => [{
    no: 1,
    name: "applied",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "inherited_source_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  uUb = S.makeMessageType("agent.v1.AgentHostAgentStoreClearSubagentMountsArgs", () => [{
    no: 1,
    name: "child_conversation_id",
    kind: "scalar",
    T: 9
  }]),
  dUb = S.makeMessageType("agent.v1.AgentHostAgentStoreClearSubagentMountsResult", []),
  hUb = S.makeMessageType("agent.v1.AgentHostAgentStoreFlushSubagentArgs", () => [{
    no: 1,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  pUb = S.makeMessageType("agent.v1.AgentHostAgentStoreFlushSubagentResult", []),
  mUb = S.makeMessageType("agent.v1.AgentHostAgentStoreScopePathsArgs", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mount",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "sync_agent_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_project_store",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  gUb = S.makeMessageType("agent.v1.AgentHostAgentStoreScopeDescriptor", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "root_link_policy",
    kind: "scalar",
    T: 9
  }]),
  fUb = S.makeMessageType("agent.v1.AgentHostAgentStoreScopeUnavailable", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  vUb = S.makeMessageType("agent.v1.AgentHostAgentStoreScopePathsResult", () => [{
    no: 1,
    name: "scopes",
    kind: "message",
    T: gUb,
    repeated: !0
  }, {
    no: 2,
    name: "unavailable_scopes",
    kind: "message",
    T: fUb,
    repeated: !0
  }]),
  G9p = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeEvent", () => [{
    no: 1,
    name: "v",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "journal_epoch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "seq",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "ts_ms",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "original_rel_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "conflict_rel_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "original_abs_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "conflict_abs_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "preserved_bytes",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 13,
    name: "scope_kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "limit_bytes",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 15,
    name: "usage_bytes",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 16,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "remote_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  _Ub = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeSyncAndPeekArgs", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "written_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "timeout_ms",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 4,
    name: "eager",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  bUb = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticePeekArgs", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  yUb = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeAckArgs", () => [{
    no: 1,
    name: "event_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SUb = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeReleaseArgs", () => [{
    no: 1,
    name: "event_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  kUb = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeNoteDeferredArgs", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "written_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  wUb = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeCompleted", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: G9p,
    repeated: !0
  }, {
    no: 2,
    name: "reminder",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "gap",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CUb = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeTimedOut", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: G9p,
    repeated: !0
  }, {
    no: 2,
    name: "reminder",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TUb = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeFailed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  j9p = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeEmpty", []),
  kJo = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeCount", () => [{
    no: 1,
    name: "count",
    kind: "scalar",
    T: 13
  }]),
  EUb = S.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeResult", () => [{
    no: 1,
    name: "completed",
    kind: "message",
    T: wUb,
    oneof: "result"
  }, {
    no: 2,
    name: "not_applicable",
    kind: "message",
    T: j9p,
    oneof: "result"
  }, {
    no: 3,
    name: "mount_passive",
    kind: "message",
    T: j9p,
    oneof: "result"
  }, {
    no: 4,
    name: "timed_out",
    kind: "message",
    T: CUb,
    oneof: "result"
  }, {
    no: 5,
    name: "failed",
    kind: "message",
    T: TUb,
    oneof: "result"
  }, {
    no: 6,
    name: "acked",
    kind: "message",
    T: kJo,
    oneof: "result"
  }, {
    no: 7,
    name: "released",
    kind: "message",
    T: kJo,
    oneof: "result"
  }, {
    no: 8,
    name: "noted",
    kind: "message",
    T: kJo,
    oneof: "result"
  }]);
tTe(), lio(), Stt(), Eq(), Dq(), Mq();