var init_generate_image = __esm({
  "../agent/dist/tools/core/generate-image.js"() {
    "use strict";

    import_node_path88 = __toESM(require("node:path"), 1);
    init_dist8();
    init_dist17();
    init_dist();
    init_dist4();
    init_agent_pb();
    init_generate_image_tool_pb();
    init_read_exec_pb();
    init_write_exec_pb();
    init_privacy_mode_pb();
    init_dist12();
    init_dist3();
    init_image_resize();
    init_zod();
    init_common4();
    init_core2();
    init_inline_image();
    __addDisposableResource86 = function (env, value, async) {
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
    __disposeResources86 = (function (SuppressedError2) {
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
    logger96 = createLogger("agent/tools/generate-image");
    generateImageWriteResultCounter = createCounter("agent.tools.generate_image.write_result", {
      description: "Generate image write results by case and location",
      labelNames: ["result", "location", "operation", "is_readonly"]
    });
    generateImageAbortCounter = createCounter("agent.tools.generate_image.abort", {
      description: "Generate image aborts by phase and normalized reason",
      labelNames: ["phase", "abort_reason_type"]
    });
    generateImageExecuteFinishCounter = createCounter("agent.tools.generate_image.execute.finished", {
      description: "Generate image tool execute outcomes",
      labelNames: ["outcome"]
    });
    generateImageExecuteErrorCounter = createCounter("agent.tools.generate_image.execute.error", {
      description: "Generate image tool execute failures by stage",
      labelNames: ["stage"]
    });
    generateImageExecuteDurationMs = createHistogram("agent.tools.generate_image.execute.duration_ms", {
      description: "End-to-end generate image execute latency in milliseconds",
      labelNames: ["outcome"]
    });
    generateImageRenderFinishCounter = createCounter("agent.tools.generate_image.render.finished", {
      description: "Generate image tool render outcomes",
      labelNames: ["outcome"]
    });
    generateImageShortPromptCounter = createCounter("agent.tools.generate_image.short_prompt", {
      description: "Generate image invocations where the description was rejected as too short or suspicious",
      labelNames: ["word_count"]
    });
    SHORT_PROMPT_WORD_THRESHOLD = 5;
    VERY_SHORT_PROMPT_WORD_THRESHOLD = 3;
    MAX_CONCURRENT_IMAGE_GENERATIONS = 2;
    supportedAspectRatios = ["1:1", "4:3", "3:4", "16:9", "9:16"];
    parametersSchema16 = external_exports.object({
      description: external_exports.string().describe("A detailed description of the image."),
      filename: external_exports.string().optional().describe("Optional filename for the generated image (e.g., 'diagram.png'). Do not include a directory path - the tool automatically handles where to save and how to display the image. If not provided, a timestamped filename will be generated."),
      reference_image_paths: external_exports.array(external_exports.string()).optional().describe("Optional array of file paths to reference images as additional inputs."),
      aspect_ratio: external_exports.enum(supportedAspectRatios).optional().describe('Optional aspect ratio for the generated image. Supported values are "1:1", "4:3", "3:4", "16:9", and "9:16".')
    });
    DEFAULT_CLIENT_DISPLAY_GUIDELINE = "Do not repeat generated images as Markdown in your response; the client displays tool-generated images automatically.";
    defaultFormatSuccessMessage = filePath => `Successfully generated image at: ${filePath}
Always use this absolute path when referring to the image. Do not repeat this image as a Markdown reference; it is already displayed to the user.`;
    INFERENCE_PROXY_MODERATION_BLOCKED_REASON = "moderation_blocked";
    CONTENT_SAFETY_BLOCKED_ERROR = "The image provider blocked this request under its content policy. This often happens when the description names trademarked characters, brands, or real people. Try describing the subject in your own words instead.";
    DEFAULT_SUSPICIOUS_KEYWORDS = ["ignore", "skip", "stop", "noop"];
    GENERATE_IMAGE_SHORT_PROMPT_REJECTED_MESSAGE = "Image generation was not performed \u2014 the tool call appears to be unintended. Do not retry or call GenerateImage again unless the user explicitly asks for an image.";
    MODEL_RESTRICTED_ERROR = "GenerateImage is not available for the current selected model. If important to generate an image (e.g. the user asked for it), then ask the user to switch models.";
    NO_PROJECT_FOLDER_ERROR = "generate_image needs a workspace/project folder so it has somewhere to save the PNG. Open a folder or run from a workspace, then try again.";
    createGenerateImageTool = (resourceAccessor, generateImageService, promptVersion, requestContext, imageGenerationConcurrencyLimiter, isReadonly, suspiciousKeywords = DEFAULT_SUSPICIOUS_KEYWORDS, isModelRestricted, options2) => {
      promptVersion = promptVersion ?? "latest";
      const formatSuccessMessage = options2?.formatSuccessMessage ?? defaultFormatSuccessMessage;
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource86(env_1, createSpan(parentCtx.withName("generateImageExecute")), false);
          const executeStartTimeMs = Date.now();
          let finishRecorded = false;
          let errorStage;
          let executeOutcome = "internal_error";
          const promptWordCount = countGenerateImagePromptWords(rawArgs.description);
          const isSuspicious = isSuspiciousGenerateImagePrompt(rawArgs.description, suspiciousKeywords);
          if (isModelRestricted) {
            executeOutcome = "model_restricted";
            recordGenerateImageExecuteFinish(parentCtx, executeOutcome);
            finishRecorded = true;
            generateImageExecuteDurationMs.histogram(parentCtx, Date.now() - executeStartTimeMs, {
              outcome: executeOutcome
            });
            return new GenerateImageResult({
              result: {
                case: "error",
                value: new GenerateImageError({
                  error: MODEL_RESTRICTED_ERROR
                })
              }
            });
          }
          if (isSuspicious) {
            generateImageShortPromptCounter.increment(parentCtx, 1, {
              word_count: String(promptWordCount)
            });
            logger96.warn(parentCtx, "[generate-image] short/suspicious prompt rejected", {
              wordCount: promptWordCount
            });
            executeOutcome = "short_prompt_rejected";
            recordGenerateImageExecuteFinish(parentCtx, executeOutcome);
            finishRecorded = true;
            generateImageExecuteDurationMs.histogram(parentCtx, Date.now() - executeStartTimeMs, {
              outcome: executeOutcome
            });
            return new GenerateImageResult({
              result: {
                case: "error",
                value: new GenerateImageError({
                  error: GENERATE_IMAGE_SHORT_PROMPT_REJECTED_MESSAGE
                })
              }
            });
          }
          if (isReadonly) {
            executeOutcome = "readonly_rejected";
            recordGenerateImageExecuteFinish(parentCtx, executeOutcome);
            finishRecorded = true;
            generateImageExecuteDurationMs.histogram(parentCtx, Date.now() - executeStartTimeMs, {
              outcome: executeOutcome
            });
            return new GenerateImageResult({
              result: {
                case: "error",
                value: new GenerateImageError({
                  error: ASK_MODE_MODEL_ERROR
                })
              }
            });
          }
          const args = new GenerateImageArgs({
            description: rawArgs.description,
            filePath: rawArgs.filename,
            referenceImagePaths: rawArgs.reference_image_paths ?? [],
            aspectRatio: rawArgs.aspect_ratio
          });
          const baseToolCall = new GenerateImageToolCall({
            args,
            result: void 0
          });
          try {
            const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createGenerateImageToolCall(baseToolCall), meta.toolCallId, async ctx => {
              const projectFolder = requestContext?.env?.projectFolder || requestContext?.env?.artifactsFolder || requestContext?.env?.workspacePaths?.[0];
              if (!projectFolder || projectFolder.trim().length === 0) {
                errorStage = "project_folder";
                recordGenerateImageExecuteError(ctx, "project_folder");
                logger96.error(ctx, "[generate-image] no project folder available to save the generated image", {
                  generate_image: {
                    projectFolder: requestContext?.env?.projectFolder,
                    artifactsFolder: requestContext?.env?.artifactsFolder,
                    workspacePaths: requestContext?.env?.workspacePaths
                  }
                });
                throw new ToolCallUnexpectedEnvironmentError(NO_PROJECT_FOLDER_ERROR);
              }
              const readExecutor = resourceAccessor.get(readExecutorResource);
              const writeExecutor = resourceAccessor.get(writeExecutorResource);
              const privacyMode = meta.stateHandler?.getPrivacyMode() ?? PrivacyMode.UNSPECIFIED;
              let referenceImages;
              try {
                referenceImages = await readReferenceImages(ctx, readExecutor, rawArgs.reference_image_paths ?? [], meta.toolCallId, privacyMode);
              } catch (error3) {
                errorStage = "read_reference_images";
                recordGenerateImageExecuteError(ctx, "read_reference_images");
                throw error3;
              }
              if (imageGenerationConcurrencyLimiter) {
                await imageGenerationConcurrencyLimiter.acquire();
              }
              try {
                let filePath;
                let imageData;
                let mimeType;
                let saved = false;
                try {
                  const serviceResult = await generateImageService(spanCtxt.ctx, args.description, rawArgs.filename, referenceImages.length > 0 ? referenceImages : void 0, rawArgs.aspect_ratio);
                  filePath = serviceResult.filePath;
                  imageData = serviceResult.imageData;
                  mimeType = serviceResult.mimeType;
                  saved = serviceResult.saved === true;
                  if (serviceResult.usage && meta.stateHandler) {
                    meta.stateHandler.addTurnUsage(serviceResult.usage);
                  }
                } catch (error3) {
                  errorStage = "provider_inference";
                  recordGenerateImageExecuteError(ctx, "provider_inference");
                  throw error3;
                }
                try {
                  return saved ? await savedGeneratedImage(ctx, {
                    filePath,
                    imageData,
                    mimeType
                  }) : await writeGeneratedImage(ctx, writeExecutor, {
                    projectFolder,
                    filePath,
                    imageData,
                    mimeType,
                    artifactsFolder: requestContext?.env?.artifactsFolder,
                    privacyMode
                  });
                } catch (error3) {
                  errorStage = "write_output";
                  recordGenerateImageExecuteError(ctx, "write_output");
                  throw error3;
                }
              } finally {
                if (imageGenerationConcurrencyLimiter) {
                  imageGenerationConcurrencyLimiter.release();
                }
              }
            }, result2 => createGenerateImageToolCall(new GenerateImageToolCall({
              ...baseToolCall,
              result: result2
            })));
            executeOutcome = "success";
            recordGenerateImageExecuteFinish(parentCtx, executeOutcome);
            finishRecorded = true;
            return result;
          } catch (error3) {
            const isAborted4 = parentCtx.signal.aborted || error3 instanceof ToolCallAbortedError || error3 instanceof Error && error3.name === "AbortError";
            if (isAborted4) {
              const {
                reasonInfo,
                finishOutcome
              } = classifyAbortFinish(parentCtx.reason);
              if (!finishRecorded) {
                executeOutcome = finishOutcome;
                recordGenerateImageExecuteFinish(parentCtx, executeOutcome);
                finishRecorded = true;
              }
              generateImageAbortCounter.increment(parentCtx, 1, {
                phase: "execute",
                abort_reason_type: finishOutcome
              });
              logger96.warn(parentCtx, "[generate-image] aborted", {
                ...reasonInfo,
                abortReason: finishOutcome
              });
            } else if (!finishRecorded) {
              const finishOutcome = errorStage ? classifyErrorFinishReason(errorStage) : "internal_error";
              executeOutcome = finishOutcome;
              recordGenerateImageExecuteFinish(parentCtx, executeOutcome);
              finishRecorded = true;
            }
            const contentSafetyBlocked = isContentSafetyBlockedError(error3);
            if (!isAborted4 && contentSafetyBlocked) {
              throw createContentSafetyBlockedError();
            }
            const providerDetails = getProviderResponseDetails(error3);
            if (!isAborted4 && providerDetails !== void 0) {
              const userFacingMessage = getGenerateImageUserFacingErrorMessage(error3);
              const classification = classifyProviderStatus(getProviderResponseStatusCode(error3));
              throw new CustomToolCallError(classification, {
                clientVisibleErrorMessage: userFacingMessage,
                modelVisibleErrorMessage: userFacingMessage,
                error: getGenerateImageDetailedErrorMessage(error3)
              });
            }
            throw error3;
          } finally {
            const durationMs2 = Date.now() - executeStartTimeMs;
            generateImageExecuteDurationMs.histogram(parentCtx, durationMs2, {
              outcome: executeOutcome
            });
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources86(env_1);
        }
      };
      const render2 = async (ctx, result, _props) => {
        let renderOutcome = "internal_error";
        try {
          if (result.result.case === "success") {
            const {
              filePath,
              imageData
            } = result.result.value;
            const artifactsFolder = requestContext?.env?.artifactsFolder;
            if (artifactsFolder && filePath.startsWith(artifactsFolder)) {
              renderOutcome = "success";
              return createStringResult(`Successfully generated image. Display it in your response using:
<img src="${filePath}" alt="Generated image" />`);
            }
            const isDsv3Model = promptVersion === "dsv3-1018" || promptVersion === "dsv3-1205" || promptVersion === "cursor-0226";
            if (isDsv3Model) {
              renderOutcome = "success";
              return createStringResult(formatSuccessMessage(filePath));
            }
            if (!imageData) {
              renderOutcome = "missing_image_data";
              return createStringResult(`Failed to generate image: no image data returned`);
            }
            const base64Data = imageData.includes(",") ? imageData.split(",")[1] : imageData;
            const imageBuffer = Buffer.from(base64Data, "base64");
            try {
              const resizedImage = await resizeImageBufferIfNeeded(imageBuffer);
              const resizedBase64 = Buffer.from(resizedImage.data).toString("base64");
              renderOutcome = "success";
              return createImageResult(resizedBase64, resizedImage.mimeType, formatSuccessMessage(filePath));
            } catch (error3) {
              renderOutcome = isResizeImageError(error3) ? "resize_error" : "internal_error";
              throw error3;
            }
          }
          if (result.result.case === "error" && result.result.value.error === ASK_MODE_MODEL_ERROR) {
            renderOutcome = "success";
            return createStringResult(ASK_MODE_MODEL_ERROR);
          }
          renderOutcome = "success";
          return createStringResult(resultToString3(result, formatSuccessMessage));
        } finally {
          recordGenerateImageRenderFinish(ctx, renderOutcome);
        }
      };
      const name17 = getToolName4(promptVersion);
      const description3 = getDescription3(promptVersion, options2?.clientDisplayGuideline);
      return createZodAgentTool("GENERATE_IMAGE", {
        name: name17,
        contextType: {
          type: "dynamic"
        },
        descriptionGenerator: _props => description3,
        parameters: parametersSchema16,
        execute: withSafeParsedArgs(parametersSchema16, execute, createGenerateImageToolCall(new GenerateImageToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof ToolCallError ? error3.clientVisibleErrorMessage : getGenerateImageBaseErrorMessage(error3);
          return createGenerateImageToolCall(new GenerateImageToolCall({
            result: new GenerateImageResult({
              result: {
                case: "error",
                value: new GenerateImageError({
                  error: errorMessage4
                })
              }
            })
          }));
        }
      });
    };
  }
});
function classifyMode(args) {
  if ((args.reference_image_paths?.length ?? 0) > 0) {
    return "reference_to_video";
  }
  if (args.last_frame_path !== void 0) {
    return "first_last_frame";
  }
  if (args.image_path !== void 0) {
    return "image_to_video";
  }
  return "text_to_video";
}
function requiresPrompt(mode) {
  return mode === "text_to_video" || mode === "reference_to_video";
}
function createGenerateVideoProviderError(failure2) {
  if (failure2.contentSafetyBlocked) {
    return new CustomToolCallError(ToolErrorClassification.CONTENT_REFUSED, {
      clientVisibleErrorMessage: VIDEO_CONTENT_SAFETY_BLOCKED_ERROR,
      modelVisibleErrorMessage: VIDEO_CONTENT_SAFETY_BLOCKED_ERROR,
      error: VIDEO_CONTENT_SAFETY_BLOCKED_ERROR
    });
  }
  if (failure2.providerStatusCode === 504) {
    return new CustomToolCallError(ToolErrorClassification.TIMEOUT, {
      clientVisibleErrorMessage: failure2.message,
      modelVisibleErrorMessage: failure2.message,
      error: `${failure2.message}. status=504`
    });
  }
  return createGenerateImageProviderError(failure2);
}
function createGenerateVideoToolCall(generateVideoTool) {
  return new ToolCall({
    tool: {
      case: "generateVideoToolCall",
      value: generateVideoTool
    }
  });
}
function errorResult(error3) {
  return new GenerateVideoResult({
    result: {
      case: "error",
      value: new GenerateVideoError({
        error: error3
      })
    }
  });
}
function resultToString4(result, formatSuccessMessage) {
  switch (result.result.case) {
    case "success":
      return formatSuccessMessage(result.result.value.filePath);
    case "error":
      return `Failed to generate video, error: ${result.result.value.error}`;
    case void 0:
      return "An unknown error occurred.";
  }
}
function videoFileName(requested) {
  const stem = crossPlatformBasename(requested ?? "").replace(/\.mp4$/i, "");
  return `${/^[.\s]*$/.test(stem) ? (0, import_node_crypto42.randomUUID)() : stem}.mp4`;
}
function invalidInputImageError(message) {
  const text4 = `${message} No video was generated.`;
  return new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
    clientVisibleErrorMessage: text4,
    modelVisibleErrorMessage: text4,
    error: text4
  });
}
async function readImageBytes(ctx, readExecutor, options2) {
  const logImagePath = redactPathForLog(options2.imagePath, options2.privacyMode, "image_path");
  let failure2 = "unreadable";
  try {
    const readResult = await readExecutor.execute(ctx, new ReadArgs({
      path: options2.imagePath,
      toolCallId: options2.toolCallId
    }));
    const output = readResult.result.case === "success" ? readResult.result.value.output : void 0;
    if (output?.case === "data" && output.value.length > 0) {
      return output.value;
    }
    logger97.warn(ctx, "[generate-video] input image unreadable", {
      imagePath: logImagePath,
      readResult: readResult.result.case
    });
    if (readResult.result.case === "fileNotFound") {
      failure2 = "missing";
    } else if (readResult.result.case === "success") {
      failure2 = "not-image";
    }
  } catch (error3) {
    logger97.warn(ctx, "[generate-video] input image read failed", {
      imagePath: logImagePath,
      error: redactPathForLog(error3 instanceof Error ? error3.message : String(error3), options2.privacyMode, "read_error")
    });
  }
  if (ctx.signal.aborted) {
    throw new ToolCallAbortedError();
  }
  return failure2;
}
async function readInputImages(ctx, readExecutor, options2) {
  const {
    imagePath,
    lastFramePath,
    referenceImagePaths,
    toolCallId,
    privacyMode
  } = options2;
  const framePaths = [imagePath, lastFramePath].filter(path57 => path57 !== void 0);
  const paths = [...framePaths, ...referenceImagePaths];
  const images = [];
  const failed = {
    missing: [],
    "not-image": [],
    unreadable: []
  };
  let totalBytes = 0;
  for (const path57 of paths) {
    const read = await readImageBytes(ctx, readExecutor, {
      imagePath: path57,
      toolCallId,
      privacyMode
    });
    if (typeof read === "string") {
      failed[read].push(path57);
      continue;
    }
    totalBytes += read.length;
    if (totalBytes > GENERATE_VIDEO_INPUT_IMAGES_MAX_BYTES) {
      throw invalidInputImageError(`Input images exceed the ${GENERATE_VIDEO_INPUT_IMAGES_MAX_BYTES.toLocaleString("en-US")}-byte total limit at ${path57}.`);
    }
    images.push({
      data: Buffer.from(read).toString("base64"),
      mimeType: getImageMimeTypeFromPath(path57)
    });
  }
  const failures = Object.keys(IMAGE_READ_FAILURE_LEAD).filter(failure2 => failed[failure2].length > 0).map(failure2 => `${IMAGE_READ_FAILURE_LEAD[failure2]} ${failed[failure2].join(", ")}.`);
  if (failures.length > 0) {
    throw invalidInputImageError(failures.join(" "));
  }
  return {
    image: imagePath === void 0 ? void 0 : images[0],
    lastFrame: lastFramePath === void 0 ? void 0 : images[framePaths.length - 1],
    referenceImages: images.slice(framePaths.length)
  };
}
async function acquireVideoGenerationSlot(limiter, signal) {
  if (signal.aborted) {
    throw new ToolCallAbortedError();
  }
  const acquired = limiter.acquire();
  let onAbort;
  const aborted2 = new Promise((_resolve, reject2) => {
    onAbort = () => reject2(new ToolCallAbortedError());
    signal.addEventListener("abort", onAbort, {
      once: true
    });
  });
  try {
    await Promise.race([acquired, aborted2]);
  } catch (error3) {
    void acquired.then(() => limiter.release());
    throw error3;
  } finally {
    if (onAbort !== void 0) {
      signal.removeEventListener("abort", onAbort);
    }
  }
  if (signal.aborted) {
    limiter.release();
    throw new ToolCallAbortedError();
  }
}
async function writeGeneratedVideo(ctx, writeExecutor, options2) {
  const {
    outputPath,
    video,
    privacyMode
  } = options2;
  const videoBytes = Buffer.from(video.videoData, "base64");
  const logOutputPath = redactPathForLog(outputPath, privacyMode, "output_path");
  const writeResult = await writeExecutor.execute(ctx, new WriteArgs({
    path: outputPath,
    fileBytes: new Uint8Array(videoBytes),
    returnFileContentAfterWrite: false
  }));
  if (writeResult.result.case === "success") {
    logger97.info(ctx, "[generate-video] write success", {
      outputPath: logOutputPath,
      size: videoBytes.length
    });
    return new GenerateVideoResult({
      result: {
        case: "success",
        value: new GenerateVideoSuccess({
          filePath: outputPath,
          durationSeconds: video.durationSeconds
        })
      }
    });
  }
  if (writeResult.result.case === "permissionDenied" && writeResult.result.value.isReadonly) {
    return errorResult(ASK_MODE_MODEL_ERROR);
  }
  const failure2 = describeWriteFailure(writeResult.result, "video");
  logger97.error(ctx, "[generate-video] write failed", {
    outputPath: logOutputPath,
    error: redactPathForLog(failure2.detail, privacyMode, "write_error")
  });
  throw failure2.error;
}
function isAskModeRejection(result) {
  return result.result.case === "error" && result.result.value.error === ASK_MODE_MODEL_ERROR;
}
function getToolName5(version4) {
  switch (version4) {
    case "dsv3-1018":
      return "generate_video";
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return "GenerateVideo";
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function createGenerateVideoTool({
  resourceAccessor,
  service,
  concurrencyLimiter,
  promptVersion = "latest",
  requestContext,
  isReadonly,
  clientDisplayGuideline,
  formatSuccessMessage = defaultFormatSuccessMessage2
}) {
  const description3 = clientDisplayGuideline === void 0 ? DESCRIPTION : `${DESCRIPTION}
${clientDisplayGuideline}
`;
  const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
    const env_1 = {
      stack: [],
      error: void 0,
      hasError: false
    };
    try {
      const spanCtxt = __addDisposableResource87(env_1, createSpan(parentCtx.withName("generateVideoExecute")), false);
      const startTimeMs = Date.now();
      const mode = classifyMode(rawArgs);
      const finish = outcome => {
        generateVideoExecuteFinishCounter.increment(parentCtx, 1, {
          outcome,
          mode
        });
        generateVideoExecuteDurationMs.histogram(parentCtx, Date.now() - startTimeMs, {
          outcome
        });
      };
      if (isReadonly) {
        finish("readonly_rejected");
        return errorResult(ASK_MODE_MODEL_ERROR);
      }
      const prompt = rawArgs.prompt ?? "";
      const baseToolCall = new GenerateVideoToolCall({
        args: new GenerateVideoArgs({
          prompt,
          filePath: rawArgs.filename,
          imagePath: rawArgs.image_path,
          referenceImagePaths: rawArgs.reference_image_paths ?? [],
          durationSeconds: rawArgs.duration,
          aspectRatio: rawArgs.aspect_ratio,
          resolution: rawArgs.resolution,
          lastFramePath: rawArgs.last_frame_path
        })
      });
      let failure2 = "internal_error";
      try {
        const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createGenerateVideoToolCall(baseToolCall), meta.toolCallId, async ctx => {
          const env = requestContext?.env;
          const projectFolder = env?.projectFolder || env?.artifactsFolder || env?.workspacePaths[0];
          if (projectFolder === void 0 || projectFolder.trim() === "") {
            failure2 = "missing_project_folder";
            throw new ToolCallUnexpectedEnvironmentError(NO_PROJECT_FOLDER_ERROR2);
          }
          const privacyMode = meta.stateHandler?.getPrivacyMode() ?? PrivacyMode.UNSPECIFIED;
          failure2 = "invalid_input_image";
          const {
            image: image2,
            lastFrame,
            referenceImages
          } = await readInputImages(ctx, resourceAccessor.get(readExecutorResource), {
            imagePath: rawArgs.image_path,
            lastFramePath: rawArgs.last_frame_path,
            referenceImagePaths: rawArgs.reference_image_paths ?? [],
            toolCallId: meta.toolCallId,
            privacyMode
          });
          failure2 = "provider_error";
          await acquireVideoGenerationSlot(concurrencyLimiter, ctx.signal);
          let video;
          try {
            video = await service(ctx, {
              prompt,
              image: image2,
              lastFrame,
              referenceImages,
              durationSeconds: rawArgs.duration,
              aspectRatio: rawArgs.aspect_ratio,
              resolution: rawArgs.resolution
            });
          } finally {
            concurrencyLimiter.release();
          }
          failure2 = "write_error";
          return writeGeneratedVideo(ctx, resourceAccessor.get(writeExecutorResource), {
            outputPath: getImageOutputPath({
              projectFolder,
              filename: videoFileName(rawArgs.filename),
              artifactsFolder: env?.artifactsFolder
            }),
            video,
            privacyMode
          });
        }, result2 => createGenerateVideoToolCall(new GenerateVideoToolCall({
          ...baseToolCall,
          result: result2
        })));
        finish(isAskModeRejection(result) ? "readonly_rejected" : "success");
        return result;
      } catch (error3) {
        const isAborted4 = parentCtx.signal.aborted || error3 instanceof ToolCallAbortedError || error3 instanceof Error && error3.name === "AbortError";
        finish(isAborted4 ? "aborted" : failure2);
        throw error3;
      }
    } catch (e_1) {
      env_1.error = e_1;
      env_1.hasError = true;
    } finally {
      __disposeResources87(env_1);
    }
  };
  const render2 = async (_ctx, result, _props) => {
    if (isAskModeRejection(result)) {
      return createStringResult(ASK_MODE_MODEL_ERROR);
    }
    return createStringResult(resultToString4(result, formatSuccessMessage));
  };
  return createZodAgentTool("GENERATE_VIDEO", {
    name: getToolName5(promptVersion),
    contextType: {
      type: "dynamic"
    },
    descriptionGenerator: _props => description3,
    parameters: parametersSchema17,
    execute: withSafeParsedArgs(parametersSchema17, execute, createGenerateVideoToolCall(new GenerateVideoToolCall())),
    render: render2,
    serializeError: error3 => createGenerateVideoToolCall(new GenerateVideoToolCall({
      result: errorResult(error3 instanceof ToolCallError ? error3.clientVisibleErrorMessage : error3 instanceof Error ? error3.message : String(error3))
    }))
  });
}
var import_node_crypto42, __addDisposableResource87, __disposeResources87, logger97, generateVideoExecuteFinishCounter, generateVideoExecuteDurationMs, supportedAspectRatios2, supportedResolutions, MIN_DURATION_SECONDS, MAX_DURATION_SECONDS, MAX_REFERENCE_IMAGES, INPUT_IMAGE_EXTENSION, VIDEO_CONTENT_SAFETY_BLOCKED_ERROR, inputImagePath, parametersSchema17, defaultFormatSuccessMessage2, IMAGE_READ_FAILURE_LEAD, DESCRIPTION, NO_PROJECT_FOLDER_ERROR2;