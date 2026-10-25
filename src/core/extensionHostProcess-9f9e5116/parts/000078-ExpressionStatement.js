T();
var SVe = "workbench.view.backgroundAgent",
  hU = 1e6,
  yVe = "AI connect transport unary call cancelled",
  CVe = 1e4,
  vft = Date.now(),
  IVe = {
    isBcIdWindow: !1
  },
  hft = 1800 * 1e3,
  AVe = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"],
  vY = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...AVe, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"],
  NVe = "typescriptteam.native-preview",
  MVe = ["typescriptteam.vscode-typescript", NVe],
  hY = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...MVe, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"],
  fft = [...hY],
  OVe = [...vY, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"],
  PVe = [...vY, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"],
  bVe = [...PVe, ...hY],
  Eft = [...bVe, ...OVe],
  fY = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage",
  Rft = `${fY}.applicationUser`,
  Sft = `${fY}.applicationUser.subscription`,
  DVe = "workbench.panel.aichat.view",
  yft = DVe + ".aichat.chatdata",
  UVe = [.85, 1, 1.15, 1.3],
  wVe = "default",
  Cft = [wVe, ...UVe.map(e => `${e}`)],
  LVe = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"],
  GVe = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"],
  Ift = new Set([...LVe, ...GVe]);
T(), T();
var QT = 50,
  xVe = 256 * 1024,
  BVe = 4,
  fU = 20,
  EU = 20,
  EY = 2e3,
  FVe = 50,
  qVe = {
    schedule: (e, n) => setTimeout(e, n),
    cancel: e => clearTimeout(e)
  };
function RY(e) {
  return e.length <= EY ? e : `${e.slice(0, EY)}\u2026`;
}
function RU(e, n, a) {
  if (e == null) return e;
  if (typeof e == "string") return RY(e);
  if (typeof e == "number" || typeof e == "boolean") return e;
  if (typeof e == "bigint") return `[BigInt ${e.toString()}]`;
  if (typeof e == "symbol") return `[Symbol ${String(e.description ?? "")}]`;
  if (typeof e == "function") return `[Function ${e.name || "anonymous"}]`;
  if (typeof e != "object") return String(e);
  if (e instanceof Date) return e.toISOString();
  if (e instanceof Error) return {
    name: e.name,
    message: RY(e.message)
  };
  if (a >= BVe) return "[Truncated]";
  if (n.has(e)) return "[Circular]";
  if (n.add(e), Array.isArray(e)) {
    const o = [];
    for (const i of e.slice(0, fU)) o.push(RU(i, n, a + 1));
    return e.length > fU && o.push(`[... ${e.length - fU} more items]`), o;
  }
  const r = {},
    s = Object.entries(e);
  for (const [o, i] of s.slice(0, EU)) r[o] = RU(i, n, a + 1);
  return s.length > EU && (r.__truncatedKeys = s.length - EU), r;
}
function SY(e, n) {
  return SU(e, n, 0);
}
function SU(e, n, a) {
  if (a > n) return a;
  if (e === null) return a + 4;
  const r = typeof e;
  if (r === "string" || r === "number" || r === "boolean") return a + JSON.stringify(e).length;
  if (r !== "object") return a + 4;
  if (Array.isArray(e)) {
    a += 2;
    for (let o = 0; o < e.length; o++) if (o > 0 && (a += 1), a = SU(e[o], n, a), a > n) return a;
    return a;
  }
  a += 2;
  let s = !0;
  for (const [o, i] of Object.entries(e)) if (!(i === void 0 || typeof i == "function" || typeof i == "symbol") && (s || (a += 1), s = !1, a += JSON.stringify(o).length + 1, a = SU(i, n, a), a > n)) return a;
  return a;
}
function HVe(e) {
  let n = xVe;
  const a = [];
  for (let r = e.length - 1; r >= 0; r--) {
    let s = e[r],
      o = SY(s, n);
    if (o > n) {
      if (a.length > 0) break;
      if (s = {
        ...s,
        data: {
          __truncatedBytes: o
        }
      }, o = SY(s, n), o > n) continue;
    }
    n -= o, a.push(s);
  }
  return a.reverse();
}
function VVe(e) {
  return e.slice(-QT).map(a => {
    const r = {};
    for (const [s, o] of Object.entries(a)) r[s] = RU(o, new WeakSet(), 0);
    return r;
  });
}
function WVe(e, n) {
  const a = n?.coalesceMs ?? FVe,
    r = n?.scheduler ?? qVe;
  let s = [],
    o,
    i = !1;
  const l = () => {
    if (o !== void 0 && (r.cancel(o), o = void 0), s.length === 0) return;
    const m = HVe(s.slice(-QT));
    s = [], m.length !== 0 && e({
      breadcrumbs: m
    });
  };
  return {
    enqueueBreadcrumbs: m => {
      if (i || m.length === 0) return !1;
      const d = VVe(m);
      return d.length === 0 ? !1 : (s.length + d.length > QT && l(), s = s.concat(d), s.length > QT && (s = s.slice(-QT)), o === void 0 && (o = r.schedule(l, a)), !0);
    },
    flush: l,
    dispose: () => {
      i || (i = !0, l());
    }
  };
}
T();
var KVe = {
    maskAllText: !1,
    maskAllInputs: !1,
    blockAllMedia: !1,
    useCompression: !0
  },
  yU,
  yY = !1;
function $Ve() {
  if (!yY) {
    yY = !0;
    try {
      const e = Ph.asBrowserUri("vs/platform/tracing/browser/media/sentryReplayCompressionWorker.js").toString(!0),
        n = globalThis.trustedTypes?.createPolicy("sentryReplayWorker", {
          createScriptURL: a => a
        });
      yU = n ? n.createScriptURL(e) : e;
    } catch {
      yU = void 0;
    }
  }
  return yU;
}
async function zVe(e) {
  const n = e.getIntegrationByName("Replay");
  if (n) return n;
  try {
    const {
      replayIntegration: a,
      breadcrumbsIntegration: r
    } = await import("@sentry/browser");
    e.getIntegrationByName("Breadcrumbs") || u4(r({
      console: !0,
      dom: !1,
      fetch: !1,
      history: !1,
      xhr: !1
    }));
    const s = $Ve();
    return u4(a({
      ...KVe,
      ...(s !== void 0 ? {
        workerUrl: s
      } : {})
    })), e.getIntegrationByName("Replay");
  } catch {
    return;
  }
}
var CY = Promise.resolve();
function YVe(e) {
  const {
    fromProcess: n,
    enabled: a,
    isInternalUser: r,
    replaysSessionSampleRate: s,
    previousReplaysSessionSampleRate: o
  } = e;
  if (n !== "renderer") return;
  const i = yt();
  if (!i) return;
  const l = i.getOptions();
  l.replaysSessionSampleRate = s;
  const m = a && r;
  CY = CY.then(() => XVe({
    client: i,
    previousSampleRate: o,
    newSampleRate: s,
    replayAllowed: m
  })).catch(() => {});
}
function jVe(e) {
  const {
    previousSampleRate: n,
    newSampleRate: a,
    isRecording: r,
    roll: s
  } = e;
  if (r) {
    const i = n <= 0 || a >= n ? 1 : a / n;
    return s < i ? "none" : "stop";
  }
  const o = n <= 0 ? a : n >= 1 ? 0 : Math.max(0, a - n) / (1 - n);
  return s < o ? "start" : "none";
}
async function XVe(e) {
  const {
    client: n,
    previousSampleRate: a,
    newSampleRate: r,
    replayAllowed: s
  } = e;
  if (!(s && r > 0)) {
    await n.getIntegrationByName("Replay")?.stop?.();
    return;
  }
  const i = await zVe(n);
  if (!i || a === r) return;
  const l = i.getReplayId?.() !== void 0,
    m = jVe({
      previousSampleRate: a,
      newSampleRate: r,
      isRecording: l,
      roll: Math.random()
    });
  m === "stop" ? await i.stop?.() : m === "start" && i.start?.();
}
function JVe(e, n) {
  return n.onProcessConfigUpdate(a => {
    const r = ua().replaysSessionSampleRate,
      s = a.isInternalUser === !0,
      i = a.enabled && s ? a.replaysSessionSampleRate : 0;
    ua().enabled = a.enabled, ua().allowCrashReportsWhenDisabled = a.allowCrashReportsWhenDisabled, ua().loggerSampleRate = a.loggerSampleRate, ua().profilesSampleRate = a.profilesSampleRate, ua().jsonStringifySampleRate = a.jsonStringifySampleRate, ua().replaysSessionSampleRate = i, ua().isInternalUser = s, YVe({
      fromProcess: e,
      enabled: a.enabled,
      isInternalUser: s,
      replaysSessionSampleRate: i,
      previousReplaysSessionSampleRate: r
    });
  });
}
function QVe(e, n, a, r = f1e(64)) {
  const s = {
      flush: i => (a?.flush(), r.drain(i)),
      send: i => (a?.flush(), r.add(() => n.sendEnvelope(e, i)).then(() => ({
        statusCode: 200
      }), l => {
        if (l instanceof zye) return {};
        throw l;
      }))
    },
    o = ua().buffer;
  for (const i of o) s.send(i);
  return ua().buffer = [], ua().transport = s, pe.None;
}
function ZVe(e, n, a) {
  return e === "main" || a === void 0 || (Ai().addScopeListener(r => {
    a.enqueueBreadcrumbs(r.getScopeData().breadcrumbs) && Ai().clearBreadcrumbs();
  }), a.enqueueBreadcrumbs(Ai().getScopeData().breadcrumbs) && (a.flush(), Ai().clearBreadcrumbs())), pe.None;
}
function eWe(e, n) {
  const a = new ke();
  a.add(JVe(e, n));
  const r = e === "main" ? void 0 : WVe(s => {
    n.sendScopeUpdate(e, s);
  });
  return r !== void 0 && a.add({
    dispose: () => r.dispose()
  }), a.add(QVe(e, n, r)), a.add(ZVe(e, n, r)), a;
}
T();
var nWe = class extends AbortController {
    constructor(e, n, a = 1, r) {
      super(), this._logKey = e, this._structuredLogger = n, this._samplingRate = a, this._metadata = r, this.signal.addEventListener("abort", () => this._logAbortEvent(), {
        once: !0
      });
    }
    abort(e) {
      this.signal.aborted || (this._reason = e, super.abort(e));
    }
    getReason() {
      return this._reason;
    }
    _logAbortEvent() {
      if (Math.random() >= this._samplingRate) return;
      const e = {
        reason: this._reason || "unknown",
        ...(this._metadata || {})
      };
      this._structuredLogger.info(this._logKey, "abort_controller_aborted", e);
    }
  },
  aWe = class {
    constructor(e) {
      this._structuredLogger = e;
    }
    create(e, n, a = 1) {
      const r = typeof a == "number" && a >= 0 && a <= 1 ? a : 1;
      return new nWe(e, this._structuredLogger, r, n);
    }
  },
  tWe = AbortController,
  rWe = class extends tWe {
    abort(e) {
      if (e !== void 0 && Jke() && lB()) {
        const n = new Error().stack ?? "";
        oB.some(a => n.includes(a)) && console.trace("[AbortController.abort]", e);
      }
      super.abort(e);
    }
  };
globalThis.AbortController = rWe, T(), T(), T(), T(), T(), T();
var sWe = t.makeMessageType("agent.v1.ShellToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Q1
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: $T
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  oWe = t.makeMessageType("agent.v1.ShellToolCallStdoutDelta", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  iWe = t.makeMessageType("agent.v1.ShellToolCallStderrDelta", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  lWe = t.makeMessageType("agent.v1.ShellToolCallDelta", () => [{
    no: 1,
    name: "stdout",
    kind: "message",
    T: oWe,
    oneof: "delta"
  }, {
    no: 2,
    name: "stderr",
    kind: "message",
    T: iWe,
    oneof: "delta"
  }]);
T(), T();
var IY = t.makeMessageType("agent.v1.DeleteArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  AY = t.makeMessageType("agent.v1.DeleteResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: mWe,
    oneof: "result"
  }, {
    no: 2,
    name: "file_not_found",
    kind: "message",
    T: cWe,
    oneof: "result"
  }, {
    no: 3,
    name: "not_file",
    kind: "message",
    T: dWe,
    oneof: "result"
  }, {
    no: 4,
    name: "permission_denied",
    kind: "message",
    T: uWe,
    oneof: "result"
  }, {
    no: 5,
    name: "file_busy",
    kind: "message",
    T: pWe,
    oneof: "result"
  }, {
    no: 6,
    name: "rejected",
    kind: "message",
    T: _We,
    oneof: "result"
  }, {
    no: 7,
    name: "error",
    kind: "message",
    T: TWe,
    oneof: "result"
  }]),
  mWe = t.makeMessageType("agent.v1.DeleteSuccess", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deleted_file",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_size",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "prev_content",
    kind: "scalar",
    T: 9
  }]),
  cWe = t.makeMessageType("agent.v1.DeleteFileNotFound", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  dWe = t.makeMessageType("agent.v1.DeleteNotFile", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "actual_type",
    kind: "scalar",
    T: 9
  }]),
  uWe = t.makeMessageType("agent.v1.DeletePermissionDenied", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client_visible_error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_readonly",
    kind: "scalar",
    T: 8
  }]),
  pWe = t.makeMessageType("agent.v1.DeleteFileBusy", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  _We = t.makeMessageType("agent.v1.DeleteRejected", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  TWe = t.makeMessageType("agent.v1.DeleteError", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  gWe = t.makeMessageType("agent.v1.DeleteToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: IY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: AY
  }]);
T();
var kWe = t.makeMessageType("agent.v1.GlobToolArgs", () => [{
    no: 1,
    name: "target_directory",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "glob_pattern",
    kind: "scalar",
    T: 9
  }]),
  vWe = t.makeMessageType("agent.v1.GlobToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: fWe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: hWe,
    oneof: "result"
  }]),
  hWe = t.makeMessageType("agent.v1.GlobToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  fWe = t.makeMessageType("agent.v1.GlobToolSuccess", () => [{
    no: 1,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "total_files",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "client_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "ripgrep_truncated",
    kind: "scalar",
    T: 8
  }]),
  EWe = t.makeMessageType("agent.v1.GlobToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: kWe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: vWe
  }]);
