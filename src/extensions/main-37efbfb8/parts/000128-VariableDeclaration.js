var Zre = n(6982),
      eie = n.n(Zre);
    const aie = ws.makeMessageType("aiserver.v1.ReportAgentSnapshotRequest", () => [{
        no: 1,
        name: "agent_request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "initial_file_snapshots",
        kind: "message",
        T: nie,
        repeated: !0
      }, {
        no: 3,
        name: "file_snapshots",
        kind: "message",
        T: nie,
        repeated: !0
      }, {
        no: 4,
        name: "too_big_files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 11,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "snapshot_date_unix_milliseconds",
        kind: "scalar",
        T: 1
      }]),
      nie = ws.makeMessageType("aiserver.v1.RequestTrackingFileSnapshot", () => [{
        no: 1,
        name: "fs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "file_size_bytes",
        kind: "scalar",
        T: 1
      }, {
        no: 4,
        name: "num_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 9,
        name: "kind",
        kind: "enum",
        T: ws.getEnumType(tie)
      }, {
        no: 5,
        name: "diff_timed_out",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "git_info",
        kind: "message",
        T: oie
      }, {
        no: 6,
        name: "diff_changes",
        kind: "message",
        T: sie,
        repeated: !0
      }, {
        no: 7,
        name: "original_file_contents",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      tie = ws.makeEnum("aiserver.v1.RequestTrackingFileSnapshot.Kind", [{
        no: 0,
        name: "KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "KIND_ADDED",
        localName: "ADDED"
      }, {
        no: 2,
        name: "KIND_DELETED",
        localName: "DELETED"
      }, {
        no: 3,
        name: "KIND_MODIFIED",
        localName: "MODIFIED"
      }]),
      sie = ws.makeMessageType("aiserver.v1.RequestTrackingFileSnapshot.DiffChange", () => [{
        no: 1,
        name: "original_start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "original_end_line_number_exclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "modified_start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "modified_end_line_number_exclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "tokenized_added_lines",
        kind: "scalar",
        T: 5,
        repeated: !0
      }, {
        no: 5,
        name: "added_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "RequestTrackingFileSnapshot_DiffChange"
      }),
      oie = ws.makeMessageType("aiserver.v1.RequestTrackingFileGitInfo", () => [{
        no: 1,
        name: "git_info",
        kind: "message",
        T: rie,
        oneof: "info"
      }, {
        no: 2,
        name: "no_repo_found",
        kind: "scalar",
        T: 8,
        oneof: "info"
      }]),
      rie = ws.makeMessageType("aiserver.v1.RequestTrackingFileGitInfo.GitInfo", () => [{
        no: 1,
        name: "git_root",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "branch",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "commit_hash",
        kind: "scalar",
        T: 9
      }], {
        localName: "RequestTrackingFileGitInfo_GitInfo"
      }),
      iie = ws.makeMessageType("aiserver.v1.StoredRequestTrackingMetadata", () => [{
        no: 1,
        name: "agent_request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "request_files",
        kind: "message",
        T: mie,
        repeated: !0
      }, {
        no: 3,
        name: "deduplicated_git_infos",
        kind: "message",
        T: oie,
        repeated: !0
      }, {
        no: 4,
        name: "num_commits_tracked",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "start_tracking_date_unix_milliseconds",
        kind: "scalar",
        T: 1
      }, {
        no: 6,
        name: "file_size_bytes",
        kind: "scalar",
        T: 1
      }, {
        no: 7,
        name: "workspace_id",
        kind: "scalar",
        T: 9
      }]),
      mie = ws.makeMessageType("aiserver.v1.StoredRequestTrackingMetadata.File", () => [{
        no: 1,
        name: "fs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "git_info",
        kind: "message",
        T: oie
      }, {
        no: 4,
        name: "too_big",
        kind: "scalar",
        T: 8
      }], {
        localName: "StoredRequestTrackingMetadata_File"
      }),
      die = ws.makeMessageType("aiserver.v1.ReportAgentSnapshotResponse", []),
      lie = ws.makeMessageType("aiserver.v1.OnlineMetricsConfig", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "max_requests_tracked",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "max_requests_tracked_mb",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "max_request_retention_seconds",
        kind: "scalar",
        T: 1
      }, {
        no: 5,
        name: "send_original_file_contents_for_initial_snapshot",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "send_full_added_lines_in_diff_changes",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "num_commits_tracked",
        kind: "scalar",
        T: 5
      }, {
        no: 8,
        name: "time_intervals_tracked_minutes",
        kind: "scalar",
        T: 5,
        repeated: !0
      }, {
        no: 9,
        name: "too_big_file_size_bytes",
        kind: "scalar",
        T: 5
      }]),
      pie = {
        typeName: "aiserver.v1.OnlineMetricsService",
        methods: {
          reportAgentSnapshot: {
            name: "ReportAgentSnapshot",
            I: aie,
            O: die,
            kind: Os.Unary
          }
        }
      };
    async function cie(e, a) {
      const n = Date.now();
      let t,
        s,
        o,
        r,
        i = 0;
      for (; void 0 === o || void 0 === r;) {
        try {
          o = e.getCreds(), r = e.getToken();
        } catch (e) {
          Wn.error("Failed to get auth values", e);
        }
        i++, void 0 === t && void 0 !== o && (t = i), void 0 === s && void 0 !== r && (s = i);
        const m = Date.now() - n;
        if (m > 2e3) {
          a.onTimeout({
            hasCreds: void 0 !== o,
            hasToken: void 0 !== r,
            pollCount: i,
            elapsedMs: m
          });
          break;
        }
        await new Promise(e => setTimeout(e, 200));
      }
      const m = Date.now() - n;
      return void 0 !== t && void 0 !== s && t < s && a.onRaceConditionPrevented({
        credsReadyAtPoll: t,
        tokenReadyAtPoll: s,
        pollCount: i,
        elapsedMs: m
      }), {
        creds: o,
        token: r
      };
    }
    async function uie(e, a) {
      const n = Date.now();
      for (; !(e() && a() || Date.now() - n > 2e3);) await new Promise(e => setTimeout(e, 200));
    }
    const Tie = ws.makeMessageType("aiserver.v1.BugConfigResponse", () => [{
        no: 1,
        name: "linter_strategy_v1",
        kind: "message",
        T: _ie
      }, {
        no: 2,
        name: "bug_bot_v1",
        kind: "message",
        T: kie
      }, {
        no: 3,
        name: "linter_strategy_v2",
        kind: "message",
        T: gie
      }]),
      _ie = ws.makeMessageType("aiserver.v1.BugConfigResponse.LinterStrategyV1", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "try_trigger_on_save",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "wait_between_triggers_ms",
        kind: "scalar",
        T: 1
      }], {
        localName: "BugConfigResponse_LinterStrategyV1"
      }),
      gie = ws.makeMessageType("aiserver.v1.BugConfigResponse.LinterStrategyV2", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "wait_between_triggers_ms",
        kind: "scalar",
        T: 1
      }, {
        no: 3,
        name: "debounce_triggers_ms",
        kind: "scalar",
        T: 1
      }, {
        no: 4,
        name: "keep_lines_around_chunk",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "prevent_triggering_for_files_with_this_many_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "prevent_triggering_when_lints",
        kind: "scalar",
        T: 8
      }], {
        localName: "BugConfigResponse_LinterStrategyV2"
      }),
      kie = ws.makeMessageType("aiserver.v1.BugConfigResponse.BugBotV1", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "is_subsidized",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "background_call_frequency_ms",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "kill_switch",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "show_intrusive_notification_only_if_last_time_was_more_than_ms_ago",
        kind: "scalar",
        T: 1
      }, {
        no: 6,
        name: "background_diff_absolute_max_tokens",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "background_diff_min_min_token_threshold",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 8,
        name: "background_diff_min_max_token_threshold",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 9,
        name: "background_diff_last_commit_less_than_this_many_ms_ago",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 15,
        name: "background_unified_context_lines",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 16,
        name: "background_diff_include_uncommitted",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 10,
        name: "default_diff_context_lines",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 11,
        name: "diff_absolute_max_tokens",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 12,
        name: "custom_instructions_max_char_length",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 13,
        name: "default_fallback_iterations",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 14,
        name: "threshold_for_expensive_run_modal_cents",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 17,
        name: "cheap_model_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 18,
        name: "cheap_absolute_max_tokens",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 19,
        name: "expensive_absolute_max_tokens",
        kind: "scalar",
        T: 5,
        opt: !0
      }], {
        localName: "BugConfigResponse_BugBotV1"
      }),
      hie = ws.makeMessageType("aiserver.v1.HeapProfileConfig", () => [{
        no: 1,
        name: "sampling_interval",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "include_objects_collected_by_major_gc",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "include_objects_collected_by_minor_gc",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      fie = ws.makeMessageType("aiserver.v1.CpuProfileConfig", () => [{
        no: 1,
        name: "interval",
        kind: "scalar",
        T: 5
      }]),
      vie = ws.makeMessageType("aiserver.v1.ProfileConfig", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "heap",
        kind: "message",
        T: hie,
        opt: !0
      }, {
        no: 3,
        name: "cpu",
        kind: "message",
        T: fie,
        opt: !0
      }]),
      Eie = ws.makeMessageType("aiserver.v1.ProfileScheduleConfig", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "process",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "config_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "schedule",
        kind: "message",
        T: yie
      }, {
        no: 5,
        name: "activity_timeout",
        kind: "scalar",
        T: 5
      }]),
      yie = ws.makeMessageType("aiserver.v1.ProfileScheduleConfig.ScheduleConfig", () => [{
        no: 1,
        name: "interval",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "duration",
        kind: "scalar",
        T: 5
      }], {
        localName: "ProfileScheduleConfig_ScheduleConfig"
      }),
      Sie = ws.makeMessageType("aiserver.v1.ProfilingConfig", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "configs",
        kind: "message",
        T: vie,
        repeated: !0
      }, {
        no: 3,
        name: "schedules",
        kind: "message",
        T: Eie,
        repeated: !0
      }]);