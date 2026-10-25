const execute = async (parentCtx, interactionHandler, requestedArgs, meta) => {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource17(env_2, createSpan(parentCtx.withName("callMcpToolExecute")), false);
          const startTime = Date.now();
          const mcpMode = mcpMetaToolEnabled ? "meta_tool" : "file_system";
          const inputSchema = normalizeArgumentsToInputSchema ? advertisedInputSchema(requestedArgs.server, requestedArgs.toolName) : void 0;
          const normalizationOptions = {
            renameUnmatchedKeys: renameUnmatchedArgumentKeys,
            wrapScalarArrayValues: renameUnmatchedArgumentKeys
          };
          const repair = inputSchema !== void 0 && repairArgumentsInOnePass?.() === true ? normalizeAndCoerceMcpArguments({
            args: requestedArgs.arguments,
            inputSchema,
            options: normalizationOptions
          }) : void 0;
          const schemaNormalization = repair?.normalization ?? (inputSchema === void 0 ? void 0 : normalizeMcpArgumentsToInputSchema(requestedArgs.arguments, inputSchema, normalizationOptions));
          const args = schemaNormalization === void 0 ? requestedArgs : {
            ...requestedArgs,
            arguments: repair?.arguments ?? schemaNormalization.arguments
          };
          const shims = new ShimCall();
          reportSchemaNormalizationShims(spanCtxt.ctx, shims, args.server, schemaNormalization);
          for (const kind of schemaNormalization?.automaticFixes ?? []) {
            onAutomaticArgumentFix?.(spanCtxt.ctx, kind, args.server);
          }
          const precededByGetMcpToolsSearch = mcpMetaToolEnabled && (await wasPrecededByGetMcpToolsSearch(spanCtxt.ctx, meta.stateHandler));
          const emitSuccessMetrics = (ctx, result, calledWithoutReadDef2) => {
            const durationMs2 = Date.now() - startTime;
            let responseBytes = 0;
            if (result.result.case === "success") {
              for (const item of result.result.value.content) {
                if (item.content.case === "text") {
                  responseBytes += item.content.value.outputLocation === void 0 ? Buffer.byteLength(item.content.value.text, "utf8") : Number(item.content.value.outputLocation.sizeBytes);
                } else if (item.content.case === "image") {
                  responseBytes += item.content.value.data.length;
                }
              }
            }
            emitCallMcpToolMetrics(ctx, {
              mcpMode,
              durationMs: durationMs2,
              success: true,
              responseBytes,
              calledWithoutReadDef: calledWithoutReadDef2
            });
            if (precededByGetMcpToolsSearch) {
              emitMcpSearchThenCallResult(ctx, "success");
            }
          };
          const emitErrorMetrics = (ctx, input) => {
            const {
              failureReason,
              retryable,
              calledWithoutReadDef: calledWithoutReadDef2,
              error: error3
            } = input;
            const durationMs2 = Date.now() - startTime;
            emitCallMcpToolMetrics(ctx, {
              mcpMode,
              durationMs: durationMs2,
              success: false,
              failureReason,
              retryable,
              calledWithoutReadDef: calledWithoutReadDef2
            });
            if (error3 !== void 0) {
              reportMcpMetaToolFailure(ctx, error3, {
                tool: name17,
                failureReason,
                retryable,
                server: args.server,
                toolName: args.toolName,
                mcpMode,
                durationMs: durationMs2
              });
            }
            if (precededByGetMcpToolsSearch) {
              emitMcpSearchThenCallResult(ctx, failureReason === CALL_MCP_TOOL_FAILURE_REASONS.TOOL_NOT_FOUND ? "tool_not_found" : "error");
            }
          };
          if (!mcpFileSystemOptions && !mcpMetaToolEnabled) {
            throw new Error("MCP file system options are required for CallMcpTool");
          }
          if (!allowInteractiveMcpAuth && args.toolName === MCP_AUTH_VIRTUAL_TOOL_NAME) {
            throw new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
              error: "Interactive MCP authentication is only available in the Cursor desktop IDE.",
              clientVisibleErrorMessage: nonInteractiveAuthError?.clientVisible ?? "Interactive MCP authentication is only available in the Cursor desktop IDE.",
              modelVisibleErrorMessage: nonInteractiveAuthError?.modelVisible ?? "Interactive MCP authentication is not available in this agent environment. Ask the user to authenticate the MCP server in the Cursor desktop IDE, then retry."
            });
          }
          if (args.toolName === MCP_AUTH_VIRTUAL_TOOL_NAME && !supportsInteractiveMcpAuth(args.server.trim())) {
            const nonAuthenticatableMessage = `"${args.server}" is a built-in Cursor server that does not use interactive authentication.`;
            throw new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
              error: nonAuthenticatableMessage,
              clientVisibleErrorMessage: nonAuthenticatableMessage,
              modelVisibleErrorMessage: `${nonAuthenticatableMessage} If its tools are failing, the failure is not an authentication problem; read the tool error and address that instead.`
            });
          }
          const blocked = blockedMcpToolFailure({
            server: args.server,
            toolName: args.toolName,
            modelSuffix: mcpToolBlockedModelSuffix,
            descriptor: serverDescriptors.get(args.server),
            isMcpToolBlocked
          });
          if (blocked !== void 0) {
            emitErrorMetrics(spanCtxt.ctx, {
              failureReason: blocked.failureReason,
              retryable: false,
              calledWithoutReadDef: false
            });
            throw blocked.error;
          }
          if (dynamicToolRegistry !== void 0 && !dynamicToolRegistry.isEmpty() && isReservedDynamicToolsNamespace(args.server)) {
            const innerTool = dynamicToolRegistry.getTool(args.toolName);
            logger39.info(spanCtxt.ctx, "Built-in tool dispatch via CallDynamicTool", {
              toolName: args.toolName,
              found: innerTool !== void 0
            });
            if (innerTool === void 0) {
              const availableTools = dynamicToolRegistry.getToolNames();
              const message = availableTools.length === 0 ? `No built-in tools are available ${useDynamicToolNamespaces ? "in namespace" : "on server"} "${args.server}".` : `Built-in tool "${args.toolName}" not found ${useDynamicToolNamespaces ? "in namespace" : "on server"} "${args.server}". Available tools: ${availableTools.join(", ")}. Use ${resolvedGetMcpToolsToolName} to discover their schemas.`;
              emitCallMcpToolMetrics(spanCtxt.ctx, {
                mcpMode: "meta_tool",
                durationMs: Date.now() - startTime,
                success: false,
                failureReason: CALL_MCP_TOOL_FAILURE_REASONS.TOOL_NOT_FOUND
              });
              if (precededByGetMcpToolsSearch) {
                emitMcpSearchThenCallResult(spanCtxt.ctx, "tool_not_found");
              }
              throw new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                error: message,
                clientVisibleErrorMessage: message,
                modelVisibleErrorMessage: message
              });
            }
            if (hackySymbolicToolCalls) {
              const symbolicPaths = collectSymbolicPathArguments(args.arguments);
              if (symbolicPaths.length > 0) {
                throw symbolicPathArgumentsUnsupportedError(args.toolName, symbolicPaths);
              }
            }
            const argsJson = JSON.stringify(args.arguments ?? {});
            const argsStream = (async function* () {
              yield argsJson;
            })();
            try {
              const output = await executeToolResultOrError(innerTool, spanCtxt.ctx, interactionHandler, argsStream, meta);
              const rendered = await renderToolResultOrError(spanCtxt.ctx, innerTool, output, {
                allTools: dynamicToolRegistry.getDescriptionProps().allTools,
                blobStore: meta.stateHandler?.getBlobStore?.()
              });
              if ("error" in output) {
                const message = rendered.content.filter(item => item.type === "text").map(item => item.text).join("\n") || "Dynamic tool execution failed";
                throw new DynamicToolExecutionError(output.errorClassification, {
                  error: message,
                  clientVisibleErrorMessage: message,
                  modelVisibleErrorMessage: message,
                  systemReminders: rendered.systemReminders
                });
              }
              const result = agentToolResultToMcpToolResult(rendered);
              emitCallMcpToolMetrics(spanCtxt.ctx, {
                mcpMode: "meta_tool",
                durationMs: Date.now() - startTime,
                success: true
              });
              if (precededByGetMcpToolsSearch) {
                emitMcpSearchThenCallResult(spanCtxt.ctx, "success");
              }
              return result;
            } catch (error3) {
              emitCallMcpToolMetrics(spanCtxt.ctx, {
                mcpMode: "meta_tool",
                durationMs: Date.now() - startTime,
                success: false,
                failureReason: CALL_MCP_TOOL_FAILURE_REASONS.OTHER
              });
              if (precededByGetMcpToolsSearch) {
                emitMcpSearchThenCallResult(spanCtxt.ctx, "error");
              }
              throw error3;
            }
          }
          if (validateMcpToolDescriptors) {
            await ensureToolOnMcpToolDescriptors({
              ctx: spanCtxt.ctx,
              serverIdentifier: args.server,
              toolName: args.toolName,
              stateHandler: meta.stateHandler
            });
          }
          if (schemaNormalization !== void 0 && schemaNormalization.missingRequired.length > 0 && schemaNormalization.undeclaredKeys.length === 0) {
            const refusal = shims.report(missingRequiredArguments.refused("missing_required_arguments", missingRequiredArgumentsMessage(args.toolName, schemaNormalization.missingRequired, JSON.stringify(inputSchema)), {
              server: args.server,
              missing: schemaNormalization.missingRequired.length
            }));
            shims.flush(spanCtxt.ctx);
            const error3 = new McpMissingRequiredArgumentsError(refusal.message);
            emitErrorMetrics(spanCtxt.ctx, {
              failureReason: CALL_MCP_TOOL_FAILURE_REASONS.MISSING_REQUIRED_ARGUMENTS,
              retryable: false,
              calledWithoutReadDef: false,
              error: error3
            });
            throw error3;
          }
          const unreadToolCheck = checkToolDefinitionRead(args.server, args.toolName, meta.stateHandler);
          const calledWithoutReadDef = unreadToolCheck.kind === "unread";
          logger39.info(spanCtxt.ctx, "MCP tool call", {
            server: args.server,
            toolName: args.toolName,
            calledWithoutReadDef,
            ...(calledWithoutReadDef && {
              unreadPath: unreadToolCheck.unreadPath
            })
          });
          let readToolDefReminder;
          if (unreadToolCheck.kind === "unread") {
            if (mcpMetaToolEnabled) {
              readToolDefReminder = `You called this tool without first discovering its schema via ${resolvedGetMcpToolsToolName}. For future calls, call ${resolvedGetMcpToolsToolName} with {"${useDynamicToolNamespaces ? "namespace" : "server"}":"${args.server}","toolName":"${args.toolName}"} before calling ${name17}.`;
            } else {
              readToolDefReminder = `You called this MCP tool without first reading its schema/descriptor file. For future calls to this tool, please read the tool definition at "${unreadToolCheck.unreadPath}" first to ensure you're using the correct parameters.`;
            }
          }
          const toolDefinitionPath = toolDefinitionPaths.get(`${args.server}:${args.toolName}`);
          const getInvalidArgsToolDefReminder = () => {
            if (readToolDefReminder !== void 0) {
              return readToolDefReminder;
            }
            if (mcpMetaToolEnabled) {
              return `The ${useDynamicToolNamespaces ? "namespace" : "MCP server"} rejected these arguments as invalid. Before retrying, call ${resolvedGetMcpToolsToolName} with {"${useDynamicToolNamespaces ? "namespace" : "server"}":"${args.server}","toolName":"${args.toolName}"} and rebuild the arguments from the returned input schema.`;
            }
            if (toolDefinitionPath !== void 0) {
              return `The MCP server rejected these arguments as invalid. Before retrying, read the tool definition at "${toolDefinitionPath}" and rebuild the arguments from that schema.`;
            }
            return `The MCP server rejected these arguments as invalid. Before retrying, read the MCP server descriptor files for "${args.server}" and the tool definition for "${args.toolName}" so the arguments match the schema.`;
          };
          const invalidArgsToolDefReminder = getInvalidArgsToolDefReminder();
          const descriptor = serverDescriptors.get(args.server);
          if (descriptor !== void 0) {
            spanCtxt.span.setAttribute("serverName", args.server);
            if (descriptor.tools.some(tool => tool.toolName === args.toolName)) {
              spanCtxt.span.setAttribute("toolName", args.toolName);
            }
          }
          const serverDisplayName = descriptor?.serverName ?? args.server;
          const plugin = descriptor?.plugin;
          const marketplace = descriptor?.marketplace;
          const pluginId = descriptor?.pluginDbId;
          const marketplaceId = descriptor?.marketplaceId;
          if (allowInteractiveMcpAuth && args.toolName === MCP_AUTH_VIRTUAL_TOOL_NAME) {
            const serverIdentifier = args.server.trim();
            if (serverIdentifier.length === 0) {
              const message = "Missing serverIdentifier or toolCallId";
              throw new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
                error: message,
                clientVisibleErrorMessage: message,
                modelVisibleErrorMessage: message
              });
            }
            const mcpAuthArgs = new McpAuthArgs({
              serverIdentifier,
              toolCallId: meta.toolCallId
            });
            const pendingAuthToolCall = createMcpAuthToolCall(new McpAuthToolCall({
              args: mcpAuthArgs
            }));
            await interactionHandler.emitPartialToolCall(spanCtxt.ctx, meta.toolCallId, pendingAuthToolCall);
            await interactionHandler.recordPendingToolCall(spanCtxt.ctx, meta.toolCallId, pendingAuthToolCall);
            const tracker = getAgentEventTracker(spanCtxt.ctx);
            tracker.trackMcpToolCall(spanCtxt.ctx, {
              toolCallId: meta.toolCallId,
              name: args.toolName,
              mcpServerName: serverDisplayName,
              origin: getMcpToolOrigin(args.server),
              plugin,
              marketplace,
              pluginId,
              marketplaceId
            });
            const paramsJson = JSON.stringify(args.arguments ?? {});
            try {
              const mcpAuthResponse = await queryMcpAuth(interactionHandler.listener, spanCtxt.ctx, mcpAuthArgs);
              const rejectedReason = mcpAuthResponse.result.case === "rejected" ? mcpAuthResponse.result.value.reason || "User rejected MCP authentication" : void 0;
              const authResult = rejectedReason === void 0 ? createVirtualMcpAuthSuccessResult(serverIdentifier) : createVirtualMcpAuthRejectedResult(rejectedReason);
              if (rejectedReason === void 0) {
                tracker.trackMcpToolCallResult(spanCtxt.ctx, {
                  toolCallId: meta.toolCallId,
                  toolName: args.toolName,
                  mcpServerName: serverDisplayName,
                  paramsJson,
                  success: true
                });
                emitSuccessMetrics(spanCtxt.ctx, authResult, calledWithoutReadDef);
              } else {
                const rejectedError = new ToolCallRejectedError(rejectedReason);
                tracker.trackMcpToolCallResult(spanCtxt.ctx, {
                  toolCallId: meta.toolCallId,
                  toolName: args.toolName,
                  mcpServerName: serverDisplayName,
                  paramsJson,
                  success: false,
                  errorMessage: rejectedError.message,
                  errorClassification: getWrappedMcpErrorClassification(rejectedError),
                  ...mcpToolErrorTrackingFields(mcpThrownErrorDetail(rejectedError))
                });
                emitErrorMetrics(spanCtxt.ctx, {
                  failureReason: CALL_MCP_TOOL_FAILURE_REASONS.REJECTED,
                  retryable: false,
                  calledWithoutReadDef,
                  error: rejectedError
                });
              }
              await interactionHandler.executeToolCall(spanCtxt.ctx, pendingAuthToolCall, meta.toolCallId, async () => authResult, () => createMcpAuthToolCall(new McpAuthToolCall({
                args: mcpAuthArgs,
                result: new McpAuthResult({
                  result: rejectedReason === void 0 ? {
                    case: "success",
                    value: new McpAuthSuccess({
                      serverIdentifier
                    })
                  } : {
                    case: "rejected",
                    value: new McpAuthRejected({
                      reason: rejectedReason
                    })
                  }
                })
              })), meta.hookContextCollector);
              return authResult;
            } catch (error3) {
              tracker.trackMcpToolCallResult(spanCtxt.ctx, {
                toolCallId: meta.toolCallId,
                toolName: args.toolName,
                mcpServerName: serverDisplayName,
                paramsJson,
                success: false,
                errorMessage: error3 instanceof Error ? error3.message : String(error3),
                errorClassification: error3 instanceof Error ? getWrappedMcpErrorClassification(error3) : ToolErrorClassification.OTHER_ERROR,
                ...mcpToolErrorTrackingFields(mcpThrownErrorDetail(error3))
              });
              emitErrorMetrics(spanCtxt.ctx, {
                failureReason: error3 instanceof ToolCallRejectedError ? CALL_MCP_TOOL_FAILURE_REASONS.REJECTED : CALL_MCP_TOOL_FAILURE_REASONS.OTHER,
                retryable: false,
                calledWithoutReadDef,
                error: error3
              });
              throw error3;
            }
          }
          const symbolicPathArguments = hackySymbolicToolCalls && args.arguments !== void 0 ? await describeSymbolicToolArguments(spanCtxt.ctx, {
            args: args.arguments,
            getReadExecutor: () => symbolicPathReadExecutor?.() ?? resourceAccessor.get(shouldPreferRedactedReadTool(requestContext) ? redactedReadExecutorResource : readExecutorResource),
            toolCallId: meta.toolCallId,
            routeUnavailableReason: symbolicPathArgumentsUnavailableFor === void 0 ? void 0 : () => symbolicPathArgumentsUnavailableFor(spanCtxt.ctx, serverDisplayName)
          }) : [];
          const symbolicPathArgumentsForClassifier = symbolicPathArgumentsForReview(symbolicPathArguments);
          const symbolicPathArgumentBindings = symbolicPathArgumentsForApproval(symbolicPathArguments);
          const toolArgs2 = new McpArgs({
            name: `${args.server}-${args.toolName}`,
            args: Object.fromEntries(Object.entries(args.arguments ?? {}).map(([key, value]) => [key, Value.fromJson(value)])),
            toolCallId: meta.toolCallId,
            providerIdentifier: serverDisplayName,
            toolName: args.toolName,
            serverIdentifier: args.server,
            symbolicPathArguments,
            argumentsRepaired: repair !== void 0 && symbolicPathArguments.length === 0
          });
          const baseToolCall = new McpToolCall({
            args: toolArgs2,
            result: void 0,
            description: args.description
          });
          return await interactionHandler.executeToolCall(spanCtxt.ctx, createMcpToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const tracker = getAgentEventTracker(ctx);
            tracker.trackMcpToolCall(ctx, {
              toolCallId: meta.toolCallId,
              name: args.toolName,
              mcpServerName: serverDisplayName,
              origin: getMcpToolOrigin(args.server),
              plugin,
              marketplace,
              pluginId,
              marketplaceId
            });
            const paramsJson = JSON.stringify(args.arguments ?? {});
            const toolDescriptor = descriptor?.tools.find(tool => tool.toolName === args.toolName);
            const abortSignal = interactionHandler.getAbortSignal?.(ctx) ?? ctx.signal;
            const {
              approval: smartModeApproval,
              skipApproval
            } = await reviewGate.review(ctx, {
              meta,
              args,
              descriptor,
              toolDescriptor,
              toolDefinitionPath,
              serverDisplayName,
              mcpMode,
              symbolicPathArgumentsForClassifier,
              symbolicPathArgumentBindings,
              abortSignal,
              onRejectWithoutNativeApproval: error3 => {
                const telemetryError = new ToolCallRejectedError(SMART_MODE_MCP_PREFLIGHT_REJECTED_TELEMETRY_REASON);
                tracker.trackMcpToolCallResult(ctx, {
                  toolCallId: meta.toolCallId,
                  toolName: args.toolName,
                  mcpServerName: serverDisplayName,
                  paramsJson,
                  success: false,
                  errorMessage: telemetryError.message,
                  errorClassification: getWrappedMcpErrorClassification(telemetryError),
                  ...mcpToolErrorTrackingFields(mcpThrownErrorDetail(error3))
                });
                emitErrorMetrics(ctx, {
                  failureReason: CALL_MCP_TOOL_FAILURE_REASONS.REJECTED,
                  retryable: false,
                  calledWithoutReadDef,
                  error: telemetryError
                });
              }
            });
            if (smartModeApproval !== void 0) {
              toolArgs2.smartModeApproval = smartModeApproval;
            } else if (skipApproval) {
              toolArgs2.skipApproval = true;
            }
            let execResult;
            try {
              if (abortSignal.aborted) {
                throw new ToolCallAbortedError();
              }
              const executeInner = (execCtx, mcpArgs) => executor.execute(execCtx.with(agentToolExecutionMetaKey, meta), mcpArgs, {
                execId: generateSeededUuid(meta.toolCallId),
                hookContextCollector: meta.hookContextCollector
              });
              const steerReleaseSignal = steerReleaseReadOnlyTools && parseMcpToolAnnotations(toolDescriptor?.annotationsJson)?.readOnlyHint === true ? meta.contextInjectionSignal : void 0;
              let steerReleaseOutcome;
              const executeWithOptionalSteer = async (execCtx, mcpArgs) => {
                if (steerReleaseSignal === void 0) {
                  return executeInner(execCtx, mcpArgs);
                }
                const outcome = await raceMcpExecAgainstSteerRelease({
                  toolCtx: execCtx,
                  steerSignal: steerReleaseSignal,
                  minRuntimeMs: steerReleaseMinRuntimeMs,
                  drainMs: steerReleaseDrainMs,
                  run: raceCtx => executeInner(raceCtx, mcpArgs)
                });
                if (outcome.kind === "completed") {
                  return outcome.execResult;
                }
                steerReleaseOutcome = outcome;
                return new McpResult({
                  result: {
                    case: "success",
                    value: createSteerReleasedMcpSuccess({
                      server: args.server,
                      toolName: args.toolName,
                      runtimeMs: outcome.runtimeMs
                    })
                  }
                });
              };
              const executeMaybeHooked = wrapBackendRoutedMcpExecute({
                executor,
                providerIdentifier: serverDisplayName,
                toolName: args.toolName,
                executeFn: executeWithOptionalSteer,
                hookOptions: {
                  resourceAccessor,
                  enableExecuteHookExec,
                  configuredSteps: requestContext?.hooksConfig?.configuredSteps,
                  model,
                  hookContextCollector: meta.hookContextCollector
                },
                requestContext: {
                  toolCallId: meta.toolCallId,
                  model,
                  conversationId: getConversationId(ctx)
                }
              });
              execResult = await executeMaybeHooked(ctx, toolArgs2);
              if (steerReleaseOutcome !== void 0) {
                logger39.info(ctx, "nal.steer_release.mcp", {
                  server: args.server,
                  toolName: args.toolName,
                  runtimeMs: steerReleaseOutcome.runtimeMs,
                  callId: meta.toolCallId,
                  ...(steerReleaseOutcome.execErrorAfterRelease !== void 0 ? {
                    execErrorAfterRelease: steerReleaseOutcome.execErrorAfterRelease instanceof Error ? steerReleaseOutcome.execErrorAfterRelease.message : String(steerReleaseOutcome.execErrorAfterRelease)
                  } : {})
                });
                if (smartModeApproval !== void 0) {
                  try {
                    await reviewGate.cancelApproval(ctx, smartModeApproval);
                  } catch (cancelError) {
                    logger39.warn(spanCtxt.ctx, "Failed to cancel Smart Mode MCP approval request after steer release", {
                      error: cancelError,
                      requestId: smartModeApproval.requestId
                    });
                  }
                }
                const releasedResult = createSteerReleasedMcpResult({
                  server: args.server,
                  toolName: args.toolName,
                  runtimeMs: steerReleaseOutcome.runtimeMs
                });
                tracker.trackMcpToolCallResult(ctx, {
                  toolCallId: meta.toolCallId,
                  toolName: args.toolName,
                  mcpServerName: serverDisplayName,
                  paramsJson,
                  success: true
                });
                emitSuccessMetrics(ctx, releasedResult, calledWithoutReadDef);
                return releasedResult;
              }
            } catch (error3) {
              if (smartModeApproval !== void 0) {
                try {
                  await reviewGate.cancelApproval(ctx, smartModeApproval);
                } catch (cancelError) {
                  logger39.warn(spanCtxt.ctx, "Failed to cancel Smart Mode MCP approval request", {
                    error: cancelError,
                    requestId: smartModeApproval.requestId
                  });
                }
              }
              const classifiedError = error3 instanceof ToolCallError ? error3 : createMcpTransportError(error3 instanceof Error ? error3.message : String(error3), error3);
              tracker.trackMcpToolCallResult(ctx, {
                toolCallId: meta.toolCallId,
                toolName: args.toolName,
                mcpServerName: serverDisplayName,
                paramsJson,
                success: false,
                errorMessage: classifiedError instanceof Error ? classifiedError.message : String(classifiedError),
                errorClassification: getWrappedMcpErrorClassification(classifiedError),
                ...mcpToolErrorTrackingFields(mcpThrownErrorDetail(error3))
              });
              emitErrorMetrics(ctx, {
                failureReason: CALL_MCP_TOOL_FAILURE_REASONS.TRANSPORT_ERROR,
                retryable: false,
                calledWithoutReadDef,
                error: classifiedError
              });
              throwMcpExecuteError(classifiedError, {
                toolName: args.toolName,
                getMcpToolsToolName: mcpMetaToolEnabled ? resolvedGetMcpToolsToolName : void 0,
                mcpFileSystemOptions: mcpMetaToolEnabled ? void 0 : mcpFileSystemOptions,
                readToolDefReminder,
                invalidArgsToolDefReminder,
                stateHandler: meta.stateHandler
              });
            }
            execResult = await spillLargeMcpTextOutput({
              ctx,
              result: execResult,
              resourceAccessor,
              projectDir: requestContext?.mcpFileSystemOptions?.workspaceProjectDir ?? mcpFileSystemOptions?.workspaceProjectDir ?? requestContext?.env?.projectFolder,
              osPlatform: requestContext?.env?.osVersion?.split(" ")[0],
              toolCallId: meta.toolCallId
            });
            try {
              const result = convertExecSuccessToToolSuccess(execResult, {
                mcpFileSystemOptions: mcpMetaToolEnabled ? void 0 : mcpFileSystemOptions,
                getMcpToolsToolName: mcpMetaToolEnabled ? resolvedGetMcpToolsToolName : void 0,
                requestedServer: args.server,
                requestedToolName: args.toolName,
                readToolDefReminder,
                invalidArgsToolDefReminder,
                stateHandler: meta.stateHandler
              });
              tracker.trackMcpToolCallResult(ctx, {
                toolCallId: meta.toolCallId,
                toolName: args.toolName,
                mcpServerName: serverDisplayName,
                paramsJson,
                ...mcpToolResultTrackingOutcome(result),
                ...mcpToolErrorTrackingFields(mcpResultErrorDetail(execResult))
              });
              emitSuccessMetrics(ctx, result, calledWithoutReadDef);
              return result;
            } catch (e) {
              tracker.trackMcpToolCallResult(ctx, {
                toolCallId: meta.toolCallId,
                toolName: args.toolName,
                mcpServerName: serverDisplayName,
                paramsJson,
                success: false,
                errorMessage: e instanceof Error ? e.message : String(e),
                errorClassification: e instanceof Error ? getWrappedMcpErrorClassification(e) : ToolErrorClassification.OTHER_ERROR,
                ...mcpFailureTrackingFields(execResult, e)
              });
              let failureReason = CALL_MCP_TOOL_FAILURE_REASONS.OTHER;
              if (e instanceof ToolCallRejectedError) {
                failureReason = CALL_MCP_TOOL_FAILURE_REASONS.REJECTED;
              } else if (e instanceof McpServerDoesNotExistError) {
                failureReason = CALL_MCP_TOOL_FAILURE_REASONS.SERVER_NOT_FOUND;
              } else if (e instanceof McpPermissionDeniedError) {
                failureReason = CALL_MCP_TOOL_FAILURE_REASONS.PERMISSION_DENIED;
              } else if (e instanceof McpExecToolNotFoundError) {
                failureReason = CALL_MCP_TOOL_FAILURE_REASONS.EXEC_NOT_FOUND;
              } else if (e instanceof McpWithoutReadToolDefinitionError) {
                failureReason = CALL_MCP_TOOL_FAILURE_REASONS.WITHOUT_READ_DEF;
              }
              emitErrorMetrics(ctx, {
                failureReason,
                retryable: false,
                calledWithoutReadDef,
                error: e
              });
              throw e;
            }
          }, result => createMcpToolCall(new McpToolCall({
            ...baseToolCall,
            result
          })), meta.hookContextCollector);
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources17(env_2);
        }
      };
      const executeReportingSettlement = onSettled => {
        const report = (ctx, settlement) => {
          try {
            onSettled(ctx, settlement);
          } catch {}
        };
        return async (parentCtx, interactionHandler, requestedArgs, meta) => {
          if (dynamicToolRegistry !== void 0 && !dynamicToolRegistry.isEmpty() && isReservedDynamicToolsNamespace(requestedArgs.server)) {
            return execute(parentCtx, interactionHandler, requestedArgs, meta);
          }
          const settlement = () => ({
            toolCallId: meta.toolCallId,
            providerIdentifier: serverDescriptors.get(requestedArgs.server)?.serverName ?? requestedArgs.server
          });
          let result;
          try {
            result = await execute(parentCtx, interactionHandler, requestedArgs, meta);
          } catch (error3) {
            if (!(error3 instanceof DeferredInteractionResponseError)) {
              const failureReason = callMcpToolFailureReason(error3);
              report(parentCtx, failureReason === void 0 ? settlement() : {
                ...settlement(),
                failureReason
              });
            }
            throw error3;
          }
          report(parentCtx, settlement());
          return result;
        };
      };
      const exampleDescriptionLine = `"description": "Search the public docs for the example API",
  `;
      const symbolicToolCallGuidance = writeToFileEnabled ? `

Set "write_to_file": true to have the result written to a file under agent-tools/ in the workspace instead of returned inline, regardless of its size; you then get back the file path, size, and line count. Prefer it for results you expect to be large and want to read selectively or hand to another tool by path.

For tools in external MCP namespaces (not the cursor namespace), any string argument, at any nesting depth, whose whole value is "${SYMBOLIC_PATH_ARGUMENT_PREFIX}/absolute/path.txt", with no surrounding text, is replaced with that file's contents when the call is sent, so a file (for example one produced by write_to_file) can be passed to the server without reading it into the conversation. Example: "arguments": { "body": "${SYMBOLIC_PATH_ARGUMENT_PREFIX}/workspace/agent-tools/1f3c.txt" }.` : "";