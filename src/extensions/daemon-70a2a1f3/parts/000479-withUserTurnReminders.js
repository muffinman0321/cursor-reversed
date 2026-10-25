function withUserTurnReminders(messages, reminders) {
  if (reminders.length === 0) {
    return messages;
  }
  let result = messages;
  for (const {
    text: text4,
    insertBefore
  } of reminders) {
    result = insertBeforeMarker(result, text4, insertBefore) ?? appendReminder(result, text4);
  }
  return result;
}
function isSummaryMessage(message) {
  return message.providerOptions?.cursor?.isSummary === true;
}
function replaceAt(items, index, item) {
  return items.map((existing, at2) => at2 === index ? item : existing);
}
function spliceBeforeLast(content, marker17, text4) {
  const at2 = content.lastIndexOf(marker17);
  return at2 === -1 ? void 0 : `${content.slice(0, at2)}${text4}
${content.slice(at2)}`;
}
function insertBeforeMarker(messages, text4, marker17) {
  if (marker17 === void 0) return void 0;
  for (let index = messages.length - 1; index >= 0; index--) {
    const message = messages[index];
    if (message.role !== "user" || isSummaryMessage(message)) return void 0;
    const content = insertIntoContent(message.content, marker17, text4);
    if (content !== void 0) {
      return replaceAt(messages, index, {
        ...message,
        content
      });
    }
  }
  return void 0;
}
function insertIntoContent(content, marker17, text4) {
  if (typeof content === "string") return spliceBeforeLast(content, marker17, text4);
  for (let index = content.length - 1; index >= 0; index--) {
    const part = content[index];
    if (part.type !== "text") continue;
    const spliced = spliceBeforeLast(part.text, marker17, text4);
    if (spliced !== void 0) return replaceAt(content, index, {
      ...part,
      text: spliced
    });
  }
  return void 0;
}
function appendReminder(messages, text4) {
  const reminderPart = {
    type: "text",
    text: text4
  };
  const last = messages.at(-1);
  if (last?.role !== "user" || isSummaryMessage(last)) {
    return [...messages, {
      role: "user",
      content: [reminderPart]
    }];
  }
  const content = typeof last.content === "string" ? [{
    type: "text",
    text: last.content
  }, reminderPart] : [...last.content, reminderPart];
  return replaceAt(messages, messages.length - 1, {
    ...last,
    content
  });
}
var init_user_turn_reminders = __esm({
  "../chat-inference/dist/user-turn-reminders.js"() {
    "use strict";
  }
});
function isStepScopedSystemMessage(message) {
  return message.role === "system" && message.providerOptions?.cursor?.clearAt === STEP_SCOPED_CLEAR_AT;
}
function fallbackInsertBefore(message) {
  const marker17 = message.providerOptions?.cursor?.fallbackInsertBefore;
  return typeof marker17 === "string" && marker17.length > 0 ? marker17 : void 0;
}
function clearsStepScopedSystemMessages(message) {
  return message.role === "user" || message.role === "tool";
}
function withStepScopedSystemMessagesAsReminders(messages) {
  if (!messages.some(isStepScopedSystemMessage)) {
    return messages;
  }
  const lastClear = messages.findLastIndex(clearsStepScopedSystemMessages);
  const kept = [];
  const live = [];
  messages.forEach((message, index) => {
    if (message.role !== "system" || !isStepScopedSystemMessage(message)) {
      kept.push(message);
    } else if (index > lastClear && message.content.length > 0) {
      live.push({
        text: message.content,
        insertBefore: fallbackInsertBefore(message)
      });
    }
  });
  return withUserTurnReminders(kept, live);
}
function renderStepScopedSystemMessages(messages, {
  native
}) {
  return native ? messages : withStepScopedSystemMessagesAsReminders(messages);
}
var STEP_SCOPED_CLEAR_AT;
var init_step_scoped_system_messages = __esm({
  "../chat-inference/dist/step-scoped-system-messages.js"() {
    "use strict";

    init_user_turn_reminders();
    STEP_SCOPED_CLEAR_AT = "next_user_message";
  }
});
function withoutToolResultRecord(message) {
  const cursor = message.role === "tool" ? message.providerOptions?.cursor : void 0;
  if (cursor === void 0 || !("highLevelToolCallResult" in cursor)) {
    return message;
  }
  const {
    highLevelToolCallResult: _record,
    ...rest
  } = cursor;
  return {
    ...message,
    providerOptions: {
      ...message.providerOptions,
      cursor: rest
    }
  };
}
var BasePromptBuilder, BasePromptExecutor, BaseMiddleware;
var init_base2 = __esm({
  "../chat-inference/dist/base.js"() {
    "use strict";

    init_step_scoped_system_messages();
    BasePromptBuilder = class {
      constructor(initialMessages) {
        this.messages = [];
        if (initialMessages) {
          if (Array.isArray(initialMessages)) {
            this.messages = [...initialMessages];
          } else {
            this.messages = [initialMessages];
          }
        }
      }
      appendMessages(newMessages) {
        const messagesToAdd = Array.isArray(newMessages) ? newMessages : [newMessages];
        this.messages.push(...messagesToAdd);
        return this;
      }
      getState() {
        return [...this.messages];
      }
      getMessages() {
        return [...this.messages];
      }
      clearMessages() {
        this.messages = [];
      }
    };
    BasePromptExecutor = class {
      constructor(builder) {
        this.builder = builder;
      }
      appendMessages(messages) {
        this.builder.appendMessages(messages);
        return this;
      }
      getState() {
        return this.builder.getState();
      }
      getMessages() {
        return this.builder.getMessages();
      }
      clearMessages() {
        this.builder.clearMessages();
      }
      requestMessages({
        nativeStepScopedSystemMessages = false
      } = {}) {
        return renderStepScopedSystemMessages(this.builder.getMessages(), {
          native: nativeStepScopedSystemMessages
        }).map(withoutToolResultRecord);
      }
    };
    BaseMiddleware = class {
      constructor(innerExecutor) {
        this.innerExecutor = innerExecutor;
      }
      appendMessages(messages) {
        this.innerExecutor.appendMessages(messages);
        return this;
      }
      getState() {
        return this.innerExecutor.getState();
      }
      getMessages() {
        return this.innerExecutor.getMessages();
      }
      clearMessages() {
        this.innerExecutor.clearMessages();
      }
      stream(ctx, invocationId, tools, options2) {
        return this.innerExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
  }
});
function createStringResult(content, isError = false) {
  return {
    content: [{
      type: "text",
      text: content
    }],
    isError
  };
}
function appendSystemReminder(result, reminder) {
  return {
    ...result,
    systemReminders: [...(result.systemReminders ?? []), reminder]
  };
}
function createImageResult(imageData, mimeType, textContent, isError = false) {
  const content = [];
  if (textContent) {
    content.push({
      type: "text",
      text: textContent
    });
  }
  content.push({
    type: "image",
    data: imageData,
    mimeType
  });
  return {
    content,
    isError
  };
}
function createToolRecord(tools) {
  const returnValue = {};
  for (const tool of tools ?? []) {
    returnValue[tool.name] = tool;
  }
  return returnValue;
}
var OutputTokensLimitExceededError, InputTokenLimitError, ProactiveSummarizationThresholdError, compactionEpochKey, summarizedMessageCountKey, currentUserMessageSimulatedFieldsKey, constrainedDecodingRetryKey;
var init_prompt_executor = __esm({
  "../chat-inference/dist/prompt-executor.js"() {
    "use strict";

    init_dist();
    OutputTokensLimitExceededError = class extends Error {
      constructor(message = "Provider exceeded max output tokens") {
        super(message);
        this.name = "OutputTokensLimitExceededError";
      }
    };
    InputTokenLimitError = class extends Error {
      constructor(message = "Input token limit exceeded") {
        super(message);
        this.name = "InputTokenLimitError";
      }
    };
    ProactiveSummarizationThresholdError = class extends Error {
      constructor(message = "Configured summarization threshold reached") {
        super(message);
        this.name = "ProactiveSummarizationThresholdError";
      }
    };
    compactionEpochKey = createKey(Symbol("compactionEpoch"), void 0);
    summarizedMessageCountKey = createKey(Symbol("summarizedMessageCount"), void 0);
    currentUserMessageSimulatedFieldsKey = createKey(Symbol("currentUserMessageSimulatedFields"), void 0);
    constrainedDecodingRetryKey = createKey(Symbol("constrainedDecodingRetry"), false);
  }
});
var init_anthropic = __esm({
  "../chat-inference/dist/anthropic.js"() {
    "use strict";

    init_base2();
    init_prompt_executor();
  }
});
var init_gemini = __esm({
  "../chat-inference/dist/gemini.js"() {
    "use strict";

    init_base2();
    init_prompt_executor();
  }
});
var init_generic = __esm({
  "../chat-inference/dist/generic.js"() {
    "use strict";

    init_base2();
    init_prompt_executor();
  }
});
var init_grok = __esm({
  "../chat-inference/dist/grok.js"() {
    "use strict";

    init_base2();
    init_prompt_executor();
  }
});
function isEmptyAssistantMessage(message) {
  if (message.role !== "assistant") {
    return false;
  }
  if (typeof message.content === "string") {
    return message.content.length === 0;
  }
  return message.content.length === 0;
}
function needsContinuationMessage(messages) {
  if (messages.length === 0) {
    return false;
  }
  const lastMessage = messages[messages.length - 1];
  return lastMessage.role === "assistant" && !isEmptyAssistantMessage(lastMessage);
}
var logger16, CONTINUATION_MESSAGE, ContinuationInjectorMiddleware, createContinuationInjectorMiddleware, continuationInjectorMiddleware;
var init_continuation_injector_middleware = __esm({
  "../chat-inference/dist/middleware/continuation-injector-middleware.js"() {
    "use strict";

    init_dist();
    init_base2();
    logger16 = createLogger("@anysphere/chat-inference/continuation-injector-middleware");
    CONTINUATION_MESSAGE = "Your previous response was interrupted. Continue from where you left off.";
    ContinuationInjectorMiddleware = class extends BaseMiddleware {
      stream(ctx, invocationId, tools, options2) {
        const messages = this.innerExecutor.getMessages();
        if (needsContinuationMessage(messages)) {
          logger16.info(ctx, "[continuation-injector] last message is assistant; injecting continuation prompt", {
            messageCount: messages.length
          });
          this.innerExecutor.appendMessages({
            role: "user",
            content: CONTINUATION_MESSAGE
          });
        }
        return this.innerExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
    createContinuationInjectorMiddleware = () => {
      return executor => new ContinuationInjectorMiddleware(executor);
    };
    continuationInjectorMiddleware = createContinuationInjectorMiddleware();
  }
});
function resolveEffortValue(effortLevel) {
  if (effortLevel in EFFORT_LEVEL_VALUES) {
    return EFFORT_LEVEL_VALUES[effortLevel];
  }
  if (/^\d+$/.test(effortLevel)) {
    return Number(effortLevel);
  }
  return void 0;
}
function buildEffortInstructionSystemReminder(effortLevel) {
  const value = resolveEffortValue(effortLevel) ?? effortLevel;
  return `<system_reminder>Apply effort level ${value} when carrying out the user's request.</system_reminder>`;
}
function stripEffortInstruction(text4) {
  return text4.replace(EFFORT_INSTRUCTION_PATTERN, "");
}
function stripEffortInstructionsFromMessages(messages) {
  return messages.map(message => {
    if (message.role !== "user") {
      return message;
    }
    const userMessage = message;
    if (typeof userMessage.content === "string") {
      const stripped = stripEffortInstruction(userMessage.content);
      if (stripped === userMessage.content) {
        return message;
      }
      return {
        ...userMessage,
        content: stripped
      };
    }
    if (Array.isArray(userMessage.content)) {
      let hasChanges = false;
      const newContent = userMessage.content.map(part => {
        if (part.type !== "text") {
          return part;
        }
        const stripped = stripEffortInstruction(part.text);
        if (stripped !== part.text) {
          hasChanges = true;
          return {
            ...part,
            text: stripped
          };
        }
        return part;
      });
      if (!hasChanges) {
        return message;
      }
      return {
        ...userMessage,
        content: newContent
      };
    }
    return message;
  });
}
function applyEffortInstruction(text4, effortLevel) {
  const effortInstruction = `
${buildEffortInstructionSystemReminder(effortLevel)}`;
  if (EFFORT_INSTRUCTION_PATTERN.test(text4)) {
    return text4.replace(EFFORT_INSTRUCTION_PATTERN, effortInstruction);
  }
  return text4 + effortInstruction;
}
function appendEffortLevelToMessages(messages, effortLevel) {
  let lastUserIdx = -1;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user") {
      lastUserIdx = i;
      break;
    }
  }
  if (lastUserIdx === -1) {
    return messages;
  }
  const result = [...messages];
  const userMessage = result[lastUserIdx];
  if (isSummaryMessage(userMessage)) {
    return messages;
  }
  if (typeof userMessage.content === "string") {
    result[lastUserIdx] = {
      ...userMessage,
      content: applyEffortInstruction(userMessage.content, effortLevel)
    };
  } else if (Array.isArray(userMessage.content)) {
    const contentParts = [...userMessage.content];
    let lastTextIdx = -1;
    for (let i = contentParts.length - 1; i >= 0; i--) {
      if (contentParts[i].type === "text") {
        lastTextIdx = i;
        break;
      }
    }
    if (lastTextIdx !== -1) {
      const textPart = contentParts[lastTextIdx];
      contentParts[lastTextIdx] = {
        ...textPart,
        text: applyEffortInstruction(textPart.text, effortLevel)
      };
      result[lastUserIdx] = {
        ...userMessage,
        content: contentParts
      };
    }
  }
  return result;
}
var logger17, EFFORT_LEVEL_VALUES, EFFORT_INSTRUCTION_PATTERN, ComposerEffortLevelMiddleware, createComposerEffortLevelMiddleware;
var init_effort_level_middleware = __esm({
  "../chat-inference/dist/middleware/effort-level-middleware.js"() {
    "use strict";

    init_dist();
    init_base2();
    init_user_turn_reminders();
    logger17 = createLogger("@anysphere/chat-inference/effort-level-middleware");
    EFFORT_LEVEL_VALUES = {
      low: 11,
      medium: 13,
      high: 15,
      xhigh: 17
    };
    EFFORT_INSTRUCTION_PATTERN = /\n(?:<system_reminder>)?Apply effort level \S+ when carrying out the user's request\.(?:<\/system_reminder>)?$/;
    ComposerEffortLevelMiddleware = class extends BaseMiddleware {
      constructor(innerExecutor, options2) {
        super(innerExecutor);
        this.options = options2;
      }
      stream(ctx, invocationId, tools, options2) {
        const originalMessages = this.innerExecutor.getMessages();
        const baseMessages = this.options.persistEffortInstruction ? originalMessages : stripEffortInstructionsFromMessages(originalMessages);
        const modifiedMessages = appendEffortLevelToMessages(baseMessages, this.options.effortLevel);
        logger17.info(ctx, "[effort-level-middleware] applying effort level to stream", {
          effortLevel: this.options.effortLevel,
          messageCount: originalMessages.length,
          persistInstruction: this.options.persistEffortInstruction
        });
        this.innerExecutor.clearMessages();
        this.innerExecutor.appendMessages(modifiedMessages);
        const result = this.innerExecutor.stream(ctx, invocationId, tools, options2);
        return result;
      }
    };
    createComposerEffortLevelMiddleware = options2 => {
      return executor => new ComposerEffortLevelMiddleware(executor, options2);
    };
  }
});
var Edge, JimpClassSchema;
var init_esm6 = __esm({
  "../../node_modules/.pnpm/@jimp+types@1.6.0/node_modules/@jimp/types/dist/esm/index.js"() {
    init_zod();
    (function (Edge2) {
      Edge2[Edge2["EXTEND"] = 1] = "EXTEND";
      Edge2[Edge2["WRAP"] = 2] = "WRAP";
      Edge2[Edge2["CROP"] = 3] = "CROP";
    })(Edge || (Edge = {}));
    JimpClassSchema = external_exports.object({
      bitmap: external_exports.object({
        data: external_exports.union([external_exports.instanceof(Buffer), external_exports.instanceof(Uint8Array)]),
        width: external_exports.number(),
        height: external_exports.number()
      })
    });
  }
});
function _typeof(obj) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj2) {
    return typeof obj2;
  } : function (obj2) {
    return obj2 && "function" == typeof Symbol && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
  }, _typeof(obj);
}
function tinycolor(color, opts) {
  color = color ? color : "";
  opts = opts || {};
  if (color instanceof tinycolor) {
    return color;
  }
  if (!(this instanceof tinycolor)) {
    return new tinycolor(color, opts);
  }
  var rgb = inputToRGB(color);
  this._originalInput = color, this._r = rgb.r, this._g = rgb.g, this._b = rgb.b, this._a = rgb.a, this._roundA = Math.round(100 * this._a) / 100, this._format = opts.format || rgb.format;
  this._gradientType = opts.gradientType;
  if (this._r < 1) this._r = Math.round(this._r);
  if (this._g < 1) this._g = Math.round(this._g);
  if (this._b < 1) this._b = Math.round(this._b);
  this._ok = rgb.ok;
}
function inputToRGB(color) {
  var rgb = {
    r: 0,
    g: 0,
    b: 0
  };
  var a = 1;
  var s3 = null;
  var v2 = null;
  var l = null;
  var ok = false;
  var format2 = false;
  if (typeof color == "string") {
    color = stringInputToObject(color);
  }
  if (_typeof(color) == "object") {
    if (isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
      rgb = rgbToRgb(color.r, color.g, color.b);
      ok = true;
      format2 = String(color.r).substr(-1) === "%" ? "prgb" : "rgb";
    } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
      s3 = convertToPercentage(color.s);
      v2 = convertToPercentage(color.v);
      rgb = hsvToRgb(color.h, s3, v2);
      ok = true;
      format2 = "hsv";
    } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
      s3 = convertToPercentage(color.s);
      l = convertToPercentage(color.l);
      rgb = hslToRgb(color.h, s3, l);
      ok = true;
      format2 = "hsl";
    }
    if (color.hasOwnProperty("a")) {
      a = color.a;
    }
  }
  a = boundAlpha(a);
  return {
    ok,
    format: color.format || format2,
    r: Math.min(255, Math.max(rgb.r, 0)),
    g: Math.min(255, Math.max(rgb.g, 0)),
    b: Math.min(255, Math.max(rgb.b, 0)),
    a
  };
}
function rgbToRgb(r, g2, b2) {
  return {
    r: bound01(r, 255) * 255,
    g: bound01(g2, 255) * 255,
    b: bound01(b2, 255) * 255
  };
}
function rgbToHsl(r, g2, b2) {
  r = bound01(r, 255);
  g2 = bound01(g2, 255);
  b2 = bound01(b2, 255);
  var max = Math.max(r, g2, b2),
    min = Math.min(r, g2, b2);
  var h,
    s3,
    l = (max + min) / 2;
  if (max == min) {
    h = s3 = 0;
  } else {
    var d = max - min;
    s3 = l > .5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g2 - b2) / d + (g2 < b2 ? 6 : 0);
        break;
      case g2:
        h = (b2 - r) / d + 2;
        break;
      case b2:
        h = (r - g2) / d + 4;
        break;
    }
    h /= 6;
  }
  return {
    h,
    s: s3,
    l
  };
}
function hslToRgb(h, s3, l) {
  var r, g2, b2;
  h = bound01(h, 360);
  s3 = bound01(s3, 100);
  l = bound01(l, 100);
  function hue2rgb(p3, q3, t) {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p3 + (q3 - p3) * 6 * t;
    if (t < 1 / 2) return q3;
    if (t < 2 / 3) return p3 + (q3 - p3) * (2 / 3 - t) * 6;
    return p3;
  }
  if (s3 === 0) {
    r = g2 = b2 = l;
  } else {
    var q2 = l < .5 ? l * (1 + s3) : l + s3 - l * s3;
    var p2 = 2 * l - q2;
    r = hue2rgb(p2, q2, h + 1 / 3);
    g2 = hue2rgb(p2, q2, h);
    b2 = hue2rgb(p2, q2, h - 1 / 3);
  }
  return {
    r: r * 255,
    g: g2 * 255,
    b: b2 * 255
  };
}
function rgbToHsv(r, g2, b2) {
  r = bound01(r, 255);
  g2 = bound01(g2, 255);
  b2 = bound01(b2, 255);
  var max = Math.max(r, g2, b2),
    min = Math.min(r, g2, b2);
  var h,
    s3,
    v2 = max;
  var d = max - min;
  s3 = max === 0 ? 0 : d / max;
  if (max == min) {
    h = 0;
  } else {
    switch (max) {
      case r:
        h = (g2 - b2) / d + (g2 < b2 ? 6 : 0);
        break;
      case g2:
        h = (b2 - r) / d + 2;
        break;
      case b2:
        h = (r - g2) / d + 4;
        break;
    }
    h /= 6;
  }
  return {
    h,
    s: s3,
    v: v2
  };
}
function hsvToRgb(h, s3, v2) {
  h = bound01(h, 360) * 6;
  s3 = bound01(s3, 100);
  v2 = bound01(v2, 100);
  var i = Math.floor(h),
    f2 = h - i,
    p2 = v2 * (1 - s3),
    q2 = v2 * (1 - f2 * s3),
    t = v2 * (1 - (1 - f2) * s3),
    mod2 = i % 6,
    r = [v2, q2, p2, p2, t, v2][mod2],
    g2 = [t, v2, v2, q2, p2, p2][mod2],
    b2 = [p2, p2, t, v2, v2, q2][mod2];
  return {
    r: r * 255,
    g: g2 * 255,
    b: b2 * 255
  };
}
function rgbToHex(r, g2, b2, allow3Char) {
  var hex = [pad2(Math.round(r).toString(16)), pad2(Math.round(g2).toString(16)), pad2(Math.round(b2).toString(16))];
  if (allow3Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1)) {
    return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0);
  }
  return hex.join("");
}
function rgbaToHex(r, g2, b2, a, allow4Char) {
  var hex = [pad2(Math.round(r).toString(16)), pad2(Math.round(g2).toString(16)), pad2(Math.round(b2).toString(16)), pad2(convertDecimalToHex(a))];
  if (allow4Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1) && hex[3].charAt(0) == hex[3].charAt(1)) {
    return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
  }
  return hex.join("");
}
function rgbaToArgbHex(r, g2, b2, a) {
  var hex = [pad2(convertDecimalToHex(a)), pad2(Math.round(r).toString(16)), pad2(Math.round(g2).toString(16)), pad2(Math.round(b2).toString(16))];
  return hex.join("");
}
function _desaturate(color, amount) {
  amount = amount === 0 ? 0 : amount || 10;
  var hsl = tinycolor(color).toHsl();
  hsl.s -= amount / 100;
  hsl.s = clamp01(hsl.s);
  return tinycolor(hsl);
}
function _saturate(color, amount) {
  amount = amount === 0 ? 0 : amount || 10;
  var hsl = tinycolor(color).toHsl();
  hsl.s += amount / 100;
  hsl.s = clamp01(hsl.s);
  return tinycolor(hsl);
}
function _greyscale(color) {
  return tinycolor(color).desaturate(100);
}
function _lighten(color, amount) {
  amount = amount === 0 ? 0 : amount || 10;
  var hsl = tinycolor(color).toHsl();
  hsl.l += amount / 100;
  hsl.l = clamp01(hsl.l);
  return tinycolor(hsl);
}
function _brighten(color, amount) {
  amount = amount === 0 ? 0 : amount || 10;
  var rgb = tinycolor(color).toRgb();
  rgb.r = Math.max(0, Math.min(255, rgb.r - Math.round(255 * -(amount / 100))));
  rgb.g = Math.max(0, Math.min(255, rgb.g - Math.round(255 * -(amount / 100))));
  rgb.b = Math.max(0, Math.min(255, rgb.b - Math.round(255 * -(amount / 100))));
  return tinycolor(rgb);
}
function _darken(color, amount) {
  amount = amount === 0 ? 0 : amount || 10;
  var hsl = tinycolor(color).toHsl();
  hsl.l -= amount / 100;
  hsl.l = clamp01(hsl.l);
  return tinycolor(hsl);
}
function _spin(color, amount) {
  var hsl = tinycolor(color).toHsl();
  var hue = (hsl.h + amount) % 360;
  hsl.h = hue < 0 ? 360 + hue : hue;
  return tinycolor(hsl);
}
function _complement(color) {
  var hsl = tinycolor(color).toHsl();
  hsl.h = (hsl.h + 180) % 360;
  return tinycolor(hsl);
}
function polyad(color, number5) {
  if (isNaN(number5) || number5 <= 0) {
    throw new Error("Argument to polyad must be a positive number");
  }
  var hsl = tinycolor(color).toHsl();
  var result = [tinycolor(color)];
  var step = 360 / number5;
  for (var i = 1; i < number5; i++) {
    result.push(tinycolor({
      h: (hsl.h + i * step) % 360,
      s: hsl.s,
      l: hsl.l
    }));
  }
  return result;
}
function _splitcomplement(color) {
  var hsl = tinycolor(color).toHsl();
  var h = hsl.h;
  return [tinycolor(color), tinycolor({
    h: (h + 72) % 360,
    s: hsl.s,
    l: hsl.l
  }), tinycolor({
    h: (h + 216) % 360,
    s: hsl.s,
    l: hsl.l
  })];
}
function _analogous(color, results, slices) {
  results = results || 6;
  slices = slices || 30;
  var hsl = tinycolor(color).toHsl();
  var part = 360 / slices;
  var ret = [tinycolor(color)];
  for (hsl.h = (hsl.h - (part * results >> 1) + 720) % 360; --results;) {
    hsl.h = (hsl.h + part) % 360;
    ret.push(tinycolor(hsl));
  }
  return ret;
}
function _monochromatic(color, results) {
  results = results || 6;
  var hsv = tinycolor(color).toHsv();
  var h = hsv.h,
    s3 = hsv.s,
    v2 = hsv.v;
  var ret = [];
  var modification = 1 / results;
  while (results--) {
    ret.push(tinycolor({
      h,
      s: s3,
      v: v2
    }));
    v2 = (v2 + modification) % 1;
  }
  return ret;
}
function flip(o) {
  var flipped = {};
  for (var i in o) {
    if (o.hasOwnProperty(i)) {
      flipped[o[i]] = i;
    }
  }
  return flipped;
}
function boundAlpha(a) {
  a = parseFloat(a);
  if (isNaN(a) || a < 0 || a > 1) {
    a = 1;
  }
  return a;
}
function bound01(n, max) {
  if (isOnePointZero(n)) n = "100%";
  var processPercent = isPercentage(n);
  n = Math.min(max, Math.max(0, parseFloat(n)));
  if (processPercent) {
    n = parseInt(n * max, 10) / 100;
  }
  if (Math.abs(n - max) < 1e-6) {
    return 1;
  }
  return n % max / parseFloat(max);
}
function clamp01(val) {
  return Math.min(1, Math.max(0, val));
}
function parseIntFromHex(val) {
  return parseInt(val, 16);
}
function isOnePointZero(n) {
  return typeof n == "string" && n.indexOf(".") != -1 && parseFloat(n) === 1;
}
function isPercentage(n) {
  return typeof n === "string" && n.indexOf("%") != -1;
}
function pad2(c) {
  return c.length == 1 ? "0" + c : "" + c;
}
function convertToPercentage(n) {
  if (n <= 1) {
    n = n * 100 + "%";
  }
  return n;
}
function convertDecimalToHex(d) {
  return Math.round(parseFloat(d) * 255).toString(16);
}
function convertHexToDecimal(h) {
  return parseIntFromHex(h) / 255;
}
function isValidCSSUnit(color) {
  return !!matchers.CSS_UNIT.exec(color);
}
function stringInputToObject(color) {
  color = color.replace(trimLeft, "").replace(trimRight, "").toLowerCase();
  var named = false;
  if (names[color]) {
    color = names[color];
    named = true;
  } else if (color == "transparent") {
    return {
      r: 0,
      g: 0,
      b: 0,
      a: 0,
      format: "name"
    };
  }
  var match2;
  if (match2 = matchers.rgb.exec(color)) {
    return {
      r: match2[1],
      g: match2[2],
      b: match2[3]
    };
  }
  if (match2 = matchers.rgba.exec(color)) {
    return {
      r: match2[1],
      g: match2[2],
      b: match2[3],
      a: match2[4]
    };
  }
  if (match2 = matchers.hsl.exec(color)) {
    return {
      h: match2[1],
      s: match2[2],
      l: match2[3]
    };
  }
  if (match2 = matchers.hsla.exec(color)) {
    return {
      h: match2[1],
      s: match2[2],
      l: match2[3],
      a: match2[4]
    };
  }
  if (match2 = matchers.hsv.exec(color)) {
    return {
      h: match2[1],
      s: match2[2],
      v: match2[3]
    };
  }
  if (match2 = matchers.hsva.exec(color)) {
    return {
      h: match2[1],
      s: match2[2],
      v: match2[3],
      a: match2[4]
    };
  }
  if (match2 = matchers.hex8.exec(color)) {
    return {
      r: parseIntFromHex(match2[1]),
      g: parseIntFromHex(match2[2]),
      b: parseIntFromHex(match2[3]),
      a: convertHexToDecimal(match2[4]),
      format: named ? "name" : "hex8"
    };
  }
  if (match2 = matchers.hex6.exec(color)) {
    return {
      r: parseIntFromHex(match2[1]),
      g: parseIntFromHex(match2[2]),
      b: parseIntFromHex(match2[3]),
      format: named ? "name" : "hex"
    };
  }
  if (match2 = matchers.hex4.exec(color)) {
    return {
      r: parseIntFromHex(match2[1] + "" + match2[1]),
      g: parseIntFromHex(match2[2] + "" + match2[2]),
      b: parseIntFromHex(match2[3] + "" + match2[3]),
      a: convertHexToDecimal(match2[4] + "" + match2[4]),
      format: named ? "name" : "hex8"
    };
  }
  if (match2 = matchers.hex3.exec(color)) {
    return {
      r: parseIntFromHex(match2[1] + "" + match2[1]),
      g: parseIntFromHex(match2[2] + "" + match2[2]),
      b: parseIntFromHex(match2[3] + "" + match2[3]),
      format: named ? "name" : "hex"
    };
  }
  return false;
}
function validateWCAG2Parms(parms) {
  var level, size;
  parms = parms || {
    level: "AA",
    size: "small"
  };
  level = (parms.level || "AA").toUpperCase();
  size = (parms.size || "small").toLowerCase();
  if (level !== "AA" && level !== "AAA") {
    level = "AA";
  }
  if (size !== "small" && size !== "large") {
    size = "small";
  }
  return {
    level,
    size
  };
}
var trimLeft, trimRight, names, hexNames, matchers;