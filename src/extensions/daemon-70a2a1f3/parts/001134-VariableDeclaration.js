var init_generate_video = __esm({
  "../agent/dist/tools/core/generate-video.js"() {
    "use strict";

    import_node_crypto42 = require("node:crypto");
    init_dist8();
    init_dist17();
    init_dist2();
    init_dist();
    init_dist4();
    init_agent_pb();
    init_generate_video_tool_pb();
    init_read_exec_pb();
    init_write_exec_pb();
    init_privacy_mode_pb();
    init_zod();
    init_common4();
    init_core2();
    init_generate_image();
    __addDisposableResource87 = function (env, value, async) {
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
    __disposeResources87 = (function (SuppressedError2) {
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
    logger97 = createLogger("agent/tools/generate-video");
    generateVideoExecuteFinishCounter = createCounter("agent.tools.generate_video.execute.finished", {
      description: "Generate video tool execute outcomes",
      labelNames: ["outcome", "mode"]
    });
    generateVideoExecuteDurationMs = createHistogram("agent.tools.generate_video.execute.duration_ms", {
      description: "End-to-end generate video execute latency in milliseconds",
      labelNames: ["outcome"]
    });
    supportedAspectRatios2 = ["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"];
    supportedResolutions = ["480p", "720p"];
    MIN_DURATION_SECONDS = 1;
    MAX_DURATION_SECONDS = 15;
    MAX_REFERENCE_IMAGES = 14;
    INPUT_IMAGE_EXTENSION = /\.(jpe?g|png|webp)$/i;
    VIDEO_CONTENT_SAFETY_BLOCKED_ERROR = "The video generation was blocked due to content safety policies.";
    inputImagePath = external_exports.string().trim().min(1, "must not be empty").refine(imagePath => INPUT_IMAGE_EXTENSION.test(imagePath), "must be a JPEG, PNG, or WebP image (.jpg, .jpeg, .png, or .webp)");
    parametersSchema17 = external_exports.object({
      prompt: external_exports.string().optional().describe("Subject, motion, camera, and mood. Optional only for image-to-video."),
      filename: external_exports.string().optional().describe("Optional file name such as 'hero.mp4', without a directory."),
      image_path: inputImagePath.optional().describe("Still image to animate; becomes the first frame."),
      last_frame_path: inputImagePath.optional().describe("Image the clip ends on; becomes the last frame. Set image_path too to fix both ends."),
      reference_image_paths: external_exports.array(inputImagePath).max(MAX_REFERENCE_IMAGES).optional().describe(`Up to ${MAX_REFERENCE_IMAGES} images guiding people, objects, clothing, or settings; re-rendered, not used as frames.`),
      duration: external_exports.number().int().min(MIN_DURATION_SECONDS).max(MAX_DURATION_SECONDS).optional().describe(`Seconds, ${MIN_DURATION_SECONDS}-${MAX_DURATION_SECONDS}. Default 6.`),
      aspect_ratio: external_exports.enum(supportedAspectRatios2).optional().describe("Image-to-video defaults to the source image's ratio."),
      resolution: external_exports.enum(supportedResolutions).optional().describe('"480p" (default) or "720p".')
    }).strict().superRefine((args, ctx) => {
      if (requiresPrompt(classifyMode(args)) && (args.prompt?.trim() ?? "") === "") {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["prompt"],
          message: "prompt is required for text-to-video and reference-to-video"
        });
      }
    });
    defaultFormatSuccessMessage2 = filePath => `Saved the video to: ${filePath}
Refer to it by this absolute path.`;
    IMAGE_READ_FAILURE_LEAD = {
      missing: "Could not find",
      "not-image": "Not an image:",
      unreadable: "Could not read"
    };
    DESCRIPTION = `Generate a short MP4 video clip with Grok Imagine and save it as a project asset.

STRICT INVOCATION RULES (must follow):
- Only use this tool when the user explicitly asks for a video, animation, or clip. Do not generate videos "just to be helpful".
- This tool produces generated footage: live-action or cinematic scenes, a still brought to life, a character from reference images. It cannot produce designed motion such as motion graphics, kinetic typography, title cards, showreels, UI or product demos, charts, explainers, slideshows, or anything with exact timing, text, or brand assets.
- Generation can take minutes; call it once per request.

The inputs select the mode:
- Image-to-video: \`image_path\`. The image becomes the first frame; the prompt may be brief.
- First and last frame: \`last_frame_path\`. The clip ends exactly on that image. Set \`image_path\` too to start on one image and end on another; the model animates the motion between them, and the same image for both makes a loop. The prompt may be brief. \`last_frame_path\` also combines with references.
- Reference-to-video: \`reference_image_paths\`. Cite them in the prompt as <IMAGE_0>, <IMAGE_1>, ... If \`image_path\` is also set, it is <IMAGE_0> and the references start at <IMAGE_1>.
- Text-to-video: prompt only.

Describe subject, motion, camera movement, lighting, and mood concretely. Set \`duration\` and \`resolution\` only when the user asks.
`;
    NO_PROJECT_FOLDER_ERROR2 = "generate_video needs a workspace/project folder so it has somewhere to save the MP4. Open a folder or run from a workspace, then try again.";
  }
});
function trimToUndefined(value) {
  const trimmed = value?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : void 0;
}
function parseTourEditCommand(input) {
  const feedback = trimToUndefined(input.feedback);
  const revisionId = trimToUndefined(input.revisionId);
  const markdown = input.markdown;
  const heading = trimToUndefined(input.heading);
  const artifactPath = trimToUndefined(input.artifactPath);
  const artifactAlt = trimToUndefined(input.artifactAlt);
  const sourceRevisionId = trimToUndefined(input.sourceRevisionId);
  if (feedback !== void 0 && (markdown !== void 0 || artifactPath !== void 0)) {
    throw new Error("cannot mix feedback with markdown or artifactPath");
  }
  if (markdown !== void 0 && artifactPath !== void 0) {
    throw new Error("cannot mix markdown with artifactPath");
  }
  const expectedRevision = revisionId !== void 0 ? {
    revisionId
  } : {};
  if (markdown !== void 0 && heading !== void 0) {
    return {
      kind: "patchSection",
      ...expectedRevision,
      heading,
      markdown
    };
  }
  if (markdown !== void 0) {
    return {
      kind: "replaceMarkdown",
      ...expectedRevision,
      markdown
    };
  }
  if (artifactPath !== void 0) {
    return {
      kind: "attachArtifact",
      ...expectedRevision,
      artifact: {
        kind: inferTourArtifactKind(artifactPath),
        path: artifactPath,
        ...(artifactAlt !== void 0 ? {
          alt: artifactAlt
        } : {})
      },
      ...(heading !== void 0 ? {
        heading
      } : {})
    };
  }
  if (feedback !== void 0) {
    return {
      kind: "regenerate",
      feedback,
      ...(sourceRevisionId !== void 0 ? {
        sourceRevisionId
      } : {})
    };
  }
  throw new Error("provide feedback, markdown, or artifactPath");
}
var init_pr_code_tour_edit_command = __esm({
  "../agent/dist/tools/core/pr-code-tour-edit-command.js"() {
    "use strict";

    init_pr_code_tour_edit();
  }
});
var PR_CODE_TOUR_READS_UNAVAILABLE_MESSAGE, PrCodeTourReadsUnavailableError;
var init_pr_code_tour_revision = __esm({
  "../agent/dist/pr-code-tour-revision.js"() {
    "use strict";

    PR_CODE_TOUR_READS_UNAVAILABLE_MESSAGE = "PR code tour reads are unavailable in this session.";
    PrCodeTourReadsUnavailableError = class extends Error {
      constructor(reason, message) {
        super(message ?? PR_CODE_TOUR_READS_UNAVAILABLE_MESSAGE);
        this.name = "PrCodeTourReadsUnavailableError";
        this.reason = reason;
      }
    };
  }
});
function createUpdatePrCodeTourToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "updateOriginPrCodeTourToolCall",
      value: toolCall
    }
  });
}
function trimToUndefined2(value) {
  const trimmed = value?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : void 0;
}
function resultToString5(result) {
  switch (result.result.case) {
    case "success":
      return result.result.value.message;
    case "error":
      return `Error updating PR code tour: ${result.result.value.error}`;
    case void 0:
      return "Unknown PR code tour update result";
    default:
      {
        const _exhaustive = result.result;
        throw new Error(`Unhandled result case: ${String(_exhaustive)}`);
      }
  }
}
function buildUpdatePrCodeTourDescription(allTools) {
  const readToolName = allTools["GET_PR_CODE_TOUR"]?.name;
  const readFirst = readToolName === void 0 ? "Pass revisionId from the current tour so a tour that changed in between is not overwritten." : `Read it first with ${readToolName} and pass its revisionId so a tour that changed in between is not overwritten.`;
  return `Edit the code tour shown on this pull request's page, for its current head. Replace the whole markdown, patch one section by heading or section id, attach an image or recording artifact into a file-anchored section, or pass feedback alone to regenerate the tour. ${readFirst} Your edit is what the PR page shows for this head until the pull request is pushed again.`;
}
var __addDisposableResource88, __disposeResources88, parametersSchema18, createUpdatePrCodeTourTool;
var init_update_pr_code_tour = __esm({
  "../agent/dist/tools/core/update-pr-code-tour.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_agent_pb();
    init_update_pr_code_tour_tool_pb();
    init_zod();
    init_common4();
    init_pr_code_tour_edit_command();
    init_pr_code_tour_revision();
    __addDisposableResource88 = function (env, value, async) {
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
    __disposeResources88 = (function (SuppressedError2) {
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
    parametersSchema18 = external_exports.object({
      feedback: external_exports.string().optional().describe("Natural-language instructions for regenerating the whole tour, such as 'make it shorter' or 'focus on review risks'. The new tour replaces the one the PR page shows when it finishes. Do not combine with markdown or artifactPath."),
      revisionId: external_exports.string().optional().describe("Revision id from reading the tour. When set, the edit is refused if the tour changed after you read it; read it again and retry."),
      markdown: external_exports.string().optional().describe("Replacement markdown for the whole tour, or the new section body when heading is also set."),
      heading: external_exports.string().optional().describe("Heading text or section id of the target section. With markdown: replace that section only. With artifactPath: attach the media into that file-anchored section (defaults to the last file-anchored section)."),
      artifactPath: external_exports.string().optional().describe("Media artifact to attach as visible, playable step media: an image (png/jpeg/gif/webp) or a recording (.mp4/.webm), given as a workspace artifact path (e.g. /opt/cursor/artifacts/demo.mp4) or an artifact URL this agent owns. The attach fails with an actionable error rather than storing media a reader cannot see."),
      artifactAlt: external_exports.string().optional().describe("Optional alt text for an attached artifact; rendered as the media's caption."),
      sourceRevisionId: external_exports.string().optional().describe("Revision id to seed regeneration from. Ignored for in-place edits."),
      explicitUserPrompt: external_exports.string().optional().describe("Verbatim user prompt that takes effect for tour regeneration, kept distinct from agent-authored feedback."),
      prUrl: external_exports.string().optional().describe("Pull request whose tour to edit, when this agent has more than one.")
    });
    createUpdatePrCodeTourTool = service => {
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource88(env_1, createSpan(parentCtx.withName("updatePrCodeTourExecute")), false);
          const command = parseTourEditCommand(rawArgs);
          const prUrl = trimToUndefined2(rawArgs.prUrl);
          const explicitUserPrompt = trimToUndefined2(rawArgs.explicitUserPrompt);
          const args = new UpdatePrCodeTourArgs({
            feedback: command.kind === "regenerate" ? command.feedback : "",
            toolCallId: meta.toolCallId,
            sourceRevisionId: command.kind === "regenerate" ? command.sourceRevisionId : void 0,
            revisionId: command.kind === "regenerate" ? void 0 : command.revisionId,
            markdown: command.kind === "replaceMarkdown" || command.kind === "patchSection" ? command.markdown : void 0,
            heading: command.kind === "patchSection" || command.kind === "attachArtifact" ? command.heading : void 0,
            artifactPath: command.kind === "attachArtifact" ? command.artifact.path : void 0,
            artifactAlt: command.kind === "attachArtifact" ? command.artifact.alt : void 0,
            explicitUserPrompt: command.kind === "regenerate" ? explicitUserPrompt : void 0,
            prUrl
          });
          const baseToolCall = new UpdatePrCodeTourToolCall({
            args,
            result: void 0
          });
          const target = {
            toolCallId: meta.toolCallId,
            ...(prUrl !== void 0 ? {
              prUrl
            } : {})
          };
          return interactionHandler.executeToolCall(spanCtxt.ctx, createUpdatePrCodeTourToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const outcome = command.kind === "regenerate" ? await service.scheduleRegeneration(ctx, {
              ...target,
              feedback: command.feedback,
              ...(command.sourceRevisionId !== void 0 ? {
                sourceRevisionId: command.sourceRevisionId
              } : {}),
              ...(explicitUserPrompt !== void 0 ? {
                explicitUserPrompt
              } : {})
            }) : await service.applyEdit(ctx, {
              ...target,
              command
            });
            return new UpdatePrCodeTourResult({
              result: {
                case: "success",
                value: new UpdatePrCodeTourSuccess(outcome)
              }
            });
          }, result => createUpdatePrCodeTourToolCall(new UpdatePrCodeTourToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources88(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        return createStringResult(resultToString5(result));
      };
      return createZodAgentTool("UPDATE_PR_CODE_TOUR", {
        name: "UpdatePrCodeTour",
        descriptionGenerator: props => buildUpdatePrCodeTourDescription(props.allTools),
        parameters: parametersSchema18,
        execute: withSafeParsedArgs(parametersSchema18, execute, createUpdatePrCodeTourToolCall(new UpdatePrCodeTourToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createUpdatePrCodeTourToolCall(new UpdatePrCodeTourToolCall({
            result: new UpdatePrCodeTourResult({
              result: {
                case: "error",
                value: new UpdatePrCodeTourError({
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
function createGetPrCodeTourToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "getOriginPrCodeTourToolCall",
      value: toolCall
    }
  });
}
function createErrorResult2(error3) {
  return new GetPrCodeTourResult({
    result: {
      case: "error",
      value: new GetPrCodeTourError({
        error: error3
      })
    }
  });
}
function trimToUndefined3(value) {
  const trimmed = value?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : void 0;
}
function formatMetadata(revision) {
  return [`revision_id=${revision.revisionId}`, `head_sha=${revision.headSha.length > 0 ? revision.headSha : "unknown"}`, `is_current_head=${revision.isCurrent}`, `source=${revision.source}`, ...(revision.editedByBcId.length > 0 ? [`edited_by_agent=${revision.editedByBcId}`] : []), `updated_at_ms=${revision.updatedAtMs}`, ...(revision.prUrl.length > 0 ? [`pr=${revision.prUrl}`] : [])].join(" ");
}
function formatOutline(sections, updateToolName) {
  if (sections.length === 0) {
    return void 0;
  }
  const headingNote = updateToolName === void 0 ? "" : ` (each quoted heading is a valid ${updateToolName} heading)`;
  return [`sections${headingNote}:`, ...sections.map(section => `- ${formatPrCodeTourSectionSummary(section)}`)].join("\n");
}
function resultToString6({
  result,
  sectionMarkdown,
  updateToolName
}) {
  switch (result.result.case) {
    case "success":
      {
        const revision = result.result.value.revisions[0];
        if (revision === void 0) {
          return "This pull request has no code tour yet for that version. Tell the reviewer so; do not compose a tour from the diff in its place.";
        }
        const sections = breakDownPrCodeTourSections(revision.markdown);
        return [formatMetadata(revision), formatOutline(sections, updateToolName), sectionMarkdown !== void 0 ? `section ${JSON.stringify(result.result.value.sectionId)}:

${sectionMarkdown}` : revision.markdown].filter(part => part !== void 0).join("\n\n");
      }
    case "error":
      return `Error reading PR code tour: ${result.result.value.error}`;
    case void 0:
      return "Unknown PR code tour read result";
    default:
      {
        const _exhaustive = result.result;
        throw new Error(`Unhandled result case: ${String(_exhaustive)}`);
      }
  }
}
function buildGetPrCodeTourDescription(allTools) {
  const updateToolName = allTools["UPDATE_PR_CODE_TOUR"]?.name;
  const sectionOutline = updateToolName === void 0 ? "an outline of its sections" : `an outline of its sections (each heading is a valid ${updateToolName} target)`;
  return `Read the code tour shown on this pull request's page. Returns the tour's revision id, head SHA and source, ${sectionOutline}, and the full markdown, or just one section when sectionId is set. When the reviewer asks about the tour or 'this section', pass the ids from <pr_code_tour_view>. This is the only way to see the tour the reviewer is reading: read it here rather than rebuilding a tour from the diff. Section media kinds: image and recording render inline for readers.`;
}
var __addDisposableResource89, __disposeResources89, parametersSchema19, createGetPrCodeTourTool;
var init_get_pr_code_tour = __esm({
  "../agent/dist/tools/core/get-pr-code-tour.js"() {
    "use strict";

    init_dist17();
    init_dist2();
    init_pr_code_tour_edit();
    init_dist();
    init_agent_pb();
    init_get_pr_code_tour_tool_pb();
    init_zod();
    init_common4();
    init_update_pr_code_tour();
    __addDisposableResource89 = function (env, value, async) {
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
    __disposeResources89 = (function (SuppressedError2) {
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
    parametersSchema19 = external_exports.object({
      sectionId: external_exports.string().optional().describe("Section to read in full: the 'Visible tour section id' from <pr_code_tour_view>, or a section heading. The other sections come back as a one-line outline."),
      headSha: external_exports.string().optional().describe("PR version to read, such as the 'Tour head SHA' from <pr_code_tour_view>. Defaults to the pull request's current head."),
      revisionId: external_exports.string().optional().describe("Revision id from <pr_code_tour_view> or an earlier read of this tour. The read fails if the tour has changed since."),
      prUrl: external_exports.string().optional().describe("Pull request whose tour to read, when this agent has more than one.")
    });
    createGetPrCodeTourTool = service => {
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource89(env_1, createSpan(parentCtx.withName("getPrCodeTourExecute")), false);
          const revisionId = trimToUndefined3(rawArgs.revisionId);
          const sectionId = trimToUndefined3(rawArgs.sectionId);
          const headSha = trimToUndefined3(rawArgs.headSha);
          const prUrl = trimToUndefined3(rawArgs.prUrl);
          const args = new GetPrCodeTourArgs({
            toolCallId: meta.toolCallId,
            revisionId,
            sectionId,
            headSha,
            prUrl
          });
          const baseToolCall = new GetPrCodeTourToolCall({
            args,
            result: void 0
          });
          return interactionHandler.executeToolCall(spanCtxt.ctx, createGetPrCodeTourToolCall(baseToolCall), meta.toolCallId, async ctx => {
            let tour;
            try {
              tour = await service.readTour(ctx, {
                toolCallId: meta.toolCallId,
                ...(prUrl !== void 0 ? {
                  prUrl
                } : {}),
                ...(headSha !== void 0 ? {
                  headSha
                } : {})
              });
            } catch (error3) {
              if (error3 instanceof PrCodeTourReadsUnavailableError) {
                return createErrorResult2(error3.message);
              }
              throw error3;
            }
            if (tour === void 0) {
              return new GetPrCodeTourResult({
                result: {
                  case: "success",
                  value: new GetPrCodeTourSuccess({
                    revisions: []
                  })
                }
              });
            }
            if (revisionId !== void 0 && revisionId !== tour.revisionId) {
              return createErrorResult2(`The tour changed after revision ${revisionId}; the PR page now shows revision ${tour.revisionId}. Read it again without revisionId.`);
            }
            let resolvedSectionId;
            if (sectionId !== void 0) {
              const readHeading = resolveTourSectionReadHeading({
                source: tour.markdown,
                selector: sectionId
              });
              if (readHeading === void 0) {
                return createErrorResult2(`No tour section matches ${JSON.stringify(sectionId)}. Read the tour without sectionId to see its sections.`);
              }
              resolvedSectionId = readHeading;
            }
            return new GetPrCodeTourResult({
              result: {
                case: "success",
                value: new GetPrCodeTourSuccess({
                  revisions: [new PrCodeTourRevisionSnapshot(tour)],
                  ...(resolvedSectionId !== void 0 ? {
                    sectionId: resolvedSectionId
                  } : {})
                })
              }
            });
          }, result => createGetPrCodeTourToolCall(new GetPrCodeTourToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources89(env_1);
        }
      };
      const render2 = async (_ctx, result, props) => {
        const sectionHeading = result.result.case === "success" ? result.result.value.sectionId : void 0;
        const sectionMarkdown = sectionHeading === void 0 || result.result.case !== "success" ? void 0 : readTourSection({
          source: result.result.value.revisions[0]?.markdown ?? "",
          heading: sectionHeading
        });
        return createStringResult(resultToString6({
          result,
          sectionMarkdown,
          updateToolName: props.allTools["UPDATE_PR_CODE_TOUR"]?.name
        }));
      };
      return createZodAgentTool("GET_PR_CODE_TOUR", {
        name: "GetPrCodeTour",
        descriptionGenerator: props => buildGetPrCodeTourDescription(props.allTools),
        parameters: parametersSchema19,
        execute: withSafeParsedArgs(parametersSchema19, execute, createGetPrCodeTourToolCall(new GetPrCodeTourToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createGetPrCodeTourToolCall(new GetPrCodeTourToolCall({
            result: createErrorResult2(errorMessage4)
          }));
        }
      });
    };
  }
});
function isEmptyPatternExecutorError(errorMessage4) {
  return errorMessage4.toLowerCase().includes("received an empty pattern");
}
function hasUnexpectedEnvironmentOsError(errorMessage4) {
  const matches = errorMessage4.matchAll(/\(os error (\d+)\)/gi);
  for (const match2 of matches) {
    const code = Number.parseInt(match2[1], 10);
    if (UNEXPECTED_ENVIRONMENT_OS_ERROR_CODES.has(code)) {
      return true;
    }
  }
  return false;
}
function classifyRipgrepError(errorMessage4, {
  pattern
} = {}) {
  const lower = errorMessage4.toLowerCase();
  if (lower.includes("timed out")) {
    return new CustomToolCallError(ToolErrorClassification.TIMEOUT, {
      clientVisibleErrorMessage: errorMessage4,
      modelVisibleErrorMessage: errorMessage4,
      error: errorMessage4
    });
  }
  if (lower.includes("is not allowed in a regex") || isEmptyPatternExecutorError(errorMessage4)) {
    return new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
      clientVisibleErrorMessage: errorMessage4,
      modelVisibleErrorMessage: errorMessage4,
      error: errorMessage4
    });
  }
  if (lower.includes("regex parse error")) {
    return new ToolCallUnexpectedEnvironmentError(describeRegexParseError({
      errorMessage: errorMessage4,
      pattern
    }));
  }
  if (lower.includes("path does not exist") || lower.includes("unrecognized file type") || lower.includes("error parsing glob") || lower.includes("filtered out by .cursorignore") || lower.includes("ripgrep path not configured") || lower.includes("unavailable in api compatibility mode") || hasUnexpectedEnvironmentOsError(errorMessage4) || errorMessage4 === WORKTREE_GUARD_ERROR) {
    return new ToolCallUnexpectedEnvironmentError(errorMessage4);
  }
  return new Error(errorMessage4);
}
function describeRegexParseError({
  errorMessage: errorMessage4,
  pattern
}) {
  const reason = /^error: (.+)$/m.exec(errorMessage4)?.[1];
  if (pattern === void 0 || reason === void 0) {
    return errorMessage4;
  }
  const message = `rg: regex parse error: invalid regex "${pattern}": ${reason}.`;
  if (!/unclosed|unopened|repetition operator missing expression/.test(reason)) {
    return message;
  }
  return `${message} Escape special characters such as ( [ { with a backslash to match them literally.`;
}
var UNEXPECTED_ENVIRONMENT_OS_ERROR_CODES;
var init_ripgrep_error_classification = __esm({
  "../agent/dist/tools/core/ripgrep-error-classification.js"() {
    "use strict";

    init_dist3();
    init_common4();
    init_core2();
    UNEXPECTED_ENVIRONMENT_OS_ERROR_CODES = new Set([1, 2, 3, 5, 13, 32, 33]);
  }
});
function createGlobToolCall(globTool) {
  return new ToolCall({
    tool: {
      case: "globToolCall",
      value: globTool
    }
  });
}
function getParametersSchema3(version4) {
  switch (version4) {
    case "dsv3-1018":
      return parametersSchemaDsv32;
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return parametersSchemaLatest2;
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function normalizeGlob(glob) {
  let result = glob.replace(/\\/g, "/");
  if (result.startsWith("/")) {
    result = result.substring(1);
  }
  if (result.endsWith("/")) {
    result = result.substring(0, result.length - 1);
  }
  if (!result.startsWith("**/")) {
    result = `**/${result}`;
  }
  return result;
}
function truncationNotice(totalFiles, ripgrepTruncated) {
  const count2 = `${totalFiles} file${totalFiles === 1 ? "" : "s"}`;
  const total = totalFiles > 0 ? ` ${ripgrepTruncated ? `At least ${count2}` : count2} in total.` : "";
  return `[Results truncated.${total} Narrow the search with a more specific target_directory or glob_pattern.]
`;
}