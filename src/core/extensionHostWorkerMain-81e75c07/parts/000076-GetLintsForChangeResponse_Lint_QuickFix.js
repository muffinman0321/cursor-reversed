GetLintsForChangeResponse_Lint_QuickFix = proto3.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_preferred",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "edits",
    kind: "message",
    T: GetLintsForChangeResponse_Lint_QuickFix_Edit,
    repeated: !0
  }], {
    localName: "GetLintsForChangeResponse_Lint_QuickFix"
  }),
  GetLintsForChangeResponse_Lint_QuickFix_Edit = proto3.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix.Edit", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_line_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "start_column_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "end_line_number_inclusive_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "end_column_one_indexed",
    kind: "scalar",
    T: 5
  }], {
    localName: "GetLintsForChangeResponse_Lint_QuickFix_Edit"
  }),
  ShadowWorkspaceService = {
    typeName: "aiserver.v1.ShadowWorkspaceService",
    methods: {
      getLintsForChange: {
        name: "GetLintsForChange",
        I: GetLintsForChangeRequest,
        O: GetLintsForChangeResponse,
        kind: MethodKind.Unary
      },
      shadowHealthCheck: {
        name: "ShadowHealthCheck",
        I: ShadowHealthCheckRequest,
        O: ShadowHealthCheckResponse,
        kind: MethodKind.Unary
      },
      swSyncIndex: {
        name: "SwSyncIndex",
        I: SwSyncIndexRequest,
        O: SwSyncIndexResponse,
        kind: MethodKind.Unary
      },
      swProvideTemporaryAccessToken: {
        name: "SwProvideTemporaryAccessToken",
        I: SwProvideTemporaryAccessTokenRequest,
        O: SwProvideTemporaryAccessTokenResponse,
        kind: MethodKind.Unary
      },
      swCompileRepoIncludeExcludePatterns: {
        name: "SwCompileRepoIncludeExcludePatterns",
        I: SwCompileRepoIncludeExcludePatternsRequest,
        O: SwCompileRepoIncludeExcludePatternsResponse,
        kind: MethodKind.Unary
      },
      swCallClientSideV2Tool: {
        name: "SwCallClientSideV2Tool",
        I: SwCallClientSideV2ToolRequest,
        O: SwCallClientSideV2ToolResponse,
        kind: MethodKind.Unary
      },
      swGetExplicitContext: {
        name: "SwGetExplicitContext",
        I: SwGetExplicitContextRequest,
        O: SwGetExplicitContextResponse,
        kind: MethodKind.Unary
      },
      swWriteTextFileWithLints: {
        name: "SwWriteTextFileWithLints",
        I: SwWriteTextFileWithLintsRequest,
        O: SwWriteTextFileWithLintsResponse,
        kind: MethodKind.Unary
      },
      swGetEnvironmentInfo: {
        name: "SwGetEnvironmentInfo",
        I: SwGetEnvironmentInfoRequest,
        O: SwGetEnvironmentInfoResponse,
        kind: MethodKind.Unary
      },
      swGetLinterErrors: {
        name: "SwGetLinterErrors",
        I: SwGetLinterErrorsRequest,
        O: SwGetLinterErrorsResponse,
        kind: MethodKind.Unary
      },
      swGetMcpTools: {
        name: "SwGetMcpTools",
        I: SwGetMcpToolsRequest,
        O: SwGetMcpToolsResponse,
        kind: MethodKind.Unary
      },
      swTrackModel: {
        name: "SwTrackModel",
        I: SwTrackModelRequest,
        O: SwTrackModelResponse,
        kind: MethodKind.Unary
      },
      swCallDiagnosticsExecutor: {
        name: "SwCallDiagnosticsExecutor",
        I: SwCallDiagnosticsExecutorRequest,
        O: SwCallDiagnosticsExecutorResponse,
        kind: MethodKind.Unary
      }
    }
  },
  BACKGROUND_AGENT_LEFT_SIDEBAR_CONTAINER_ID = "workbench.view.backgroundAgent",
  AI_CONNECT_TRANSPORT_RPC_TIMEOUT_MS = 1e6,
  AI_CONNECT_TRANSPORT_UNARY_CANCEL_SIGNATURE = "AI connect transport unary call cancelled",
  EXT_HOST_STREAM_MAX_QUEUE_SIZE = 1e4,
  STARTUP_TIME = Date.now(),
  BACKGROUND_COMPOSER_STATE = {
    isBcIdWindow: !1
  },
  GLASS_WORKSPACE_LSP_IDLE_DISABLE_AFTER_MS = 1800 * 1e3,
  GLASS_LANGUAGE_GRAMMAR_EXTENSIONS = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"],
  GLASS_EXTENSIONS_BASE = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...GLASS_LANGUAGE_GRAMMAR_EXTENSIONS, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"],
  TYPESCRIPT_NATIVE_PREVIEW_EXTENSION_ID = "typescriptteam.native-preview",
  TYPESCRIPT_NATIVE_PREVIEW_EXTENSION_IDS = ["typescriptteam.vscode-typescript", TYPESCRIPT_NATIVE_PREVIEW_EXTENSION_ID],
  GLASS_AGENT_LANGUAGE_FEATURE_EXTENSIONS = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...TYPESCRIPT_NATIVE_PREVIEW_EXTENSION_IDS, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"],
  GLASS_AGENT_LANGUAGE_FEATURE_EXTENSIONS_TO_DISABLE = [...GLASS_AGENT_LANGUAGE_FEATURE_EXTENSIONS],
  EXTENSION_IDENTIFIERS_TO_RUN_IN_GLASS_ROOT = [...GLASS_EXTENSIONS_BASE, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"],
  EXTENSION_IDENTIFIERS_TO_RUN_IN_GLASS_AGENT = [...GLASS_EXTENSIONS_BASE, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"],
  EXTENSION_IDENTIFIERS_TO_RUN_IN_GLASS_AGENT_WITH_LANGUAGE_FEATURES = [...EXTENSION_IDENTIFIERS_TO_RUN_IN_GLASS_AGENT, ...GLASS_AGENT_LANGUAGE_FEATURE_EXTENSIONS],
  EXTENSION_IDENTIFIERS_TO_RUN_IN_GLASS = [...EXTENSION_IDENTIFIERS_TO_RUN_IN_GLASS_AGENT_WITH_LANGUAGE_FEATURES, ...EXTENSION_IDENTIFIERS_TO_RUN_IN_GLASS_ROOT],
  BASE_PERSISTENT_STORAGE_KEY = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage",
  APPLICATION_USER_STORAGE_KEY = `${BASE_PERSISTENT_STORAGE_KEY}.applicationUser`,
  APPLICATION_USER_STORAGE_SUBSCRIPTION_KEY = `${BASE_PERSISTENT_STORAGE_KEY}.applicationUser.subscription`,
  SQLITE_CHAT_VIEW_ID = "workbench.panel.aichat.view",
  SQLITE_CHAT_STORAGE_ID = SQLITE_CHAT_VIEW_ID + ".aichat.chatdata",
  AI_COMPOSER_TEXT_SIZE_SCALE_OPTIONS = [.85, 1, 1.15, 1.3],
  AI_COMPOSER_PLAN_TEXT_SIZE_SCALE_DEFAULT = "default",
  AI_COMPOSER_PLAN_TEXT_SIZE_SCALE_OPTIONS = [AI_COMPOSER_PLAN_TEXT_SIZE_SCALE_DEFAULT, ...AI_COMPOSER_TEXT_SIZE_SCALE_OPTIONS.map(e => `${e}`)],
  BROWSER_VIEW_PASSTHROUGH_COMMANDS = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"],
  GLASS_BROWSER_VIEW_PASSTHROUGH_COMMANDS = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"],
  BROWSER_VIEW_PASSTHROUGH_COMMAND_SET = new Set([...BROWSER_VIEW_PASSTHROUGH_COMMANDS, ...GLASS_BROWSER_VIEW_PASSTHROUGH_COMMANDS]),
  MAX_SCOPE_UPDATE_BREADCRUMBS = 50,
  MAX_SCOPE_UPDATE_TOTAL_BYTES = 256 * 1024,
  MAX_SCOPE_UPDATE_DEPTH = 4,
  MAX_SCOPE_UPDATE_ARRAY_ITEMS = 20,
  MAX_SCOPE_UPDATE_OBJECT_KEYS = 20,
  MAX_SCOPE_UPDATE_STRING_LENGTH = 2e3,
  SCOPE_UPDATE_COALESCE_MS = 50,
  defaultScopeUpdateScheduler = {
    schedule: (e, a) => setTimeout(e, a),
    cancel: e => clearTimeout(e)
  }