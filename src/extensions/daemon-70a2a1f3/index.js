#!/usr/bin/env node
/* @cursor-reversed:include "parts/000001-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000002-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000003-reportEvent.js" */
/* @cursor-reversed:include "parts/000004-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000017-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000018-setExtension.js" */
/* @cursor-reversed:include "parts/000019-makeUtilCommon.js" */
/* @cursor-reversed:include "parts/000020-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000031-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000032-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000033-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000034-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000035-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000036-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000037-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000038-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000039-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000050-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000051-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000052-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000053-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000065-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000066-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000067-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000068-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000069-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000070-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000071-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000072-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000073-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000074-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000085-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000086-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000087-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000098-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000099-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000113-isAdminCommandDenylistSeparator.js" */
/* @cursor-reversed:include "parts/000114-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000115-getFirstItem.js" */
/* @cursor-reversed:include "parts/000116-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000117-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000133-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000134-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000135-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000151-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000167-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000168-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000183-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000199-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000200-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000201-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000202-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000203-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000219-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000220-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000237-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000238-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000239-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000240-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000241-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000242-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000243-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000244-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000256-statSyncNoException.js" */
/* @cursor-reversed:include "parts/000257-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000258-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000259-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000260-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000261-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000262-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000263-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000264-withTimeout.js" */
/* @cursor-reversed:include "parts/000265-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000266-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000267-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000268-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000269-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000270-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000271-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000272-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000273-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000274-conflictNoticeNoteDeferredEagerWrittenPath.js" */
/* @cursor-reversed:include "parts/000275-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000276-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000277-describeExpandedCallFailure.js" */
/* @cursor-reversed:include "parts/000278-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000279-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000280-createSubagentExecutor.js" */
/* @cursor-reversed:include "parts/000281-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000292-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000293-createClientStreamingFn.js" */
/* @cursor-reversed:include "parts/000294-negotiateProtocol.js" */
/* @cursor-reversed:include "parts/000295-createConnectRouter.js" */
/* @cursor-reversed:include "parts/000296-createConnectionStalledError.js" */
/* @cursor-reversed:include "parts/000297-resolveAgentRetryPolicy.js" */
/* @cursor-reversed:include "parts/000298-runTurnWithRetries.js" */
/* @cursor-reversed:include "parts/000299-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000300-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000301-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000302-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000303-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000304-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000305-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000306-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000323-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000324-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000325-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000326-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000339-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000340-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000344-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000412-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000413-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000437-connectErrorFromNodeReason.js" */
/* @cursor-reversed:include "parts/000438-universalResponseToNodeResponse.js" */
/* @cursor-reversed:include "parts/000439-parseInlineTable.js" */
/* @cursor-reversed:include "parts/000440-isUsageEligibleTeam.js" */
/* @cursor-reversed:include "parts/000441-detailForReason.js" */
/* @cursor-reversed:include "parts/000442-fromRedactedAssistantMessage.js" */
/* @cursor-reversed:include "parts/000443-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000461-parseClassification.js" */
/* @cursor-reversed:include "parts/000462-createEventSourceParserStream.js" */
/* @cursor-reversed:include "parts/000463-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000464-fixJson.js" */
/* @cursor-reversed:include "parts/000465-convertToLanguageModelMessage.js" */
/* @cursor-reversed:include "parts/000466-mergeStreams.js" */
/* @cursor-reversed:include "parts/000467-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000479-withUserTurnReminders.js" */
/* @cursor-reversed:include "parts/000480-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000481-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000482-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000483-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000484-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000485-createJimp.js" */
/* @cursor-reversed:include "parts/000486-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000487-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000488-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000489-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000490-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000491-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000504-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000505-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000506-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000507-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000508-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000509-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000510-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000535-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000536-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000537-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000538-prependOverviewMetadataLine.js" */
/* @cursor-reversed:include "parts/000539-resolveImageMimeType.js" */
/* @cursor-reversed:include "parts/000540-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000541-claudeCodeCompactionPromptForVariant.js" */
/* @cursor-reversed:include "parts/000542-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000543-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000544-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000545-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000546-grayMatter.js" */
/* @cursor-reversed:include "parts/000547-checkForAgentSingleMessageLooping.js" */
/* @cursor-reversed:include "parts/000548-fromRedactedApplyAgentDiffArgs.js" */
/* @cursor-reversed:include "parts/000549-fromRedactedReadCanvasSuccess.js" */
/* @cursor-reversed:include "parts/000550-toRedactedConnectScmRequestResponse.js" */
/* @cursor-reversed:include "parts/000551-fromRedactedTrackedTaskLinkView_target.js" */
/* @cursor-reversed:include "parts/000552-fromRedactedUpdateTodosToolCall.js" */
/* @cursor-reversed:include "parts/000553-fromRedactedEditWritePermissionDenied.js" */
/* @cursor-reversed:include "parts/000554-fromRedactedGetPrCodeTourError.js" */
/* @cursor-reversed:include "parts/000555-fromRedactedLsResult.js" */
/* @cursor-reversed:include "parts/000556-toRedactedMcpRejected.js" */
/* @cursor-reversed:include "parts/000557-toRedactedPiEditToolResult.js" */
/* @cursor-reversed:include "parts/000558-toRedactedPostCommentAction.js" */
/* @cursor-reversed:include "parts/000559-fromRedactedReadToolCall.js" */
/* @cursor-reversed:include "parts/000560-toRedactedReportBugArgs.js" */
/* @cursor-reversed:include "parts/000561-toRedactedRequestContextEnv.js" */
/* @cursor-reversed:include "parts/000562-fromRedactedConversationSearchHit.js" */
/* @cursor-reversed:include "parts/000563-toRedactedSelectedUIElement.js" */
/* @cursor-reversed:include "parts/000564-toRedactedGetDiffRequest.js" */
/* @cursor-reversed:include "parts/000565-fromRedactedSetupVmEnvironmentResult_resul.js" */
/* @cursor-reversed:include "parts/000566-toRedactedShellTimeout.js" */
/* @cursor-reversed:include "parts/000567-toRedactedWebFetchToolCall.js" */
/* @cursor-reversed:include "parts/000568-fromRedactedTargetMachine.js" */
/* @cursor-reversed:include "parts/000569-fromRedactedToolCall_tool.js" */
/* @cursor-reversed:include "parts/000570-toRedactedConversationHistoryUserContent.js" */
/* @cursor-reversed:include "parts/000571-toRedactedUserMessage_SimulatedMessageMeta.js" */
/* @cursor-reversed:include "parts/000572-toRedactedHeartbeatUpdate.js" */
/* @cursor-reversed:include "parts/000573-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000574-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000575-fromRedactedAfterAgentResponseRequestRespo.js" */
/* @cursor-reversed:include "parts/000576-fromRedactedPiReadExecResult.js" */
/* @cursor-reversed:include "parts/000577-fromRedactedSubagentAwaitComplete.js" */
/* @cursor-reversed:include "parts/000578-toRedactedExecClientMessage_message.js" */
/* @cursor-reversed:include "parts/000579-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000590-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000591-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000604-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000605-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000606-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000607-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000608-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000609-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000610-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000611-executeRemotePreToolUseHook.js" */
/* @cursor-reversed:include "parts/000612-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000613-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000614-executeSelfSummaryWithRetry.js" */
/* @cursor-reversed:include "parts/000615-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000616-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000617-formatCodeBlock.js" */
/* @cursor-reversed:include "parts/000618-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000638-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000639-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000640-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000641-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000654-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000655-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000656-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000657-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000658-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000682-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000683-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000695-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000696-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000708-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000709-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000738-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000739-trackComputerUseFailure.js" */
/* @cursor-reversed:include "parts/000740-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000741-shouldPreferRedactedReadTool.js" */
/* @cursor-reversed:include "parts/000742-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000767-isRootProjectUserMessage.js" */
/* @cursor-reversed:include "parts/000768-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000769-normalizeMcpArgumentsToInputSchema.js" */
/* @cursor-reversed:include "parts/000770-symbolicPathArgumentsForReview.js" */
/* @cursor-reversed:include "parts/000771-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000790-isAnthropicModelId.js" */
/* @cursor-reversed:include "parts/000791-Opus5CommunicatingWithUserSection.js" */
/* @cursor-reversed:include "parts/000792-NamedAgentSharedSubscriptionInstructions.js" */
/* @cursor-reversed:include "parts/000793-Gpt56VisualizationSection.js" */
/* @cursor-reversed:include "parts/000794-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000795-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000796-getHardcodedNetworkPolicy.js" */
/* @cursor-reversed:include "parts/000797-mergeCommonWorkspaceFields.js" */
/* @cursor-reversed:include "parts/000798-spawnUnsafe.js" */
/* @cursor-reversed:include "parts/000799-initBashState.js" */
/* @cursor-reversed:include "parts/000800-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000801-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000802-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000803-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000804-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000805-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000806-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000807-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000818-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000819-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000820-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000821-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000822-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000823-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000824-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000825-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000826-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000827-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000828-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000829-fallbackMarketplaceName.js" */
/* @cursor-reversed:include "parts/000830-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000831-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000844-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000845-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000846-requireFloat.js" */
/* @cursor-reversed:include "parts/000847-requireLoader.js" */
/* @cursor-reversed:include "parts/000848-requireDumper.js" */
/* @cursor-reversed:include "parts/000849-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000850-loadPluginContentFromDir.js" */
/* @cursor-reversed:include "parts/000851-extractScopedTo.js" */
/* @cursor-reversed:include "parts/000852-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000863-parseReadonly.js" */
/* @cursor-reversed:include "parts/000864-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000865-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000866-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000867-matchesAllowedMcpServerEntry.js" */
/* @cursor-reversed:include "parts/000868-authorizationSchemeForLog.js" */
/* @cursor-reversed:include "parts/000869-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000870-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000871-en_default2.js" */
/* @cursor-reversed:include "parts/000872-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000873-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000874-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000875-isOAuthCredentialRejectionError.js" */
/* @cursor-reversed:include "parts/000876-expandString.js" */
/* @cursor-reversed:include "parts/000877-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000878-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000879-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000880-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000881-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000882-structuredContentOf.js" */
/* @cursor-reversed:include "parts/000883-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000895-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000896-serverFingerprint.js" */
/* @cursor-reversed:include "parts/000897-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000916-isPathWithin2.js" */
/* @cursor-reversed:include "parts/000917-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000918-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000919-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000920-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000921-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000922-getLocalGitDiff.js" */
/* @cursor-reversed:include "parts/000923-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000941-resolveFileReadBlock.js" */
/* @cursor-reversed:include "parts/000942-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000943-buildTreeStructure.js" */
/* @cursor-reversed:include "parts/000944-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000945-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000946-fingerprintFile.js" */
/* @cursor-reversed:include "parts/000947-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000948-tryParseIpAddress3.js" */
/* @cursor-reversed:include "parts/000949-MetaParentAgentDescription.js" */
/* @cursor-reversed:include "parts/000950-buildMcpMetaToolInstructions.js" */
/* @cursor-reversed:include "parts/000951-CodeCitationInstructionsSection.js" */
/* @cursor-reversed:include "parts/000952-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000953-getSlackFinalMessageDeliveryGuidance.js" */
/* @cursor-reversed:include "parts/000954-CloudTaskInstructions.js" */
/* @cursor-reversed:include "parts/000955-EnvironmentSetupSpecificInstructions.js" */
/* @cursor-reversed:include "parts/000956-McpFileSystemInstructions2.js" */
/* @cursor-reversed:include "parts/000957-DefiningSuccessStateSection.js" */
/* @cursor-reversed:include "parts/000958-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000959-CodexSystemPromptComponent.js" */
/* @cursor-reversed:include "parts/000960-CodexSparkSystemPromptComponent.js" */
/* @cursor-reversed:include "parts/000961-Gpt5GrepOnlyContextUnderstandingSection.js" */
/* @cursor-reversed:include "parts/000962-prioritizeCursorBlameLearningTools.js" */
/* @cursor-reversed:include "parts/000963-SwarmOverviewShared.js" */
/* @cursor-reversed:include "parts/000964-buildSubagentConfigs.js" */
/* @cursor-reversed:include "parts/000965-processSelectedContext.js" */
/* @cursor-reversed:include "parts/000970-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000971-CommittingChangesSection.js" */
/* @cursor-reversed:include "parts/000972-omitSkillsToFit.js" */
/* @cursor-reversed:include "parts/000973-AgentSkillsSectionLayout.js" */
/* @cursor-reversed:include "parts/000974-UserInfoComponent.js" */
/* @cursor-reversed:include "parts/000975-buildAgentEnvironmentTransitionReminder.js" */
/* @cursor-reversed:include "parts/000976-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000977-parseAgentType.js" */
/* @cursor-reversed:include "parts/000978-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000997-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/000998-createConflictNoticeOnlyCollector.js" */
/* @cursor-reversed:include "parts/000999-streamModelAndCollectToolCalls.js" */
/* @cursor-reversed:include "parts/001000-buildPendingToolExecutionContract.js" */
/* @cursor-reversed:include "parts/001001-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001002-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001003-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001004-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001005-computeRestoredTokenStaleness.js" */
/* @cursor-reversed:include "parts/001006-countFileAttachmentTokens.js" */
/* @cursor-reversed:include "parts/001007-applyAskQuestionCompletion.js" */
/* @cursor-reversed:include "parts/001008-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001009-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001010-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001011-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001030-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001049-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001050-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001051-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001052-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001053-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001054-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001055-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001056-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001057-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001058-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001059-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001060-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001061-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001062-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001063-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001064-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001065-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001066-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001067-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001068-createSplitStepStateHandler.js" */
/* @cursor-reversed:include "parts/001069-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001090-wrapUserQuery.js" */
/* @cursor-reversed:include "parts/001091-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001092-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001093-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001094-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001095-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001096-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001097-tryResolveForcedSubagentModel.js" */
/* @cursor-reversed:include "parts/001098-resolveTaskSubagentConfig.js" */
/* @cursor-reversed:include "parts/001099-getUserAttachedVideoPaths.js" */
/* @cursor-reversed:include "parts/001100-buildTaskParametersSchema.js" */
/* @cursor-reversed:include "parts/001101-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001112-noteDeliveredAskQuestionAnswer.js" */
/* @cursor-reversed:include "parts/001113-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001114-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001115-buildClientSubagentSessionProfile.js" */
/* @cursor-reversed:include "parts/001116-PlanModeSystemReminderDefault.js" */
/* @cursor-reversed:include "parts/001117-loadSmartModeProjectPermissionsContext.js" */
/* @cursor-reversed:include "parts/001118-buildSmartModeMcpApprovalTarget.js" */
/* @cursor-reversed:include "parts/001119-createSmartModeShellReviewGate.js" */
/* @cursor-reversed:include "parts/001120-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001121-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001122-buildAwaitParametersSchema.js" */
/* @cursor-reversed:include "parts/001123-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001124-getDescription.js" */
/* @cursor-reversed:include "parts/001125-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001126-formatCanvasSaveFooter.js" */
/* @cursor-reversed:include "parts/001127-runSingleEdit.js" */
/* @cursor-reversed:include "parts/001128-createStreamingPlanParser.js" */
/* @cursor-reversed:include "parts/001129-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001130-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001131-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001132-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001133-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001134-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001135-formatFilesForGlob.js" */
/* @cursor-reversed:include "parts/001136-paginateContent.js" */
/* @cursor-reversed:include "parts/001137-createStreamingShellHandler.js" */
/* @cursor-reversed:include "parts/001138-RGBToHSL.js" */
/* @cursor-reversed:include "parts/001139-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001140-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001205-getException.js" */
/* @cursor-reversed:include "parts/001206-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001207-createParametersSchemaLatest.js" */
/* @cursor-reversed:include "parts/001208-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001209-createReadLintsToolCall2.js" */
/* @cursor-reversed:include "parts/001210-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001211-rechunkContextualizeWithNapi.js" */
/* @cursor-reversed:include "parts/001212-convertTargetDirsToGlob.js" */
/* @cursor-reversed:include "parts/001213-getDescriptionDsv3.js" */
/* @cursor-reversed:include "parts/001214-createShellOutputNotificationError.js" */
/* @cursor-reversed:include "parts/001215-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001216-createSwitchModeToolCall.js" */
/* @cursor-reversed:include "parts/001217-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001218-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001219-applyUpdatedHookInput2.js" */
/* @cursor-reversed:include "parts/001220-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001221-executeMetaParentTaskTool.js" */
/* @cursor-reversed:include "parts/001222-extractResultText.js" */
/* @cursor-reversed:include "parts/001223-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001224-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001225-createUnifiedAgentConfig.js" */
/* @cursor-reversed:include "parts/001226-createDsv3GrepTool.js" */
/* @cursor-reversed:include "parts/001227-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001228-buildFormattingOptions.js" */
/* @cursor-reversed:include "parts/001229-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001246-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001247-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001248-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001249-turnModeStamp.js" */
/* @cursor-reversed:include "parts/001250-readMessageMember.js" */
/* @cursor-reversed:include "parts/001251-parseManifestText.js" */
/* @cursor-reversed:include "parts/001252-interceptHostOwnedSteerAck.js" */
/* @cursor-reversed:include "parts/001253-scanHistoryThroughTurnColumns.js" */
/* @cursor-reversed:include "parts/001254-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001255-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001256-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001257-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001258-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001259-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001260-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001261-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001262-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001282-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001283-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001295-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001296-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001297-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001298-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001299-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001300-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001340-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001341-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001342-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001343-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001344-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001345-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001346-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001347-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001348-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001349-resolveAgentWebSocketPreconnectMaxRetryDel.js" */
/* @cursor-reversed:include "parts/001350-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001351-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001352-createUnaryRetryInterceptor.js" */
/* @cursor-reversed:include "parts/001353-classifyTlsVendor.js" */
/* @cursor-reversed:include "parts/001354-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001355-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001356-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001357-normalizeConnectError.js" */
/* @cursor-reversed:include "parts/001358-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001359-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001360-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001361-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001362-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001363-hostedChildTurnOptions.js" */
/* @cursor-reversed:include "parts/001364-checkpointWithCanonicalGoal.js" */
/* @cursor-reversed:include "parts/001365-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001382-dropTelemetryFailure.js" */
/* @cursor-reversed:include "parts/001383-isAwaitBackgroundMode.js" */
/* @cursor-reversed:include "parts/001384-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001385-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001402-clonedWork.js" */
/* @cursor-reversed:include "parts/001403-createHostedSession.js" */
/* @cursor-reversed:include "parts/001404-resumedDescendantHandles.js" */
/* @cursor-reversed:include "parts/001405-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001406-subagentModelConfigFromWire.js" */
/* @cursor-reversed:include "parts/001407-createManagedLocalSmartModeClassifierExecu.js" */
/* @cursor-reversed:include "parts/001408-toolCallPartFromProto.js" */
/* @cursor-reversed:include "parts/001409-toLocalLoopAttemptTelemetryInput.js" */
/* @cursor-reversed:include "parts/001410-createRunInferencePromptSessionFactory.js" */
/* @cursor-reversed:include "parts/001411-isSafeFuzzyModelSuffix.js" */
/* @cursor-reversed:include "parts/001412-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001424-modelSupportsAssistantMessagePrefill.js" */
/* @cursor-reversed:include "parts/001425-createResponsesPromptSession.js" */
/* @cursor-reversed:include "parts/001426-createAgentHostWithManagedLocalFactory.js" */
/* @cursor-reversed:include "parts/001427-refuseDefaultHomeStorageDirInTests.js" */
/* @cursor-reversed:include "parts/001428-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001429-toWatchSessionsEvent.js" */
/* @cursor-reversed:include "parts/001430-sanitizeErrorMessage.js" */
/* @cursor-reversed:include "parts/001431-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001432-toProtoRunResult.js" */
/* @cursor-reversed:include "parts/001433-startAgentHostRpcServer.js" */
/* @cursor-reversed:include "parts/001434-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001435-isMcpToolServiceRefusal.js" */
/* @cursor-reversed:include "parts/001436-parseAnnotationsJson.js" */
/* @cursor-reversed:include "parts/001437-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001438-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001439-VariableDeclaration.js" */
/* @cursor-reversed:include "parts/001440-abortLeftoverShell.js" */
/* @cursor-reversed:include "parts/001441-scheduleAgentDataCleanup.js" */
/* @cursor-reversed:include "parts/001442-createHeadlessMcpLease.js" */
/* @cursor-reversed:include "parts/001443-resolveSurfaceHookClient.js" */
/* @cursor-reversed:include "parts/001444-readForeignConnectError.js" */
/* @cursor-reversed:include "parts/001445-serveRun.js" */
/* @cursor-reversed:include "parts/001446-createStitchedAgentHost.js" */
/* @cursor-reversed:include "parts/001447-secretEnvNames.js" */
/*! Bundled license information:

smol-toml/dist/error.js:
smol-toml/dist/primitive.js:
smol-toml/dist/date.js:
smol-toml/dist/extract.js:
smol-toml/dist/util.js:
smol-toml/dist/struct.js:
smol-toml/dist/parse.js:
smol-toml/dist/stringify.js:
smol-toml/dist/index.js:
  (*!
   * Copyright (c) Squirrel Chat et al., All rights reserved.
   * SPDX-License-Identifier: BSD-3-Clause
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice, this
   *    list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the
   *    documentation and/or other materials provided with the distribution.
   * 3. Neither the name of the copyright holder nor the names of its contributors
   *    may be used to endorse or promote products derived from this software without
   *    specific prior written permission.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
   * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
   * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
   * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
   * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
   * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
   * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
   * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
   * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
   * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
   *)

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

image-q/dist/cjs/image-q.cjs:
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * cie94.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ciede2000.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * cmetric.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * common.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * constants.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ditherErrorDiffusionArray.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * euclidean.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * helper.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * hueStatistics.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * iq.ts - Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * lab2rgb.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * lab2xyz.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * manhattanNeuQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * nearestColor.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * palette.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * pngQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * point.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * pointContainer.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2hsl.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2lab.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2xyz.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ssim.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * wuQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * xyz2lab.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * xyz2rgb.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * MIT License
   *
   * Copyright 2015-2018 Igor Bezkrovnyi
   *
   * Permission is hereby granted, free of charge, to any person obtaining a copy
   * of this software and associated documentation files (the "Software"), to
   * deal in the Software without restriction, including without limitation the
   * rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
   * sell copies of the Software, and to permit persons to whom the Software is
   * furnished to do so, subject to the following conditions:
   *
   * The above copyright notice and this permission notice shall be included in
   * all copies or substantial portions of the Software.
   *
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
   * THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
   * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
   * IN THE SOFTWARE.
   *
   * riemersma.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * colorHistogram.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * neuquant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgbquant.ts - part of Image Quantization Library
   *)

is-extendable/index.js:
  (*!
   * is-extendable <https://github.com/jonschlinkert/is-extendable>
   *
   * Copyright (c) 2015, Jon Schlinkert.
   * Licensed under the MIT License.
   *)

strip-bom-string/index.js:
  (*!
   * strip-bom-string <https://github.com/jonschlinkert/strip-bom-string>
   *
   * Copyright (c) 2015, 2017, Jon Schlinkert.
   * Released under the MIT License.
   *)

mime-db/index.js:
  (*!
   * mime-db
   * Copyright(c) 2014 Jonathan Ong
   * Copyright(c) 2015-2022 Douglas Christopher Wilson
   * MIT Licensed
   *)

mime-types/index.js:
  (*!
   * mime-types
   * Copyright(c) 2014 Jonathan Ong
   * Copyright(c) 2015 Douglas Christopher Wilson
   * MIT Licensed
   *)

re2js/build/index.esm.js:
  (*!
   * re2js
   * RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
   *
   * @version v1.2.2
   * @author Alexey Vasiliev
   * @homepage https://github.com/le0pard/re2js#readme
   * @repository github:le0pard/re2js
   * @license MIT
   *)

undici/lib/web/fetch/body.js:
  (*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> *)

undici/lib/web/websocket/frame.js:
  (*! ws. MIT License. Einar Otto Stangvik <einaros@gmail.com> *)

tough-cookie/dist/cookie/cookie.js:
  (*!
   * Copyright (c) 2015-2020, Salesforce.com, Inc.
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   * this list of conditions and the following disclaimer.
   *
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   * this list of conditions and the following disclaimer in the documentation
   * and/or other materials provided with the distribution.
   *
   * 3. Neither the name of Salesforce.com nor the names of its contributors may
   * be used to endorse or promote products derived from this software without
   * specific prior written permission.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
