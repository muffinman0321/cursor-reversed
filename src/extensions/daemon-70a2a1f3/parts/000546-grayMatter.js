function grayMatter(content, options2) {
  return (0, import_gray_matter.default)(content, {
    ...options2,
    engines: {
      ...options2?.engines,
      js: parseJavascriptFrontmatterAsPlaintext,
      javascript: parseJavascriptFrontmatterAsPlaintext
    }
  });
}
function grayMatterStringify(content, data, options2) {
  return import_gray_matter.default.stringify({
    content,
    data: {}
  }, data, options2);
}
function grayMatterFrontmatter(parsed) {
  const rawFrontmatter = (parsed.matter ?? "").trim();
  const language = parsed.language?.toLowerCase();
  if (rawFrontmatter.length > 0 && language !== "js" && language !== "javascript") {
    return `---
${rawFrontmatter}
---`;
  }
  return grayMatterStringify("", parsed.data ?? {}).trim();
}
var import_gray_matter, parseJavascriptFrontmatterAsPlaintext;
var init_gray_matter = __esm({
  "../utils/dist/gray-matter.js"() {
    "use strict";

    import_gray_matter = __toESM(require_gray_matter(), 1);
    parseJavascriptFrontmatterAsPlaintext = () => {
      return {};
    };
  }
});
function normalizeSlashes2(value) {
  return value.trim().replace(/\\/g, "/").replace(/\/{2,}/g, "/");
}
function isAbsoluteOrHomeRelative(normalizedPath) {
  return normalizedPath.startsWith("/") || normalizedPath.startsWith("~") || /^[A-Za-z]:\//.test(normalizedPath) || /^[A-Za-z][A-Za-z0-9+.-]*:/.test(normalizedPath);
}
function hasParentSegment(normalizedPath) {
  return normalizedPath.split("/").some(segment => segment === "..");
}
function stripRoot(normalizedPath, root) {
  const normalizedRoot = normalizeSlashes2(root).replace(/\/+$/, "");
  if (/^([A-Za-z]:)?(\/(home|Users))?$/i.test(normalizedRoot)) {
    return void 0;
  }
  const caseInsensitive = /^[A-Za-z]:(\/|$)/.test(normalizedRoot);
  const pathForCompare = caseInsensitive ? normalizedPath.toLowerCase() : normalizedPath;
  const rootForCompare = caseInsensitive ? normalizedRoot.toLowerCase() : normalizedRoot;
  if (!pathForCompare.startsWith(`${rootForCompare}/`)) {
    return void 0;
  }
  const relative16 = normalizedPath.slice(normalizedRoot.length + 1);
  return relative16.length > 0 && !hasParentSegment(relative16) ? relative16 : void 0;
}
function relativeToWorkspace(normalizedPath, workspacePaths) {
  let best;
  for (const root of workspacePaths) {
    const relative16 = stripRoot(normalizedPath, root);
    if (relative16 !== void 0 && (best === void 0 || relative16.length < best.length)) {
      best = relative16;
    }
  }
  return best;
}
function afterLastAnchor(normalizedPath, anchor) {
  const index = normalizedPath.lastIndexOf(anchor);
  if (index < 0) {
    return void 0;
  }
  const rest = normalizedPath.slice(index + anchor.length);
  return rest.length > 0 && !hasParentSegment(rest) ? rest : void 0;
}
function processHomeDir() {
  try {
    return (0, import_node_os6.homedir)();
  } catch {
    return void 0;
  }
}
function isHomeDirectory(normalizedDir, homeDirOverride) {
  const home = homeDirOverride ?? processHomeDir();
  if (home !== void 0 && home.length > 0) {
    const normalizedHome = normalizeSlashes2(home).replace(/\/+$/, "");
    const windows = /^[A-Za-z]:\//.test(normalizedHome);
    if (windows ? normalizedDir.toLowerCase() === normalizedHome.toLowerCase() : normalizedDir === normalizedHome) {
      return true;
    }
  }
  return /^(\/home\/[^/]+|\/Users\/[^/]+|\/root|[A-Za-z]:\/Users\/[^/]+)$/i.test(normalizedDir);
}
function skillDirAndFile(normalizedPath) {
  const parts = normalizedPath.split("/").filter(part => part.length > 0);
  return parts.slice(-2).join("/");
}
function resolveSkillPathKey(args) {
  const normalizedPath = normalizeSlashes2(args.skillPath).replace(/\/+$/, "");
  if (normalizedPath.length === 0) {
    return void 0;
  }
  if (!isAbsoluteOrHomeRelative(normalizedPath)) {
    const relative16 = normalizedPath.replace(/^(\.\/)+/, "");
    return relative16.length > 0 && !hasParentSegment(relative16) ? relative16 : void 0;
  }
  const workspaceRelative = relativeToWorkspace(normalizedPath, args.workspacePaths ?? []);
  if (workspaceRelative !== void 0) {
    return workspaceRelative;
  }
  const builtin = afterLastAnchor(normalizedPath, "/.cursor/skills-cursor/");
  if (builtin !== void 0) {
    return `builtin:${builtin}`;
  }
  if (normalizedPath.includes("/.cursor/plugins/") || normalizedPath.includes("/.claude/plugins/")) {
    const rest = afterLastAnchor(normalizedPath, "/skills/") ?? skillDirAndFile(normalizedPath);
    const plugin = args.plugin?.trim().replace(/[/:]/g, "-");
    return plugin ? `plugin:${plugin}/${rest}` : `plugin:${rest}`;
  }
  const claude = afterLastAnchor(normalizedPath, "/.claude/skills/");
  if (claude !== void 0) {
    return `claude:${claude}`;
  }
  for (const anchor of ["/.cursor/skills/", "/.agents/skills/"]) {
    const index = normalizedPath.lastIndexOf(anchor);
    const rest = afterLastAnchor(normalizedPath, anchor);
    if (index < 0 || rest === void 0) {
      continue;
    }
    if (isHomeDirectory(normalizedPath.slice(0, index), args.homeDir)) {
      return `user:${rest}`;
    }
    return normalizedPath.slice(index + 1);
  }
  return `unknown:${skillDirAndFile(normalizedPath)}`;
}
function metadataScalar(value) {
  let text4;
  if (typeof value === "string") {
    text4 = value;
  } else if (typeof value === "number" && Number.isFinite(value)) {
    text4 = String(value);
  }
  const trimmed = text4?.trim();
  if (trimmed === void 0 || trimmed.length === 0) {
    return void 0;
  }
  return trimmed.slice(0, MAX_METADATA_VALUE_LENGTH);
}
function readSkillFrontmatterMetadata(content) {
  let data;
  try {
    data = grayMatter(content).data;
  } catch {
    return {};
  }
  if (typeof data !== "object" || data === null) {
    return {};
  }
  const metadata = data.metadata;
  if (typeof metadata !== "object" || metadata === null || Array.isArray(metadata)) {
    return {};
  }
  const record3 = metadata;
  const id = metadataScalar(record3.id);
  const version4 = metadataScalar(record3.version);
  return {
    ...(id !== void 0 ? {
      id
    } : {}),
    ...(version4 !== void 0 ? {
      version: version4
    } : {})
  };
}
async function sha256Hex2(content) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(content));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}
async function computeSkillContentIdentity(content) {
  const skillContentSha256 = await sha256Hex2(content);
  const metadata = readSkillFrontmatterMetadata(content);
  return {
    skillContentSha256,
    ...(metadata.id !== void 0 ? {
      skillMetadataId: metadata.id
    } : {}),
    ...(metadata.version !== void 0 ? {
      skillMetadataVersion: metadata.version
    } : {})
  };
}
var import_node_os6, MAX_METADATA_VALUE_LENGTH;
var init_skill_identity = __esm({
  "../agent/dist/utils/skill-identity.js"() {
    "use strict";

    import_node_os6 = require("node:os");
    init_gray_matter();
    MAX_METADATA_VALUE_LENGTH = 256;
  }
});
function skillCatalogBudgetStrategyToTruncation(strategy) {
  if (strategy === void 0) {
    return "none";
  }
  return strategy;
}
async function resolveCurrentTurnUserMessageText(ctx, stateHandler) {
  const turnRef = stateHandler?.turns.at(-1);
  if (turnRef === void 0) {
    return void 0;
  }
  const turn = await turnRef.get(ctx);
  if (turn.userMessage === void 0) {
    return void 0;
  }
  const userMessage = await turn.userMessage.get(ctx);
  if (userMessage.isSimulatedMsg === true) {
    return void 0;
  }
  return userMessage.text.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
}
function userMessageMentionsSkill(args) {
  const skillName = args.skillId.toLowerCase();
  return args.userMessageText.length > 0 && skillName.length > 0 && args.userMessageText.toLowerCase().includes(skillName);
}
function recordSkillApplied(ctx, input) {
  const truncation = input.entrypoint === "manually_attached" ? "bypassed" : skillCatalogBudgetStrategyToTruncation(input.stateHandler?.lastSkillCatalogBudgetStrategy);
  const tracker = getAgentEventTracker(ctx);
  const skillPathKey = input.identityPath !== void 0 ? resolveSkillPathKey({
    skillPath: input.identityPath,
    workspacePaths: input.workspacePaths,
    plugin: input.plugin
  }) : void 0;
  const options2 = {
    skillId: input.skillId,
    skillSource: input.skillSource,
    entrypoint: input.entrypoint,
    userMessageMentionsSkill: input.entrypoint === "agent_read" && input.userMessageText !== void 0 ? userMessageMentionsSkill({
      userMessageText: input.userMessageText,
      skillId: input.skillId
    }) : void 0,
    plugin: input.plugin,
    marketplace: input.marketplace,
    pluginId: input.pluginId,
    marketplaceId: input.marketplaceId,
    ...(input.entrypoint === "agent_read" ? {
      toolCallId: input.toolCallId,
      skillPath: input.skillPath
    } : {}),
    ...(skillPathKey !== void 0 ? {
      skillPathKey
    } : {})
  };
  const skillContent = input.skillContent;
  if (skillContent === void 0 || skillContent.length === 0) {
    tracker.trackSkillApplied(ctx, options2);
  } else {
    void computeSkillContentIdentity(skillContent).then(identity => tracker.trackSkillApplied(ctx, {
      ...options2,
      ...identity
    }), () => tracker.trackSkillApplied(ctx, options2)).catch(() => void 0);
  }
  skillApplied.increment(ctx, 1, {
    truncation,
    skill_source: input.skillSource,
    entrypoint: input.entrypoint
  });
}
var skillApplied, agentEventTrackerKey, getAgentEventTracker;
var init_event_tracking = __esm({
  "../agent/dist/utils/event-tracking.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_dist12();
    init_skill_identity();
    skillApplied = createCounter("skill.applied", {
      description: "Skill applications (e.g. SKILL.md reads), tagged by the catalog truncation that ran for the current turn, the skill source, and the entrypoint that triggered the application",
      labelNames: ["truncation", "skill_source", "entrypoint"]
    });
    agentEventTrackerKey = createKey(Symbol("agentEventTracker"), {
      trackUnfinishedTodos: () => {},
      trackUnfinishedTodosWhenCreatedTodos: () => {},
      trackUnfinishedTodosWhenHadUnfinishedTodosAtStart: () => {},
      trackSummarizationTriggered: () => {},
      trackSummaryLifecycle: () => {},
      trackPromptTokens: () => {},
      trackNumberOfToolCalls: () => {},
      trackToolCallStarted: () => {},
      trackToolCallResult: () => {},
      trackComputerUseExecution: () => {},
      trackRecordScreenExecution: () => {},
      trackLoopDetected: () => {},
      trackSubagentCreated: () => {},
      trackSubagentCompleted: () => {},
      trackShellSandboxResult: () => {},
      trackSkillUsed: () => {},
      trackSkillApplied: () => {},
      trackHookExecuted: () => {},
      trackSmartModeClassifierCall: () => {},
      trackUnauthorizedAccessJudgeVerdict: () => {},
      trackPlanModeModelFinished: () => {},
      trackMcpToolCall: () => {},
      trackMcpToolCallResult: () => {},
      trackContextInjectionLifecycle: () => {}
    });
    getAgentEventTracker = ctx => {
      return ctx.get(agentEventTrackerKey);
    };
  }
});
var BOX_DRAWING_CHARS, BINARY_LIKE_MULTI_LINE_MIN_REPETITIONS, BINARY_LIKE_MULTI_LINE_MIN_P_TIMES_K, BINARY_LIKE_MULTI_LINE_MIN_TOTAL_CHARS, BINARY_LIKE_SINGLE_LINE_MIN_P_TIMES_K, SingleMessageLoopDetector;
var init_single_message_loop_detector = __esm({
  "../agent/dist/loop-detection/single-message-loop-detector.js"() {
    "use strict";

    BOX_DRAWING_CHARS = new Set(["\u2500", "\u2501", "\u2550", "-", "_", "\u2502", "\u2503", "\u2551", "|", "\u250C", "\u2510", "\u2514", "\u2518", "\u2554", "\u2557", "\u255A", "\u255D", "\u250F", "\u2513", "\u2517", "\u251B", "\u2553", "\u2556", "\u2559", "\u255C", "\u251C", "\u2524", "\u252C", "\u2534", "\u253C", "\u255F", "\u2562", "\u2564", "\u2567", "\u256B", "\u2560", "\u2563", "\u2566", "\u2569", "\u256C", "\u255E", "\u2561", "\u2565", "\u2568", "\u256A", "+"]);
    BINARY_LIKE_MULTI_LINE_MIN_REPETITIONS = 16;
    BINARY_LIKE_MULTI_LINE_MIN_P_TIMES_K = 16;
    BINARY_LIKE_MULTI_LINE_MIN_TOTAL_CHARS = 384;
    BINARY_LIKE_SINGLE_LINE_MIN_P_TIMES_K = 256;
    SingleMessageLoopDetector = class {
      constructor(config2, hooks) {
        this.config = config2;
        this.hooks = hooks;
        this.currentLine = "";
        this.insideCodeFence = false;
        this.startIdx = 0;
        this.lineCount = 0;
        this.detectedMultiLinePattern = null;
        this.multiLinePeriodMatchRunLengths = [];
        this.detectedSingleLineLoop = null;
        this.periodMatchRunLengths = [];
        this.didTimeout = false;
        const configuredMaxCheckTimeMs = this.config.maxCheckTimeMs();
        this.MULTI_LINE_LOOP_MIN_REPETITIONS = this.config.multiLineLoopMinRepetitions();
        this.MAX_LINE_LENGTH = this.config.maxLineLength();
        this.MAX_CHECK_TIME_MS = configuredMaxCheckTimeMs > 0 ? configuredMaxCheckTimeMs : Number.POSITIVE_INFINITY;
        this.MAX_LINE_QUEUE_SIZE = 50 * this.MULTI_LINE_LOOP_MIN_REPETITIONS;
        this.SINGLE_LINE_LOOP_MIN_REPETITIONS = this.config.singleLineLoopMinRepetitions();
        this.SINGLE_LINE_LOOP_MIN_P_TIMES_K = this.config.singleLineLoopMinPTimesK();
        this.SINGLE_LINE_LOOP_MAX_P_LIMIT = this.config.singleLineLoopMaxP();
        this.lineBuffer = new Array(this.MAX_LINE_QUEUE_SIZE);
        this.periodMatchRunLengths = new Array(this.SINGLE_LINE_LOOP_MAX_P_LIMIT + 1).fill(0);
        this.multiLinePeriodMatchRunLengths = new Array(this.MAX_LINE_QUEUE_SIZE + 1).fill(0);
      }
      loopDetected() {
        return this.detectedSingleLineLoop !== null || this.detectedMultiLinePattern !== null;
      }
      timedOut() {
        return this.didTimeout;
      }
      isBoxBorderLine(line) {
        let boxCharCount = 0;
        let totalNonWhitespace = 0;
        for (const char of line) {
          if (char !== " " && char !== "	") {
            totalNonWhitespace++;
          }
          if (BOX_DRAWING_CHARS.has(char)) {
            boxCharCount++;
          }
        }
        if (totalNonWhitespace === 0) {
          return false;
        }
        return boxCharCount / totalNonWhitespace >= .8;
      }
      isBinaryLikeLine(line) {
        let hasBit = false;
        for (const char of line) {
          if (char === "0" || char === "1") {
            hasBit = true;
            continue;
          }
          if (char === " " || char === "	" || char === "_" || char === ":" || char === "|" || char === "." || char === "-") {
            continue;
          }
          return false;
        }
        return hasBit;
      }
      isBinaryLikeMultiLineRoot(period) {
        const startOfRoot = this.lineCount - period;
        for (let j2 = startOfRoot; j2 < this.lineCount; j2++) {
          if (!this.isBinaryLikeLine(this.getLineAt(j2))) {
            return false;
          }
        }
        return true;
      }
      addText({
        newText,
        caller
      }) {
        if (this.loopDetected() || this.didTimeout) {
          return this.loopDetected();
        }
        const deadlineMs = performance.now() + this.MAX_CHECK_TIME_MS;
        for (const char of newText) {
          if (char === "\n") {
            this.updateCodeFenceStateOnLineEnd(this.currentLine);
            if (this.currentLine.trim().length > 0 && !this.isBoxBorderLine(this.currentLine)) {
              this.addLineToQueue(this.currentLine);
              const detectedPattern = this.checkForMultiLineLoop({
                caller,
                deadlineMs
              });
              if (this.didTimeout) {
                return false;
              }
              if (detectedPattern !== null) {
                this.detectedMultiLinePattern = detectedPattern;
                return true;
              }
            }
            this.currentLine = "";
            this.periodMatchRunLengths.fill(0);
          } else {
            if (this.currentLine.length >= this.MAX_LINE_LENGTH) {
              continue;
            }
            this.currentLine += char;
            const startTime = performance.now();
            if (!this.isBoxBorderLine(this.currentLine) && !/\s/.test(char)) {
              const pos = this.currentLine.length - 1;
              const maxP = Math.min(this.SINGLE_LINE_LOOP_MAX_P_LIMIT, pos);
              const minReps = this.insideCodeFence ? this.config.singleLineLoopMinRepetitionsInCodeFence() : this.SINGLE_LINE_LOOP_MIN_REPETITIONS;
              let minPTimesK = this.insideCodeFence ? this.config.singleLineLoopMinPTimesKInCodeFence() : this.SINGLE_LINE_LOOP_MIN_P_TIMES_K;
              if (this.isBinaryLikeLine(this.currentLine)) {
                minPTimesK = Math.max(minPTimesK, BINARY_LIKE_SINGLE_LINE_MIN_P_TIMES_K);
              }
              for (let p2 = 1; p2 <= maxP; p2++) {
                if ((p2 & 31) === 0 && this.markTimedOutIfNeeded({
                  caller,
                  deadlineMs,
                  phase: "single_line",
                  startTime
                })) {
                  return false;
                }
                if (this.currentLine[pos] === this.currentLine[pos - p2]) {
                  const matched = ++this.periodMatchRunLengths[p2];
                  const repetitions = Math.floor(matched / p2) + 1;
                  const pTimesK = p2 * repetitions;
                  if (repetitions >= minReps && pTimesK >= minPTimesK) {
                    if (this.hooks?.onSingleLineCheck) {
                      this.hooks.onSingleLineCheck({
                        latencyMs: performance.now() - startTime,
                        result: "loop_detected_single_line_substring",
                        caller
                      });
                    }
                    const root = this.currentLine.slice(this.currentLine.length - p2, this.currentLine.length);
                    this.detectedSingleLineLoop = {
                      start: this.currentLine.length - p2,
                      period: p2,
                      repetitions,
                      root
                    };
                    return true;
                  }
                } else {
                  this.periodMatchRunLengths[p2] = 0;
                }
              }
              if (this.hooks?.onSingleLineCheck) {
                this.hooks.onSingleLineCheck({
                  latencyMs: performance.now() - startTime,
                  result: "no_loop_detected_single_line_substring",
                  caller
                });
              }
            }
          }
        }
        return false;
      }
      addLineToQueue(line) {
        const insertIdx = (this.startIdx + this.lineCount) % this.MAX_LINE_QUEUE_SIZE;
        this.lineBuffer[insertIdx] = line;
        if (this.lineCount < this.MAX_LINE_QUEUE_SIZE) {
          this.lineCount++;
        } else {
          this.startIdx = (this.startIdx + 1) % this.MAX_LINE_QUEUE_SIZE;
        }
      }
      getLineAt(logicalIndex) {
        const physicalIndex = (this.startIdx + logicalIndex) % this.MAX_LINE_QUEUE_SIZE;
        return this.lineBuffer[physicalIndex];
      }
      checkForMultiLineLoop({
        caller,
        deadlineMs
      }) {
        const startTime = performance.now();
        const currentLine = this.getLineAt(this.lineCount - 1);
        const maxPeriod = Math.min(this.lineCount - 1, this.MAX_LINE_QUEUE_SIZE - 1);
        for (let p2 = 1; p2 <= maxPeriod; p2++) {
          if ((p2 & 7) === 0 && this.markTimedOutIfNeeded({
            caller,
            deadlineMs,
            phase: "multi_line",
            startTime
          })) {
            return null;
          }
          const priorIndex = this.lineCount - 1 - p2;
          const priorLine = this.getLineAt(priorIndex);
          if (currentLine === priorLine) {
            const matched = ++this.multiLinePeriodMatchRunLengths[p2];
            const repetitions = Math.floor(matched / p2) + 1;
            const pTimesK = p2 * repetitions;
            const insideFence = this.insideCodeFence;
            let minReps = insideFence ? this.config.multiLineLoopMinRepetitionsInCodeFence() : this.MULTI_LINE_LOOP_MIN_REPETITIONS;
            let minPTimesK = insideFence ? this.config.multiLineLoopMinPTimesKInCodeFence() : this.config.multiLineLoopMinPTimesK();
            let minTotalChars = insideFence ? this.config.multiLineLoopMinTotalCharsInCodeFence() : this.config.multiLineLoopMinTotalChars();
            if (this.isBinaryLikeMultiLineRoot(p2)) {
              minReps = Math.max(minReps, BINARY_LIKE_MULTI_LINE_MIN_REPETITIONS);
              minPTimesK = Math.max(minPTimesK, BINARY_LIKE_MULTI_LINE_MIN_P_TIMES_K);
              minTotalChars = Math.max(minTotalChars, BINARY_LIKE_MULTI_LINE_MIN_TOTAL_CHARS);
            }
            if (repetitions >= minReps && pTimesK >= minPTimesK) {
              const pattern = [];
              const startOfRoot = this.lineCount - 1 - p2 + 1;
              for (let j2 = startOfRoot; j2 < this.lineCount; j2++) {
                pattern.push(this.getLineAt(j2));
              }
              const rootChars = pattern.reduce((sum, line) => sum + line.length, 0);
              const totalRepeatedChars = rootChars * repetitions;
              if (totalRepeatedChars < minTotalChars) {
                continue;
              }
              this.detectedMultiLinePattern = pattern;
              if (this.hooks?.onMultiLineCheck) {
                this.hooks.onMultiLineCheck({
                  latencyMs: performance.now() - startTime,
                  result: "loop_detected",
                  caller
                });
              }
              return pattern;
            }
          } else {
            this.multiLinePeriodMatchRunLengths[p2] = 0;
          }
        }
        if (this.hooks?.onMultiLineCheck) {
          this.hooks.onMultiLineCheck({
            latencyMs: performance.now() - startTime,
            result: "no_loop_detected",
            caller
          });
        }
        return null;
      }
      markTimedOutIfNeeded({
        caller,
        deadlineMs,
        phase,
        startTime
      }) {
        if (this.didTimeout) {
          return true;
        }
        if (performance.now() < deadlineMs) {
          return false;
        }
        this.didTimeout = true;
        this.hooks?.onTimeout?.({
          latencyMs: performance.now() - startTime,
          phase,
          caller
        });
        return true;
      }
      updateCodeFenceStateOnLineEnd(line) {
        if (line.length === 0) return;
        const matches = line.match(/```+(?!`)/g);
        if (!matches || matches.length === 0) return;
        if (matches.length % 2 === 1) {
          this.insideCodeFence = !this.insideCodeFence;
        }
      }
      getSingleLineLoopInfo() {
        if (!this.detectedSingleLineLoop) return null;
        return {
          pattern: this.detectedSingleLineLoop.root,
          repetitions: this.detectedSingleLineLoop.repetitions,
          period: this.detectedSingleLineLoop.period
        };
      }
      getMultiLineLoopInfo() {
        if (!this.detectedMultiLinePattern) {
          return null;
        }
        return {
          pattern: this.detectedMultiLinePattern.join("\n"),
          repetitions: this.MULTI_LINE_LOOP_MIN_REPETITIONS
        };
      }
      reset() {
        this.currentLine = "";
        this.insideCodeFence = false;
        this.didTimeout = false;
        this.lineCount = 0;
        this.startIdx = 0;
        this.detectedMultiLinePattern = null;
        this.detectedSingleLineLoop = null;
        this.periodMatchRunLengths.fill(0);
        this.multiLinePeriodMatchRunLengths.fill(0);
      }
    };
  }
});
function fingerprintAgentLoopEvidence(loopKind, evidenceParts) {
  const hash = (0, import_node_crypto4.createHash)("sha256");
  hash.update(`${LOOP_EVIDENCE_FINGERPRINT_DOMAIN}:${loopKind}:`);
  for (const part of evidenceParts) {
    hash.update(`${Buffer.byteLength(part, "utf8")}:`);
    hash.update(part, "utf8");
  }
  return hash.digest("hex");
}
function smallestRotation(keys) {
  let best = keys;
  for (let start = 1; start < keys.length; start++) {
    const rotation = [...keys.slice(start), ...keys.slice(0, start)];
    const differs = rotation.findIndex((key, index) => key !== best[index]);
    if (differs !== -1 && rotation[differs] < best[differs]) best = rotation;
  }
  return best;
}
function reportLoopObservation(reporting, observation) {
  if (reporting === void 0) {
    return;
  }
  try {
    reporting.onDetection(observation);
  } catch {}
}
function reportLoopMitigationObservation(reporting, observation) {
  try {
    reporting?.onMitigation?.(observation);
  } catch {}
}
function resolveAgentSingleMessageLoopDetection(config2) {
  if (config2.singleMessageLoopDetection !== void 0) {
    return config2.singleMessageLoopDetection;
  }
  return config2.featureFlags?.nalLoopDetection === true ? {
    responseAction: "retry_once"
  } : void 0;
}
function normalizeAgentSingleMessageLoopDetection(detection) {
  if (detection === void 0 || detection === false) {
    return void 0;
  }
  return detection === true ? {
    responseAction: "retry_once"
  } : detection;
}
function isSingleMessageLoopKind(kind) {
  return SINGLE_MESSAGE_LOOP_KINDS.has(kind);
}
function singleMessageLoopWireInfo(options2) {
  const info2 = {
    [WIRE_LOOP_KIND]: options2.loopKind,
    [WIRE_LOOP_REPETITIONS]: String(options2.repetitions)
  };
  if (options2.period !== void 0) {
    info2[WIRE_LOOP_PERIOD] = String(options2.period);
  }
  return info2;
}
function agentLoopErrorFromConnectError(error3) {
  if (error3 instanceof AgentLoopError) {
    return error3;
  }
  if (error3.code !== Code.FailedPrecondition) {
    return void 0;
  }
  for (const details of error3.findDetails(ErrorDetails)) {
    const info2 = details.details?.additionalInfo ?? {};
    const kind = info2[WIRE_LOOP_KIND];
    const repetitions = Number(info2[WIRE_LOOP_REPETITIONS]);
    if (kind === void 0 || !SINGLE_MESSAGE_LOOP_KINDS.has(kind) || !Number.isFinite(repetitions)) {
      continue;
    }
    const period = info2[WIRE_LOOP_PERIOD];
    return new AgentLoopError({
      loopType: "singleMessage",
      loopKind: kind,
      repetitions,
      period: period === void 0 ? void 0 : Number(period)
    });
  }
  return void 0;
}
function stripThinkingTags(text4) {
  let startIndex = text4.indexOf("<think>");
  while (startIndex !== -1) {
    const endIndex = text4.indexOf("</think>", startIndex);
    if (endIndex === -1) {
      break;
    }
    text4 = text4.slice(0, startIndex) + text4.slice(endIndex + "</think>".length);
    startIndex = text4.indexOf("<think>", startIndex);
  }
  return text4;
}
function extractToolResultTextForLoopDetection(result) {
  if (typeof result === "string") {
    return result.slice(0, LOOP_TOOL_RESULT_TEXT_MAX_CHARS);
  }
  if (Array.isArray(result)) {
    let text4 = "";
    let imageTokens = "";
    for (const part of result) {
      if (typeof part === "string") {
        text4 += part;
      } else if (typeof part === "object" && part !== null) {
        const p2 = part;
        if (p2.type === "text" && typeof p2.text === "string") {
          text4 += p2.text;
        } else if (p2.type === "image") {
          const data = typeof p2.data === "string" ? p2.data : typeof p2.image === "string" ? p2.image : "";
          imageTokens += `<image:${data.length}:${data.slice(0, 256)}>`;
        } else if (typeof p2.type === "string") {
          text4 += `<${p2.type}>`;
        }
      }
      if (text4.length >= LOOP_TOOL_RESULT_TEXT_MAX_CHARS && imageTokens.length >= LOOP_TOOL_RESULT_TEXT_MAX_CHARS) {
        break;
      }
    }
    return text4.slice(0, LOOP_TOOL_RESULT_TEXT_MAX_CHARS) + imageTokens.slice(0, LOOP_TOOL_RESULT_TEXT_MAX_CHARS);
  }
  if (result === null || result === void 0) {
    return "";
  }
  if (typeof result === "object") {
    try {
      return JSON.stringify(result).slice(0, LOOP_TOOL_RESULT_TEXT_MAX_CHARS);
    } catch (_e2) {
      return "";
    }
  }
  return String(result).slice(0, LOOP_TOOL_RESULT_TEXT_MAX_CHARS);
}
function convertCoreMessagesToLoopFormat(messages, options2 = {}) {
  const result = [];
  const callsById = new Map();
  for (const message of messages) {
    if (message.role === "system") {
      continue;
    }
    if (message.role === "tool") {
      const previous = result[result.length - 1];
      if (previous !== void 0 && previous.role === "assistant" && Array.isArray(message.content)) {
        const recorded = message.providerOptions?.cursor?.highLevelToolCallResult;
        const recordedOutput = typeof recorded === "object" && recorded !== null && !Array.isArray(recorded) ? recorded.output : void 0;
        for (const part of message.content) {
          if (typeof part === "object" && part !== null && part.type === "tool-result") {
            if (options2.isWaitToolResult !== void 0) {
              previous.toolResultWaited = previous.toolResultWaited !== false && options2.isWaitToolResult(callsById.get(part.toolCallId) ?? {
                toolName: part.toolName,
                args: void 0
              }, recordedOutput);
            }
            const resultPart = part;
            const source = Array.isArray(resultPart.experimental_content) ? resultPart.experimental_content : resultPart.result;
            previous.toolResultTexts ??= [];
            previous.toolResultTexts.push(extractToolResultTextForLoopDetection(source));
          }
        }
        const transientKind = message.providerOptions?.cursor?.transientKind;
        if (typeof transientKind === "string") {
          previous.transientRetryKinds ??= [];
          previous.transientRetryKinds.push(transientKind);
        }
      }
      continue;
    }
    if (message.role !== "user" && message.role !== "assistant") {
      continue;
    }
    let text4 = "";
    const toolCalls = [];
    if (typeof message.content === "string") {
      text4 = message.content;
    } else if (Array.isArray(message.content)) {
      for (const part of message.content) {
        if (typeof part === "string") {
          text4 += part;
        } else if (typeof part === "object" && part !== null) {
          if ("type" in part) {
            if (part.type === "text" && "text" in part) {
              text4 += part.text;
            } else if (part.type === "tool-call") {
              const toolCallPart = part;
              const call = {
                toolName: toolCallPart.toolName,
                args: toolCallPart.args
              };
              toolCalls.push(call);
              callsById.set(toolCallPart.toolCallId, call);
            }
          }
        }
      }
    }
    const textWithoutThinking = stripThinkingTags(text4).trim();
    result.push({
      role: message.role,
      text: textWithoutThinking,
      toolCalls: toolCalls.length > 0 ? toolCalls : void 0
    });
  }
  return result;
}
function createMessageKey(message, options2 = {}) {
  const {
    ignoreToolArgs = false,
    onlyToolArgs = false,
    normalizeText
  } = options2;
  const text4 = normalizeText === void 0 ? message.text : normalizeText(message.text);
  let toolInfo = "";
  if (message.toolCalls && message.toolCalls.length > 0) {
    toolInfo = message.toolCalls.map(tc => `${tc.toolName}:${tc.args !== null && tc.args !== void 0 ? JSON.stringify(tc.args) : ""}`).sort().join("|");
    if (toolInfo) {
      toolInfo = `<<<TOOLS>>>${toolInfo}`;
    }
  }
  if (onlyToolArgs) {
    return toolInfo;
  }
  if (ignoreToolArgs) {
    return text4;
  }
  return `${text4}${toolInfo}`;
}
function detectPatternInMessages(messageKeys, minRepetitions, minMessageLength) {
  if (messageKeys.length < minRepetitions) {
    return null;
  }
  const newestIdx = messageKeys.length - 1;
  if (messageKeys[newestIdx].length < minMessageLength) {
    return null;
  }
  const periodMatchRunLengths = new Array(newestIdx + 1).fill(0);
  for (let i = 1; i <= newestIdx; i++) {
    for (let p2 = 1; p2 <= i; p2++) {
      periodMatchRunLengths[p2] = messageKeys[i] === messageKeys[i - p2] ? periodMatchRunLengths[p2] + 1 : 0;
    }
  }
  for (let p2 = 1; p2 <= newestIdx; p2++) {
    const matched = periodMatchRunLengths[p2];
    if (Math.floor(matched / p2) >= minRepetitions) {
      return {
        patternLength: p2,
        patternStartIdx: newestIdx - p2 + 1 - matched
      };
    }
  }
  return null;
}
function hasPatternAnywhereInMessages(messageKeys, minRepetitions, minMessageLength) {
  if (messageKeys.length < minRepetitions) {
    return false;
  }
  const maxPeriod = messageKeys.length - 1;
  const periodMatchRunLengths = new Array(maxPeriod + 1).fill(0);
  for (let i = 1; i < messageKeys.length; i++) {
    const currentKey = messageKeys[i];
    for (let p2 = 1; p2 <= Math.min(i, maxPeriod); p2++) {
      const priorIndex = i - p2;
      const priorKey = messageKeys[priorIndex];
      if (currentKey === priorKey) {
        const matched = ++periodMatchRunLengths[p2];
        const repetitions = Math.floor(matched / p2);
        if (currentKey.length >= minMessageLength && repetitions >= minRepetitions) {
          return true;
        }
      } else {
        periodMatchRunLengths[p2] = 0;
      }
    }
  }
  return false;
}
function describePatternRun(params) {
  const {
    keys,
    messages,
    repetitionTolerantTools,
    normalize: normalize6
  } = params;
  const {
    patternStartIdx,
    patternLength
  } = params.pattern;
  const patternMessages = messages.slice(patternStartIdx, patternStartIdx + patternLength);
  const isPureTolerantPattern = repetitionTolerantTools !== void 0 && patternMessages.length > 0 && patternMessages.every(msg => msg.toolCalls !== void 0 && msg.toolCalls.length > 0 && msg.toolCalls.every(tc => repetitionTolerantTools.isTolerantToolCall(tc.toolName, tc.args)));
  const isWaitToolCall = repetitionTolerantTools?.isWaitToolCall;
  const waits = msg => msg.toolResultWaited === true || isWaitToolCall !== void 0 && (msg.toolCalls ?? []).some(tc => isWaitToolCall(tc.toolName, tc.args));
  const occurrenceStarts = runOccurrenceStarts(keys, params.pattern);
  const isPollingPattern = repetitionTolerantTools !== void 0 && occurrenceStarts.length > 0 && occurrenceStarts.every(start => messages.slice(start, start + patternLength).some(waits));
  const occurrenceResults = collectRunOccurrenceResults({
    messages,
    occurrenceStarts,
    patternLength,
    normalize: normalize6
  });
  let identicalPairs = 0;
  for (let i = 1; i < occurrenceResults.length; i++) {
    if (occurrenceResults[i] === occurrenceResults[i - 1]) {
      identicalPairs++;
    }
  }
  const adjacentPairs = Math.max(0, occurrenceResults.length - 1);
  const resultsChanged = identicalPairs < adjacentPairs;
  return {
    isTolerantPattern: isPureTolerantPattern || isPollingPattern,
    resultsChanged,
    everyOccurrenceChanged: adjacentPairs > 0 && identicalPairs === 0,
    noProgress: adjacentPairs > 0 && !resultsChanged && !isPollingPattern
  };
}
function runOccurrenceStarts(keys, {
  patternStartIdx,
  patternLength
}) {
  const unit = keys.slice(patternStartIdx, patternStartIdx + patternLength);
  const starts = [];
  for (let start = patternStartIdx; start + patternLength <= keys.length; start += patternLength) {
    for (let offset = 0; offset < patternLength; offset++) {
      if (keys[start + offset] !== unit[offset]) {
        return starts;
      }
    }
    starts.push(start);
  }
  return starts;
}
function collectRunOccurrenceResults(params) {
  const {
    messages,
    occurrenceStarts,
    patternLength,
    normalize: normalize6
  } = params;
  return occurrenceStarts.map(start => {
    const texts = [];
    for (let offset = 0; offset < patternLength; offset++) {
      for (const text4 of messages[start + offset].toolResultTexts ?? []) {
        texts.push(normalize6 === void 0 ? text4 : normalize6(text4));
      }
      texts.push("");
    }
    return texts.join("\0");
  });
}
function getAgentSingleMessageLoopInfo(detector, channel) {
  const singleLoopInfo = detector.getSingleLineLoopInfo();
  const multiLineLoopInfo = detector.getMultiLineLoopInfo();
  const loopInfo = singleLoopInfo ?? multiLineLoopInfo;
  if (!loopInfo) {
    return null;
  }
  return {
    loopKind: SINGLE_MESSAGE_LOOP_KIND_BY_CHANNEL[channel][singleLoopInfo ? "single_line" : "multi_line"],
    pattern: loopInfo.pattern,
    repetitions: loopInfo.repetitions,
    period: singleLoopInfo?.period
  };
}