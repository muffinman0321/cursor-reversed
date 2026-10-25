var STd,
  kTd,
  _fn,
  wTd,
  $Fo,
  HFo,
  WFo,
  CTd,
  TTd,
  GFo,
  ETd,
  qFo,
  bfn,
  yfn,
  ITd,
  k$e,
  Mbt,
  Y9t,
  wni,
  zFo,
  VFo,
  KFo,
  hP,
  YFo,
  xTd,
  XFo,
  ATd,
  QFo,
  w$e,
  Sfn,
  ZFo,
  RTd,
  PTd,
  kfn,
  Cni,
  Tni,
  MTd,
  X9t,
  wfn,
  JFo,
  e4o,
  DTd,
  Cfn,
  Dbt,
  _0r,
  b0r,
  y0r,
  t4o,
  n4o,
  NTd,
  LTd,
  Eni,
  OTd,
  FTd,
  BTd,
  UTd,
  jTd,
  $Td,
  HTd,
  WTd,
  i4o,
  C$e,
  Ini,
  gtt,
  JOe,
  xni,
  Tfn,
  Ani,
  r4o,
  s4o,
  o4o,
  Rni,
  GTd,
  qTd,
  zTd,
  vtt,
  Q9t,
  Pni,
  S0r,
  VTd,
  dW,
  KTd,
  xAe,
  Nbt,
  Lbt,
  a4o,
  l4o,
  k0r,
  w0r,
  YTd,
  XTd,
  QTd,
  ZTd,
  JTd,
  c4o,
  eEd,
  u4o,
  C0r,
  tEd,
  nEd,
  iEd,
  rEd,
  T0r,
  d4o,
  h4o,
  p4o,
  m4o,
  f4o,
  Mni,
  Dni,
  sEd,
  g4o,
  v4o,
  AAe,
  qs1,
  _4o,
  zs1,
  Nni,
  Lni,
  Z9t,
  b4o,
  E0r,
  Oni,
  Fni,
  pD,
  Uke,
  oEd,
  aEd,
  lEd,
  T$e,
  cEd,
  y4o,
  I0r,
  Bni,
  x0r,
  S4o,
  k4o,
  _tt,
  Uni,
  Efn,
  A0r,
  R0r,
  J9t,
  w4o,
  jni,
  $ni,
  P0r,
  M0r,
  D0r,
  C4o,
  T4o,
  E4o,
  I4o,
  x4o,
  A4o,
  R4o,
  uEd,
  N0r,
  P4o,
  L0r,
  O0r,
  F0r,
  Hni,
  dEd,
  Wni,
  hEd,
  Ifn,
  B0r,
  U0r,
  j0r,
  Gni,
  pEd,
  e6e,
  xfn,
  $0r,
  mEd,
  fEd,
  iF,
  M4o,
  gEd,
  vEd,
  _Ed,
  bEd,
  yEd,
  D4o,
  Mj,
  qse,
  i_,
  SEd,
  kEd,
  wEd,
  Afn,
  eBt,
  H0r,
  ba = L({
    "constants.js"() {
      "use strict";

      E(), STd = "editor.action.marker.next", kTd = "editor.action.marker.this", _fn = "hi@cursor.com", wTd = "https://cursor.com/docs/configuration/worktrees", $Fo = 420, HFo = 320, WFo = "workbench.view.backgroundAgent", CTd = "marker-decoration", TTd = "aichat.action.goToDefinitionFromChatResponse", GFo = 1e6, ETd = "AI connect transport unary call cancelled", qFo = 1e4, bfn = "composer.createNew", yfn = "composer.createNewWithPrevContext", ITd = "cursorai.action.setQueryOnlyIndex", k$e = "workbench.contrib.onboarding.browser.gettingStarted.contribution.ts.firsttime", Mbt = "workbench.contrib.onboardingAgentIntro.applyLayoutOnStartup", Y9t = "workbench.contrib.onboardingAgentIntro.targetWorkspaceUri", wni = "workbench.contrib.onboarding.browser.changePopup.03292025.shown", zFo = "workbench.contrib.onboarding.browser.changeRemainingCmdBackspaceKeybindings.04012025.shown", VFo = "cursor.showTooltipActionId", KFo = "tooltip.close.register", hP = "aiSettings.action.open", YFo = "aiSettings.action.focusSearch", xTd = "aiSettings.action.openhidden", XFo = "cursor.showSubscriptionTiersModal", ATd = "cursor.preferNotificationsSameAsChat", QFo = Date.now(), w$e = {
        parentWindowId: void 0,
        parentWindowDimensions: void 0
      }, Sfn = {
        isBcIdWindow: !1
      }, ZFo = 15, RTd = "all-extensions-", PTd = t => {
        if (!t) return ZFo;
        const e = /destroy-after-(\d+)-minutes/,
          n = t.match(e);
        return n ? parseInt(n[1], 10) : ZFo;
      }, kfn = "cursor/glass.workspaceLspEnabled", Cni = "cursor/glass.workspaceLspExplicitlyEnabled", Tni = "cursor/glass.workspaceLspExplicitlyDisabled", MTd = 1800 * 1e3, X9t = 3, wfn = ["grammars", "languages"], JFo = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"], e4o = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...JFo, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"], DTd = "typescriptteam.native-preview", Cfn = ["typescriptteam.vscode-typescript", DTd], Dbt = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...Cfn, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"], _0r = [...Dbt], b0r = [...e4o, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"], y0r = [...e4o, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"], t4o = [...y0r, ...Dbt], n4o = ["cursor.cursor-browser-automation", "anysphere.cursor-always-local", "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-agent-worker", "anysphere.cursor-mcp"], NTd = [...t4o, ...b0r], LTd = ["vscode.bat", "vscode.clojure", "vscode.coffeescript", "vscode.configuration-editing", "vscode.cpp", "vscode.csharp", "vscode.css", "vscode.css-language-features", "vscode.dart", "vscode.diff", "vscode.docker", "vscode.dotenv", "vscode.fsharp", "vscode.go", "vscode.groovy", "vscode.handlebars", "vscode.hlsl", "vscode.html", "vscode.html-language-features", "vscode.ini", "vscode.ipynb", "vscode.java", "vscode.javascript", "vscode.json", "vscode.json-language-features", "vscode.julia", "vscode.latex", "vscode.less", "vscode.log", "vscode.lua", "vscode.make", "vscode.markdown", "vscode.notebook-renderers", "vscode.objective-c", "vscode.ocaml", "vscode.perl", "vscode.php", "vscode.php-language-features", "vscode.powershell", "vscode.pug", "vscode.python", "vscode.r", "vscode.razor", "vscode.restructuredtext", "vscode.ruby", "vscode.rust", "vscode.scss", "vscode.shaderlab", "vscode.shellscript", "vscode.sql", "vscode.swift", "vscode.typescript", "vscode.typescript-language-features", "vscode.vb", "vscode.xml", "vscode.yaml", "ms-python.python", "ms-python.vscode-pylance", "golang.go", "Prisma.prisma", "dbaeumer.vscode-eslint", "charliermarsh.ruff", "anysphere.cursor-shadow-workspace"], Eni = "cursorai.action.switchToModel", OTd = "cursorai.action.addModelToSwitcher", FTd = "cursorai.action.generateInTerminal", BTd = "cursorai.action.hideGenerateInTerminal", UTd = "cursorai.action.cancelGenerateInTerminal", jTd = "cursorai.action.acceptAndRunGenerateInTerminal", $Td = "cursorai.action.rejectGenerateInTerminal", HTd = "cursorai.action.windowInWindowDidShow", WTd = "cursorai.action.windowInWindowDidHide", i4o = "cursorai.action.windowInWindowSetZoomLevel", C$e = "aipopup.action.focusEdit", Ini = "aipopup.action.cmdKRemoveFollowup", gtt = "aipopup.action.modal.generate", JOe = "cursor.cmdk.useThemedDiffBackground2", xni = !0, Tfn = "cursor.inlineDiff.enablePerformanceProtection", Ani = !0, r4o = "cursor.terminal.usePreviewBox", s4o = !1, o4o = "cursor.terminal.enableAiChecks", Rni = "cursor.cpp.enablePartialAccepts", GTd = "cursor.composer.cmdPFilePicker2", qTd = "cursor.composer.shouldShowMarkdownHoverParticipantActions2", zTd = "cursor.composer.shouldAutoSaveNonAgent", vtt = "cursor.composer.shouldChimeAfterChatFinishes", Q9t = "cursor.composer.customChimeSoundPath", Pni = "cursor.composer.codeBlockWordWrap", S0r = !1, VTd = "cursor.composer.subagentModel", dW = "cursor.composer.queueMessageDefaultBehavior", KTd = "cursor.composer.queueManualSendBehavior", xAe = "cursor.composer.queueManualSendBehavior2", Nbt = "workbench.activityBar.orientation", Lbt = "left", a4o = "editor.action.undoLexical", l4o = "editor.action.redoLexical", k0r = "editor.action.renderViewZone", w0r = "aipopup.action.closePromptBar", YTd = "editor.action.inlineDiffs.submitFix", XTd = "cursorai.action.reportBadCmdK", QTd = "cursorai.action.reportGoodCmdK", ZTd = "cursorai.action.reportBadAIAction", JTd = "cursorai.action.reportGoodAIAction", c4o = "cursorai.action.showUsagePricingModal", eEd = "cursorai.action.openAccountSettings", u4o = "aipopup.action.nextPromptBar", C0r = "cursorai.action.importvscode", tEd = "cursorai.action.cppAfterOnboarding", nEd = "cursorai.action.disableFallbackModels", iEd = "cursorai.action.incrementShownModelFallbacksWarningCount", rEd = "aichat-container", T0r = "aichat.newchataction", d4o = "editor.action.addSymbolToChat", h4o = "editor.action.addSymbolToNewChat", p4o = "composer.newAgentChat", m4o = new Map([[d4o, T0r], [h4o, p4o]]), f4o = 1, Mni = "aiFeedback.action.reportBugs", Dni = "aiFeedback.action.open", sEd = "cursorai.action.takeInterpreterAction", g4o = "cursor-unique-ide-action-identifier-31972ee0d628", v4o = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage", AAe = `${v4o}.applicationUser`, qs1 = `${v4o}.applicationUser.subscription`, _4o = "workbench.panel.aichat.view", zs1 = _4o + ".aichat.chatdata", Nni = "composer.composerData", Lni = "composer.composerHeaders", Z9t = "composer.composerHeaders.migratedToTable", b4o = "glass.sharedApplicationStorage.gateEnabled", E0r = "cursor.modelCatalogOwnKey.gateEnabled", Oni = "workbench.backgroundComposer.persistentData", Fni = "workbench.backgroundComposer.workspacePersistentData", pD = _4o, Uke = "workbench.panel.aichat", oEd = "editor.action.updateGhostText", aEd = "THIS_IS_A_VIEW_AND_NOT_A_VIEW_CONTAINER12xpQ3:", lEd = "editor.action.enableCppGlobally", T$e = "editor.action.acceptCursorTabSuggestion", cEd = "workbench.action.disableAutocompletes", y4o = 1e5, I0r = "cursorai.action.hideNotificationsForMs", Bni = "cursorPrediction", x0r = "auto (default)", S4o = "workbench.action.webview.doNotIgnoreMenuShortcuts", k4o = "cursor.featureStatus.dataPrivacyOnboarding", _tt = "cursor.general.emailPrivacyEnabled", Uni = "cursor.general.reduceTransparency", Efn = "cursor.general.fontSmoothingAntialiased_v2", A0r = "cursor.general.glassShowWarningNotifications", R0r = "cursor.general.globalCursorIgnoreList", J9t = "cursor.general.indexRepositoriesForInstantGrep", w4o = "cursor.general.pinnedTitleActions", jni = "cursor.glassWorkspaceLspMaxLocalWorkspaces", $ni = "cursor.glassWorkspaceLspMaxRemoteWorkspaces", P0r = "cursor.worktreeCleanupIntervalHours", M0r = "cursor.worktreeMaxCount", D0r = "cursor.worktreesGlobalMaxSizeGb", C4o = "Refresh Github Authentication", T4o = "Rename", E4o = "Copy Request ID", I4o = "Copy Branch Name", x4o = "Delete", A4o = "Recover", R4o = "cursor.general.leakDetectionEnabled", uEd = "cursor.developer.reactPerformanceTracks", N0r = "cursor.composer.textSizeScale", P4o = "cursor.composer.planTextSizeScale", L0r = "cursor.composer.conversationDensity", O0r = "cursor.composer.editorConversationDensity", F0r = "data-host-owns-context-menu", Hni = "detailed", dEd = "compact-shells", Wni = "compact-ungrouped", hEd = "compact-grouped", Ifn = "compact-all-grouped", B0r = Ifn, U0r = Hni, j0r = [.85, 1, 1.15, 1.3], Gni = "default", pEd = [Gni, ...j0r.map(t => `${t}`)], e6e = "cursor.chatMaxWidth", xfn = "cursor.composer.usageSummaryDisplay", $0r = "cursor.composer.showEmptyStateTips", mEd = "cursor.semanticSearch.includeCommitsWithFiles", fEd = "cursor.windowSwitcher.sidebarHoverCollapsed", iF = "workbench.editor.composer.input", M4o = "workbench.editors.backgroundComposerPeekEditorInput", gEd = "workbench.editors.webviewInput", vEd = "workbench.editors.webviewEditor", _Ed = "workbench.input.notebook", bEd = "workbench.input.interactive", yEd = "workbench.editorinputs.replEditorInput", D4o = !1, Mj = (t => (t.Agent = "agent", t.Editor = "editor", t))(Mj || {}), qse = (t => (t.Default = "default", t.Unified = "unified", t.Split = "split", t))(qse || {}), i_ = (t => (t.All = "all", t.Pending = "pending", t.DiffWithMain = "diffWithMain", t.PR = "pr", t))(i_ || {}), SEd = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"], kEd = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"], wEd = new Set([...SEd, ...kEd]), Afn = 12, eBt = 4e6, H0r = "chat-multi-diff-";
    }
  });
