"agent.v1.UpdatePrCodeTourArgs": {
        feedback: "CODE",
        tool_call_id: "SAFE",
        base_sha: "SAFE",
        head_sha: "SAFE",
        source_revision_id: "SAFE",
        revision_id: "SAFE",
        markdown: "CODE",
        heading: "SAFE",
        artifact_path: "PATH",
        artifact_alt: "CODE",
        scope_commit_hashes: "SAFE",
        explicit_user_prompt: "CODE",
        pr_url: "PATH"
      },
      "agent.v1.UpdatePrCodeTourSuccess": {
        revision_id: "SAFE",
        message: "CODE",
        execution_mode: "SAFE"
      },
      "agent.v1.UpdatePrCodeTourError": {
        error: "CODE"
      },
      "agent.v1.RecordCiInvestigationFinding": {
        check_name: "SAFE",
        details_url: "PATH",
        tldr: "CODE",
        root_cause: "CODE",
        failing_signal: "CODE",
        suggested_next_step: "CODE",
        diff_relation: "SAFE",
        diff_relation_evidence: "CODE",
        flake_assessment: "SAFE",
        flake_evidence: "CODE",
        rerun_available: "SAFE",
        rerun_evidence: "CODE",
        recommended_action: "SAFE",
        recommended_action_evidence: "CODE",
        confidence: "SAFE"
      },
      "agent.v1.RecordCiInvestigationOverall": {
        summary: "CODE",
        themes: "CODE",
        recommended_action: "SAFE",
        recommended_action_evidence: "CODE",
        check_keys: "SAFE"
      },
      "agent.v1.RecordCiInvestigationFindingsArgs": {
        tool_call_id: "SAFE"
      },
      "agent.v1.RecordCiInvestigationFindingsSuccess": {
        message: "CODE"
      },
      "agent.v1.RecordCiInvestigationFindingsError": {
        error: "CODE"
      },
      "agent.v1.FetchCloudAgentDataArgs": {
        bc_ids: "SAFE",
        sources: "SAFE",
        statuses: "SAFE",
        active_since: "SAFE"
      },
      "agent.v1.FetchCloudAgentDataSuccess": {
        summary: "CODE",
        written_paths: "PATH",
        unavailable_bc_ids: "SAFE"
      },
      "agent.v1.FetchCloudAgentDataError": {
        error: "CODE"
      },
      "agent.v1.GetAgentStatusArgs": {
        tool_call_id: "SAFE",
        agent_ids: "SAFE"
      },
      "agent.v1.GetAgentStatusWorker": {
        bc_id: "SAFE",
        name: "CODE",
        lifecycle: "SAFE",
        turn_in_flight: "SAFE",
        last_terminal_turn_status: "SAFE",
        pr_url: "SAFE",
        last_activity_at_ms: "SAFE"
      },
      "agent.v1.GetAgentStatusSuccess": {
        message: "CODE"
      },
      "agent.v1.GetAgentStatusError": {
        error: "CODE"
      },
      "agent.v1.GetAgentStatusResult": {},
      "agent.v1.GetAgentStatusToolCall": {},
      "agent.v1.SendToAgentArgs": {
        tool_call_id: "SAFE",
        agent_id: "SAFE",
        message: "CODE",
        delivery: "SAFE",
        title: "CODE",
        model: "SAFE",
        tracked_task_keys: "SAFE"
      },
      "agent.v1.SendToAgentSuccess": {
        worker_bc_id: "SAFE",
        delivered_as: "SAFE",
        message: "CODE"
      },
      "agent.v1.SendToAgentRecipient": {
        id: "SAFE",
        display_name: "CODE"
      },
      "agent.v1.SendToAgentError": {
        error: "CODE"
      },
      "agent.v1.SendToAgentResult": {},
      "agent.v1.SendToAgentToolCall": {},
      "agent.v1.ReadAgentTranscriptArgs": {
        tool_call_id: "SAFE",
        agent_id: "SAFE",
        mode: "SAFE",
        max_turns: "SAFE"
      },
      "agent.v1.ReadAgentTranscriptSuccess": {
        transcript: "CODE",
        truncated: "SAFE"
      },
      "agent.v1.ReadAgentTranscriptError": {
        error: "CODE"
      },
      "agent.v1.ReadAgentTranscriptResult": {},
      "agent.v1.ReadAgentTranscriptToolCall": {},
      "agent.v1.CreateAgentArgs": {
        tool_call_id: "SAFE",
        prompt: "CODE",
        name: "CODE",
        model: "SAFE",
        base_branch: "CODE",
        machine_type: "SAFE",
        worker_id: "SAFE",
        pool: "CODE",
        labels: "CODE",
        environment_build_id: "SAFE",
        environment_id: "SAFE",
        repo_url: "CODE",
        tracked_task_keys: "SAFE"
      },
      "agent.v1.CreateAgentSuccess": {
        agent_id: "SAFE",
        message: "CODE"
      },
      "agent.v1.CreateAgentError": {
        error: "CODE",
        placement_approval_state: "SAFE"
      },
      "agent.v1.CreateAgentResult": {},
      "agent.v1.CreateAgentToolCall": {},
      "agent.v1.RequestAccessSuccess": {
        decision: "SAFE",
        message: "CODE"
      },
      "agent.v1.RequestAccessError": {
        error: "CODE"
      },
      "agent.v1.RequestAccessResult": {},
      "agent.v1.StopAgentArgs": {
        tool_call_id: "SAFE",
        agent_id: "SAFE"
      },
      "agent.v1.StopAgentSuccess": {
        worker_bc_id: "SAFE",
        message: "CODE"
      },
      "agent.v1.StopAgentError": {
        error: "CODE"
      },
      "agent.v1.StopAgentResult": {},
      "agent.v1.StopAgentToolCall": {},
      "agent.v1.TrackedTaskDocumentInput": {
        path: "PATH",
        label: "CODE"
      },
      "agent.v1.TrackedTaskUrlInput": {
        url: "CODE",
        label: "CODE"
      },
      "agent.v1.TrackedTaskLinkInput": {
        agent_id: "SAFE",
        pr_url: "CODE",
        document: "SAFE",
        url: "SAFE"
      },
      "agent.v1.TrackedTaskPrLinkView": {
        url: "CODE",
        opened_by_agent_id: "SAFE",
        counts_for_completion: "SAFE"
      },
      "agent.v1.TrackedTaskLinkView": {
        agent_id: "SAFE",
        pr: "SAFE",
        document: "SAFE",
        url: "SAFE"
      },
      "agent.v1.TrackedTaskView": {
        key: "SAFE",
        title: "CODE",
        status_id: "CODE",
        status_label: "CODE",
        owner: "CODE",
        parent_key: "SAFE",
        links: "SAFE",
        updated_at_ms: "SAFE",
        owner_session_id: "SAFE",
        version: "SAFE"
      },
      "agent.v1.TrackedTaskStatusView": {
        id: "CODE",
        label: "CODE",
        category: "SAFE",
        task_count: "SAFE"
      },
      "agent.v1.TrackedTaskMemberView": {
        name: "CODE",
        session_id: "SAFE",
        is_you: "SAFE"
      },
      "agent.v1.ListTrackedTasksArgs": {
        tool_call_id: "SAFE",
        keys: "SAFE",
        status_categories: "SAFE",
        owner: "SAFE",
        linked_agent_id: "SAFE"
      },
      "agent.v1.ListTrackedTasksSuccess": {
        tasks: "SAFE",
        statuses: "SAFE",
        members: "SAFE",
        older_closed_count: "SAFE",
        truncated: "SAFE",
        matching_count: "SAFE",
        message: "CODE"
      },
      "agent.v1.ListTrackedTasksError": {
        error: "CODE"
      },
      "agent.v1.ListTrackedTasksResult": {},
      "agent.v1.ListTrackedTasksToolCall": {},
      "agent.v1.NewTrackedTask": {
        client_ref: "CODE",
        title: "CODE",
        status: "CODE",
        owner: "SAFE",
        parent: "CODE",
        links: "SAFE"
      },
      "agent.v1.CreateTrackedTasksArgs": {
        tool_call_id: "SAFE",
        tasks: "SAFE"
      },
      "agent.v1.TrackedTaskCreated": {
        client_ref: "CODE",
        key: "SAFE",
        version: "SAFE"
      },
      "agent.v1.CreateTrackedTasksSuccess": {
        created: "SAFE",
        message: "CODE"
      },
      "agent.v1.CreateTrackedTasksError": {
        error: "CODE"
      },
      "agent.v1.CreateTrackedTasksResult": {},
      "agent.v1.CreateTrackedTasksToolCall": {},
      "agent.v1.TrackedTaskPosition": {
        before_key: "SAFE",
        after_key: "SAFE"
      },
      "agent.v1.TrackedTaskUpdate": {
        key: "SAFE",
        title: "CODE",
        status: "CODE",
        owner: "SAFE",
        parent: "SAFE",
        position: "SAFE",
        add_links: "SAFE",
        remove_links: "SAFE",
        version: "SAFE"
      },
      "agent.v1.UpdateTrackedTasksArgs": {
        tool_call_id: "SAFE",
        updates: "SAFE"
      },
      "agent.v1.TrackedTaskConflict": {
        key: "SAFE",
        field: "SAFE",
        current_value: "CODE",
        changed_by: "CODE",
        changed_at_ms: "SAFE",
        current_version: "SAFE"
      },
      "agent.v1.TrackedTaskUpdated": {
        key: "SAFE",
        version: "SAFE"
      },
      "agent.v1.UpdateTrackedTasksSuccess": {
        updated: "SAFE",
        conflicts: "SAFE",
        message: "CODE"
      },
      "agent.v1.UpdateTrackedTasksError": {
        error: "CODE"
      },
      "agent.v1.UpdateTrackedTasksResult": {},
      "agent.v1.UpdateTrackedTasksToolCall": {},
      "agent.v1.DeleteTrackedTasksArgs": {
        tool_call_id: "SAFE",
        keys: "SAFE"
      },
      "agent.v1.DeleteTrackedTasksSuccess": {
        deleted_keys: "SAFE",
        unparented_keys: "SAFE",
        message: "CODE"
      },
      "agent.v1.DeleteTrackedTasksError": {
        error: "CODE"
      },
      "agent.v1.DeleteTrackedTasksResult": {},
      "agent.v1.DeleteTrackedTasksToolCall": {},
      "agent.v1.TrackedTaskStatusInput": {
        id: "CODE",
        label: "CODE",
        icon: "SAFE",
        category: "SAFE"
      },
      "agent.v1.UpdateTrackedTaskStatusesArgs": {
        tool_call_id: "SAFE",
        statuses: "SAFE"
      },
      "agent.v1.UpdateTrackedTaskStatusesSuccess": {
        statuses: "SAFE",
        message: "CODE"
      },
      "agent.v1.UpdateTrackedTaskStatusesError": {
        error: "CODE"
      },
      "agent.v1.UpdateTrackedTaskStatusesResult": {},
      "agent.v1.UpdateTrackedTaskStatusesToolCall": {},
      "agent.v1.CommunicateUpdateArgs": {
        current_step: "CODE",
        final_summary: "CODE",
        completed_subtitle: "CODE"
      },
      "agent.v1.CommunicateUpdateSuccess": {
        current_step: "CODE",
        message_index: "SAFE"
      },
      "agent.v1.CommunicateUpdateError": {
        error: "CODE"
      },
      "agent.v1.CloudCanvasToolDiagnostic": {
        message: "CODE",
        code: "SAFE"
      },
      "agent.v1.WriteCanvasArgs": {
        contents: "CODE",
        canvas_id: "SAFE",
        title: "CODE"
      },
      "agent.v1.WriteCanvasSuccess": {
        canvas_id: "SAFE",
        title: "CODE",
        url: "PATH"
      },
      "agent.v1.WriteCanvasFailure": {
        detail: "CODE"
      },
      "agent.v1.ReadCanvasArgs": {
        canvas_id: "SAFE",
        url: "PATH"
      },
      "agent.v1.ReadCanvasSuccess": {
        canvas_id: "SAFE",
        title: "CODE",
        url: "PATH",
        source: "CODE"
      },
      "agent.v1.ReadCanvasFailure": {
        detail: "CODE"
      },
      "agent.v1.SendMessageArgs": {
        reply_to: "SAFE"
      },
      "agent.v1.SendMessageText": {
        content: "CODE"
      },
      "agent.v1.SendMessageAttachment": {
        url: "PATH",
        alt: "CODE"
      },
      "agent.v1.SendMessageSuccess": {
        message_id: "SAFE"
      },
      "agent.v1.SendMessageError": {
        error: "CODE"
      },
      "agent.v1.SendToUserArgs": {
        message: "CODE"
      },
      "agent.v1.SendToUserError": {
        error: "CODE"
      },
      "agent.v1.SendFinalSummaryArgs": {
        final_summary: "CODE"
      },
      "agent.v1.SendFinalSummarySuccess": {
        final_summary: "CODE"
      },
      "agent.v1.SendFinalSummaryError": {
        error: "CODE"
      },
      "agent.v1.CommunicateUpdateHistoryEntry": {
        step: "CODE",
        message_index: "SAFE"
      },
      "agent.v1.CommunicateUpdateTurnState": {
        final_summary: "CODE",
        completed_subtitle: "CODE"
      },
      "agent.v1.AiAttributionArgs": {
        file_paths: "PATH",
        commit_hashes: "SAFE",
        output_mode: "SAFE",
        max_commits: "SAFE",
        include_line_ranges: "SAFE"
      },
      "agent.v1.AiAttributionSuccess": {
        attribution_text: "CODE",
        output_location: "PATH"
      },
      "agent.v1.AiAttributionError": {
        error: "CODE"
      },
      "agent.v1.TruncatedToolCallError": {
        error: "CODE"
      },
      "agent.v1.AgentConversationTurn": {
        request_id: "SAFE"
      },
      "agent.v1.AgentConversationTurnStructure": {
        request_id: "SAFE",
        encrypted_model: "SAFE",
        routed_model_display_name: "SAFE",
        dynamic_tool_names: "SAFE",
        user_message: "CODE",
        steps: "CODE",
        user_message_id: "SAFE"
      },
      "agent.v1.ShellConversationTurnStructure": {
        shell_command: "CODE",
        shell_output: "CODE"
      },
      "agent.v1.ShellCommandAction": {
        exec_id: "SAFE"
      },
      "agent.v1.AsyncAskQuestionCompletionAction": {
        original_tool_call_id: "SAFE"
      },
      "agent.v1.ConversationAction": {
        triggering_auth_id: "SAFE",
        triggering_user_info: "SAFE",
        request_context_parts: "CODE"
      },
      "agent.v1.PromptTokenBreakdownCategory": {
        id: "SAFE",
        label: "SAFE",
        character_count: "SAFE"
      },
      "agent.v1.PromptTokenBreakdownSnapshot": {},
      "agent.v1.PromptContextSourceRef": {
        source_type: "SAFE",
        content_path: "SAFE"
      },
      "agent.v1.PromptContextNode": {
        id: "SAFE",
        parent_id: "SAFE",
        kind: "SAFE",
        label: "CODE",
        category_id: "SAFE",
        inline_content: "CODE"
      },
      "agent.v1.PromptContextUsageTree": {},
      "agent.v1.ConversationTokenDetails": {},
      "agent.v1.TriggeringUserInfo": {
        auth_id: "SAFE",
        user_id: "SAFE"
      },
      "agent.v1.BackgroundTaskCompletionAction": {
        system_reminder: "CODE"
      },
      "agent.v1.BackgroundTaskCompletion": {
        task_id: "SAFE",
        title: "CODE",
        detail: "CODE",
        output_path: "PATH",
        thread_id: "SAFE",
        reason: "SAFE",
        subagent_id: "SAFE",
        tool_call_id: "SAFE",
        notification_context: "SAFE",
        record_only: "SAFE"
      },
      "agent.v1.SubagentDispatchStep": {
        tool_call_id: "SAFE"
      },
      "agent.v1.SubagentRunState": {
        parent_tool_call_id: "SAFE",
        subagent_id: "SAFE",
        title: "CODE",
        detail: "CODE",
        transcript_path: "PATH",
        output_path: "PATH"
      },
      "agent.v1.UserDisplayInfo": {
        user_id: "SAFE",
        display_name: "SAFE",
        email: "SAFE",
        profile_picture_url: "SAFE"
      },
      "agent.v1.UserMessage": {
        text: "CODE",
        rich_text: "CODE",
        text_blob_id: "SAFE",
        rich_text_blob_id: "SAFE",
        message_id: "SAFE",
        prompt_reference_id: "SAFE",
        thread_id: "SAFE",
        simulated_message_metadata: "CODE",
        best_of_n_group_id: "SAFE",
        conversation_state_blob_id: "SAFE",
        subagent_system_reminder: "CODE",
        forked_context: "CODE",
        triggering_user_info: "SAFE",
        hook_additional_contexts: "CODE",
        project_details: "CODE",
        started_at_ms: "SAFE",
        completed_at_ms: "SAFE",
        sent_by_agent_id: "SAFE",
        reply_to: "SAFE"
      },
      "agent.v1.MessageSender": {
        id: "SAFE",
        display_name: "CODE"
      },
      "agent.v1.ProjectDetails": {
        name: "CODE",
        subagent: "CODE",
        side_chat: "CODE",
        init_description: "CODE"
      },
      "agent.v1.ProjectSubagentDetails": {
        store_dir: "CODE"
      },
      "agent.v1.ProjectSideChatDetails": {
        store_dir: "CODE"
      },
      "agent.v1.UserMessage.SimulatedMessageMetadata": {
        fsd_finding_action: "SAFE",
        task_id: "SAFE",
        title: "CODE",
        url: "CODE"
      },
      "agent.v1.InteractionResponseMetadata": {
        interaction_id: "SAFE",
        skipped_question_ids: "SAFE"
      },
      "agent.v1.SubscriptionEventDisplay": {
        display_label: "CODE",
        resource_url: "CODE",
        subscription_id: "SAFE"
      },
      "agent.v1.AssistantMessage": {
        text: "CODE",
        started_at_ms: "SAFE",
        completed_at_ms: "SAFE"
      },
      "agent.v1.ThinkingMessage": {
        text: "CODE",
        started_at_ms: "SAFE",
        completed_at_ms: "SAFE"
      },
      "agent.v1.InteractionUpdate": {
        message_started_at_ms: "SAFE"
      },
      "agent.v1.ToolRequestsListedUpdate": {
        call_count: "SAFE"
      },
      "agent.v1.ShellCommand": {
        command: "CODE"
      },
      "agent.v1.ShellOutput": {
        stdout: "CODE",
        stderr: "CODE"
      },
      "agent.v1.ConversationSummary": {
        summary: "CODE"
      },
      "agent.v1.ConversationSummaryArchive": {
        summary: "CODE",
        summarized_messages: "SAFE",
        summary_message: "SAFE"
      },
      "agent.v1.ConversationPlan": {
        plan: "CODE"
      },
      "agent.v1.ConversationSearchArgs": {
        query: "CODE",
        tool_call_id: "SAFE"
      },
      "agent.v1.AgentStoreConflictArgs": {
        advance: "SAFE"
      },
      "agent.v1.AgentStoreConflictCursor": {
        journal_epoch: "SAFE",
        seq: "SAFE",
        last_event_id: "SAFE"
      },
      "agent.v1.AgentStoreConflictError": {
        error: "CODE"
      },
      "agent.v1.AgentStoreConflictEvent": {
        v: "SAFE",
        event_id: "SAFE",
        journal_epoch: "SAFE",
        seq: "SAFE",
        ts_ms: "SAFE",
        kind: "SAFE",
        store_id: "SAFE",
        original_rel_path: "PATH",
        conflict_rel_path: "PATH",
        original_abs_path: "PATH",
        conflict_abs_path: "PATH",
        preserved_bytes: "SAFE",
        scope_kind: "SAFE",
        limit_bytes: "SAFE",
        usage_bytes: "SAFE"
      },
      "agent.v1.AgentStoreConflictSuccess": {
        gap: "SAFE"
      },
      "agent.v1.ConversationSearchError": {
        error: "CODE"
      },
      "agent.v1.ConversationSearchHit": {
        conversation_id: "SAFE",
        title: "CODE",
        source: "SAFE",
        updated_at_ms: "SAFE",
        snippet: "CODE"
      },
      "agent.v1.ConversationSearchSuccess": {
        truncated: "SAFE",
        partial: "SAFE",
        rebuilding: "SAFE"
      },
      "agent.v1.PlanRegistryEntry": {
        id: "SAFE",
        path: "PATH"
      },
      "agent.v1.GoalState": {
        conversation_id: "SAFE",
        goal_id: "SAFE",
        objective: "CODE",
        status: "SAFE",
        idle_continuations_without_tool_calls: "SAFE",
        active_duration_ms: "SAFE",
        last_accrued_at_ms: "SAFE",
        continuation_count: "SAFE",
        agent_session_id: "SAFE",
        context_tokens_added: "SAFE"
      },
      "agent.v1.CreateGoalArgs": {
        objective: "CODE"
      },
      "agent.v1.CreateGoalSuccess": {},
      "agent.v1.GoalError": {
        error: "CODE"
      },
      "agent.v1.UpdateGoalArgs": {
        status: "SAFE"
      },
      "agent.v1.UpdateGoalSuccess": {
        status: "SAFE"
      },
      "agent.v1.TrackedGitRepo": {
        repo_path: "PATH",
        branch_name: "SAFE"
      },
      "agent.v1.FileState": {
        content: "CODE",
        initial_content: "CODE"
      },
      "agent.v1.FileStateStructure": {
        content: "CODE",
        initial_content: "CODE"
      },
      "agent.v1.BackgroundSubagentCompletionAction": {
        parent_tool_call_id: "SAFE",
        subagent_id: "SAFE",
        final_assistant_message: "CODE",
        transcript_path: "PATH",
        status_path: "PATH"
      },
      "agent.v1.UserMessageAction": {
        user_message: "CODE",
        request_context: "CODE",
        send_to_interaction_listener: "SAFE",
        prepend_user_messages: "CODE",
        backgrounded_tool_call_ids: "SAFE",
        interrupted_pending_tool_call_resolutions: "CODE",
        conversation_history: "CODE",
        trailing_conversation_history: "CODE"
      },
      "agent.v1.SubscriptionNotificationAction": {
        notifications: "CODE",
        request_context: "CODE",
        send_to_interaction_listener: "SAFE"
      },
      "agent.v1.ResumeAction": {
        request_context: "CODE"
      },
      "agent.v1.InjectContextAction": {
        injection_id: "SAFE",
        expected_run_id: "SAFE",
        user_context: "CODE",
        system_context: "CODE"
      },
      "agent.v1.UserContextInjection": {
        user_message: "CODE",
        request_context: "CODE"
      },
      "agent.v1.SystemContextInjection": {
        producer: "SAFE",
        content: "CODE"
      },
      "agent.v1.ContextInjectionState": {
        queued: "SAFE",
        delivered: "SAFE",
        queued_for_next_turn: "SAFE",
        cancelled: "SAFE",
        rejected: "SAFE"
      },
      "agent.v1.ContextInjectionQueued": {},
      "agent.v1.ContextInjectionDelivered": {
        step: "SAFE",
        delivery_batch_id: "SAFE",
        delivered_at_ms: "SAFE"
      },
      "agent.v1.ContextInjectionQueuedForNextTurn": {},
      "agent.v1.ContextInjectionCancelled": {},
      "agent.v1.ContextInjectionRejected": {
        reason: "SAFE"
      },
      "agent.v1.ConversationHistory": {
        messages: "CODE",
        replace_user_info: "SAFE"
      },
      "agent.v1.ConversationHistoryMessage": {
        user: "CODE",
        assistant: "CODE",
        tool: "CODE"
      },
      "agent.v1.ConversationHistoryUserMessage": {
        content: "CODE"
      },
      "agent.v1.ConversationHistoryUserContent": {
        text: "CODE",
        image: "CODE"
      },
      "agent.v1.ConversationHistoryTextContent": {
        text: "CODE"
      },
      "agent.v1.ConversationHistoryImageContent": {
        data: "CODE",
        mime_type: "SAFE"
      },
      "agent.v1.ConversationHistoryAssistantMessage": {
        content: "CODE"
      },
      "agent.v1.ConversationHistoryAssistantContent": {
        text: "CODE",
        reasoning: "CODE",
        redacted_reasoning: "CODE",
        tool_call: "CODE"
      },
      "agent.v1.ConversationHistoryReasoningContent": {
        text: "CODE",
        signature: "CODE"
      },
      "agent.v1.ConversationHistoryRedactedReasoningContent": {
        data: "CODE"
      },
      "agent.v1.ConversationHistoryToolCall": {
        tool_call_id: "SAFE",
        tool_name: "SAFE",
        args_json: "CODE"
      },
      "agent.v1.ConversationHistoryToolMessage": {
        tool_call_id: "SAFE",
        tool_name: "SAFE",
        content: "CODE",
        is_error: "SAFE",
        hook_additional_contexts: "CODE"
      },
      "agent.v1.ConversationHistoryToolResultContent": {
        text: "CODE",
        image: "CODE"
      },
      "agent.v1.CancelAction": {
        reason: "CODE",
        backgrounded_tool_call_ids: "SAFE",
        interrupted_pending_tool_call_resolutions: "CODE"
      },
      "agent.v1.CancelSubagentAction": {
        subagent_id: "SAFE"
      },
      "agent.v1.BackgroundShellAction": {
        tool_call_id: "SAFE"
      },
      "agent.v1.BackgroundSubagentAction": {
        tool_call_id: "SAFE"
      },
      "agent.v1.InterruptedPendingToolCallResolution": {
        tool_call_id: "SAFE",
        shell_result: "CODE",
        task_result: "CODE"
      },
      "agent.v1.InterruptedPendingToolCallResolutions": {
        resolutions: "CODE"
      },
      "agent.v1.CanvasGetUrlArgs": {
        canvas_id: "SAFE"
      },
      "agent.v1.CanvasGetUrlResult": {
        url: "SAFE"
      },
      "agent.v1.CanvasRegisterArgs": {
        path: "PATH"
      },
      "agent.v1.CanvasRegisterSuccess": {
        canvas_id: "SAFE"
      },
      "agent.v1.CanvasRegisterError": {
        error: "CODE"
      },
      "agent.v1.CanvasRegisterResult": {},
      "agent.v1.CanvasDestroyArgs": {
        canvas_id: "SAFE"
      },
      "agent.v1.CanvasDestroyResult": {},
      "agent.v1.ExecutePlanAction": {
        request_context: "CODE",
        plan_file_uri: "PATH",
        plan_file_content: "CODE",
        kickoff_message_id: "SAFE",
        plan_id: "SAFE",
        plan_file_path: "PATH"
      },
      "agent.v1.GoalContinuationAction": {},
      "agent.v1.ExecutePlanInfo": {
        plan_id: "SAFE",
        plan_title: "SAFE"
      },
      "agent.v1.ApiKeyCredentials": {
        api_key: "CREDENTIALS",
        base_url: "SAFE"
      },
      "agent.v1.ClientLlmGatewayCredential": {
        bearer_token: "CREDENTIALS"
      },
      "agent.v1.AzureCredentials": {
        api_key: "CREDENTIALS",
        base_url: "SAFE",
        deployment: "SAFE"
      },
      "agent.v1.BedrockCredentials": {
        access_key: "CREDENTIALS",
        secret_key: "CREDENTIALS",
        region: "SAFE",
        session_token: "CREDENTIALS"
      },
      "agent.v1.ModelDetails": {
        model_id: "SAFE",
        display_model_id: "SAFE",
        display_name: "SAFE",
        display_name_short: "SAFE",
        aliases: "SAFE"
      },
      "agent.v1.AgentRunRequest": {
        conversation_group_id: "SAFE",
        conversation_id: "SAFE",
        custom_system_prompt: "CODE",
        dev_raw_model_slug: "SAFE",
        harness: "SAFE",
        computer_use_coordinate_mode: "SAFE",
        can_create_cloud_subagents: "SAFE",
        suppress_subagent_progress_update_tool: "SAFE",
        run_id: "SAFE",
        agent_session_id: "SAFE",
        subagent_type_name: "CODE",
        client_llm_gateway_credential: "CREDENTIALS"
      },
      "agent.v1.SystemPromptSpec": {
        replace: "CODE",
        append: "CODE"
      },
      "agent.v1.AgentWebSocketRunIdentity": {
        run_id: "SAFE",
        request_id: "SAFE"
      },
      "agent.v1.AgentWebSocketHeader": {
        name: "SAFE",
        value: "CREDENTIALS"
      },
      "agent.v1.AgentWebSocketClientMessage": {
        run_id: "SAFE",
        message: "CODE"
      },
      "agent.v1.AgentWebSocketClientHalfClose": {
        run_id: "SAFE"
      },
      "agent.v1.AgentWebSocketCancelRun": {
        run_id: "SAFE"
      },
      "agent.v1.AgentWebSocketServerMessage": {
        run_id: "SAFE",
        message: "CODE"
      },
      "agent.v1.AgentWebSocketConnectErrorDetail": {
        type_name: "SAFE",
        binary_value: "CODE"
      },
      "agent.v1.AgentWebSocketConnectError": {
        raw_message: "CODE"
      },
      "agent.v1.ContextInjectionStateUpdate": {
        injection_id: "SAFE",
        state: "SAFE"
      },
      "agent.v1.TextDeltaUpdate": {
        text: "CODE"
      },
      "agent.v1.RoutedModelUpdate": {
        display_name: "SAFE"
      },
      "agent.v1.ToolCallStartedUpdate": {
        call_id: "SAFE",
        model_call_id: "SAFE"
      },
      "agent.v1.ToolCallCompletedUpdate": {
        call_id: "SAFE",
        model_call_id: "SAFE"
      },
      "agent.v1.ToolCallDeltaUpdate": {
        call_id: "SAFE",
        model_call_id: "SAFE"
      },
      "agent.v1.PartialToolCallUpdate": {
        call_id: "SAFE",
        args_text_delta: "CODE",
        model_call_id: "SAFE"
      },
      "agent.v1.ThinkingDeltaUpdate": {
        text: "CODE"
      },
      "agent.v1.SummaryUpdate": {
        summary: "CODE"
      },
      "agent.v1.ActiveBranchChange": {
        path: "PATH",
        branch_name: "SAFE"
      },
      "agent.v1.FeedbackRequestCategory": {
        id: "SAFE",
        label: "SAFE"
      },
      "agent.v1.FeedbackRequestCategoryGroup": {
        id: "SAFE",
        prompt: "SAFE",
        categories: "SAFE"
      },
      "agent.v1.FeedbackRequestUpdate": {
        request_id: "SAFE",
        canonical_model_name: "SAFE",
        categories: "SAFE",
        category_groups: "SAFE",
        show_form_immediately: "SAFE",
        title: "SAFE",
        negative_title: "SAFE",
        comment_placeholder: "SAFE"
      },
      "agent.v1.ResponseComparisonStarted": {
        display_order: "SAFE",
        parent_invocation_id: "SAFE",
        alternate_invocation_id: "SAFE",
        parent_response: "CODE",
        comparison_config_id: "SAFE",
        alternate_model_id: "SAFE"
      },
      "agent.v1.ResponseComparisonTextDelta": {
        text: "CODE"
      },
      "agent.v1.ResponseComparisonSkipped": {
        reason: "SAFE"
      },
      "agent.v1.ResponseComparisonUpdate": {
        comparison_id: "SAFE",
        started: "SAFE",
        text_delta: "CODE",
        completed: "SAFE",
        skipped: "SAFE"
      },
      "agent.v1.PostRequestPromptUpdate": {
        title: "SAFE",
        message: "SAFE",
        button_label: "SAFE",
        button_url: "SAFE"
      },
      "agent.v1.GrokBotNudgeUpdate": {
        job: "SAFE",
        description: "SAFE"
      },
      "agent.v1.InteractionQuery": {},
      "agent.v1.InteractionResponse": {},
      "agent.v1.ListArtifactsRequest": {
        extra_paths: "PATH"
      },
      "agent.v1.ListArtifactsResponse": {
        path_errors: {
          key: "PATH",
          value: "CODE"
        }
      },
      "agent.v1.ArtifactPathError": {
        kind: "SAFE",
        code: "SAFE",
        message: "PATH"
      },
      "agent.v1.AskQuestionInteractionQuery": {
        tool_call_id: "SAFE"
      },
      "agent.v1.ConversationStateStructure": {
        pending_tool_calls: "CODE",
        previous_workspace_uris: "PATH",
        read_paths: "PATH",
        tracked_git_repo_branches: "CODE",
        active_branch_name: "SAFE",
        agent_type: "SAFE",
        conversation_started_timestamp_ms: "SAFE",
        conversation_started_time_zone: "SAFE",
        completed_ask_question_tool_call_ids: "SAFE",
        durable_skill_blocks: "CODE",
        durable_custom_mode_id: "PATH",
        root_prompt_messages_json: "SAFE",
        turns: "SAFE",
        todos: "SAFE",
        summary: "SAFE",
        plan: "SAFE",
        summary_archive: "SAFE",
        file_states: {
          key: "PATH",
          value: "SAFE"
        },
        file_states_v2: {
          key: "PATH",
          value: "CODE"
        },
        summary_archives: "SAFE",
        plans: {
          key: "SAFE"
        },
        communicate_update_history: "CODE",
        communicate_update_states_by_parent_tool_call_id: {
          key: "SAFE",
          value: "CODE"
        },
        subagent_runs_by_parent_tool_call_id: {
          key: "SAFE",
          value: "CODE"
        },
        communicate_update_final_summary: "CODE",
        communicate_update_completed_subtitle: "CODE",
        subagent_states: {
          key: "SAFE",
          value: "CODE"
        },
        subagent_state_refs: {
          key: "SAFE",
          value: "SAFE"
        },
        subagent_threads: {
          key: "SAFE",
          value: "SAFE"
        },
        recent_user_message_ids: "SAFE",
        recent_user_message_ids_older_turn_count: "SAFE",
        mentioned_agent_ids: "SAFE"
      },
      "agent.v1.ShellCommandParsingResult.ExecutableCommandArg": {
        type: "SAFE",
        value: "CODE"
      },
      "agent.v1.ShellCommandParsingResult.ExecutableCommand": {
        name: "CODE",
        full_text: "CODE"
      },
      "agent.v1.CommandClassifierResult.ClassifiedCommand": {
        name: "CODE",
        arguments: "CODE",
        suggested_allowlist_entry: "CODE",
        subcommand_tokens: "CODE"
      },
      "agent.v1.ShellArgs": {
        command: "CODE",
        working_directory: "PATH",
        tool_call_id: "SAFE",
        simple_commands: "CODE",
        description: "SAFE",
        smart_mode_approval: "CODE",
        conversation_id: "SAFE",
        admin_command_denylist: "CODE",
        request_id: "SAFE",
        secret_scope_id: "SAFE"
      },
      "agent.v1.ShellAllowlistPrecheckArgs": {
        command: "CODE",
        working_directory: "PATH",
        parsing_result: "CODE",
        classifier_result: "CODE",
        tool_call_id: "SAFE"
      },
      "agent.v1.ShellAllowlistPrecheckResult": {
        allowlisted: "SAFE"
      },
      "agent.v1.WebFetchAllowlistPrecheckArgs": {
        url: "PATH",
        tool_call_id: "SAFE"
      },
      "agent.v1.WebFetchAllowlistPrecheckResult": {
        allowlisted: "SAFE"
      },
      "agent.v1.SmartModeApproval": {
        request_id: "SAFE",
        reason: "CODE"
      },
      "agent.v1.ShellHookApprovalRequirement": {
        kind: "SAFE",
        reason: "CODE"
      },
      "agent.v1.ShellOutputNotificationConfig": {
        pattern: "CODE",
        reason: "CODE",
        debounce: "SAFE",
        notification_limit: "SAFE"
      },
      "agent.v1.ForceBackgroundShellArgs": {
        tool_call_id: "SAFE"
      },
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
      }