T(), T();
var NY = t.makeMessageType("agent.v1.GrepArgs", () => [{
    no: 1,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "glob",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "output_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "context_before",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "context_after",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "context",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "case_insensitive",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "head_limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "multiline",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "sort",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "sort_ascending",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 14,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "sandbox_policy",
    kind: "message",
    T: Qs,
    opt: !0
  }, {
    no: 16,
    name: "offset",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  MY = t.makeMessageType("agent.v1.GrepResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SWe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: RWe,
    oneof: "result"
  }]),
  RWe = t.makeMessageType("agent.v1.GrepError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  SWe = t.makeMessageType("agent.v1.GrepSuccess", () => [{
    no: 1,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "output_mode",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "workspace_results",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: OY
    }
  }, {
    no: 5,
    name: "active_editor_result",
    kind: "message",
    T: OY,
    opt: !0
  }]),
  OY = t.makeMessageType("agent.v1.GrepUnionResult", () => [{
    no: 1,
    name: "count",
    kind: "message",
    T: yWe,
    oneof: "result"
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: IWe,
    oneof: "result"
  }, {
    no: 3,
    name: "content",
    kind: "message",
    T: AWe,
    oneof: "result"
  }]),
  yWe = t.makeMessageType("agent.v1.GrepCountResult", () => [{
    no: 1,
    name: "counts",
    kind: "message",
    T: CWe,
    repeated: !0
  }, {
    no: 2,
    name: "total_files",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_matches",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "client_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "ripgrep_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "head_limit_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "offset_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CWe = t.makeMessageType("agent.v1.GrepFileCount", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 5
  }]),
  IWe = t.makeMessageType("agent.v1.GrepFilesResult", () => [{
    no: 1,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "total_files",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "client_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "ripgrep_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "head_limit_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "offset_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  AWe = t.makeMessageType("agent.v1.GrepContentResult", () => [{
    no: 1,
    name: "matches",
    kind: "message",
    T: NWe,
    repeated: !0
  }, {
    no: 2,
    name: "total_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_matched_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "client_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "ripgrep_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "head_limit_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "offset_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  NWe = t.makeMessageType("agent.v1.GrepFileMatch", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "matches",
    kind: "message",
    T: MWe,
    repeated: !0
  }]),
  MWe = t.makeMessageType("agent.v1.GrepContentMatch", () => [{
    no: 1,
    name: "line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_context_line",
    kind: "scalar",
    T: 8
  }]),
  OWe = t.makeMessageType("agent.v1.GrepToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: NY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: MY
  }]);
T(), T();
var PWe = t.makeEnum("agent.v1.CursorRuleSource", [{
    no: 0,
    name: "CURSOR_RULE_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CURSOR_RULE_SOURCE_TEAM",
    localName: "TEAM"
  }, {
    no: 2,
    name: "CURSOR_RULE_SOURCE_USER",
    localName: "USER"
  }]),
  bWe = t.makeMessageType("agent.v1.CursorRuleTypeGlobal", []),
  DWe = t.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
    no: 1,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UWe = t.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  wWe = t.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []),
  LWe = t.makeMessageType("agent.v1.CursorRuleType", () => [{
    no: 1,
    name: "global",
    kind: "message",
    T: bWe,
    oneof: "type"
  }, {
    no: 2,
    name: "file_globbed",
    kind: "message",
    T: DWe,
    oneof: "type"
  }, {
    no: 3,
    name: "agent_fetched",
    kind: "message",
    T: UWe,
    oneof: "type"
  }, {
    no: 4,
    name: "manually_attached",
    kind: "message",
    T: wWe,
    oneof: "type"
  }]),
  uu = t.makeMessageType("agent.v1.CursorRule", () => [{
    no: 1,
    name: "full_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "type",
    kind: "message",
    T: LWe
  }, {
    no: 4,
    name: "source",
    kind: "enum",
    T: t.getEnumType(PWe)
  }, {
    no: 5,
    name: "git_remote_origin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "parse_error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "environments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "disabled_environments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "plugin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "plugin_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "marketplace_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "scoped_to",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 14,
    name: "frontmatter",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 16,
    name: "warnings",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GWe = t.makeMessageType("agent.v1.ReadToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: xWe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: BWe
  }]),
  xWe = t.makeMessageType("agent.v1.ReadToolArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "offset",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "include_line_numbers",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  BWe = t.makeMessageType("agent.v1.ReadToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: qWe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: HWe,
    oneof: "result"
  }]),
  FWe = t.makeMessageType("agent.v1.ReadRange", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "end_line",
    kind: "scalar",
    T: 13
  }]),
  qWe = t.makeMessageType("agent.v1.ReadToolSuccess", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9,
    oneof: "output"
  }, {
    no: 6,
    name: "data",
    kind: "scalar",
    T: 12,
    oneof: "output"
  }, {
    no: 9,
    name: "data_blob_id",
    kind: "scalar",
    T: 12,
    oneof: "output"
  }, {
    no: 10,
    name: "content_blob_id",
    kind: "scalar",
    T: 12,
    oneof: "output"
  }, {
    no: 2,
    name: "is_empty",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "exceeded_limit",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "total_lines",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "file_size",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "read_range",
    kind: "message",
    T: FWe,
    opt: !0
  }, {
    no: 11,
    name: "include_line_numbers",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "related_cursor_rule_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 13,
    name: "related_cursor_rules",
    kind: "message",
    T: uu,
    repeated: !0
  }]),
  HWe = t.makeMessageType("agent.v1.ReadToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]);
T();
var PY = t.makeEnum("agent.v1.TodoStatus", [{
    no: 0,
    name: "TODO_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TODO_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "TODO_STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 3,
    name: "TODO_STATUS_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 4,
    name: "TODO_STATUS_CANCELLED",
    localName: "CANCELLED"
  }]),
  pu = t.makeMessageType("agent.v1.TodoItem", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: t.getEnumType(PY)
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "dependencies",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  VWe = t.makeMessageType("agent.v1.UpdateTodosToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WWe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: KWe
  }]),
  WWe = t.makeMessageType("agent.v1.UpdateTodosArgs", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: pu,
    repeated: !0
  }, {
    no: 2,
    name: "merge",
    kind: "scalar",
    T: 8
  }]),
  KWe = t.makeMessageType("agent.v1.UpdateTodosResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: $We,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: zWe,
    oneof: "result"
  }]),
  $We = t.makeMessageType("agent.v1.UpdateTodosSuccess", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: pu,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "was_merge",
    kind: "scalar",
    T: 8
  }]),
  zWe = t.makeMessageType("agent.v1.UpdateTodosError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  YWe = t.makeMessageType("agent.v1.ReadTodosToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: jWe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: XWe
  }]),
  jWe = t.makeMessageType("agent.v1.ReadTodosArgs", () => [{
    no: 1,
    name: "status_filter",
    kind: "enum",
    T: t.getEnumType(PY),
    repeated: !0
  }, {
    no: 2,
    name: "id_filter",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  XWe = t.makeMessageType("agent.v1.ReadTodosResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: JWe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: QWe,
    oneof: "result"
  }]),
  JWe = t.makeMessageType("agent.v1.ReadTodosSuccess", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: pu,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  QWe = t.makeMessageType("agent.v1.ReadTodosError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var ZWe = t.makeMessageType("agent.v1.EditArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "stream_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  eKe = t.makeMessageType("agent.v1.EditResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: nKe,
    oneof: "result"
  }, {
    no: 2,
    name: "file_not_found",
    kind: "message",
    T: aKe,
    oneof: "result"
  }, {
    no: 3,
    name: "read_permission_denied",
    kind: "message",
    T: tKe,
    oneof: "result"
  }, {
    no: 4,
    name: "write_permission_denied",
    kind: "message",
    T: rKe,
    oneof: "result"
  }, {
    no: 6,
    name: "rejected",
    kind: "message",
    T: sKe,
    oneof: "result"
  }, {
    no: 7,
    name: "error",
    kind: "message",
    T: oKe,
    oneof: "result"
  }]),
  nKe = t.makeMessageType("agent.v1.EditSuccess", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "lines_added",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "lines_removed",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "diff_string",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "before_full_file_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "after_full_file_content",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  aKe = t.makeMessageType("agent.v1.EditFileNotFound", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  tKe = t.makeMessageType("agent.v1.EditReadPermissionDenied", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  rKe = t.makeMessageType("agent.v1.EditWritePermissionDenied", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_readonly",
    kind: "scalar",
    T: 8
  }]),
  sKe = t.makeMessageType("agent.v1.EditRejected", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  oKe = t.makeMessageType("agent.v1.EditError", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "model_visible_error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  iKe = t.makeMessageType("agent.v1.EditToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ZWe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: eKe
  }]),
  lKe = t.makeMessageType("agent.v1.EditToolCallDelta", () => [{
    no: 1,
    name: "stream_content_delta",
    kind: "scalar",
    T: 9
  }]);
T();
var mKe = t.makeMessageType("agent.v1.LsToolCall", () => [{
  no: 1,
  name: "args",
  kind: "message",
  T: Q$
}, {
  no: 2,
  name: "result",
  kind: "message",
  T: Z$
}]);
T();