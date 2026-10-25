"agent.v1.CreateAgentHostSessionRequest": {
          session_id: "SAFE",
          session_options: "SAFE",
          client_instance_id: "SAFE"
        },
        "agent.v1.AgentHostSessionOptions": {
          workspace_paths: "PATH",
          worktree_main_path: "PATH",
          is_glass_root: "SAFE",
          interaction_policy: "SAFE",
          owning_project: "CODE",
          local_subagent_limits: "SAFE",
          hosted_mcp_routing_enabled: "SAFE",
          hosted_mcp_local_grant_identifiers: "SAFE"
        },
        "agent.v1.AgentHostLocalSubagentLimits": {
          max_running: "SAFE"
        },
        "agent.v1.AgentHostOwningProject": {
          project_agent_id: "SAFE",
          project_name: "CODE"
        },
        "agent.v1.ListAgentHostSessionsRequest": {
          include_children: "SAFE",
          limit: "SAFE",
          parent_session_id: "SAFE",
          workspace_paths_filter: "PATH",
          match_any_workspace_root: "SAFE",
          owner_client_instance_id: "SAFE",
          include_owner_unrooted_sessions: "SAFE"
        },
        "agent.v1.WatchAgentHostSessionsRequest": {
          workspace_paths_filter: "PATH",
          match_any_workspace_root: "SAFE",
          owner_client_instance_id: "SAFE",
          include_owner_unrooted_sessions: "SAFE"
        },
        "agent.v1.HasAgentHostSessionRequest": {
          session_id: "SAFE"
        },
        "agent.v1.HasAgentHostSessionResponse": {
          exists: "SAFE"
        },
        "agent.v1.SessionParent": {
          parent_session_id: "SAFE",
          parent_tool_call_id: "SAFE",
          root_session_id: "SAFE"
        },
        "agent.v1.AgentHostSession": {
          session_id: "SAFE",
          forked_from_session_id: "SAFE",
          parent: "SAFE",
          title: "CODE",
          updated_at: "SAFE",
          model_id: "SAFE",
          running_turn_id: "SAFE",
          queued_turn_ids: "SAFE",
          workspace: "SAFE"
        },
        "agent.v1.AgentHostSubagentStarted": {
          turn_id: "SAFE",
          parent_tool_call_id: "SAFE",
          child_session_id: "SAFE",
          root_session_id: "SAFE"
        },
        "agent.v1.AgentHostSessionDeleted": {
          session_id: "SAFE"
        },
        "agent.v1.AgentHostWorkspace": {
          workspace_paths: "PATH",
          worktree_main_path: "PATH",
          display_path: "PATH"
        },
        "agent.v1.ListAgentHostSkillsRequest": {
          session_id: "SAFE",
          workspace_paths: "PATH",
          refresh: "SAFE"
        },
        "agent.v1.ListAgentHostSkillsResponse": {
          skills: "SAFE",
          scan_errors: "SAFE",
          workspace_paths: "PATH"
        },
        "agent.v1.AgentHostSkill": {
          skill: "SAFE",
          qualified_name: "PATH",
          is_default: "SAFE",
          source: "SAFE"
        },
        "agent.v1.AgentHostSkillScanError": {
          path: "PATH",
          message: "CODE"
        },
        "agent.v1.ListAgentHostModelsResponse": {
          default_model_id: "SAFE"
        },
        "agent.v1.AgentHostModel": {
          model_id: "SAFE",
          display_name: "SAFE"
        },
        "agent.v1.AgentHostModelParameter": {
          id: "SAFE",
          display_name: "SAFE"
        },
        "agent.v1.AgentHostModelParameterOption": {
          value: "SAFE",
          display_name: "SAFE"
        },
        "agent.v1.AgentHostRequestedModel": {
          model_id: "SAFE"
        },
        "agent.v1.ResolveAgentHostModelRequest": {
          model_id: "SAFE"
        },
        "agent.v1.ResolveAgentHostModelResponse": {
          unapplied_parameter_ids: "SAFE"
        },
        "agent.v1.AgentHostBackgroundTaskCompleted": {},
        "agent.v1.SendAgentHostMessageRequest": {
          session_id: "SAFE",
          text: "CODE",
          model_id: "SAFE",
          message_id: "SAFE",
          client_instance_id: "SAFE"
        },
        "agent.v1.SendAgentHostActionRequest": {
          session_id: "SAFE",
          model_id: "SAFE",
          replace_queued_turn_id: "SAFE",
          client_instance_id: "SAFE"
        },
        "agent.v1.SendAgentHostMessageResponse": {
          turn_id: "SAFE"
        },
        "agent.v1.SendAgentHostActionResponse": {
          turn_id: "SAFE"
        },
        "agent.v1.ForkAgentHostSessionRequest": {
          session_id: "SAFE",
          through_turn_id: "SAFE",
          workspace: "SAFE"
        },
        "agent.v1.ForkAgentHostSessionResponse": {
          session_id: "SAFE"
        },
        "agent.v1.AttachAgentHostSessionRequest": {
          session_id: "SAFE",
          client_instance_id: "SAFE",
          turn_id: "SAFE"
        },
        "agent.v1.UpdateAgentHostDaemonAuthRequest": {
          access_token: "CREDENTIALS",
          client_instance_id: "SAFE"
        },
        "agent.v1.UpdateAgentHostDaemonAuthResponse": {
          rejection_reason: "CODE"
        },
        "agent.v1.SetAgentHostSessionTitleRequest": {
          session_id: "SAFE",
          title: "CODE"
        },
        "agent.v1.SetAgentHostSessionTitleResponse": {},
        "agent.v1.PauseAgentHostGoalRequest": {
          session_id: "SAFE"
        },
        "agent.v1.ResumeAgentHostGoalRequest": {
          session_id: "SAFE"
        },
        "agent.v1.OpenAgentHostSurfaceChannelRequest": {
          client_instance_id: "SAFE",
          workspace_paths: "PATH"
        },
        "agent.v1.AgentHostSurfaceChannelHeartbeat": {
          epoch_ms: "SAFE"
        },
        "agent.v1.AgentHostSurfaceAuthRefreshRequest": {
          reason: "CODE"
        },
        "agent.v1.AgentHostSurfaceCallbackInvocation": {
          callback_id: "SAFE",
          session_id: "SAFE",
          target_client_instance_id: "SAFE",
          root_session_id: "SAFE"
        },
        "agent.v1.RespondAgentHostSurfaceCallbackRequest": {
          callback_id: "SAFE",
          client_instance_id: "SAFE"
        },
        "agent.v1.RespondAgentHostSurfaceCallbackResponse": {
          accepted: "SAFE"
        },
        "agent.v1.PushAgentHostSessionPermissionsRequest": {
          session_id: "SAFE",
          client_instance_id: "SAFE"
        },
        "agent.v1.PushAgentHostSessionPermissionsResponse": {
          accepted: "SAFE"
        },
        "agent.v1.AgentHostSurfaceCallbackError": {
          message: "CODE",
          code: "SAFE"
        },
        "agent.v1.AgentHostApprovalWriteDetails": {
          path: "PATH",
          reason: "CODE",
          is_new_file: "SAFE",
          diff_string: "CODE",
          before: "CODE",
          after: "CODE",
          block_reason: "SAFE"
        },
        "agent.v1.AgentHostApprovalReadDetails": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.AgentHostApprovalShellDetails": {
          command: "CODE",
          working_directory: "PATH",
          timeout: "SAFE",
          reason: "CODE",
          hook_source: "SAFE",
          is_sandbox_available: "SAFE",
          is_sandbox_enabled: "SAFE",
          can_allowlist: "SAFE",
          not_allowed_commands: "CODE",
          suggested_allowlist_entries: "CODE",
          smart_mode_approval_reason: "CODE",
          smart_mode_approval_request_id: "SAFE"
        },
        "agent.v1.AgentHostApprovalDeleteDetails": {
          path: "PATH"
        },
        "agent.v1.AgentHostApprovalMcpDetails": {
          name: "SAFE",
          tool_name: "SAFE",
          provider_identifier: "SAFE",
          args: "CODE",
          source: "SAFE",
          reason: "CODE",
          hook_source: "SAFE",
          can_allowlist: "SAFE",
          smart_mode_approval_reason: "CODE",
          smart_mode_approval_request_id: "SAFE"
        },
        "agent.v1.AgentHostApprovalOperation": {
          type: "SAFE"
        },
        "agent.v1.AgentHostApprovalRequest": {
          tool_call_id: "SAFE",
          offered_allowlist_entries: "CODE"
        },
        "agent.v1.AgentHostApprovalResult": {
          approved: "SAFE",
          reason: "CODE",
          allowlist_entries: "CODE"
        },
        "agent.v1.AgentHostMcpElicitationRequest": {
          server_name: "SAFE",
          tool_name: "SAFE",
          tool_call_id: "SAFE"
        },
        "agent.v1.McpElicitationRequest": {
          request_id: "SAFE",
          message: "CODE",
          requested_schema_json: "CODE"
        },
        "agent.v1.McpElicitationResponse": {
          content: "CODE"
        },
        "agent.v1.AgentHostSurfacePermissionsPullRequest": {},
        "agent.v1.AgentHostSurfacePermissionsSnapshot": {},
        "agent.v1.AgentHostSurfaceConversationSearchRequest": {},
        "agent.v1.AgentHostSurfaceConversationSearchResult": {},
        "agent.v1.AgentHostSurfaceFileChangeNotify": {
          path: "PATH",
          before: "CODE",
          after: "CODE",
          tool_call_id: "SAFE"
        },
        "agent.v1.AgentHostSurfaceHookRequest": {
          step: "SAFE"
        },
        "agent.v1.AgentHostSurfaceHookResult": {},
        "agent.v1.AgentHostSurfaceGitRequest": {},
        "agent.v1.AgentHostSurfaceGitResult": {},
        "agent.v1.AgentHostSurfaceCanvasRequest": {},
        "agent.v1.AgentHostSurfaceCanvasResult": {},
        "agent.v1.AgentHostSurfacePluginsRequest": {},
        "agent.v1.AgentHostSurfacePluginsResult": {},
        "agent.v1.AgentHostSurfaceAgentStoreRequest": {},
        "agent.v1.AgentHostSurfaceAgentStoreResult": {},
        "agent.v1.AgentHostCCPluginSourceInfo": {
          name: "SAFE",
          marketplace: "SAFE",
          github_repo: "PATH",
          git_url: "PATH",
          local_path: "PATH",
          version: "SAFE",
          raw: "CODE"
        },
        "agent.v1.AgentHostCursorPluginSourceInfo": {
          name: "SAFE",
          version: "SAFE",
          plugin_db_id: "SAFE",
          configured_variables: "CREDENTIALS",
          marketplace: "SAFE",
          marketplace_db_id: "SAFE"
        },
        "agent.v1.AgentHostUserLocalPluginSourceInfo": {
          name: "SAFE",
          local_path: "PATH"
        },
        "agent.v1.AgentHostExtensionPluginSourceInfo": {
          name: "SAFE",
          local_path: "PATH",
          extension_id: "SAFE"
        },
        "agent.v1.AgentHostPluginIdentifier": {},
        "agent.v1.AgentHostPluginDescriptor": {
          install_path: "PATH",
          load_error: "CODE",
          display_name: "SAFE",
          version: "SAFE",
          description: "CODE",
          author_name: "SAFE",
          configured_variables: "CREDENTIALS"
        },
        "agent.v1.AgentHostPluginLoadFailure": {
          plugin_name: "SAFE",
          plugin_id: "SAFE",
          plugin_db_id: "SAFE",
          marketplace_name: "SAFE",
          error_message: "CODE"
        },
        "agent.v1.AgentHostPluginsSnapshotArgs": {},
        "agent.v1.AgentHostPluginsSnapshotResult": {},
        "agent.v1.AgentHostPluginsReloadArgs": {},
        "agent.v1.AgentHostPluginsReloadResult": {},
        "agent.v1.AgentHostAgentStoreExtraEnvArgs": {
          session_id: "SAFE",
          conversation_id: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreExtraEnvResult": {
          env: "CREDENTIALS"
        },
        "agent.v1.AgentHostAgentStoreSkillRootsArgs": {},
        "agent.v1.AgentHostAgentStoreSkillRootsResult": {
          skill_dirs: "PATH",
          user_home_directory: "PATH"
        },
        "agent.v1.AgentHostAgentStoreApplySubagentMountsArgs": {
          parent_conversation_id: "SAFE",
          child_conversation_id: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreApplySubagentMountsResult": {
          inherited_source_ids: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreClearSubagentMountsArgs": {
          child_conversation_id: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreClearSubagentMountsResult": {},
        "agent.v1.AgentHostAgentStoreFlushSubagentArgs": {
          agent_ids: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreFlushSubagentResult": {},
        "agent.v1.AgentHostAgentStoreScopePathsArgs": {
          agent_id: "SAFE",
          mount: "SAFE",
          sync_agent_path: "PATH"
        },
        "agent.v1.AgentHostAgentStoreScopeDescriptor": {
          scope: "SAFE",
          path: "PATH",
          root_link_policy: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreScopeUnavailable": {
          scope: "SAFE",
          reason: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreScopePathsResult": {},
        "agent.v1.AgentHostAgentStoreConflictNoticeEvent": {
          event_id: "SAFE",
          journal_epoch: "SAFE",
          kind: "SAFE",
          store_id: "SAFE",
          original_rel_path: "PATH",
          conflict_rel_path: "PATH",
          original_abs_path: "PATH",
          conflict_abs_path: "PATH",
          scope_kind: "SAFE",
          source: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticeSyncAndPeekArgs": {
          conversation_id: "SAFE",
          written_paths: "PATH"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticePeekArgs": {
          conversation_id: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticeAckArgs": {
          event_ids: "SAFE",
          conversation_id: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticeReleaseArgs": {
          event_ids: "SAFE",
          conversation_id: "SAFE"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticeNoteDeferredArgs": {
          conversation_id: "SAFE",
          written_paths: "PATH"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticeCompleted": {
          reminder: "CODE"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticeTimedOut": {
          reminder: "CODE"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticeFailed": {
          error: "CODE"
        },
        "agent.v1.AgentHostAgentStoreConflictNoticeEmpty": {},
        "agent.v1.AgentHostAgentStoreConflictNoticeCount": {},
        "agent.v1.AgentHostAgentStoreConflictNoticeResult": {},
        "agent.v1.AgentHostSurfaceMcpWriterRequest": {},
        "agent.v1.AgentHostSurfaceMcpWriterResult": {},
        "agent.v1.AgentHostSurfaceCloudSubagentCreateOrResume": {},
        "agent.v1.AgentHostSurfaceCloudSubagentRun": {
          agent_id: "SAFE"
        },
        "agent.v1.AgentHostSurfaceCloudSubagentRequest": {},
        "agent.v1.AgentHostSurfaceCloudSubagentCreateOrResumeResult": {
          agent_id: "SAFE"
        },
        "agent.v1.AgentHostSurfaceCloudSubagentCompleted": {
          final_message: "CODE",
          tool_call_count: "SAFE"
        },
        "agent.v1.AgentHostSurfaceCloudSubagentBackground": {
          background_reason: "SAFE",
          transcript_path: "PATH",
          final_message: "CODE",
          tool_call_count: "SAFE"
        },
        "agent.v1.AgentHostSurfaceCloudSubagentAborted": {
          error: "CODE"
        },
        "agent.v1.AgentHostSurfaceCloudSubagentFailed": {
          error: "CODE"
        },
        "agent.v1.AgentHostSurfaceCloudSubagentRunResult": {},
        "agent.v1.AgentHostSurfaceCloudSubagentResult": {},
        "agent.v1.AgentHostSurfaceSavedModelParametersRequest": {
          model_id: "SAFE",
          max_mode: "SAFE",
          root_session_id: "SAFE"
        },
        "agent.v1.AgentHostSurfaceSavedModelParametersResult": {},
        "agent.v1.AgentHostSurfaceRequiredGlobalCommandsRequest": {
          subagent_type: "SAFE",
          root_session_id: "SAFE"
        },
        "agent.v1.AgentHostSurfaceRequiredGlobalCommandsResult": {},
        "agent.v1.AgentHostSurfaceFindSubagentRequest": {},
        "agent.v1.AgentHostSurfaceFindSubagentResult": {},
        "agent.v1.AgentHostDurableSubagentInvocationRecord": {
          parent_session_id: "SAFE",
          root_session_id: "SAFE",
          parent_tool_call_id: "SAFE",
          child_session_id: "SAFE",
          kind: "SAFE",
          outcome: "CODE"
        },
        "agent.v1.AgentHostSurfaceGlobalCommand": {
          name: "SAFE",
          content: "CODE"
        },
        "agent.v1.AgentHostSurfaceRequestContextRequest": {},
        "agent.v1.AgentHostSurfaceRequestContextResult": {},
        "agent.v1.AgentExecPermissions": {
          allow: "CODE",
          deny: "CODE",
          approval_mode: "SAFE",
          read_boundary: "SAFE",
          user_sandbox_data_folder_name: "SAFE",
          dashboard_terminal_allowlist_overridden_by_permissions_file: "SAFE",
          smart_allowlist_enabled: "SAFE",
          smart_allowlist_denylist: "CODE",
          prompt_workspace_writes: "SAFE"
        },
        "agent.v1.GetAgentHostSessionBlobsRequest": {
          session_id: "SAFE",
          blob_ids: "SAFE",
          max_response_bytes: "SAFE"
        },
        "agent.v1.AgentHostSessionBlob": {
          blob_id: "SAFE",
          data: "CODE"
        },
        "agent.v1.GetAgentHostSessionBlobsResponse": {
          missing_blob_ids: "SAFE",
          oversize_blob_ids: "SAFE",
          remaining_blob_ids: "SAFE"
        },
        "agent.v1.ReadAgentHostFileRequest": {
          path: "PATH"
        },
        "agent.v1.AgentHostFileChunk": {
          data: "CODE"
        },
        "agent.v1.GetAgentHostDaemonInfoRequest": {
          expected_api_schema_revision: "SAFE"
        },
        "agent.v1.GetAgentHostDaemonInfoResponse": {
          daemon_version: "SAFE",
          api_schema_revision: "SAFE",
          listen_address: "PATH",
          build_identity: "SAFE",
          capabilities: "SAFE"
        },
        "agent.v1.ShutdownAgentHostDaemonRequest": {
          reason: "CODE"
        },
        "agent.v1.AgentHostTurnStarted": {
          turn_id: "SAFE"
        },
        "agent.v1.AgentHostTurnInteractionsSuperseded": {
          turn_id: "SAFE"
        },
        "agent.v1.AgentHostTurnLifecycle": {
          turn_id: "SAFE"
        },
        "agent.v1.AgentHostTurnRuntimeSelected": {
          runtime: "SAFE",
          reason: "SAFE"
        },
        "agent.v1.AgentHostResponseMetadata": {
          server_region: "SAFE",
          transport_mode: "SAFE"
        },
        "agent.v1.WatchAgentHostSessionTurnLifecycleRequest": {
          session_id: "SAFE"
        },
        "agent.v1.WatchAgentHostTurnsRequest": {
          client_instance_id: "SAFE"
        },
        "agent.v1.AgentHostTurnEvent": {
          session_id: "SAFE"
        },
        "agent.v1.AgentHostReconnectTrigger": {
          error_class: "SAFE",
          connect_code_name: "SAFE",
          originating_request_id: "SAFE",
          attempt_request_id: "SAFE",
          endpoint_url: "CODE",
          transport_failure_kind: "SAFE",
          transport_mode: "SAFE",
          loop: "SAFE"
        },
        "agent.v1.AgentHostGatewayRequest": {
          request_id: "SAFE",
          gateway_request_id: "SAFE",
          model_id: "SAFE",
          error_name: "SAFE"
        },
        "agent.v1.AgentHostTurnAwaitingInput": {
          turn_id: "SAFE",
          request_id: "SAFE",
          interaction_id: "SAFE"
        },
        "agent.v1.AgentHostInteractionResolved": {
          turn_id: "SAFE",
          interaction_id: "SAFE"
        },
        "agent.v1.AgentHostInteractionCancelled": {
          reason: "CODE"
        },
        "agent.v1.AgentHostInteractionFailed": {
          error: "CODE"
        },
        "agent.v1.AgentHostPendingInteraction": {
          interaction_id: "SAFE",
          turn_id: "SAFE"
        },
        "agent.v1.WatchAgentHostSessionInteractionsRequest": {
          session_id: "SAFE"
        },
        "agent.v1.AgentHostTurnSettled": {
          turn_id: "SAFE",
          outcome: "SAFE",
          detail: "CODE",
          error: "CODE",
          stop_reason: "SAFE"
        },
        "agent.v1.AgentHostTurnError": {
          kind: "SAFE",
          title: "CODE",
          detail: "CODE",
          is_retryable: "SAFE",
          connect_code: "SAFE",
          inference_request_error_type: "SAFE",
          request_id: "SAFE",
          error_details: "CODE",
          action: "SAFE"
        },
        "agent.v1.AgentHostTurnOptions": {
          generation_uuid: "SAFE",
          custom_system_prompt: "CODE",
          enable_agent_retries: "SAFE",
          fixed_retry_delay_ms: "SAFE",
          endless_retries: "SAFE",
          agent_session_id: "SAFE",
          is_running_in_test: "SAFE",
          stall_advisory_timeout_ms: "SAFE",
          stall_fail_timeout_ms: "SAFE",
          request_context_blob_transport_mode: "SAFE",
          request_context_blob_max_bytes: "SAFE",
          request_context_dynamic_inline_max_bytes: "SAFE",
          blob_encryption_key: "CREDENTIALS",
          request_headers: {
            key: "SAFE",
            value: "CREDENTIALS"
          },
          system_prompt_spec: "CODE",
          max_steps: "SAFE",
          allowed_tools: "SAFE",
          excluded_tools: "SAFE",
          can_create_cloud_subagents: "SAFE",
          started_as_new_project: "SAFE",
          first_project_onboarding: "SAFE",
          harness: "SAFE",
          subagent_smart_mode_auto_run: "SAFE",
          local_loop_gate_enabled: "SAFE",
          private_inference_turned_off_model_ids: "SAFE"
        },
        "agent.v1.DeleteAgentHostSessionRequest": {
          session_id: "SAFE"
        },
        "agent.v1.InterruptAgentHostTurnRequest": {
          session_id: "SAFE",
          turn_id: "SAFE",
          reason: "CODE"
        },
        "agent.v1.CancelQueuedAgentHostTurnRequest": {
          session_id: "SAFE",
          turn_id: "SAFE",
          reason: "CODE"
        },
        "agent.v1.ReorderQueuedAgentHostTurnsRequest": {
          session_id: "SAFE",
          turn_ids: "SAFE"
        },
        "agent.v1.EditQueuedAgentHostTurnRequest": {
          session_id: "SAFE",
          turn_id: "SAFE"
        },
        "agent.v1.QueuedAgentHostUserMessageEdit": {
          text: "CODE"
        },
        "agent.v1.QueuedAgentHostShellCommandEdit": {
          command: "CODE"
        },
        "agent.v1.RespondToAgentHostInteractionRequest": {
          session_id: "SAFE",
          interaction_id: "SAFE"
        },
        "agent.v1.AgentHostBackgroundWork": {
          id: "SAFE",
          kind: "SAFE",
          state: "SAFE",
          owner_id: "SAFE",
          metadata: {
            key: "SAFE",
            value: "CODE"
          }
        },
        "agent.v1.WatchAgentHostSessionBackgroundWorkRequest": {
          session_id: "SAFE",
          kind: "SAFE",
          state: "SAFE",
          owner_id: "SAFE"
        },
        "agent.v1.AbortAgentHostBackgroundWorkRequest": {
          session_id: "SAFE",
          work_id: "SAFE"
        },
        "agent.v1.AbortAllAgentHostBackgroundWorkRequest": {
          session_id: "SAFE",
          kind: "SAFE",
          state: "SAFE",
          owner_id: "SAFE"
        },
        "agent.v1.WatchAgentHostSessionShellOutputRequest": {
          session_id: "SAFE",
          shell_id: "SAFE"
        },
        "agent.v1.AgentHostShellOutputSnapshot": {
          shell_id: "SAFE",
          command: "CODE",
          cwd: "PATH",
          buffered_output: "CODE",
          tool_call_id: "SAFE",
          title: "CODE"
        },
        "agent.v1.AgentHostShellOutputChunk": {
          shell_id: "SAFE",
          stdout: "CODE",
          stderr: "CODE"
        },
        "agent.v1.AgentHostShellLifecycle": {
          shell_id: "SAFE",
          abort_reason: "CODE"
        },
        "agent.v1.WriteAgentHostSessionShellInputRequest": {
          session_id: "SAFE",
          shell_id: "SAFE",
          data: "CODE"
        },
        "agent.v1.NameAgentRequest": {
          user_message: "CODE"
        },
        "agent.v1.NameAgentResponse": {
          name: "CODE"
        },
        "agent.v1.UpdateConversationMetadataRequest": {
          conversation_id: "SAFE",
          name: "CODE",
          workspace_paths: "PATH"
        },
        "agent.v1.UpdateConversationMetadataResponse": {},
        "agent.v1.ListLocalSubscriptionToolsRequest": {
          conversation_id: "SAFE"
        },
        "agent.v1.ListLocalSubscriptionToolsResponse": {},
        "agent.v1.LocalSubscriptionToolDefinition": {
          tool_name: "SAFE",
          description: "SAFE",
          input_schema_json: "SAFE"
        },
        "agent.v1.CallLocalSubscriptionToolRequest": {
          conversation_id: "SAFE",
          tool_name: "SAFE",
          tool_args_json: "CODE"
        },
        "agent.v1.CallLocalSubscriptionToolResponse": {
          result_json: "CODE",
          is_error: "SAFE",
          watch_expires_at_unix_ms: "SAFE"
        },
        "agent.v1.SubscriptionDeliveryEntry": {
          subscription_id: "SAFE",
          event_id: "SAFE",
          inbox_rel_path: "PATH"
        },
        "agent.v1.SubscriptionRemovedEntry": {
          subscription_id: "SAFE",
          inbox_rel_path: "PATH"
        },
        "agent.v1.LocalAgentMailboxEntry": {
          local_agent_mailbox_entry_id: "SAFE"
        },
        "agent.v1.StreamLocalAgentMailboxRequest": {},
        "agent.v1.StreamLocalAgentMailboxRequest.ConversationCursor": {
          conversation_id: "SAFE",
          after_offset: "SAFE"
        },
        "agent.v1.LocalAgentMailboxDelivery": {
          conversation_id: "SAFE",
          offset: "SAFE"
        },
        "agent.v1.LocalAgentMailboxGap": {
          conversation_id: "SAFE",
          after_offset: "SAFE",
          resume_offset: "SAFE",
          reason: "SAFE"
        },
        "agent.v1.LocalAgentMailboxEnded": {
          conversation_id: "SAFE",
          reason: "SAFE"
        },
        "agent.v1.StreamLocalAgentMailboxHeartbeat": {},
        "agent.v1.StreamLocalAgentMailboxResponse": {},
        "agent.v1.GetPromptContextUsageRequest": {
          conversation_id: "SAFE",
          root_prompt_messages_json: "SAFE",
          self_contained: "SAFE"
        },
        "agent.v1.GetPromptContextUsageResponse": {
          unavailable_blob_count: "SAFE"
        },
        "agent.v1.CreateTranscriptOverviewRequest": {
          formatted_conversation: "CODE"
        },
        "agent.v1.CreateTranscriptOverviewResponse": {
          overview: "CODE"
        },
        "agent.v1.GetUsableModelsRequest": {
          custom_model_ids: "SAFE"
        },
        "agent.v1.GetAllowedModelIntentsResponse": {
          model_intents: "SAFE"
        },
        "agent.v1.ShellCommandParsingResult.Redirect": {
          operator: "SAFE",
          target_node_type: "SAFE",
          target_text: "PATH"
        },
        "agent.v1.GetWorkerIdResponse": {
          worker_id: "SAFE"
        },
        "agent.v1.WatchStatusResponse": {
          worker_id: "SAFE",
          status: "SAFE",
          connected: "SAFE",
          claimed: "SAFE",
          reports_bridge_acceptance: "SAFE",
          refusal: "SAFE",
          refusal_detail: "SAFE"
        },
        "agent.v1.BlobEntry": {
          id: "SAFE",
          value: "CODE"
        },
        "agent.v1.HookAdditionalContext": {
          hook_event_name: "SAFE",
          content: "CODE"
        },
        "agent.v1.SubmittedCustomMode": {
          id: "PATH",
          label: "SAFE",
          source: "SAFE",
          source_path: "PATH",
          source_hash: "SAFE",
          managed_skill_id: "SAFE",
          plugin_id: "SAFE",
          plugin_snapshot_token: "CREDENTIALS"
        },
        "agent.v1.CustomModeDescriptor": {
          id: "PATH",
          label: "SAFE",
          description: "CODE",
          icon: "SAFE",
          color: "SAFE",
          source: "SAFE",
          source_path: "PATH",
          source_hash: "SAFE",
          managed_skill_id: "SAFE",
          plugin_id: "SAFE",
          plugin_snapshot_token: "CREDENTIALS"
        },
        "agent.v1.SubmittedExitedCustomMode": {
          id: "PATH",
          label: "SAFE"
        },
        "agent.v1.PreFetchedBlob": {
          id: "SAFE",
          value: "CODE"
        },
        "agent.v1.UploadConversationBlobsRequest": {
          conversation_id: "SAFE",
          chunk_index: "SAFE",
          total_chunks: "SAFE"
        },
        "agent.v1.UploadConversationBlobsResponse": {},
        "agent.v1.LocalPromptQualityInvocation": {
          invocation_id: "SAFE",
          attempt_request_id: "SAFE",
          attempt: "SAFE",
          started_at: "SAFE",
          completed_at: "SAFE",
          model_id: "SAFE",
          provider_name: "SAFE",
          status: "SAFE",
          messages: "CODE",
          response_messages: "CODE",
          tools_json: "CODE",
          prompt_tokens: "SAFE",
          completion_tokens: "SAFE",
          total_tokens: "SAFE",
          token_limit: "SAFE",
          error_message: "CODE",
          prompt_tag: "SAFE",
          feature_type: "SAFE"
        },
        "agent.v1.UploadLocalAgentRunToPromptQualityRequest": {
          schema_version: "SAFE",
          generation_uuid: "SAFE",
          conversation_id: "SAFE",
          payload_digest: "SAFE",
          terminal_status: "SAFE",
          created_at: "SAFE"
        },
        "agent.v1.UploadLocalAgentRunToPromptQualityResponse": {
          request_id: "SAFE",
          primary_invocation_id: "SAFE"
        },
        "agent.v1.GetSignedUrlForAttachedMediaRequest": {
          key: "SAFE",
          mime_type: "SAFE",
          conversation_id: "SAFE",
          content_length_bytes: "SAFE"
        },
        "agent.v1.GetSignedUrlForAttachedMediaResponse": {
          key: "SAFE",
          post_url: "CREDENTIALS",
          post_fields: {
            key: "SAFE",
            value: "CREDENTIALS"
          },
          put_url: "CREDENTIALS",
          get_url: "CREDENTIALS",
          expires_at_unix_ms: "SAFE",
          refresh_after_unix_ms: "SAFE"
        },
        "agent.v1.NotifyConversationCloneRequest": {
          conversation_id: "SAFE",
          source_conversation_id: "SAFE",
          source_request_id: "SAFE"
        },
        "agent.v1.NotifyConversationCloneResponse": {},
        "agent.v1.GetNewChatNudgeLegacyModelPickerRequest": {
          current_model: "SAFE",
          max_mode: "SAFE"
        },
        "agent.v1.GetNewChatNudgeLegacyModelPickerResponse": {},
        "agent.v1.NudgeBumpVariant": {
          banner_message: "SAFE",
          banner_description: "SAFE"
        },
        "agent.v1.NudgeAskVariant": {
          popup_message: "SAFE",
          accept_label: "SAFE"
        },
        "agent.v1.NudgeSilentSwitchVariant": {},
        "agent.v1.NewChatNudge": {
          nudge_id: "SAFE",
          target_model: "SAFE",
          experiment_name: "SAFE"
        },
        "agent.v1.GetNewChatNudgeParameterizedModelPickerRequest": {},
        "agent.v1.GetNewChatNudgeParameterizedModelPickerResponse": {},
        "agent.v1.NewChatNudgeV2": {
          nudge_id: "SAFE",
          experiment_name: "SAFE"
        },
        "agent.v1.IdeEditorsStateFile": {
          relative_path: "PATH",
          absolute_path: "PATH",
          current_line_text: "CODE"
        },
        "agent.v1.TaskArgs": {
          description: "CODE",
          prompt: "CODE",
          model: "SAFE",
          resume: "SAFE",
          agent_id: "SAFE",
          attachments: "PATH",
          mode: "SAFE",
          responding_to_message_ids: "SAFE",
          environment: "SAFE"
        },
        "agent.v1.TaskToolCall": {
          cloud_agent_bc_id: "SAFE"
        },
        "agent.v1.TaskToolCallArgsProto": {
          description: "CODE",
          prompt: "CODE",
          model: "SAFE",
          subagent_type: "SAFE",
          resume: "SAFE",
          attachments: "PATH",
          environment: "SAFE",
          cloud_base_branch: "SAFE",
          cloud_requested_environment_build_id: "SAFE",
          interrupt: "SAFE"
        },
        "agent.v1.NewCloudVmTarget": {
          environment_build_id: "SAFE",
          base_branch: "SAFE"
        },
        "agent.v1.SelfHostedWorkerTarget": {
          worker_id: "SAFE"
        },
        "agent.v1.SelfHostedPoolTarget": {
          pool: "SAFE"
        },
        "agent.v1.SelfHostedWorkerLabel": {
          key: "SAFE",
          value: "SAFE"
        },
        "agent.v1.CloudSubagentInheritedContext": {
          automation_run_bc_id: "SAFE",
          inline_mcp_config_json: "CREDENTIALS",
          resolved: "SAFE",
          inline_mcp_config_blob_id: "SAFE",
          team_mcp_server_names: "SAFE"
        },
        "agent.v1.PreparedTaskSubagent": {
          subagent_id: "SAFE",
          subagent_type_name: "SAFE",
          analytics_subagent_type: "SAFE",
          resolved_model_id: "SAFE",
          subagent_request_id: "SAFE",
          tool_call_id: "SAFE",
          parent_request_id: "SAFE",
          root_parent_request_id: "SAFE",
          task_prompt: "CODE",
          task_description: "CODE",
          plugin: "SAFE",
          marketplace: "SAFE",
          plugin_id: "SAFE",
          marketplace_id: "SAFE",
          subagent_source: "SAFE",
          parent_model_name: "SAFE",
          result_suffix: "CODE",
          configured_steps: "SAFE",
          tool_name: "SAFE",
          provider_tool_name: "SAFE",
          prepared_timestamp_unix_ms: "SAFE",
          cloud_subagent_bc_id: "SAFE",
          usage_uuid: "SAFE"
        },
        "agent.v1.TaskSuccess": {
          agent_id: "SAFE",
          result_suffix: "CODE",
          transcript_path: "PATH"
        },
        "agent.v1.TaskError": {
          error: "CODE"
        },
        "agent.v1.ToolCall": {
          hook_additional_contexts: "CODE",
          tool_call_id: "SAFE"
        },
        "agent.v1.PiTruncation": {
          truncated_by: "SAFE"
        },
        "agent.v1.PiReadToolArgs": {
          path: "PATH"
        },
        "agent.v1.PiReadToolSuccess": {
          output: "CODE"
        },
        "agent.v1.PiReadToolError": {
          error: "CODE"
        },
        "agent.v1.PiBashToolArgs": {
          command: "CODE"
        },
        "agent.v1.PiBashToolSuccess": {
          output: "CODE",
          full_output_path: "PATH"
        },
        "agent.v1.PiBashToolError": {
          error: "CODE",
          full_output_path: "PATH"
        },
        "agent.v1.PiEditReplacement": {
          old_text: "CODE",
          new_text: "CODE"
        },
        "agent.v1.PiEditToolArgs": {
          path: "PATH"
        },
        "agent.v1.PiEditToolSuccess": {
          output: "CODE",
          diff: "CODE",
          patch: "CODE"
        },
        "agent.v1.PiEditToolError": {
          error: "CODE"
        },
        "agent.v1.PiEditToolRejected": {
          reason: "CODE"
        },
        "agent.v1.PiWriteToolArgs": {
          path: "PATH",
          content: "CODE"
        },
        "agent.v1.PiWriteToolSuccess": {
          output: "CODE"
        },
        "agent.v1.PiWriteToolError": {
          error: "CODE"
        },
        "agent.v1.PiWriteToolRejected": {
          reason: "CODE"
        },
        "agent.v1.PiGrepToolArgs": {
          pattern: "CODE",
          path: "PATH",
          glob: "PATH"
        },
        "agent.v1.PiGrepToolSuccess": {
          output: "CODE"
        },
        "agent.v1.PiGrepToolError": {
          error: "CODE"
        },
        "agent.v1.PiFindToolArgs": {
          pattern: "PATH",
          path: "PATH"
        },
        "agent.v1.PiFindToolSuccess": {
          output: "PATH"
        },
        "agent.v1.PiFindToolError": {
          error: "CODE"
        },
        "agent.v1.PiLsToolArgs": {
          path: "PATH"
        },
        "agent.v1.PiLsToolSuccess": {
          output: "PATH"
        },
        "agent.v1.PiLsToolError": {
          error: "CODE"
        },
        "agent.v1.PiReadExecArgs": {
          path: "PATH"
        },
        "agent.v1.PiReadExecSuccess": {
          output: "CODE"
        },
        "agent.v1.PiReadExecError": {
          error: "CODE"
        },
        "agent.v1.PiBashExecArgs": {
          command: "CODE"
        },
        "agent.v1.PiBashExecSuccess": {
          output: "CODE",
          full_output_path: "PATH"
        },
        "agent.v1.PiBashExecError": {
          error: "CODE",
          full_output_path: "PATH"
        },
        "agent.v1.PiEditExecArgs": {
          path: "PATH"
        },
        "agent.v1.PiEditExecSuccess": {
          output: "CODE",
          diff: "CODE",
          patch: "CODE"
        }