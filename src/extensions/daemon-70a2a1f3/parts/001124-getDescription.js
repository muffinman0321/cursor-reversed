function getDescription() {
  return `Trace how code was built with AI for files and commits.

Treat this as git blame for AI-built changes: it reveals which conversations produced the code, why it was implemented a certain way, what alternatives were considered, and the intent behind decisions.

When to use this tool:
- The user asks about a file, module, or area of code and wants to understand it deeply -- use this alongside reading the file to add context about how and why it was built.
- Questions about history, evolution, or recent changes to code (e.g. "tell me about this file", "what's changed here recently", "how has this evolved"). For concept-level questions without a specific file (e.g. "how has plan mode evolved?"), first find the relevant files, then use this tool on them.
- Questions about authorship or decision-making (e.g. "who wrote this", "why is it done this way", "what tradeoffs were made").
- Before planning changes to existing code, to understand the intent behind the current implementation and avoid undoing deliberate design decisions.
- When used during planning, surface deliberate design decisions, past reversions, and intentional tradeoffs as constraints. Explain how the proposed changes relate to those prior decisions.

Output includes conversation context depth:
- Conversation title / tldr / overview / summary bullets
- Models used across the conversation and commit-linked sections

Query shape policy:
- File-first (\`file_paths\`) when the user anchor is code location. Always pass repository-relative git paths (for example \`backend/server/src/app.ts\`), not absolute workspace paths like \`/Users/.../projects/repo/backend/server/src/app.ts\`.
- Commit-first (\`commit_hashes\`) when the user anchor is a change event or narrative.
- Use both when both anchors are known (high precision, less noise).
- Use \`file_paths\` to compare a bounded set of files; use \`commit_hashes\` for stack/series narrative.
- For \`file_paths\`, pass repository-relative git paths (for example, paths shown in \`git diff\`), not absolute local filesystem paths.

Output strategy:
- Start with \`output_mode: "summary"\` + modest \`max_commits\`.
- Pivot to \`output_mode: "detailed"\` with line ranges once a target section is identified.
- If file query is empty but activity is expected, pivot to commit query.
- If commit query is noisy, add file filters.

Transcript fallback:
- If transcript pointers/context are available and you need deeper decision narrative, inspect transcript snippets after this tool (read in chunks, do not read entire transcript files at once).

Returns commit history with conversation-linked lineage details suitable for code archaeology and implementation-intent analysis.
`;
}
var import_node_path84, __addDisposableResource78, __disposeResources78, logger92, CODE_LINEAGE_TOOL_IDENTIFIER2, CODE_LINEAGE_SNAKE_CASE, CODE_LINEAGE_PASCAL_CASE, DEFAULT_CODE_LINEAGE_OUTPUT_MODE, DEFAULT_CODE_LINEAGE_MAX_COMMITS, parametersSchema9, AI_ATTRIBUTION_FILE_THRESHOLD_BYTES, createCodeLineageToolInternal, createCodeLineageTool;
var init_code_lineage = __esm({
  "../agent/dist/tools/core/code-lineage.js"() {
    "use strict";

    import_node_path84 = __toESM(require("node:path"), 1);
    init_dist8();
    init_node2();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_ai_attribution_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource78 = function (env, value, async) {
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
    __disposeResources78 = (function (SuppressedError2) {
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
    logger92 = createLogger("agent/tools/ai-attribution");
    CODE_LINEAGE_TOOL_IDENTIFIER2 = "CODE_LINEAGE";
    CODE_LINEAGE_SNAKE_CASE = "code_lineage";
    CODE_LINEAGE_PASCAL_CASE = "CodeLineage";
    DEFAULT_CODE_LINEAGE_OUTPUT_MODE = "summary";
    DEFAULT_CODE_LINEAGE_MAX_COMMITS = 15;
    parametersSchema9 = external_exports.object({
      file_paths: external_exports.array(external_exports.string()).min(1).optional().describe("File paths to get AI attribution for. Use repository-relative git paths (for example: backend/server/src/app.ts), not absolute workspace paths."),
      start_line: external_exports.number().int().positive().optional().describe("Optional start line (1-indexed). If not provided, gets AI attribution for entire file. Applies to all files."),
      end_line: external_exports.number().int().positive().optional().describe("Optional end line (1-indexed). If not provided, gets AI attribution to end of file. Applies to all files."),
      commit_hashes: external_exports.array(external_exports.string()).min(1).optional().describe("Commit hashes to get AI attribution for. Returns AI conversation summaries for each commit."),
      output_mode: external_exports.enum(["summary", "detailed"]).optional().describe('Controls output shape and verbosity. Use "summary" for conversation-level rollups and "detailed" for per-commit/per-range output.'),
      max_commits: external_exports.number().int().positive().max(200).optional().describe("Optional cap on commits returned after filtering/de-duplication. Must be between 1 and 200."),
      include_line_ranges: external_exports.boolean().optional().describe("When false, omit detailed line ranges from attribution output.")
    }).refine(data => {
      const hasFile = (data.file_paths?.length ?? 0) > 0;
      const hasCommit = (data.commit_hashes?.length ?? 0) > 0;
      return hasFile || hasCommit;
    }, {
      message: "Either file_paths or commit_hashes must be provided"
    });
    AI_ATTRIBUTION_FILE_THRESHOLD_BYTES = 2e4;
    createCodeLineageToolInternal = (aiAttributionService, promptVersion, options2) => {
      const projectFolder = options2?.projectFolder;
      const osPlatform = options2?.osPlatform;
      const resourceAccessor = options2?.resourceAccessor;
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource78(env_1, createSpan(parentCtx.withName("aiAttributionExecute")), false);
          const filePaths = rawArgs.file_paths;
          const normalizedFilePaths = filePaths?.map(filePath => normalizeFilePathForCodeLineage(filePath, projectFolder, osPlatform)) ?? [];
          const commitHashes = rawArgs.commit_hashes;
          const outputMode = rawArgs.output_mode ?? DEFAULT_CODE_LINEAGE_OUTPUT_MODE;
          const maxCommits = rawArgs.max_commits ?? DEFAULT_CODE_LINEAGE_MAX_COMMITS;
          const includeLineRanges = rawArgs.include_line_ranges ?? outputMode === "detailed";
          const args = new AiAttributionArgs({
            filePaths: normalizedFilePaths,
            startLine: rawArgs.start_line,
            endLine: rawArgs.end_line,
            commitHashes: commitHashes ?? [],
            outputMode,
            maxCommits,
            includeLineRanges
          });
          const baseToolCall = new AiAttributionToolCall({
            args,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createAiAttributionToolCall(baseToolCall), meta.toolCallId, async ctx => {
            try {
              logger92.info(ctx, "[ai-attribution] fetching attribution", {
                filePaths,
                normalizedFilePaths,
                startLine: rawArgs.start_line,
                endLine: rawArgs.end_line,
                commitHashes,
                outputMode,
                maxCommits,
                includeLineRanges
              });
              const attributionText = await aiAttributionService(ctx, {
                filePaths: normalizedFilePaths,
                startLine: rawArgs.start_line,
                endLine: rawArgs.end_line,
                commitHashes,
                outputMode,
                maxCommits,
                includeLineRanges
              });
              const contentBytes = Buffer.byteLength(attributionText, "utf8");
              logger92.info(ctx, "[ai-attribution] attribution fetched successfully", {
                filePathsCount: filePaths?.length,
                commitHashesCount: commitHashes?.length,
                attributionLength: attributionText.length,
                contentBytes
              });
              let outputLocation;
              if (projectFolder && resourceAccessor && contentBytes > AI_ATTRIBUTION_FILE_THRESHOLD_BYTES) {
                outputLocation = await writeToAgentToolsFile(ctx, resourceAccessor.get(writeExecutorResource), {
                  content: attributionText,
                  projectDir: projectFolder,
                  osPlatform,
                  toolCallId: meta.toolCallId
                });
              }
              return new AiAttributionResult({
                result: {
                  case: "success",
                  value: new AiAttributionSuccess({
                    attributionText,
                    outputLocation
                  })
                }
              });
            } catch (error3) {
              const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
              logger92.error(ctx, "[ai-attribution] failed to fetch attribution", {
                filePathsCount: filePaths?.length,
                commitHashesCount: commitHashes?.length,
                error: errorMessage4
              });
              return new AiAttributionResult({
                result: {
                  case: "error",
                  value: new AiAttributionError({
                    error: "Failed to fetch AI attribution data. This may be a temporary issue - please try again later."
                  })
                }
              });
            }
          }, result2 => createAiAttributionToolCall(new AiAttributionToolCall({
            ...baseToolCall,
            result: result2
          })));
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources78(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        if (result.result.case === "success") {
          const successValue = result.result.value;
          if (successValue.outputLocation) {
            return createStringResult(describeOutputLocation(successValue.outputLocation, {
              leadText: "AI attribution output"
            }));
          }
        }
        return createStringResult(resultToString2(result));
      };
      const name17 = getToolName2(promptVersion);
      const description3 = getDescription();
      return createZodAgentTool(CODE_LINEAGE_TOOL_IDENTIFIER2, {
        name: name17,
        descriptionGenerator: _props => description3,
        parameters: parametersSchema9,
        execute: withSafeParsedArgs(parametersSchema9, execute, createAiAttributionToolCall(new AiAttributionToolCall())),
        render: render2,
        serializeError: _error => {
          return createAiAttributionToolCall(new AiAttributionToolCall({
            result: new AiAttributionResult({
              result: {
                case: "error",
                value: new AiAttributionError({
                  error: "Failed to fetch AI attribution data. This may be a temporary issue - please try again later."
                })
              }
            })
          }));
        }
      });
    };
    createCodeLineageTool = (aiAttributionService, promptVersion, options2) => createCodeLineageToolInternal(aiAttributionService, promptVersion ?? "latest", options2);
  }
});
var require_package = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/package.json"(exports2, module2) {
    module2.exports = {
      name: "piscina",
      version: "4.9.4",
      description: "A fast, efficient Node.js Worker Thread Pool implementation",
      main: "./dist/main.js",
      types: "./dist/index.d.ts",
      exports: {
        types: "./dist/index.d.ts",
        import: "./dist/esm-wrapper.mjs",
        require: "./dist/main.js"
      },
      scripts: {
        build: "tsc && gen-esm-wrapper . dist/esm-wrapper.mjs",
        lint: 'standardx "**/*.{ts,mjs,js,cjs}" | snazzy',
        test: "c8 tap",
        "test:ci": "npm run lint && npm run build && npm run test:coverage",
        "test:coverage": "c8 --reporter=lcov tap --cov",
        prepack: "npm run build",
        bench: "npm run bench:taskqueue && npm run bench:piscina",
        "bench:piscina": "npm run benchmark:piscina-default &&npm run benchmark:piscina-fixed-queue && npm run benchmark:piscina-comparison",
        "bench:taskqueue": "npm run benchmark:queue-comparison",
        "benchmark:piscina-default": "node benchmark/simple-benchmark.js",
        "benchmark:piscina-fixed-queue": "node benchmark/simple-benchmark-fixed-queue.js",
        "benchmark:piscina-comparison": "node benchmark/piscina-queue-comparison.js",
        "benchmark:queue-comparison": "node benchmark/queue-comparison.js"
      },
      repository: {
        type: "git",
        url: "git+https://github.com/piscinajs/piscina.git"
      },
      keywords: ["fast", "worker threads", "thread pool", "wade wilson"],
      author: "James M Snell <jasnell@gmail.com>",
      contributors: ["Anna Henningsen <anna@addaleax.net>", "Matteo Collina <matteo.collina@gmail.com>"],
      license: "MIT",
      devDependencies: {
        "@types/node": "^22.4.1",
        "@typescript-eslint/eslint-plugin": "^6.9.0",
        "@typescript-eslint/parser": "^6.9.0",
        "abort-controller": "^3.0.0",
        c8: "^10.1.2",
        "concat-stream": "^2.0.0",
        "gen-esm-wrapper": "^1.1.1",
        snazzy: "^9.0.0",
        standardx: "^7.0.0",
        tap: "^16.3.7",
        tinybench: "^2.8.0",
        "ts-node": "^10.9.2",
        typescript: "5.6.2"
      },
      optionalDependencies: {
        "@napi-rs/nice": "^1.0.1"
      },
      eslintConfig: {
        rules: {
          semi: ["error", "always"],
          "no-unused-vars": "off",
          "no-use-before-define": "off",
          "no-unreachable-loop": "off",
          "no-dupe-class-members": "off",
          "@typescript-eslint/no-unused-vars": "error"
        },
        globals: {
          SharedArrayBuffer: true,
          Atomics: true,
          AbortController: true,
          MessageChannel: true
        }
      },
      standardx: {
        parser: "@typescript-eslint/parser",
        plugins: ["@typescript-eslint/eslint-plugin"]
      },
      bugs: {
        url: "https://github.com/piscinajs/piscina/issues"
      },
      homepage: "https://github.com/piscinajs/piscina#readme",
      directories: {
        example: "examples",
        test: "test"
      }
    };
  }
});
var require_symbols6 = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/dist/symbols.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.kFieldCount = exports2.kResponseCountField = exports2.kRequestCountField = exports2.kQueueOptions = exports2.kValue = exports2.kTransferable = exports2.kMovable = void 0;
    exports2.kMovable = Symbol("Piscina.kMovable");
    exports2.kTransferable = Symbol.for("Piscina.transferable");
    exports2.kValue = Symbol.for("Piscina.valueOf");
    exports2.kQueueOptions = Symbol.for("Piscina.queueOptions");
    exports2.kRequestCountField = 0;
    exports2.kResponseCountField = 1;
    exports2.kFieldCount = 2;
  }
});
var require_common3 = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/dist/common.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.commonState = exports2.READY = void 0;
    exports2.isTransferable = isTransferable;
    exports2.isMovable = isMovable;
    exports2.markMovable = markMovable;
    exports2.createHistogramSummary = createHistogramSummary;
    exports2.toHistogramIntegerNano = toHistogramIntegerNano;
    exports2.maybeFileURLToPath = maybeFileURLToPath;
    exports2.getAvailableParallelism = getAvailableParallelism;
    exports2.withNullPrototype = withNullPrototype;
    var node_url_1 = require("node:url");
    var node_os_1 = require("node:os");
    var symbols_1 = require_symbols6();
    exports2.READY = "_WORKER_READY";
    function isTransferable(value) {
      return value != null && typeof value === "object" && symbols_1.kTransferable in value && symbols_1.kValue in value;
    }
    function isMovable(value) {
      return isTransferable(value) && value[symbols_1.kMovable] === true;
    }
    function markMovable(value) {
      Object.defineProperty(value, symbols_1.kMovable, {
        enumerable: false,
        configurable: true,
        writable: true,
        value: true
      });
    }
    exports2.commonState = {
      isWorkerThread: false,
      workerData: void 0
    };
    function createHistogramSummary(histogram) {
      const {
        mean,
        stddev,
        min,
        max
      } = histogram;
      return {
        average: mean / 1e3,
        mean: mean / 1e3,
        stddev,
        min: min / 1e3,
        max: max / 1e3,
        p0_001: histogram.percentile(.001) / 1e3,
        p0_01: histogram.percentile(.01) / 1e3,
        p0_1: histogram.percentile(.1) / 1e3,
        p1: histogram.percentile(1) / 1e3,
        p2_5: histogram.percentile(2.5) / 1e3,
        p10: histogram.percentile(10) / 1e3,
        p25: histogram.percentile(25) / 1e3,
        p50: histogram.percentile(50) / 1e3,
        p75: histogram.percentile(75) / 1e3,
        p90: histogram.percentile(90) / 1e3,
        p97_5: histogram.percentile(97.5) / 1e3,
        p99: histogram.percentile(99) / 1e3,
        p99_9: histogram.percentile(99.9) / 1e3,
        p99_99: histogram.percentile(99.99) / 1e3,
        p99_999: histogram.percentile(99.999) / 1e3
      };
    }
    function toHistogramIntegerNano(milliseconds) {
      return Math.max(1, Math.trunc(milliseconds * 1e3));
    }
    function maybeFileURLToPath(filename) {
      return filename.startsWith("file:") ? (0, node_url_1.fileURLToPath)(new node_url_1.URL(filename)) : filename;
    }
    function getAvailableParallelism() {
      if (typeof node_os_1.availableParallelism === "function") {
        return (0, node_os_1.availableParallelism)();
      }
      try {
        return (0, node_os_1.cpus)().length;
      } catch {
        return 1;
      }
    }
    function withNullPrototype(source, overrides) {
      return Object.assign(Object.create(null), source, overrides);
    }
  }
});
var require_array_queue = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/dist/task_queue/array_queue.js"(exports2) {
    "use strict";

    var __importDefault = exports2 && exports2.__importDefault || function (mod2) {
      return mod2 && mod2.__esModule ? mod2 : {
        "default": mod2
      };
    };
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.ArrayTaskQueue = void 0;
    var node_assert_1 = __importDefault(require("node:assert"));
    var ArrayTaskQueue2 = class {
      constructor() {
        this.tasks = [];
      }
      get size() {
        return this.tasks.length;
      }
      shift() {
        var _a18;
        return (_a18 = this.tasks.shift()) !== null && _a18 !== void 0 ? _a18 : null;
      }
      push(task) {
        this.tasks.push(task);
      }
      remove(task) {
        const index = this.tasks.indexOf(task);
        node_assert_1.default.notStrictEqual(index, -1);
        this.tasks.splice(index, 1);
      }
    };
    exports2.ArrayTaskQueue = ArrayTaskQueue2;
  }
});
var require_fixed_queue2 = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/dist/task_queue/fixed_queue.js"(exports2) {
    "use strict";

    var __importDefault = exports2 && exports2.__importDefault || function (mod2) {
      return mod2 && mod2.__esModule ? mod2 : {
        "default": mod2
      };
    };
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.FixedQueue = void 0;
    var node_assert_1 = __importDefault(require("node:assert"));
    var kSize = 2048;
    var kMask = kSize - 1;
    var FixedCircularBuffer = class {
      constructor() {
        this.bottom = 0;
        this.top = 0;
        this.list = new Array(kSize);
        this.next = null;
      }
      isEmpty() {
        return this.top === this.bottom;
      }
      isFull() {
        return (this.top + 1 & kMask) === this.bottom;
      }
      push(data) {
        this.list[this.top] = data;
        this.top = this.top + 1 & kMask;
      }
      shift() {
        const nextItem = this.list[this.bottom];
        if (nextItem === void 0) {
          return null;
        }
        this.list[this.bottom] = void 0;
        this.bottom = this.bottom + 1 & kMask;
        return nextItem;
      }
      remove(task) {
        const indexToRemove = this.list.indexOf(task);
        node_assert_1.default.notStrictEqual(indexToRemove, -1);
        let curr = indexToRemove;
        while (true) {
          const next = curr + 1 & kMask;
          this.list[curr] = this.list[next];
          if (this.list[curr] === void 0) {
            break;
          }
          if (next === indexToRemove) {
            this.list[curr] = void 0;
            break;
          }
          curr = next;
        }
        this.top = this.top - 1 & kMask;
      }
    };
    var FixedQueue2 = class {
      constructor() {
        this._size = 0;
        this.head = this.tail = new FixedCircularBuffer();
      }
      isEmpty() {
        return this.head.isEmpty();
      }
      push(data) {
        if (this.head.isFull()) {
          this.head = this.head.next = new FixedCircularBuffer();
        }
        this.head.push(data);
        this._size++;
      }
      shift() {
        const tail = this.tail;
        const next = tail.shift();
        if (next !== null) this._size--;
        if (tail.isEmpty() && tail.next !== null) {
          this.tail = tail.next;
          tail.next = null;
        }
        return next;
      }
      remove(task) {
        let prev = null;
        let buffer = this.tail;
        while (true) {
          if (buffer.list.includes(task)) {
            buffer.remove(task);
            this._size--;
            break;
          }
          if (buffer.next === null) break;
          prev = buffer;
          buffer = buffer.next;
        }
        if (buffer.isEmpty()) {
          if (prev === null) {
            if (buffer.next !== null) this.tail = buffer.next;
          } else {
            if (buffer.next === null) {
              this.head = prev;
            } else {
              prev.next = buffer.next;
            }
          }
        }
      }
      get size() {
        return this._size;
      }
    };
    exports2.FixedQueue = FixedQueue2;
  }
});
var require_task_queue = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/dist/task_queue/index.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.TaskInfo = exports2.FixedQueue = exports2.ArrayTaskQueue = void 0;
    exports2.isTaskQueue = isTaskQueue;
    var node_perf_hooks_1 = require("node:perf_hooks");
    var node_async_hooks_1 = require("node:async_hooks");
    var common_1 = require_common3();
    var symbols_1 = require_symbols6();
    var array_queue_1 = require_array_queue();
    Object.defineProperty(exports2, "ArrayTaskQueue", {
      enumerable: true,
      get: function () {
        return array_queue_1.ArrayTaskQueue;
      }
    });
    var fixed_queue_1 = require_fixed_queue2();
    Object.defineProperty(exports2, "FixedQueue", {
      enumerable: true,
      get: function () {
        return fixed_queue_1.FixedQueue;
      }
    });
    function isTaskQueue(value) {
      return typeof value === "object" && value !== null && "size" in value && typeof value.shift === "function" && typeof value.remove === "function" && typeof value.push === "function";
    }
    var taskIdCounter = 0;
    var TaskInfo = class extends node_async_hooks_1.AsyncResource {
      constructor(task, transferList, filename, name17, callback, abortSignal, triggerAsyncId) {
        super("Piscina.Task", {
          requireManualDestroy: true,
          triggerAsyncId
        });
        this.abortListener = null;
        this.workerInfo = null;
        this.callback = callback;
        this.task = task;
        this.transferList = transferList;
        if ((0, common_1.isMovable)(task)) {
          if (this.transferList == null) {
            this.transferList = [];
          }
          this.transferList = this.transferList.concat(task[symbols_1.kTransferable]);
          this.task = task[symbols_1.kValue];
        }
        this.filename = filename;
        this.name = name17;
        this.taskId = taskIdCounter++;
        this.abortSignal = abortSignal;
        this.created = node_perf_hooks_1.performance.now();
        this.started = 0;
      }
      releaseTask() {
        const ret = this.task;
        this.task = null;
        return ret;
      }
      done(err, result) {
        this.runInAsyncScope(this.callback, null, err, result);
        this.emitDestroy();
        if (this.abortSignal && this.abortListener) {
          if ("removeEventListener" in this.abortSignal && this.abortListener) {
            this.abortSignal.removeEventListener("abort", this.abortListener);
          } else {
            this.abortSignal.off("abort", this.abortListener);
          }
        }
      }
      get [symbols_1.kQueueOptions]() {
        return symbols_1.kQueueOptions in this.task ? this.task[symbols_1.kQueueOptions] : null;
      }
      get interface() {
        return {
          taskId: this.taskId,
          filename: this.filename,
          name: this.name,
          created: this.created,
          isAbortable: this.abortSignal !== null,
          [symbols_1.kQueueOptions]: this[symbols_1.kQueueOptions]
        };
      }
    };
    exports2.TaskInfo = TaskInfo;
  }
});
var require_errors3 = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/dist/errors.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.Errors = void 0;
    exports2.Errors = {
      ThreadTermination: () => new Error("Terminating worker thread"),
      FilenameNotProvided: () => new Error("filename must be provided to run() or in options object"),
      TaskQueueAtLimit: () => new Error("Task queue is at limit"),
      NoTaskQueueAvailable: () => new Error("No task queue available and all Workers are busy"),
      CloseTimeout: () => new Error("Close operation timed out")
    };
  }
});
var require_worker_pool = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/dist/worker_pool/index.js"(exports2) {
    "use strict";

    var __importDefault = exports2 && exports2.__importDefault || function (mod2) {
      return mod2 && mod2.__esModule ? mod2 : {
        "default": mod2
      };
    };
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.WorkerInfo = exports2.AsynchronouslyCreatedResourcePool = void 0;
    var node_worker_threads_1 = require("node:worker_threads");
    var node_assert_1 = __importDefault(require("node:assert"));
    var errors_1 = require_errors3();
    var symbols_1 = require_symbols6();
    var AsynchronouslyCreatedResource = class {
      constructor() {
        this.onreadyListeners = [];
      }
      markAsReady() {
        const listeners = this.onreadyListeners;
        (0, node_assert_1.default)(listeners !== null);
        this.onreadyListeners = null;
        for (const listener of listeners) {
          listener();
        }
      }
      isReady() {
        return this.onreadyListeners === null;
      }
      onReady(fn) {
        if (this.onreadyListeners === null) {
          fn();
          return;
        }
        this.onreadyListeners.push(fn);
      }
    };
    var AsynchronouslyCreatedResourcePool = class {
      constructor(maximumUsage) {
        this.pendingItems = new Set();
        this.readyItems = new Set();
        this.maximumUsage = maximumUsage;
        this.onAvailableListeners = [];
      }
      add(item) {
        this.pendingItems.add(item);
        item.onReady(() => {
          if (this.pendingItems.has(item)) {
            this.pendingItems.delete(item);
            this.readyItems.add(item);
            this.maybeAvailable(item);
          }
        });
      }
      delete(item) {
        this.pendingItems.delete(item);
        this.readyItems.delete(item);
      }
      findAvailable() {
        let minUsage = this.maximumUsage;
        let candidate = null;
        for (const item of this.readyItems) {
          const usage = item.currentUsage();
          if (usage === 0) return item;
          if (usage < minUsage) {
            candidate = item;
            minUsage = usage;
          }
        }
        return candidate;
      }
      *[Symbol.iterator]() {
        yield* this.pendingItems;
        yield* this.readyItems;
      }
      get size() {
        return this.pendingItems.size + this.readyItems.size;
      }
      maybeAvailable(item) {
        if (item.currentUsage() < this.maximumUsage) {
          for (const listener of this.onAvailableListeners) {
            listener(item);
          }
        }
      }
      onAvailable(fn) {
        this.onAvailableListeners.push(fn);
      }
    };
    exports2.AsynchronouslyCreatedResourcePool = AsynchronouslyCreatedResourcePool;
    var WorkerInfo = class extends AsynchronouslyCreatedResource {
      constructor(worker, port, onMessage) {
        super();
        this.idleTimeout = null;
        this.lastSeenResponseCount = 0;
        this.worker = worker;
        this.port = port;
        this.port.on("message", message => this._handleResponse(message));
        this.onMessage = onMessage;
        this.taskInfos = new Map();
        this.sharedBuffer = new Int32Array(new SharedArrayBuffer(symbols_1.kFieldCount * Int32Array.BYTES_PER_ELEMENT));
      }
      destroy() {
        this.worker.terminate();
        this.port.close();
        this.clearIdleTimeout();
        for (const taskInfo of this.taskInfos.values()) {
          taskInfo.done(errors_1.Errors.ThreadTermination());
        }
        this.taskInfos.clear();
      }
      clearIdleTimeout() {
        if (this.idleTimeout !== null) {
          clearTimeout(this.idleTimeout);
          this.idleTimeout = null;
        }
      }
      ref() {
        this.port.ref();
        return this;
      }
      unref() {
        this.port.unref();
        return this;
      }
      _handleResponse(message) {
        this.onMessage(message);
        if (this.taskInfos.size === 0) {
          this.unref();
        }
      }
      postTask(taskInfo) {
        (0, node_assert_1.default)(!this.taskInfos.has(taskInfo.taskId));
        const message = {
          task: taskInfo.releaseTask(),
          taskId: taskInfo.taskId,
          filename: taskInfo.filename,
          name: taskInfo.name
        };
        try {
          this.port.postMessage(message, taskInfo.transferList);
        } catch (err) {
          taskInfo.done(err);
          return;
        }
        taskInfo.workerInfo = this;
        this.taskInfos.set(taskInfo.taskId, taskInfo);
        this.ref();
        this.clearIdleTimeout();
        Atomics.add(this.sharedBuffer, symbols_1.kRequestCountField, 1);
        Atomics.notify(this.sharedBuffer, symbols_1.kRequestCountField, 1);
      }
      processPendingMessages() {
        const actualResponseCount = Atomics.load(this.sharedBuffer, symbols_1.kResponseCountField);
        if (actualResponseCount !== this.lastSeenResponseCount) {
          this.lastSeenResponseCount = actualResponseCount;
          let entry;
          while ((entry = (0, node_worker_threads_1.receiveMessageOnPort)(this.port)) !== void 0) {
            this._handleResponse(entry.message);
          }
        }
      }
      isRunningAbortableTask() {
        if (this.taskInfos.size !== 1) return false;
        const [[, task]] = this.taskInfos;
        return task.abortSignal !== null;
      }
      currentUsage() {
        if (this.isRunningAbortableTask()) return Infinity;
        return this.taskInfos.size;
      }
    };
    exports2.WorkerInfo = WorkerInfo;
  }
});
var require_abort = __commonJS({
  "../../node_modules/.pnpm/piscina@4.9.4/node_modules/piscina/dist/abort.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.AbortError = void 0;
    exports2.onabort = onabort;
    var AbortError = class extends Error {
      constructor(reason) {
        super("The task has been aborted", {
          cause: reason
        });
      }
      get name() {
        return "AbortError";
      }
    };
    exports2.AbortError = AbortError;
    function onabort(abortSignal, listener) {
      if ("addEventListener" in abortSignal) {
        abortSignal.addEventListener("abort", listener, {
          once: true
        });
      } else {
        abortSignal.once("abort", listener);
      }
    }
  }
});