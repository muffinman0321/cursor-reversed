"agent.v1.ForceBackgroundSubagentArgs": {
          tool_call_id: "SAFE"
        },
        "agent.v1.SmartModeClassifierArgs": {
          tool_call_id: "SAFE",
          parent_conversation_id: "SAFE",
          target: "CODE",
          conversation_context: "CODE"
        },
        "agent.v1.SmartModeClassifierConversationMessage": {
          role: "SAFE",
          content: "CODE"
        },
        "agent.v1.SmartModeRiskTarget": {
          action: "SAFE",
          arguments: "CODE"
        },
        "agent.v1.SmartModeClassifierSuccess": {
          decision: "SAFE",
          block_reason: "CODE",
          proposed_allow_rule: "CODE",
          applied_rules: "CODE",
          proposed_allow_rule_replaces: "CODE"
        },
        "agent.v1.SmartModeClassifierAppliedRule": {
          effect: "SAFE",
          text: "CODE",
          source: "SAFE"
        },
        "agent.v1.SmartModeClassifierError": {
          error: "CODE"
        },
        "agent.v1.ShellStreamStart": {
          command: "CODE"
        },
        "agent.v1.ShellStreamStdout": {
          data: "CODE"
        },
        "agent.v1.ShellStreamStderr": {
          data: "CODE"
        },
        "agent.v1.ShellStreamExit": {
          cwd: "PATH"
        },
        "agent.v1.ShellStreamBackgrounded": {
          command: "CODE",
          working_directory: "PATH"
        },
        "agent.v1.ShellStreamHookContext": {
          hook_additional_contexts: "CODE"
        },
        "agent.v1.OutputLocation": {
          file_path: "PATH"
        },
        "agent.v1.ShellSuccess": {
          command: "CODE",
          working_directory: "PATH",
          signal: "SAFE",
          stdout: "CODE",
          stderr: "CODE",
          interleaved_output: "CODE",
          output_head: "CODE",
          output_tail: "CODE"
        },
        "agent.v1.ShellFailure": {
          command: "CODE",
          working_directory: "PATH",
          signal: "SAFE",
          stdout: "CODE",
          stderr: "CODE",
          interleaved_output: "CODE",
          output_head: "CODE",
          output_tail: "CODE"
        },
        "agent.v1.ShellTimeout": {
          command: "CODE",
          working_directory: "PATH"
        },
        "agent.v1.ShellRejected": {
          command: "CODE",
          working_directory: "PATH",
          reason: "CODE"
        },
        "agent.v1.ShellPermissionDenied": {
          command: "CODE",
          working_directory: "PATH",
          error: "CODE"
        },
        "agent.v1.ShellSpawnError": {
          command: "CODE",
          working_directory: "PATH",
          error: "CODE"
        },
        "agent.v1.ShellSandboxUnsupported": {
          command: "CODE",
          working_directory: "PATH",
          sandbox_policy_type: "SAFE",
          reason: "CODE"
        },
        "agent.v1.ShellPartialResult": {
          stdout_delta: "CODE",
          stderr_delta: "CODE"
        },
        "agent.v1.ShellResult": {
          terminals_folder: "PATH"
        },
        "agent.v1.ShellToolCall": {
          description: "SAFE"
        },
        "agent.v1.ShellToolCallStdoutDelta": {
          content: "CODE"
        },
        "agent.v1.ShellToolCallStderrDelta": {
          content: "CODE"
        },
        "agent.v1.ReadToolArgs": {
          path: "PATH"
        },
        "agent.v1.ReadToolSuccess": {
          content: "CODE",
          data: "CODE",
          path: "PATH",
          data_blob_id: "SAFE",
          content_blob_id: "SAFE",
          related_cursor_rule_paths: "PATH",
          related_cursor_rules: "CODE"
        },
        "agent.v1.ReadToolError": {
          error_message: "CODE"
        },
        "agent.v1.ReadArgs": {
          path: "PATH",
          tool_call_id: "SAFE",
          encoding_hint: "SAFE"
        },
        "agent.v1.ReadSuccess": {
          path: "PATH",
          content: "CODE",
          data: "CODE",
          output_blob_id: "SAFE",
          sha256: "SAFE"
        },
        "agent.v1.ReadError": {
          path: "PATH",
          error: "CODE"
        },
        "agent.v1.ReadRejected": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.ReadFileNotFound": {
          path: "PATH"
        },
        "agent.v1.ReadPermissionDenied": {
          path: "PATH"
        },
        "agent.v1.ReadInvalidFile": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.EditArgs": {
          path: "PATH",
          stream_content: "CODE"
        },
        "agent.v1.EditSuccess": {
          path: "PATH",
          diff_string: "CODE",
          before_full_file_content: "CODE",
          after_full_file_content: "CODE",
          message: "CODE"
        },
        "agent.v1.EditFileNotFound": {
          path: "PATH"
        },
        "agent.v1.EditReadPermissionDenied": {
          path: "PATH"
        },
        "agent.v1.EditWritePermissionDenied": {
          path: "PATH",
          error: "CODE"
        },
        "agent.v1.EditRejected": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.EditError": {
          path: "PATH",
          error: "CODE",
          model_visible_error: "CODE"
        },
        "agent.v1.EditToolCallDelta": {
          stream_content_delta: "CODE"
        },
        "agent.v1.ReplaceEnvToolCall": {
          associated_pod_key: "SAFE"
        },
        "agent.v1.ReplaceEnvToolCallDelta": {
          associated_pod_key: "SAFE"
        },
        "agent.v1.DeleteArgs": {
          path: "PATH",
          tool_call_id: "SAFE"
        },
        "agent.v1.DeleteSuccess": {
          path: "PATH",
          deleted_file: "PATH",
          prev_content: "CODE"
        },
        "agent.v1.DeleteFileNotFound": {
          path: "PATH"
        },
        "agent.v1.DeleteNotFile": {
          path: "PATH",
          actual_type: "SAFE"
        },
        "agent.v1.DeletePermissionDenied": {
          path: "PATH",
          client_visible_error: "CODE"
        },
        "agent.v1.DeleteFileBusy": {
          path: "PATH"
        },
        "agent.v1.DeleteRejected": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.DeleteError": {
          path: "PATH",
          error: "CODE"
        },
        "agent.v1.GlobToolArgs": {
          target_directory: "PATH",
          glob_pattern: "PATH"
        },
        "agent.v1.GlobToolError": {
          error: "CODE"
        },
        "agent.v1.GlobToolSuccess": {
          pattern: "PATH",
          path: "PATH",
          files: "PATH"
        },
        "agent.v1.GrepArgs": {
          pattern: "CODE",
          path: "PATH",
          glob: "PATH",
          output_mode: "SAFE",
          type: "SAFE",
          sort: "SAFE",
          tool_call_id: "SAFE"
        },
        "agent.v1.GrepError": {
          error: "CODE"
        },
        "agent.v1.GrepSuccess": {
          pattern: "CODE",
          path: "PATH",
          output_mode: "SAFE",
          workspace_results: {
            key: "PATH",
            value: "CODE"
          }
        },
        "agent.v1.GrepFileCount": {
          file: "PATH"
        },
        "agent.v1.GrepFilesResult": {
          files: "PATH"
        },
        "agent.v1.GrepFileMatch": {
          file: "PATH"
        },
        "agent.v1.GrepContentMatch": {
          content: "CODE"
        },
        "agent.v1.GrepStream": {
          pattern: "CODE"
        },
        "agent.v1.LsArgs": {
          path: "PATH",
          ignore: "PATH",
          tool_call_id: "SAFE"
        },
        "agent.v1.LsDirectoryTreeNode": {
          abs_path: "PATH",
          full_subtree_extension_counts: {
            key: "SAFE",
            value: "SAFE"
          }
        },
        "agent.v1.LsDirectoryTreeNode.File": {
          name: "PATH"
        },
        "agent.v1.LsError": {
          path: "PATH",
          error: "CODE"
        },
        "agent.v1.LsRejected": {
          path: "PATH",
          reason: "CODE"
        },
        "agent.v1.TerminalMetadata": {
          cwd: "PATH"
        },
        "agent.v1.TerminalMetadata.Command": {
          command: "CODE"
        },
        "agent.v1.SemSearchToolArgs": {
          query: "CODE",
          target_directories: "PATH",
          explanation: "CODE"
        },
        "agent.v1.SemSearchToolSuccess": {
          results: "CODE"
        },
        "agent.v1.SemSearchToolError": {
          error_message: "CODE"
        },
        "agent.v1.WebSearchArgs": {
          search_term: "CODE",
          tool_call_id: "SAFE"
        },
        "agent.v1.WebSearchError": {
          error: "CODE"
        },
        "agent.v1.WebSearchRejected": {
          reason: "CODE"
        },
        "agent.v1.WebSearchReference": {
          title: "CODE",
          url: "SAFE",
          chunk: "CODE"
        },
        "agent.v1.WebSearchRequestResponse.Rejected": {
          reason: "CODE"
        },
        "agent.v1.McpAllowlistPrecheckArgs": {
          provider_identifier: "SAFE",
          tool_name: "SAFE",
          tool_call_id: "SAFE",
          annotations_json: "SAFE"
        },
        "agent.v1.McpAllowlistPrecheckResult": {
          allowlisted: "SAFE"
        },
        "agent.v1.McpArgs": {
          name: "SAFE",
          args: {
            key: "SAFE"
          },
          tool_call_id: "SAFE",
          provider_identifier: "SAFE",
          tool_name: "SAFE",
          smart_mode_approval: "CODE",
          smart_mode_approval_only: "SAFE",
          skip_approval: "SAFE",
          server_identifier: "SAFE",
          symbolic_path_arguments: "PATH"
        },
        "agent.v1.McpSymbolicPathArgument": {
          path: "PATH",
          sha256: "SAFE",
          size_bytes: "SAFE"
        },
        "agent.v1.McpStateExecArgs": {
          server_identifiers: "SAFE",
          kick_only: "SAFE",
          refresh_policy: "SAFE"
        },
        "agent.v1.McpTextContent": {
          text: "CODE"
        },
        "agent.v1.SystemReminder": {
          body: "CODE"
        },
        "agent.v1.McpError": {
          error: "CODE",
          needs_auth: "SAFE",
          recovery: "SAFE"
        },
        "agent.v1.McpRecovery": {
          outcome: "SAFE",
          fresh_input_schema_json: "CODE",
          available_tools: "SAFE"
        },
        "agent.v1.McpRejected": {
          reason: "CODE"
        },
        "agent.v1.McpPermissionDenied": {
          error: "CODE"
        },
        "agent.v1.McpStateServer": {
          server_name: "SAFE",
          server_identifier: "SAFE",
          plugin: "SAFE",
          marketplace: "SAFE",
          status: "SAFE",
          error_message: "CODE",
          pending_sign_in: "SAFE"
        },
        "agent.v1.McpStateError": {
          error: "CODE"
        },
        "agent.v1.McpStateRejected": {
          reason: "CODE"
        },
        "agent.v1.ListMcpResourcesExecResult.McpResource": {
          uri: "PATH",
          name: "SAFE",
          description: "CODE",
          mime_type: "SAFE",
          server: "SAFE",
          annotations: {
            key: "SAFE",
            value: "CODE"
          }
        },
        "agent.v1.ListMcpResourcesError": {
          error: "CODE"
        },
        "agent.v1.ListMcpResourcesRejected": {
          reason: "CODE"
        },
        "agent.v1.ReadMcpResourceExecArgs": {
          server: "SAFE",
          uri: "PATH",
          download_path: "PATH",
          tool_call_id: "SAFE",
          smart_mode_approval: "CODE"
        },
        "agent.v1.ReadMcpResourceSuccess": {
          uri: "PATH",
          name: "SAFE",
          description: "CODE",
          mime_type: "SAFE",
          text: "CODE",
          download_path: "PATH",
          blob: "CODE",
          annotations: {
            key: "SAFE",
            value: "CODE"
          },
          meta_json: "CODE"
        },
        "agent.v1.ReadMcpResourceError": {
          uri: "PATH",
          error: "CODE"
        },
        "agent.v1.ReadMcpResourceRejected": {
          uri: "PATH",
          reason: "CODE"
        },
        "agent.v1.ReadMcpResourceNotFound": {
          uri: "PATH"
        },
        "agent.v1.McpImageContent": {
          mime_type: "SAFE",
          data: "CODE"
        },
        "agent.v1.ListMcpResourcesExecArgs": {
          server: "SAFE"
        },
        "agent.v1.McpToolCall": {
          description: "SAFE"
        },
        "agent.v1.McpToolError": {
          error: "CODE",
          read_tool_def_reminder: "CODE"
        },
        "agent.v1.McpToolDefinition": {
          name: "SAFE",
          provider_identifier: "SAFE",
          tool_name: "SAFE",
          description: "CODE",
          input_schema_json: "SAFE",
          output_schema_json: "SAFE",
          annotations_json: "SAFE",
          meta_json: "CODE"
        },
        "agent.v1.McpInstructions": {
          server_name: "SAFE",
          instructions: "CODE",
          server_identifier: "SAFE"
        },
        "agent.v1.McpDescriptor": {
          server_name: "SAFE",
          server_identifier: "SAFE",
          folder_path: "PATH",
          server_use_instructions: "CODE",
          plugin: "SAFE",
          marketplace: "SAFE",
          plugin_db_id: "SAFE",
          marketplace_id: "SAFE"
        },
        "agent.v1.McpToolDescriptor": {
          tool_name: "SAFE",
          definition_path: "PATH",
          description: "SAFE",
          input_schema: "SAFE",
          input_schema_json: "SAFE",
          annotations_json: "SAFE"
        },
        "agent.v1.McpFileSystemOptions": {
          workspace_project_dir: "PATH"
        },
        "agent.v1.AskQuestionAsync": {
          interaction_id: "SAFE"
        },
        "agent.v1.AskQuestionArgs": {
          title: "CODE",
          async_original_tool_call_id: "SAFE"
        },
        "agent.v1.AskQuestionArgs.Question": {
          id: "SAFE",
          prompt: "CODE"
        },
        "agent.v1.AskQuestionArgs.Option": {
          id: "SAFE",
          label: "CODE"
        },
        "agent.v1.AskQuestionSuccess.Answer": {
          question_id: "SAFE",
          selected_option_ids: "SAFE",
          freeform_text: "CODE"
        },
        "agent.v1.AskQuestionError": {
          error_message: "CODE"
        },
        "agent.v1.AskQuestionRejected": {
          reason: "CODE"
        },
        "agent.v1.AwaitArgs": {
          task_id: "SAFE",
          regex: "CODE"
        },
        "agent.v1.AwaitTaskComplete": {
          task_id: "SAFE",
          output_file_path: "PATH",
          regex_match: "CODE",
          wake_reason: "SAFE"
        },
        "agent.v1.AwaitTaskStillRunning": {
          task_id: "SAFE",
          output_file_path: "PATH",
          regex_match: "CODE",
          wake_reason: "SAFE"
        },
        "agent.v1.AwaitError": {
          error: "CODE"
        },
        "agent.v1.TodoItem": {
          id: "SAFE",
          content: "CODE",
          dependencies: "SAFE"
        },
        "agent.v1.UpdateTodosError": {
          error: "CODE"
        },
        "agent.v1.ReadTodosArgs": {
          id_filter: "SAFE"
        },
        "agent.v1.ReadTodosError": {
          error: "CODE"
        },
        "agent.v1.Phase": {
          name: "CODE"
        },
        "agent.v1.CreatePlanArgs": {
          plan: "CODE",
          overview: "CODE",
          name: "CODE"
        },
        "agent.v1.CreatePlanResult": {
          plan_uri: "PATH"
        },
        "agent.v1.CreatePlanError": {
          error: "CODE"
        },
        "agent.v1.CreatePlanRequestQuery": {
          tool_call_id: "SAFE"
        },
        "agent.v1.SwitchModeArgs": {
          target_mode_id: "SAFE",
          explanation: "CODE",
          tool_call_id: "SAFE"
        },
        "agent.v1.SwitchModeSuccess": {
          from_mode_id: "SAFE",
          to_mode_id: "SAFE"
        },
        "agent.v1.SwitchModeError": {
          error: "CODE"
        },
        "agent.v1.SwitchModeRejected": {
          reason: "CODE"
        },
        "agent.v1.SwitchModeRequestResponse.Rejected": {
          reason: "CODE"
        },
        "agent.v1.SelectedImage": {
          uuid: "SAFE",
          path: "PATH",
          mime_type: "SAFE",
          blob_id: "SAFE",
          data: "CODE"
        },
        "agent.v1.SelectedDocument": {
          uuid: "SAFE",
          filename: "PATH",
          mime_type: "SAFE",
          path: "PATH",
          blob_id: "SAFE",
          data: "CODE"
        },
        "agent.v1.SelectedDocument.BlobIdWithData": {
          blob_id: "SAFE",
          data: "CODE"
        },
        "agent.v1.PromptUploadRef": {
          upload_id: "SAFE"
        },
        "agent.v1.ExtraContextEntry": {
          data: "CODE",
          blob_id: "SAFE"
        },
        "agent.v1.SelectedFile": {
          content: "CODE",
          path: "PATH",
          relative_path: "PATH"
        },
        "agent.v1.SelectedCodeSelection": {
          content: "CODE",
          path: "PATH",
          relative_path: "PATH"
        },
        "agent.v1.SelectedTerminal": {
          content: "CODE",
          title: "CODE",
          path: "PATH"
        },
        "agent.v1.SelectedTerminalSelection": {
          content: "CODE",
          title: "CODE",
          path: "PATH"
        },
        "agent.v1.SelectedFolder": {
          path: "PATH",
          relative_path: "PATH"
        },
        "agent.v1.SelectedExternalLink": {
          url: "SAFE",
          uuid: "SAFE",
          pdf_content: "CODE",
          filename: "PATH",
          blob_id: "SAFE"
        },
        "agent.v1.SelectedGitDiff": {
          content: "CODE",
          full_content_length_char_count: "SAFE"
        },
        "agent.v1.SelectedGitDiffFromBranchToMain": {
          content: "CODE",
          full_content_length_char_count: "SAFE"
        },
        "agent.v1.SelectedGitCommit": {
          sha: "SAFE",
          message: "CODE",
          description: "CODE",
          diff: "CODE"
        },
        "agent.v1.SelectedPullRequest": {
          url: "SAFE",
          title: "CODE",
          folder_path: "PATH",
          summary_json: "CODE",
          description: "CODE",
          blob_id: "SAFE"
        },
        "agent.v1.SelectedGitPRDiffSelection": {
          pr_url: "SAFE",
          file_path: "PATH",
          diff_content: "CODE",
          blob_id: "SAFE"
        },
        "agent.v1.SelectedAgenticGitActionCommitParams": {
          files_to_commit: "PATH",
          files_to_exclude_from_commit: "PATH",
          should_stage_all_changes: "SAFE",
          create_pr_draft: "SAFE",
          files_to_commit_with_status: "SAFE",
          files_to_exclude_from_commit_with_status: "SAFE"
        },
        "agent.v1.SelectedAgenticGitActionCreateBranchParams": {},
        "agent.v1.SelectedAgenticGitActionPushParams": {
          files_to_push: "PATH",
          create_pr_draft: "SAFE"
        },
        "agent.v1.SelectedAgenticGitActionFixMergeConflictsParams": {
          base_branch: "SAFE",
          pr_url: "SAFE"
        },
        "agent.v1.SelectedAgenticGitActionBabysitPrInCloudParams": {
          base_branch: "SAFE"
        },
        "agent.v1.SelectedAgenticGitActionUpdateBranchParams": {
          base_branch: "SAFE"
        },
        "agent.v1.SelectedAgenticGitActionPullLocallyParams": {
          remote_branch: "SAFE"
        },
        "agent.v1.SelectedAgenticGitAction": {
          commit_params: "SAFE",
          commit_and_push_params: "SAFE",
          push_params: "SAFE",
          create_pr_params: "SAFE",
          create_pr_with_changes_params: "SAFE",
          create_branch_and_commit_params: "SAFE",
          create_branch_commit_and_push_params: "SAFE",
          create_branch_params: "SAFE",
          fix_merge_conflicts_params: "SAFE",
          babysit_pr_in_cloud_params: "SAFE",
          update_branch_params: "SAFE",
          apply_locally_params: "SAFE",
          checkout_branch_params: "SAFE",
          branch_context: "SAFE",
          path_to_template_file: "PATH",
          path_to_template_dir: "PATH"
        },
        "agent.v1.SelectedAgenticGitFileWithStatus": {
          path: "PATH",
          status: "SAFE"
        },
        "agent.v1.SelectedGitBranchContext": {
          current_branch: "SAFE",
          base_branch: "SAFE",
          agent_branch_prefix: "SAFE"
        },
        "agent.v1.SelectedCursorCommand": {
          name: "SAFE",
          content: "CODE",
          full_path: "PATH",
          display_name: "SAFE"
        },
        "agent.v1.SelectedPluginCapabilityRef": {
          plugin_id: "SAFE",
          capability_type: "SAFE",
          source_path: "PATH",
          snapshot_token: "CREDENTIALS",
          resolved_commit_sha: "SAFE"
        },
        "agent.v1.SelectedDocumentation": {
          doc_id: "SAFE",
          name: "SAFE"
        },
        "agent.v1.SelectedPastChat": {
          agent_id: "SAFE",
          name: "SAFE"
        },
        "agent.v1.RecentAgent": {
          name: "SAFE",
          path: "PATH",
          overview: "CODE"
        },
        "agent.v1.CallFrame": {
          function_name: "CODE",
          url: "SAFE"
        },
        "agent.v1.StackTrace": {
          raw_stack_trace: "CODE"
        },
        "agent.v1.SelectedConsoleLog": {
          message: "CODE",
          level: "SAFE",
          client_name: "SAFE",
          session_id: "SAFE",
          object_data_json: "CODE"
        },
        "agent.v1.SelectedUIElement": {
          element: "CODE",
          xpath: "CODE",
          text_content: "CODE",
          extra: "CODE",
          component: "CODE",
          component_props_json: "CODE"
        },
        "agent.v1.SelectedContext": {
          extra_context: "CODE",
          cursor_commands: "CODE",
          selected_subagents: "SAFE",
          selected_skills: "CODE"
        },
        "agent.v1.InvocationContext.MicrosoftTeamsThread": {
          thread: "CODE",
          channel_name: "SAFE",
          team_name: "SAFE",
          channel_description: "CODE",
          team_description: "CODE"
        },
        "agent.v1.InvocationContext.SlackThread": {
          thread: "CODE",
          channel_name: "SAFE",
          channel_purpose: "CODE",
          channel_topic: "CODE",
          sender_name: "CODE",
          sender_id: "SAFE",
          sender_type: "SAFE"
        },
        "agent.v1.InvocationContext.GithubPR": {
          title: "CODE",
          description: "CODE",
          comments: "CODE",
          ci_failures: "CODE",
          code_tour_view: "SAFE"
        },
        "agent.v1.InvocationContext.GithubPR.CodeTourView": {
          head_sha: "SAFE",
          current_revision_id: "SAFE",
          visible_section_id: "CODE",
          visible_step_id: "CODE",
          path_scope_prefix: "PATH"
        },
        "agent.v1.InvocationContext.IdeState.File": {
          path: "PATH",
          relative_path: "PATH",
          active_command: "CODE"
        },
        "agent.v1.InvocationContext.IdeState.File.CursorPosition": {
          text: "CODE"
        },
        "agent.v1.InvocationContext.IdeState.ViewedPullRequest": {
          url: "SAFE",
          title: "CODE",
          folder_path: "PATH",
          summary_json: "CODE",
          description: "CODE"
        },
        "agent.v1.RequestContextArgs": {
          notes_session_id: "SAFE",
          workspace_id: "SAFE",
          read_only_pinned_tree_sha: "SAFE",
          read_only_plugin_cache_root: "PATH"
        },
        "agent.v1.RequestContextError": {
          error: "CODE"
        },
        "agent.v1.RequestContextRejected": {
          reason: "CODE"
        },
        "agent.v1.ImageProto": {
          uuid: "SAFE",
          path: "PATH",
          task_specific_description: "CODE",
          mime_type: "SAFE",
          data: "CODE"
        },
        "agent.v1.GitRepoInfo": {
          path: "PATH",
          status: "CODE",
          branch_name: "PATH",
          remote_url: "PATH",
          previous_branch_is_ancestor: "SAFE",
          is_origin_backed: "SAFE"
        },
        "agent.v1.RequestContextEnv": {
          artifacts_folder: "PATH",
          process_working_directory: "PATH",
          os_version: "SAFE",
          workspace_paths: "PATH",
          shell: "SAFE",
          terminals_folder: "PATH",
          agent_shared_notes_folder: "PATH",
          agent_conversation_notes_folder: "PATH",
          time_zone: "SAFE",
          project_folder: "PATH",
          agent_transcripts_folder: "PATH",
          sandbox_network_has_defaults: "SAFE",
          sandbox_network_explicit_allowlist: "SAFE",
          computer_use_supported: "SAFE",
          dev_force_next_smart_mode_classifier_block_token: "CREDENTIALS",
          dev_delay_next_smart_mode_classifier_token: "CREDENTIALS",
          dev_mock_prompt_time: "SAFE"
        },
        "agent.v1.MountedAgentStore": {
          path: "PATH",
          alias: "PATH",
          kind: "SAFE",
          read_only: "SAFE",
          inherited_from_path: "PATH"
        },
        "agent.v1.UserAgentStoreWebContext": {
          store_id: "SAFE",
          portal_base_url: "SAFE"
        },
        "agent.v1.DebugModeConfig": {
          log_path: "PATH",
          server_endpoint: "SAFE",
          session_id: "SAFE"
        },
        "agent.v1.SkillDescriptor": {
          name: "SAFE",
          description: "CODE",
          folder_path: "PATH",
          parse_error: "CODE",
          readme_file_path: "PATH"
        },
        "agent.v1.RequestContextDecoration": {
          disabled_team_rules: "PATH",
          commit_attribution_message: "CODE",
          pr_attribution_message: "CODE",
          filtered_browser_mcp_provider_ids: "SAFE",
          hooks_additional_context: "CODE",
          prefetch_file_uris: "PATH",
          sandbox_enabled: "SAFE"
        },
        "agent.v1.StringListOverlay": {
          values: "CODE"
        },
        "agent.v1.GitRepoBranchAncestry": {
          repo_path: "PATH",
          current_branch: "PATH"
        },
        "agent.v1.RequestContext": {
          admin_command_denylist: "CODE",
          commit_attribution_message: "CODE",
          conversation_notes_listing: "CODE",
          git_repo_info_complete: "SAFE",
          pr_attribution_message: "CODE",
          shared_notes_listing: "CODE",
          cloud_rule: "CODE",
          user_intent_summary: "CODE",
          file_contents: {
            key: "PATH",
            value: "CODE"
          },
          hooks_additional_context: "CODE",
          hook_additional_contexts: "CODE",
          custom_subagents: "SAFE",
          disabled_team_rules: "PATH"
        },
        "agent.v1.RequestContextPartReferences": {
          rules_blob_id: "SAFE",
          rules_byte_length: "SAFE",
          skills_blob_id: "SAFE",
          skills_byte_length: "SAFE",
          subagents_blob_id: "SAFE",
          subagents_byte_length: "SAFE",
          mcps_blob_id: "SAFE",
          mcps_byte_length: "SAFE",
          dynamic_context: "CODE"
        },
        "agent.v1.RequestContextRulesPart": {
          rules: "CODE",
          non_file_rules: "CODE",
          cloud_rule: "CODE"
        },
        "agent.v1.RequestContextSkillsPart": {
          agent_skills: "CODE",
          skill_options: "CODE"
        },
        "agent.v1.RequestContextSubagentsPart": {
          custom_subagents: "CODE"
        },
        "agent.v1.RequestContextMcpsPart": {
          tools: "CODE",
          mcp_instructions: "CODE",
          mcp_file_system_options: "CODE",
          mcp_meta_tool_options: "CODE"
        },
        "agent.v1.RecentlyAddedPlugin": {
          display_name: "SAFE",
          description: "CODE",
          mcp_servers: "SAFE"
        },
        "agent.v1.MatchedInstalledPlugin": {
          display_name: "SAFE",
          description: "CODE",
          matched_keyword: "SAFE",
          mcp_servers: "SAFE"
        },
        "agent.v1.RecentlyAddedPlugin.CapabilityDescriptor": {
          name: "SAFE",
          description: "CODE"
        },
        "agent.v1.PrecomputedHumanChange": {
          path: "PATH"
        },
        "agent.v1.PrecomputedHumanChangeRenderedDiff": {
          before_context_lines: "CODE",
          removed_lines: "CODE",
          added_lines: "CODE",
          after_context_lines: "CODE"
        },
        "agent.v1.HooksConfigInfo": {
          configured_steps: "SAFE"
        },
        "agent.v1.PermissionsAutoRunInstructions": {
          allow_instructions: "CODE",
          block_instructions: "CODE"
        },
        "agent.v1.CursorRuleTypeFileGlobs": {
          globs: "PATH"
        },
        "agent.v1.CursorRuleTypeAgentFetched": {
          description: "CODE"
        },
        "agent.v1.CursorRule": {
          full_path: "PATH",
          content: "CODE",
          git_remote_origin: "PATH",
          parse_error: "CODE",
          warnings: "CODE",
          environments: "SAFE",
          disabled_environments: "SAFE",
          scoped_to: "SAFE",
          plugin: "SAFE",
          marketplace: "SAFE",
          plugin_id: "SAFE",
          marketplace_id: "SAFE",
          frontmatter: "CODE"
        },
        "agent.v1.AgentSkill": {
          full_path: "PATH",
          content: "CODE",
          description: "CODE",
          parse_error: "CODE",
          environments: "SAFE",
          disabled_environments: "SAFE",
          scoped_to: "SAFE",
          git_remote_origin: "PATH",
          disable_model_invocation: "SAFE",
          plugin: "SAFE",
          marketplace: "SAFE",
          plugin_id: "SAFE",
          marketplace_id: "SAFE",
          globs: "PATH",
          argument_hint: "CODE",
          disable_user_invocation: "SAFE"
        },
        "agent.v1.AgentSkillMetadata": {
          full_path: "PATH",
          description: "CODE",
          parse_error: "CODE",
          environments: "SAFE",
          disabled_environments: "SAFE",
          scoped_to: "SAFE",
          git_remote_origin: "PATH",
          disable_model_invocation: "SAFE",
          plugin: "SAFE",
          marketplace: "SAFE",
          plugin_id: "SAFE",
          marketplace_id: "SAFE",
          globs: "PATH",
          argument_hint: "CODE",
          disable_user_invocation: "SAFE"
        },
        "agent.v1.SubagentTypeCustom": {
          name: "SAFE"
        },
        "agent.v1.CustomSubagent": {
          full_path: "PATH",
          name: "SAFE",
          description: "CODE",
          tools: "SAFE",
          model: "SAFE",
          prompt: "CODE",
          plugin: "SAFE",
          marketplace: "SAFE",
          plugin_id: "SAFE",
          marketplace_id: "SAFE",
          source: "SAFE"
        },
        "agent.v1.FetchArgs": {
          url: "SAFE",
          tool_call_id: "SAFE"
        },
        "agent.v1.FetchSuccess": {
          url: "SAFE",
          content: "CODE",
          content_type: "SAFE"
        },
        "agent.v1.FetchError": {
          url: "SAFE",
          error: "CODE"
        },
        "agent.v1.GenerateImageArgs": {
          description: "CODE",
          file_path: "PATH",
          reference_image_paths: "PATH",
          aspect_ratio: "SAFE"
        },
        "agent.v1.GenerateImageSuccess": {
          file_path: "PATH",
          image_data: "CODE"
        },
        "agent.v1.GenerateImageError": {
          error: "CODE"
        },
        "agent.v1.GenerateImageRequestQuery": {
          tool_call_id: "SAFE"
        },
        "agent.v1.GenerateImageRequestResponse.Approved": {
          description: "CODE"
        },
        "agent.v1.GenerateImageRequestResponse.Rejected": {
          reason: "CODE"
        },
        "agent.v1.GenerateVideoArgs": {
          prompt: "CODE",
          file_path: "PATH",
          image_path: "PATH",
          reference_image_paths: "PATH",
          aspect_ratio: "SAFE",
          resolution: "SAFE",
          last_frame_path: "PATH"
        },
        "agent.v1.GenerateVideoSuccess": {
          file_path: "PATH"
        },
        "agent.v1.GenerateVideoError": {
          error: "CODE"
        },
        "agent.v1.GetMcpToolsArgs": {
          server: "SAFE",
          tool_name: "SAFE",
          pattern: "SAFE",
          tool_call_id: "SAFE"
        },
        "agent.v1.GetMcpToolsSuccess": {
          content: "CODE",
          output_file_path: "PATH"
        },
        "agent.v1.GetMcpToolsError": {
          error: "CODE"
        },
        "agent.v1.ClickAction": {
          modifier_keys: "SAFE"
        },
        "agent.v1.DragAction": {
          modifier_keys: "SAFE"
        },
        "agent.v1.ScrollAction": {
          modifier_keys: "SAFE"
        },
        "agent.v1.TypeAction": {
          text: "CODE"
        },
        "agent.v1.KeyAction": {
          key: "SAFE"
        },
        "agent.v1.ComputerUseArgs": {
          tool_call_id: "SAFE",
          description: "CODE",
          desktop_lease_actor_id: "SAFE"
        },
        "agent.v1.ComputerUseSuccess": {
          screenshot: "CODE",
          log: "CODE",
          screenshot_path: "PATH"
        },
        "agent.v1.ComputerUseError": {
          error: "CODE",
          log: "CODE",
          screenshot: "CODE",
          screenshot_path: "PATH"
        },
        "agent.v1.ReflectArgs": {
          unexpected_action_outcomes: "CODE",
          relevant_instructions: "CODE",
          scenario_analysis: "CODE",
          critical_synthesis: "CODE",
          next_steps: "CODE",
          tool_call_id: "SAFE"
        },
        "agent.v1.ReflectError": {
          error: "CODE"
        },
        "agent.v1.ApplyAgentDiffArgs": {
          agent_id: "SAFE"
        },
        "agent.v1.AppliedAgentChange": {
          path: "PATH",
          before_content: "CODE",
          after_content: "CODE",
          error: "CODE",
          message_for_model: "CODE"
        },
        "agent.v1.ApplyAgentDiffError": {
          error: "CODE"
        },
        "agent.v1.ReadLintsToolArgs": {
          paths: "PATH"
        },
        "agent.v1.FileDiagnostics": {
          path: "PATH"
        },
        "agent.v1.DiagnosticItem": {
          message: "CODE",
          source: "SAFE",
          code: "SAFE"
        },
        "agent.v1.ReadLintsToolError": {
          error_message: "CODE"
        },
        "agent.v1.RecordScreenArgs": {
          tool_call_id: "SAFE",
          save_as_filename: "PATH"
        },
        "agent.v1.RecordScreenSaveSuccess": {
          path: "PATH"
        },
        "agent.v1.RecordScreenFailure": {
          error: "CODE"
        },
        "agent.v1.ReplaceEnvConfig": {
          install_script: "CODE",
          dockerfile_contents: "CODE"
        },
        "agent.v1.RepoCheckoutRefOverride": {
          repo_url: "PATH",
          ref: "PATH"
        },
        "agent.v1.ReplaceEnvSuccess": {
          setup_logs: "CODE"
        },
        "agent.v1.ReplaceEnvFailure": {
          error_message: "CODE",
          setup_logs: "CODE"
        },
        "agent.v1.SetupVmEnvironmentArgs": {
          update_command: "CODE",
          install_command: "CODE",
          start_command: "CODE",
          dockerfile_contents: "CODE"
        },
        "agent.v1.BackgroundShellSpawnArgs": {
          command: "CODE",
          working_directory: "PATH",
          tool_call_id: "SAFE",
          description: "CODE",
          smart_mode_approval: "CODE",
          skip_approval: "SAFE",
          conversation_id: "SAFE",
          admin_command_denylist: "CODE",
          request_id: "SAFE",
          secret_scope_id: "SAFE"
        },
        "agent.v1.BackgroundShellSpawnSuccess": {
          command: "CODE",
          working_directory: "PATH"
        },
        "agent.v1.BackgroundShellSpawnError": {
          command: "CODE",
          working_directory: "PATH",
          error: "CODE"
        },
        "agent.v1.WriteShellStdinArgs": {
          chars: "CODE"
        },
        "agent.v1.WriteShellStdinError": {
          error: "CODE"
        },
        "agent.v1.BackgroundSubagentSpawnArgs": {
          subagent_id: "SAFE",
          prompt: "CODE",
          tool_call_id: "SAFE",
          resume_from_id: "SAFE",
          description: "CODE",
          model_id: "SAFE"
        },
        "agent.v1.BackgroundSubagentSpawnSuccess": {
          subagent_id: "SAFE",
          output_file_path: "PATH"
        },
        "agent.v1.BackgroundSubagentSpawnError": {
          subagent_id: "SAFE",
          error: "CODE"
        }