function N4o(t) {
  return t && typeof t == "object" && (!t.overrideIdentifier || typeof t.overrideIdentifier == "string") && (!t.resource || t.resource instanceof st);
}
function Vs1(t) {
  return t && typeof t == "object" && (!t.overrideIdentifiers || Array.isArray(t.overrideIdentifiers)) && !t.overrideIdentifier && (!t.resource || t.resource instanceof st);
}
function Ks1(t) {
  switch (t) {
    case 1:
      return "APPLICATION";
    case 2:
      return "USER";
    case 3:
      return "USER_LOCAL";
    case 4:
      return "USER_REMOTE";
    case 5:
      return "WORKSPACE";
    case 6:
      return "WORKSPACE_FOLDER";
    case 7:
      return "DEFAULT";
    case 8:
      return "MEMORY";
  }
}
function qni(t) {
  return t.applicationValue !== void 0 || t.userValue !== void 0 || t.userLocalValue !== void 0 || t.userRemoteValue !== void 0 || t.workspaceValue !== void 0 || t.workspaceFolderValue !== void 0;
}
function zni(t, e) {
  const n = Object.create(null);
  for (const i in t) CEd(n, i, t[i], e);
  return n;
}
function CEd(t, e, n, i) {
  const r = e.split("."),
    s = r.pop();
  let o = t;
  for (let a = 0; a < r.length; a++) {
    const l = r[a];
    let c = o[l];
    switch (typeof c) {
      case "undefined":
        c = o[l] = Object.create(null);
        break;
      case "object":
        if (c === null) {
          i(`Ignoring ${e} as ${r.slice(0, a + 1).join(".")} is null`);
          return;
        }
        break;
      default:
        i(`Ignoring ${e} as ${r.slice(0, a + 1).join(".")} is ${JSON.stringify(c)}`);
        return;
    }
    o = c;
  }
  if (typeof o == "object" && o !== null) try {
    o[s] = n;
  } catch {
    i(`Ignoring ${e} as ${r.join(".")} is ${JSON.stringify(o)}`);
  } else i(`Ignoring ${e} as ${r.join(".")} is ${JSON.stringify(o)}`);
}
function Ys1(t, e) {
  const n = e.split(".");
  TEd(t, n);
}
function TEd(t, e) {
  if (!t) return;
  const n = e.shift();
  if (e.length === 0) {
    delete t[n];
    return;
  }
  if (Object.keys(t).indexOf(n) !== -1) {
    const i = t[n];
    typeof i == "object" && !Array.isArray(i) && (TEd(i, e), Object.keys(i).length === 0 && delete t[n]);
  }
}
function W0r(t, e, n) {
  function i(o, a) {
    let l = o;
    for (const c of a) {
      if (typeof l != "object" || l === null) return;
      l = l[c];
    }
    return l;
  }
  const r = e.split("."),
    s = i(t, r);
  return typeof s > "u" ? n : s;
}
function Xs1(t) {
  return t.replace(/[\[\]]/g, "");
}
var fi,
  tBt,
  ur = L({
    "configuration.js"() {
      "use strict";

      E(), gE(), Eo(), Sn(), kt(), fi = Qn("configurationService"), tBt = (t => (t[t.APPLICATION = 1] = "APPLICATION", t[t.USER = 2] = "USER", t[t.USER_LOCAL = 3] = "USER_LOCAL", t[t.USER_REMOTE = 4] = "USER_REMOTE", t[t.WORKSPACE = 5] = "WORKSPACE", t[t.WORKSPACE_FOLDER = 6] = "WORKSPACE_FOLDER", t[t.DEFAULT = 7] = "DEFAULT", t[t.MEMORY = 8] = "MEMORY", t))(tBt || {});
    }
  });
