function toWatchSessionsEvent(event) {
  switch (event.event.case) {
    case "snapshot":
      return new WatchAgentHostSessionsEvent({
        event: {
          case: "snapshot",
          value: new AgentHostSessionsSnapshot({
            sessions: event.event.value.sessions.map(toProtoSession)
          })
        }
      });
    case "added":
      return new WatchAgentHostSessionsEvent({
        event: {
          case: "added",
          value: new AgentHostSessionAdded({
            session: toProtoSession(event.event.value.session)
          })
        }
      });
    case "updated":
      return new WatchAgentHostSessionsEvent({
        event: {
          case: "updated",
          value: new AgentHostSessionUpdated({
            session: toProtoSession(event.event.value.session)
          })
        }
      });
    case "deleted":
      return new WatchAgentHostSessionsEvent({
        event: {
          case: "deleted",
          value: new AgentHostSessionDeleted({
            sessionId: event.event.value.sessionId
          })
        }
      });
  }
}
function toWatchInteractionsEvent(event) {
  const interactions = event.event.value.interactions.map(interaction => new AgentHostPendingInteraction(interaction));
  if (event.event.case === "snapshot") {
    return new WatchAgentHostSessionInteractionsEvent({
      event: {
        case: "snapshot",
        value: new AgentHostSessionInteractionsSnapshot({
          interactions
        })
      }
    });
  }
  return new WatchAgentHostSessionInteractionsEvent({
    event: {
      case: "state",
      value: new AgentHostSessionInteractionsState({
        interactions
      })
    }
  });
}
function toWatchBackgroundWorkEvent(event) {
  const work = event.event.value.work.map(toProtoBackgroundWork);
  if (event.event.case === "snapshot") {
    return new WatchAgentHostSessionBackgroundWorkEvent({
      event: {
        case: "snapshot",
        value: new AgentHostSessionBackgroundWorkSnapshot({
          work
        })
      }
    });
  }
  return new WatchAgentHostSessionBackgroundWorkEvent({
    event: {
      case: "state",
      value: new AgentHostSessionBackgroundWorkState({
        work
      })
    }
  });
}
function toWatchTurnLifecycleEvent(event) {
  return new WatchAgentHostSessionTurnLifecycleEvent({
    event: event.event
  });
}
function toWatchTurnsEvent(event) {
  return new WatchAgentHostTurnsEvent({
    event: event.event
  });
}
function toSessionEvent(event) {
  const init = {
    eventId: event.eventId,
    event: toSessionEventPayload(event)
  };
  return event.event.case === "conversationState" ? new CheckpointSessionEvent(init) : new AgentHostSessionEvent(init);
}
function toSessionEventPayload(event) {
  switch (event.event.case) {
    case "interactionUpdate":
      return {
        case: "interactionUpdate",
        value: event.event.value
      };
    case "conversationState":
      return {
        case: "conversationState",
        value: event.event.value
      };
    case "turnStarted":
      return {
        case: "turnStarted",
        value: new AgentHostTurnStarted(event.event.value)
      };
    case "turnAwaitingInput":
      return {
        case: "turnAwaitingInput",
        value: new AgentHostTurnAwaitingInput(event.event.value)
      };
    case "turnSettled":
      return {
        case: "turnSettled",
        value: toTurnSettled(event.event.value)
      };
    case "interactionResolved":
      return {
        case: "interactionResolved",
        value: toInteractionResolved(event.event.value)
      };
    case "subagentStarted":
      return {
        case: "subagentStarted",
        value: new AgentHostSubagentStarted(event.event.value)
      };
    case "backgroundTaskCompleted":
      return {
        case: "backgroundTaskCompleted",
        value: new AgentHostBackgroundTaskCompleted({
          completion: event.event.value.completion
        })
      };
    case "turnInteractionsSuperseded":
      return {
        case: "turnInteractionsSuperseded",
        value: new AgentHostTurnInteractionsSuperseded(event.event.value)
      };
  }
}
function toTurnSettled(value) {
  return new AgentHostTurnSettled({
    turnId: value.turnId,
    outcome: value.outcome,
    detail: value.detail,
    interruptedBy: value.interruptedBy,
    stopReason: value.stopReason,
    error: value.error === void 0 ? void 0 : new AgentHostTurnError(value.error)
  });
}
function toInteractionResolved(value) {
  switch (value.resolution.case) {
    case "responded":
      return new AgentHostInteractionResolved({
        turnId: value.turnId,
        interactionId: value.interactionId,
        resolution: {
          case: "responded",
          value: value.resolution.value
        }
      });
    case "cancelled":
      return new AgentHostInteractionResolved({
        turnId: value.turnId,
        interactionId: value.interactionId,
        resolution: {
          case: "cancelled",
          value: new AgentHostInteractionCancelled(value.resolution.value)
        }
      });
    case "failed":
      return new AgentHostInteractionResolved({
        turnId: value.turnId,
        interactionId: value.interactionId,
        resolution: {
          case: "failed",
          value: new AgentHostInteractionFailed(value.resolution.value)
        }
      });
    case "execApproval":
    case "mcpElicitation":
      return new AgentHostInteractionResolved({
        turnId: value.turnId,
        interactionId: value.interactionId,
        resolution: value.resolution
      });
    case void 0:
      return new AgentHostInteractionResolved({
        turnId: value.turnId,
        interactionId: value.interactionId,
        resolution: {
          case: void 0
        }
      });
  }
}
function toProtoSession(session) {
  return new AgentHostSession({
    sessionId: session.sessionId,
    status: session.status,
    lastEventId: session.lastEventId,
    forkedFromSessionId: session.forkedFromSessionId,
    title: session.title,
    parent: session.parent === void 0 ? void 0 : new SessionParent(session.parent),
    updatedAt: session.updatedAt,
    modelId: session.modelId,
    requestedModel: session.requestedModel,
    runningTurnId: session.runningTurnId,
    queuedTurnIds: session.queuedTurnIds,
    workspace: session.workspace === void 0 ? void 0 : toProtoWorkspace(session.workspace)
  });
}
function toSurfaceChannelEvent(event) {
  if (event.case === "heartbeat") {
    return new AgentHostSurfaceChannelEvent({
      event: {
        case: "heartbeat",
        value: new AgentHostSurfaceChannelHeartbeat({
          epochMs: event.heartbeat.epochMs
        })
      }
    });
  }
  if (event.case === "auth_refresh") {
    return new AgentHostSurfaceChannelEvent({
      event: {
        case: "authRefresh",
        value: new AgentHostSurfaceAuthRefreshRequest({
          reason: event.authRefresh.reason
        })
      }
    });
  }
  return new AgentHostSurfaceChannelEvent({
    event: {
      case: "invocation",
      value: new AgentHostSurfaceCallbackInvocation({
        callbackId: event.invocation.callbackId,
        sessionId: event.invocation.sessionId,
        ...(event.invocation.rootSessionId === void 0 || event.invocation.rootSessionId.length === 0 ? {} : {
          rootSessionId: event.invocation.rootSessionId
        }),
        targetClientInstanceId: event.invocation.targetClientInstanceId,
        kind: toSurfaceInvocationKind(event.invocation)
      })
    }
  });
}
function toSurfaceInvocationKind(invocation) {
  switch (invocation.kind) {
    case "permissions_pull":
      return {
        case: "permissionsPull",
        value: new AgentHostSurfacePermissionsPullRequest()
      };
    case "conversation_search":
      return {
        case: "conversationSearch",
        value: invocation.conversationSearch ?? new AgentHostSurfaceConversationSearchRequest()
      };
    case "file_change_notify":
      return {
        case: "fileChangeNotify",
        value: invocation.fileChangeNotify ?? new AgentHostSurfaceFileChangeNotify()
      };
    case "hook":
      return {
        case: "hook",
        value: invocation.hook ?? new AgentHostSurfaceHookRequest()
      };
    case "git":
      return {
        case: "git",
        value: invocation.git ?? new AgentHostSurfaceGitRequest()
      };
    case "canvas":
      return {
        case: "canvas",
        value: invocation.canvas ?? new AgentHostSurfaceCanvasRequest()
      };
    case "agent_host_plugins":
      return {
        case: "agentHostPlugins",
        value: invocation.agentHostPlugins ?? new AgentHostSurfacePluginsRequest()
      };
    case "agent_host_agent_store":
      return {
        case: "agentHostAgentStore",
        value: invocation.agentHostAgentStore ?? new AgentHostSurfaceAgentStoreRequest()
      };
    case "mcp_writer":
      return {
        case: "mcpWriter",
        value: invocation.mcpWriter ?? new AgentHostSurfaceMcpWriterRequest()
      };
    case "cloud_subagent":
      return {
        case: "cloudSubagent",
        value: invocation.cloudSubagent ?? new AgentHostSurfaceCloudSubagentRequest()
      };
    case "saved_model_parameters":
      return {
        case: "savedModelParameters",
        value: invocation.savedModelParameters ?? new AgentHostSurfaceSavedModelParametersRequest()
      };
    case "required_global_commands":
      return {
        case: "requiredGlobalCommands",
        value: invocation.requiredGlobalCommands ?? new AgentHostSurfaceRequiredGlobalCommandsRequest()
      };
    case "find_subagent":
      return {
        case: "findSubagent",
        value: new AgentHostSurfaceFindSubagentRequest()
      };
    case "request_context":
      return {
        case: "requestContext",
        value: invocation.requestContext ?? new AgentHostSurfaceRequestContextRequest()
      };
    default:
      {
        const exhaustive = invocation.kind;
        return exhaustive;
      }
  }
}
function toReadFileResponse(response) {
  const fields = {
    totalBytes: response.totalBytes,
    mtimeMs: response.mtimeMs
  };
  switch (response.result.case) {
    case "chunk":
      {
        const chunk = response.result.value;
        return new ReadAgentHostFileResponse({
          ...fields,
          result: {
            case: "chunk",
            value: new AgentHostFileChunk({
              offset: chunk.offset,
              data: chunk.data
            })
          }
        });
      }
    case "notModified":
      return new ReadAgentHostFileResponse({
        ...fields,
        result: {
          case: "notModified",
          value: new AgentHostFileNotModified()
        }
      });
    case "tooLarge":
      return new ReadAgentHostFileResponse({
        ...fields,
        result: {
          case: "tooLarge",
          value: new AgentHostFileTooLarge({
            maxBytes: response.result.value.maxBytes
          })
        }
      });
  }
}
function toWatchShellOutputEvent(event) {
  if (event.type === "snapshot") {
    return new WatchAgentHostSessionShellOutputEvent({
      event: {
        case: "snapshot",
        value: new AgentHostShellOutputSnapshot({
          shellId: event.snapshot.shellId,
          command: event.snapshot.command,
          cwd: event.snapshot.cwd,
          state: toProtoShellLifecycleState(event.snapshot.state),
          bufferedOutput: new Uint8Array(event.snapshot.bufferedOutput),
          nextOutputOffset: event.snapshot.nextOutputOffset,
          adopted: event.snapshot.adopted,
          ...(event.snapshot.toolCallId === void 0 ? {} : {
            toolCallId: event.snapshot.toolCallId
          }),
          ...(event.snapshot.title === void 0 ? {} : {
            title: event.snapshot.title
          })
        })
      }
    });
  }
  if (event.type === "chunk") {
    return new WatchAgentHostSessionShellOutputEvent({
      event: {
        case: "output",
        value: new AgentHostShellOutputChunk({
          shellId: event.chunk.shellId,
          outputOffset: event.chunk.outputOffset,
          isBackpressured: event.chunk.isBackpressured,
          stream: event.chunk.stream === "stdout" ? {
            case: "stdout",
            value: new Uint8Array(event.chunk.data)
          } : {
            case: "stderr",
            value: new Uint8Array(event.chunk.data)
          }
        })
      }
    });
  }
  return new WatchAgentHostSessionShellOutputEvent({
    event: {
      case: "lifecycle",
      value: new AgentHostShellLifecycle({
        shellId: event.lifecycle.shellId,
        state: toProtoShellLifecycleState(event.lifecycle.state),
        ...(event.lifecycle.exitCode === void 0 ? {} : {
          exitCode: event.lifecycle.exitCode
        }),
        ...(event.lifecycle.abortReason === void 0 ? {} : {
          abortReason: event.lifecycle.abortReason
        })
      })
    }
  });
}
function toWriteShellInputResponse(result) {
  return new WriteAgentHostSessionShellInputResponse({
    bytesAccepted: result.bytesAccepted
  });
}
function toProtoShellLifecycleState(state) {
  switch (state) {
    case "starting":
      return AgentHostShellLifecycleState.STARTING;
    case "running":
      return AgentHostShellLifecycleState.RUNNING;
    case "exited":
      return AgentHostShellLifecycleState.EXITED;
    case "aborted":
      return AgentHostShellLifecycleState.ABORTED;
    default:
      return AgentHostShellLifecycleState.UNSPECIFIED;
  }
}
function toProtoBackgroundWork(work) {
  return new AgentHostBackgroundWork({
    id: work.id,
    kind: work.kind,
    state: work.state,
    ownerId: work.ownerId,
    hasAbort: work.hasAbort,
    metadata: work.metadata
  });
}
var checkpointFieldNo, CheckpointSessionEvent;
var init_map_response = __esm({
  "src/map-response.ts"() {
    "use strict";

    init_storage();
    init_agent_host_pb();
    init_agent_host_surface_pb();
    init_esm2();
    checkpointFieldNo = AgentHostSessionEvent.fields.findJsonName("conversationState")?.no;
    CheckpointSessionEvent = class extends AgentHostSessionEvent {
      toBinary(options2) {
        if (checkpointFieldNo === void 0 || this.event.case !== "conversationState" || this.keepalive !== void 0 || options2?.writeUnknownFields === false) {
          return super.toBinary(options2);
        }
        const envelope = new AgentHostSessionEvent({
          eventId: this.eventId
        }).toBinary(options2);
        return new BinaryWriter().raw(envelope).tag(checkpointFieldNo, WireType.LengthDelimited).bytes(cachedCheckpointBytes(this.event.value)).finish();
      }
    };
  }
});
function isModelBlockedByZdrConsent(model) {
  return model.requiresDataRetention === true && model.reasonForZdrConsentBlock !== void 0;
}
var CloudAgentEffortMode2;
var init_process_available_models = __esm({
  "../model-selection/dist/catalog/process-available-models.js"() {
    "use strict";

    (function (CloudAgentEffortMode3) {
      CloudAgentEffortMode3[CloudAgentEffortMode3["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentEffortMode3[CloudAgentEffortMode3["STANDARD"] = 1] = "STANDARD";
      CloudAgentEffortMode3[CloudAgentEffortMode3["GRIND"] = 2] = "GRIND";
    })(CloudAgentEffortMode2 || (CloudAgentEffortMode2 = {}));
  }
});
var init_types17 = __esm({
  "../model-selection/dist/catalog/types.js"() {
    "use strict";
  }
});
function getParamKind(def) {
  if (def.parameterType?.booleanParameter) return "boolean";
  if (def.parameterType?.enumParameter) return "enum";
  return void 0;
}
function getParamValues(def) {
  let values;
  if (def.parameterType?.enumParameter) {
    values = def.parameterType.enumParameter.values;
  } else if (def.parameterType?.booleanParameter) {
    values = def.parameterType.booleanParameter.values ?? BOOLEAN_DEFAULT_VALUES;
  } else {
    return [];
  }
  return values.some(v2 => v2.blockedByAdminAllowlist === true) ? values.filter(v2 => v2.blockedByAdminAllowlist !== true) : values;
}
function paramsMatchVariantExactly(variant, params) {
  return variant.parameterValues.length === params.length && variant.parameterValues.every(pv => params.find(p2 => p2.id === pv.id)?.value === pv.value);
}
function isValueAllowed(def, value) {
  return getParamValues(def).some(v2 => v2.value === value);
}
function firstAllowedValue(def) {
  return getParamValues(def)[0]?.value;
}
function countMatchingParams(variant, params) {
  return variant.parameterValues.filter(pv => params.some(p2 => p2.id === pv.id && p2.value === pv.value)).length;
}
var BOOLEAN_DEFAULT_VALUES;
var init_param_matching = __esm({
  "../model-selection/dist/internal/param-matching.js"() {
    "use strict";

    BOOLEAN_DEFAULT_VALUES = [{
      value: "false"
    }, {
      value: "true"
    }];
  }
});
var SPEED_PARAM_ID, FAST_PARAM_ID, SPEED_DEFAULT_VALUE, SPEED_FAST_VALUE, isServingTierParamId, isFastServingTierValue, isKnownLeftoverServingTierValue, catalogServingTierKind, variantAuthoredServingTierIds, remapIncomingServingTierParams;
var init_serving_tier = __esm({
  "../model-selection/dist/internal/serving-tier.js"() {
    "use strict";

    SPEED_PARAM_ID = "speed";
    FAST_PARAM_ID = "fast";
    SPEED_DEFAULT_VALUE = "default";
    SPEED_FAST_VALUE = "fast";
    isServingTierParamId = id => id === SPEED_PARAM_ID || id === FAST_PARAM_ID;
    isFastServingTierValue = parameter => parameter.id === SPEED_PARAM_ID ? parameter.value === SPEED_FAST_VALUE : parameter.id === FAST_PARAM_ID && (parameter.value === "true" || parameter.value === SPEED_FAST_VALUE);
    isKnownLeftoverServingTierValue = parameter => parameter.id === SPEED_PARAM_ID ? parameter.value === SPEED_DEFAULT_VALUE || parameter.value === SPEED_FAST_VALUE : parameter.id === FAST_PARAM_ID && (parameter.value === "true" || parameter.value === "false" || parameter.value === SPEED_FAST_VALUE);
    catalogServingTierKind = model => {
      const variantIds = new Set();
      for (const variant of model.variants) {
        for (const parameter of variant.parameterValues) {
          variantIds.add(parameter.id);
        }
      }
      if (variantIds.has(FAST_PARAM_ID)) {
        return FAST_PARAM_ID;
      }
      if (variantIds.has(SPEED_PARAM_ID)) {
        return SPEED_PARAM_ID;
      }
      const definitionIds = new Set(model.parameterDefinitions.map(definition => definition.id));
      if (definitionIds.has(FAST_PARAM_ID)) {
        return FAST_PARAM_ID;
      }
      if (definitionIds.has(SPEED_PARAM_ID)) {
        return SPEED_PARAM_ID;
      }
      return void 0;
    };
    variantAuthoredServingTierIds = model => {
      const ids = new Set();
      for (const variant of model.variants) {
        for (const parameter of variant.parameterValues) {
          if (isServingTierParamId(parameter.id)) {
            ids.add(parameter.id);
          }
        }
      }
      return ids;
    };
    remapIncomingServingTierParams = (model, parameters2) => {
      const kind = catalogServingTierKind(model);
      const storedFast = parameters2.find(parameter => parameter.id === FAST_PARAM_ID);
      const storedSpeed = parameters2.find(parameter => parameter.id === SPEED_PARAM_ID);
      const stored = storedFast ?? storedSpeed;
      if (kind === void 0 || stored === void 0) {
        return parameters2.map(parameter => ({
          id: parameter.id,
          value: parameter.value
        }));
      }
      const isFast = isFastServingTierValue(stored);
      return [...parameters2.filter(parameter => !isServingTierParamId(parameter.id)).map(parameter => ({
        id: parameter.id,
        value: parameter.value
      })), kind === SPEED_PARAM_ID ? {
        id: SPEED_PARAM_ID,
        value: isFast ? SPEED_FAST_VALUE : SPEED_DEFAULT_VALUE
      } : {
        id: FAST_PARAM_ID,
        value: isFast ? "true" : "false"
      }];
    };
  }
});
function getDefaultVariant(model, options2) {
  const {
    variants
  } = model;
  if (variants.length === 0) return void 0;
  const wantMax = options2?.maxMode === true;
  const matchesMode = v2 => wantMax ? v2.isMaxMode === true : v2.isMaxMode !== true;
  const primaryDefault = v2 => wantMax ? v2.isDefaultMaxConfig === true : v2.isDefaultNonMaxConfig === true;
  const pick2 = variants.find(primaryDefault) ?? variants.find(matchesMode) ?? variants[0];
  return pick2;
}
var init_get_default_variant = __esm({
  "../model-selection/dist/core/get-default-variant.js"() {
    "use strict";
  }
});
function findModelVariant(models, name17, params) {
  const model = models.find(m2 => m2.name === name17);
  const variant = model?.variants.find(v2 => paramsMatchVariantExactly(v2, params));
  return model && variant ? {
    model,
    variant
  } : void 0;
}
function findModelVariantLenient(models, name17, params, options2) {
  const model = models.find(m2 => m2.name === name17);
  if (!model) return void 0;
  const remappedParams = remapIncomingServingTierParams(model, params);
  const catalogKind = catalogServingTierKind(model);
  const authoredServingTierIds = variantAuthoredServingTierIds(model);
  const modeDefault = getDefaultVariant(model, {
    maxMode: options2?.maxMode
  });
  const defaultById = new Map((modeDefault?.parameterValues ?? []).map(pv => [pv.id, pv.value]));
  const defsById = new Map(model.parameterDefinitions.map(d => [d.id, d]));
  const healed = [];
  const seen = new Set();
  const extraParams = [];
  const healedParams = [];
  const missingParams = [];
  for (const p2 of remappedParams) {
    const def = defsById.get(p2.id);
    if (!def) {
      if (catalogKind !== void 0 && p2.id === catalogKind) {
        healed.push({
          id: p2.id,
          value: p2.value
        });
        seen.add(p2.id);
        continue;
      }
      if (options2?.forbidExtraParams) return void 0;
      extraParams.push(p2.id);
      continue;
    }
    if (isValueAllowed(def, p2.value) || isKnownLeftoverServingTierValue(p2) && getParamKind(def) === void 0) {
      healed.push({
        id: p2.id,
        value: p2.value
      });
      seen.add(p2.id);
      continue;
    }
    if (options2?.disableParameterHealing) return void 0;
    const heal = defaultById.get(p2.id) ?? firstAllowedValue(def);
    if (heal === void 0) continue;
    healed.push({
      id: p2.id,
      value: heal
    });
    healedParams.push(p2.id);
    seen.add(p2.id);
  }
  const compatibleVariants = model.variants.filter(variant => healed.every(p2 => variant.parameterValues.some(pv => pv.id === p2.id && pv.value === p2.value)));
  const modeDefaultParams = modeDefault?.parameterValues ?? [];
  const missingValueSource = compatibleVariants.length > 0 ? compatibleVariants.reduce((best, candidate) => {
    const candidateScore = countMatchingParams(candidate, modeDefaultParams);
    const bestScore = countMatchingParams(best, modeDefaultParams);
    return candidateScore > bestScore || candidateScore === bestScore && candidate === modeDefault ? candidate : best;
  }) : modeDefault;
  const missingValuesById = new Map((missingValueSource?.parameterValues ?? []).map(pv => [pv.id, pv.value]));
  for (const def of model.parameterDefinitions) {
    if (seen.has(def.id)) continue;
    if (isServingTierParamId(def.id) && !authoredServingTierIds.has(def.id)) {
      continue;
    }
    if (options2?.forbidMissingParams) return void 0;
    const fill = missingValuesById.get(def.id) ?? firstAllowedValue(def);
    if (fill !== void 0) {
      healed.push({
        id: def.id,
        value: fill
      });
      missingParams.push(def.id);
    }
  }
  const exact = model.variants.find(v2 => paramsMatchVariantExactly(v2, healed));
  if (exact) {
    return {
      model,
      variant: exact,
      explanation: buildExplanation({
        extraParams,
        healedParams,
        missingParams,
        variantChangedParams: []
      })
    };
  }
  if (!modeDefault) return void 0;
  const variantChangedParams = [];
  const healedById = new Map(healed.map(p2 => [p2.id, p2.value]));
  const alreadyAdjusted = new Set([...healedParams, ...missingParams]);
  for (const pv of modeDefault.parameterValues) {
    if (alreadyAdjusted.has(pv.id)) continue;
    const healedValue = healedById.get(pv.id);
    if (healedValue !== void 0 && healedValue !== pv.value) {
      variantChangedParams.push(pv.id);
    }
  }
  return {
    model,
    variant: modeDefault,
    explanation: buildExplanation({
      extraParams,
      healedParams,
      missingParams,
      variantChangedParams
    })
  };
}
function buildExplanation({
  extraParams,
  healedParams,
  missingParams,
  variantChangedParams
}) {
  if (extraParams.length === 0 && healedParams.length === 0 && missingParams.length === 0 && variantChangedParams.length === 0) {
    return void 0;
  }
  return {
    ...(extraParams.length > 0 ? {
      extraParams
    } : void 0),
    ...(healedParams.length > 0 ? {
      healedParams
    } : void 0),
    ...(missingParams.length > 0 ? {
      missingParams
    } : void 0),
    ...(variantChangedParams.length > 0 ? {
      variantChangedParams
    } : void 0)
  };
}
var init_find_model_variant = __esm({
  "../model-selection/dist/core/find-model-variant.js"() {
    "use strict";

    init_param_matching();
    init_serving_tier();
    init_get_default_variant();
  }
});
function requiresMaxMode(model, variant) {
  return model.supportsNonMaxMode === false || variant?.isMaxMode === true;
}
var init_mode = __esm({
  "../model-selection/dist/helpers/mode.js"() {
    "use strict";
  }
});
var init_cloud_max_mode = __esm({
  "../model-selection/dist/helpers/cloud-max-mode.js"() {
    "use strict";

    init_find_model_variant();
    init_mode();
  }
});
var init_hook_model_name = __esm({
  "../model-selection/dist/helpers/hook-model-name.js"() {
    "use strict";

    init_find_model_variant();
  }
});
var init_model_id_params_string = __esm({
  "../model-selection/dist/helpers/model-id-params-string.js"() {
    "use strict";
  }
});
var init_model_name_selection = __esm({
  "../model-selection/dist/helpers/model-name-selection.js"() {
    "use strict";

    init_get_default_variant();
  }
});
var init_params = __esm({
  "../model-selection/dist/helpers/params.js"() {
    "use strict";

    init_find_model_variant();
    init_param_matching();
  }
});
function mergeParam(params, change) {
  const idx = params.findIndex(p2 => p2.id === change.id);
  if (idx < 0) return [...params, change];
  const next = params.slice();
  next[idx] = change;
  return next;
}
function buildResult(model, variant) {
  return {
    model,
    variant,
    parameters: variant.parameterValues,
    requiresMaxMode: requiresMaxMode(model, variant)
  };
}
function solveParameterChange(model, currentParams, change, options2) {
  if (model.variants.length === 0) return void 0;
  const merged = mergeParam(currentParams, change);
  const exact = model.variants.find(v2 => paramsMatchVariantExactly(v2, merged));
  if (exact) return buildResult(model, exact);
  const candidates = model.variants.filter(v2 => v2.parameterValues.some(pv => pv.id === change.id && pv.value === change.value));
  if (candidates.length > 0) {
    const tiebreakParams = getDefaultVariant(model, {
      maxMode: options2?.currentMaxMode
    })?.parameterValues ?? [];
    const best = candidates.map(v2 => ({
      v: v2,
      score: countMatchingParams(v2, merged),
      tie: countMatchingParams(v2, tiebreakParams)
    })).reduce((a, b2) => b2.score > a.score || b2.score === a.score && b2.tie > a.tie ? b2 : a);
    return buildResult(model, best.v);
  }
  const fallback3 = getDefaultVariant(model, {
    maxMode: options2?.currentMaxMode
  });
  return fallback3 ? buildResult(model, fallback3) : void 0;
}
var init_solve = __esm({
  "../model-selection/dist/helpers/solve.js"() {
    "use strict";

    init_get_default_variant();
    init_param_matching();
    init_mode();
  }
});
var init_dist38 = __esm({
  "../model-selection/dist/index.js"() {
    "use strict";

    init_process_available_models();
    init_types17();
    init_find_model_variant();
    init_get_default_variant();
    init_cloud_max_mode();
    init_hook_model_name();
    init_mode();
    init_model_id_params_string();
    init_model_name_selection();
    init_params();
    init_solve();
  }
});
function toListModelsResponse(response) {
  const models = runnableAgentModels(response.models).map(toAgentHostModel);
  const defaultModelId = response.composerModelConfig?.defaultModel;
  const listedDefault = defaultModelId !== void 0 && defaultModelId.length > 0 && models.some(model => model.modelId === defaultModelId);
  return new ListAgentHostModelsResponse({
    models,
    ...(listedDefault ? {
      defaultModelId
    } : {})
  });
}
function runnableAgentModels(models) {
  return models.filter(isRunnableAgentModel);
}
function isRunnableAgentModel(model) {
  return model.name.length > 0 && model.supportsAgent !== false && model.onlySupportsCmdK !== true && model.degradationStatus !== AvailableModelsResponse_DegradationStatus.DISABLED && !isModelBlockedByZdrConsent(model);
}
function toAgentHostModel(model) {
  const contextTokenLimit = model.contextTokenLimit ?? 0;
  return new AgentHostModel({
    modelId: model.name,
    displayName: model.clientDisplayName || model.name,
    ...(contextTokenLimit > 0 ? {
      contextTokenLimit
    } : {}),
    parameters: model.parameterDefinitions.map(toAgentHostModelParameter),
    variants: model.variants.map(toAgentHostModelVariant),
    maxModeOnly: model.supportsNonMaxMode === false
  });
}
function toAgentHostModelParameter(definition) {
  return new AgentHostModelParameter({
    id: definition.id,
    displayName: definition.name || definition.id,
    isCycleable: definition.isCycleableByHotkey === true,
    isBoolean: definition.parameterType?.booleanParameter !== void 0,
    options: parameterOptions(definition).map(option => new AgentHostModelParameterOption({
      value: option.value,
      displayName: option.displayName || option.value,
      increasesModelCost: option.increasesModelCost === true
    }))
  });
}
function parameterOptions(definition) {
  const parameterType = definition.parameterType;
  if (parameterType?.booleanParameter !== void 0) {
    const listed = parameterType.booleanParameter.values;
    return BOOLEAN_VALUES.map(value => listed.find(option => option.value === value) ?? {
      value
    });
  }
  return parameterType?.enumParameter?.values ?? [];
}
function toAgentHostModelVariant(variant) {
  return new AgentHostModelVariant({
    parameters: toRequestedParameters(variant),
    isMaxMode: variant.isMaxMode,
    isDefaultNonMax: variant.isDefaultNonMaxConfig === true,
    isDefaultMax: variant.isDefaultMaxConfig === true
  });
}
function toRequestedParameters(variant) {
  return variant.parameterValues.map(parameter => new RequestedModel_ModelParameterValue({
    id: parameter.id,
    value: parameter.value
  }));
}
var BOOLEAN_VALUES;
var init_map_models = __esm({
  "src/models/map-models.ts"() {
    "use strict";

    init_dist38();
    init_agent_host_pb();
    init_requested_model_pb();
    init_aiserver_pb();
    BOOLEAN_VALUES = ["false", "true"];
  }
});
function toResolveModelResponse(models, request3) {
  const toggle = request3.maxMode;
  const model = models.find(candidate => candidate.name === request3.modelId);
  if (model === void 0) {
    throw new ConnectError(`model ${request3.modelId} is not listed`, Code.NotFound);
  }
  assertValidChanges(model, request3.changedParameters);
  let variant = startingVariant(model, request3.currentParameters, toggle);
  if (variant === void 0) {
    return new ResolveAgentHostModelResponse({
      requestedModel: new AgentHostRequestedModel({
        modelId: model.name,
        maxMode: toggle || requiresMaxMode(model, void 0)
      })
    });
  }
  for (const change of request3.changedParameters) {
    variant = solveParameterChange(model, variant.parameterValues, change, {
      currentMaxMode: toggle || requiresMaxMode(model, variant)
    })?.variant ?? variant;
  }
  return new ResolveAgentHostModelResponse({
    requestedModel: new AgentHostRequestedModel({
      modelId: model.name,
      maxMode: toggle || requiresMaxMode(model, variant),
      parameters: toRequestedParameters(variant)
    }),
    unappliedParameterIds: request3.changedParameters.filter(change => !carries(variant, change)).map(change => change.id)
  });
}
function startingVariant(model, current, maxMode) {
  return current.length === 0 ? getDefaultVariant(model, {
    maxMode
  }) : findModelVariant([model], model.name, current)?.variant ?? findModelVariantLenient([model], model.name, current, {
    maxMode
  })?.variant;
}
function assertValidChanges(model, changes) {
  const seen = new Set();
  for (const change of changes) {
    if (seen.has(change.id)) {
      throw new ConnectError(`parameter ${change.id} is changed twice`, Code.InvalidArgument);
    }
    seen.add(change.id);
    if (!model.variants.some(variant => carries(variant, change))) {
      throw new ConnectError(`no variant of ${model.name} has ${change.id}=${change.value}`, Code.InvalidArgument);
    }
  }
}
function carries(variant, change) {
  return variant.parameterValues.some(parameter => parameter.id === change.id && parameter.value === change.value);
}
var init_model_resolution = __esm({
  "src/models/model-resolution.ts"() {
    "use strict";

    init_dist38();
    init_agent_host_pb();
    init_esm3();
    init_map_models();
  }
});
function isProductInferenceUnauthorized(error3) {
  if (error3.kind === "ActionRequiredError" && error3.action === "login") {
    return true;
  }
  if (error3.connectCode === "Unauthenticated") {
    return true;
  }
  return error3.connectCode === CONNECT_UNAUTHENTICATED;
}
function emitAuthRefreshForOwningClient(args) {
  const target = args.hub.resolveCallbackTarget({
    sessionId: args.sessionId.trim(),
    persistedOwner: args.persistedOwner
  });
  if (target === void 0) {
    return {
      delivered: false
    };
  }
  return {
    delivered: args.hub.emitAuthRefresh({
      targetClientInstanceId: target,
      reason: args.reason ?? PRODUCT_AUTH_REFRESH_REASON
    })
  };
}
function emitAuthRefreshFromSessionEvent(args) {
  if (args.event.event.case !== "turnSettled") {
    return {
      delivered: false
    };
  }
  const error3 = args.event.event.value.error;
  if (error3 === void 0 || !isProductInferenceUnauthorized(error3)) {
    return {
      delivered: false
    };
  }
  return emitAuthRefreshForOwningClient({
    hub: args.hub,
    sessionId: args.sessionId,
    persistedOwner: args.persistedOwner
  });
}
var PRODUCT_AUTH_REFRESH_REASON, CONNECT_UNAUTHENTICATED;
var init_product_auth_refresh = __esm({
  "src/product-auth-refresh.ts"() {
    "use strict";

    init_capabilities2();
    registerImplementedDaemonCapability(DAEMON_CAPABILITY_AUTH_REFRESH_V1);
    PRODUCT_AUTH_REFRESH_REASON = "inference_unauthorized";
    CONNECT_UNAUTHENTICATED = 16;
  }
});
function toConnectError2(error3) {
  if (error3 instanceof ConnectError) {
    return error3;
  }
  if (isAbortError3(error3)) {
    return new ConnectError("canceled", Code.Canceled, void 0, void 0, error3);
  }
  if (isWorkspaceListUnsupportedError(error3)) {
    return new ConnectError(publicErrorMessage(error3), Code.Unimplemented, void 0, void 0, error3);
  }
  if (isCursorTooOldError(error3)) {
    return new ConnectError(publicErrorMessage(error3), Code.OutOfRange, void 0, void 0, error3);
  }
  if (isSessionForkHistoryUnavailableError(error3)) {
    return new ConnectError(publicErrorMessage(error3), Code.FailedPrecondition, void 0, void 0, error3);
  }
  if (isSendNowRequiresUserMessageError(error3)) {
    return new ConnectError(publicErrorMessage(error3), Code.InvalidArgument, void 0, void 0, error3);
  }
  if (isTurnWatchOverflowError(error3)) {
    return new ConnectError(publicErrorMessage(error3), Code.ResourceExhausted, void 0, void 0, error3);
  }
  if (isInvalidInteractionResponseError(error3)) {
    return new ConnectError(publicErrorMessage(error3), Code.InvalidArgument, void 0, void 0, error3);
  }
  const kernelCode = kernelErrorConnectCode(error3);
  if (kernelCode !== void 0) {
    return new ConnectError(publicErrorMessage(error3), kernelCode, void 0, void 0, error3);
  }
  const message = publicErrorMessage(error3);
  const code = connectCodeForMessage(message);
  return new ConnectError(code === Code.Internal ? "agent host request failed" : message, code, void 0, void 0, error3);
}
function isAbortError3(error3) {
  return error3 instanceof Error && error3.name === "AbortError" || error3 instanceof DOMException && error3.name === "AbortError";
}
function publicErrorMessage(error3) {
  if (error3 instanceof Error && error3.message.length > 0) {
    return sanitizeErrorMessage(error3.message);
  }
  return "agent host request failed";
}