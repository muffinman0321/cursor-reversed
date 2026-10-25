var init_write5 = __esm({
  "../agent/dist/tools/core/edit/write.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_edit_tool_pb();
    init_read_exec_pb();
    init_zod();
    init_common4();
    init_worktree_paths();
    init_common15();
    __addDisposableResource85 = function (env, value, async) {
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
    __disposeResources85 = (function (SuppressedError2) {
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
    parametersSchema14 = external_exports.object({
      path: external_exports.string().describe("The absolute path to the file to modify"),
      contents: external_exports.string().describe("The contents to write to the file")
    });
    parametersSchema08192 = external_exports.object({
      file_path: external_exports.string().describe("The path to the file to modify. Always specify the target file as the first argument. You can use either a relative path in the workspace or an absolute path."),
      contents: external_exports.string().describe("The contents of the file to write")
    });
    createWriteTool = (resourceAccessor, fileOperationLockManager, stateHandler, promptVersion, modelInfo, featureFlags) => {
      const readExecutor = resourceAccessor.get(readExecutorResource);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource85(env_1, createSpan(parentCtx.withName("writeExecute")), false);
          const originalPath = "file_path" in rawArgs ? rawArgs.file_path : rawArgs.path;
          const path57 = maybeRedirectWorktriesPath(originalPath);
          const contents = rawArgs.contents;
          const args = new EditArgs({
            path: path57,
            streamContent: contents
          });
          const editTool = new EditToolCall({
            args,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createEditToolCall(editTool), meta.toolCallId, async ctx => {
            const readArgs = new ReadArgs({
              path: path57,
              toolCallId: meta.toolCallId
            });
            const readExecId = generateSeededUuid(`${meta.toolCallId}-read`);
            const readResult = await readExecutor.execute(ctx, readArgs, {
              execId: readExecId,
              hookContextCollector: meta.hookContextCollector
            });
            if (readResult.result.case === void 0) {
              throw new ToolCallError({
                error: "Unknown error",
                clientVisibleErrorMessage: "Unknown error",
                modelVisibleErrorMessage: "Unknown error"
              });
            }
            let originalContent;
            switch (readResult.result.case) {
              case "success":
                if (readResult.result.value.output.case === "content") {
                  originalContent = readResult.result.value.output.value;
                } else {
                  throw new BinaryFileError("File is not a text file (binary data)", "File is not a text file (binary data)");
                }
                break;
              case "fileNotFound":
                originalContent = void 0;
                break;
              case "permissionDenied":
                {
                  const denied = readResult.result.value;
                  const target = denied.path.length > 0 ? denied.path : path57;
                  throw new ReadPermissionDeniedError(target, `Read permission denied: ${target}`, `Read permission denied: ${target}`);
                }
              case "error":
                {
                  throw new ToolCallError({
                    error: readResult.result.value.error,
                    clientVisibleErrorMessage: readResult.result.value.error,
                    modelVisibleErrorMessage: readResult.result.value.error
                  });
                }
              case "rejected":
                {
                  throw new WriteRejectedError(path57, readResult.result.value.reason, readResult.result.value.reason);
                }
              case "invalidFile":
                {
                  throw new InvalidFileError(path57, readResult.result.value.reason);
                }
              default:
                {
                  const _exhaustiveCheck = readResult.result;
                  throw new Error(`Unhandled readResult.result: ${String(readResult.result)}`);
                }
            }
            const {
              diffString,
              linesAdded,
              linesRemoved
            } = await getDiffString({
              original: originalContent ?? "",
              new: rawArgs.contents,
              filePath: path57,
              fileChangeType: originalContent === void 0 ? "added" : "modified",
              skip: featureFlags?.omitEditDiffString
            });
            const resultForModel = `Wrote contents to ${path57}`;
            const writeResult = await performWrite(ctx, resourceAccessor, path57, rawArgs.contents, {
              resultForModel,
              linesAdded,
              linesRemoved,
              diffString,
              originalContent
            }, meta, stateHandler);
            return editTransformResultToEditResult(ctx, path57, writeResult, {
              omitBeforeAfterFileStates: featureFlags?.omitEditBeforeAfterFileStates
            });
          }, result2 => createEditToolCall(new EditToolCall({
            ...editTool,
            result: result2
          })), meta.hookContextCollector);
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources85(env_1);
        }
      };
      const render2 = renderEditResult;
      const name17 = promptVersion === "dsv3-1018" ? "write" : "Write";
      if (promptVersion === "dsv3-1018") {
        return createZodAgentTool("WRITE", {
          name: name17,
          descriptionGenerator: _props => `Writes a file to the local filesystem.

Usage:
- This tool will overwrite the existing file if there is one at the provided path.
- If this is an existing file, you MUST use the read_file tool first to read the file's contents.
- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.
- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.`,
          parameters: parametersSchema08192,
          execute: withStreamingEditParsedArgs(parametersSchema08192, execute, createEditToolCall(new EditToolCall()), {
            path: "file_path",
            streamField: "contents",
            fileOperationLockManager
          }),
          render: render2,
          serializeError: serializeEditError
        });
      }
      const composer15Description = `Writes a file to the local filesystem.

Usage:
- This tool will overwrite the existing file if there is one at the provided path.
- If this is an existing file, you MUST use the read_file tool first to read the file's contents.
- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.
- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.
- The write will FAIL if path isn\u2019t given as the first argument. Always provide path first.`;
      const defaultDescription = `Writes a file to the local filesystem.

Usage:
- This tool will overwrite the existing file if there is one at the provided path.
- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.
- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.`;
      return createZodAgentTool("WRITE", {
        name: name17,
        descriptionGenerator: _props => promptVersion === "cursor-0226" ? "Writes a file to the local filesystem." : modelInfo?.isComposer15 ? composer15Description : defaultDescription,
        parameters: parametersSchema14,
        execute: withStreamingEditParsedArgs(parametersSchema14, execute, createEditToolCall(new EditToolCall()), {
          path: "path",
          streamField: "contents",
          fileOperationLockManager
        }),
        render: render2,
        serializeError: serializeEditError
      });
    };
  }
});
var parametersSchema15;
var init_fetch4 = __esm({
  "../agent/dist/tools/core/fetch/fetch.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_zod();
    init_common4();
    parametersSchema15 = external_exports.object({
      url: external_exports.string().describe("The URL to fetch")
    });
  }
});
function recordGenerateImageExecuteError(ctx, stage) {
  generateImageExecuteErrorCounter.increment(ctx, 1, {
    stage
  });
}
function recordGenerateImageExecuteFinish(ctx, outcome) {
  generateImageExecuteFinishCounter.increment(ctx, 1, {
    outcome
  });
}
function recordGenerateImageRenderFinish(ctx, outcome) {
  generateImageRenderFinishCounter.increment(ctx, 1, {
    outcome
  });
}
function isResizeImageError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  const message = error3.message.toLowerCase();
  return message.includes("resize") || message.includes("sharp");
}
function classifyErrorFinishReason(stage) {
  switch (stage) {
    case "project_folder":
      return "missing_project_folder";
    case "provider_inference":
      return "provider_error";
    case "write_output":
      return "write_error";
    case "read_reference_images":
      return "internal_error";
    default:
      {
        const exhaustiveCheck = stage;
        throw new Error(`Unhandled finish stage: ${exhaustiveCheck}`);
      }
  }
}
function classifyAbortFinishReason(reasonInfo) {
  const errorName = reasonInfo.abortReasonName ?? "";
  const details = `${reasonInfo.abortReasonName ?? ""} ${reasonInfo.abortReasonMessage ?? ""}`.toLowerCase();
  if (errorName === "ToolCallAbortedError" || /user|cancel|cancelled|canceled/.test(details)) {
    return "user_abort";
  }
  if (/disconnect|connection|socket|client closed|broken pipe|econnreset/.test(details)) {
    return "client_disconnect";
  }
  if (/timeout|timed out|deadline|etimedout/.test(details)) {
    return "request_timeout";
  }
  return "internal_error";
}
function classifyAbortFinish(reason) {
  const reasonInfo = getAbortReasonInfo(reason);
  return {
    reasonInfo,
    finishOutcome: classifyAbortFinishReason(reasonInfo)
  };
}
function getPermissionLabels(writeResult) {
  if (writeResult.result.case !== "permissionDenied") {
    return {
      operation: "n/a",
      isReadonly: "n/a"
    };
  }
  const operation = writeResult.result.value.operation || "unknown";
  const isReadonly = writeResult.result.value.isReadonly ? "true" : "false";
  return {
    operation,
    isReadonly
  };
}
function redactPathForLog(value, privacyMode, fieldName) {
  return shouldRedact(privacyMode, DataClassification.PATH) ? formatRedacted(fieldName) : value;
}
function createImageGenerationConcurrencyLimiter(maxConcurrent = MAX_CONCURRENT_IMAGE_GENERATIONS) {
  const limit = Math.trunc(Number(maxConcurrent));
  if (!Number.isFinite(limit) || limit < 1) {
    throw new RangeError(`createImageGenerationConcurrencyLimiter: maxConcurrent must be a finite number >= 1, got ${maxConcurrent}`);
  }
  let current = 0;
  const waitQueue = [];
  return {
    async acquire() {
      if (current < limit) {
        current++;
        return;
      }
      await new Promise(resolve31 => {
        waitQueue.push(resolve31);
      });
    },
    release() {
      const next = waitQueue.shift();
      if (next) {
        next();
        return;
      }
      if (current > 0) {
        current--;
      }
    }
  };
}
function createGenerateImageToolCall(generateImageTool) {
  return new ToolCall({
    tool: {
      case: "generateImageToolCall",
      value: generateImageTool
    }
  });
}
function extensionForImageMimeType(mimeType) {
  switch (mimeType.split(";", 1)[0]?.trim().toLowerCase()) {
    case "image/gif":
      return ".gif";
    case "image/jpeg":
      return ".jpg";
    case "image/png":
      return ".png";
    case "image/webp":
      return ".webp";
    default:
      return void 0;
  }
}
function filenameForImageMimeType(filename, mimeType) {
  if (mimeType === void 0) {
    return filename;
  }
  const extension4 = extensionForImageMimeType(mimeType);
  if (extension4 === void 0) {
    return filename;
  }
  const currentExtension = import_node_path88.default.extname(filename);
  return `${currentExtension.length > 0 ? filename.slice(0, -currentExtension.length) : filename}${extension4}`;
}
function getImageMimeTypeFromPath(imagePath) {
  const extension4 = import_node_path88.default.extname(imagePath).toLowerCase();
  switch (extension4) {
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".gif":
      return "image/gif";
    case ".webp":
      return "image/webp";
    default:
      return "image/png";
  }
}
function resultToString3(result, formatSuccessMessage = defaultFormatSuccessMessage) {
  switch (result.result.case) {
    case "success":
      return formatSuccessMessage(result.result.value.filePath);
    case "error":
      return `Failed to generate image, error: ${result.result.value.error}`;
    case void 0:
      return "An unknown error occurred.";
  }
}
function parseProviderErrorFields(responseData) {
  const topErrorSchema = external_exports.object({
    error: external_exports.object({
      reason: external_exports.string().optional(),
      message: external_exports.string().optional(),
      provider: external_exports.object({
        body: external_exports.string().optional()
      }).optional()
    }).optional()
  });
  const nestedProviderErrorSchema = external_exports.object({
    error: external_exports.object({
      code: external_exports.string().optional(),
      message: external_exports.string().optional()
    }).optional()
  });
  const topParsed = topErrorSchema.safeParse(responseData);
  if (!topParsed.success || topParsed.data.error === void 0) {
    return {};
  }
  const topError = topParsed.data.error;
  let nestedCode;
  let nestedMessage;
  const providerBody = topError.provider?.body;
  if (providerBody !== void 0) {
    const nestedJson = (() => {
      try {
        return JSON.parse(providerBody);
      } catch {
        return void 0;
      }
    })();
    const nestedParsed = nestedProviderErrorSchema.safeParse(nestedJson);
    if (nestedParsed.success) {
      nestedCode = nestedParsed.data.error?.code?.trim();
      nestedMessage = nestedParsed.data.error?.message?.trim();
    }
  }
  const reason = topError.reason?.trim();
  return {
    code: nestedCode && nestedCode.length > 0 ? nestedCode : void 0,
    reason: reason && reason.length > 0 ? reason : void 0,
    message: nestedMessage && nestedMessage.length > 0 ? nestedMessage : topError.message && topError.message.trim().length > 0 ? topError.message.trim() : void 0
  };
}
function extractProviderErrorSummary(responseData) {
  const {
    message: providerMessage,
    code: providerCode
  } = parseProviderErrorFields(responseData);
  if (providerMessage === void 0 && providerCode === void 0) {
    return void 0;
  }
  const metadataString = providerCode !== void 0 ? ` (code=${providerCode})` : "";
  const messagePart = providerMessage !== void 0 ? providerMessage : "Image generation request rejected by provider";
  return `${messagePart}${metadataString}`;
}
function isContentSafetyBlockedError(error3) {
  if (error3 instanceof Error) {
    if (error3.name === "ImageGenerationContentSafetyError") {
      return true;
    }
  }
  if (typeof error3 !== "object" || error3 === null) {
    return false;
  }
  const maybeError = error3;
  const fields = parseProviderErrorFields(maybeError.response?.data);
  if (fields.code === INFERENCE_PROXY_MODERATION_BLOCKED_REASON || fields.reason === INFERENCE_PROXY_MODERATION_BLOCKED_REASON) {
    return true;
  }
  if (maybeError.cause !== void 0) {
    return isContentSafetyBlockedError(maybeError.cause);
  }
  return false;
}
function getGenerateImageUserFacingErrorMessage(error3) {
  if (isContentSafetyBlockedError(error3)) {
    return CONTENT_SAFETY_BLOCKED_ERROR;
  }
  const statusCode = getProviderResponseStatusCode(error3);
  if (statusCode === void 0) {
    return getGenerateImageBaseErrorMessage(error3);
  }
  if (statusCode === 429) {
    return `The image provider is rate limiting requests right now (status ${statusCode}). Try again in a moment.`;
  }
  if (statusCode >= 400 && statusCode < 500) {
    return "Unable to generate an image from this description. Try rewording it.";
  }
  return `The image provider is temporarily unavailable (status ${statusCode}). Try again in a moment.`;
}
function getProviderResponseStatusCode(error3) {
  if (typeof error3 !== "object" || error3 === null) {
    return void 0;
  }
  const maybeError = error3;
  if (typeof maybeError.response?.status === "number") {
    return maybeError.response.status;
  }
  if (maybeError.cause !== void 0) {
    return getProviderResponseStatusCode(maybeError.cause);
  }
  return void 0;
}
function getProviderResponseDetails(error3) {
  if (typeof error3 !== "object" || error3 === null) {
    return void 0;
  }
  const maybeError = error3;
  const status = typeof maybeError.response?.status === "number" ? maybeError.response.status : void 0;
  const statusText = typeof maybeError.response?.statusText === "string" ? maybeError.response.statusText : void 0;
  const responseData = maybeError.response?.data;
  const providerErrorSummary = extractProviderErrorSummary(responseData);
  if (status !== void 0 || providerErrorSummary !== void 0) {
    const pieces = [];
    if (status !== void 0) {
      pieces.push(statusText && statusText.trim().length > 0 ? `status=${status} ${statusText}` : `status=${status}`);
    }
    if (providerErrorSummary !== void 0) {
      pieces.push(`provider_error=${providerErrorSummary}`);
    }
    return pieces.join(", ");
  }
  if (maybeError.cause !== void 0) {
    return getProviderResponseDetails(maybeError.cause);
  }
  return void 0;
}
function getGenerateImageBaseErrorMessage(error3) {
  return error3 instanceof Error ? error3.message : String(error3);
}
function getGenerateImageDetailedErrorMessage(error3) {
  const baseMessage = getGenerateImageBaseErrorMessage(error3);
  const providerDetails = getProviderResponseDetails(error3);
  if (!providerDetails) {
    return baseMessage;
  }
  if (baseMessage.includes(providerDetails)) {
    return baseMessage;
  }
  return `${baseMessage}. ${providerDetails}`;
}
function classifyProviderStatus(statusCode) {
  return statusCode === 400 ? ToolErrorClassification.INVALID_ARGS : ToolErrorClassification.PROVIDER_ERROR;
}
function createContentSafetyBlockedError() {
  return new CustomToolCallError(ToolErrorClassification.CONTENT_REFUSED, {
    clientVisibleErrorMessage: CONTENT_SAFETY_BLOCKED_ERROR,
    modelVisibleErrorMessage: CONTENT_SAFETY_BLOCKED_ERROR,
    error: CONTENT_SAFETY_BLOCKED_ERROR
  });
}
function createGenerateImageProviderError({
  message,
  providerStatusCode,
  contentSafetyBlocked
}) {
  if (contentSafetyBlocked) {
    return createContentSafetyBlockedError();
  }
  if (providerStatusCode === void 0) {
    return new Error(message);
  }
  return new CustomToolCallError(classifyProviderStatus(providerStatusCode), {
    clientVisibleErrorMessage: message,
    modelVisibleErrorMessage: message,
    error: `${message}. status=${providerStatusCode}`
  });
}
async function readReferenceImages(ctx, readExecutor, referenceImagePaths, toolCallId, privacyMode) {
  if (referenceImagePaths.length === 0) {
    return [];
  }
  const processReadResult = (imagePath, readResult) => {
    const logImagePath = redactPathForLog(imagePath, privacyMode, "image_path");
    if (readResult.result.case !== "success") {
      logger96.warn(ctx, "[generate-image] ref image read failed", {
        imagePath: logImagePath
      });
      return null;
    }
    const output = readResult.result.value.output;
    if (output.case !== "data" || !output.value || output.value.length === 0) {
      logger96.warn(ctx, "[generate-image] ref image read empty", {
        imagePath: logImagePath
      });
      return null;
    }
    logger96.info(ctx, "[generate-image] ref image read success", {
      imagePath: logImagePath,
      dataLength: output.value.length
    });
    return {
      data: Buffer.from(output.value).toString("base64"),
      mimeType: getImageMimeTypeFromPath(imagePath)
    };
  };
  const results = await Promise.all(referenceImagePaths.map(async imagePath => {
    try {
      const readResult = await readExecutor.execute(ctx, new ReadArgs({
        path: imagePath,
        toolCallId
      }));
      return processReadResult(imagePath, readResult);
    } catch (error3) {
      const logImagePath = redactPathForLog(imagePath, privacyMode, "image_path");
      logger96.error(ctx, "[generate-image] ref image read failed", {
        imagePath: logImagePath,
        error: error3 instanceof Error ? error3.message : String(error3)
      });
      return null;
    }
  }));
  return results.filter(r => r !== null);
}
function stripDataUriPrefix(imageData) {
  return imageData.includes(",") ? imageData.split(",")[1] : imageData;
}
function crossPlatformBasename(filePath) {
  return import_node_path88.default.basename(normalizeToUnixPath(filePath));
}
function getImageOutputPath(options2) {
  const {
    projectFolder,
    filename,
    artifactsFolder
  } = options2;
  if (artifactsFolder) {
    return import_node_path88.default.join(artifactsFolder, "assets", filename);
  }
  return import_node_path88.default.join(projectFolder, "assets", filename);
}
function describeWriteFailure(result, noun) {
  const message = detail => `Failed to save generated ${noun}: ${detail}`;
  switch (result.case) {
    case "error":
      return {
        detail: result.value.error,
        error: new Error(message(result.value.error))
      };
    case "permissionDenied":
      {
        const detail = `permission denied (operation=${result.value.operation}, isReadonly=${result.value.isReadonly}, error=${result.value.error})`;
        return {
          detail,
          error: new ToolCallUnexpectedEnvironmentError(message(detail))
        };
      }
    case "rejected":
      {
        const detail = `rejected (reason=${result.value.reason})`;
        const error3 = result.value.reason.includes("Failed to find tool call context") ? new Error(message(detail)) : new ToolCallRejectedError(message(detail));
        return {
          detail,
          error: error3
        };
      }
    case "noSpace":
      {
        const detail = "No space left on device";
        return {
          detail,
          error: new CustomToolCallError(ToolErrorClassification.BAD_USER_DEVICE_STATE, {
            clientVisibleErrorMessage: message(detail),
            modelVisibleErrorMessage: message(detail),
            error: message(detail)
          })
        };
      }
    case void 0:
      return {
        detail: "unknown result case",
        error: new Error(message("unknown result case"))
      };
    default:
      {
        const _exhaustive = result;
        return _exhaustive;
      }
  }
}
async function inlineGeneratedImageData(ctx, {
  imageBytes,
  mimeType
}) {
  return Buffer.from((await boundInlineImageForModel(ctx, imageBytes, {
    mimeType: mimeType ?? "image/png",
    source: "generate_image"
  })).data).toString("base64");
}
async function savedGeneratedImage(ctx, {
  filePath,
  imageData,
  mimeType
}) {
  return new GenerateImageResult({
    result: {
      case: "success",
      value: new GenerateImageSuccess({
        filePath,
        imageData: await inlineGeneratedImageData(ctx, {
          imageBytes: Buffer.from(stripDataUriPrefix(imageData), "base64"),
          mimeType
        })
      })
    }
  });
}
async function writeGeneratedImage(ctx, writeExecutor, options2) {
  const {
    projectFolder,
    filePath,
    imageData,
    mimeType,
    artifactsFolder
  } = options2;
  const location = artifactsFolder ? "artifacts" : "project";
  const filename = filenameForImageMimeType(crossPlatformBasename(filePath), mimeType);
  const outputPath = getImageOutputPath({
    projectFolder,
    filename,
    artifactsFolder
  });
  const imageBytes = Buffer.from(stripDataUriPrefix(imageData), "base64");
  const privacyMode = options2.privacyMode ?? PrivacyMode.UNSPECIFIED;
  const logOutputPath = redactPathForLog(outputPath, privacyMode, "output_path");
  const writeResult = await writeExecutor.execute(ctx, new WriteArgs({
    path: outputPath,
    fileBytes: new Uint8Array(imageBytes),
    returnFileContentAfterWrite: false
  }));
  const writeResultLabel = writeResult.result.case ?? "undefined";
  const permissionLabels = getPermissionLabels(writeResult);
  generateImageWriteResultCounter.increment(ctx, 1, {
    result: writeResultLabel,
    location,
    operation: permissionLabels.operation,
    is_readonly: permissionLabels.isReadonly
  });
  if (writeResult.result.case !== "success") {
    if (writeResult.result.case === "permissionDenied" && writeResult.result.value.isReadonly) {
      return new GenerateImageResult({
        result: {
          case: "error",
          value: new GenerateImageError({
            error: ASK_MODE_MODEL_ERROR
          })
        }
      });
    }
    const resultCase = writeResult.result.case ?? "undefined";
    const failure2 = describeWriteFailure(writeResult.result, "image");
    logger96.error(ctx, "[generate-image] write failed", {
      outputPath: logOutputPath,
      resultCase,
      error: failure2.detail
    });
    throw failure2.error;
  }
  logger96.info(ctx, "[generate-image] write success", {
    outputPath: logOutputPath,
    size: imageBytes.length
  });
  const resultImageData = artifactsFolder ? "" : await inlineGeneratedImageData(ctx, {
    imageBytes,
    mimeType
  });
  return new GenerateImageResult({
    result: {
      case: "success",
      value: new GenerateImageSuccess({
        filePath: outputPath,
        imageData: resultImageData
      })
    }
  });
}
function getToolName4(version4) {
  switch (version4) {
    case "dsv3-1018":
      return "generate_image";
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return "GenerateImage";
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function getDescription3(version4, clientDisplayGuideline = DEFAULT_CLIENT_DISPLAY_GUIDELINE) {
  switch (version4) {
    case "cursor-0226":
    case "dsv3-1205":
    case "gpt5-codex":
    case "codex-cloud":
    case "dsv3-1018":
    case "latest":
    case "haiku":
      return `Generate an image file from a text description.

STRICT INVOCATION RULES (must follow):
- Only use this tool when the user explicitly asks for an image. Do not generate images "just to be helpful".
- Do not use this tool for data heavy visualizations such as charts, plots, tables.

General guidelines:
- Provide a concrete description first: subject(s), layout, style, colors, text (if any), and constraints.
- If the user requests an aspect ratio, set \`aspect_ratio\` to one of "1:1", "4:3", "3:4", "16:9", or "9:16".
- If the user provides reference images, include them in \`reference_image_paths\`.
- ${clientDisplayGuideline}

Examples that should call this tool:
- user: "Generate an app icon for a note-taking app, minimal flat vector style." (explicitly requests an image asset)
- user: "Make a UI mockup of a settings screen with a dark mode toggle." (explicitly requests a UI mockup)
- user: "Generate an asset of a game character with a sword." (explicitly requests a visual asset)

Examples that should not call this tool:
- user: "Create a plan to refactor this module." (planning request; respond in text or mermaid diagram)
- user: "Generate a chart of sales and revenue using data.csv." (data visualization; generate via code)
`;
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function countGenerateImagePromptWords(description3) {
  const trimmedDescription = description3.trim();
  return trimmedDescription.length > 0 ? trimmedDescription.split(/\s+/).length : 0;
}
function isSuspiciousGenerateImagePrompt(description3, suspiciousKeywords) {
  const promptWordCount = countGenerateImagePromptWords(description3);
  const lowerDescription = description3.toLowerCase();
  return promptWordCount <= VERY_SHORT_PROMPT_WORD_THRESHOLD || promptWordCount <= SHORT_PROMPT_WORD_THRESHOLD && suspiciousKeywords.some(kw => lowerDescription.includes(kw));
}
var import_node_path88, __addDisposableResource86, __disposeResources86, logger96, generateImageWriteResultCounter, generateImageAbortCounter, generateImageExecuteFinishCounter, generateImageExecuteErrorCounter, generateImageExecuteDurationMs, generateImageRenderFinishCounter, generateImageShortPromptCounter, SHORT_PROMPT_WORD_THRESHOLD, VERY_SHORT_PROMPT_WORD_THRESHOLD, MAX_CONCURRENT_IMAGE_GENERATIONS, supportedAspectRatios, parametersSchema16, DEFAULT_CLIENT_DISPLAY_GUIDELINE, defaultFormatSuccessMessage, INFERENCE_PROXY_MODERATION_BLOCKED_REASON, CONTENT_SAFETY_BLOCKED_ERROR, DEFAULT_SUSPICIOUS_KEYWORDS, GENERATE_IMAGE_SHORT_PROMPT_REJECTED_MESSAGE, MODEL_RESTRICTED_ERROR, NO_PROJECT_FOLDER_ERROR, createGenerateImageTool;