function Qs1(t) {
  let e = !1;
  const n = new Map(),
    i = new Map();
  if (Zs1(t, u => {
    if (t === u) return !0;
    const d = JSON.stringify(u);
    if (d.length < 30) return !0;
    const h = n.get(d);
    if (!h) {
      const p = {
        schemas: [u]
      };
      return n.set(d, p), i.set(u, p), !0;
    }
    return h.schemas.push(u), i.set(u, h), e = !0, !1;
  }), n.clear(), !e) return JSON.stringify(t);
  let s = "$defs";
  for (; t.hasOwnProperty(s);) s += "_";
  const o = [];
  function a(u) {
    return JSON.stringify(u, (d, h) => {
      if (h !== u) {
        const p = i.get(h);
        if (p && p.schemas.length > 1) return p.id || (p.id = `_${o.length}`, o.push(p.schemas[0])), {
          $ref: `#/${s}/${p.id}`
        };
      }
      return h;
    });
  }
  const l = a(t),
    c = [];
  for (let u = 0; u < o.length; u++) c.push(`"_${u}":${a(o[u])}`);
  return c.length ? `${l.substring(0, l.length - 1)},"${s}":{${c.join(",")}}}` : l;
}
function Rfn(t) {
  return typeof t == "object" && t !== null;
}
function Zs1(t, e) {
  if (!t || typeof t != "object") return;
  const n = (...l) => {
      for (const c of l) Rfn(c) && o.push(c);
    },
    i = (...l) => {
      for (const c of l) if (Rfn(c)) for (const u in c) {
        const d = c[u];
        Rfn(d) && o.push(d);
      }
    },
    r = (...l) => {
      for (const c of l) if (Array.isArray(c)) for (const u of c) Rfn(u) && o.push(u);
    },
    s = l => {
      if (Array.isArray(l)) for (const c of l) Rfn(c) && o.push(c);else Rfn(l) && o.push(l);
    },
    o = [t];
  let a = o.pop();
  for (; a;) e(a) && (n(a.additionalItems, a.additionalProperties, a.not, a.contains, a.propertyNames, a.if, a.then, a.else, a.unevaluatedItems, a.unevaluatedProperties), i(a.definitions, a.$defs, a.properties, a.patternProperties, a.dependencies, a.dependentSchemas), r(a.anyOf, a.allOf, a.oneOf, a.prefixItems), s(a.items)), a = o.pop();
}
var Js1 = L({
  "jsonSchema.js"() {
    "use strict";

    E();
  }
});
function EEd(t) {
  return t.length > 0 && t.charAt(t.length - 1) === "#" ? t.substring(0, t.length - 1) : t;
}
var w8,
  IEd,
  xEd,
  hW = L({
    "jsonContributionRegistry.js"() {
      "use strict";

      E(), qt(), Js1(), Ve(), To(), w8 = {
        JSONContribution: "base.contributions.json"
      }, IEd = class extends at {
        constructor() {
          super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new Ze()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new Ze()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
        }
        registerSchema(t, e, n) {
          const i = EEd(t);
          this.schemasById[i] = e, this._onDidChangeSchema.fire(t), n && n.add(On(() => {
            delete this.schemasById[i], this._onDidChangeSchema.fire(t);
          }));
        }
        registerSchemaAssociation(t, e) {
          const n = EEd(t);
          return this.schemaAssociations[n] || (this.schemaAssociations[n] = []), this.schemaAssociations[n].includes(e) || (this.schemaAssociations[n].push(e), this._onDidChangeSchemaAssociations.fire()), On(() => {
            const i = this.schemaAssociations[n];
            if (i) {
              const r = i.indexOf(e);
              r !== -1 && (i.splice(r, 1), i.length === 0 && delete this.schemaAssociations[n], this._onDidChangeSchemaAssociations.fire());
            }
          });
        }
        notifySchemaChanged(t) {
          this._onDidChangeSchema.fire(t);
        }
        getSchemaContributions() {
          return {
            schemas: this.schemasById
          };
        }
        getSchemaContent(t) {
          const e = this.schemasById[t];
          return e ? Qs1(e) : void 0;
        }
        hasSchemaContent(t) {
          return !!this.schemasById[t];
        }
        getSchemaAssociations() {
          return this.schemaAssociations;
        }
      }, xEd = new IEd(), Ui.add(w8.JSONContribution, xEd);
    }
  });
