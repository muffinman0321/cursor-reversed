"agent.v1.BackgroundSubagentAbortArgs": {
          subagent_id: "SAFE"
        },
        "agent.v1.BackgroundSubagentAbortSuccess": {
          subagent_id: "SAFE"
        },
        "agent.v1.BackgroundSubagentAbortError": {
          subagent_id: "SAFE",
          error: "CODE"
        },
        "agent.v1.WriteArgs": {
          path: "PATH",
          file_text: "CODE",
          tool_call_id: "SAFE",
          file_bytes: "CODE",
          encoding_hint: "SAFE"
        },
        "agent.v1.WriteSuccess": {
          path: "PATH",
          file_content_after_write: "CODE"
        },
        "agent.v1.WritePermissionDenied": {
          path: "PATH",
          directory: "PATH",
          operation: "SAFE",
          error: "CODE"
        },
        "agent.v1.WriteNoSpace": {
          path: "PATH"
        },
        "agent.v1.WriteError": {
          path: "PATH",
          error: "CODE"
        },
        "agent.v1.WriteRejected": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.StrReplaceArgs": {
          path: "PATH",
          old_text: "CODE",
          new_text: "CODE"
        },
        "agent.v1.StrReplaceSuccess": {
          path: "PATH",
          old_text: "CODE",
          new_text: "CODE"
        },
        "agent.v1.StrReplaceFileNotFound": {
          path: "PATH"
        },
        "agent.v1.StrReplaceReadPermissionDenied": {
          path: "PATH"
        },
        "agent.v1.StrReplaceWritePermissionDenied": {
          path: "PATH"
        },
        "agent.v1.StrReplaceNoMatch": {
          path: "PATH",
          old_text: "CODE"
        },
        "agent.v1.StrReplaceMultipleMatches": {
          path: "PATH",
          old_text: "CODE"
        },
        "agent.v1.StrReplaceRejected": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.StrReplaceError": {
          path: "PATH",
          error: "CODE"
        },
        "agent.v1.DiagnosticsArgs": {
          path: "PATH",
          tool_call_id: "SAFE"
        },
        "agent.v1.DiagnosticsSuccess": {
          path: "PATH"
        },
        "agent.v1.Diagnostic": {
          message: "CODE",
          source: "SAFE",
          code: "SAFE"
        },
        "agent.v1.DiagnosticsError": {
          path: "PATH",
          error: "CODE"
        },
        "agent.v1.DiagnosticsRejected": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.DiagnosticsFileNotFound": {
          path: "PATH"
        },
        "agent.v1.DiagnosticsPermissionDenied": {
          path: "PATH"
        },
        "agent.v1.CanvasDiagnosticsArgs": {
          path: "PATH",
          tool_call_id: "SAFE"
        },
        "agent.v1.CanvasDiagnosticsSuccess": {
          path: "PATH",
          diagnostics: "CODE"
        },
        "agent.v1.CanvasDiagnosticsError": {
          path: "PATH",
          error: "CODE"
        },
        "agent.v1.CanvasDiagnosticsResult": {
          canvas_id: "SAFE",
          title: "CODE",
          save_state: "SAFE",
          save_detail: "CODE"
        },
        "agent.v1.RepositoryIndexingInfo": {
          relative_workspace_path: "PATH",
          remote_urls: "PATH",
          remote_names: "PATH",
          repo_name: "PATH",
          repo_owner: "PATH",
          workspace_uri: "PATH",
          path_encryption_key: "CREDENTIALS"
        },
        "agent.v1.ExecServerMessage": {
          exec_id: "SAFE",
          machine_id: "SAFE"
        },
        "agent.v1.ExecClientMessage": {
          exec_id: "SAFE",
          hook_additional_contexts: "CODE"
        },
        "agent.v1.ExecClientThrow": {
          error: "CODE",
          stack_trace: "CODE",
          error_code: "SAFE"
        },
        "agent.v1.SpanContext": {
          trace_id: "SAFE",
          span_id: "SAFE",
          trace_state: "SAFE"
        },
        "agent.v1.Error": {
          message: "CODE"
        },
        "agent.v1.SandboxPolicy": {
          additional_readwrite_paths: "PATH",
          additional_readonly_paths: "PATH",
          debug_output_dir: "PATH",
          additional_read_paths: "PATH"
        },
        "agent.v1.NetworkPolicyLoggingConfig": {
          decision_log_path: "PATH",
          log_format: "SAFE"
        },
        "agent.v1.NetworkPolicy": {
          deny: "SAFE",
          allow: "SAFE"
        },
        "agent.v1.KeystrokeEvent": {
          display_text: "CODE"
        },
        "agent.v1.ZoomCandidate": {
          action_type: "SAFE",
          context: "CODE"
        },
        "agent.v1.IdlePeriod": {
          preceding_action_type: "SAFE",
          following_action_type: "SAFE"
        },
        "agent.v1.VideoCut": {
          reason: "CODE"
        },
        "agent.v1.DecisionInput": {
          video_path: "PATH"
        },
        "agent.v1.RecordingDataPackage": {
          raw_video_path: "PATH",
          polished_video_path: "PATH"
        },
        "agent.v1.GetBlobArgs": {
          blob_id: "SAFE"
        },
        "agent.v1.GetBlobResult": {
          blob_data: "CODE",
          error: "CODE"
        },
        "agent.v1.SetBlobArgs": {
          blob_id: "SAFE",
          blob_data: "CODE"
        },
        "agent.v1.KvServerMessage": {
          id: "SAFE"
        },
        "agent.v1.KvClientMessage": {
          id: "SAFE"
        },
        "agent.v1.TruncatedToolCall": {
          original_step_blob_id: "SAFE"
        },
        "agent.v1.ReadExecSuccess": {
          output_blob_id: "SAFE"
        },
        "agent.v1.InvocationContext": {
          blob_id: "SAFE"
        },
        "agent.v1.ConversationState": {
          root_prompt_messages_json: "CODE",
          pending_tool_calls: "CODE",
          file_states: {
            key: "PATH",
            value: "CODE"
          },
          plans: {
            key: "SAFE"
          },
          communicate_update_history: "CODE",
          communicate_update_states_by_parent_tool_call_id: {
            key: "SAFE",
            value: "CODE"
          },
          communicate_update_final_summary: "CODE",
          communicate_update_completed_subtitle: "CODE"
        },
        "agent.v1.SubagentPersistedState": {
          model_id: "SAFE",
          first_class_bc_id: "SAFE",
          cloud_requested_environment_build_id: "SAFE"
        },
        "agent.v1.CloudSubagentReference": {
          bc_id: "SAFE",
          transcript_path: "PATH"
        },
        "agent.v1.RequestedModel": {
          api_key_credentials: "CREDENTIALS",
          azure_credentials: "CREDENTIALS",
          bedrock_credentials: "CREDENTIALS",
          model_id: "SAFE"
        },
        "agent.v1.RequestedModel.ModelParameterValue": {
          id: "SAFE",
          value: "CODE"
        },
        "agent.v1.SubagentModelOverride": {
          subagent_type: "SAFE"
        },
        "agent.v1.SummaryCompletedUpdate": {
          hook_message: "CODE"
        },
        "agent.v1.PreCompactRequestQuery": {
          trigger: "SAFE",
          conversation_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE"
        },
        "agent.v1.PreCompactRequestResponse": {
          user_message: "CODE"
        },
        "agent.v1.PreToolUseRequestQuery": {
          tool_name: "SAFE",
          tool_input: "CODE",
          tool_use_id: "SAFE",
          cwd: "PATH",
          conversation_id: "SAFE",
          parent_tool_call_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE"
        },
        "agent.v1.PreToolUseRequestResponse": {
          permission: "SAFE",
          user_message: "CODE",
          agent_message: "CODE",
          updated_input: "CODE",
          additional_context: "CODE"
        },
        "agent.v1.PostToolUseRequestQuery": {
          tool_name: "SAFE",
          tool_input: "CODE",
          tool_output: "CODE",
          duration_ms: "SAFE",
          tool_use_id: "SAFE",
          cwd: "PATH",
          conversation_id: "SAFE",
          parent_tool_call_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE"
        },
        "agent.v1.PostToolUseRequestResponse": {
          additional_context: "CODE"
        },
        "agent.v1.PostToolUseFailureRequestQuery": {
          tool_name: "SAFE",
          tool_input: "CODE",
          error_message: "CODE",
          failure_type: "SAFE",
          duration_ms: "SAFE",
          tool_use_id: "SAFE",
          is_interrupt: "SAFE",
          conversation_id: "SAFE",
          parent_tool_call_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE"
        },
        "agent.v1.PostToolUseFailureRequestResponse": {
          additional_context: "CODE"
        },
        "agent.v1.SubagentArgs": {
          tool_call_id: "SAFE",
          subagent_type: "SAFE",
          model_id: "SAFE",
          prompt: "CODE",
          readonly: "SAFE",
          resume_agent_id: "SAFE",
          fork_agent_id: "SAFE",
          root_parent_conversation_id: "SAFE",
          parent_conversation_id: "SAFE",
          api_key_credentials: "CREDENTIALS",
          azure_credentials: "CREDENTIALS",
          bedrock_credentials: "CREDENTIALS",
          mode: "SAFE",
          environment: "SAFE",
          cloud_base_branch: "SAFE"
        },
        "agent.v1.ClientContinuationConfig": {
          nudge_message: "SAFE",
          escape_message_template: "SAFE",
          children_completed_message_template: "SAFE"
        },
        "agent.v1.SubagentSuccess": {
          agent_id: "SAFE",
          final_message: "CODE",
          transcript_path: "PATH"
        },
        "agent.v1.SubagentError": {
          agent_id: "SAFE",
          error: "CODE"
        },
        "agent.v1.SubagentAwaitArgs": {
          agent_id: "SAFE"
        },
        "agent.v1.SubagentAwaitComplete": {
          agent_id: "SAFE",
          transcript_path: "PATH",
          final_message: "CODE"
        },
        "agent.v1.SubagentAwaitStillRunning": {
          agent_id: "SAFE",
          transcript_path: "PATH"
        },
        "agent.v1.SubagentAwaitNotFound": {
          agent_id: "SAFE"
        },
        "agent.v1.SubagentAwaitError": {
          agent_id: "SAFE",
          error: "CODE"
        },
        "agent.v1.SubagentStartRequestQuery": {
          subagent_id: "SAFE",
          subagent_type: "SAFE",
          task: "CODE",
          parent_conversation_id: "SAFE",
          tool_call_id: "SAFE",
          subagent_model: "SAFE",
          git_branch: "SAFE",
          conversation_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE"
        },
        "agent.v1.SubagentStartRequestResponse": {
          permission: "SAFE",
          user_message: "CODE",
          additional_context: "CODE"
        },
        "agent.v1.SubagentStopRequestQuery": {
          subagent_id: "SAFE",
          subagent_type: "SAFE",
          status: "SAFE",
          summary: "CODE",
          parent_conversation_id: "SAFE",
          error_message: "CODE",
          modified_files: "PATH",
          git_branch: "SAFE",
          conversation_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          task: "CODE",
          description: "CODE",
          model_id: "SAFE",
          model_params: "CODE",
          child_conversation_id: "SAFE"
        },
        "agent.v1.SubagentStopRequestResponse": {
          followup_message: "CODE",
          additional_context: "CODE"
        },
        "agent.v1.StopRequestQuery": {
          status: "SAFE",
          conversation_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE"
        },
        "agent.v1.StopRequestResponse": {
          followup_message: "CODE"
        },
        "agent.v1.BeforeSubmitPromptRequestQuery": {
          prompt: "CODE",
          conversation_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE",
          composer_mode: "SAFE"
        },
        "agent.v1.BeforeSubmitPromptAttachment": {
          type: "SAFE",
          file_path: "PATH"
        },
        "agent.v1.BeforeSubmitPromptRequestResponse": {
          user_message: "CODE",
          additional_context: "CODE"
        },
        "agent.v1.AfterAgentResponseRequestQuery": {
          text: "CODE",
          conversation_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE",
          input_tokens: "SAFE",
          output_tokens: "SAFE",
          cache_read_tokens: "SAFE",
          cache_write_tokens: "SAFE"
        },
        "agent.v1.AfterAgentThoughtRequestQuery": {
          text: "CODE",
          duration_ms: "SAFE",
          conversation_id: "SAFE",
          generation_id: "SAFE",
          model: "SAFE",
          model_id: "SAFE",
          model_params: "CODE"
        },
        "agent.v1.PrewarmRequest": {
          conversation_group_id: "SAFE",
          conversation_id: "SAFE",
          best_of_n_group_id: "SAFE",
          custom_system_prompt: "CODE",
          harness: "SAFE",
          computer_use_coordinate_mode: "SAFE",
          can_create_cloud_subagents: "SAFE",
          suppress_subagent_progress_update_tool: "SAFE",
          agent_session_id: "SAFE",
          subagent_type_name: "CODE",
          client_llm_gateway_credential: "CREDENTIALS"
        },
        "agent.v1.ExecRequest": {
          command: "CODE",
          cwd: "PATH",
          args: "CODE",
          environment: {
            key: "SAFE",
            value: "CODE"
          }
        },
        "agent.v1.StdoutEvent": {
          data: "CODE"
        },
        "agent.v1.StderrEvent": {
          data: "CODE"
        },
        "agent.v1.ListDirectoryRequest": {
          path: "PATH"
        },
        "agent.v1.DirectoryEntry": {
          name: "PATH",
          path: "PATH"
        },
        "agent.v1.ReadTextFileRequest": {
          path: "PATH"
        },
        "agent.v1.ReadTextFileResponse": {
          content: "CODE"
        },
        "agent.v1.WriteTextFileRequest": {
          path: "PATH",
          content: "CODE"
        },
        "agent.v1.ReadBinaryFileRequest": {
          path: "PATH"
        },
        "agent.v1.ReadBinaryFileResponse": {
          content: "CODE"
        },
        "agent.v1.ReadFileRequest": {
          path: "PATH"
        },
        "agent.v1.ReadFileHeader": {
          real_path: "PATH"
        },
        "agent.v1.ReadFileResponse": {
          chunk: "CODE"
        },
        "agent.v1.ReadFileComplete": {
          sha256: "CODE"
        },
        "agent.v1.WriteBinaryFileRequest": {
          path: "PATH",
          content: "CODE"
        },
        "agent.v1.GetWorkspaceChangesHashRequest": {
          root_path: "PATH",
          base_ref: "SAFE"
        },
        "agent.v1.GetWorkspaceChangesHashResponse": {
          hash: "SAFE"
        },
        "agent.v1.BatchGetDiffItem": {
          fetch_branches: "SAFE",
          known_base_sha: "SAFE",
          known_head_sha: "SAFE",
          known_workspace_hash: "SAFE",
          use_cat_file_batch: "SAFE"
        },
        "agent.v1.BatchGetDiffResult": {
          fetched_branches: "SAFE",
          failed_branches: "SAFE",
          resolved_base_sha: "SAFE",
          resolved_head_sha: "SAFE",
          resolved_workspace_hash: "SAFE"
        },
        "agent.v1.BatchGetDiffError": {
          message: "CODE"
        },
        "agent.v1.RefreshGithubAccessTokenRequest": {
          github_access_token: "CREDENTIALS",
          hostname: "SAFE",
          repo_url: "SAFE",
          clone_username: "SAFE",
          rewrite_from_url: "SAFE"
        },
        "agent.v1.WarmRemoteAccessServerRequest": {
          commit: "SAFE",
          connection_token: "CREDENTIALS"
        },
        "agent.v1.DownloadCursorServerRequest": {
          commit: "SAFE"
        },
        "agent.v1.ExportFileRequest": {
          path: "PATH",
          workspace_root_path: "PATH"
        },
        "agent.v1.ExportFileResponse": {
          content_chunk: "CODE",
          metadata: "SAFE"
        },
        "agent.v1.ExportFileMetadata": {
          total_bytes: "SAFE"
        },
        "agent.v1.ArtifactUploadMetadata": {
          absolute_path: "PATH",
          artifact_relative_path: "PATH",
          last_error: "CODE",
          upload_id: "SAFE"
        },
        "agent.v1.ArtifactUploadInstruction": {
          absolute_path: "PATH",
          artifact_relative_path: "PATH",
          upload_url: "SAFE",
          method: "SAFE",
          headers: {
            key: "SAFE",
            value: "SAFE"
          },
          content_type: "SAFE",
          slack_upload_url: "SAFE",
          slack_file_id: "SAFE"
        },
        "agent.v1.ArtifactUploadDispatchResult": {
          absolute_path: "PATH",
          message: "CODE",
          slack_file_id: "SAFE"
        },
        "agent.v1.PersistArtifactToAgentStoreInstruction": {
          absolute_path: "PATH",
          artifact_relative_path: "PATH"
        },
        "agent.v1.PersistArtifactToAgentStoreResult": {
          absolute_path: "PATH",
          message: "CODE"
        },
        "agent.v1.RestoreArtifactInstruction": {
          absolute_path: "PATH",
          artifact_relative_path: "PATH",
          download_url: "CREDENTIALS"
        },
        "agent.v1.RestoreArtifactResult": {
          error_message: "CODE"
        },
        "agent.v1.GetMcpRefreshTokensResponse": {
          refresh_tokens: {
            key: "SAFE",
            value: "CREDENTIALS"
          }
        },
        "agent.v1.UpdateEnvironmentVariablesRequest": {
          env: {
            key: "SAFE",
            value: "CODE"
          }
        },
        "agent.v1.ScopedSecretValues": {
          values: {
            key: "SAFE",
            value: "CREDENTIALS"
          }
        },
        "agent.v1.SyncScopedSecretsRequest": {
          scope_id: "SAFE",
          revision: "SAFE"
        },
        "agent.v1.SyncScopedSecretsResponse": {
          revision: "SAFE"
        },
        "agent.v1.RunScopedOverlay": {
          run_id: "SAFE",
          holder: "SAFE"
        },
        "agent.v1.ReloadPluginsRequest": {
          reload_targets: "SAFE"
        },
        "agent.v1.InstallPluginArtifactRequest": {
          download_url: "CREDENTIALS",
          target_root: "PATH",
          artifact_digest: "SAFE"
        },
        "agent.v1.LoadMcpServersRequest": {
          mcp_config_json: "CREDENTIALS",
          remove_missing: "SAFE"
        },
        "agent.v1.LoadMcpServersResponse": {
          loaded_server_names: "SAFE"
        },
        "agent.v1.DesktopLeaseRequest": {
          acquire: "SAFE",
          release: "SAFE",
          get_state: "SAFE"
        },
        "agent.v1.DesktopLeaseAcquire": {
          actor_id: "SAFE"
        },
        "agent.v1.DesktopLeaseRelease": {
          actor_id: "SAFE"
        },
        "agent.v1.DesktopLeaseOwner": {
          kind: "SAFE",
          actor_id: "SAFE",
          expires_at_unix_ms: "SAFE"
        },
        "agent.v1.DesktopLeaseResponse": {
          status: "SAFE",
          owner: "SAFE",
          message: "SAFE"
        },
        "agent.v1.ResourceLimits": {
          scope: "SAFE",
          memory_limit_bytes: "SAFE",
          cpu_limit_mcores: "SAFE",
          disk_limit_bytes: "SAFE",
          workspace_path: "PATH",
          display_label: "CODE"
        },
        "agent.v1.ResourceSample": {
          sampled_at_ms: "SAFE",
          memory_used_bytes: "SAFE",
          memory_available_bytes: "SAFE",
          cpu_used_mcores: "SAFE",
          disk_used_bytes: "SAFE",
          pressure: "SAFE"
        },
        "agent.v1.GetResourceUsageRequest": {
          cursor: "SAFE",
          omit_history: "SAFE"
        },
        "agent.v1.GetResourceUsageResponse": {
          limits: "SAFE",
          current: "SAFE",
          history: "SAFE",
          next_cursor: "SAFE"
        },
        "agent.v1.CursorPackagePrompt": {
          name: "SAFE",
          file_path: "PATH"
        },
        "agent.v1.CursorPackage": {
          name: "SAFE",
          description: "CODE",
          folder_path: "PATH",
          parse_error: "CODE",
          readme_file_path: "PATH"
        },
        "agent.v1.McpToolNotFound": {
          name: "SAFE",
          available_tools: "SAFE",
          recovery: "SAFE"
        },
        "agent.v1.McpServerNotFound": {
          name: "SAFE",
          available_servers: "SAFE"
        },
        "agent.v1.Frame": {
          id: "SAFE",
          method: "SAFE",
          data: "CODE",
          error: "CODE",
          bc_id: "SAFE"
        },
        "agent.v1.Process": {
          shell: "SAFE",
          args: "CODE"
        },
        "agent.v1.SpawnPtyRequest": {
          cwd: "PATH",
          env: {
            key: "SAFE",
            value: "CODE"
          }
        },
        "agent.v1.SpawnPtyResponse": {
          pty_id: "SAFE"
        },
        "agent.v1.AttachPtyRequest": {
          pty_id: "SAFE",
          last_event_id: "SAFE"
        },
        "agent.v1.PtyEvent": {
          event_id: "SAFE"
        },
        "agent.v1.PtyData": {
          data: "CODE"
        },
        "agent.v1.SendInputRequest": {
          pty_id: "SAFE",
          data: "CODE"
        },
        "agent.v1.ResizePtyRequest": {
          pty_id: "SAFE"
        },
        "agent.v1.PtyInfo": {
          pty_id: "SAFE",
          shell: "SAFE",
          cwd: "PATH",
          process_args: "CODE"
        },
        "agent.v1.TerminatePtyRequest": {
          pty_id: "SAFE"
        },
        "agent.v1.TmuxSession": {
          session_id: "SAFE",
          session_name: "SAFE",
          display_name: "SAFE",
          cwd: "PATH",
          shell: "SAFE",
          process_args: "CODE"
        },
        "agent.v1.CreateTmuxSessionRequest": {
          session_name: "SAFE",
          display_name: "SAFE",
          cwd: "PATH",
          env: {
            key: "SAFE",
            value: "CODE"
          }
        },
        "agent.v1.KillTmuxSessionRequest": {
          session_id: "SAFE"
        },
        "agent.v1.AttachTmuxSessionRequest": {
          session_id: "SAFE"
        },
        "agent.v1.AttachTmuxSessionResponse": {
          pty_id: "SAFE"
        },
        "agent.v1.BlameByFilePathArgs": {
          file_path: "PATH"
        },
        "agent.v1.BlameByFilePathSuccess": {
          content: "CODE"
        },
        "agent.v1.BlameByFilePathError": {
          error_message: "CODE"
        },
        "agent.v1.ReportBugArgs": {
          title: "CODE",
          file: "PATH",
          start_line: "SAFE",
          end_line: "SAFE",
          description: "CODE",
          severity: "SAFE",
          category: "SAFE",
          rationale: "CODE"
        },
        "agent.v1.ReportBugSuccess": {
          output: "CODE"
        },
        "agent.v1.ReportBugError": {
          error_message: "CODE"
        },
        "agent.v1.BugfixResultItem": {
          bug_id: "SAFE",
          bug_title: "CODE",
          explanation: "CODE",
          severity: "SAFE"
        },
        "agent.v1.ReportBugfixResultsArgs": {
          summary: "CODE"
        },
        "agent.v1.ReportBugfixResultsError": {
          error: "CODE"
        },
        "agent.v1.SelectedImage.BlobIdWithData": {
          blob_id: "SAFE",
          data: "CODE"
        },
        "agent.v1.SelectedVideo.BlobIdWithData": {
          blob_id: "SAFE",
          data: "CODE"
        },
        "agent.v1.SelectedVideo.SignedUrl": {
          url: "CREDENTIALS",
          key: "SAFE",
          expires_at_unix_ms: "SAFE",
          refresh_after_unix_ms: "SAFE",
          conversation_id: "SAFE"
        },
        "agent.v1.SelectedVideo": {
          blob_id: "SAFE",
          data: "CODE",
          signed_url: "CREDENTIALS",
          uuid: "SAFE",
          path: "PATH",
          filename: "PATH",
          mime_type: "SAFE",
          materialize_to_filesystem: "SAFE"
        },
        "agent.v1.SelectedSubagent": {
          name: "SAFE"
        },
        "agent.v1.SelectedBrowser": {
          browser_id: "SAFE",
          url: "SAFE",
          page_title: "CODE"
        },
        "agent.v1.StartGrindExecutionArgs": {
          explanation: "CODE",
          tool_call_id: "SAFE"
        },
        "agent.v1.StartGrindExecutionError": {
          error: "CODE"
        },
        "agent.v1.StartGrindPlanningArgs": {
          explanation: "CODE",
          tool_call_id: "SAFE"
        },
        "agent.v1.StartGrindPlanningError": {
          error: "CODE"
        },
        "agent.v1.WebFetchArgs": {
          url: "SAFE",
          tool_call_id: "SAFE"
        },
        "agent.v1.WebFetchSuccess": {
          url: "SAFE",
          markdown: "CODE"
        },
        "agent.v1.WebFetchError": {
          url: "SAFE",
          error: "CODE"
        },
        "agent.v1.WebFetchRejected": {
          reason: "CODE"
        },
        "agent.v1.WebFetchRequestResponse.Rejected": {
          reason: "CODE"
        },
        "agent.v1.XSearchArgs": {
          query: "CODE",
          from_date: "SAFE",
          to_date: "SAFE",
          allowed_x_handles: "CODE",
          excluded_x_handles: "CODE"
        },
        "agent.v1.XSearchSuccess": {
          answer: "CODE"
        },
        "agent.v1.XSearchCitation": {
          url: "SAFE",
          title: "CODE"
        },
        "agent.v1.XSearchError": {
          error: "CODE"
        },
        "agent.v1.XSearchRejected": {
          reason: "CODE"
        },
        "agent.v1.PrManagementArgs": {
          tool_call_id: "SAFE"
        },
        "agent.v1.CreatePrAction": {
          title: "CODE",
          body: "CODE",
          base_branch: "PATH",
          branch_name: "PATH",
          add_labels: "PATH",
          repo_url: "PATH"
        },
        "agent.v1.UpdatePrAction": {
          pr_url: "SAFE",
          title: "CODE",
          body: "CODE",
          base_branch: "PATH",
          branch_name: "PATH",
          add_labels: "PATH",
          remove_labels: "PATH",
          repo_url: "PATH"
        },
        "agent.v1.PostCommentAction": {
          pr_url: "SAFE",
          branch_name: "PATH",
          body: "CODE",
          repo_url: "PATH",
          path: "PATH",
          side: "SAFE",
          reply_to_reference: "SAFE"
        },
        "agent.v1.ResolveCommentAction": {
          pr_url: "SAFE",
          branch_name: "PATH",
          repo_url: "PATH",
          comment_reference: "SAFE"
        },
        "agent.v1.GetCiStatusAction": {
          pr_url: "SAFE",
          branch_name: "PATH",
          repo_url: "PATH"
        },
        "agent.v1.SetPrStatusAction": {
          pr_url: "SAFE",
          branch_name: "PATH",
          repo_url: "PATH"
        },
        "agent.v1.MergePrAction": {
          pr_url: "SAFE",
          branch_name: "PATH",
          repo_url: "PATH",
          expected_head_sha: "SAFE",
          expected_member_head_shas: {
            key: "SAFE",
            value: "SAFE"
          }
        },
        "agent.v1.PrManagementSuccess": {
          pr_url: "SAFE",
          message: "CODE"
        },
        "agent.v1.PrManagementError": {
          error: "CODE"
        },
        "agent.v1.EditPrLabelsArgs": {
          tool_call_id: "SAFE",
          pr_url: "SAFE",
          add_labels: "PATH",
          remove_labels: "PATH"
        },
        "agent.v1.EditPrLabelsResult": {},
        "agent.v1.EditPrLabelsSuccess": {
          pr_url: "SAFE",
          pr_number: "SAFE",
          message: "CODE"
        },
        "agent.v1.EditPrLabelsError": {
          error: "CODE"
        },
        "agent.v1.EditPrLabelsToolCall": {},
        "agent.v1.PrManagementRejected": {
          reason: "CODE"
        },
        "agent.v1.PrManagementRegistered": {
          message: "CODE",
          title: "CODE",
          body: "CODE",
          base_branch: "PATH",
          branch_name: "PATH"
        },
        "agent.v1.PrManagementNeedsConfirmation": {
          message: "CODE",
          discovered_pr_url: "SAFE",
          discovered_pr_title: "CODE",
          branch_name: "PATH"
        },
        "agent.v1.PrManagementRequestResponse.Rejected": {
          reason: "CODE"
        },
        "agent.v1.UserGitContext": {
          username: "SAFE",
          email: "SAFE"
        },
        "agent.v1.ConnectScmArgs": {
          tool_call_id: "SAFE",
          github: "SAFE",
          gitlab: "SAFE",
          bitbucket: "SAFE",
          azure_devops: "SAFE",
          repo_url: "PATH",
          instance_host: "SAFE"
        },
        "agent.v1.ConnectScmGithub": {
          repository: "SAFE",
          ghe_application: "SAFE"
        },
        "agent.v1.ConnectScmGitlab": {
          instance_id: "SAFE"
        },
        "agent.v1.ConnectScmBitbucket": {
          instance_id: "SAFE"
        },
        "agent.v1.ConnectScmResult": {
          scm_target: "SAFE"
        },
        "agent.v1.ConnectScmRequestResponse.Approved": {
          scm_target: "SAFE"
        },
        "agent.v1.ConnectScmGithubRepository": {
          owner: "SAFE",
          repo: "SAFE"
        },
        "agent.v1.ConnectScmError": {
          error: "CODE"
        },
        "agent.v1.ConnectScmRejected": {
          reason: "CODE"
        },
        "agent.v1.ConnectScmRequestResponse.Rejected": {
          reason: "CODE",
          recorded_args: "SAFE"
        },
        "agent.v1.ConnectScmRequestResponse.Failed": {
          error: "CODE"
        },
        "agent.v1.McpAuthArgs": {
          server_identifier: "SAFE",
          tool_call_id: "SAFE"
        },
        "agent.v1.McpAuthSuccess": {
          server_identifier: "SAFE"
        },
        "agent.v1.McpAuthError": {
          error: "CODE"
        },
        "agent.v1.McpAuthRejected": {
          reason: "CODE"
        },
        "agent.v1.McpAuthRequestResponse.Rejected": {
          reason: "CODE"
        },
        "aiserver.v1.GetGoogleContactImportAuthUrlResponse": {
          auth_url: "CREDENTIALS",
          csrf_token: "CREDENTIALS"
        },
        "aiserver.v1.GkwConnectorRow": {
          connected: "SAFE",
          description: "SAFE",
          first_indexed_at_ms: "SAFE",
          indexed_through_ms: "SAFE",
          provider: "SAFE",
          provider_account_email: "SAFE",
          status: "SAFE",
          title: "SAFE"
        },
        "aiserver.v1.GetGkwConnectorAuthUrlRequest": {
          provider: "SAFE"
        },
        "aiserver.v1.GetGkwConnectorAuthUrlResponse": {
          auth_url: "CREDENTIALS"
        },
        "aiserver.v1.ConnectGkwConnectorCallbackRequest": {
          code: "CODE",
          state: "CREDENTIALS"
        },
        "aiserver.v1.ConnectGkwConnectorCallbackResponse": {
          provider: "SAFE",
          provider_account_email: "SAFE"
        },
        "aiserver.v1.SetGkwConnectorStatusRequest": {
          provider: "SAFE",
          status: "SAFE"
        },
        "aiserver.v1.CanvasStoreRoot": {
          canvases_root: "PATH",
          store_id: "SAFE",
          store_kind: "SAFE"
        },
        "aiserver.v1.ConnectGoogleContactImportCallbackRequest": {
          code: "CODE",
          state: "CREDENTIALS"
        },
        "agent.v1.ClaimWorkerRequest": {
          http_mcp_config_json: "CREDENTIALS",
          mcp_config_json: "CREDENTIALS",
          bc_id: "SAFE",
          agent_store_claim_config: "SAFE",
          user_email: "SAFE",
          repo_urls: "SAFE",
          repos: "SAFE",
          machine_resources_enabled: "SAFE",
          windows_shell_routing_disabled: "SAFE"
        },
        "agent.v1.ClaimWorkerRepo": {
          repo_url: "SAFE",
          ref: "SAFE",
          primary: "SAFE"
        },
        "agent.v1.AgentStoreClaimConfig": {
          self: "SAFE",
          mounts: "SAFE",
          store_backed_artifacts_enabled: "SAFE",
          user_store_skills_enabled: "SAFE"
        },
        "agent.v1.AgentStoreClaimMount": {
          kind: "SAFE",
          source_id: "SAFE"
        },
        "agent.v1.ReleaseWorkerRequest": {
          bc_id: "SAFE"
        },
        "agent.v1.OpenDesktopSessionRequest": {
          session_id: "SAFE",
          worker_session_secret: "CREDENTIALS",
          control_mode: "SAFE"
        },
        "agent.v1.OpenDesktopSessionResponse": {
          unavailable_reason: "SAFE"
        },
        "agent.v1.DesktopStreamStart": {
          session_id: "SAFE",
          worker_session_secret: "CREDENTIALS"
        },
        "agent.v1.DesktopChunk": {
          data: "CODE"
        },
        "agent.v1.DesktopStreamClientMessage": {
          start: "SAFE",
          chunk: "SAFE",
          ping: "SAFE",
          close: "SAFE"
        },
        "agent.v1.DesktopStreamServerMessage": {
          chunk: "SAFE",
          ping: "SAFE",
          close: "SAFE"
        },
        "agent.v1.DesktopPing": {
          nonce: "SAFE"
        },
        "agent.v1.DesktopClose": {
          reason: "SAFE"
        },
        "agent.v1.PrefetchCursorServerRequest": {
          commit: "SAFE",
          bc_id: "SAFE"
        },
        "agent.v1.PrefetchCursorServerResponse": {
          accepted: "SAFE",
          already_downloaded: "SAFE",
          unavailable_reason: "SAFE"
        },
        "agent.v1.StartCursorServerRequest": {
          commit: "SAFE",
          bc_id: "SAFE"
        },
        "agent.v1.StartCursorServerResponse": {
          port: "SAFE",
          connection_token: "CREDENTIALS",
          accepted: "SAFE",
          unavailable_reason: "SAFE"
        },
        "agent.v1.OpenCursorServerConnectionRequest": {
          connection_id: "SAFE",
          worker_connection_secret: "CREDENTIALS",
          port: "SAFE",
          bc_id: "SAFE"
        },
        "agent.v1.OpenCursorServerConnectionResponse": {
          accepted: "SAFE",
          unavailable_reason: "SAFE"
        },
        "agent.v1.CursorServerStreamStart": {
          connection_id: "SAFE",
          worker_connection_secret: "CREDENTIALS"
        },
        "agent.v1.CursorServerChunk": {
          data: "CODE"
        },
        "agent.v1.CursorServerPing": {
          nonce: "SAFE"
        },
        "agent.v1.CursorServerClose": {
          reason: "SAFE"
        },
        "agent.v1.CursorServerStreamClientMessage": {
          start: "SAFE",
          chunk: "SAFE",
          ping: "SAFE",
          close: "SAFE"
        },
        "agent.v1.CursorServerStreamServerMessage": {
          chunk: "SAFE",
          ping: "SAFE",
          close: "SAFE"
        }