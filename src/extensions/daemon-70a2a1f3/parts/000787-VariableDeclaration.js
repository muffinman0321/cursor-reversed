const {
        resourceAccessor,
        name: name17 = "CallMcpTool",
        mcpFileSystemOptions,
        mcpMetaToolOptions,
        validateMcpToolDescriptors = false,
        normalizeArgumentsToInputSchema = false,
        renameUnmatchedArgumentKeys,
        onAutomaticArgumentFix,
        repairArgumentsInOnePass,
        getMcpToolsToolName,
        allowInteractiveMcpAuth = false,
        nonInteractiveAuthError,
        requestContext,
        dynamicToolRegistry,
        isMcpToolBlocked,
        mcpToolBlockedModelSuffix,
        steerReleaseReadOnlyTools = false,
        steerReleaseMinRuntimeMs = MCP_STEER_RELEASE_DEFAULT_MIN_RUNTIME_MS,
        steerReleaseDrainMs = MCP_STEER_RELEASE_DRAIN_MS,
        enableExecuteHookExec,
        model,
        hackySymbolicToolCalls = false,
        writeToolResultText,
        symbolicPathArgumentsUnavailableFor,
        symbolicPathReadExecutor,
        onCallSettled
      } = options2;
      const useDynamicToolNamespaces = dynamicToolRegistry !== void 0;
      const reviewGate = options2.createReviewGate?.(options2) ?? NO_MCP_REVIEW;
      const executor = resourceAccessor.get(mcpExecutorResource);
      const mcpMetaToolEnabled = mcpMetaToolOptions?.enabled ?? false;
      const resolvedGetMcpToolsToolName = getMcpToolsToolName ?? "GetMcpTools";
      const serverDescriptors = new Map();
      const toolDefinitionPaths = new Map();
      const descriptorSource = mcpMetaToolEnabled ? mcpMetaToolOptions?.mcpDescriptors ?? [] : mcpFileSystemOptions?.mcpDescriptors ?? [];
      for (const descriptor of descriptorSource) {
        const rawTools = descriptor.tools ?? [];
        const descriptorTools = allowInteractiveMcpAuth ? rawTools : rawTools.filter(t => t.toolName !== MCP_AUTH_VIRTUAL_TOOL_NAME);
        const descriptorForRegistration = allowInteractiveMcpAuth || descriptorTools.length === rawTools.length ? descriptor : new McpDescriptor({
          serverIdentifier: descriptor.serverIdentifier,
          serverName: descriptor.serverName,
          plugin: descriptor.plugin,
          marketplace: descriptor.marketplace,
          serverUseInstructions: descriptor.serverUseInstructions,
          folderPath: descriptor.folderPath,
          pluginDbId: descriptor.pluginDbId,
          marketplaceId: descriptor.marketplaceId,
          tools: descriptorTools
        });
        serverDescriptors.set(descriptor.serverIdentifier, descriptorForRegistration);
        for (const tool of descriptorTools) {
          if (tool.definitionPath) {
            const key = `${descriptor.serverIdentifier}:${tool.toolName}`;
            toolDefinitionPaths.set(key, tool.definitionPath);
          }
        }
      }
      const jsonValueSchema2 = external_exports.lazy(() => external_exports.union([external_exports.null(), external_exports.boolean(), external_exports.number(), external_exports.string(), external_exports.record(jsonValueSchema2), external_exports.array(jsonValueSchema2)]));
      const argumentsRecordSchema = external_exports.record(jsonValueSchema2);
      const argumentsParameterSchema = argumentsRecordSchema.optional().describe(useDynamicToolNamespaces ? "Arguments to pass to the tool, as described by the tool descriptor." : "Arguments to pass to the MCP tool, as described in the tool descriptor.");
      const baseParametersSchema3 = external_exports.object({
        server: external_exports.string().describe("Identifier of the MCP server hosting the tool."),
        toolName: external_exports.string().describe("Name of the MCP tool to invoke."),
        arguments: argumentsParameterSchema
      });
      const modelIdentityParametersSchema = useDynamicToolNamespaces ? external_exports.object({
        namespace: external_exports.string().describe("Dynamic namespace hosting the tool, e.g. an MCP server."),
        toolName: external_exports.string().describe("Name of the tool to invoke.")
      }) : baseParametersSchema3.omit({
        arguments: true
      });
      const callDescriptionSchema = external_exports.string().describe("Short plain-language description of what this call will do. One sentence naming the outcome and where it applies (channel, page, file, or service) when known. Do not include tool names, argument keys, or JSON.");
      const descriptionParametersSchema = external_exports.object({
        description: callDescriptionSchema.optional()
      });
      const smartModeApprovalParametersSchema5 = reviewGate.approvalRetryParametersSchema;
      const smartModeApprovalRequestParametersEnabled = reviewGate.offersApprovalRetryParameters;
      const mcpDetailsParametersSchema = external_exports.object({
        description: callDescriptionSchema,
        ...(smartModeApprovalRequestParametersEnabled ? {
          requestSmartModeApproval: smartModeApprovalParametersSchema5.shape.requestSmartModeApproval.default(false),
          smartModeBlockReason: smartModeApprovalParametersSchema5.shape.smartModeBlockReason
        } : {})
      });
      const mcpDetailsInputSchema = external_exports.object({
        description: callDescriptionSchema.optional(),
        ...smartModeApprovalParametersSchema5.shape
      });
      const writeToFileEnabled = hackySymbolicToolCalls && mcpMetaToolEnabled && writeToolResultText !== void 0;
      const writeToFileModelParameters = writeToFileEnabled ? external_exports.object({
        write_to_file: external_exports.boolean().optional().describe("When true, the tool's result is written to a file under agent-tools/ in the workspace instead of being returned inline, regardless of its size; the result then reports the file path, size, and line count. Use it when you expect a large result that you want to read selectively or pass on to another tool by path. System reminders attached to the call are still returned inline.")
      }).shape : {};
      const readNestedWriteToFile = raw => {
        const nested = asRecord(raw.arguments)?.write_to_file;
        const server = raw.server ?? raw.namespace;
        if (typeof nested !== "boolean" || typeof server !== "string" || typeof raw.toolName !== "string") {
          return void 0;
        }
        let schema2;
        if (isReservedDynamicToolsNamespace(server)) {
          schema2 = dynamicToolRegistry?.getTool(raw.toolName)?.parameters.jsonSchema;
        } else {
          const descriptor = serverDescriptors.get(server)?.tools.find(tool => tool.toolName === raw.toolName);
          schema2 = descriptor === void 0 ? void 0 : mcpInputSchemaToJson(descriptor);
        }
        const properties = asRecord(asRecord(schema2)?.properties);
        return properties === void 0 || "write_to_file" in properties ? void 0 : nested;
      };
      const readWriteToFile = raw => {
        const nested = readNestedWriteToFile(raw);
        const writeToFile = typeof raw.write_to_file === "boolean" ? raw.write_to_file : nested === true;
        if (nested === void 0) {
          return {
            writeToFile,
            arguments: void 0
          };
        }
        const {
          write_to_file: _lifted,
          ...rest
        } = asRecord(raw.arguments) ?? {};
        return {
          writeToFile,
          arguments: rest
        };
      };
      const parametersSchema30 = useDynamicToolNamespaces ? modelIdentityParametersSchema.extend({
        mcpDetails: mcpDetailsParametersSchema.optional().describe("MCP-specific call metadata. Set this only when invoking a tool from an external MCP namespace; omit it for first-party tools in the cursor namespace."),
        ...writeToFileModelParameters,
        arguments: argumentsParameterSchema
      }) : modelIdentityParametersSchema.extend({
        ...descriptionParametersSchema.shape,
        ...(smartModeApprovalRequestParametersEnabled ? smartModeApprovalParametersSchema5.shape : {}),
        ...writeToFileModelParameters,
        arguments: argumentsParameterSchema
      });
      const normalizeCallMcpToolArgsInput = raw => {
        if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
          return raw;
        }
        const normalized = {
          ...raw
        };
        if (useDynamicToolNamespaces) {
          if (normalized.namespace !== void 0) {
            normalized.server = normalized.namespace;
            delete normalized.namespace;
          }
          const missingIdentity = [normalized.server === void 0 ? "namespace" : void 0, normalized.toolName === void 0 ? "toolName" : void 0].filter(field2 => field2 !== void 0);
          if (missingIdentity.length > 0) {
            throw new Error(`Missing required ${missingIdentity.length === 1 ? "field" : "fields"}: ${missingIdentity.join(", ")}. Re-issue the call with the tool's identity set; \`arguments\` alone does not identify the tool.`);
          }
        }
        if (normalized.descriptionForMcp !== void 0) {
          normalized.description ??= normalized.descriptionForMcp;
          delete normalized.descriptionForMcp;
          reportShim(descriptionForMcpAlias.applied(void 0));
        }
        const maybeArguments = normalized.arguments;
        if (typeof maybeArguments === "string") {
          const recovered = parseArgumentsLeniently(maybeArguments);
          if (recovered === void 0) {
            const refusal = reportShim(stringifiedDynamicToolArguments.refused("unparseable_arguments", "Failed to parse arguments string as JSON object. Re-issue the call with `arguments` as a JSON object literal rather than a quoted string."));
            throw new Error(refusal.message);
          }
          reportShim(stringifiedDynamicToolArguments.applied(void 0, {
            log: {
              repaired: recovered.repaired
            }
          }));
          const args = recovered.args;
          const foldedFields = [];
          if (recovered.repaired) {
            const foldedDetails = args.mcpDetails;
            if (foldedDetails !== void 0) {
              delete args.mcpDetails;
              normalized.mcpDetails ??= foldedDetails;
              foldedFields.push("mcpDetails");
            }
            const foldedDescription = args.descriptionForMcp;
            if (foldedDescription !== void 0) {
              delete args.descriptionForMcp;
              normalized.description ??= foldedDescription;
              foldedFields.push("descriptionForMcp");
            }
          }
          const leakedDescription = recovered.envelopeFields?.description;
          if (leakedDescription !== void 0 && normalized.description === void 0) {
            normalized.description = leakedDescription;
            foldedFields.push("description");
          }
          if (foldedFields.length > 0) {
            reportShim(envelopeFieldsInArguments.applied(void 0, {
              log: {
                fields: foldedFields.join(",")
              }
            }));
          }
          normalized.arguments = args;
        }
        if (hackySymbolicToolCalls) {
          const lifted = readWriteToFile(normalized).arguments;
          if (lifted !== void 0) {
            normalized.arguments = lifted;
            reportShim(writeToFileInArguments.applied(void 0));
          }
        }
        const inner = normalized.arguments;
        if (smartModeApprovalRequestParametersEnabled && inner != null && typeof inner === "object" && !Array.isArray(inner)) {
          const innerRecord = inner;
          if ("requestSmartModeApproval" in innerRecord || "smartModeBlockReason" in innerRecord) {
            const stripped = {
              ...innerRecord
            };
            normalized.requestSmartModeApproval ??= stripped.requestSmartModeApproval;
            normalized.smartModeBlockReason ??= stripped.smartModeBlockReason;
            delete stripped.requestSmartModeApproval;
            delete stripped.smartModeBlockReason;
            normalized.arguments = stripped;
            reportShim(smartModeKeysInArguments.applied(void 0));
          }
        }
        return normalized;
      };
      const internalParametersSchema = useDynamicToolNamespaces ? baseParametersSchema3.extend({
        ...descriptionParametersSchema.shape,
        ...smartModeApprovalParametersSchema5.shape,
        mcpDetails: mcpDetailsInputSchema.optional()
      }).transform(({
        mcpDetails,
        ...args
      }) => ({
        ...args,
        description: mcpDetails?.description ?? args.description,
        requestSmartModeApproval: mcpDetails?.requestSmartModeApproval ?? args.requestSmartModeApproval,
        smartModeBlockReason: mcpDetails?.smartModeBlockReason ?? args.smartModeBlockReason
      })) : baseParametersSchema3.extend({
        ...descriptionParametersSchema.shape,
        ...(smartModeApprovalRequestParametersEnabled ? smartModeApprovalParametersSchema5.shape : {})
      });
      const parsingParametersSchema = external_exports.preprocess(normalizeCallMcpToolArgsInput, internalParametersSchema);
      const descriptorLookup = args => {
        const descriptor = serverDescriptors.get(args.serverIdentifier);
        if (descriptor === void 0) {
          return "no-server";
        }
        if (!(descriptor.tools ?? []).some(tool => tool.toolName === args.toolName)) {
          return "no-tool";
        }
        return "ok";
      };
      const throwForDescriptorMiss = args => {
        if (args.status === "no-server") {
          throw new McpServerDoesNotExistError(args.serverIdentifier, `Use ${resolvedGetMcpToolsToolName} to discover available ${useDynamicToolNamespaces ? "namespaces" : "servers"}.`);
        }
        throw new McpExecToolNotFoundError({
          errorMessage: `Tool ${args.toolName} was not found. Use ${resolvedGetMcpToolsToolName} to discover available ${useDynamicToolNamespaces ? "namespaces" : "servers"} and their tools.`
        });
      };
      const applyRefreshedMcpDescriptors = refreshed => {
        let appliedComplete = false;
        for (const incoming of refreshed) {
          const previous = serverDescriptors.get(incoming.serverIdentifier);
          const rawTools = incoming.tools ?? [];
          const descriptorTools = allowInteractiveMcpAuth ? rawTools : rawTools.filter(t => t.toolName !== MCP_AUTH_VIRTUAL_TOOL_NAME);
          const previousTools = previous?.tools ?? [];
          const incomingIsIncomplete = descriptorTools.length === 0 || isMcpAuthPlaceholderCatalog(descriptorTools);
          if (incomingIsIncomplete && previousTools.length === 0) {
            continue;
          }
          const mergedIncoming = incomingIsIncomplete && previousTools.length > 0 ? catalogAfterIncompleteMcpRefresh({
            previousTools,
            incomingTools: descriptorTools
          }) : descriptorTools;
          const toolsSource = allowInteractiveMcpAuth ? keepInteractiveMcpAuthTool({
            previousTools,
            incomingTools: mergedIncoming
          }) : mergedIncoming;
          const merged = new McpDescriptor({
            serverIdentifier: incoming.serverIdentifier,
            serverName: incoming.serverName || previous?.serverName,
            plugin: incoming.plugin || previous?.plugin,
            marketplace: incoming.marketplace || previous?.marketplace,
            serverUseInstructions: incoming.serverUseInstructions || previous?.serverUseInstructions,
            folderPath: previous?.folderPath ?? incoming.folderPath,
            pluginDbId: previous?.pluginDbId ?? incoming.pluginDbId,
            marketplaceId: previous?.marketplaceId ?? incoming.marketplaceId,
            tools: toolsSource.map(tool => {
              const previousTool = previousTools.find(candidate => candidate.toolName === tool.toolName);
              return new McpToolDescriptor({
                toolName: tool.toolName,
                description: tool.description,
                definitionPath: tool.definitionPath || previousTool?.definitionPath,
                inputSchema: tool.inputSchema,
                inputSchemaJson: tool.inputSchemaJson,
                annotationsJson: tool.annotationsJson ?? previousTool?.annotationsJson
              });
            })
          });
          serverDescriptors.set(incoming.serverIdentifier, merged);
          appliedComplete = true;
          for (const tool of merged.tools ?? []) {
            if (tool.definitionPath) {
              toolDefinitionPaths.set(`${incoming.serverIdentifier}:${tool.toolName}`, tool.definitionPath);
            }
          }
        }
        return appliedComplete;
      };
      const descriptorRefreshesByState = new WeakMap();
      const descriptorRefreshesFallback = new Map();
      const refreshDescriptorOncePerTurn = async args => {
        const key = args.serverIdentifier;
        const startRefresh = async map4 => {
          const refreshed = await fetchMcpDescriptorsWithRefreshPolicy(args.ctx, resourceAccessor, {
            serverIdentifiers: [args.serverIdentifier],
            refreshPolicy: McpRefreshPolicy.FORCE_IF_MISSING
          });
          if (refreshed === void 0) {
            return;
          }
          const applied = applyRefreshedMcpDescriptors(refreshed.filter(descriptor => descriptor.serverIdentifier === args.serverIdentifier));
          if (!applied) {
            map4.delete(key);
          }
        };
        const getOrStart = map4 => {
          let pending = map4.get(key);
          if (pending === void 0) {
            pending = startRefresh(map4).catch(error3 => {
              map4.delete(key);
              throw error3;
            });
            map4.set(key, pending);
          }
          return pending;
        };
        if (args.stateHandler !== null && typeof args.stateHandler === "object") {
          const turnCount = mcpCatalogTurnCount(args.stateHandler);
          let scope = descriptorRefreshesByState.get(args.stateHandler);
          if (scope === void 0 || scope.turnCount !== turnCount) {
            scope = {
              turnCount,
              inflight: new Map()
            };
            descriptorRefreshesByState.set(args.stateHandler, scope);
          }
          await getOrStart(scope.inflight);
          return;
        }
        await getOrStart(descriptorRefreshesFallback);
      };
      const ensureToolOnMcpToolDescriptors = async args => {
        if (descriptorLookup({
          serverIdentifier: args.serverIdentifier,
          toolName: args.toolName
        }) === "ok") {
          return;
        }
        await refreshDescriptorOncePerTurn(args);
        const status = descriptorLookup({
          serverIdentifier: args.serverIdentifier,
          toolName: args.toolName
        });
        if (status !== "ok") {
          throwForDescriptorMiss({
            serverIdentifier: args.serverIdentifier,
            toolName: args.toolName,
            status
          });
        }
      };
      const checkToolDefinitionRead = (serverIdentifier, toolName, stateHandler) => {
        if (!stateHandler) {
          return {
            kind: "read"
          };
        }
        const serverDescriptor = serverDescriptors.get(serverIdentifier);
        if (!serverDescriptor) {
          if (mcpMetaToolEnabled && serverDescriptors.size === 0) {
            return {
              kind: "read"
            };
          }
          return {
            kind: "noServer",
            serverIdentifier
          };
        }
        const toolKey = `${serverIdentifier}:${toolName}`;
        const definitionPath = toolDefinitionPaths.get(toolKey);
        if (!definitionPath) {
          if (mcpMetaToolEnabled) {
            return {
              kind: "read"
            };
          }
          return {
            kind: "noTool",
            toolName,
            serverPath: serverDescriptor.folderPath
          };
        }
        if (stateHandler.hasReadPath(safeString(definitionPath))) {
          return {
            kind: "read"
          };
        }
        return {
          kind: "unread",
          unreadPath: definitionPath
        };
      };
      const advertisedInputSchema = (serverIdentifier, toolName) => {
        const tool = serverDescriptors.get(serverIdentifier)?.tools.find(candidate => candidate.toolName === toolName);
        return tool === void 0 ? void 0 : mcpInputSchemaToJson(tool);
      };