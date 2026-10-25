async function rechunkContextualizeWithNapi(files, codeResults, _options) {
  const {
    ChunkerRouter: ChunkerRouter2
  } = await loadTreeChunkNapi();
  const router = new ChunkerRouter2({
    maxSize: 1
  });
  const parsedFilesMap = new Map();
  for (const f2 of files) {
    try {
      const ft2 = await router.parseFile(getExtension2(f2.relativeWorkspacePath) ?? "", import_node_path91.default.basename(f2.relativeWorkspacePath), f2.contents);
      parsedFilesMap.set(f2.relativeWorkspacePath, ft2);
    } catch {}
  }
  const fileChunksMap = new Map();
  for (const [filePath, ft2] of parsedFilesMap) {
    try {
      const chunks = ft2.chunk(40, 80);
      const ranges = [];
      for (const ch of chunks) {
        const content = ch.content;
        if (!content || content.length === 0) continue;
        const first = content[0].range;
        const last = content[content.length - 1].range;
        ranges.push({
          startLine: first.start.line ?? 0,
          endLine: last.end.line ?? first.start.line ?? 0,
          startByte: first.start.byte ?? 0,
          endByte: last.end.byte ?? 0
        });
      }
      fileChunksMap.set(filePath, ranges);
    } catch {}
  }
  const newCodeResults = [];
  for (const result of codeResults) {
    const filePath = result.codeBlock?.relativeWorkspacePath;
    const originalRange = result.codeBlock?.range;
    if (!filePath || !originalRange || !parsedFilesMap.has(filePath)) {
      newCodeResults.push(result);
      continue;
    }
    const ft2 = parsedFilesMap.get(filePath);
    const rangesForFile = fileChunksMap.get(filePath) ?? [];
    const matchedFileChunks = rangesForFile.filter(r => {
      const chunkStartLine = r.startLine;
      const chunkEndLine = r.endLine;
      const resultStartLine = originalRange.startPosition?.line ?? 0;
      const resultEndLine = originalRange.endPosition?.line ?? 0;
      return chunkStartLine <= resultEndLine && chunkEndLine >= resultStartLine;
    });
    if (matchedFileChunks.length === 0) {
      newCodeResults.push(result);
      continue;
    }
    const byteRanges = matchedFileChunks.map(ch => ({
      start: ch.startByte,
      end: ch.endByte
    }));
    const compressedChunksUntrimmed = ft2.compress(byteRanges, 2, 2);
    const compressedChunks = applyTrimToChunks(compressedChunksUntrimmed);
    const compressedLines = transformContextualizedChunksToLines(compressedChunks)[0];
    const signatureLineSet = new Set(compressedLines.map(l => l.lineNumber));
    const contextualizedChunksUntrimmed = ft2.contextualize(byteRanges);
    const contextualizedChunks = applyTrimToChunks(contextualizedChunksUntrimmed);
    const [contextualizedLines, contextualizedRange] = transformContextualizedChunksToLines(contextualizedChunks);
    const withSignature = contextualizedLines.map(line => signatureLineSet.has(line.lineNumber) ? new DetailedLine({
      ...line,
      isSignature: true
    }) : line);
    const finalLines = cullSignaturesAndTrimLines(withSignature);
    newCodeResults.push({
      score: result.score,
      codeBlock: {
        ...result.codeBlock,
        range: contextualizedRange ?? result.codeBlock?.range,
        detailedLines: finalLines,
        contents: finalLines.map(line => line.text).join("\n")
      }
    });
  }
  return newCodeResults;
}
var import_node_path91, treeChunkNapiPromise;
var init_contextualize = __esm({
  "../agent/dist/tools/core/semantic-search/contextualize.js"() {
    "use strict";

    import_node_path91 = __toESM(require("node:path"), 1);
    init_utils_pb2();
    init_common4();
  }
});
function padString(str3) {
  const padLength = (4 - str3.length % 4) % 4;
  return str3 + PAD_CHAR.repeat(padLength);
}
function unpadString(str3) {
  return str3.replace(new RegExp(`${PAD_CHAR}+$`), "");
}
function deriveKeys(masterKey) {
  const macKey = crypto5.createHash("sha256").update(masterKey).update(Buffer.from([0])).digest();
  const encKey = crypto5.createHash("sha256").update(masterKey).update(Buffer.from([1])).digest();
  return {
    macKey,
    encKey
  };
}
function loadEncryptionScheme(encryptionScheme, key) {
  if (encryptionScheme === "aes-256-ctr") {
    return new V1MasterKeyedEncryptionScheme(key);
  }
  return new PlainTextEncryptionScheme();
}
function decryptPath(path57, scheme) {
  const SEPARATOR_REGEX = /([./\\])/;
  const segments = path57.split(SEPARATOR_REGEX);
  return segments.map(segment => {
    if (SEPARATOR_REGEX.test(segment)) {
      return segment;
    }
    if (segment === "") {
      return segment;
    }
    return scheme.decrypt(segment);
  }).join("");
}
function encryptGlob(glob, scheme) {
  const segments = glob.split(GLOB_SEPARATOR_REGEX);
  return segments.map(segment => {
    if (GLOB_SEPARATOR_REGEX.test(segment)) {
      return segment;
    }
    if (segment === "") {
      return segment;
    }
    if (segment === "**") {
      return "**";
    }
    if (segment.includes("*")) {
      return "*";
    } else {
      return scheme.encrypt(segment);
    }
  }).join("");
}
var crypto5, ENCRYPTION_ALGORITHM, NONCE_LENGTH, PAD_CHAR, GLOB_SEPARATOR_REGEX, V1MasterKeyedEncryptionScheme, PlainTextEncryptionScheme;
var init_encryption = __esm({
  "../agent/dist/tools/core/semantic-search/encryption.js"() {
    "use strict";

    crypto5 = __toESM(require("node:crypto"), 1);
    ENCRYPTION_ALGORITHM = "aes-256-ctr";
    NONCE_LENGTH = 6;
    PAD_CHAR = "\0";
    GLOB_SEPARATOR_REGEX = /([{}/\\.,])/;
    V1MasterKeyedEncryptionScheme = class {
      constructor(masterKeyRaw) {
        this.masterKeyRaw = masterKeyRaw;
        const masterKey = Buffer.from(masterKeyRaw, "base64url");
        const {
          macKey,
          encKey
        } = deriveKeys(masterKey);
        this.macKey = macKey;
        this.encKey = encKey;
      }
      exportKey() {
        return this.masterKeyRaw;
      }
      encrypt(value) {
        const hmac = crypto5.createHmac("sha256", this.macKey);
        hmac.update(value);
        const nonce = hmac.digest().subarray(0, NONCE_LENGTH);
        const expandedNonce = Buffer.concat([nonce, Buffer.alloc(10)]);
        const cipher = crypto5.createCipheriv(ENCRYPTION_ALGORITHM, this.encKey, expandedNonce);
        let encrypted = cipher.update(padString(value), "utf8", "base64url");
        encrypted += cipher.final("base64url");
        return Buffer.concat([nonce, Buffer.from(encrypted, "base64url")]).toString("base64url");
      }
      decrypt(value) {
        const encryptedBuffer = Buffer.from(value, "base64url");
        const nonce = encryptedBuffer.subarray(0, NONCE_LENGTH);
        const expandedNonce = Buffer.concat([nonce, Buffer.alloc(10)]);
        const ciphertext = encryptedBuffer.subarray(NONCE_LENGTH).toString("base64url");
        const decipher = crypto5.createDecipheriv(ENCRYPTION_ALGORITHM, this.encKey, expandedNonce);
        let decrypted = decipher.update(ciphertext, "base64url", "utf8");
        decrypted += decipher.final("utf8");
        return unpadString(decrypted);
      }
    };
    PlainTextEncryptionScheme = class {
      exportKey() {
        return "";
      }
      encrypt(value) {
        return value;
      }
      decrypt(value) {
        return value;
      }
    };
  }
});
function padWithEllipsis(lines2, formattingOptions) {
  if (lines2.length <= 1) return lines2;
  const result = [];
  for (let i = 0; i < lines2.length; i++) {
    result.push(lines2[i]);
    if (i < lines2.length - 1) {
      const currentLineNumber = lines2[i].lineNumber ?? 0;
      const nextLineNumber = lines2[i + 1].lineNumber ?? 0;
      if (nextLineNumber > currentLineNumber + 1) {
        const omittedStartLine = currentLineNumber + 1;
        const omittedEndLine = nextLineNumber - 1;
        let ellipsisText = "...";
        if (formattingOptions.enableLineNumbers === false) {
          if (omittedStartLine === omittedEndLine) {
            ellipsisText = `... (line ${omittedStartLine} omitted)`;
          } else {
            ellipsisText = `... (lines ${omittedStartLine}-${omittedEndLine} omitted)`;
          }
        }
        result.push({
          lineNumber: currentLineNumber + .5,
          text: ellipsisText,
          isSignature: lines2[i].isSignature
        });
      }
    }
  }
  return result;
}
function renderFileWithCodeblockFormatting(fileName, chunks, formattingOptions) {
  const detailedLines = [];
  const seenLineNumbers = new Set();
  for (const chunk of chunks) {
    for (const line of chunk.detailedLines ?? []) {
      if (Number.isInteger(line.lineNumber) && !seenLineNumbers.has(line.lineNumber)) {
        detailedLines.push({
          ...line
        });
        seenLineNumbers.add(line.lineNumber);
      }
    }
  }
  const paddedDetailedLines = padWithEllipsis(detailedLines.sort((a, b2) => (a.lineNumber ?? 0) - (b2.lineNumber ?? 0)), formattingOptions);
  const startLineNumber = detailedLines.at(0)?.lineNumber ?? chunks.at(0)?.range?.startPosition?.line ?? 0;
  const endLineNumber = detailedLines.at(-1)?.lineNumber ?? chunks.at(-1)?.range?.endPosition?.line ?? 0;
  const content = paddedDetailedLines.length > 0 ? paddedDetailedLines.map(line => line.text).join("\n") : chunks.map(chunk => chunk.contents || "").join("\n");
  const formattedChunk = formatCodeBlock({
    formattingOptions,
    content,
    filePath: fileName,
    startLineNumber,
    isFullFile: false,
    tag: SEMANTIC_SEARCH_RESULT_TAG,
    detailedLines: paddedDetailedLines,
    extraAttributes: {
      ...(startLineNumber > 0 && endLineNumber === startLineNumber ? {
        startLine: `${startLineNumber}`
      } : {}),
      ...(startLineNumber > 0 && endLineNumber !== void 0 && endLineNumber !== startLineNumber ? {
        startLine: `${startLineNumber}`,
        endLine: `${endLineNumber}`
      } : {})
    }
  }, {
    addAmountOfOmittedLines: false
  });
  return formattedChunk.trim();
}
function renderFullChunks(chunks, formattingOptions) {
  const grouped = {};
  for (const chunk of chunks) {
    const key = chunk.relativeWorkspacePath ?? "";
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(chunk);
  }
  let chunkString = "";
  for (const [fileName, fileChunks] of Object.entries(grouped)) {
    const formatted = renderFileWithCodeblockFormatting(fileName, fileChunks, formattingOptions);
    chunkString += `${formatted}
`;
  }
  return chunkString;
}
function renderSummarized(chunks, numFullChunks, formattingOptions) {
  if (chunks.length === 0) return "";
  const full = chunks.slice(0, Math.max(0, numFullChunks));
  const filePathsOfFullChunks = new Set(full.map(cb => cb.relativeWorkspacePath));
  const summaries = chunks.slice(numFullChunks).filter(cb => !filePathsOfFullChunks.has(cb.relativeWorkspacePath));
  const fullSection = full.length > 0 ? `${renderFullChunks(full, formattingOptions).trim()}

` : "";
  const summarySection = summaries.map(chunk => renderSummaryChunk(chunk)).join("\n");
  return `${fullSection}${summarySection}`.trim();
}
function renderSummaryChunk(chunk) {
  const path57 = chunk.relativeWorkspacePath ?? "";
  const startLine = chunk.range?.startPosition?.line ?? 0;
  const endLine = chunk.range?.endPosition?.line ?? 0;
  const detailedLines = chunk.detailedLines ?? [];
  const signatureLines = [];
  for (const line of detailedLines.slice(0, 10)) {
    if (line.isSignature) {
      const trimmed = line.text.trim();
      if (trimmed === "" || trimmed === "...") continue;
      if (Number.isInteger(line.lineNumber)) {
        signatureLines.push(`${String(line.lineNumber).padStart(5, " ")}|${line.text}`);
      } else {
        signatureLines.push(line.text);
      }
    } else {
      break;
    }
  }
  const attributes = [`path="${path57}"`];
  if (signatureLines.length > 0) {
    attributes.push('showSignaturesOnly="true"');
  }
  if (startLine > 0) {
    attributes.push(`startLine="${startLine}"`);
  }
  if (endLine > 0 && endLine !== startLine) {
    attributes.push(`endLine="${endLine}"`);
  }
  const openTag = `<search_result ${attributes.join(" ")}>`;
  const closeTag = `</search_result>`;
  if (signatureLines.length > 0) {
    return `${openTag}
${signatureLines.join("\n")}
${closeTag}`;
  } else {
    return `${openTag}${closeTag}`;
  }
}
var SEMANTIC_SEARCH_RESULT_TAG;
var init_format2 = __esm({
  "../agent/dist/tools/core/semantic-search/format.js"() {
    "use strict";

    init_formatting();
    SEMANTIC_SEARCH_RESULT_TAG = "search_result";
  }
});
var descriptionDsv3, EXPLANATION_DESCRIPTION, createParametersSchema2, createParametersSchemaForModelDsv3, createParametersSchemaDsv32, parametersSchemaForModelDsv3, parametersSchemaDsv33;
var init_dsv3 = __esm({
  "../agent/dist/tools/core/semantic-search/prompts/dsv3.js"() {
    "use strict";

    init_zod();
    descriptionDsv3 = `Find snippets of code from the codebase most relevant to the search query.
This is a semantic search tool, so the query should ask for something semantically matching what is needed.
Ask a complete question about what you want to understand. Ask as if talking to a colleague: 'How does X work?', 'What happens when Y?', 'Where is Z handled?
If it makes sense to only search in particular directories, please specify them in the target_directories field (single directory only, no glob patterns).`;
    EXPLANATION_DESCRIPTION = "One sentence explanation as to why this tool is being used, and how it contributes to the goal.";
    createParametersSchema2 = options2 => {
      const baseSchema = external_exports.object({
        explanation: options2.explanationRequired ? external_exports.string().describe(EXPLANATION_DESCRIPTION) : external_exports.string().optional().describe(EXPLANATION_DESCRIPTION),
        query: external_exports.string().describe("A complete question about what you want to understand. Ask as if talking to a colleague: 'How does X work?', 'What happens when Y?', 'Where is Z handled?'"),
        target_directories: external_exports.array(external_exports.string()).describe("Prefix directory paths to limit search scope (single directory only, no glob patterns)"),
        search_only_prs: external_exports.boolean().optional().describe("If true, only search pull requests and return no code results.")
      });
      if (options2.numResultsConfig?.enabled) {
        const topK = options2.numResultsConfig.topK;
        const numResultsSchema = external_exports.number().int().min(1).max(topK).describe(options2.numResultsConfig.required ? `The number of results to return. Must be between 1 and ${topK}.` : `The number of results to return. Defaults to ${topK}. Do not specify a value larger than ${topK}.`);
        return baseSchema.extend({
          num_results: options2.numResultsConfig.required ? numResultsSchema : numResultsSchema.optional()
        });
      }
      return baseSchema;
    };
    createParametersSchemaForModelDsv3 = numResultsConfig => createParametersSchema2({
      explanationRequired: true,
      numResultsConfig
    });
    createParametersSchemaDsv32 = numResultsConfig => createParametersSchema2({
      explanationRequired: false,
      numResultsConfig
    });
    parametersSchemaForModelDsv3 = createParametersSchemaForModelDsv3();
    parametersSchemaDsv33 = createParametersSchemaDsv32();
  }
});
function descriptionLatest(allTools) {
  const semanticSearchName = getRequiredToolName(allTools, "SEMANTIC_SEARCH");
  const grepName = getRequiredToolName(allTools, "GREP");
  const readName = getRequiredToolName(allTools, "READ");
  const globName = getRequiredToolName(allTools, "GLOB");
  return `
\`${semanticSearchName}\`: semantic search that finds code by meaning, not exact text

### When to Use This Tool

Use \`${semanticSearchName}\` when you need to:
- Explore unfamiliar codebases
- Ask "how / where / what" questions to understand behavior
- Find code by meaning rather than exact text

### When NOT to Use

Skip \`${semanticSearchName}\` for:
1. Exact text matches (use \`${grepName}\`)
2. Reading known files (use \`${readName}\`)
3. Simple symbol lookups (use \`${grepName}\`)
4. Find file by name (use \`${globName}\`)

### Examples

<example>
  Query: "Where is interface MyInterface implemented in the frontend?"
<reasoning>
  Good: Complete question asking about implementation location with specific context (frontend).
</reasoning>
</example>

<example>
  Query: "Where do we encrypt user passwords before saving?"
<reasoning>
  Good: Clear question about a specific process with context about when it happens.
</reasoning>
</example>

<example>
  Query: "MyInterface frontend"
<reasoning>
  BAD: Too vague; use a specific question instead. This would be better as "Where is MyInterface used in the frontend?"
</reasoning>
</example>

<example>
  Query: "AuthService"
<reasoning>
  BAD: Single word searches should use \`${grepName}\` for exact text matching instead.
</reasoning>
</example>

<example>
  Query: "What is AuthService? How does AuthService work?"
<reasoning>
  BAD: Combines two separate queries. A single semantic search is not good at looking for multiple things in parallel. Split into separate parallel searches: like "What is AuthService?" and "How does AuthService work?"
</reasoning>
</example>

### Target Directories

- Provide ONE directory or file path; [] searches the whole repo. No globs or wildcards.
  Good:
  - ["backend/api/"]   - focus directory
  - ["src/components/Button.tsx"] - single file
  - [] - search everywhere when unsure
  BAD:
  - ["frontend/", "backend/"] - multiple paths
  - ["src/**/utils/**"] - globs
  - ["*.ts"] or ["**/*"] - wildcard paths

### Search Strategy

1. Start with exploratory queries - semantic search is powerful and often finds relevant context in one go. Begin broad with [] if you're not sure where relevant code is.
2. Review results; if a directory or file stands out, rerun with that as the target.
3. Break large questions into smaller ones (e.g. auth roles vs session storage).
4. For big files (>1K lines) run \`${semanticSearchName}\`, or \`${grepName}\` if you know the exact symbols you're looking for, scoped to that file instead of reading the entire file.

<example>
  Step 1: { "query": "How does user authentication work?", "target_directories": [], "explanation": "Find auth flow" }
  Step 2: Suppose results point to backend/auth/ \u2192 rerun:
          { "query": "Where are user roles checked?", "target_directories": ["backend/auth/"], "explanation": "Find role logic" }
<reasoning>
  Good strategy: Start broad to understand overall system, then narrow down to specific areas based on initial results.
</reasoning>
</example>

<example>
  Query: "How are websocket connections handled?"
  Target: ["backend/services/realtime.ts"]
<reasoning>
  Good: We know the answer is in this specific file, but the file is too large to read entirely, so we use semantic search to find the relevant parts.
</reasoning>
</example>

### Usage
- When full chunk contents are provided, avoid re-reading the exact same chunk contents using the ${readName} tool.
- Sometimes, just the chunk signatures and not the full chunks will be shown. Chunk signatures are usually Class or Function signatures that chunks are contained in. Use the ${readName} or ${grepName} tools to explore these chunks or files if you think they might be relevant.
- When reading chunks that weren't provided as full chunks (e.g. only as line ranges or signatures), you'll sometimes want to expand the chunk ranges to include the start of the file to see imports, expand the range to include lines from the signature, or expand the range to read multiple chunks from a file at once.
`.trim();
}
var createParametersSchemaLatest2, parametersSchemaLatest3;
var init_latest = __esm({
  "../agent/dist/tools/core/semantic-search/prompts/latest.js"() {
    "use strict";

    init_zod();
    init_core2();
    createParametersSchemaLatest2 = numResultsConfig => {
      const baseSchema = external_exports.object({
        query: external_exports.string().describe("A complete question about what you want to understand. Ask as if talking to a colleague: 'How does X work?', 'What happens when Y?', 'Where is Z handled?'"),
        target_directories: external_exports.array(external_exports.string()).describe("Prefix directory paths to limit search scope (single directory only, no glob patterns)")
      });
      if (numResultsConfig?.enabled) {
        const topK = numResultsConfig.topK;
        const numResultsSchema = external_exports.number().int().min(1).max(topK).describe(numResultsConfig.required ? `The number of results to return. Must be between 1 and ${topK}.` : `The number of results to return. Defaults to ${topK}. Do not specify a value larger than ${topK}.`);
        return baseSchema.extend({
          num_results: numResultsConfig.required ? numResultsSchema : numResultsSchema.optional()
        });
      }
      return baseSchema;
    };
    parametersSchemaLatest3 = createParametersSchemaLatest2();
  }
});
function createCodebaseNotFoundError(searchName, allTools, cause) {
  const grepName = allTools?.GREP?.name ?? "Grep";
  const globName = allTools?.GLOB?.name ?? "Glob";
  const readName = allTools?.READ?.name ?? "Read";
  const error3 = new ToolCallUnexpectedEnvironmentError(`Codebase search is unavailable for this conversation because the codebase index could not be found. Do not retry ${searchName}. Use ${grepName}, ${globName}, and ${readName} instead.`);
  if (cause !== void 0) {
    error3.cause = cause;
  }
  return error3;
}
function isCodebaseSearchUnavailableError(error3) {
  const code = getConnectErrorCode(error3);
  if (code !== Code.InvalidArgument && code !== Code.NotFound) {
    return false;
  }
  return collectErrorText(error3).some(text4 => /codebase not found|no codebase found/i.test(text4));
}
function normalizeTargetDirectory(dir, workspacePaths) {
  if (!dir) {
    return dir;
  }
  const normalized = normalizeToUnixPath(dir);
  if (!isAbsolutePath(dir)) {
    return normalized.replace(/^\/+/, "");
  }
  const isWindows5 = /^[a-zA-Z]:\//.test(normalized);
  if (workspacePaths && workspacePaths.length > 0) {
    for (const workspacePath of workspacePaths) {
      const wpNormalized = normalizeToUnixPath(workspacePath).replace(/\/+$/, "");
      const cmpDir = isWindows5 ? normalized.toLowerCase() : normalized;
      const cmpWp = isWindows5 ? wpNormalized.toLowerCase() : wpNormalized;
      if (cmpDir === cmpWp || cmpDir.startsWith(`${cmpWp}/`)) {
        const rel = normalized.substring(wpNormalized.length).replace(/^\/+/, "");
        return rel || ".";
      }
    }
  }
  return normalized.replace(/^[a-zA-Z]:/, "").replace(/^\/+/, "");
}
function toolCallArgsFor2(version4, numResultsConfig) {
  switch (version4) {
    case "dsv3-1018":
      return createParametersSchemaDsv32(numResultsConfig);
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return createParametersSchemaLatest2(numResultsConfig);
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function descriptionFor(version4, allTools) {
  switch (version4) {
    case "cursor-0226":
      return "`SemanticSearch`: semantic search that finds code by meaning, not exact text";
    case "dsv3-1018":
      return descriptionDsv3;
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return descriptionLatest(allTools);
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function createSemanticSearchToolCall(semSearchTool) {
  return new ToolCall({
    tool: {
      case: "semSearchToolCall",
      value: semSearchTool
    }
  });
}
function resultToString9(codeResults, _version, formattingOptions) {
  const codeBlocksRaw = codeResults.map(r => r.codeBlock).filter(r => r !== void 0);
  const emptyMessage = "The semantic search results are empty. Consider using a different search query or using grep search instead to find relevant results.";
  if (codeBlocksRaw.length === 0) {
    return emptyMessage;
  }
  const seen = new Set();
  const codeBlocks = [];
  for (const cb of codeBlocksRaw) {
    const key = `${cb.relativeWorkspacePath}:${cb.range?.startPosition?.line}:${cb.range?.endPosition?.line}`;
    if (!seen.has(key)) {
      seen.add(key);
      codeBlocks.push(cb);
    }
  }
  const content = renderSummarized(codeBlocks, 5, formattingOptions).trim();
  if (content === "") {
    return emptyMessage;
  }
  return `${content}`.trim();
}
var import_node_crypto44, __addDisposableResource99, __disposeResources99, createSemanticSearchTool;
var init_semantic_search = __esm({
  "../agent/dist/tools/core/semantic-search/semantic-search.js"() {
    "use strict";

    import_node_crypto44 = require("node:crypto");
    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_read_exec_pb();
    init_semsearch_tool_pb();
    init_repository_pb();
    init_dist3();
    init_esm3();
    init_common4();
    init_connect_error2();
    init_contextualize();
    init_encryption();
    init_format2();
    init_dsv3();
    init_latest();
    __addDisposableResource99 = function (env, value, async) {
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
    __disposeResources99 = (function (SuppressedError2) {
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
    createSemanticSearchTool = (resourceAccessor, searchImplementation, promptVersion, formattingOptions, numResultsConfig, options2) => {
      const readExecutor = options2?.preferRedactedRead ? resourceAccessor.get(redactedReadExecutorResource) : resourceAccessor.get(readExecutorResource);
      formattingOptions = formattingOptions ?? {
        shouldUseFormatCodeblock: true,
        gpt5StyleLineNumbers: false,
        gpt5CodexCatN: false
      };
      promptVersion = promptVersion ?? "latest";
      let resolvedAllTools;
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource99(env_1, createSpan(parentCtx.withName("semanticSearchExecute")), false);
          const _ctx = spanCtxt.ctx;
          if (!meta.repositoryInfos || meta.repositoryInfos.length === 0) {
            throw new ToolCallUnexpectedEnvironmentError("No codebase index found. Use other search tools.");
          }
          const repositoryInfo = meta.repositoryInfos[0];
          if (!repositoryInfo?.pathEncryptionKey) {
            throw new ToolCallUnexpectedEnvironmentError("Index invalid. Use other search tools.");
          }
          const encryptionScheme = loadEncryptionScheme("aes-256-ctr", repositoryInfo.pathEncryptionKey);
          const normalizedTargetDirectories = (rawArgs.target_directories ?? []).map(dir => normalizeTargetDirectory(dir, meta.workspacePaths));
          const encryptedTargetDirectories = normalizedTargetDirectories.map(dir => encryptGlob(dir, encryptionScheme));
          const toolArgs2 = new SemSearchToolArgs({
            query: rawArgs.query,
            targetDirectories: rawArgs.target_directories ?? []
          });
          const baseToolCall = new SemSearchToolCall({
            args: toolArgs2,
            result: void 0
          });
          const {
            result
          } = await interactionHandler.executeToolCall(spanCtxt.ctx, createSemanticSearchToolCall(baseToolCall), meta.toolCallId, async ctx => {
            await interactionHandler.emitPartialToolCall(spanCtxt.ctx, meta.toolCallId, createSemanticSearchToolCall(new SemSearchToolCall({
              args: new SemSearchToolArgs({
                query: toolArgs2.query,
                targetDirectories: toolArgs2.targetDirectories,
                explanation: "Searching..."
              }),
              result: void 0
            })));
            let searchResults;
            try {
              searchResults = await searchImplementation(ctx, rawArgs.query, meta.repositoryInfos, {
                targetDirectories: encryptedTargetDirectories,
                shouldQueryProd: meta.shouldQueryProd,
                shouldQueryStaging: meta.shouldQueryStaging,
                topK: "num_results" in rawArgs ? rawArgs.num_results : void 0
              });
            } catch (error3) {
              if (isCodebaseSearchUnavailableError(error3)) {
                throw createCodebaseNotFoundError(name17, resolvedAllTools, error3);
              }
              throw error3;
            }
            await interactionHandler.emitPartialToolCall(spanCtxt.ctx, meta.toolCallId, createSemanticSearchToolCall(new SemSearchToolCall({
              args: new SemSearchToolArgs({
                query: toolArgs2.query,
                targetDirectories: toolArgs2.targetDirectories,
                explanation: `Reading...`
              }),
              result: void 0
            })));
            const uniquePaths = [...new Set(searchResults.codeResults.map(r => r.codeBlock?.relativeWorkspacePath ?? ""))].filter(p2 => p2.length > 0);
            const fileReadResults = await Promise.all(uniquePaths.map(async (encryptedPath, _index) => {
              const decryptedPath = decryptPath(encryptedPath, encryptionScheme);
              const execId = generateSeededUuid(`${meta.toolCallId}-${decryptedPath}`);
              const result2 = await readExecutor.execute(ctx, new ReadArgs({
                path: decryptedPath,
                toolCallId: `${meta.toolCallId}-${(0, import_node_crypto44.createHash)("sha256").update(decryptedPath).digest("hex").substring(0, 8)}`
              }), {
                execId
              });
              return {
                encryptedPath,
                decryptedPath,
                result: result2
              };
            }));
            const files = [];
            const encryptedToDecryptedPaths = new Map();
            for (const {
              encryptedPath,
              decryptedPath,
              result: result2
            } of fileReadResults) {
              encryptedToDecryptedPaths.set(encryptedPath, decryptedPath);
              if (result2.result.case === "success" && result2.result.value.output.case === "content") {
                files.push({
                  relativeWorkspacePath: decryptedPath,
                  contents: result2.result.value.output.value
                });
              }
            }
            const successfulDecryptedPaths = new Set(files.map(f2 => f2.relativeWorkspacePath));
            const updatedCodeResults = searchResults.codeResults.map(result2 => {
              const encryptedPath = result2.codeBlock?.relativeWorkspacePath;
              if (!encryptedPath || !result2.codeBlock) {
                return null;
              }
              const decryptedPath = encryptedToDecryptedPaths.get(encryptedPath);
              if (!decryptedPath || !successfulDecryptedPaths.has(decryptedPath)) {
                return null;
              }
              return new CodeResult({
                score: result2.score,
                codeBlock: {
                  ...result2.codeBlock,
                  relativeWorkspacePath: decryptedPath
                }
              });
            }).filter(result2 => result2 !== null);
            const updated = await recontextualizeSearchResults(files, updatedCodeResults);
            searchResults = {
              ...searchResults,
              codeResults: updated
            };
            const output = resultToString9(searchResults.codeResults ?? [], promptVersion, formattingOptions);
            return new SemSearchToolResult({
              result: {
                case: "success",
                value: new SemSearchToolSuccess({
                  results: output,
                  codeResults: searchResults.codeResults
                })
              }
            });
          }, result2 => createSemanticSearchToolCall(new SemSearchToolCall({
            ...baseToolCall,
            result: result2
          })));
          return new SemSearchToolResult({
            result
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources99(env_1);
        }
      };
      const render2 = async (_ctx, {
        result
      }, _props) => {
        switch (result.case) {
          case "success":
            return createStringResult(result.value.results || "");
          case "error":
            return createStringResult(`Error: ${result.value.errorMessage}`);
          default:
            return createStringResult("Unknown error");
        }
      };
      const name17 = promptVersion === "dsv3-1018" ? "codebase_search" : "SemanticSearch";
      const parametersForParsing = toolCallArgsFor2(promptVersion, numResultsConfig);
      const parametersForModel = promptVersion === "dsv3-1018" ? createParametersSchemaForModelDsv3(numResultsConfig) : parametersForParsing;
      return createZodAgentTool("SEMANTIC_SEARCH", {
        name: name17,
        descriptionGenerator: props => {
          resolvedAllTools = props.allTools;
          return descriptionFor(promptVersion, props.allTools);
        },
        parameters: parametersForModel,
        execute: withSafeParsedArgs(parametersForParsing, execute, createSemanticSearchToolCall(new SemSearchToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createSemanticSearchToolCall(new SemSearchToolCall({
            result: new SemSearchToolResult({
              result: {
                case: "error",
                value: new SemSearchToolError({
                  errorMessage: errorMessage4
                })
              }
            })
          }));
        }
      });
    };
  }
});