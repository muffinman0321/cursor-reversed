function isPathWithin2(root, candidate) {
  const relative16 = import_node_path54.default.relative(root, candidate);
  return relative16 === "" || !import_node_path54.default.isAbsolute(relative16) && relative16 !== ".." && !relative16.startsWith(`..${import_node_path54.default.sep}`);
}
function getErrorCode2(error3) {
  return error3 instanceof Error && "code" in error3 && typeof error3.code === "string" ? error3.code : void 0;
}
async function resolveContainedDownloadPath(projectDir, downloadPath) {
  const unresolvedRoot = import_node_path54.default.resolve(projectDir);
  const projectRoot = await (0, import_promises31.realpath)(unresolvedRoot);
  const target = import_node_path54.default.resolve(unresolvedRoot, downloadPath.replace(/^\/+/, ""));
  if (!isPathWithin2(unresolvedRoot, target)) {
    throw new Error("downloadPath must stay within the workspace");
  }
  let existingAncestor = import_node_path54.default.dirname(target);
  while (true) {
    try {
      const resolvedAncestor = await (0, import_promises31.realpath)(existingAncestor);
      if (!isPathWithin2(projectRoot, resolvedAncestor)) {
        throw new Error("downloadPath must stay within the workspace");
      }
      break;
    } catch (error3) {
      if (getErrorCode2(error3) !== "ENOENT") {
        throw error3;
      }
      const parent = import_node_path54.default.dirname(existingAncestor);
      if (parent === existingAncestor) {
        throw error3;
      }
      existingAncestor = parent;
    }
  }
  await (0, import_promises31.mkdir)(import_node_path54.default.dirname(target), {
    recursive: true
  });
  const resolvedParent = await (0, import_promises31.realpath)(import_node_path54.default.dirname(target));
  if (!isPathWithin2(projectRoot, resolvedParent)) {
    throw new Error("downloadPath must stay within the workspace");
  }
  try {
    if ((await (0, import_promises31.lstat)(target)).isSymbolicLink()) {
      throw new Error("downloadPath must stay within the workspace");
    }
  } catch (error3) {
    if (getErrorCode2(error3) !== "ENOENT") {
      throw error3;
    }
  }
  return target;
}
async function writeMcpTextOutputToFile(textContent, projectDir) {
  const agentToolsDir = import_node_path54.default.join(projectDir, AGENT_TOOLS_DIR);
  const filePath = import_node_path54.default.join(agentToolsDir, `${(0, import_node_crypto24.randomUUID)()}.txt`);
  await (0, import_promises31.mkdir)(import_node_path54.default.dirname(filePath), {
    recursive: true
  });
  const contentToWrite = textContent.slice(0, MAX_OUTPUT_FILE_SIZE);
  const lineCount = contentToWrite.split("\n").length;
  const actualSize = Buffer.byteLength(contentToWrite, "utf8");
  await (0, import_promises31.writeFile)(filePath, contentToWrite, "utf8");
  return new OutputLocation({
    filePath,
    sizeBytes: BigInt(actualSize),
    lineCount: BigInt(lineCount)
  });
}
function describeImageMimeType(mimeType) {
  return typeof mimeType === "string" && /^image\/[\w.+-]{1,40}$/.test(mimeType) ? mimeType : "image";
}
function createInlineTextContentItem(textContent) {
  return new McpToolResultContentItem({
    content: {
      case: "text",
      value: new McpTextContent({
        text: textContent
      })
    }
  });
}
function sanitizeServerName(name17) {
  const sanitized = name17.replace(/\s/g, "_").replace(/[^a-zA-Z0-9_.-]/g, "");
  const normalizedDots = sanitized.replace(/\.+/g, ".");
  if (normalizedDots === "." || normalizedDots === "..") {
    return normalizedDots.replace(/\./g, "_");
  }
  return normalizedDots.length === 0 ? "_" : normalizedDots;
}
async function runMcpPermissionGate(ctx, args, deps) {
  const blockReason = args.skipApproval ? false : await deps.permissionsService.shouldBlockMcp(ctx, args, deps.toolDef?.annotations);
  if (!blockReason) {
    return void 0;
  }
  const blockResult = await handleBlockReason(blockReason, {
    onNeedsApproval: async (_approvalReason, approvalDetails) => {
      if (approvalDetails.type !== "mcp") {
        return new McpResult({
          result: {
            case: "error",
            value: new McpError({
              error: `Invalid approval details type for MCP execution`
            })
          }
        });
      }
      const result = await deps.pendingDecisionProvider.requestApproval({
        type: OperationType.Mcp,
        details: {
          name: approvalDetails.name,
          toolName: approvalDetails.toolName,
          providerIdentifier: approvalDetails.providerIdentifier,
          source: deps.toolDef?.source,
          args: approvalDetails.args,
          reason: approvalDetails.reason ?? _approvalReason,
          canAllowlist: approvalDetails.canAllowlist,
          smartModeApprovalReason: approvalDetails.smartModeApprovalReason,
          smartModeApprovalRequestId: approvalDetails.smartModeApprovalRequestId
        },
        toolCallId: args.toolCallId
      });
      if (!result.approved) {
        return new McpResult({
          result: {
            case: "rejected",
            value: new McpRejected({
              reason: `User rejected MCP: ${args.name}${result.reason ? ` - ${result.reason}` : ""}`
            })
          }
        });
      }
      if (args.smartModeApprovalOnly) {
        return new McpResult({
          result: {
            case: "approved",
            value: new McpApproved()
          }
        });
      }
      return null;
    },
    onUserRejected: reason => {
      return new McpResult({
        result: {
          case: "error",
          value: new McpError({
            error: `User rejected MCP: ${args.name}${reason ? ` - ${reason}` : ""}`
          })
        }
      });
    },
    onPermissionDenied: (errorMessage4, metadata) => {
      const formattedError = `MCP tool execution blocked: ${args.name} - ${errorMessage4}`;
      return new McpResult({
        result: {
          case: "permissionDenied",
          value: new McpPermissionDenied({
            error: formattedError,
            isReadonly: metadata?.isReadonly ?? false
          })
        }
      });
    }
  });
  return blockResult ?? void 0;
}
var import_node_crypto24, import_promises31, import_node_path54, __addDisposableResource37, __disposeResources37, logger47, LocalMcpToolExecutor, LocalListMcpResourcesExecutor, LocalReadMcpResourceExecutor;
var init_mcp7 = __esm({
  "../local-exec/dist/mcp.js"() {
    "use strict";

    import_node_crypto24 = require("node:crypto");
    import_promises31 = require("node:fs/promises");
    import_node_path54 = __toESM(require("node:path"), 1);
    init_dist8();
    init_node2();
    init_dist();
    init_dist29();
    init_mcp_exec_pb();
    init_utils_pb();
    init_image_resize();
    init_esm2();
    init_mcp_file_system_writer();
    init_pending_decision_provider();
    init_edit_block_handler();
    __addDisposableResource37 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources37 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    logger47 = createLogger("local-exec:mcp");
    LocalMcpToolExecutor = class {
      constructor(toolSet, permissionsService, pendingDecisionProvider, projectDir, fileOutputThresholdBytes = MCP_TEXT_FILE_THRESHOLD_BYTES, elicitationFactory, ensureMcpServersLoaded) {
        this.toolSet = toolSet;
        this.permissionsService = permissionsService;
        this.pendingDecisionProvider = pendingDecisionProvider;
        this.projectDir = projectDir;
        this.fileOutputThresholdBytes = fileOutputThresholdBytes;
        this.elicitationFactory = elicitationFactory;
        this.ensureMcpServersLoaded = ensureMcpServersLoaded;
      }
      async describeDisconnectedServer(ctx, identifiers) {
        const wanted = new Set(identifiers.filter(identifier2 => identifier2 !== ""));
        if (wanted.size === 0) {
          return void 0;
        }
        let clients;
        try {
          clients = await this.toolSet.getClients(ctx);
        } catch {
          return void 0;
        }
        const match2 = Object.entries(clients).find(([clientKey2, client2]) => wanted.has(clientKey2) || wanted.has(client2.serverName));
        if (match2 === void 0) {
          return void 0;
        }
        const [clientKey, client] = match2;
        let state;
        try {
          state = await client.getState(ctx);
        } catch {
          return void 0;
        }
        if (state.kind === "ready") {
          return void 0;
        }
        const reason = mcpServerUnavailableReason(mcpClientStateToServerStatus(state));
        if (reason === void 0) {
          return void 0;
        }
        const detail = state.kind === "error" && state.message ? ` (${state.message})` : "";
        return `MCP server "${clientKey}" has no callable tools right now. ${reason}${detail}`;
      }
      async execute(parentCtx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource37(env_1, createSpan(parentCtx.withName("LocalMcpToolExecutor.execute")), false);
          const ctx = span.ctx;
          const serverIdentifier = args.serverIdentifier || args.providerIdentifier;
          await this.ensureMcpServersLoaded?.(ctx, [serverIdentifier]);
          const tools = await this.toolSet.getTools(ctx);
          const availableServers = Array.from(new Set(tools.map(tool => tool.clientKey))).sort();
          const toolDef = tools.find(t => t.clientKey === serverIdentifier && t.toolName === args.toolName);
          const gateResult = await runMcpPermissionGate(ctx, args, {
            permissionsService: this.permissionsService,
            pendingDecisionProvider: this.pendingDecisionProvider,
            toolDef
          });
          if (gateResult !== void 0) {
            return gateResult;
          }
          const toolSet = await this.toolSet.getToolSet(ctx);
          let result;
          try {
            result = await toolSet.execute(args.name, Object.fromEntries(Object.entries(args.args).map(([key, value]) => [key, value.toJson()])), args.toolCallId, this.elicitationFactory);
          } catch (error3) {
            let mappedError = error3;
            if (isMcpToolNotFoundError(mappedError) && args.providerIdentifier.length > 0 && !tools.some(tool => tool.clientKey === args.providerIdentifier || tool.providerIdentifier === args.providerIdentifier)) {
              mappedError = new McpServerNotFoundError(args.providerIdentifier, availableServers);
            }
            if (mappedError instanceof McpServerNotFoundError) {
              const disconnected = await this.describeDisconnectedServer(ctx, [serverIdentifier, args.providerIdentifier]);
              if (disconnected !== void 0) {
                return new McpResult({
                  result: {
                    case: "error",
                    value: new McpError({
                      error: disconnected
                    })
                  }
                });
              }
              return new McpResult({
                result: {
                  case: "serverNotFound",
                  value: new McpServerNotFound({
                    name: mappedError.serverName,
                    availableServers: mappedError.availableServers
                  })
                }
              });
            }
            if (isMcpToolNotFoundError(mappedError)) {
              return new McpResult({
                result: {
                  case: "toolNotFound",
                  value: new McpToolNotFound({
                    name: mappedError.toolName,
                    availableTools: mappedError.availableTools
                  })
                }
              });
            }
            throw mappedError;
          }
          const contentItems = [];
          for (const item of result.content) {
            const itemType = item.type;
            if (itemType === "text") {
              const textItem = item;
              contentItems.push(createInlineTextContentItem(textItem.text));
            } else if (itemType === "resource") {
              contentItems.push(createInlineTextContentItem(extractTextFromNonTextContent(item)));
            } else if (itemType === "image") {
              const imageItem = item;
              const dataBytes = typeof imageItem.data === "string" ? Buffer.from(imageItem.data, "base64") : Buffer.alloc(0);
              let resizedImage;
              try {
                resizedImage = await resizeImageBufferIfNeeded(dataBytes);
              } catch (error3) {
                logger47.warn(ctx, "Omitting undecodable MCP tool image", {
                  toolName: args.toolName,
                  mimeType: typeof imageItem.mimeType === "string" ? imageItem.mimeType.slice(0, 100) : typeof imageItem.mimeType,
                  bytes: dataBytes.byteLength,
                  error: error3 instanceof Error ? error3.message : String(error3)
                });
                contentItems.push(createInlineTextContentItem(`[Image omitted: the tool returned ${describeImageMimeType(imageItem.mimeType)} data (${dataBytes.byteLength} bytes) that could not be decoded.]`));
                continue;
              }
              contentItems.push(new McpToolResultContentItem({
                content: {
                  case: "image",
                  value: new McpImageContent({
                    data: resizedImage.data,
                    mimeType: resizedImage.mimeType
                  })
                }
              }));
            } else if (itemType !== "image") {
              const textContent = extractTextFromNonTextContent(item);
              contentItems.push(createInlineTextContentItem(textContent));
            }
          }
          const materializedContentItems = await materializeMcpTextOutput({
            contentItems,
            thresholdBytes: this.fileOutputThresholdBytes,
            write: text4 => writeMcpTextOutputToFile(text4, this.projectDir)
          });
          if (materializedContentItems === void 0) {
            throw new Error("Failed to materialize MCP text output");
          }
          const structuredContentForProto = result.structuredContent && typeof result.structuredContent === "object" && !Array.isArray(result.structuredContent) ? Struct.fromJson(result.structuredContent) : void 0;
          const successValue = new McpSuccess({
            content: materializedContentItems,
            isError: result.isError,
            structuredContent: structuredContentForProto
          });
          return new McpResult({
            result: {
              case: "success",
              value: successValue
            }
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources37(env_1);
        }
      }
    };
    LocalListMcpResourcesExecutor = class {
      constructor(mcpLease, ensureMcpServersLoaded) {
        this.mcpLease = mcpLease;
        this.ensureMcpServersLoaded = ensureMcpServersLoaded;
      }
      async execute(parentCtx, args) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource37(env_2, createSpan(parentCtx.withName("LocalListMcpResourcesExecutor.execute")), false);
          const ctx = span.ctx;
          try {
            if (args.server) {
              await this.ensureMcpServersLoaded?.(ctx, [args.server]);
              const clients2 = await this.mcpLease.getClients(ctx);
              const client = clients2[args.server] ?? Object.values(clients2).find(candidate => candidate.serverName === args.server);
              if (!client) {
                return new ListMcpResourcesExecResult({
                  result: {
                    case: "error",
                    value: new ListMcpResourcesError({
                      error: `Server "${args.server}" not found`
                    })
                  }
                });
              }
              const resources = await this.listResourcesFromClient(ctx, client, args.server, true);
              return new ListMcpResourcesExecResult({
                result: {
                  case: "success",
                  value: new ListMcpResourcesSuccess({
                    resources
                  })
                }
              });
            }
            const clients = await this.mcpLease.getClients(ctx);
            const enabledServerNames = new Set();
            const tools = await this.mcpLease.getTools(ctx);
            for (const tool of tools) {
              enabledServerNames.add(tool.providerIdentifier);
              enabledServerNames.add(`user-${tool.providerIdentifier}`);
            }
            const allResources = [];
            for (const [serverName, client] of Object.entries(clients)) {
              if (enabledServerNames.size > 0 && !enabledServerNames.has(serverName)) {
                continue;
              }
              const resources = await this.listResourcesFromClient(ctx, client, serverName);
              allResources.push(...resources);
            }
            return new ListMcpResourcesExecResult({
              result: {
                case: "success",
                value: new ListMcpResourcesSuccess({
                  resources: allResources
                })
              }
            });
          } catch (error3) {
            const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
            return new ListMcpResourcesExecResult({
              result: {
                case: "error",
                value: new ListMcpResourcesError({
                  error: `Failed to list MCP resources: ${errorMessage4}`
                })
              }
            });
          }
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources37(env_2);
        }
      }
      async listResourcesFromClient(ctx, client, serverName, initialize = false) {
        const state = await client.getState(ctx);
        if (state.kind !== "ready" && !(initialize && state.kind === "loading")) {
          return [];
        }
        const result = await client.listResources(ctx);
        if (!result || !result.resources) {
          return [];
        }
        return result.resources.map(resource => new ListMcpResourcesExecResult_McpResource({
          uri: resource.uri,
          name: resource.name,
          description: resource.description,
          mimeType: resource.mimeType,
          server: serverName,
          annotations: resource.annotations
        }));
      }
    };
    LocalReadMcpResourceExecutor = class {
      constructor(mcpLease, projectDir = ".", permissionsService, workspacePaths = [], pendingDecisionProvider, ensureMcpServersLoaded) {
        this.mcpLease = mcpLease;
        this.projectDir = projectDir;
        this.permissionsService = permissionsService;
        this.pendingDecisionProvider = pendingDecisionProvider;
        this.ensureMcpServersLoaded = ensureMcpServersLoaded;
        this.workspacePaths = workspacePaths.filter(p2 => p2.length > 0);
      }
      resolveProjectDir(ctx) {
        const ctxRoots = ctx.get(execHookWorkspaceRootsKey);
        const ctxRoot = ctxRoots?.find(p2 => typeof p2 === "string" && p2.length > 0);
        if (ctxRoot) {
          return ctxRoot;
        }
        if (this.workspacePaths.length > 0) {
          return this.workspacePaths[0];
        }
        return this.projectDir;
      }
      async execute(parentCtx, args) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource37(env_3, createSpan(parentCtx.withName("LocalReadMcpResourceExecutor.execute")), false);
          const ctx = span.ctx;
          const smartModeApprovalReason = args.smartModeApproval?.reason;
          if (smartModeApprovalReason !== void 0) {
            if (this.pendingDecisionProvider === void 0) {
              return new ReadMcpResourceExecResult({
                result: {
                  case: "error",
                  value: new ReadMcpResourceError({
                    uri: args.uri,
                    error: "Auto-review approval provider is not configured"
                  })
                }
              });
            }
            const approval = await this.pendingDecisionProvider.requestApproval({
              type: OperationType.Mcp,
              details: {
                name: "FetchMcpResource",
                toolName: "FetchMcpResource",
                providerIdentifier: args.server,
                args: {
                  server: Value.fromJson(args.server),
                  uri: Value.fromJson(args.uri),
                  ...(args.downloadPath !== void 0 ? {
                    downloadPath: Value.fromJson(args.downloadPath)
                  } : {})
                },
                reason: "smartMode",
                canAllowlist: false,
                smartModeApprovalReason,
                smartModeApprovalRequestId: args.smartModeApproval?.requestId
              },
              toolCallId: args.toolCallId
            });
            if (!approval.approved) {
              return new ReadMcpResourceExecResult({
                result: {
                  case: "rejected",
                  value: new ReadMcpResourceRejected({
                    reason: `User rejected MCP resource fetch${approval.reason ? ` - ${approval.reason}` : ""}`
                  })
                }
              });
            }
          }
          await this.ensureMcpServersLoaded?.(ctx, [args.server]);
          const clients = await this.mcpLease.getClients(ctx);
          const client = clients[args.server] ?? Object.values(clients).find(candidate => candidate.serverName === args.server);
          if (!client) {
            return new ReadMcpResourceExecResult({
              result: {
                case: "error",
                value: new ReadMcpResourceError({
                  uri: args.uri,
                  error: `Server "${args.server}" not found`
                })
              }
            });
          }
          try {
            const state = await client.getState(ctx);
            if (state.kind !== "ready") {
              return new ReadMcpResourceExecResult({
                result: {
                  case: "error",
                  value: new ReadMcpResourceError({
                    uri: args.uri,
                    error: `Server "${args.server}" is not ready`
                  })
                }
              });
            }
            const result = await client.readResource(ctx, {
              uri: args.uri
            });
            if (!result || !result.contents || result.contents.length === 0) {
              return new ReadMcpResourceExecResult({
                result: {
                  case: "notFound",
                  value: new ReadMcpResourceNotFound({
                    uri: args.uri
                  })
                }
              });
            }
            const content = result.contents[0];
            if (args.downloadPath) {
              const downloadFullPath = await resolveContainedDownloadPath(this.resolveProjectDir(ctx), args.downloadPath);
              if (content.text) {
                await (0, import_promises31.writeFile)(downloadFullPath, content.text, "utf8");
              } else if (content.blob) {
                const blobData = Buffer.from(content.blob, "base64");
                await (0, import_promises31.writeFile)(downloadFullPath, blobData);
              }
              return new ReadMcpResourceExecResult({
                result: {
                  case: "success",
                  value: new ReadMcpResourceSuccess({
                    uri: args.uri,
                    name: content.name,
                    description: content.description,
                    mimeType: content.mimeType
                  })
                }
              });
            }
            if (content.text) {
              return new ReadMcpResourceExecResult({
                result: {
                  case: "success",
                  value: new ReadMcpResourceSuccess({
                    uri: args.uri,
                    name: content.name,
                    description: content.description,
                    mimeType: content.mimeType,
                    annotations: content.annotations,
                    metaJson: encodeMcpMetaJson(content._meta),
                    content: {
                      case: "text",
                      value: content.text
                    }
                  })
                }
              });
            }
            if (content.blob) {
              const blobData = Buffer.from(content.blob, "base64");
              return new ReadMcpResourceExecResult({
                result: {
                  case: "success",
                  value: new ReadMcpResourceSuccess({
                    uri: args.uri,
                    name: content.name,
                    description: content.description,
                    mimeType: content.mimeType,
                    annotations: content.annotations,
                    metaJson: encodeMcpMetaJson(content._meta),
                    content: {
                      case: "blob",
                      value: blobData
                    }
                  })
                }
              });
            }
            return new ReadMcpResourceExecResult({
              result: {
                case: "error",
                value: new ReadMcpResourceError({
                  uri: args.uri,
                  error: "Failed to read resource"
                })
              }
            });
          } catch (error3) {
            const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
            logger47.warn(ctx, "LocalReadMcpResourceExecutor.execute failed", {
              server: args.server,
              hasDownloadPath: Boolean(args.downloadPath),
              errorName: error3 instanceof Error ? error3.name : typeof error3,
              errorMessage: errorMessage4
            });
            return new ReadMcpResourceExecResult({
              result: {
                case: "error",
                value: new ReadMcpResourceError({
                  uri: args.uri,
                  error: `Failed to read MCP resource: ${errorMessage4}`
                })
              }
            });
          }
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources37(env_3);
        }
      }
    };
  }
});
async function readMcpDiskCatalogToolNamesForProjectDir(projectDir, serverIdentifier) {
  const sanitized = sanitizeServerName(serverIdentifier);
  const toolsDir = (0, import_node_path55.join)(projectDir, MCP_DISK_CATALOG_MCPS_DIR, sanitized, MCP_DISK_CATALOG_TOOLS_DIR);
  let entries;
  try {
    entries = await (0, import_promises32.readdir)(toolsDir);
  } catch (err) {
    if (err?.code === "ENOENT") {
      return {
        toolNames: [],
        toolsDirExists: false
      };
    }
    throw err;
  }
  const toolNames2 = await Promise.all(entries.map(async entryName => {
    if (!entryName.endsWith(".json")) {
      return void 0;
    }
    try {
      const content = await (0, import_promises32.readFile)((0, import_node_path55.join)(toolsDir, entryName), "utf8");
      return parseMcpToolNameFromDiskDefinitionJson(content);
    } catch {
      return void 0;
    }
  }));
  const unique = new Set();
  for (const name17 of toolNames2) {
    if (name17) {
      unique.add(name17);
    }
  }
  const sorted = Array.from(unique).sort((a, b2) => a.localeCompare(b2));
  return {
    toolNames: sorted,
    toolsDirExists: true
  };
}
var import_promises32, import_node_path55;
var init_mcp_disk_catalog_read = __esm({
  "../local-exec/dist/mcp-disk-catalog-read.js"() {
    "use strict";

    import_promises32 = require("node:fs/promises");
    import_node_path55 = require("node:path");
    init_dist8();
    init_mcp7();
  }
});
function normalizePathForMcpsLayout(filePath) {
  const norm = filePath.replace(/\\/g, "/");
  if (norm.endsWith("/mcps")) {
    return `${norm}/`;
  }
  return norm;
}
function isMcpDirectoryPath2(path57) {
  if (path57 === void 0) {
    return false;
  }
  return normalizePathForMcpsLayout(path57).includes(MCP_PATH_SEGMENT);
}
function parseMcpsPath(filePath) {
  const norm = normalizePathForMcpsLayout(filePath);
  const idx = norm.indexOf(MCP_PATH_SEGMENT);
  if (idx === -1) {
    return void 0;
  }
  const projectDir = norm.slice(0, idx);
  const rest = norm.slice(idx + MCP_PATH_SEGMENT.length);
  const parts = rest.split("/").filter(Boolean);
  if (projectDir.length === 0) {
    return void 0;
  }
  if (parts.length === 0) {
    return {
      projectDir,
      kind: "mcps_root"
    };
  }
  return {
    projectDir,
    kind: "server",
    sanitizedServerFolder: parts[0]
  };
}
function emitDiskMcpDiscoveryFreshness({
  ctx,
  serverIdentifier,
  canonicalToolNames,
  observedToolNames
}) {
  const observedToolSet = new Set(observedToolNames);
  const canonicalToolSet = new Set(canonicalToolNames);
  const missingTools = canonicalToolNames.filter(toolName => !observedToolSet.has(toolName));
  const extraTools = observedToolNames.filter(toolName => !canonicalToolSet.has(toolName));
  const outcome = missingTools.length === 0 && extraTools.length === 0 ? "match" : "mismatch";
  const tags = {
    surface: "disk"
  };
  mcpDiscoveryFreshnessCheck.increment(ctx, 1, {
    ...tags,
    outcome
  });
  mcpDiscoveryFreshnessMissingTools.histogram(ctx, missingTools.length, tags);
  mcpDiscoveryFreshnessExtraTools.histogram(ctx, extraTools.length, tags);
  mcpDiscoveryFreshnessSymmetricDifference.histogram(ctx, missingTools.length + extraTools.length, tags);
  if (outcome === "mismatch") {
    logger48.warn(ctx, "mcp_disk_discovery_freshness_mismatch", {
      server_identifier: serverIdentifier,
      missing_tool_count: missingTools.length,
      extra_tool_count: extraTools.length
    });
  }
}
async function runDiskMcpDiscoveryFreshness({
  ctx,
  mcpStateAccessor,
  projectDir,
  sanitizedServerFolder,
  readDiskCatalog,
  state: providedState
}) {
  let state = providedState;
  if (state === void 0) {
    try {
      state = await mcpStateAccessor.getState(ctx);
    } catch (err) {
      logger48.warn(ctx, "mcp_disk_state_read_failed", {
        error_type: err instanceof Error ? err.name : typeof err
      });
      return;
    }
  }
  const server = state.servers.find(candidate => sanitizeServerName(candidate.serverIdentifier) === sanitizedServerFolder);
  if (server === void 0) {
    return;
  }
  let diskResult;
  try {
    diskResult = await readDiskCatalog(projectDir, server.serverIdentifier);
  } catch (err) {
    logger48.warn(ctx, "mcp_disk_catalog_read_failed", {
      error_type: err instanceof Error ? err.name : typeof err
    });
    return;
  }
  if (!diskResult.toolsDirExists) {
    return;
  }
  const canonicalToolNames = server.tools.map(tool => tool.toolName).filter(toolName => toolName.length > 0).sort((a, b2) => a.localeCompare(b2));
  emitDiskMcpDiscoveryFreshness({
    ctx,
    serverIdentifier: server.serverIdentifier,
    canonicalToolNames,
    observedToolNames: diskResult.toolNames
  });
}
function scheduleDiskMcpDiscoveryFreshnessOnMcpsPathAccess(ctx, mcpStateAccessor, filePath, readDiskCatalog = readMcpDiskCatalogToolNamesForProjectDir) {
  if (filePath === void 0 || !isMcpDirectoryPath2(filePath)) {
    return;
  }
  const parsed = parseMcpsPath(filePath);
  if (parsed === void 0) {
    return;
  }
  let key;
  let serverFolderForRun;
  const isMcpsRoot = parsed.kind === "mcps_root";
  if (parsed.kind === "mcps_root") {
    key = `${parsed.projectDir}\0__mcps_root__`;
    serverFolderForRun = void 0;
  } else {
    key = `${parsed.projectDir}\0${parsed.sanitizedServerFolder}`;
    serverFolderForRun = parsed.sanitizedServerFolder;
  }
  const existing = diskFreshnessDebounceTimers.get(key);
  if (existing !== void 0) {
    clearTimeout(existing);
  }
  const freshnessCtx = ctx;
  const timer2 = setTimeout(() => {
    diskFreshnessDebounceTimers.delete(key);
    const runFreshnessCheck = async () => {
      if (isMcpsRoot) {
        const state = await mcpStateAccessor.getState(freshnessCtx);
        for (const server of state.servers) {
          const folder = sanitizeServerName(server.serverIdentifier);
          await runDiskMcpDiscoveryFreshness({
            ctx: freshnessCtx,
            mcpStateAccessor,
            projectDir: parsed.projectDir,
            sanitizedServerFolder: folder,
            readDiskCatalog,
            state
          });
        }
        return;
      }
      if (serverFolderForRun !== void 0) {
        await runDiskMcpDiscoveryFreshness({
          ctx: freshnessCtx,
          mcpStateAccessor,
          projectDir: parsed.projectDir,
          sanitizedServerFolder: serverFolderForRun,
          readDiskCatalog
        });
      }
    };
    void runFreshnessCheck().catch(err => {
      logger48.warn(freshnessCtx, "mcp_disk_discovery_freshness_schedule_failed", {
        error_type: err instanceof Error ? err.name : typeof err
      });
    });
  }, DISK_MCPS_FRESHNESS_DEBOUNCE_MS);
  diskFreshnessDebounceTimers.set(key, timer2);
}
var logger48, MCP_PATH_SEGMENT, DISK_MCPS_FRESHNESS_DEBOUNCE_MS, mcpDiscoveryFreshnessCheck, mcpDiscoveryFreshnessMissingTools, mcpDiscoveryFreshnessExtraTools, mcpDiscoveryFreshnessSymmetricDifference, diskFreshnessDebounceTimers;