function detailForReason(reason, context2) {
  switch (reason) {
    case "action-not-supported":
      return `The local loop only runs user-message turns, plan builds, resumes, summaries, goal continuations, question answers, shell commands, and background wakeups; this turn started from ${context2.actionCase === void 0 ? "an unknown action" : `"${context2.actionCase}"`}.`;
    case "mode-not-supported":
      {
        const turnMode = context2.turnModeName === void 0 ? "an unknown mode" : `mode ${context2.turnModeName}`;
        const continuation = continuationLabel(context2.actionCase);
        if (continuation !== void 0) {
          return `${continuation} only run locally in Agent, Plan, Ask, Debug, or Multitask mode conversations; this conversation is in ${turnMode}.`;
        }
        return `The local loop only supports Agent, Plan, Ask, Debug, and Multitask modes; this turn runs in ${turnMode}.`;
      }
    case "model-not-supported":
      return "The turn resolved no model id for the local loop to request.";
    case "custom-system-prompt-not-supported":
      return "Subagent turns with a custom system prompt are not supported on the local loop.";
    case "harness-not-supported":
      return "Turns with a harness override are not supported on the local loop.";
    case "exclude-workspace-context-not-supported":
      return "Turns that exclude workspace context are not supported on the local loop.";
    case "direct-meta-subagent-not-supported":
      return "Meta parent-child subagent turns are not supported on the local loop.";
    case "private-inference-unavailable":
      return "Private inference is configured but its runtime was not wired into this build. Turns fail rather than falling back to Cursor-managed models; remove the private-inference config (the enterprise private-inference.toml, or CURSOR_PRIVATE_INFERENCE_* for development) to use the backend loop.";
    case "private-inference-enablement-unavailable":
      return "Private inference is configured but your team's private inference setting could not be read. Turns fail rather than falling back to Cursor-managed models; retry, or reload the window.";
    case "private-inference-enrolled-after-activation":
      return "Private inference was enabled for your team after this window started. Turns no longer run on Cursor-managed models; reload the window to run them on private inference.";
    case "private-inference-disabled-for-team":
      return "Private inference is configured on this device but is not enabled for your team. Turns fail rather than falling back to Cursor-managed models; ask your admin to enable private inference, or reload the window to run on Cursor-managed models.";
    case "private-inference-byok-not-supported":
      return `Private inference does not accept per-turn API keys (BYOK) on the request. Each catalog model uses the endpoint and credential from the config file${context2.modelId === void 0 ? "" : ` ("${context2.modelId}")`}. Remove the custom key from this model or pick a catalog model.`;
    case "private-inference-model-not-in-catalog":
      {
        const available = context2.catalogModelIds?.join(", ");
        return `The requested model${quotedModel(context2)} is not in the private inference catalog${available ? ` (available: ${available})` : ""}. Pick one of the configured models.`;
      }
    case "private-inference-reasoning-not-supported":
      {
        const requested = context2.reasoning?.requested;
        const supported2 = context2.reasoning?.supported.join(", ");
        return `The requested reasoning tier${requested ? ` "${requested}"` : ""} is not one the model${quotedModel(context2)} declares${supported2 ? ` (supported: ${supported2})` : ""}. Pick a supported tier.`;
      }
    case "private-inference-context-not-supported":
      {
        const requested = context2.contextWindow?.requested;
        const supported2 = context2.contextWindow?.supported.map(tokens => tokens.toLocaleString()).join(", ");
        return `The requested context window${requested ? ` "${requested}"` : ""} is not one the model${quotedModel(context2)} advertises${supported2 ? ` (supported token counts: ${supported2})` : ""}. Pick a supported context size.`;
      }
    case "private-inference-vision-not-supported":
      {
        const count2 = context2.imageCount ?? 0;
        const attachments = count2 === 1 ? "the attached image was not sent" : `the ${count2} attached images were not sent`;
        return `The model${quotedModel(context2)} is not configured for image input, so ${attachments}. Remove the attachment, or have your admin set vision = true on this model's private-inference.toml entry if the model accepts images.`;
      }
    default:
      {
        const _exhaustive = reason;
        return _exhaustive;
      }
  }
}
var LocalLoopIneligibleTurnError;
var init_local_loop_ineligible_turn_error = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-ineligible-turn-error.js"() {
    "use strict";

    init_dist9();
    LocalLoopIneligibleTurnError = class extends NonRetriableError {
      constructor(reason, context2) {
        super(`Local loop cannot run this turn: ${reason}`, {
          displayInfo: {
            ...displayInfoForReason(reason, context2),
            isRetryable: false
          }
        });
        this.reason = reason;
      }
    };
  }
});
function isValidUsedTokensThreshold(threshold, maxTokens) {
  return typeof threshold === "number" && Number.isSafeInteger(threshold) && Number.isFinite(maxTokens) && threshold > 0 && threshold < maxTokens;
}
function getBackgroundSummarizationTriggerThreshold(maxTokens, props) {
  if (maxTokens <= 0) {
    return void 0;
  }
  const candidates = [];
  if (props.unusedTokensThresholdToStartBackgroundSummarization !== void 0) {
    candidates.push(maxTokens - props.unusedTokensThresholdToStartBackgroundSummarization);
  }
  if (props.unusedPercentTokensThresholdToStartBackgroundSummarization !== void 0) {
    candidates.push(maxTokens * (1 - props.unusedPercentTokensThresholdToStartBackgroundSummarization));
  }
  if (isValidUsedTokensThreshold(props.usedTokensThresholdToStartBackgroundSummarization, maxTokens)) {
    candidates.push(props.usedTokensThresholdToStartBackgroundSummarization);
  }
  if (candidates.length === 0) {
    return void 0;
  }
  return Math.min(...candidates);
}
function shouldStartBackgroundSummarization(usedTokens, maxTokens, props) {
  const threshold = getBackgroundSummarizationTriggerThreshold(maxTokens, props);
  return threshold !== void 0 && usedTokens >= threshold;
}
function shouldPersistBackgroundSummarization(usedTokens, maxTokens, props) {
  const unusedTokens = maxTokens - usedTokens;
  return shouldStartBackgroundSummarization(usedTokens, maxTokens, props) && (props.unusedTokensThresholdToPersistBackgroundSummarization !== void 0 && unusedTokens <= props.unusedTokensThresholdToPersistBackgroundSummarization || props.unusedPercentTokensThresholdToPersistBackgroundSummarization !== void 0 && unusedTokens / maxTokens <= props.unusedPercentTokensThresholdToPersistBackgroundSummarization || isValidUsedTokensThreshold(props.usedTokensThresholdToPersistBackgroundSummarization, maxTokens) && usedTokens >= props.usedTokensThresholdToPersistBackgroundSummarization);
}
var BackgroundSummarizationMode, DISABLED_BACKGROUND_SUMMARIZATION_PROPS;
var init_background_summarization = __esm({
  "../agent-summarization/dist/background-summarization.js"() {
    "use strict";

    (function (BackgroundSummarizationMode2) {
      BackgroundSummarizationMode2["Background"] = "Background";
      BackgroundSummarizationMode2["BackgroundAndPersistIfCompleted"] = "BackgroundAndPersistIfCompleted";
      BackgroundSummarizationMode2["WaitForCompletion"] = "WaitForCompletion";
      BackgroundSummarizationMode2["WaitForCompletionIfStarted"] = "WaitForCompletionIfStarted";
    })(BackgroundSummarizationMode || (BackgroundSummarizationMode = {}));
    DISABLED_BACKGROUND_SUMMARIZATION_PROPS = {
      unusedTokensThresholdToStartBackgroundSummarization: void 0,
      unusedPercentTokensThresholdToStartBackgroundSummarization: void 0,
      unusedTokensThresholdToPersistBackgroundSummarization: void 0,
      unusedPercentTokensThresholdToPersistBackgroundSummarization: void 0
    };
  }
});
var PrivacyMode2;
var init_privacy_mode = __esm({
  "../redaction/dist/privacy-mode.js"() {
    "use strict";

    PrivacyMode2 = {
      UNSPECIFIED: 0,
      NO_STORAGE: 1,
      NO_TRAINING: 2,
      USAGE_DATA_TRAINING_ALLOWED: 3,
      USAGE_CODEBASE_TRAINING_ALLOWED: 4
    };
  }
});
function allowedPurpose(privacyMode, purpose, classification) {
  if (classification === DataClassification.SAFE) {
    return true;
  }
  if (purpose === PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) {
    return true;
  }
  if (classification === DataClassification.CREDENTIALS || classification === DataClassification.UNSPECIFIED) {
    return false;
  }
  if (purpose !== PrivacyCapability.STORAGE_FOR_TRAINING && purpose !== PrivacyCapability.STORAGE_FOR_LOGGING && purpose !== PrivacyCapability.STORAGE_FOR_USAGE) {
    const _exhaustiveCheck = purpose;
    throw new Error(`Unknown purpose: ${purpose}`);
  }
  switch (privacyMode) {
    case PrivacyMode2.NO_STORAGE:
    case PrivacyMode2.UNSPECIFIED:
      return false;
    case PrivacyMode2.NO_TRAINING:
      if (purpose === PrivacyCapability.STORAGE_FOR_LOGGING) {
        return classification === DataClassification.PATH || classification === DataClassification.PROVIDER_INFO;
      }
      if (purpose === PrivacyCapability.STORAGE_FOR_TRAINING) {
        return false;
      }
      if (purpose === PrivacyCapability.STORAGE_FOR_USAGE) {
        return true;
      }
      throw new Error(`Unknown purpose: ${purpose}`);
    case PrivacyMode2.USAGE_DATA_TRAINING_ALLOWED:
    case PrivacyMode2.USAGE_CODEBASE_TRAINING_ALLOWED:
      return true;
    default:
      {
        const _exhaustiveCheck = privacyMode;
        throw new Error(`Unknown privacy mode: ${privacyMode}`);
      }
  }
}
var DataClassification, SENSITIVE_CLASSIFICATIONS, PrivacyCapability;
var init_classification = __esm({
  "../redaction/dist/classification.js"() {
    "use strict";

    init_privacy_mode();
    (function (DataClassification2) {
      DataClassification2["SAFE"] = "safe";
      DataClassification2["CODE"] = "code";
      DataClassification2["CREDENTIALS"] = "credentials";
      DataClassification2["PATH"] = "path";
      DataClassification2["PROVIDER_INFO"] = "provider_info";
      DataClassification2["UNSPECIFIED"] = "unspecified";
    })(DataClassification || (DataClassification = {}));
    SENSITIVE_CLASSIFICATIONS = [DataClassification.CODE, DataClassification.CREDENTIALS, DataClassification.PATH, DataClassification.PROVIDER_INFO, DataClassification.UNSPECIFIED];
    (function (PrivacyCapability2) {
      PrivacyCapability2["STORAGE_FOR_TRAINING"] = "storage_for_training";
      PrivacyCapability2["STORAGE_FOR_LOGGING"] = "storage_for_logging";
      PrivacyCapability2["STORAGE_FOR_USAGE"] = "storage_for_usage";
      PrivacyCapability2["UNSAFE_ALWAYS_ALLOWED"] = "unsafe_always_allowed";
    })(PrivacyCapability || (PrivacyCapability = {}));
  }
});
function isGlobalEnforcementEnabled() {
  return _enforceRedactionGate?.() ?? false;
}
function resolveEnforceRedaction(ctx, classification) {
  if (ctx.enforceRedaction === false) {
    return false;
  }
  if (ctx.enforceRedaction === true) {
    return true;
  }
  if (classification === DataClassification.CREDENTIALS || classification === DataClassification.UNSPECIFIED) {
    return true;
  }
  return ctx.privacyMode !== PrivacyMode2.UNSPECIFIED && isGlobalEnforcementEnabled();
}
function privacyContextFromMode(privacyMode, enforceRedaction) {
  return enforceRedaction !== void 0 ? {
    privacyMode,
    enforceRedaction
  } : {
    privacyMode
  };
}
function toPrivacyContext(modeOrContext) {
  if (typeof modeOrContext === "object" && modeOrContext !== null && "privacyMode" in modeOrContext) {
    return modeOrContext;
  }
  return privacyContextFromMode(modeOrContext);
}
var _enforceRedactionGate;
var init_privacy_context = __esm({
  "../redaction/dist/privacy-context.js"() {
    "use strict";

    init_classification();
    init_privacy_mode();
  }
});
function shouldRedact(privacyMode, classification) {
  if (classification === DataClassification.CREDENTIALS || classification === DataClassification.UNSPECIFIED) {
    return true;
  }
  if (classification === DataClassification.SAFE) {
    return false;
  }
  if (!SENSITIVE_CLASSIFICATIONS.includes(classification)) {
    return false;
  }
  switch (privacyMode) {
    case PrivacyMode2.USAGE_DATA_TRAINING_ALLOWED:
    case PrivacyMode2.USAGE_CODEBASE_TRAINING_ALLOWED:
      return false;
    case PrivacyMode2.NO_STORAGE:
    case PrivacyMode2.NO_TRAINING:
      return true;
    case PrivacyMode2.UNSPECIFIED:
      return true;
    default:
      {
        const _exhaustiveCheck = privacyMode;
        void _exhaustiveCheck;
        return true;
      }
  }
}
function formatRedacted(fieldName) {
  return `[redacted:${fieldName}]`;
}
function getRedactionAwareDisplayValue(options2) {
  const {
    privacyMode,
    classification,
    fieldName,
    unredactedValue
  } = options2;
  const enforceRedaction = resolveEnforceRedaction({
    privacyMode,
    enforceRedaction: options2.enforceRedaction
  }, classification);
  if (!enforceRedaction) {
    return unredactedValue;
  }
  return shouldRedact(privacyMode, classification) ? formatRedacted(fieldName) : unredactedValue;
}
var init_shouldRedact = __esm({
  "../redaction/dist/shouldRedact.js"() {
    "use strict";

    init_classification();
    init_privacy_context();
    init_privacy_mode();
  }
});
function stringAtIndex(value, index) {
  const normalizedIndex = index < 0 ? value.length + index : index;
  if (normalizedIndex < 0 || normalizedIndex >= value.length) {
    return void 0;
  }
  return value[normalizedIndex];
}
function logUnspecifiedWarnings(info2) {
  if (info2.classification === DataClassification.UNSPECIFIED) {
    try {
      _logger?.info({
        redaction_field_name: info2.fieldName,
        redaction_classification: info2.classification
      }, REDACTION_LOG_MESSAGES.UNSPECIFIED_FIELD);
    } catch (err) {
      console.error(REDACTION_LOG_MESSAGES.LOGGING_ERROR, err);
    }
  }
  if (info2.privacyMode === PrivacyMode2.UNSPECIFIED) {
    try {
      _logger?.info({
        redaction_field_name: info2.fieldName,
        redaction_classification: info2.classification,
        redaction_privacy_mode: info2.privacyMode
      }, REDACTION_LOG_MESSAGES.UNSPECIFIED_PRIVACY_MODE);
    } catch (err) {
      console.error(REDACTION_LOG_MESSAGES.LOGGING_ERROR, err);
    }
  }
}
function logEnforcementSkipped(info2) {
  if (_logger === void 0) {
    console.error(REDACTION_LOG_MESSAGES.LOGGER_NOT_INITIALIZED);
  } else {
    try {
      _logger.info({
        redaction_field_name: info2.fieldName,
        redaction_classification: info2.classification,
        redaction_privacy_mode: info2.privacyMode,
        redaction_enforcement_skipped: true
      }, REDACTION_LOG_MESSAGES.ENFORCEMENT_SKIPPED);
    } catch (err) {
      console.error(REDACTION_LOG_MESSAGES.LOGGING_ERROR, err);
    }
  }
}
function isRedactedString(value) {
  return value instanceof RedactedString;
}
var _a2, IS_DEV, REDACTION_LOG_MESSAGES, _logger, RedactedString, RedactedBytes;
var init_types4 = __esm({
  "../redaction/dist/types.js"() {
    "use strict";

    init_classification();
    init_privacy_context();
    init_privacy_mode();
    init_shouldRedact();
    IS_DEV = typeof process !== "undefined" && process.env.NODE_ENV === "development" && process.env.VITEST !== "true";
    REDACTION_LOG_MESSAGES = {
      UNSPECIFIED_FIELD: "[PRIVACY REDACTION] unwrapping UNSPECIFIED field \u2014 classify this field",
      UNSPECIFIED_PRIVACY_MODE: "[PRIVACY REDACTION] unwrapping with PrivacyMode.UNSPECIFIED \u2014 resolve privacy mode",
      LOGGER_NOT_INITIALIZED: "[PRIVACY REDACTION] logger not initialized \u2014 call setRedactionLogger() at process startup",
      ENFORCEMENT_SKIPPED: "[PRIVACY REDACTION] would have been redacted but enforceRedaction is false",
      LOGGING_ERROR: "[PRIVACY REDACTION] error logging violation",
      IMPLICIT_SERIALIZATION: "[PRIVACY REDACTION] implicit serialization of would-be-redacted field",
      IMPLICIT_SERIALIZATION_DEV: "[PRIVACY REDACTION] ERROR: Redaction via implicit serialization caught in test, please call unwrap() explicitly"
    };
    RedactedString = class {
      #value;
      #privacyContext;
      __classification;
      __fieldName;
      __isRedacted;
      __privacyMode;
      constructor(value, classification, fieldName, modeOrContext) {
        const ctx = toPrivacyContext(modeOrContext);
        this.#value = value;
        this.#privacyContext = ctx;
        this.__classification = classification;
        this.__fieldName = fieldName;
        this.__privacyMode = ctx.privacyMode;
        this.__isRedacted = shouldRedact(ctx.privacyMode, classification);
      }
      #displayValue() {
        return getRedactionAwareDisplayValue({
          privacyMode: this.#privacyContext.privacyMode,
          classification: this.__classification,
          fieldName: this.__fieldName,
          unredactedValue: this.#value,
          enforceRedaction: this.#privacyContext.enforceRedaction
        });
      }
      #rewrap(newValue) {
        return new _a2(newValue, this.__classification, this.__fieldName, this.#privacyContext);
      }
      #logImplicitSerialization(serializationPath) {
        if (!this.__isRedacted || resolveEnforceRedaction(this.#privacyContext, this.__classification)) {
          return;
        }
        if (IS_DEV) {
          throw new Error(`${REDACTION_LOG_MESSAGES.IMPLICIT_SERIALIZATION_DEV} (field=${this.__fieldName}, classification=${this.__classification}, path=${serializationPath})`);
        }
        try {
          _logger?.info({
            redaction_field_name: this.__fieldName,
            redaction_classification: this.__classification,
            redaction_privacy_mode: this.__privacyMode,
            redaction_serialization_path: serializationPath
          }, REDACTION_LOG_MESSAGES.IMPLICIT_SERIALIZATION);
        } catch {}
      }
      get length() {
        return this.#value.length;
      }
      get empty() {
        return this.#value.length === 0;
      }
      getPrivacyContext() {
        return this.#privacyContext.enforceRedaction !== void 0 ? {
          privacyMode: this.#privacyContext.privacyMode,
          enforceRedaction: this.#privacyContext.enforceRedaction
        } : {
          privacyMode: this.#privacyContext.privacyMode
        };
      }
      unwrap(purpose, opts) {
        const info2 = {
          fieldName: this.__fieldName,
          classification: this.__classification,
          privacyMode: this.__privacyMode
        };
        logUnspecifiedWarnings(info2);
        if (allowedPurpose(this.__privacyMode, purpose, this.__classification)) {
          return this.#value;
        }
        const enforce = opts?.enforcing || resolveEnforceRedaction(this.#privacyContext, this.__classification);
        if (!enforce && !IS_DEV) {
          logEnforcementSkipped(info2);
        }
        if (!enforce) {
          return this.#value;
        }
        if (opts?.redactUnallowedFieldsInsteadOfThrowing) {
          return formatRedacted(this.__fieldName);
        }
        throw new Error(`Unwrap not allowed for purpose ${purpose} with classification ${this.__classification} and privacy mode ${this.__privacyMode}`);
      }
      __clone(newValue) {
        return new _a2(newValue, this.__classification, `${this.__fieldName}.clone`, this.#privacyContext);
      }
      safeTransform(fn) {
        return this.#rewrap(fn(this.#value));
      }
      toString() {
        this.#logImplicitSerialization("toString");
        return this.#displayValue();
      }
      toJSON() {
        this.#logImplicitSerialization("toJSON");
        return this.#displayValue();
      }
      valueOf() {
        this.#logImplicitSerialization("valueOf");
        return this.#displayValue();
      }
      [Symbol.toPrimitive](hint) {
        if (hint === "string" || hint === "default") {
          this.#logImplicitSerialization("toPrimitive");
          return this.#displayValue();
        }
        return NaN;
      }
      get [Symbol.toStringTag]() {
        return "RedactedString";
      }
      startsWith(searchString, position) {
        return this.#value.startsWith(searchString, position);
      }
      endsWith(searchString, endPosition) {
        return this.#value.endsWith(searchString, endPosition);
      }
      includes(searchString, position) {
        return this.#value.includes(searchString, position);
      }
      trim() {
        return this.#rewrap(this.#value.trim());
      }
      trimStart() {
        return this.#rewrap(this.#value.trimStart());
      }
      trimLeft() {
        return this.#rewrap(this.#value.trimStart());
      }
      trimEnd() {
        return this.#rewrap(this.#value.trimEnd());
      }
      trimRight() {
        return this.#rewrap(this.#value.trimEnd());
      }
      slice(start, end) {
        return this.#rewrap(this.#value.slice(start, end));
      }
      substring(start, end) {
        return this.#rewrap(this.#value.substring(start, end));
      }
      substr(start, length) {
        return this.#rewrap(this.#value.substr(start, length));
      }
      toLowerCase() {
        return this.#rewrap(this.#value.toLowerCase());
      }
      toUpperCase() {
        return this.#rewrap(this.#value.toUpperCase());
      }
      toLocaleLowerCase(locales) {
        return this.#rewrap(this.#value.toLocaleLowerCase(locales));
      }
      toLocaleUpperCase(locales) {
        return this.#rewrap(this.#value.toLocaleUpperCase(locales));
      }
      replace(searchValue, replaceValue) {
        return this.#rewrap(this.#value.replace(searchValue, replaceValue));
      }
      replaceAll(searchValue, replaceValue) {
        return this.#rewrap(this.#value.replaceAll(searchValue, replaceValue));
      }
      padStart(maxLength, fillString) {
        return this.#rewrap(this.#value.padStart(maxLength, fillString));
      }
      padEnd(maxLength, fillString) {
        return this.#rewrap(this.#value.padEnd(maxLength, fillString));
      }
      repeat(count2) {
        return this.#rewrap(this.#value.repeat(count2));
      }
      normalize(form) {
        return this.#rewrap(this.#value.normalize(form));
      }
      concat(...strings) {
        return this.#rewrap(this.#value.concat(...strings));
      }
      charAt(pos) {
        return this.#rewrap(this.#value.charAt(pos));
      }
      at(index) {
        const char = stringAtIndex(this.#value, index);
        return char !== void 0 ? this.#rewrap(char) : void 0;
      }
      split(separator, limit) {
        return this.#value.split(separator, limit).map(s3 => this.#rewrap(s3));
      }
      indexOf(searchString, position) {
        return this.#value.indexOf(searchString, position);
      }
      lastIndexOf(searchString, position) {
        return this.#value.lastIndexOf(searchString, position);
      }
      search(regexp) {
        return this.#value.search(regexp);
      }
      localeCompare(that, locales, options2) {
        return this.#value.localeCompare(that, locales, options2);
      }
    };
    _a2 = RedactedString;
    RedactedBytes = class _RedactedBytes {
      #value;
      #privacyContext;
      __classification;
      __fieldName;
      __isRedacted;
      __privacyMode;
      constructor(value, classification, fieldName, modeOrContext) {
        const ctx = toPrivacyContext(modeOrContext);
        this.#value = value;
        this.#privacyContext = ctx;
        this.__classification = classification;
        this.__fieldName = fieldName;
        this.__privacyMode = ctx.privacyMode;
        this.__isRedacted = shouldRedact(ctx.privacyMode, classification);
      }
      getPrivacyContext() {
        return this.#privacyContext.enforceRedaction !== void 0 ? {
          privacyMode: this.#privacyContext.privacyMode,
          enforceRedaction: this.#privacyContext.enforceRedaction
        } : {
          privacyMode: this.#privacyContext.privacyMode
        };
      }
      unwrap(purpose, opts) {
        const info2 = {
          fieldName: this.__fieldName,
          classification: this.__classification,
          privacyMode: this.__privacyMode
        };
        logUnspecifiedWarnings(info2);
        if (allowedPurpose(this.__privacyMode, purpose, this.__classification)) {
          return this.#value;
        }
        const enforce = opts?.enforcing || resolveEnforceRedaction(this.#privacyContext, this.__classification);
        if (!enforce && !IS_DEV) {
          logEnforcementSkipped(info2);
        }
        if (!enforce) {
          return this.#value;
        }
        if (opts?.redactUnallowedFieldsInsteadOfThrowing) {
          return new Uint8Array(0);
        }
        throw new Error(`Unwrap not allowed for purpose ${purpose} with classification ${this.__classification} and privacy mode ${this.__privacyMode}`);
      }
      __clone(newValue) {
        return new _RedactedBytes(newValue, this.__classification, this.__fieldName, this.#privacyContext);
      }
      get empty() {
        return this.#value.length === 0;
      }
      get length() {
        return this.#value.length;
      }
      safeTransform(fn) {
        return new _RedactedBytes(fn(this.#value), this.__classification, this.__fieldName, this.#privacyContext);
      }
    };
  }
});
function createRedactedString(value, classification, fieldName, modeOrContext) {
  return new RedactedString(value, classification, fieldName, modeOrContext);
}
function createRedactedBytes(value, classification, fieldName, modeOrContext) {
  return new RedactedBytes(value, classification, fieldName, modeOrContext);
}
function safeString(value) {
  return createRedactedString(value, DataClassification.SAFE, "safe", PrivacyMode2.USAGE_CODEBASE_TRAINING_ALLOWED);
}
var CLASSIFICATION_STRICTNESS, PRIVACY_MODE_STRICTNESS;
var init_factory = __esm({
  "../redaction/dist/factory.js"() {
    "use strict";

    init_classification();
    init_privacy_mode();
    init_types4();
    CLASSIFICATION_STRICTNESS = {
      [DataClassification.CREDENTIALS]: 4,
      [DataClassification.UNSPECIFIED]: 4,
      [DataClassification.CODE]: 3,
      [DataClassification.PATH]: 2,
      [DataClassification.PROVIDER_INFO]: 2,
      [DataClassification.SAFE]: 1
    };
    PRIVACY_MODE_STRICTNESS = {
      [PrivacyMode2.UNSPECIFIED]: 5,
      [PrivacyMode2.NO_STORAGE]: 4,
      [PrivacyMode2.NO_TRAINING]: 3,
      [PrivacyMode2.USAGE_DATA_TRAINING_ALLOWED]: 2,
      [PrivacyMode2.USAGE_CODEBASE_TRAINING_ALLOWED]: 1
    };
  }
});
function cacheKey(ctx) {
  return `${ctx.privacyMode}:${ctx.enforceRedaction ?? "gate"}`;
}
function getCoreMessageCaches(ctx) {
  const key = cacheKey(ctx);
  const existing = coreMessageCachesByContext.get(key);
  if (existing !== void 0) {
    return existing;
  }
  const created = {
    message: new WeakMap(),
    userContent: new WeakMap(),
    assistantContent: new WeakMap(),
    toolContent: new WeakMap()
  };
  coreMessageCachesByContext.set(key, created);
  return created;
}
function memoize(enabled, cache2, key, build2) {
  if (!enabled) {
    return build2();
  }
  const cached2 = cache2.get(key);
  if (cached2 !== void 0) {
    return cached2;
  }
  const value = build2();
  cache2.set(key, value);
  return value;
}
function toRedactedCoreMessage(message, modeOrContext) {
  const ctx = toPrivacyContext(modeOrContext);
  const caches = getCoreMessageCaches(ctx);
  if (memoConfig.messageIdentity) {
    const cached2 = caches.message.get(message);
    if (cached2 !== void 0) {
      return cached2;
    }
  }
  const role = message.role;
  let result;
  switch (role) {
    case "user":
      result = toRedactedUserMessage(message, ctx, caches);
      break;
    case "assistant":
      result = toRedactedAssistantMessage(message, ctx, caches);
      break;
    case "tool":
      result = toRedactedToolMessage(message, ctx, caches);
      break;
    case "system":
      result = toRedactedSystemMessage(message, ctx);
      break;
    default:
      {
        const _exhaustive = role;
        throw new Error(`Unhandled CoreMessage role: ${role}`);
      }
  }
  if (memoConfig.messageIdentity) {
    caches.message.set(message, result);
  }
  return result;
}
function fromRedactedCoreMessage(message, purpose, opts) {
  const role = message.role;
  switch (role) {
    case "user":
      return fromRedactedUserMessage(message, purpose, opts);
    case "assistant":
      return fromRedactedAssistantMessage(message, purpose, opts);
    case "tool":
      return fromRedactedToolMessage(message, purpose, opts);
    case "system":
      return fromRedactedSystemMessage(message, purpose, opts);
    default:
      {
        const _exhaustive = role;
        throw new Error(`Unhandled RedactedCoreMessage role: ${role}`);
      }
  }
}
function toRedactedCoreMessages(messages, modeOrContext) {
  return messages.map(msg => toRedactedCoreMessage(msg, modeOrContext));
}
function fromRedactedCoreMessages(messages, purpose, opts) {
  return messages.map(msg => fromRedactedCoreMessage(msg, purpose, opts));
}
function toRedactedUserContentPart(part, ctx) {
  const partType = part.type;
  switch (partType) {
    case "text":
      return new RedactedTextPart(createRedactedString(part.text, DataClassification.CODE, "user_text", ctx), part.providerOptions);
    case "image":
      return new RedactedImagePart(part.image, part.mimeType, part.providerOptions, ctx);
    case "file":
      return new RedactedFilePart(part.data, part.mimeType, part.providerOptions, ctx);
    default:
      {
        const _exhaustive = partType;
        throw new Error(`Unhandled user content part type: ${partType}`);
      }
  }
}
function toRedactedAssistantContentPart(part, ctx) {
  const typedPart = part;
  const partType = typedPart.type;
  switch (partType) {
    case "text":
      {
        const textPart = part;
        return new RedactedTextPart(createRedactedString(textPart.text, DataClassification.CODE, "assistant_text", ctx), textPart.providerOptions);
      }
    case "tool-call":
      {
        const toolCallPart = part;
        return new RedactedToolCallPart({
          toolCallId: toolCallPart.toolCallId,
          toolName: toolCallPart.toolName,
          args: createRedactedString(JSON.stringify(toolCallPart.args), DataClassification.CODE, "tool_call_args", ctx),
          providerOptions: toolCallPart.providerOptions
        });
      }
    default:
      return new RedactedUnknownPart(partType, createRedactedString(JSON.stringify(typedPart), DataClassification.CODE, `assistant_${partType}`, ctx));
  }
}
function toRedactedUserMessage(message, ctx, caches) {
  if (typeof message.content === "string") {
    return {
      _privacyMode: ctx.privacyMode,
      role: "user",
      content: createRedactedString(message.content, DataClassification.CODE, "user_content", ctx),
      providerOptions: message.providerOptions
    };
  }
  const content = message.content;
  const redactedContent = memoize(memoConfig.contentIdentity, caches.userContent, content, () => content.map(part => toRedactedUserContentPart(part, ctx)));
  return {
    _privacyMode: ctx.privacyMode,
    role: "user",
    content: redactedContent,
    providerOptions: message.providerOptions
  };
}
function toRedactedAssistantMessage(message, ctx, caches) {
  const msgWithId = message;
  if (typeof message.content === "string") {
    return {
      _privacyMode: ctx.privacyMode,
      role: "assistant",
      content: createRedactedString(message.content, DataClassification.CODE, "assistant_content", ctx),
      ...(msgWithId.id !== void 0 && {
        id: msgWithId.id
      }),
      ...(message.providerOptions !== void 0 && {
        providerOptions: message.providerOptions
      })
    };
  }
  const content = message.content;
  const redactedContent = memoize(memoConfig.contentIdentity, caches.assistantContent, content, () => content.map(part => toRedactedAssistantContentPart(part, ctx)));
  return {
    _privacyMode: ctx.privacyMode,
    role: "assistant",
    content: redactedContent,
    ...(msgWithId.id !== void 0 && {
      id: msgWithId.id
    }),
    ...(message.providerOptions !== void 0 && {
      providerOptions: message.providerOptions
    })
  };
}
function toRedactedToolResultPart(part, ctx) {
  const resultStr = typeof part.result === "string" ? part.result : JSON.stringify(part.result);
  const experimentalContent = part.experimental_content;
  const redactedExperimentalContent = experimentalContent?.map(item => {
    if (item.type === "text" && typeof item.text === "string") {
      return {
        type: "text",
        text: createRedactedString(item.text, DataClassification.CODE, "experimental_content_text", ctx)
      };
    }
    return item;
  });
  return new RedactedToolResultPart({
    toolCallId: part.toolCallId,
    toolName: part.toolName,
    result: createRedactedString(resultStr, DataClassification.CODE, "tool_result", ctx),
    resultIsJson: typeof part.result !== "string",
    isError: part.isError,
    providerOptions: part.providerOptions,
    experimental_content: redactedExperimentalContent
  });
}
function toRedactedToolMessage(message, ctx, caches) {
  const content = message.content;
  const redactedContent = memoize(memoConfig.contentIdentity, caches.toolContent, content, () => content.map(part => toRedactedToolResultPart(part, ctx)));
  const toolMsg = message;
  return {
    _privacyMode: ctx.privacyMode,
    role: "tool",
    content: redactedContent,
    ...(toolMsg.id !== void 0 && {
      id: toolMsg.id
    }),
    ...(message.providerOptions !== void 0 && {
      providerOptions: message.providerOptions
    })
  };
}
function toRedactedSystemMessage(message, ctx) {
  return {
    _privacyMode: ctx.privacyMode,
    role: "system",
    content: createRedactedString(message.content, DataClassification.CODE, "system_content", ctx),
    providerOptions: message.providerOptions
  };
}
function fromRedactedUserContentPart(part, purpose, opts) {
  const partType = part.type;
  switch (partType) {
    case "text":
      return {
        type: "text",
        text: part.text.unwrap(purpose, opts),
        providerOptions: part.providerOptions
      };
    case "image":
      return {
        type: "image",
        image: part.image,
        mimeType: part.mimeType,
        providerOptions: part.providerOptions
      };
    case "file":
      return {
        type: "file",
        data: part.data,
        mimeType: part.mimeType,
        providerOptions: part.providerOptions
      };
    default:
      {
        const _exhaustive = partType;
        throw new Error(`Unhandled redacted user content part type: ${partType}`);
      }
  }
}
function fromRedactedAssistantContentPart(part, purpose, opts) {
  const partType = part.type;
  switch (partType) {
    case "text":
      return {
        type: "text",
        text: part.text.unwrap(purpose, opts),
        ...(part.providerOptions !== void 0 && {
          providerOptions: part.providerOptions
        })
      };
    case "tool-call":
      {
        const argsStr = part.args.unwrap(purpose, opts);
        let args;
        try {
          args = JSON.parse(argsStr);
        } catch {
          args = argsStr;
        }
        return {
          type: "tool-call",
          toolCallId: part.toolCallId,
          toolName: part.toolName,
          args,
          ...(part.providerOptions !== void 0 && {
            providerOptions: part.providerOptions
          })
        };
      }
    case "unknown":
      {
        const dataStr = part.data.unwrap(purpose, opts);
        try {
          return JSON.parse(dataStr);
        } catch {
          return dataStr;
        }
      }
    default:
      {
        const _exhaustive = partType;
        throw new Error(`Unhandled redacted assistant content part type: ${partType}`);
      }
  }
}
function fromRedactedUserMessage(message, purpose, opts) {
  if (isRedactedString(message.content)) {
    return {
      role: "user",
      content: message.content.unwrap(purpose, opts),
      providerOptions: message.providerOptions
    };
  }
  const content = message.content.map(part => fromRedactedUserContentPart(part, purpose, opts));
  return {
    role: "user",
    content,
    providerOptions: message.providerOptions
  };
}