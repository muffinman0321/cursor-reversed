function parseReadonly(raw) {
  const normalized = (raw ?? "").trim().toLowerCase();
  return normalized === "true" ? CustomSubagentPermissionMode.READONLY : CustomSubagentPermissionMode.DEFAULT;
}
function parseBoolean(raw) {
  return (raw ?? "").trim().toLowerCase() === "true";
}
function parseSubagentFile(content) {
  const frontmatterMatch = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/m);
  if (!frontmatterMatch) return null;
  const frontmatterText = frontmatterMatch[1] ?? "";
  const body = (frontmatterMatch[2] ?? "").trim();
  if (body.length === 0) return null;
  const frontmatter = {};
  for (const rawLine of frontmatterText.split("\n")) {
    const line = rawLine.trim();
    if (line.length === 0 || line.startsWith("#")) continue;
    const delimiterIndex = line.indexOf(":");
    if (delimiterIndex === -1) continue;
    const key = line.slice(0, delimiterIndex).trim().toLowerCase();
    const value = line.slice(delimiterIndex + 1).trim();
    if (key.length === 0) continue;
    frontmatter[key] = value;
  }
  const name17 = frontmatter.name ?? "";
  const description3 = frontmatter.description;
  const model = frontmatter.model;
  const forceDefaultModel = parseBoolean(frontmatter["force-default-model"]);
  const permissionMode = parseReadonly(frontmatter.readonly);
  const isBackground = parseBoolean(frontmatter.background ?? frontmatter.is_background);
  const toolsValue = frontmatter.tools;
  const tools = toolsValue !== void 0 && toolsValue.length > 0 ? toolsValue.split(",").map(tool => tool.trim()).filter(tool => tool.length > 0) : [];
  return {
    name: name17,
    description: description3,
    tools,
    model,
    forceDefaultModel,
    prompt: body,
    permissionMode,
    isBackground
  };
}
function isMarkdownFile(filename) {
  const extension4 = (0, import_node_path48.extname)(filename).toLowerCase();
  return extension4 === ".md" || extension4 === ".mdc" || extension4 === ".markdown";
}
function deriveNameFromFilename(filename) {
  const name17 = (0, import_node_path48.basename)(filename, (0, import_node_path48.extname)(filename));
  return name17.replace(/[\s_]+/g, "-");
}
async function findSubagentFilesRecursive(rootDir, containmentRootDir) {
  return await findFilesRecursive({
    rootDir,
    includeFile: isMarkdownFile,
    containmentRootDir
  });
}
var import_promises23, import_node_path48, import_node_util6, log3, NoopSubagentsService, LocalSubagentsService, EXCLUDED_SUBAGENT_NAMES, MergedSubagentsService, CursorPluginsSubagentsService;
var init_subagents_service = __esm({
  "../local-exec/dist/services/extensibility/subagents-service.js"() {
    "use strict";

    import_promises23 = require("node:fs/promises");
    import_node_path48 = require("node:path");
    import_node_util6 = require("node:util");
    init_dist24();
    init_subagents_pb();
    init_dist3();
    init_recursive_file_discovery();
    log3 = (0, import_node_util6.debuglog)("local-subagents");
    NoopSubagentsService = class {
      async getAllSubagents() {
        return [];
      }
      async reload() {
        return [];
      }
    };
    LocalSubagentsService = class {
      constructor(workspacePath, getThirdPartyExtensibilityEnabled, cursorAgentsSource = "workspace", allowExternalAgentSymlinks = false) {
        this.workspacePath = workspacePath;
        this.cursorAgentsSource = cursorAgentsSource;
        this.allowExternalAgentSymlinks = allowExternalAgentSymlinks;
        this.getThirdPartyExtensibilityEnabled = getThirdPartyExtensibilityEnabled ?? (() => true);
        this.subagents = this.load().catch(err => {
          log3("Failed to load subagents: %o", err);
          return [];
        });
      }
      async getAllSubagents() {
        return this.subagents;
      }
      async reload() {
        this.subagents = this.load().catch(err => {
          log3("Failed to load subagents: %o", err);
          return [];
        });
        return await this.subagents;
      }
      computeAgentsDirs() {
        const workspaceRoot = (0, import_node_path48.resolve)(this.workspacePath);
        const dirs = [{
          dirPath: (0, import_node_path48.join)(workspaceRoot, ".cursor", "agents"),
          source: this.cursorAgentsSource
        }];
        if (this.getThirdPartyExtensibilityEnabled()) {
          dirs.push({
            dirPath: (0, import_node_path48.join)(workspaceRoot, ".claude", "agents"),
            source: "claude"
          });
          dirs.push({
            dirPath: (0, import_node_path48.join)(workspaceRoot, ".grok", "agents"),
            source: "grok"
          });
        }
        return dirs;
      }
      async load() {
        const agentsDirs = this.computeAgentsDirs();
        const subagents = [];
        for (const {
          dirPath: agentsDir,
          source
        } of agentsDirs) {
          const subagentFiles = await findSubagentFilesRecursive(agentsDir, this.allowExternalAgentSymlinks ? void 0 : this.workspacePath);
          for (const fullPath of subagentFiles) {
            const filename = (0, import_node_path48.basename)(fullPath);
            try {
              const fileStat = await (0, import_promises23.stat)(fullPath);
              if (!fileStat.isFile()) continue;
            } catch (error3) {
              log3("Skipping subagent file %s due to stat error: %o", fullPath, error3);
              continue;
            }
            try {
              const content = await readText(fullPath);
              const parsed = parseSubagentFile(content);
              if (!parsed) continue;
              subagents.push(new CustomSubagent({
                fullPath,
                name: parsed.name || deriveNameFromFilename(filename),
                description: parsed.description ?? "",
                tools: parsed.tools,
                model: parsed.model ?? "inherit",
                forceDefaultModel: parsed.forceDefaultModel,
                prompt: parsed.prompt,
                permissionMode: parsed.permissionMode,
                isBackground: parsed.isBackground,
                source
              }));
            } catch (error3) {
              log3("Failed to parse subagent file %s: %o", fullPath, error3);
            }
          }
        }
        return subagents;
      }
    };
    EXCLUDED_SUBAGENT_NAMES = new Set(["claude-code-tutor"]);
    MergedSubagentsService = class {
      constructor(subagentsServices) {
        this.subagentsServices = subagentsServices;
      }
      async getAllSubagents() {
        const allSubagents = await Promise.all(this.subagentsServices.map(service => service.getAllSubagents().catch(err => {
          log3("Failed to load subagents from merged service: %o", err);
          return [];
        })));
        const deduped = new Map();
        for (const subagents of allSubagents) {
          for (const subagent of subagents) {
            if (EXCLUDED_SUBAGENT_NAMES.has(subagent.name)) {
              continue;
            }
            if (!deduped.has(subagent.name)) {
              deduped.set(subagent.name, subagent);
            }
          }
        }
        const result = Array.from(deduped.values());
        return result;
      }
      async reload() {
        await Promise.all(this.subagentsServices.map(service => service.reload()));
        return this.getAllSubagents();
      }
    };
    CursorPluginsSubagentsService = class {
      constructor(getSettings, pluginsService) {
        this.getSettings = getSettings;
        this.pluginsService = pluginsService;
        this._subagentsCache = [];
        this._loadId = 0;
        this._loadPromise = null;
        this._loadedOnce = false;
        this.runLoadInBackground();
      }
      async getAllSubagents() {
        if (this._loadPromise) {
          await this._loadPromise;
        }
        if (!this._loadedOnce) {
          await this.reload();
        }
        return [...this._subagentsCache];
      }
      async reload() {
        this.runLoadInBackground(true);
        if (this._loadPromise) await this._loadPromise;
        return this._subagentsCache;
      }
      runLoadInBackground(reloadPlugins = false) {
        const loadId = ++this._loadId;
        this._loadPromise = this.load(reloadPlugins).then(result => {
          if (loadId !== this._loadId) return;
          this._subagentsCache = result;
          this._loadedOnce = true;
        }).catch(err => {
          if (loadId !== this._loadId) return;
          log3("Failed to load Cursor plugin subagents: %o", err);
          this._subagentsCache = [];
          this._loadedOnce = true;
        }).finally(() => {
          if (loadId === this._loadId) {
            this._loadPromise = null;
          }
        });
      }
      dispose() {}
      async load(reloadPlugins) {
        const subagents = [];
        try {
          let plugins = reloadPlugins ? await this.pluginsService.reload() : await this.pluginsService.getAllEnabledPlugins();
          const settings = this.getSettings();
          if (!settings.importThirdPartyPlugins) {
            plugins = plugins.filter(p2 => p2.identifier.source !== "claude-plugin");
          }
          const translated = translatePluginAgentsToSubagents(plugins, {
            stripModel: true,
            stripTools: true
          });
          for (const s3 of translated) {
            const permissionMode = s3.permissionMode === "readonly" ? CustomSubagentPermissionMode.READONLY : CustomSubagentPermissionMode.DEFAULT;
            subagents.push(new CustomSubagent({
              name: s3.name,
              description: s3.description,
              tools: [],
              model: "inherit",
              prompt: s3.prompt,
              fullPath: s3.fullPath,
              permissionMode,
              plugin: s3.plugin,
              marketplace: s3.marketplace,
              pluginId: s3.pluginId,
              marketplaceId: s3.marketplaceId,
              source: "plugin"
            }));
          }
        } catch {}
        return subagents;
      }
    };
  }
});
var import_ignore3, CLOUD_SPECIFIC_INSTRUCTIONS_HEADER, CLOUD_SPECIFIC_INSTRUCTIONS_SEPARATOR;
var init_bare_git_workspace = __esm({
  "../local-exec/dist/bare-git-workspace/bare-git-workspace.js"() {
    "use strict";

    init_dist8();
    import_ignore3 = __toESM(require_ignore(), 1);
    init_esm20();
    init_cursor_rules_service();
    init_skill_dedupe();
    init_skill_discovery();
    init_subagents_service();
    CLOUD_SPECIFIC_INSTRUCTIONS_HEADER = "## Cursor Cloud specific instructions";
    CLOUD_SPECIFIC_INSTRUCTIONS_SEPARATOR = `

${CLOUD_SPECIFIC_INSTRUCTIONS_HEADER}
`;
  }
});
function applySaveSnapshot(result, snapshot) {
  if (snapshot === void 0) {
    return result;
  }
  result.saveState = snapshot.saveState;
  result.canvasId = snapshot.canvasId;
  result.title = snapshot.title;
  result.saveDetail = snapshot.saveDetail;
  return result;
}
function canvasDiagnosticsError(path57, error3) {
  return new CanvasDiagnosticsResult({
    result: {
      case: "error",
      value: new CanvasDiagnosticsError({
        path: path57,
        error: error3
      })
    }
  });
}
function convertDiagnostic(diag) {
  return new Diagnostic({
    severity: convertSeverity(diag.severity),
    range: new Range2({
      start: new Position({
        line: diag.range.start.line + 1,
        column: diag.range.start.character + 1
      }),
      end: new Position({
        line: diag.range.end.line + 1,
        column: diag.range.end.character + 1
      })
    }),
    message: diag.message,
    source: "ts",
    code: diag.code ?? ""
  });
}
function convertSeverity(severity) {
  switch (severity) {
    case 1:
      return DiagnosticSeverity.ERROR;
    case 2:
      return DiagnosticSeverity.WARNING;
    case 3:
      return DiagnosticSeverity.INFORMATION;
    case 4:
      return DiagnosticSeverity.HINT;
    default:
      return DiagnosticSeverity.UNSPECIFIED;
  }
}
var LocalCanvasDiagnosticsExecutor;
var init_canvas_diagnostics2 = __esm({
  "../local-exec/dist/canvas-diagnostics.js"() {
    "use strict";

    init_canvas_diagnostics_exec_pb();
    init_diagnostics_exec_pb();
    init_utils_pb();
    LocalCanvasDiagnosticsExecutor = class {
      constructor(getCanvasDiagnostics, beginCanvasSave) {
        this.getCanvasDiagnostics = getCanvasDiagnostics;
        this.beginCanvasSave = beginCanvasSave;
      }
      async execute(_ctx, args) {
        let resolveTypecheck = () => {};
        const typecheckOutcome = new Promise(resolve31 => {
          resolveTypecheck = resolve31;
        });
        let snapshotPromise;
        if (this.beginCanvasSave === void 0) {
          snapshotPromise = Promise.resolve(void 0);
        } else {
          try {
            snapshotPromise = this.beginCanvasSave(args.path, {
              typecheckOutcome
            }).catch(() => void 0);
          } catch {
            snapshotPromise = Promise.resolve(void 0);
          }
        }
        try {
          const diags = await this.getCanvasDiagnostics(args.path);
          if (diags === void 0) {
            resolveTypecheck("unavailable");
            return applySaveSnapshot(canvasDiagnosticsError(args.path, "diagnostics unavailable"), await snapshotPromise);
          }
          resolveTypecheck(diags.some(diag => diag.severity === 1) ? "failed" : "passed");
          return applySaveSnapshot(new CanvasDiagnosticsResult({
            result: {
              case: "success",
              value: new CanvasDiagnosticsSuccess({
                path: args.path,
                diagnostics: diags.map(convertDiagnostic)
              })
            }
          }), await snapshotPromise);
        } catch (error3) {
          resolveTypecheck("unavailable");
          return applySaveSnapshot(canvasDiagnosticsError(args.path, error3 instanceof Error ? error3.message : String(error3)), await snapshotPromise);
        }
      }
    };
  }
});
var init_combined_mcp_lease = __esm({
  "../local-exec/dist/combined-mcp-lease.js"() {
    "use strict";

    init_dist8();
  }
});
var init_types12 = __esm({
  "../local-exec/dist/computer-use/types.js"() {
    "use strict";

    init_dist8();
  }
});
var init_x11_driver_client = __esm({
  "../local-exec/dist/computer-use/x11-driver-client.js"() {
    "use strict";
  }
});
var CoordinateScaler;
var init_scaling = __esm({
  "../local-exec/dist/computer-use/scaling.js"() {
    "use strict";

    CoordinateScaler = class {
      constructor(config2) {
        this.config = config2;
        const displayRatio = config2.display.width / config2.display.height;
        const apiRatio = config2.api.width / config2.api.height;
        const ratioDiff = Math.abs(displayRatio - apiRatio);
        if (ratioDiff > .02) {
          throw new Error(`Aspect ratio mismatch: display=${displayRatio.toFixed(3)}, api=${apiRatio.toFixed(3)}`);
        }
        this.xScaleUp = config2.display.width / config2.api.width;
        this.yScaleUp = config2.display.height / config2.api.height;
        this.xScaleDown = config2.api.width / config2.display.width;
        this.yScaleDown = config2.api.height / config2.display.height;
      }
      apiToDisplay(x, y) {
        return {
          x: Math.round(x * this.xScaleUp),
          y: Math.round(y * this.yScaleUp)
        };
      }
      displayToApi(x, y) {
        return {
          x: Math.round(x * this.xScaleDown),
          y: Math.round(y * this.yScaleDown)
        };
      }
      get apiWidth() {
        return this.config.api.width;
      }
      get apiHeight() {
        return this.config.api.height;
      }
      get displayWidth() {
        return this.config.display.width;
      }
      get displayHeight() {
        return this.config.display.height;
      }
    };
  }
});
function exec(command, args, options2) {
  return new Promise((resolve31, reject2) => {
    options2?.signal?.throwIfAborted();
    const opts = {
      timeout: options2?.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      env: options2?.env ? {
        ...process.env,
        ...options2.env
      } : void 0,
      signal: options2?.signal
    };
    spawnWorkload(execFileUtf82, command, args.map(String), {
      ...opts,
      encoding: "utf8"
    }, (error3, stdout) => {
      if (error3) reject2(error3);else resolve31(stdout);
    });
  });
}
var import_node_child_process9, DEFAULT_TIMEOUT_MS, execFileUtf82;
var init_shell3 = __esm({
  "../local-exec/dist/computer-use/shell.js"() {
    "use strict";

    import_node_child_process9 = require("node:child_process");
    init_dist3();
    DEFAULT_TIMEOUT_MS = 3e4;
    execFileUtf82 = import_node_child_process9.execFile;
  }
});
var BUTTON, SCROLL_BUTTON;
var init_x11_driver_executor = __esm({
  "../local-exec/dist/computer-use/x11-driver-executor.js"() {
    "use strict";

    init_dist8();
    init_computer_use_tool_pb();
    init_scaling();
    init_shell3();
    init_types12();
    init_x11_driver_client();
    BUTTON = {
      [MouseButton.UNSPECIFIED]: 1,
      [MouseButton.LEFT]: 1,
      [MouseButton.MIDDLE]: 2,
      [MouseButton.RIGHT]: 3,
      [MouseButton.BACK]: 8,
      [MouseButton.FORWARD]: 9
    };
    SCROLL_BUTTON = {
      [ScrollDirection.UNSPECIFIED]: 5,
      [ScrollDirection.UP]: 4,
      [ScrollDirection.DOWN]: 5,
      [ScrollDirection.LEFT]: 6,
      [ScrollDirection.RIGHT]: 7
    };
  }
});
function parseDisplayNum(display) {
  const colonIndex = display.lastIndexOf(":");
  if (colonIndex === -1) {
    throw new Error(`Invalid X11 display string: ${display} (missing ':')`);
  }
  const afterColon = display.slice(colonIndex + 1);
  const numStr = afterColon.split(".")[0];
  const num = parseInt(numStr, 10);
  if (!Number.isFinite(num) || num < 0) {
    throw new Error(`Invalid X11 display number in: ${display} (parsed: ${numStr})`);
  }
  return num;
}
function parseXrandrOutput(output) {
  let width;
  let height;
  let refreshRate;
  for (const line of output.split("\n")) {
    if (line.includes("*")) {
      const resMatch = line.trim().match(/^(\d+)x(\d+)/);
      if (resMatch) {
        width = parseInt(resMatch[1], 10);
        height = parseInt(resMatch[2], 10);
      }
      const rateMatch = line.match(/(\d+(?:\.\d+)?)\*(?:\+)?/);
      if (rateMatch) {
        const rate = parseFloat(rateMatch[1]);
        if (rate > 0 && rate <= 500) {
          refreshRate = Math.round(rate);
        }
      }
      if (width && height) {
        break;
      }
    }
  }
  if (!width || !height) {
    const currentMatch = output.match(/current\s+(\d+)\s*x\s*(\d+)/i);
    if (currentMatch) {
      width = parseInt(currentMatch[1], 10);
      height = parseInt(currentMatch[2], 10);
    }
  }
  if (!width || !height) {
    throw new Error(`Could not detect display resolution from xrandr output.
Expected a line with '*' indicating active mode, or 'current WxH'.
xrandr output:
${output}`);
  }
  if (!refreshRate) {
    refreshRate = 60;
  }
  return {
    width,
    height,
    refreshRate
  };
}
function computerUseApiCanvas(args = {}) {
  const displayWidth = args.displayWidth ?? DEFAULT_COMPUTER_USE_DISPLAY_WIDTH;
  const displayHeight = args.displayHeight ?? DEFAULT_COMPUTER_USE_DISPLAY_HEIGHT;
  const width = args.apiWidth ?? DEFAULT_COMPUTER_USE_API_WIDTH;
  return {
    width,
    height: Math.round(width * displayHeight / displayWidth)
  };
}
function resolutionConfigForDisplay(displayWidth, displayHeight, apiWidth, apiHeight) {
  const api = computerUseApiCanvas({
    displayWidth,
    displayHeight,
    apiWidth
  });
  return {
    display: {
      width: displayWidth,
      height: displayHeight
    },
    api: {
      width: api.width,
      height: apiHeight ?? api.height
    }
  };
}
async function detectDisplay(display) {
  const {
    stdout
  } = await spawnWorkload(execFileUtf8Async, "xrandr", ["--display", display], {
    timeout: 5e3,
    encoding: "utf8"
  });
  const info2 = parseXrandrOutput(stdout);
  const resolution = resolutionConfigForDisplay(info2.width, info2.height);
  return {
    display: info2,
    resolution,
    resolutionString: `${info2.width}x${info2.height}`
  };
}
var import_node_child_process10, import_node_util7, execFileAsync2, execFileUtf8Async, DEFAULT_COMPUTER_USE_API_WIDTH, DEFAULT_COMPUTER_USE_DISPLAY_WIDTH, DEFAULT_COMPUTER_USE_DISPLAY_HEIGHT;
var init_display = __esm({
  "../local-exec/dist/computer-use/display.js"() {
    "use strict";

    import_node_child_process10 = require("node:child_process");
    import_node_util7 = require("node:util");
    init_dist3();
    execFileAsync2 = (0, import_node_util7.promisify)(import_node_child_process10.execFile);
    execFileUtf8Async = execFileAsync2;
    DEFAULT_COMPUTER_USE_API_WIDTH = 1280;
    DEFAULT_COMPUTER_USE_DISPLAY_WIDTH = 1920;
    DEFAULT_COMPUTER_USE_DISPLAY_HEIGHT = 1200;
  }
});
var BUTTON_MAP, SCROLL_BUTTON2;
var init_x11_executor = __esm({
  "../local-exec/dist/computer-use/x11-executor.js"() {
    "use strict";

    init_dist8();
    init_computer_use_tool_pb();
    init_display();
    init_scaling();
    init_shell3();
    init_types12();
    BUTTON_MAP = {
      [MouseButton.UNSPECIFIED]: "1",
      [MouseButton.LEFT]: "1",
      [MouseButton.MIDDLE]: "2",
      [MouseButton.RIGHT]: "3",
      [MouseButton.BACK]: "8",
      [MouseButton.FORWARD]: "9"
    };
    SCROLL_BUTTON2 = {
      [ScrollDirection.UNSPECIFIED]: 5,
      [ScrollDirection.UP]: 4,
      [ScrollDirection.DOWN]: 5,
      [ScrollDirection.LEFT]: 6,
      [ScrollDirection.RIGHT]: 7
    };
  }
});
var RESULT_DRIVERS, sessionDuration, sessionActionCount, sessionResult, sessionActionKind, logger43;
var init_computer_use4 = __esm({
  "../local-exec/dist/computer-use/computer-use.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_dist4();
    init_computer_use_tool_pb();
    init_types12();
    init_x11_driver_client();
    init_x11_driver_executor();
    init_x11_executor();
    RESULT_DRIVERS = {
      native_x11: ComputerUseDriver.NATIVE_X11,
      xdotool: ComputerUseDriver.XDOTOOL
    };
    sessionDuration = createHistogram("computer_use.session.duration_ms", {
      description: "Duration of computer-use session in milliseconds"
    });
    sessionActionCount = createHistogram("computer_use.session.action_count", {
      description: "Number of actions executed in a computer-use session"
    });
    sessionResult = createCounter("computer_use.session.result", {
      description: "Result status of computer-use session",
      labelNames: ["outcome"]
    });
    sessionActionKind = createCounter("computer_use.session.action_kind", {
      description: "Requested computer-use actions by bounded kind",
      labelNames: ["kind"]
    });
    logger43 = createLogger("computer-use");
  }
});
var leaseCheck;
var init_desktop_lease = __esm({
  "../local-exec/dist/computer-use/desktop-lease.js"() {
    "use strict";

    init_dist4();
    leaseCheck = createCounter("computer_use.desktop_lease.check", {
      description: "Desktop lease action-gate outcomes",
      labelNames: ["outcome", "reason"]
    });
  }
});
var X11_CURSOR_MAP, InputEventLogger;
var init_input_event_logger = __esm({
  "../local-exec/dist/computer-use/input-event-logger.js"() {
    "use strict";

    init_recording_data_pb();
    init_scaling();
    init_shell3();
    X11_CURSOR_MAP = {
      left_ptr: CursorType.ARROW,
      arrow: CursorType.ARROW,
      default: CursorType.ARROW,
      top_left_arrow: CursorType.ARROW,
      hand: CursorType.POINTER,
      hand1: CursorType.POINTER,
      hand2: CursorType.POINTER,
      pointer: CursorType.POINTER,
      pointing_hand: CursorType.POINTER,
      xterm: CursorType.TEXT,
      ibeam: CursorType.TEXT,
      text: CursorType.TEXT,
      watch: CursorType.WAIT,
      wait: CursorType.WAIT,
      progress: CursorType.WAIT,
      left_ptr_watch: CursorType.WAIT,
      crosshair: CursorType.CROSSHAIR,
      cross: CursorType.CROSSHAIR,
      tcross: CursorType.CROSSHAIR,
      move: CursorType.MOVE,
      fleur: CursorType.MOVE,
      size_all: CursorType.MOVE,
      sb_v_double_arrow: CursorType.RESIZE_NS,
      v_double_arrow: CursorType.RESIZE_NS,
      ns_resize: CursorType.RESIZE_NS,
      row_resize: CursorType.RESIZE_NS,
      top_side: CursorType.RESIZE_NS,
      bottom_side: CursorType.RESIZE_NS,
      sb_h_double_arrow: CursorType.RESIZE_EW,
      h_double_arrow: CursorType.RESIZE_EW,
      ew_resize: CursorType.RESIZE_EW,
      col_resize: CursorType.RESIZE_EW,
      left_side: CursorType.RESIZE_EW,
      right_side: CursorType.RESIZE_EW,
      top_left_corner: CursorType.RESIZE_NWSE,
      bottom_right_corner: CursorType.RESIZE_NWSE,
      nwse_resize: CursorType.RESIZE_NWSE,
      size_fdiag: CursorType.RESIZE_NWSE,
      top_right_corner: CursorType.RESIZE_NESW,
      bottom_left_corner: CursorType.RESIZE_NESW,
      nesw_resize: CursorType.RESIZE_NESW,
      size_bdiag: CursorType.RESIZE_NESW,
      not_allowed: CursorType.NOT_ALLOWED,
      no_drop: CursorType.NOT_ALLOWED,
      forbidden: CursorType.NOT_ALLOWED,
      circle: CursorType.NOT_ALLOWED,
      grab: CursorType.GRAB,
      openhand: CursorType.GRAB,
      grabbing: CursorType.GRABBING,
      closedhand: CursorType.GRABBING
    };
    InputEventLogger = class {
      constructor(config2) {
        this.events = [];
        this.recordingStartTime = 0;
        this.lastKnownPosition = {
          x: 0,
          y: 0
        };
        this.isRunning = false;
        this.pending = Promise.resolve();
        const displayNum = config2.displayNum ?? 1;
        this.env = {
          DISPLAY: `:${displayNum}`
        };
        this.scaler = new CoordinateScaler(config2.resolution);
      }
      async start() {
        this.events = [];
        this.recordingStartTime = Date.now();
        this.isRunning = true;
        this.pending = Promise.resolve();
        try {
          this.lastKnownPosition = await this.captureCurrentPosition();
        } catch {
          this.lastKnownPosition = {
            x: Math.floor(this.scaler.apiWidth / 2),
            y: Math.floor(this.scaler.apiHeight / 2)
          };
        }
      }
      logEvent(action, commandStartTime, commandEndTime) {
        if (!this.isRunning) {
          return;
        }
        const positionBefore = {
          ...this.lastKnownPosition
        };
        const expectedPosition = this.getExpectedPositionAfterAction(action, positionBefore);
        this.lastKnownPosition = expectedPosition;
        const task = async () => {
          let positionAfter;
          let cursorTypeAfter;
          try {
            [positionAfter, cursorTypeAfter] = await Promise.all([this.captureCurrentPosition(), this.detectCursorType()]);
            this.lastKnownPosition = positionAfter;
          } catch {
            positionAfter = expectedPosition;
            cursorTypeAfter = CursorType.ARROW;
          }
          const event = {
            executionTimestampMs: commandEndTime - this.recordingStartTime,
            action,
            commandDurationMs: commandEndTime - commandStartTime,
            positionBefore,
            positionAfter,
            cursorTypeAfter
          };
          this.events.push(event);
        };
        this.pending = this.pending.then(() => task()).catch(() => {});
      }
      async stop() {
        this.isRunning = false;
        await this.pending;
        return [...this.events];
      }
      getEvents() {
        return [...this.events];
      }
      getRecordingStartTime() {
        return this.recordingStartTime;
      }
      getIsRunning() {
        return this.isRunning;
      }
      async captureCurrentPosition() {
        const output = await exec("xdotool", ["getmouselocation", "--shell"], {
          env: this.env
        });
        const xMatch = output.match(/X=(\d+)/);
        const yMatch = output.match(/Y=(\d+)/);
        if (!xMatch || !yMatch) {
          throw new Error(`Failed to parse cursor position: ${output}`);
        }
        const displayX = parseInt(xMatch[1], 10);
        const displayY = parseInt(yMatch[1], 10);
        return this.scaler.displayToApi(displayX, displayY);
      }
      async detectCursorType() {
        try {
          const output = await exec("xdotool", ["getmouselocation", "--shell"], {
            env: this.env
          });
          const cursorMatch = output.match(/CURSOR=(\S+)/i);
          if (cursorMatch) {
            const cursorName = cursorMatch[1].toLowerCase();
            return X11_CURSOR_MAP[cursorName] ?? CursorType.ARROW;
          }
          try {
            const xpropOutput = await exec("xprop", ["-root", "_XSERVER_CURSOR"], {
              env: this.env,
              timeoutMs: 500
            });
            for (const [name17, type2] of Object.entries(X11_CURSOR_MAP)) {
              if (xpropOutput.toLowerCase().includes(name17)) {
                return type2;
              }
            }
          } catch {}
          return CursorType.ARROW;
        } catch {
          return CursorType.ARROW;
        }
      }
      getExpectedPositionAfterAction(action, positionBefore) {
        const actionOneof = action.action;
        if (!actionOneof) {
          return positionBefore;
        }
        switch (actionOneof.case) {
          case "mouseMove":
            {
              const coord = actionOneof.value.coordinate;
              if (coord) {
                return {
                  x: coord.x,
                  y: coord.y
                };
              }
              break;
            }
          case "click":
            {
              const coord = actionOneof.value.coordinate;
              if (coord) {
                return {
                  x: coord.x,
                  y: coord.y
                };
              }
              break;
            }
          case "drag":
            {
              const path57 = actionOneof.value.path;
              if (path57.length > 0) {
                const lastPoint = path57[path57.length - 1];
                return {
                  x: lastPoint.x,
                  y: lastPoint.y
                };
              }
              break;
            }
          case "scroll":
            {
              const coord = actionOneof.value.coordinate;
              if (coord) {
                return {
                  x: coord.x,
                  y: coord.y
                };
              }
              break;
            }
          default:
            break;
        }
        return positionBefore;
      }
    };
  }
});
var logger44;
var init_lazy_computer_use = __esm({
  "../local-exec/dist/computer-use/lazy-computer-use.js"() {
    "use strict";

    init_dist();
    init_computer_use4();
    init_display();
    logger44 = createLogger("computer-use-lazy");
  }
});
function parseJSON2(raw, description3) {
  try {
    return JSON.parse(raw);
  } catch {
    throw new MacRPCProtocolError(`local-cua ${description3} is not valid JSON`);
  }
}
var MacRPCProtocolError, RESPONSE_MAX_BYTES, serviceStateSchema, toolImageSchema, toolResultSchema, permissionStatusSchema, responseSchema, MacRPCProtocol;
var init_mac_rpc_protocol = __esm({
  "../local-exec/dist/computer-use/mac-rpc-protocol.js"() {
    "use strict";

    init_zod();
    MacRPCProtocolError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "MacRPCProtocolError";
      }
    };
    RESPONSE_MAX_BYTES = 32 * 1024 * 1024;
    serviceStateSchema = external_exports.object({
      rpcSocketPath: external_exports.string().min(1).optional(),
      appControlSocketPath: external_exports.string().min(1).optional()
    }).passthrough();
    toolImageSchema = external_exports.object({
      data: external_exports.string(),
      mimeType: external_exports.string().min(1)
    }).strip();
    toolResultSchema = external_exports.object({
      message: external_exports.string(),
      screenshot: toolImageSchema.optional(),
      screenshotBefore: toolImageSchema.optional(),
      structuredContent: external_exports.unknown().optional(),
      isError: external_exports.boolean()
    }).strip();
    permissionStatusSchema = external_exports.object({
      accessibilityTrusted: external_exports.boolean(),
      screenRecordingGranted: external_exports.boolean()
    }).strip();
    responseSchema = external_exports.union([external_exports.object({
      id: external_exports.number().int(),
      result: toolResultSchema,
      ok: external_exports.never().optional(),
      error: external_exports.never().optional(),
      errorCode: external_exports.never().optional(),
      permissionStatus: external_exports.never().optional(),
      sessionId: external_exports.never().optional()
    }).strip(), external_exports.object({
      id: external_exports.number().int(),
      sessionId: external_exports.string().min(1),
      ok: external_exports.literal(true).optional(),
      result: external_exports.never().optional(),
      error: external_exports.never().optional(),
      errorCode: external_exports.never().optional(),
      permissionStatus: external_exports.never().optional()
    }).strip(), external_exports.object({
      id: external_exports.number().int(),
      ok: external_exports.literal(true),
      result: external_exports.never().optional(),
      error: external_exports.never().optional(),
      errorCode: external_exports.never().optional(),
      permissionStatus: external_exports.never().optional(),
      sessionId: external_exports.never().optional()
    }).strip(), external_exports.object({
      id: external_exports.number().int().nullable().optional(),
      error: external_exports.string().min(1),
      errorCode: external_exports.string().min(1).optional(),
      result: external_exports.never().optional(),
      ok: external_exports.never().optional(),
      permissionStatus: external_exports.never().optional(),
      sessionId: external_exports.never().optional()
    }).strip(), external_exports.object({
      id: external_exports.number().int(),
      permissionStatus: permissionStatusSchema,
      result: external_exports.never().optional(),
      ok: external_exports.never().optional(),
      error: external_exports.never().optional(),
      errorCode: external_exports.never().optional(),
      sessionId: external_exports.never().optional()
    }).strip()]);
    MacRPCProtocol = {
      responseMaxBytes: RESPONSE_MAX_BYTES,
      parseServiceState(raw) {
        const parsed = serviceStateSchema.safeParse(parseJSON2(raw, "service state"));
        const socketPath = parsed.success ? parsed.data.rpcSocketPath ?? parsed.data.appControlSocketPath : void 0;
        if (!parsed.success || socketPath === void 0) {
          throw new MacRPCProtocolError("local-cua service state is malformed");
        }
        return {
          ...parsed.data,
          rpcSocketPath: socketPath
        };
      },
      parseResponse({
        line,
        expectedID
      }) {
        const parsed = responseSchema.safeParse(parseJSON2(line.toString("utf8"), "RPC response"));
        if (!parsed.success) {
          throw new MacRPCProtocolError("local-cua RPC response is malformed");
        }
        if (parsed.data.id !== void 0 && parsed.data.id !== null && parsed.data.id !== expectedID) {
          throw new MacRPCProtocolError("local-cua RPC response ID did not match");
        }
        return parsed.data;
      }
    };
  }
});
function userFacingMacComputerUseError(error3) {
  if (error3 instanceof MacComputerUseRPCError && error3.userFacing && error3.message.trim().length > 0 && !macComputerUseErrorContainsPath(error3.message)) {
    return error3.message.trim();
  }
  return void 0;
}
function isMacComputerUseCaptureBlocked(error3) {
  if (!(error3 instanceof MacComputerUseRPCError)) {
    return false;
  }
  return error3.tool === "computer_use_screenshot" || error3.code === "permission_required";
}
function redactMacComputerUseError(error3) {
  if (typeof error3 === "object" && error3 !== null && "code" in error3 && typeof error3.code === "string") {
    return error3.code;
  }
  if (error3 instanceof Error) {
    if (macComputerUseErrorContainsPath(error3.message)) {
      return error3.name;
    }
    return error3.message.length > 0 ? `${error3.name}: ${error3.message}` : error3.name;
  }
  return "unknown";
}
function macComputerUseErrorContainsPath(message) {
  if (message.includes(os9.homedir())) {
    return true;
  }
  return message.includes("node_modules") || message.includes("Application Support") || /\.wasm\b/.test(message) || /(?:^|[\s'`"])(?:\/|\.{1,2}\/|[A-Za-z]:[\\/]|\\\\)/.test(message);
}