function AEd(t) {
  return t.startsWith(U4o);
}
function eo1(t) {
  return AEd(t) ? t.substring(U4o.length) : null;
}
function Pfn(t) {
  const e = [];
  if (fz.test(t)) {
    let n = B4o.exec(t);
    for (; n?.length;) {
      const i = n[1].trim();
      i && e.push(i), n = B4o.exec(t);
    }
  }
  return Tk(e);
}
function REd(t) {
  return t.reduce((e, n) => `${e}[${n}]`, "");
}
function L4o(t) {
  switch (Array.isArray(t) ? t[0] : t) {
    case "boolean":
      return !1;
    case "integer":
    case "number":
      return 0;
    case "string":
      return "";
    case "array":
      return [];
    case "object":
      return {};
    default:
      return null;
  }
}
function PEd(t, e) {
  return t.trim() ? fz.test(t) ? D(1814, null, t) : Nfn.getConfigurationProperties()[t] !== void 0 ? D(1815, null, t) : e.policy?.name && Nfn.getPolicyConfigurations().get(e.policy?.name) !== void 0 ? D(1816, null, t, e.policy?.name, Nfn.getPolicyConfigurations().get(e.policy?.name)) : null : D(1813, null);
}
function to1() {
  const t = [],
    e = Nfn.getConfigurationProperties();
  for (const n of Object.keys(e)) t.push([n, e[n].scope]);
  return t.push(["launch", 5]), t.push(["task", 5]), t;
}
function MEd(t) {
  const e = {};
  for (const n of t) {
    const i = n.properties;
    if (Sg(i)) for (const r in i) e[r] = i[r];
    n.allOf && Object.assign(e, MEd(n.allOf));
  }
  return e;
}
function DEd(t) {
  switch (t) {
    case "application":
      return 1;
    case "machine":
      return 2;
    case "resource":
      return 5;
    case "machine-overridable":
      return 7;
    case "language-overridable":
      return 6;
    default:
      return 4;
  }
}