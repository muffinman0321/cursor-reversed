function parseClassification(raw) {
  if (typeof raw === "string") {
    return stringToClassification(raw);
  }
  return {
    key: raw.key ? stringToClassification(raw.key) : DataClassification.SAFE,
    value: raw.value ? stringToClassification(raw.value) : DataClassification.SAFE
  };
}
function stringToClassification(str3) {
  switch (str3.toUpperCase()) {
    case "SAFE":
      return DataClassification.SAFE;
    case "CODE":
      return DataClassification.CODE;
    case "PATH":
      return DataClassification.PATH;
    case "CREDENTIALS":
      return DataClassification.CREDENTIALS;
    case "PROVIDER_INFO":
      return DataClassification.PROVIDER_INFO;
    default:
      return DataClassification.CODE;
  }
}
var rawSchema, REDACTION_SCHEMA2;
var init_schema = __esm({
  "../redaction/dist/schema.js"() {
    "use strict";

    init_redactionSchema();
    init_classification();
    rawSchema = REDACTION_SCHEMA;
    REDACTION_SCHEMA2 = Object.fromEntries(Object.entries(rawSchema).map(([msgName, fields]) => [msgName, Object.fromEntries(Object.entries(fields).map(([fieldName, classificationRaw]) => [fieldName, parseClassification(classificationRaw)]))]));
  }
});
var init_schemaValidation = __esm({
  "../redaction/dist/schemaValidation.js"() {
    "use strict";

    init_schema();
  }
});
var init_dist12 = __esm({
  "../redaction/dist/index.js"() {
    "use strict";

    init_classification();
    init_core_message();
    init_factory();
    init_globals();
    init_nal_blob_type_info();
    init_privacy_context();
    init_privacy_mode();
    init_redacted_errors();
    init_schema();
    init_schemaValidation();
    init_shouldRedact();
    init_types4();
  }
});
function toCompactionSegmentTurns(messages) {
  const turns = [];
  for (const redacted of messages) {
    const message = fromRedactedCoreMessage(redacted, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
    switch (message.role) {
      case "system":
        turns.push({
          role: "System",
          text: message.content
        });
        break;
      case "user":
        turns.push({
          role: "Human",
          text: userText(message.content)
        });
        break;
      case "assistant":
        turns.push(assistantTurn(message.content));
        break;
      case "tool":
        for (const part of message.content) {
          turns.push({
            role: "Function",
            text: toolResultText(part.result)
          });
        }
        break;
    }
  }
  return turns;
}
function userText(content) {
  if (typeof content === "string") {
    return content;
  }
  return content.map(part => {
    switch (part.type) {
      case "text":
        return part.text;
      case "image":
        return "[image]";
      case "file":
        return part.mimeType.startsWith("image/") ? "[image]" : "[file]";
    }
  }).join("\n");
}
function assistantTurn(content) {
  if (typeof content === "string") {
    return {
      role: "Assistant",
      text: content,
      toolCalls: []
    };
  }
  let text4 = "";
  const toolCalls = [];
  for (const part of content) {
    if (part.type === "text") {
      text4 += part.text;
    } else if (part.type === "tool-call") {
      toolCalls.push({
        name: part.toolName,
        args: toolArgs(part.args)
      });
    }
  }
  return {
    role: "Assistant",
    text: text4,
    toolCalls
  };
}
function toolArgs(args) {
  let value = args;
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch {
      return {};
    }
  }
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : {};
}
function toolResultText(result) {
  if (typeof result === "string") {
    return result;
  }
  return result === void 0 ? "" : JSON.stringify(result) ?? "";
}
function segmentLabel(index) {
  return String(index).padStart(3, "0");
}
function compactionSegmentFilename(index) {
  return `${SEGMENT_PREFIX}${segmentLabel(index)}.md`;
}
function parseCompactionSegmentIndex(filename) {
  if (!filename.startsWith(SEGMENT_PREFIX) || !filename.endsWith(".md")) {
    return void 0;
  }
  const digits = filename.slice(SEGMENT_PREFIX.length, -".md".length);
  return /^\+?\d+$/.test(digits) ? Number(digits) : void 0;
}
function formatCompactionSegmentsHint(compactionDir) {
  return `

Full verbatim rollouts of previous segments are available at ${compactionDir}/segment_*.md.  See ${compactionDir}/${COMPACTION_INDEX_FILE} for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.`;
}
function utf8ByteLength(text4) {
  let bytes = 0;
  for (let i = 0; i < text4.length; i++) {
    const code = text4.charCodeAt(i);
    if (code < 128) {
      bytes += 1;
    } else if (code < 2048) {
      bytes += 2;
    } else if (code >= 55296 && code <= 56319 && i + 1 < text4.length && isLowSurrogate(text4.charCodeAt(i + 1))) {
      bytes += 4;
      i++;
    } else {
      bytes += 3;
    }
  }
  return bytes;
}
function isLowSurrogate(code) {
  return code >= 56320 && code <= 57343;
}
function truncateChars(text4, max, marker17) {
  let count2 = 0;
  for (let i = 0; i < text4.length; count2++) {
    if (count2 === max) {
      return text4.slice(0, i) + marker17;
    }
    i += text4.codePointAt(i) > 65535 ? 2 : 1;
  }
  return text4;
}
function lastCodePoints(text4, max) {
  let start = text4.length;
  for (let count2 = 0; start > 0 && count2 < max; count2++) {
    start -= start >= 2 && isLowSurrogate(text4.charCodeAt(start - 1)) && text4.charCodeAt(start - 2) >= 55296 && text4.charCodeAt(start - 2) <= 56319 ? 2 : 1;
  }
  return text4.slice(start);
}
function withThousands(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function compareOrdinal(a, b2) {
  return a < b2 ? -1 : a > b2 ? 1 : 0;
}
function argValuePlain(value) {
  return typeof value === "string" ? value : JSON.stringify(value) ?? "null";
}
function quoteDebug(text4) {
  let out = '"';
  for (const ch of text4) {
    switch (ch) {
      case '"':
        out += '\\"';
        break;
      case "\\":
        out += "\\\\";
        break;
      case "\n":
        out += "\\n";
        break;
      case "\r":
        out += "\\r";
        break;
      case "	":
        out += "\\t";
        break;
      case "\0":
        out += "\\0";
        break;
      default:
        {
          const code = ch.codePointAt(0);
          out += code < 32 || code === 127 ? `\\u{${code.toString(16)}}` : ch;
        }
    }
  }
  return `${out}"`;
}
function computeTurnStats(turns) {
  const roleCounts = new Map();
  const toolCounts = new Map();
  const uniqueFiles = new Set();
  let toolErrorCount = 0;
  let lastAssistant = "";
  let verboseByteEstimate = 0;
  for (const turn of turns) {
    roleCounts.set(turn.role, (roleCounts.get(turn.role) ?? 0) + 1);
    verboseByteEstimate += PER_TURN_OVERHEAD_BYTES + utf8ByteLength(turn.text);
    if (turn.role === "Assistant") {
      if (turn.text.length > 0) {
        lastAssistant = turn.text;
      }
      for (const toolCall of turn.toolCalls) {
        toolCounts.set(toolCall.name, (toolCounts.get(toolCall.name) ?? 0) + 1);
        const fileKey = FILE_ARG_KEYS.find(key => {
          const value = toolCall.args[key];
          return typeof value === "string" && value.length > 0;
        });
        if (fileKey !== void 0) {
          uniqueFiles.add(toolCall.args[fileKey]);
        }
        for (const [key, value] of Object.entries(toolCall.args)) {
          verboseByteEstimate += 32 + utf8ByteLength(key) + utf8ByteLength(argValuePlain(value));
        }
      }
    } else if (turn.role === "Function" && (turn.text.startsWith("Error") || turn.text.includes("Failed tool validation"))) {
      toolErrorCount += 1;
    }
  }
  return {
    turnCount: turns.length,
    roleCounts: [...roleCounts].sort(([a], [b2]) => compareOrdinal(a, b2)),
    toolCounts: [...toolCounts].sort(([nameA, a], [nameB, b2]) => b2 - a || compareOrdinal(nameA, nameB)),
    uniqueFiles: [...uniqueFiles].sort(compareOrdinal),
    toolErrorCount,
    verboseByteEstimate,
    lastAssistantExcerpt: lastCodePoints(lastAssistant, LAST_RESPONSE_EXCERPT_CHARS).trim()
  };
}
function renderStatsBlock(stats) {
  const roles = stats.roleCounts.map(([role, n]) => `${role}=${n}`).join(", ");
  const tools = stats.toolCounts.length === 0 ? "(none)" : stats.toolCounts.map(([name17, n]) => `${name17} (${n})`).join(", ");
  const files = stats.uniqueFiles;
  const filesText = files.length === 0 ? "(none)" : files.length <= 8 ? files.join(", ") : `${files.slice(0, 5).join(", ")}, ... and ${files.length - 5} more`;
  let out = "## Turn statistics\n\n";
  out += `- Turns: ${stats.turnCount} (${roles})
`;
  out += `- Tools used: ${tools}
`;
  out += `- Unique target files (${files.length}): ${filesText}
`;
  out += `- Tool errors: ${stats.toolErrorCount}
`;
  out += `- Verbose-render size estimate: ${withThousands(stats.verboseByteEstimate)} B
`;
  if (stats.lastAssistantExcerpt.length > 0) {
    const oneLine = truncateChars(stats.lastAssistantExcerpt.replaceAll("\n", " "), 300, "");
    out += `- Last assistant response excerpt: "${oneLine}"
`;
  }
  return `${out}
`;
}
function renderTurnVerbose(turn, index) {
  return renderTurnParts(turn, index, text4 => text4);
}
function renderTurnBalanced(turn, index) {
  return renderTurnParts(turn, index, (text4, kind) => truncateChars(text4, kind === "text" ? BALANCED_TEXT_CHARS : BALANCED_RESPONSE_CHARS, "... [truncated]"));
}
function renderTurnParts(turn, index, shape) {
  const parts = [`### Turn ${index} (${turn.role})`];
  switch (turn.role) {
    case "Assistant":
      if (turn.text.length > 0) {
        parts.push(shape(turn.text, "text"));
      }
      for (const toolCall of turn.toolCalls) {
        parts.push(`[tool_request: ${toolCall.name}]`);
        for (const [key, value] of Object.entries(toolCall.args)) {
          parts.push(`- ${key}: ${shape(argValuePlain(value), "arg")}`);
        }
      }
      break;
    case "Function":
      parts.push("[tool_response]");
      if (turn.text.length > 0) {
        parts.push(shape(turn.text, "response"));
      }
      break;
    case "System":
    case "Human":
      if (turn.text.length > 0) {
        parts.push(turn.text);
      }
      break;
  }
  return `${parts.join("\n")}
`;
}
function renderTurnSignature(turn, index) {
  switch (turn.role) {
    case "Assistant":
      {
        const signatures = turn.toolCalls.map(toolCall => {
          const key = SIGNATURE_ARG_KEYS.find(candidate => {
            const value = toolCall.args[candidate];
            return typeof value === "string" && value.length > 0;
          });
          const keyArg = key === void 0 ? "" : `${key}=${quoteDebug(truncateChars(toolCall.args[key], 80, "..."))}`;
          return `${toolCall.name}(${keyArg})`;
        });
        const signatureText = signatures.length === 0 ? "(text only)" : signatures.join("  ");
        return `### Turn ${index} (${turn.role})  ${signatureText}
`;
      }
    case "Function":
      return `### Turn ${index} (${turn.role})  [tool_response]
`;
    case "System":
    case "Human":
      return `### Turn ${index} (${turn.role})
`;
  }
}
function renderCompactionSegment(args) {
  const label = segmentLabel(args.index);
  const header = `# HISTORICAL -- DO NOT EDIT
# Record of compaction segment ${label} (detail=${args.detail}) from this same task.
# Use read_file or grep to look up details, but do not modify.

`;
  const metadata = `## Segment metadata
- Index: ${label}
- Turn count: ${args.turns.length}
- Timestamp: ${args.timestamp}

`;
  const statsSection = `${renderStatsBlock(computeTurnStats(args.turns))}
`;
  const summaryBody = args.summary.trim();
  const summarySection = `## Summary (curated by compaction step)

${summaryBody.length === 0 ? "(empty)" : summaryBody}

`;
  const preambleHead = `${header}${metadata}${statsSection}${summarySection}`;
  if (args.detail === "none") {
    return preambleHead;
  }
  const section = TURNS_SECTIONS[args.detail];
  const preamble = `${preambleHead}${section.header}`;
  const budget = Math.max(0, SEGMENT_MAX_BYTES - (utf8ByteLength(preamble) + TRUNCATION_NOTICE.length + PER_TURN_OVERHEAD_BYTES));
  const blocks = [];
  let used = 0;
  let truncatedAt;
  for (const [i, turn] of args.turns.entries()) {
    const block = section.render(turn, i);
    const blockBytes = utf8ByteLength(block);
    if (used + blockBytes > budget) {
      truncatedAt = i;
      break;
    }
    used += blockBytes;
    blocks.push(block);
  }
  let body = blocks.join("\n");
  if (truncatedAt !== void 0) {
    body += TRUNCATION_NOTICE.replace("{limit}", String(SEGMENT_MAX_BYTES)).replace("{omitted}", String(args.turns.length - truncatedAt));
  }
  return `${preamble}${body}`;
}
function renderCompactionIndexRow({
  index,
  turnCount,
  approxBytes,
  keywords
}) {
  const keywordText = keywords.map(keyword => `"${keyword}"`).join(", ");
  return `| ${segmentLabel(index)} | ${compactionSegmentFilename(index)} | ${turnCount} | ${approxBytes} | ${keywordText} |
`;
}
function compactionSegmentByteLength(markdown) {
  return utf8ByteLength(markdown);
}
function extractCompactionKeywords(summary) {
  const start = /^#{0,6}\s*8\.\s+Current Work/m.exec(summary);
  let text4 = summary;
  if (start !== null) {
    const nextHeader = /^#{0,6}\s*\d+\.\s+[A-Z]/gm;
    nextHeader.lastIndex = start.index + start[0].length;
    const end = nextHeader.exec(summary);
    text4 = summary.slice(start.index, end === null ? summary.length : end.index);
  }
  const seen = [];
  for (const match2 of text4.matchAll(/[A-Z][A-Za-z0-9_]{3,}|[a-z][a-z0-9_]{5,}/g)) {
    const keyword = match2[0];
    if (KEYWORD_STOPWORDS.has(keyword.toLowerCase()) || seen.includes(keyword)) {
      continue;
    }
    seen.push(keyword);
    if (seen.length >= 8) {
      break;
    }
  }
  return seen;
}
function formatCompactSummary(summary) {
  let result = summary;
  for (let start = result.indexOf("<analysis>"); start !== -1; start = result.indexOf("<analysis>")) {
    const summaryStart2 = result.indexOf("<summary>");
    const isLeading = summaryStart2 === -1 ? result.slice(0, start).trim().length === 0 : start < summaryStart2 || summaryStart2 + "<summary>".length <= start && result.slice(summaryStart2 + "<summary>".length, start).trim().length === 0;
    if (!isLeading) {
      break;
    }
    const close = result.indexOf("</analysis>", start);
    if (close !== -1) {
      result = result.slice(0, start) + result.slice(close + "</analysis>".length);
      continue;
    }
    const nextSummary = result.indexOf("<summary>", start);
    result = result.slice(0, start) + result.slice(nextSummary === -1 ? result.length : nextSummary);
    break;
  }
  const summaryStart = result.indexOf("<summary>");
  const summaryEnd = result.lastIndexOf("</summary>");
  if (summaryStart !== -1 && summaryEnd !== -1 && summaryEnd > summaryStart) {
    const before = result.slice(0, summaryStart);
    const after = result.slice(summaryEnd + "</summary>".length);
    const inner = stripLeadingScratchpad(result.slice(summaryStart + "<summary>".length, summaryEnd).trim());
    result = `${before}Summary:
${inner}${after}`;
  }
  result = neutralizeCompactionControlTokens(result);
  while (result.includes("\n\n\n")) {
    result = result.replaceAll("\n\n\n", "\n\n");
  }
  return result.trim();
}
function stripLeadingScratchpad(inner) {
  let text4 = inner.trim();
  const lead = text4.replace(/^[#*\-> \t]+/, "");
  const closeAnalysis = text4.lastIndexOf("</analysis>");
  if (!/^[0-9]/.test(lead) && closeAnalysis !== -1) {
    text4 = text4.slice(closeAnalysis + "</analysis>".length).trimStart();
  }
  if (text4.startsWith("<summary>")) {
    text4 = text4.slice("<summary>".length).trimStart();
  }
  return text4;
}
function neutralizeCompactionControlTokens(text4) {
  return text4.replaceAll("</summary>", "<\u200B/summary>").replaceAll("<summary>", "<\u200Bsummary>").replaceAll("</analysis>", "<\u200B/analysis>").replaceAll("<analysis>", "<\u200Banalysis>").replaceAll("</summary_request>", "<\u200B/summary_request>").replaceAll("<summary_request>", "<\u200Bsummary_request>");
}
var COMPACTION_SEGMENTS_DIR, COMPACTION_INDEX_FILE, SEGMENT_PREFIX, SEGMENT_MAX_BYTES, TRUNCATION_NOTICE, BALANCED_TEXT_CHARS, BALANCED_RESPONSE_CHARS, LAST_RESPONSE_EXCERPT_CHARS, PER_TURN_OVERHEAD_BYTES, DEFAULT_COMPACTION_SEGMENT_DETAIL, FILE_ARG_KEYS, SIGNATURE_ARG_KEYS, TURNS_SECTIONS, COMPACTION_INDEX_HEADER, KEYWORD_STOPWORDS;
var init_compaction_segments = __esm({
  "../agent-summarization/dist/compaction-segments.js"() {
    "use strict";

    init_dist12();
    COMPACTION_SEGMENTS_DIR = "compaction";
    COMPACTION_INDEX_FILE = "INDEX.md";
    SEGMENT_PREFIX = "segment_";
    SEGMENT_MAX_BYTES = 5 * 1024 * 1024;
    TRUNCATION_NOTICE = "\n\n[... TRUNCATED at {limit} bytes, {omitted} turns omitted ...]\n";
    BALANCED_TEXT_CHARS = 2e3;
    BALANCED_RESPONSE_CHARS = 500;
    LAST_RESPONSE_EXCERPT_CHARS = 500;
    PER_TURN_OVERHEAD_BYTES = 64;
    DEFAULT_COMPACTION_SEGMENT_DETAIL = "verbose";
    FILE_ARG_KEYS = ["target_file", "file_path", "path", "target_directory"];
    SIGNATURE_ARG_KEYS = [...FILE_ARG_KEYS, "command", "pattern"];
    TURNS_SECTIONS = {
      minimal: {
        header: "## Turn signatures\n\n",
        render: renderTurnSignature
      },
      balanced: {
        header: "## Turns (balanced detail)\n\n",
        render: renderTurnBalanced
      },
      verbose: {
        header: "## Verbatim turns\n\n",
        render: renderTurnVerbose
      }
    };
    COMPACTION_INDEX_HEADER = "# Compaction Segment Index\n\n| Segment | File | Turns | Approx bytes | Keywords |\n|---|---|---|---|---|\n";
    KEYWORD_STOPWORDS = new Set(["section", "summary", "current", "work", "errors", "analysis", "primary", "request", "intent", "technical", "concepts", "pending", "problem", "solving", "include", "outline", "describe", "specific", "messages", "feedback", "snippet", "snippets", "session", "explicit", "thorough", "language", "important", "convention"]);
  }
});
function formatOmittedMessagesPreamble(omittedCount) {
  return `[${omittedCount} message(s) omitted due to size limits; omitted content may appear anywhere in the conversation. See transcript file for full history.]

`;
}
function computeMaxMinFairAllocations(sizes, totalBudget) {
  const n = sizes.length;
  if (n === 0) return [];
  const allocations = new Array(n).fill(0);
  const sortedIndices = Array.from({
    length: n
  }, (_2, i) => i);
  sortedIndices.sort((a, b2) => sizes[a] - sizes[b2]);
  let remainingBudget = totalBudget;
  let remainingCount = n;
  for (const idx of sortedIndices) {
    const fairShare = Math.floor(remainingBudget / remainingCount);
    const actualSize = sizes[idx];
    if (actualSize <= fairShare) {
      allocations[idx] = actualSize;
      remainingBudget -= actualSize;
    } else {
      allocations[idx] = fairShare;
      remainingBudget -= fairShare;
    }
    remainingCount--;
  }
  return allocations;
}
function truncatePreservingUserQuery(entry, maxChars) {
  const regex = /<user_query>[\s\S]*?<\/user_query>/g;
  const matches = [...entry.matchAll(regex)];
  if (matches.length === 0) {
    return entry.slice(0, maxChars);
  }
  const queryBlocks = matches.map(m2 => m2[0]).join("\n");
  if (queryBlocks.length >= maxChars) {
    return queryBlocks.slice(0, maxChars);
  }
  const rest = entry.replace(regex, "").replace(/\n{3,}/g, "\n\n").trim();
  if (rest.length === 0) return queryBlocks;
  const sep12 = "\n";
  const restBudget = maxChars - queryBlocks.length - sep12.length;
  if (restBudget <= 0) return queryBlocks;
  return rest.slice(0, restBudget) + sep12 + queryBlocks;
}
function truncatePromptFairly(params) {
  const {
    ctx,
    serialized,
    roles,
    suffix,
    charBudget,
    minUsefulChars = DEFAULT_MIN_USEFUL_CHARS
  } = params;
  const separator = "\n\n";
  const separatorOverhead = serialized.length > 1 ? (serialized.length - 1) * separator.length : 0;
  const maxPreambleText = formatOmittedMessagesPreamble(serialized.length);
  const contentBudget = Math.max(0, charBudget - suffix.length - separatorOverhead - maxPreambleText.length);
  const sizes = serialized.map(s3 => s3.length);
  const maxMinStartMs = performance.now();
  const allocations = computeMaxMinFairAllocations(sizes, contentBudget);
  computeMaxMinFairAllocationsDurationMs.histogram(ctx, performance.now() - maxMinStartMs);
  const resultParts = [];
  let droppedCount = 0;
  let truncatedCount = 0;
  let fullCount = 0;
  for (let i = 0; i < serialized.length; i++) {
    const allocation = allocations[i];
    const actualSize = sizes[i];
    if (allocation >= actualSize) {
      resultParts.push(serialized[i]);
      fullCount++;
    } else if (allocation < minUsefulChars) {
      droppedCount++;
      resultParts.push(`[omitted ${roles[i]} message, ${actualSize} chars]`);
    } else {
      const entry = serialized[i];
      const note = `
[... truncated, ${entry.length} chars]`;
      const contentAlloc = Math.max(0, allocation - note.length);
      const truncated = roles[i] === "user" ? truncatePreservingUserQuery(entry, contentAlloc) : entry.slice(0, contentAlloc);
      resultParts.push(truncated + note);
      truncatedCount++;
    }
  }
  if (fullCount + truncatedCount === 0) {
    return null;
  }
  return {
    resultParts,
    droppedCount,
    truncatedCount,
    fullCount
  };
}
var MAX_SUMMARIZATION_PROMPT_CHARS, computeMaxMinFairAllocationsDurationMs, DEFAULT_MIN_USEFUL_CHARS;
var init_prompt_truncation = __esm({
  "../agent-summarization/dist/prompt-truncation.js"() {
    "use strict";

    init_dist4();
    MAX_SUMMARIZATION_PROMPT_CHARS = 32e5;
    computeMaxMinFairAllocationsDurationMs = createHistogram("agent.summarization.compute_maxmin_fair_allocations_duration_ms", {
      description: "Wall time to compute max-min fair character allocations during prompt truncation"
    });
    DEFAULT_MIN_USEFUL_CHARS = 200;
  }
});
function getErrorMessage(error3) {
  if (error3 == null) {
    return "unknown error";
  }
  if (typeof error3 === "string") {
    return error3;
  }
  if (error3 instanceof Error) {
    return error3.message;
  }
  return JSON.stringify(error3);
}
var marker, symbol, _a3, _AISDKError, AISDKError, name, marker2, symbol2, _a22, APICallError, name2, marker3, symbol3, _a32, EmptyResponseBodyError, name3, marker4, symbol4, _a4, InvalidArgumentError, name4, marker5, symbol5, _a5, InvalidPromptError, name5, marker6, symbol6, _a6, InvalidResponseDataError, name6, marker7, symbol7, _a7, JSONParseError, name7, marker8, symbol8, _a8, LoadAPIKeyError, name8, marker9, symbol9, _a9, name9, marker10, symbol10, _a10, name10, marker11, symbol11, _a11, name11, marker12, symbol12, _a12, TooManyEmbeddingValuesForCallError, name12, marker13, symbol13, _a13, _TypeValidationError, TypeValidationError, name13, marker14, symbol14, _a14, UnsupportedFunctionalityError;
var init_dist13 = __esm({
  "../../node_modules/.pnpm/@ai-sdk+provider@1.1.3/node_modules/@ai-sdk/provider/dist/index.mjs"() {
    marker = "vercel.ai.error";
    symbol = Symbol.for(marker);
    _AISDKError = class _AISDKError2 extends Error {
      constructor({
        name: name143,
        message,
        cause
      }) {
        super(message);
        this[_a3] = true;
        this.name = name143;
        this.cause = cause;
      }
      static isInstance(error3) {
        return _AISDKError2.hasMarker(error3, marker);
      }
      static hasMarker(error3, marker153) {
        const markerSymbol = Symbol.for(marker153);
        return error3 != null && typeof error3 === "object" && markerSymbol in error3 && typeof error3[markerSymbol] === "boolean" && error3[markerSymbol] === true;
      }
    };
    _a3 = symbol;
    AISDKError = _AISDKError;
    name = "AI_APICallError";
    marker2 = `vercel.ai.error.${name}`;
    symbol2 = Symbol.for(marker2);
    APICallError = class extends AISDKError {
      constructor({
        message,
        url: url2,
        requestBodyValues,
        statusCode,
        responseHeaders,
        responseBody,
        cause,
        isRetryable = statusCode != null && (statusCode === 408 || statusCode === 409 || statusCode === 429 || statusCode >= 500),
        data
      }) {
        super({
          name,
          message,
          cause
        });
        this[_a22] = true;
        this.url = url2;
        this.requestBodyValues = requestBodyValues;
        this.statusCode = statusCode;
        this.responseHeaders = responseHeaders;
        this.responseBody = responseBody;
        this.isRetryable = isRetryable;
        this.data = data;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker2);
      }
    };
    _a22 = symbol2;
    name2 = "AI_EmptyResponseBodyError";
    marker3 = `vercel.ai.error.${name2}`;
    symbol3 = Symbol.for(marker3);
    EmptyResponseBodyError = class extends AISDKError {
      constructor({
        message = "Empty response body"
      } = {}) {
        super({
          name: name2,
          message
        });
        this[_a32] = true;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker3);
      }
    };
    _a32 = symbol3;
    name3 = "AI_InvalidArgumentError";
    marker4 = `vercel.ai.error.${name3}`;
    symbol4 = Symbol.for(marker4);
    InvalidArgumentError = class extends AISDKError {
      constructor({
        message,
        cause,
        argument
      }) {
        super({
          name: name3,
          message,
          cause
        });
        this[_a4] = true;
        this.argument = argument;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker4);
      }
    };
    _a4 = symbol4;
    name4 = "AI_InvalidPromptError";
    marker5 = `vercel.ai.error.${name4}`;
    symbol5 = Symbol.for(marker5);
    InvalidPromptError = class extends AISDKError {
      constructor({
        prompt,
        message,
        cause
      }) {
        super({
          name: name4,
          message: `Invalid prompt: ${message}`,
          cause
        });
        this[_a5] = true;
        this.prompt = prompt;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker5);
      }
    };
    _a5 = symbol5;
    name5 = "AI_InvalidResponseDataError";
    marker6 = `vercel.ai.error.${name5}`;
    symbol6 = Symbol.for(marker6);
    InvalidResponseDataError = class extends AISDKError {
      constructor({
        data,
        message = `Invalid response data: ${JSON.stringify(data)}.`
      }) {
        super({
          name: name5,
          message
        });
        this[_a6] = true;
        this.data = data;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker6);
      }
    };
    _a6 = symbol6;
    name6 = "AI_JSONParseError";
    marker7 = `vercel.ai.error.${name6}`;
    symbol7 = Symbol.for(marker7);
    JSONParseError = class extends AISDKError {
      constructor({
        text: text4,
        cause
      }) {
        super({
          name: name6,
          message: `JSON parsing failed: Text: ${text4}.
Error message: ${getErrorMessage(cause)}`,
          cause
        });
        this[_a7] = true;
        this.text = text4;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker7);
      }
    };
    _a7 = symbol7;
    name7 = "AI_LoadAPIKeyError";
    marker8 = `vercel.ai.error.${name7}`;
    symbol8 = Symbol.for(marker8);
    LoadAPIKeyError = class extends AISDKError {
      constructor({
        message
      }) {
        super({
          name: name7,
          message
        });
        this[_a8] = true;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker8);
      }
    };
    _a8 = symbol8;
    name8 = "AI_LoadSettingError";
    marker9 = `vercel.ai.error.${name8}`;
    symbol9 = Symbol.for(marker9);
    _a9 = symbol9;
    name9 = "AI_NoContentGeneratedError";
    marker10 = `vercel.ai.error.${name9}`;
    symbol10 = Symbol.for(marker10);
    _a10 = symbol10;
    name10 = "AI_NoSuchModelError";
    marker11 = `vercel.ai.error.${name10}`;
    symbol11 = Symbol.for(marker11);
    _a11 = symbol11;
    name11 = "AI_TooManyEmbeddingValuesForCallError";
    marker12 = `vercel.ai.error.${name11}`;
    symbol12 = Symbol.for(marker12);
    TooManyEmbeddingValuesForCallError = class extends AISDKError {
      constructor(options2) {
        super({
          name: name11,
          message: `Too many values for a single embedding call. The ${options2.provider} model "${options2.modelId}" can only embed up to ${options2.maxEmbeddingsPerCall} values per call, but ${options2.values.length} values were provided.`
        });
        this[_a12] = true;
        this.provider = options2.provider;
        this.modelId = options2.modelId;
        this.maxEmbeddingsPerCall = options2.maxEmbeddingsPerCall;
        this.values = options2.values;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker12);
      }
    };
    _a12 = symbol12;
    name12 = "AI_TypeValidationError";
    marker13 = `vercel.ai.error.${name12}`;
    symbol13 = Symbol.for(marker13);
    _TypeValidationError = class _TypeValidationError2 extends AISDKError {
      constructor({
        value,
        cause
      }) {
        super({
          name: name12,
          message: `Type validation failed: Value: ${JSON.stringify(value)}.
Error message: ${getErrorMessage(cause)}`,
          cause
        });
        this[_a13] = true;
        this.value = value;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker13);
      }
      static wrap({
        value,
        cause
      }) {
        return _TypeValidationError2.isInstance(cause) && cause.value === value ? cause : new _TypeValidationError2({
          value,
          cause
        });
      }
    };
    _a13 = symbol13;
    TypeValidationError = _TypeValidationError;
    name13 = "AI_UnsupportedFunctionalityError";
    marker14 = `vercel.ai.error.${name13}`;
    symbol14 = Symbol.for(marker14);
    UnsupportedFunctionalityError = class extends AISDKError {
      constructor({
        functionality,
        message = `'${functionality}' functionality not supported.`
      }) {
        super({
          name: name13,
          message
        });
        this[_a14] = true;
        this.functionality = functionality;
      }
      static isInstance(error3) {
        return AISDKError.hasMarker(error3, marker14);
      }
    };
    _a14 = symbol14;
  }
});
var customAlphabet;
var init_non_secure = __esm({
  "../../node_modules/.pnpm/nanoid@3.3.18/node_modules/nanoid/non-secure/index.js"() {
    customAlphabet = (alphabet, defaultSize = 21) => {
      return (size = defaultSize) => {
        let id = "";
        let i = size | 0;
        while (i-- > 0) {
          id += alphabet[Math.random() * alphabet.length | 0];
        }
        return id;
      };
    };
  }
});
var require_secure_json_parse = __commonJS({
  "../../node_modules/.pnpm/secure-json-parse@2.7.0/node_modules/secure-json-parse/index.js"(exports2, module2) {
    "use strict";

    var hasBuffer = typeof Buffer !== "undefined";
    var suspectProtoRx = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/;
    var suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
    function _parse2(text4, reviver, options2) {
      if (options2 == null) {
        if (reviver !== null && typeof reviver === "object") {
          options2 = reviver;
          reviver = void 0;
        }
      }
      if (hasBuffer && Buffer.isBuffer(text4)) {
        text4 = text4.toString();
      }
      if (text4 && text4.charCodeAt(0) === 65279) {
        text4 = text4.slice(1);
      }
      const obj = JSON.parse(text4, reviver);
      if (obj === null || typeof obj !== "object") {
        return obj;
      }
      const protoAction = options2 && options2.protoAction || "error";
      const constructorAction = options2 && options2.constructorAction || "error";
      if (protoAction === "ignore" && constructorAction === "ignore") {
        return obj;
      }
      if (protoAction !== "ignore" && constructorAction !== "ignore") {
        if (suspectProtoRx.test(text4) === false && suspectConstructorRx.test(text4) === false) {
          return obj;
        }
      } else if (protoAction !== "ignore" && constructorAction === "ignore") {
        if (suspectProtoRx.test(text4) === false) {
          return obj;
        }
      } else {
        if (suspectConstructorRx.test(text4) === false) {
          return obj;
        }
      }
      return filter3(obj, {
        protoAction,
        constructorAction,
        safe: options2 && options2.safe
      });
    }
    function filter3(obj, {
      protoAction = "error",
      constructorAction = "error",
      safe
    } = {}) {
      let next = [obj];
      while (next.length) {
        const nodes = next;
        next = [];
        for (const node of nodes) {
          if (protoAction !== "ignore" && Object.prototype.hasOwnProperty.call(node, "__proto__")) {
            if (safe === true) {
              return null;
            } else if (protoAction === "error") {
              throw new SyntaxError("Object contains forbidden prototype property");
            }
            delete node.__proto__;
          }
          if (constructorAction !== "ignore" && Object.prototype.hasOwnProperty.call(node, "constructor") && Object.prototype.hasOwnProperty.call(node.constructor, "prototype")) {
            if (safe === true) {
              return null;
            } else if (constructorAction === "error") {
              throw new SyntaxError("Object contains forbidden prototype property");
            }
            delete node.constructor;
          }
          for (const key in node) {
            const value = node[key];
            if (value && typeof value === "object") {
              next.push(value);
            }
          }
        }
      }
      return obj;
    }
    function parse10(text4, reviver, options2) {
      const stackTraceLimit = Error.stackTraceLimit;
      Error.stackTraceLimit = 0;
      try {
        return _parse2(text4, reviver, options2);
      } finally {
        Error.stackTraceLimit = stackTraceLimit;
      }
    }
    function safeParse4(text4, reviver) {
      const stackTraceLimit = Error.stackTraceLimit;
      Error.stackTraceLimit = 0;
      try {
        return _parse2(text4, reviver, {
          safe: true
        });
      } catch (_e2) {
        return null;
      } finally {
        Error.stackTraceLimit = stackTraceLimit;
      }
    }
    module2.exports = parse10;
    module2.exports.default = parse10;
    module2.exports.parse = parse10;
    module2.exports.safeParse = safeParse4;
    module2.exports.scan = filter3;
  }
});
function combineHeaders(...headers) {
  return headers.reduce((combinedHeaders, currentHeaders) => ({
    ...combinedHeaders,
    ...(currentHeaders != null ? currentHeaders : {})
  }), {});
}
function convertAsyncIteratorToReadableStream(iterator) {
  return new ReadableStream({
    async pull(controller) {
      try {
        const {
          value,
          done
        } = await iterator.next();
        if (done) {
          controller.close();
        } else {
          controller.enqueue(value);
        }
      } catch (error3) {
        controller.error(error3);
      }
    },
    cancel() {}
  });
}
async function delay2(delayInMs) {
  return delayInMs == null ? Promise.resolve() : new Promise(resolve210 => setTimeout(resolve210, delayInMs));
}